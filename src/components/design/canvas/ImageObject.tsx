import { Image } from 'react-konva';
import useImage from 'use-image';
import type { CanvasObject as CanvasObjectType } from '../../../types';

interface ImageObjectProps {
    id: string;
    object: CanvasObjectType;
}

const ImageObject = ({ id, object }: ImageObjectProps) => {
    const [img] = useImage(object.src as string);
    return <Image key={object.id} id={id} image={img} {...object} draggable />;
};

export default ImageObject;