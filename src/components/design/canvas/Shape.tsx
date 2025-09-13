import { Rect, Circle, Arrow } from 'react-konva';
import useImage from 'use-image';
import { getTextureById } from '../../../services/textureService';

const Shape = ({ shape, ...props }) => {
    const texture = shape.texture ? getTextureById(shape.texture) : null;
    const [image] = useImage(texture?.image || '');

    const shapeProps = {
        ...props,
        fillPatternImage: image,
        fillPatternRepeat: 'repeat',
    };

    if (shape.tool === 'rect') {
        return <Rect {...shapeProps} />;
    } else if (shape.tool === 'circle') {
        const radius = Math.sqrt(Math.pow(shape.width, 2) + Math.pow(shape.height, 2));
        return <Circle {...shapeProps} radius={radius} />;
    } else if (shape.tool === 'arrow') {
        return <Arrow {...shapeProps} points={[shape.x, shape.y, shape.x + shape.width, shape.y + shape.height]} />;
    }

    return null;
}

export default Shape;