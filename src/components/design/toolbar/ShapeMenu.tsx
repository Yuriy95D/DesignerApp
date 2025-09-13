import { useState } from 'react';
import { IconButton, Menu, MenuItem, Tooltip } from '@mui/material';
import { Category as ShapeIcon, CropSquare as RectangleIcon, RadioButtonUnchecked as CircleIcon, ArrowForward as ArrowIcon } from '@mui/icons-material';

interface ShapeMenuProps {
    onShapeSelect: (shape: string) => void;
}

const ShapeMenu = ({ onShapeSelect }: ShapeMenuProps) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleShapeClick = (shape: string) => {
        onShapeSelect(shape);
        handleMenuClose();
    }

    return (
        <>
            <Tooltip title="Shapes">
                <IconButton onClick={handleMenuOpen}>
                    <ShapeIcon />
                </IconButton>
            </Tooltip>
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={() => handleShapeClick('rect')}><RectangleIcon sx={{mr: 1}}/> Rectangle</MenuItem>
                <MenuItem onClick={() => handleShapeClick('circle')}><CircleIcon sx={{mr: 1}}/> Circle</MenuItem>
                <MenuItem onClick={() => handleShapeClick('arrow')}><ArrowIcon sx={{mr: 1}}/> Arrow</MenuItem>
            </Menu>
        </>
    );
}

export default ShapeMenu;