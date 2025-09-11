import { Paper, Menu, MenuItem } from '@mui/material';

interface ShapeSubMenuProps {
  anchorEl: null | HTMLElement;
  onClose: () => void;
  onSelectShape: (shape: string) => void;
}

const ShapeSubMenu = ({ anchorEl, onClose, onSelectShape }: ShapeSubMenuProps) => {
  return (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
    >
      <MenuItem onClick={() => onSelectShape('rect')}>Rectangle</MenuItem>
      <MenuItem onClick={() => onSelectShape('circle')}>Circle</MenuItem>
      <MenuItem onClick={() => onSelectShape('arrow')}>Arrow</MenuItem>
    </Menu>
  );
};

export default ShapeSubMenu;
