import { useState, useEffect } from 'react';

interface Point {
    x: number;
    y: number;
}

interface PenToolProps {
    points: Point[];
    onPointsChange: (points: Point[]) => void;
    isDrawing: boolean;
}

function PenTool({ points, onPointsChange, isDrawing }: PenToolProps) {
    const [localPoints, setLocalPoints] = useState<Point[]>(points);

    useEffect(() => {
        setLocalPoints(points);
    }, [points]);

    const handleMouseDown = (event: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;
        const { offsetX, offsetY } = event.nativeEvent;
        onPointsChange([...localPoints, { x: offsetX, y: offsetY }]);
    };

    return (
        <canvas
            width={800}
            height={600}
            onMouseDown={handleMouseDown}
            style={{ position: 'absolute', top: 0, left: 0, zIndex: 100, cursor: 'crosshair' }}
        />
    );
}

export default PenTool;