import { Text, Line } from 'react-konva';
import Konva from 'konva';
import Shape from './Shape';
import Stitch from './Stitch';
import Component from './Component';
import ImageObject from './ImageObject';
import type { CanvasObject as CanvasObjectType } from '../../../types';

interface CanvasObjectProps {
    id: string;
    object: CanvasObjectType;
    onTextDblClick: (e: Konva.KonvaEventObject<MouseEvent>) => void;
}

const CanvasObject = ({ id, object, onTextDblClick }: CanvasObjectProps) => {
    if (object.type === 'shape') {
        return <Shape key={object.id} id={id} shape={object} {...object} draggable />;
    } else if (object.type === 'text') {
        return <Text key={object.id} id={id} {...object} draggable onDblClick={onTextDblClick} />;
    } else if (object.type === 'image') {
        return <ImageObject key={object.id} id={id} object={object} />;
    } else if (object.type === 'stitch') {
        return <Stitch key={object.id} id={id} {...object} />;
    } else if (object.type === 'component') {
        return <Component key={object.id} id={id} component={object} {...object} draggable />;
    } else if (object.type === 'line') {
        return (
            <Line
                key={object.id}
                id={id}
                points={object.points}
                stroke={object.color}
                strokeWidth={object.size || (object.tool === 'brush' ? 10 : object.tool === 'pen' ? 2 : 20)}
                opacity={object.opacity}
                tension={0.5}
                lineCap="round"
                globalCompositeOperation={
                    object.tool === 'eraser' ? 'destination-out' : 'source-over'
                }
                draggable
            />
        );
    }
    return null;
};

export default CanvasObject;