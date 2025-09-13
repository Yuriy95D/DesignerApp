import { Text } from 'react-konva';
import Konva from 'konva';
import type { CanvasObject } from '../../../../types';

interface TextRendererProps {
    object: CanvasObject;
    onDblClick: (e: Konva.KonvaEventObject<MouseEvent>) => void;
}

const TextRenderer = ({ object, onDblClick }: TextRendererProps) => {

    if(object.type !== 'text') return null;

    return (
        <Text 
            x={object.x}
            y={object.y}
            text={object.text}
            fontSize={object.fontSize}
            fill={object.fill}
            opacity={object.opacity}
            draggable
            onDblClick={onDblClick}
        />
    );
}

export default TextRenderer;
