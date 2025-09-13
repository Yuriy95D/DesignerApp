import { useState } from 'react';
import { IconButton, Menu, MenuItem, Tooltip } from '@mui/material';
import { Widgets as ComponentIcon, WebAsset as ButtonIcon, CropLandscape as PocketIcon, Texture as ZipperIcon } from '@mui/icons-material';

interface ComponentMenuProps {
    onComponentSelect: (component: string) => void;
}

const ComponentMenu = ({ onComponentSelect }: ComponentMenuProps) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleComponentClick = (component: string) => {
        onComponentSelect(component);
        handleMenuClose();
    }

    return (
        <>
            <Tooltip title="Components">
                <IconButton onClick={handleMenuOpen}>
                    <ComponentIcon />
                </IconButton>
            </Tooltip>
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={() => handleComponentClick('button')}><ButtonIcon sx={{mr: 1}}/> Button</MenuItem>
                <MenuItem onClick={() => handleComponentClick('pocket')}><PocketIcon sx={{mr: 1}}/> Pocket</MenuItem>
                <MenuItem onClick={() => handleComponentClick('zipper')}><ZipperIcon sx={{mr: 1}}/> Zipper</MenuItem>
            </Menu>
        </>
    );
}

export default ComponentMenu;