import { Box, Paper, Typography, Button, IconButton } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import LayerItem from './LayerItem';
import type { Layer } from '../../../types';

interface LayerManagerProps {
    layers: Layer[];
    onAddLayer: () => void;
    onDeleteLayer: (layerId: string) => void;
    onToggleLayerVisibility: (layerId: string) => void;
    onMoveLayerUp: (layerId: string) => void;
    onMoveLayerDown: (layerId: string) => void;
}

const LayerManager = ({ layers = [], onAddLayer, onDeleteLayer, onToggleLayerVisibility, onMoveLayerUp, onMoveLayerDown }: LayerManagerProps) => {
  return (
    <Paper 
        elevation={3} 
        sx={{ 
            p: 2, 
            width: 300,
            position: 'absolute',
            bottom: (theme) => theme.spacing(2),
            right: (theme) => theme.spacing(2),
            zIndex: 1200
        }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography variant="h6">Layers</Typography>
        <Button startIcon={<AddIcon />} onClick={onAddLayer} variant="contained" size="small">
            Add Layer
        </Button>
      </Box>
      
      {layers.map((layer, index) => (
        <LayerItem 
            key={layer.id}
            layer={layer}
            onDelete={onDeleteLayer}
            onToggleVisibility={onToggleLayerVisibility}
            onMoveUp={onMoveLayerUp}
            onMoveDown={onMoveLayerDown}
            isFirst={index === 0}
            isLast={index === layers.length - 1}
        />
      ))}
    </Paper>
  );
};

export default LayerManager;
