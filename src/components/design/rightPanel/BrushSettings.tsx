import { Box, Typography, Slider, TextField } from "@mui/material";

interface BrushSettingsProps {
    brushColor: string;
    onColorChange: (color: string) => void;
    brushSize: number;
    onBrushSizeChange: (size: number) => void;
    opacity: number;
    onOpacityChange: (opacity: number) => void;
}

const BrushSettings = ({ brushColor, onColorChange, brushSize, onBrushSizeChange, opacity, onOpacityChange }: BrushSettingsProps) => {
    return (
        <Box>
            <Typography gutterBottom>Brush Settings</Typography>
            <TextField
                label="Color"
                type="color"
                value={brushColor}
                onChange={(e) => onColorChange(e.target.value)}
                fullWidth
                sx={{ mb: 2 }}
            />
            <Typography gutterBottom>Brush Size</Typography>
            <Slider
                value={brushSize}
                onChange={(_, newValue) => onBrushSizeChange(newValue as number)}
                min={1}
                max={50}
                valueLabelDisplay="auto"
            />
            <Typography gutterBottom>Opacity</Typography>
            <Slider
                value={opacity}
                onChange={(_, newValue) => onOpacityChange(newValue as number)}
                min={0}
                max={1}
                step={0.1}
                valueLabelDisplay="auto"
            />
        </Box>
    );
}

export default BrushSettings;