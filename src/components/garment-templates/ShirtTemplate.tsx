import React from 'react';

interface GarmentTemplateProps {
    fabricTexture: string | null;
    stitchType: string;
    collarType: string;
    shirtFit: string;
    colors: { [key: string]: string };
}

const stitchPatterns: { [key: string]: React.SVGProps<SVGPathElement> } = {
    single: { strokeDasharray: '5, 5' },
    double: { strokeDasharray: '5, 2, 5, 2' },
    triple: { strokeDasharray: '5, 2, 2, 2, 5, 2' },
    zigzag: { strokeDasharray: '10, 5' }, // A simple zig-zag approximation
    embroidery: { strokeWidth: 2, strokeLinecap: 'round' },
};

const collarPaths: { [key: string]: string } = {
    crew: "M250,80 A50,20 0 0,0 250,80 Z M250,80 A50,20 0 0,1 250,80 Z",
    'v-neck': "M220,80 L250,110 L280,80 Z",
    polo: "M220,80 L220,100 L280,100 L280,80 Z",
}

const getBodyPath = (fit: string) => {
    const widths = { slim: 150, regular: 170, oversized: 190 };
    const width = widths[fit as keyof typeof widths] || 170;
    const p1 = 250 - (width/2);
    const p2 = 250 + (width/2);
    return `M${p1},95 L${p2},95 L${p2},350 L${p1},350 Z`;
}

const getSleevePath = (fit: string, side: 'left' | 'right') => {
    const widths = { slim: {p1: 310, p2: 380}, regular: {p1: 330, p2: 400}, oversized: {p1: 350, p2: 420} };
    const width = widths[fit as keyof typeof widths] || widths.regular;
    if(side === 'left') {
        return `M190,95 L120,115 L120,220 L190,200 Z`
    }
    return `M${width.p1},95 L${width.p2},115 L${width.p2},220 L${width.p1},200 Z`
}


const ShirtTemplate: React.FC<GarmentTemplateProps> = ({ fabricTexture, stitchType, collarType, shirtFit, colors }) => {
    const patternId = "fabric-pattern";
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
                {/* Body */}
                <GarmentPart d={getBodyPath(shirtFit)} part="body" />
                {/* Sleeves */}
                <GarmentPart d={getSleevePath(shirtFit, 'left')} part="sleeves" />
                <GarmentPart d={getSleevePath(shirtFit, 'right')} part="sleeves" />
                {/* Collar */}
                <GarmentPart d={collarPaths[collarType]} part="collar" />

            </g>
        </svg>
    );
};

export default ShirtTemplate;
