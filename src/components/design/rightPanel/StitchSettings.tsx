import { Box, Typography, Select, MenuItem, TextField } from "@mui/material";

interface StitchSettingsProps {
    stitchStyle: string;
    onStitchStyleChange: (style: string) => void;
    stitchColor: string;
    onStitchColorChange: (color: string) => void;
    stitchWidth: number;
    onStitchWidthChange: (width: number) => void;
}

const StitchSettings = ({ stitchStyle, onStitchStyleChange, stitchColor, onStitchColorChange, stitchWidth, onStitchWidthChange }: StitchSettingsProps) => {
    return (
        <Box>
            <Typography gutterBottom>Stitch Settings</Typography>
            <Select
                value={stitchStyle}
                onChange={(e) => onStitchStyleChange(e.target.value)}
                fullWidth
                sx={{ mb: 2 }}
            >
                <MenuItem value="single">Single</MenuItem>
                <MenuItem value="double">Double</MenuItem>
                <MenuItem value="zigzag">Zigzag</MenuItem>
            </Select>
            <TextField
                label="Color"
                type="color"
                value={stitchColor}
                onChange={(e) => onStitchColorChange(e.target.value)}
                fullWidth
                sx={{ mb: 2 }}
            />
            <TextField
                label="Width"
                type="number"
                value={stitchWidth}
                onChange={(e) => onStitchWidthChange(parseInt(e.target.value))}
                fullWidth
                sx={{ mb: 2 }}
            />
        </Box>
    );
}

export default StitchSettings;