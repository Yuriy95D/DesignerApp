import { Box, Typography, Slider, Paper, Grid, Card, CardActionArea, CardMedia, CardContent, Divider, ToggleButtonGroup, ToggleButton, TextField } from '@mui/material';
import { textures } from '../../../services/textureService';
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

function PropertiesPanel({ 
  selectedLayers,
  onUpdateLayer,
  onColorChange, 
  brushColor,
  brushSize, 
  onBrushSizeChange, 
  opacity, 
  onOpacityChange,
  onTextureChange,
  activeTexture,
  activeTool,
  stitchStyle,
  onStitchStyleChange,
  stitchColor,
  onStitchColorChange,
  stitchWidth,
  onStitchWidthChange
}: PropertiesPanelProps) {

    const selectedLayer = selectedLayers[0];
    const selectedObject = selectedLayer?.objects[0];

    const handlePropertyChange = (prop: keyof CanvasObject, value: any) => {
        if (selectedLayer) {
            onUpdateLayer(selectedLayer.id, { [prop]: value });
        }
    };

    const renderSelectedObjectProperties = () => {
        if (!selectedObject) return null;

        return (
            <Box>
                <Typography variant="h6" gutterBottom>Properties</Typography>
                { 'fill' in selectedObject && (
                    <Box mt={2}>
                        <Typography gutterBottom>Fill Color</Typography>
                        <input type="color" value={selectedObject.fill} onChange={(e) => handlePropertyChange('fill', e.target.value)} style={{width: '100%', height: '40px', border: 'none', cursor: 'pointer'}} />
                    </Box>
                )}
                { 'opacity' in selectedObject && (
                    <Box mt={2}>
                        <Typography gutterBottom>Opacity</Typography>
                        <Slider value={selectedObject.opacity} onChange={(_, value) => handlePropertyChange('opacity', value as number)} min={0} max={1} step={0.1} />
                    </Box>
                )}
                { selectedObject.type === 'text' && (
                    <Box mt={2}>
                         <Typography gutterBottom>Font Size</Typography>
                         <Slider value={selectedObject.fontSize} onChange={(_, value) => handlePropertyChange('fontSize', value as number)} min={8} max={120} />
                         <Typography gutterBottom>Text</Typography>
                         <TextField fullWidth value={selectedObject.text} onChange={(e) => handlePropertyChange('text', e.target.value)} />
                    </Box>
                )}
            </Box>
        )
    }

    const renderToolProperties = () => (
        <>
            {activeTool === 'stitch' ? (
                <Box>
                    <Typography gutterBottom>Stitch Color</Typography>
                    <input type="color" value={stitchColor} onChange={(e) => onStitchColorChange(e.target.value)} style={{width: '100%', height: '40px', border: 'none', cursor: 'pointer'}} />
                    <Box mt={2}>
                        <Typography gutterBottom>Stitch Width</Typography>
                        <Slider value={stitchWidth} onChange={(_, value) => onStitchWidthChange(value as number)} min={1} max={10} />
                    </Box>
                    <Box mt={2}>
                        <Typography gutterBottom>Stitch Style</Typography>
                        <ToggleButtonGroup
                            value={stitchStyle}
                            exclusive
                            onChange={(_, value) => onStitchStyleChange(value)}
                            aria-label="stitch style"
                        >
                            <ToggleButton value="single" aria-label="single stitch">Single</ToggleButton>
                            <ToggleButton value="double" aria-label="double stitch">Double</ToggleButton>
                            <ToggleButton value="zigzag" aria-label="zig-zag stitch">Zig-Zag</ToggleButton>
                        </ToggleButtonGroup>
                    </Box>
                </Box>
            ) : (
                <>
                    <Box>
                        <Typography gutterBottom>Brush Color</Typography>
                        <input type="color" value={brushColor} onChange={(e) => onColorChange(e.target.value)} style={{width: '100%', height: '40px', border: 'none', cursor: 'pointer'}} />
                    </Box>

                    <Box mt={2}>
                        <Typography gutterBottom>Brush Size</Typography>
                        <Slider value={brushSize} onChange={(_, value) => onBrushSizeChange(value as number)} min={1} max={50} />
                    </Box>

                    <Box mt={2}>
                        <Typography gutterBottom>Opacity</Typography>
                        <Slider value={opacity} onChange={(_, value) => onOpacityChange(value as number)} min={0} max={1} step={0.1} />
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                        <Typography gutterBottom>Fabric Textures</Typography>
                        <Grid container spacing={1}>
                            {textures.map(texture => (
                                <Grid item xs={6} key={texture.id}>
                                    <Card
                                        sx={{
                                            border: activeTexture === texture.id ? '2px solid' : '2px solid transparent',
                                            borderColor: 'primary.main',
                                        }}
                                        onClick={() => onTextureChange(activeTexture === texture.id ? null : texture.id)}
                                    >
                                        <CardActionArea>
                                            <CardMedia
                                                component="img"
                                                height="80"
                                                image={texture.image}
                                                alt={texture.name}
                                            />
                                            <CardContent sx={{ p: 1 }}>
                                                <Typography variant="caption" component="div" sx={{ textAlign: 'center' }}>
                                                    {texture.name}
                                                </Typography>
                                            </CardContent>
                                        </CardActionArea>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </>
            )}
        </>
    )

    return (
        <Paper 
            elevation={3} 
            sx={{ 
                position: 'fixed', 
                right: 20, 
                top: '50%',
                transform: 'translateY(-50%)',
                padding: 2, 
                zIndex: 1300,
                width: 280,
                maxHeight: 'calc(100vh - 84px)',
                overflowY: 'auto',
            }}
        >
           {selectedObject ? renderSelectedObjectProperties() : renderToolProperties()}
        </Paper>
    );
}

export default PropertiesPanel;
