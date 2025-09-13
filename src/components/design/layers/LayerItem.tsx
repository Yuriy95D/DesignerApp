import { Box, Typography, IconButton } from '@mui/material';
import { Visibility, VisibilityOff, Delete, KeyboardArrowUp, KeyboardArrowDown } from '@mui/icons-material';
import type { Layer } from '../../../types';

interface LayerItemProps {
    layer: Layer;
    onDelete: (layerId: string) => void;
    onToggleVisibility: (layerId: string) => void;
    onMoveUp: (layerId: string) => void;
    onMoveDown: (layerId: string) => void;
    isFirst: boolean;
    isLast: boolean;
}

const LayerItem = ({ layer, onDelete, onToggleVisibility, onMoveUp, onMoveDown, isFirst, isLast }: LayerItemProps) => {
  return (
    <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        p: 1, 
        borderBottom: 1, 
        borderColor: 'divider' 
    }}>
        <Typography variant="body2">{layer.name}</Typography>
        <Box>
            <IconButton size="small" onClick={() => onToggleVisibility(layer.id)}>
                {layer.visible ? <Visibility /> : <VisibilityOff />}
            </IconButton>
            <IconButton size="small" onClick={() => onMoveUp(layer.id)} disabled={isFirst}>
                <KeyboardArrowUp />
            </IconButton>
            <IconButton size="small" onClick={() => onMoveDown(layer.id)} disabled={isLast}>
                <KeyboardArrowDown />
            </IconButton>
            <IconButton size="small" onClick={() => onDelete(layer.id)}>
                <Delete />
            </IconButton>
        </Box>
    </Box>
  );
};

export default LayerItem;
