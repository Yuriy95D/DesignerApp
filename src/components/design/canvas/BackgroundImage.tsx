import { Image } from 'react-konva';
import useImage from 'use-image';

interface BackgroundImageProps {
    imageUrl: string | null;
    width: number;
    height: number;
}

const BackgroundImage = ({ imageUrl, width, height }: BackgroundImageProps) => {
    const [image] = useImage(imageUrl || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
    return <Image image={image} x={0} y={0} width={width} height={height} />;
};

export default BackgroundImage;