import { Box, Paper, Typography } from '@mui/material';
import LayerManager from './rightPanel/LayerManager';
import PropertiesPanel from './properties/PropertiesPanel';
import type { Layer as LayerType, CanvasObject } from '../../../types';

interface RightPanelProps {
    selectedLayers: LayerType[];
    onUpdateLayer: (layerId: string, properties: Partial<CanvasObject>) => void;
    onColorChange: (color: string) => void;
    brushColor: string;
    brushSize: number;
    onBrushSizeChange: (size: number) => void;
    opacity: number;
    onOpacityChange: (opacity: number) => void;
    onTextureChange: (textureId: string | null) => void;
    activeTexture: string | null;
    activeTool: string;
    stitchStyle: string;
    onStitchStyleChange: (style: string) => void;
    stitchColor: string;
    onStitchColorChange: (color: string) => void;
    stitchWidth: number;
    onStitchWidthChange: (width: number) => void;
    layers: LayerType[];
    onAddLayer: () => void;
    onDeleteLayer: (layerId: string) => void;
    onToggleLayerVisibility: (layerId: string) => void;
    onMoveLayerUp: (layerId: string) => void;
    onMoveLayerDown: (layerId: string) => void;
}

const RightPanel = (props: RightPanelProps) => {
    return (
        <Paper elevation={0} sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>Properties</Typography>
            <PropertiesPanel {...props} />
            <Box sx={{ mt: 4 }}>
                <LayerManager 
                    layers={props.layers}
                    onAddLayer={props.onAddLayer}
                    onDeleteLayer={props.onDeleteLayer}
                    onToggleLayerVisibility={props.onToggleLayerVisibility}
                    onMoveLayerUp={props.onMoveLayerUp}
                    onMoveLayerDown={props.onMoveLayerDown}
                />
            </Box>
        </Paper>
    );
}

export default RightPanel;