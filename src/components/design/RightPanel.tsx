import { useState } from 'react';
import { Box, Tabs, Tab, Paper } from '@mui/material';
import PropertiesPanel from './properties/PropertiesPanel';
import LayerManager from './layers/LayerManager';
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
            <PropertiesPanel {...props} />
        </TabPanel>
        <TabPanel value={tabIndex} index={1}>
            <LayerManager {...props} />
        </TabPanel>
    </Paper>
  );
}

export default RightPanel;
