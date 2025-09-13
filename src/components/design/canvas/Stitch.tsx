import { Line } from 'react-konva';

const Stitch = ({ points, stroke, strokeWidth, style }) => {
    let dash: number[] = [];
    if (style === 'double') {
        dash = [10, 5];
    } else if (style === 'zigzag') {
        dash = [5, 5];
    }

    return <Line points={points} stroke={stroke} strokeWidth={strokeWidth} dash={dash} lineCap="round" />;
};

export default Stitch;