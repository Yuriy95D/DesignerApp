import { Group, Rect, Text } from 'react-konva';
import type { CanvasObject } from '../../../../types';

interface ComponentRendererProps {
    object: CanvasObject;
}

const ComponentRenderer = ({ object }: ComponentRendererProps) => {

    if(object.type !== 'component') return null;

    switch(object.componentId) {
        case 'button':
            return (
                <Group x={object.x} y={object.y}>
                    <Rect width={object.width} height={object.height} fill="#d3d3d3" cornerRadius={5} />
                    <Text text="Button" fontSize={14} fill="black" align="center" verticalAlign="middle" width={object.width} height={object.height} />
                </Group>
            )
        case 'pocket':
             return (
                <Group x={object.x} y={object.y}>
                    <Rect width={object.width} height={object.height} fill="#f0f0f0" stroke="#a0a0a0" strokeWidth={1} />
                    <Rect width={object.width} height={10} fill="#e0e0e0" />
                </Group>
            )  
        case 'zipper':
            return (
                <Group x={object.x} y={object.y}>
                    <Rect width={object.width} height={object.height} fill="#c0c0c0" />
                    <Rect width={5} height={object.height} fill="#a0a0a0" x={object.width/2 - 2.5} />
                </Group>
            )
        default:
            return null;
    }
}

export default ComponentRenderer;