import { Stage, Layer, Image as KonvaImage, Transformer } from 'react-konva';
import Konva from 'konva';
import { Layer as LayerType } from '../../../types';
import CanvasObject from './CanvasObject';

interface CanvasProps {
    stageRef: React.RefObject<Konva.Stage>;
    transformerRef: React.RefObject<Konva.Transformer>;
    canvasWidth: number;
    canvasHeight: number;
    backgroundImage: string | null;
    layers: LayerType[];
    onMouseDown: (e: Konva.KonvaEventObject<MouseEvent>) => void;
    onMouseMove: (e: Konva.KonvaEventObject<MouseEvent>) => void;
    onMouseUp: () => void;
    onTextDblClick: (e: Konva.KonvaEventObject<MouseEvent>, layerId: string) => void;
}

const Canvas = ({ 
    stageRef, 
    transformerRef,
    canvasWidth, 
    canvasHeight, 
    backgroundImage, 
    layers, 
    onMouseDown, 
    onMouseMove, 
    onMouseUp, 
    onTextDblClick 
}: CanvasProps) => {

    return (
        <Stage
            ref={stageRef}
            width={canvasWidth}
            height={canvasHeight}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
        >
            <Layer>
                {backgroundImage && (
                    <KonvaImage 
                        image={backgroundImage as unknown as HTMLImageElement} 
                        width={canvasWidth} 
                        height={canvasHeight} 
                    />
                )}
            </Layer>
            {layers.map(layer => (
                <Layer key={layer.id} visible={layer.visible}>
                    {layer.objects.map(obj => (
                        <CanvasObject 
                            key={obj.id}
                            id={obj.id}
                            object={obj}
                            onTextDblClick={(e) => onTextDblClick(e, layer.id)}
                        />
                    ))}
                </Layer>
            ))}
            <Layer>
                <Transformer ref={transformerRef} />
            </Layer>
        </Stage>
    );
};

export default Canvas;
