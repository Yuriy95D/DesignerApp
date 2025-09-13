import { Box, Typography, Button, IconButton } from "@mui/material";
import { Visibility, VisibilityOff, Delete, KeyboardArrowUp, KeyboardArrowDown } from '@mui/icons-material';
import type { Layer as LayerType } from "../../../types";

interface LayerManagerProps {
    layers: LayerType[];
    onAddLayer: () => void;
    onDeleteLayer: (layerId: string) => void;
    onToggleLayerVisibility: (layerId: string) => void;
    onMoveLayerUp: (layerId: string) => void;
    onMoveLayerDown: (layerId: string) => void;
}

const LayerManager = ({ layers, onAddLayer, onDeleteLayer, onToggleLayerVisibility, onMoveLayerUp, onMoveLayerDown }: LayerManagerProps) => {
    return (
        <Box>
            <Typography gutterBottom>Layers</Typography>
            <Button onClick={onAddLayer} fullWidth>Add Layer</Button>
            {layers.map((layer) => (
                <Box key={layer.id} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1 }}>
                    <Typography>{layer.name}</Typography>
                    <Box>
                        <IconButton onClick={() => onToggleLayerVisibility(layer.id)}>
                            {layer.visible ? <Visibility /> : <VisibilityOff />}
                        </IconButton>
                        <IconButton onClick={() => onMoveLayerUp(layer.id)}>
                            <KeyboardArrowUp />
                        </IconButton>
                        <IconButton onClick={() => onMoveLayerDown(layer.id)}>
                            <KeyboardArrowDown />
                        </IconButton>
                        <IconButton onClick={() => onDeleteLayer(layer.id)}>
                            <Delete />
                        </IconButton>
                    </Box>
                </Box>
            ))}
        </Box>
    );
}

export default LayerManager;