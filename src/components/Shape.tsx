import type { ShapeObject } from "../types";

interface ShapeProps {
    shape: ShapeObject;
}

function Shape({ shape }: ShapeProps) {
    const { shape: shapeType, width, height, color } = shape;

    switch (shapeType) {
        case 'rectangle':
            return <div style={{ width: '100%', height: '100%', backgroundColor: color }} />;
        case 'ellipse':
            return <div style={{ width: '100%', height: '100%', borderRadius: '50%', backgroundColor: color }} />;
        case 'polygon':
            // For simplicity, using a basic triangle shape
            return (
                <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
                    <polygon points={`${width / 2},0 ${width},${height} 0,${height}`} fill={color} />
                </svg>
            );
        default:
            return null;
    }
}

export default Shape;
