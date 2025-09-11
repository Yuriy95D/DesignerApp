import { useState } from 'react';
import { Box, Tabs, Tab, Paper, Typography, Slider, Select, MenuItem, Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { CirclePicker } from 'react-color';
import { getStitchStyles } from '../../services/stitchService';
import { getTextures } from '../../services/textureService';
import LayerItem from './LayerItem';
import type { Layer, CanvasObject } from '../../types';

interface RightPanelProps {
    selectedLayers: Layer[];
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
    layers: Layer[];
    onAddLayer: () => void;
    onDeleteLayer: (layerId: string) => void;
    onToggleLayerVisibility: (layerId: string) => void;
    onMoveLayerUp: (layerId: string) => void;
    onMoveLayerDown: (layerId: string) => void;
}

const PropertiesPanelComponent = (props: RightPanelProps) => {
    const {
        activeTool,
        brushColor,
        onColorChange,
        brushSize,
        onBrushSizeChange,
        opacity,
        onOpacityChange,
        activeTexture,
        onTextureChange,
        stitchStyle,
        onStitchStyleChange,
        stitchColor,
        onStitchColorChange,
        stitchWidth,
        onStitchWidthChange,
    } = props;

    const textures = getTextures();
    const stitchStyles = getStitchStyles();

    return (
        <Box>
            <Typography variant="h6">Properties</Typography>
            { activeTool === 'brush' || activeTool === 'pen' || activeTool === 'rect' || activeTool === 'circle' || activeTool === 'arrow' || activeTool === 'text' ? (
                <>
                    <Typography gutterBottom>Color</Typography>
                    <CirclePicker color={brushColor} onChangeComplete={(color) => onColorChange(color.hex)} />
                    <Typography gutterBottom>Brush Size</Typography>
                    <Slider value={brushSize} onChange={(_e, v) => onBrushSizeChange(v as number)} min={1} max={50} />
                    <Typography gutterBottom>Opacity</Typography>
                    <Slider value={opacity} onChange={(_e, v) => onOpacityChange(v as number)} min={0} max={1} step={0.1} />
                </>
            ) : null }

            { activeTool === 'rect' || activeTool === 'circle' ? (
                 <>
                    <Typography gutterBottom>Texture</Typography>
                    <Select
                        value={activeTexture || ''}
                        onChange={(e) => onTextureChange(e.target.value as string)}
                        fullWidth
                    >
                        <MenuItem value="">None</MenuItem>
                        {textures.map((texture) => (
                            <MenuItem key={texture.id} value={texture.id}>{texture.name}</MenuItem>
                        ))}
                    </Select>
                 </>
            ) : null }
            { activeTool === 'stitch' ? (
                <>
                    <Typography gutterBottom>Stitch Style</Typography>
                    <Select
                        value={stitchStyle}
                        onChange={(e) => onStitchStyleChange(e.target.value as string)}
                        fullWidth
                    >
                        {stitchStyles.map((style) => (
                            <MenuItem key={style.id} value={style.id}>{style.name}</MenuItem>
                        ))}
                    </Select>
                    <Typography gutterBottom>Stitch Color</Typography>
                    <CirclePicker color={stitchColor} onChangeComplete={(color) => onStitchColorChange(color.hex)} />
                    <Typography gutterBottom>Stitch Width</Typography>
                    <Slider value={stitchWidth} onChange={(_e, v) => onStitchWidthChange(v as number)} min={1} max={10} />
                </>
            ) : null}
        </Box>
    )
}

const LayerManagerComponent = ({ layers = [], onAddLayer, onDeleteLayer, onToggleLayerVisibility, onMoveLayerUp, onMoveLayerDown }: RightPanelProps) => {
    return (
      <Box>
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
      </Box>
    );
  };

function TabPanel(props: {
    children?: React.ReactNode;
    index: number;
    value: number;
  }) {
    const { children, value, index, ...other } = props;
  
    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && (
          <Box sx={{ p: 3 }}>
            {children}
          </Box>
        )}
      </div>
    );
  }

function RightPanel(props: RightPanelProps) {
  const [tabIndex, setTabIndex] = useState(0);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  return (
    <Paper elevation={0} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tabIndex} onChange={handleTabChange} aria-label="Properties and Layers tabs" variant="fullWidth">
            <Tab label="Properties" />
            <Tab label="Layers" />
            </Tabs>
        </Box>
        <TabPanel value={tabIndex} index={0}>
            <PropertiesPanelComponent {...props} />
        </TabPanel>
        <TabPanel value={tabIndex} index={1}>
            <LayerManagerComponent {...props} />
        </TabPanel>
    </Paper>
  );
}

export default RightPanel;
