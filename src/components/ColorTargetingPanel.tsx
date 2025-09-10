import { Box, Typography, Popover } from "@mui/material";
import { useState } from "react";
import { SketchPicker } from "react-color";

interface ColorTargetingPanelProps {
    garmentType: string;
    colors: { [key: string]: string };
    onColorChange: (part: string, color: string) => void;
}

const garmentParts: { [key: string]: string[] } = {
    'Shirt': ['body', 'sleeves', 'collar'],
    'Hoodie': ['body', 'sleeves', 'hood', 'pocket'],
    'Pants': ['leftLeg', 'rightLeg', 'cuffs']
};

function ColorTargetingPanel({ garmentType, colors, onColorChange }: ColorTargetingPanelProps) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [activePart, setActivePart] = useState<null | string>(null);

    const handleClick = (event: React.MouseEvent<HTMLElement>, part: string) => {
        setAnchorEl(event.currentTarget);
        setActivePart(part);
    };

    const handleClose = () => {
        setAnchorEl(null);
        setActivePart(null);
    };

    const handleColorChange = (color: any) => {
        if (activePart) {
            onColorChange(activePart, color.hex);
        }
    };

    const open = Boolean(anchorEl);
    const id = open ? 'color-picker-popover' : undefined;

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Color Palette</Typography>
            {garmentParts[garmentType]?.map(part => (
                <Box key={part} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Typography sx={{ flexGrow: 1 }}>{part.charAt(0).toUpperCase() + part.slice(1)}</Typography>
                    <Box
                        sx={{
                            width: 30,
                            height: 30,
                            backgroundColor: colors[part] || '#ddd',
                            border: '1px solid #ccc',
                            cursor: 'pointer'
                        }}
                        onClick={(e) => handleClick(e, part)}
                    />
                </Box>
            ))}
            <Popover
                id={id}
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
            >
                <SketchPicker
                    color={activePart ? colors[activePart] : undefined}
                    onChangeComplete={handleColorChange}
                />
            </Popover>
        </Box>
    );
}

export default ColorTargetingPanel;
