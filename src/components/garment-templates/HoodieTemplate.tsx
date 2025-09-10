import React from 'react';

interface GarmentTemplateProps {
    fabricTexture: string | null;
    stitchType: string;
    hoodieFit: string;
    hoodStyle: string;
    pocketStyle: string;
    colors: { [key: string]: string };
}

const stitchPatterns: { [key: string]: React.SVGProps<SVGPathElement> } = {
    single: { strokeDasharray: '5, 5' },
    double: { strokeDasharray: '5, 2, 5, 2' },
    triple: { strokeDasharray: '5, 2, 2, 2, 5, 2' },
    zigzag: { strokeDasharray: '10, 5' }, // A simple zig-zag approximation
    embroidery: { strokeWidth: 2, strokeLinecap: 'round' },
};

const hoodPaths: { [key: string]: string } = {
    standard: "M250,150 C200,100 150,120 180,80 C250,50 320,80 320,120 C290,140 250,150 250,150 Z",
    oversized: "M250,150 C180,80 130,100 160,60 C250,20 340,60 340,130 C300,160 250,150 250,150 Z",
}

const pocketPaths: { [key: string]: string } = {
    kangaroo: "M200,320 L300,320 L280,380 L220,380 Z",
    none: "",
}

const getBodyPath = (fit: string) => {
    const widths = { slim: 130, regular: 150, oversized: 170 };
    const width = widths[fit as keyof typeof widths] || 150;
    const p1 = 250 - (width/2);
    const p2 = 250 + (width/2);
    return `M${p1},150 L${p2},150 L${p2},400 L${p1},400 Z`;
}

const getSleevePath = (fit: string, side: 'left' | 'right') => {
    const widths = { slim: {p1: 330, p2: 400}, regular: {p1: 350, p2: 420}, oversized: {p1: 370, p2: 440} };
    const width = widths[fit as keyof typeof widths] || widths.regular;
    if(side === 'left') {
        return `M170,150 L100,170 L100,320 L170,300 Z`
    }
    return `M${width.p1},150 L${width.p2},170 L${width.p2},320 L${width.p1},300 Z`
}


const HoodieTemplate: React.FC<GarmentTemplateProps> = ({ fabricTexture, stitchType, hoodieFit, hoodStyle, pocketStyle, colors }) => {
    const patternId = "fabric-pattern-hoodie";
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
                <GarmentPart d={getBodyPath(hoodieFit)} part="body" />
                {/* Sleeves */}
                <GarmentPart d={getSleevePath(hoodieFit, 'left')} part="sleeves" />
                <GarmentPart d={getSleevePath(hoodieFit, 'right')} part="sleeves" />
                {/* Hood */}
                <GarmentPart d={hoodPaths[hoodStyle]} part="hood" />
                {/* Pocket */}
                {pocketPaths[pocketStyle] && <GarmentPart d={pocketPaths[pocketStyle]} part="pocket" />}
            </g>
        </svg>
    );
};

export default HoodieTemplate;
