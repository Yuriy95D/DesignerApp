import React from 'react';

interface GarmentTemplateProps {
    fabricTexture: string | null;
    stitchType: string;
    pantsFit: string;
    pantsStyle: string;
    colors: { [key: string]: string };
}

const stitchPatterns: { [key: string]: React.SVGProps<SVGPathElement> } = {
    single: { strokeDasharray: '5, 5' },
    double: { strokeDasharray: '5, 2, 5, 2' },
    triple: { strokeDasharray: '5, 2, 2, 2, 5, 2' },
    zigzag: { strokeDasharray: '10, 5' }, // A simple zig-zag approximation
    embroidery: { strokeWidth: 2, strokeLinecap: 'round' },
};

const getLegPath = (fit: string, style: string, side: 'left' | 'right') => {
    const widths = { slim: {top: 170, bottom: 150}, regular: {top: 150, bottom: 180}, bootcut: {top: 160, bottom: 200} };
    const selectedWidth = widths[fit as keyof typeof widths] || widths.regular;

    const cuffHeight = style === 'cuffed' ? 20 : 0;

    if (side === 'left') {
        return `M250,100 L${250 - selectedWidth.top/2},100 L${250 - selectedWidth.bottom/2},${450 - cuffHeight} L250,${400 - cuffHeight} Z`;
    }
    return `M250,100 L${250 + selectedWidth.top/2},100 L${250 + selectedWidth.bottom/2},${450 - cuffHeight} L250,${400 - cuffHeight} Z`;
}

const getCuffPath = (fit: string, style: string, side: 'left' | 'right') => {
    if (style !== 'cuffed') return "";
    const widths = { slim: {bottom: 150}, regular: {bottom: 180}, bootcut: {bottom: 200} };
    const selectedWidth = widths[fit as keyof typeof widths] || widths.regular;

    if (side === 'left') {
        return `M${250 - selectedWidth.bottom/2},430 L${250 - selectedWidth.bottom/2},450 L250,420 L250,400 Z`;
    }
    return `M${250 + selectedWidth.bottom/2},430 L${250 + selectedWidth.bottom/2},450 L250,420 L250,400 Z`;
}

const PantsTemplate: React.FC<GarmentTemplateProps> = ({ fabricTexture, stitchType, pantsFit, pantsStyle, colors }) => {
    const patternId = "fabric-pattern-pants";
    const stitchStyle = stitchPatterns[stitchType] || {};

    const GarmentPart: React.FC<{d: string, part: string}> = ({ d, part }) => (
        <path 
            d={d}
            fill={fabricTexture ? `url(#${patternId})` : (colors[part] || "#ddd")}
            stroke="#555"
            strokeWidth="2"
            {...stitchStyle}
        />
    );

    return (
        <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
            <defs>
                {fabricTexture && (
                    <pattern id={patternId} patternUnits="userSpaceOnUse" width="100" height="100">
                        <image href={fabricTexture} x="0" y="0" width="100" height="100" />
                    </pattern>
                )}
            </defs>
            <g>
                {/* Left Leg */}
                <GarmentPart d={getLegPath(pantsFit, pantsStyle, 'left')} part="leftLeg" />
                {/* Right Leg */}
                <GarmentPart d={getLegPath(pantsFit, pantsStyle, 'right')} part="rightLeg" />
                {/* Cuffs */}
                <GarmentPart d={getCuffPath(pantsFit, pantsStyle, 'left')} part="cuffs" />
                <GarmentPart d={getCuffPath(pantsFit, pantsStyle, 'right')} part="cuffs" />
            </g>
        </svg>
    );
};

export default PantsTemplate;
