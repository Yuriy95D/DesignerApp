import { Rect, Circle, Arrow } from 'react-konva';
import type { CanvasObject } from '../../../../types';

interface ShapeRendererProps {
    object: CanvasObject;
}

const ShapeRenderer = ({ object }: ShapeRendererProps) => {

    if(object.type !== 'shape') return null;

    const shapeProps = {
        x: object.x,
        y: object.y,
        width: object.width,
        height: object.height,
        fill: object.fill,
        opacity: object.opacity,
        draggable: true,
    }

    switch(object.tool) {
        case 'rect':
            return <Rect {...shapeProps} />;
        case 'circle':
            return <Circle {...shapeProps} radius={Math.max(Math.abs(object.width), Math.abs(object.height)) / 2} />;
        case 'arrow':
            return <Arrow points={[object.x, object.y, object.x + object.width, object.y + object.height]} fill={object.fill} stroke={object.fill} strokeWidth={4} />;
        default:
            return null;
    }
}

export default ShapeRenderer;