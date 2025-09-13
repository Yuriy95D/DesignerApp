import { Box } from '@mui/material';
import { MuiColorInput, MuiColorInputProps } from 'mui-color-input'

interface ColorPickerProps {
    color: string;
    onChange: (color: MuiColorInputProps['value']) => void;
}

const ColorPicker = (props: ColorPickerProps) => {

    const handleChange = (newValue: MuiColorInputProps['value']) => {
        props.onChange(newValue);
    }

    return (
        <Box>
            <MuiColorInput
                value={props.color}
                onChange={handleChange}
                format="hex"
            />
        </Box>
    );
}

export default ColorPicker;
