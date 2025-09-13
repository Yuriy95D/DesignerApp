import { Box, Typography, Slider, Select, MenuItem, TextField } from '@mui/material';
import ColorPicker from './ColorPicker';
import TextureSelector from './TextureSelector';
import type { Layer, CanvasObject } from '../../../types';

interface PropertiesPanelProps {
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
}

const PropertiesPanel = (props: PropertiesPanelProps) => {

    const selectedLayer = props.selectedLayers[0];

    const handlePropertyChange = (property: keyof CanvasObject, value: string | number | string[] | null) => {
        if (selectedLayer) {
            props.onUpdateLayer(selectedLayer.id, { [property]: value });
        }
    }

    const renderTextProperties = () => (
        <Box>
            <TextField 
                label="Text"
                fullWidth
                value={selectedLayer?.objects[0]?.type === 'text' ? selectedLayer.objects[0].text : ''}
                onChange={(e) => handlePropertyChange('text', e.target.value)}
                sx={{mb: 2}}
            />
             <TextField 
                label="Font Size"
                type="number"
                fullWidth
                value={selectedLayer?.objects[0]?.type === 'text' ? selectedLayer.objects[0].fontSize : 20}
                onChange={(e) => handlePropertyChange('fontSize', parseInt(e.target.value))}
                sx={{mb: 2}}
            />
        </Box>
    )

    const renderShapeProperties = () => (
        <Box>
            <Typography gutterBottom>Fill Color</Typography>
            <ColorPicker 
                color={selectedLayer?.objects[0]?.type === 'shape' ? selectedLayer.objects[0].fill : props.brushColor}
                onChange={(color) => handlePropertyChange('fill', color)}
            />
            <Typography gutterBottom sx={{mt: 2}}>Opacity</Typography>
            <Slider 
                value={selectedLayer?.objects[0]?.opacity ?? props.opacity}
                onChange={(_, value) => handlePropertyChange('opacity', value as number)}
                min={0}
                max={1}
                step={0.1}
            />
            <Typography gutterBottom sx={{mt: 2}}>Texture</Typography>
            <TextureSelector 
                activeTexture={selectedLayer?.objects[0]?.texture ?? props.activeTexture}
                onTextureChange={(texture) => handlePropertyChange('texture', texture)}
            />
        </Box>
    )

    const renderBrushProperties = () => (
        <Box>
            <Typography gutterBottom>Brush Color</Typography>
            <ColorPicker 
                color={props.brushColor}
                onChange={props.onColorChange}
            />
            <Typography gutterBottom sx={{mt: 2}}>Brush Size</Typography>
            <Slider 
                value={props.brushSize}
                onChange={(_, value) => props.onBrushSizeChange(value as number)}
                min={1}
                max={50}
                step={1}
            />
             <Typography gutterBottom sx={{mt: 2}}>Opacity</Typography>
             <Slider 
                 value={props.opacity}
                 onChange={(_, value) => props.onOpacityChange(value as number)}
                 min={0}
                 max={1}
                 step={0.1}
             />
        </Box>
    )

    const renderStitchProperties = () => (
        <Box>
            <Typography gutterBottom>Stitch Style</Typography>
            <Select
                value={props.stitchStyle}
                onChange={(e) => props.onStitchStyleChange(e.target.value)}
                fullWidth
            >
                <MenuItem value="single">Single</MenuItem>
                <MenuItem value="double">Double</MenuItem>
                <MenuItem value="zigzag">Zigzag</MenuItem>
            </Select>

            <Typography gutterBottom sx={{mt: 2}}>Stitch Color</Typography>
            <ColorPicker 
                color={props.stitchColor}
                onChange={props.onStitchColorChange}
            />

            <Typography gutterBottom sx={{mt: 2}}>Stitch Width</Typography>
            <Slider 
                value={props.stitchWidth}
                onChange={(_, value) => props.onStitchWidthChange(value as number)}
                min={1}
                max={10}
                step={1}
            />
        </Box>
    )

    const renderActiveToolProperties = () => {
        if(selectedLayer) {
            const objectType = selectedLayer.objects[0]?.type;
            if (objectType === 'text') return renderTextProperties();
            if (objectType === 'shape') return renderShapeProperties();
        }

        switch(props.activeTool) {
            case 'brush':
            case 'pen':
            case 'eraser':
                return renderBrushProperties();
            case 'stitch':
                return renderStitchProperties();
            default:
                return <Typography>Select an object to edit its properties.</Typography>
        }
    }

    return (
        <Box>
           {renderActiveToolProperties()}
        </Box>
    );
}

export default PropertiesPanel;
