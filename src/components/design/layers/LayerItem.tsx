import { Box, Typography, IconButton } from '@mui/material';
import {
    Visibility as VisibilityIcon,
    VisibilityOff as VisibilityOffIcon,
    Delete as DeleteIcon,
    ArrowUpward as ArrowUpwardIcon,
    ArrowDownward as ArrowDownwardIcon
} from '@mui/icons-material';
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
        <Box 
            sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                p: 1, 
                border: '1px solid', 
                borderColor: 'divider', 
                borderRadius: 1, 
                mb: 1 
            }}
        >
            <Typography>{layer.name}</Typography>
            <Box>
                <IconButton onClick={() => onToggleVisibility(layer.id)} size="small">
                    {layer.visible ? <VisibilityIcon /> : <VisibilityOffIcon />}
                </IconButton>
                <IconButton onClick={() => onDelete(layer.id)} size="small">
                    <DeleteIcon />
                </IconButton>
                <IconButton onClick={() => onMoveUp(layer.id)} size="small" disabled={isFirst}>
                    <ArrowUpwardIcon />
                </IconButton>
                <IconButton onClick={() => onMoveDown(layer.id)} size="small" disabled={isLast}>
                    <ArrowDownwardIcon />
                </IconButton>
            </Box>
        </Box>
    );
};

export default LayerItem;
