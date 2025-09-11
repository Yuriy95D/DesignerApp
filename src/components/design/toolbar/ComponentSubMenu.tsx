import { Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import { components } from '../../../services/componentService';

interface ComponentSubMenuProps {
  anchorEl: null | HTMLElement;
  onClose: () => void;
  onSelectComponent: (component: string) => void;
}

const ComponentSubMenu = ({ anchorEl, onClose, onSelectComponent }: ComponentSubMenuProps) => {
  return (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={onClose}
    >
      {components.map((component) => (
        <MenuItem key={component.id} onClick={() => onSelectComponent(component.id)}>
          <ListItemIcon>
            <img src={component.image} alt={component.name} width={24} height={24} />
          </ListItemIcon>
          <ListItemText>{component.name}</ListItemText>
        </MenuItem>
      ))}
    </Menu>
  );
};

export default ComponentSubMenu;
