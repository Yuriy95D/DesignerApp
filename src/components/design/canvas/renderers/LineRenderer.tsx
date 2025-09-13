import { Line } from 'react-konva';
import type { CanvasObject } from '../../../../types';

interface LineRendererProps {
    object: CanvasObject;
    brushColor: string;
    brushSize: number;
    opacity: number;
    stitchStyle: string;
    stitchColor: string;
    stitchWidth: number;
}

const LineRenderer = ({ object, brushColor, brushSize, opacity, stitchStyle, stitchColor, stitchWidth }: LineRendererProps) => {

    if(object.type !== 'line') return null;

    const getLineProps = () => {
        switch(object.tool) {
            case 'pen':
                return { stroke: brushColor, strokeWidth: brushSize, tension: 0.5, lineCap: 'round' as const, lineJoin: 'round' as const, globalCompositeOperation: 'source-over' as const, opacity: opacity };
            case 'brush':
                return { stroke: brushColor, strokeWidth: brushSize, tension: 0.5, lineCap: 'round' as const, lineJoin: 'round' as const, globalCompositeOperation: 'source-over' as const, opacity: opacity };
            case 'eraser':
                return { stroke: 'white', strokeWidth: brushSize, tension: 0.5, lineCap: 'round' as const, lineJoin: 'round' as const, globalCompositeOperation: 'destination-out' as const, opacity: 1 };
            case 'stitch':
                return {
                    stroke: stitchColor,
                    strokeWidth: stitchWidth,
                    dash: stitchStyle === 'single' ? [10, 5] : stitchStyle === 'double' ? [10, 5, 2, 5] : [5, 5],
                    lineCap: 'round' as const,
                    lineJoin: 'round' as const,
                }
            default:
                return {};
        }
    }

    return (
        <Line
            points={object.points}
            {...getLineProps()}
        />
    );
}

export default LineRenderer;
