import { useState, useRef, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemText, Toolbar, CssBaseline, AppBar, Typography, Button, Slider, Popover, IconButton, Avatar, AvatarGroup, Divider, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import { Link } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import UndoIcon from '@mui/icons-material/Undo';
import RedoIcon from '@mui/icons-material/Redo';
import TextField from '@mui/material/TextField';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import PanToolIcon from '@mui/icons-material/PanTool';


// Garment Templates
import ShirtTemplate from '../components/garment-templates/ShirtTemplate';
import HoodieTemplate from '../components/garment-templates/HoodieTemplate';
import PantsTemplate from '../components/garment-templates/PantsTemplate';
import FormatColorFillIcon from '@mui/icons-material/FormatColorFill';
import FabricSimulator from '../components/FabricSimulator';
import GradientPicker from '../components/GradientPicker';
import StitchingPanel from '../components/StitchingPanel';
import GarmentOptionsPanel from '../components/GarmentOptionsPanel';
import ColorTargetingPanel from '../components/ColorTargetingPanel';
import TransformableObject from '../components/TransformableObject';

const drawerWidth = 240;

const garments = ['Shirt', 'Hoodie', 'Pants'];
const brushes = ['Pen', 'Marker', 'Spray', 'Eraser'];
const blendModes = ['source-over', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity'];


const mockCollaborators = [
    {uid: "1", displayName: "Guest User", photoURL: "https://i.pravatar.cc/150?u=a042581f4e29026704d"},
    {uid: "2", displayName: "John Doe", photoURL: "https://i.pravatar.cc/150?u=a042581f4e29026704e"},
    {uid: "3", displayName: "Jane Doe", photoURL: "https://i.pravatar.cc/150?u=a042581f4e29026704f"},
]

interface Point {
    x: number;
    y: number;
}

interface Stroke {
    id: string;
    points: Point[];
    brushType: string;
    brushColor: string;
    brushSize: number;
    brushOpacity: number;
}

interface Layer {
    id: number;
    name: string;
    canvasRef: React.RefObject<HTMLCanvasElement>;
    isHidden: boolean;
    blendMode: string;
    strokes: Stroke[];
    strokeHistory: Stroke[][]; 
    currentHistoryIndex: number;
}

export interface ImageObject {
    id: string;
    type: 'image';
    content: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
}

export interface TextObject {
    id: string;
    type: 'text';
    text: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    fontSize: number;
    fontFamily: string;
    color: string;
    fontWeight: string;
}


export type DesignObject = ImageObject | TextObject;


function Design() {
  const { id } = useParams();
  const [selectedGarment, setSelectedGarment] = useState('Shirt');
  const [fabricTexture, setFabricTexture] = useState<string | null>(null);
  const [selectedStitch, setSelectedStitch] = useState('single');
  // Shirt State
  const [collarType, setCollarType] = useState('crew');
  const [shirtFit, setShirtFit] = useState('regular');
  // Hoodie State
  const [hoodieFit, setHoodieFit] = useState('regular');
  const [hoodStyle, setHoodStyle] = useState('standard');
  const [pocketStyle, setPocketStyle] = useState('kangaroo');
  // Pants State
  const [pantsFit, setPantsFit] = useState('regular');
  const [pantsStyle, setPantsStyle] = useState('straight');
  // Color State
  const [garmentColors, setGarmentColors] = useState<{ [key: string]: string }>({});
  // Object State
  const [designObjects, setDesignObjects] = useState<DesignObject[]>([]);


  const [isDrawing, setIsDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);
  const [brushOpacity, setBrushOpacity] = useState(1);
  const [brushType, setBrushType] = useState('Pen');
  const [colorPickerAnchor, setColorPickerAnchor] = useState<null | HTMLElement>(null);
  const [layers, setLayers] = useState<Layer[]>([{id: 1, name: "Layer 1", canvasRef: useRef<HTMLCanvasElement>(null), isHidden: false, blendMode: 'source-over', strokes: [], strokeHistory: [[]], currentHistoryIndex: 0}]);
  const [activeLayerId, setActiveLayerId] = useState(1);
  const currentStrokeRef = useRef<Stroke | null>(null);

  // Zoom and Pan State
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPannable, setIsPannable] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef({ x: 0, y: 0 });

  const garmentTemplates: { [key: string]: JSX.Element } = {
    'Shirt': <ShirtTemplate fabricTexture={fabricTexture} stitchType={selectedStitch} collarType={collarType} shirtFit={shirtFit} colors={garmentColors} />,
    'Hoodie': <HoodieTemplate fabricTexture={fabricTexture} stitchType={selectedStitch} hoodieFit={hoodieFit} hoodStyle={hoodStyle} pocketStyle={pocketStyle} colors={garmentColors} />,
    'Pants': <PantsTemplate fabricTexture={fabricTexture} stitchType={selectedStitch} pantsFit={pantsFit} pantsStyle={pantsStyle} colors={garmentColors} />,
  };

  const redrawCanvas = useCallback((layer: Layer) => {
    const canvas = layer.canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    layer.strokes.forEach(stroke => {
        ctx.globalCompositeOperation = stroke.brushType === 'Eraser' ? 'destination-out' : layer.blendMode as GlobalCompositeOperation;

        if (stroke.brushType === 'Spray') {
            ctx.fillStyle = stroke.brushColor;
            stroke.points.forEach(point => {
                for (let i = 0; i < 30; i++) {
                    const angle = Math.random() * 2 * Math.PI;
                    const radius = Math.random() * stroke.brushSize;
                    const x = point.x + radius * Math.cos(angle);
                    const y = point.y + radius * Math.sin(angle);
                    ctx.globalAlpha = stroke.brushOpacity * Math.random();
                    ctx.beginPath();
                    ctx.arc(x, y, Math.random() * 2, 0, 2 * Math.PI);
                    ctx.fill();
                }
            });
        } else {
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.strokeStyle = stroke.brushColor;
            ctx.lineWidth = stroke.brushSize;
            ctx.globalAlpha = stroke.brushType === 'Marker' ? 0.5 * stroke.brushOpacity : stroke.brushOpacity;

            ctx.beginPath();
            if (stroke.points.length === 0) return;
            ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
            stroke.points.forEach(point => {
                ctx.lineTo(point.x, point.y);
            });
            ctx.stroke();
        }
    });
    
    // Reset to default blend mode for the main canvas
    ctx.globalCompositeOperation = 'source-over';
  }, []);

  useEffect(() => {
    layers.forEach(redrawCanvas);
  }, [layers, redrawCanvas]);

  const updateLayer = (layerId: number, update: Partial<Layer>) => {
      setLayers(prevLayers => prevLayers.map(l => l.id === layerId ? {...l, ...update} : l));
  }


  const handleUndo = () => {
    const activeLayer = layers.find(l => l.id === activeLayerId);
    if (activeLayer && activeLayer.currentHistoryIndex > 0) {
        const newIndex = activeLayer.currentHistoryIndex - 1;
        const strokes = activeLayer.strokeHistory[newIndex];
        updateLayer(activeLayerId, { strokes, currentHistoryIndex: newIndex });
    }
  }

  const handleRedo = () => {
      const activeLayer = layers.find(l => l.id === activeLayerId);
      if (activeLayer && activeLayer.currentHistoryIndex < activeLayer.strokeHistory.length - 1) {
          const newIndex = activeLayer.currentHistoryIndex + 1;
          const strokes = activeLayer.strokeHistory[newIndex];
          updateLayer(activeLayerId, { strokes, currentHistoryIndex: newIndex });
      }
  }

  const getTransformedPoint = (x: number, y: number) => {
      return {
          x: (x - pan.x) / zoom,
          y: (y - pan.y) / zoom,
      }
  }


  const startDrawing = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if(isPannable) {
        setIsPanning(true);
        panStartRef.current = { x: event.clientX, y: event.clientY };
        return;
    }
    setIsDrawing(true);
    const { offsetX, offsetY } = event.nativeEvent;
    const point = getTransformedPoint(offsetX, offsetY);
    currentStrokeRef.current = {
        id: Date.now().toString(),
        points: [point],
        brushType,
        brushColor,
        brushSize,
        brushOpacity
    };
  };

  const draw = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if(isPanning) {
        const dx = event.clientX - panStartRef.current.x;
        const dy = event.clientY - panStartRef.current.y;
        setPan(prevPan => ({ x: prevPan.x + dx, y: prevPan.y + dy }));
        panStartRef.current = { x: event.clientX, y: event.clientY };
        return;
    }

    if (!isDrawing || !currentStrokeRef.current) return;
    const { offsetX, offsetY } = event.nativeEvent;
    const point = getTransformedPoint(offsetX, offsetY);
    
    const activeLayer = layers.find(l => l.id === activeLayerId);
    if (!activeLayer || !activeLayer.canvasRef.current) return;

    const ctx = activeLayer.canvasRef.current.getContext('2d');
    if (!ctx) return;

    if (brushType === 'Spray') {
        for (let i = 0; i < 30; i++) {
            const angle = Math.random() * 2 * Math.PI;
            const radius = Math.random() * brushSize;
            const x = point.x + radius * Math.cos(angle);
            const y = point.y + radius * Math.sin(angle);
            ctx.fillStyle = brushColor;
            ctx.globalAlpha = brushOpacity * Math.random();
            ctx.beginPath();
            ctx.arc(x, y, Math.random() * 2, 0, 2 * Math.PI);
            ctx.fill();
        }
    } else {
        currentStrokeRef.current.points.push(point);
        const tempStrokes = [...activeLayer.strokes, currentStrokeRef.current];
        redrawCanvas({...activeLayer, strokes: tempStrokes});
    }
  };

  const stopDrawing = () => {
    if(isPanning) {
        setIsPanning(false);
        return;
    }
    setIsDrawing(false);
    if (!currentStrokeRef.current) return;
    
    const activeLayer = layers.find(l => l.id === activeLayerId);
    if(activeLayer) {
        const newStrokes = [...activeLayer.strokes, currentStrokeRef.current];
        const newHistory = activeLayer.strokeHistory.slice(0, activeLayer.currentHistoryIndex + 1);
        newHistory.push(newStrokes);

        updateLayer(activeLayerId, { 
            strokes: newStrokes,
            strokeHistory: newHistory,
            currentHistoryIndex: newHistory.length - 1
        });
    }

    currentStrokeRef.current = null;
  };

  const handleGarmentChange = (garment: string) => {
    setSelectedGarment(garment);
  }

  const handleAddLayer = () => {
      const newLayer: Layer = {
          id: Date.now(), 
          name: `Layer ${layers.length + 1}`,
          canvasRef: React.createRef<HTMLCanvasElement>(),
          isHidden: false,
          blendMode: 'source-over',
          strokes: [],
          strokeHistory: [[]],
          currentHistoryIndex: 0,
      }
      setLayers([...layers, newLayer]);
      setActiveLayerId(newLayer.id)
  }

  const handleDeleteLayer = (id: number) => {
    setLayers(layers.filter(l => l.id !== id));
    if(activeLayerId === id) {
        setActiveLayerId(layers[0]?.id || 0);
    }
  }

  const handleColorChange = (part: string, color: string) => {
      setGarmentColors(prev => ({...prev, [part]: color}));
  }

  const handleAddImage = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (e) => {
          const newObject: ImageObject = {
              id: Date.now().toString(),
              type: 'image',
              content: e.target?.result as string,
              x: 100,
              y: 100,
              width: 200,
              height: 200,
              rotation: 0
          }
          setDesignObjects(prev => [...prev, newObject]);
      }
      reader.readAsDataURL(file);
  }

  const handleAddText = () => {
      const newObject: TextObject = {
          id: Date.now().toString(),
          type: 'text',
          text: "Hello World",
          x: 100,
          y: 100,
          width: 200,
          height: 100,
          rotation: 0,
          fontSize: 48,
          fontFamily: "Arial",
          color: "#000000",
          fontWeight: "normal",
      }
      setDesignObjects(prev => [...prev, newObject]);
  }

  const handleObjectTransform = (id: string, transform: Partial<DesignObject>) => {
      setDesignObjects(prev => prev.map(obj => obj.id === id ? {...obj, ...transform} : obj));
  }

  const handleExport = () => {
    const data = { 
        layers: layers.map(l => ({...l, canvasRef: null, strokeHistory: []})), 
        selectedStitch, 
        collarType, 
        shirtFit, 
        hoodieFit, 
        hoodStyle, 
        pocketStyle,
        pantsFit,
        pantsStyle,
        garmentColors,
        designObjects
    }; 
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'design.json';
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (e) => {
          try {
            const result = e.target?.result as string;
            const data = JSON.parse(result);
            if (data.layers) {
                const newLayers = data.layers.map((l: any) => ({...l, canvasRef: React.createRef<HTMLCanvasElement>(), strokeHistory: [l.strokes || []], currentHistoryIndex: 0 }))
                setLayers(newLayers);
            }
            if(data.selectedStitch) setSelectedStitch(data.selectedStitch);
            if(data.collarType) setCollarType(data.collarType);
            if(data.shirtFit) setShirtFit(data.shirtFit);
            if(data.hoodieFit) setHoodieFit(data.hoodieFit);
            if(data.hoodStyle) setHoodStyle(data.hoodStyle);
            if(data.pocketStyle) setPocketStyle(data.pocketStyle);
            if(data.pantsFit) setPantsFit(data.pantsFit);
            if(data.pantsStyle) setPantsStyle(data.pantsStyle);
            if(data.garmentColors) setGarmentColors(data.garmentColors);
            if(data.designObjects) setDesignObjects(data.designObjects);

          } catch (error) {
              console.error("Error parsing JSON file:", error);
          }
      }
      reader.readAsText(file);
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
            <Typography variant="h6" noWrap component="div">
                Clothing Design App
            </Typography>
            <Box sx={{ flexGrow: 1 }} />
            <AvatarGroup max={4} sx={{mr: 2}}>
                {mockCollaborators.map(c => <Avatar key={c.uid} alt={c.displayName} src={c.photoURL} />)}
            </AvatarGroup>
            <Button color="inherit" component={Link} to="/">Home</Button>
            <Button color="inherit" component={Link} to="/profile">Profile</Button>
            <Button color="inherit" onClick={handleExport}>Export</Button>
            <Button component="label" color="inherit">
                Import
                <input type="file" accept=".json" hidden onChange={handleImport} />
            </Button>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            <ListItemText primary="Garments" sx={{ px: 2, pt: 1 }} />
            {garments.map((text) => (
              <ListItem key={text} disablePadding>
                <ListItemButton onClick={() => handleGarmentChange(text)} selected={selectedGarment === text}>
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
           <Box sx={{p: 2}}>
             <FabricSimulator onSelectFabric={setFabricTexture} />
           </Box>
          <Divider />
           <StitchingPanel selectedStitch={selectedStitch} onSelectStitch={setSelectedStitch} />
           <Divider />
            <ColorTargetingPanel garmentType={selectedGarment} colors={garmentColors} onColorChange={handleColorChange} />
           <Divider />
            {selectedGarment === 'Shirt' && 
                <GarmentOptionsPanel 
                    options={[{
                        label: 'Collar',
                        value: collarType,
                        onChange: setCollarType,
                        items: ['crew', 'v-neck', 'polo']
                    },
                    {
                        label: 'Fit',
                        value: shirtFit,
                        onChange: setShirtFit,
                        items: ['slim', 'regular', 'oversized']
                    }]}
                />}
            {selectedGarment === 'Hoodie' && 
                <GarmentOptionsPanel 
                    options={[{
                        label: 'Fit',
                        value: hoodieFit,
                        onChange: setHoodieFit,
                        items: ['slim', 'regular', 'oversized']
                    },
                    {
                        label: 'Hood',
                        value: hoodStyle,
                        onChange: setHoodStyle,
                        items: ['standard', 'oversized']
                    },
                    {
                        label: 'Pocket',
                        value: pocketStyle,
                        onChange: setPocketStyle,
                        items: ['kangaroo', 'none']
                    }]}
                />}
            {selectedGarment === 'Pants' && 
                <GarmentOptionsPanel 
                    options={[{
                        label: 'Fit',
                        value: pantsFit,
                        onChange: setPantsFit,
                        items: ['slim', 'regular', 'bootcut']
                    },
                    {
                        label: 'Style',
                        value: pantsStyle,
                        onChange: setPantsStyle,
                        items: ['straight', 'cuffed']
                    }]}
                />}
          <Divider />
          <List>
             <ListItem sx={{ justifyContent: 'space-between'}}>
                <ListItemText primary="Layers" />
                <IconButton onClick={handleAddLayer} size="small">
                    <AddIcon />
                </IconButton>
            </ListItem>
            {layers.map(layer => (
                <ListItem key={layer.id} disablePadding secondaryAction={
                    <IconButton edge="end" aria-label="delete" onClick={() => handleDeleteLayer(layer.id)}>
                        <DeleteIcon />
                    </IconButton>
                }>
                    <ListItemButton selected={activeLayerId === layer.id} onClick={() => setActiveLayerId(layer.id)}>
                         <FormControl fullWidth sx={{mr: 2}}>
                            <InputLabel>Blend</InputLabel>
                            <Select value={layer.blendMode} label="Blend" onChange={(e) => updateLayer(layer.id, { blendMode: e.target.value}) } onClick={(e) => e.stopPropagation()}>
                                {blendModes.map(b => <MenuItem key={b} value={b}>{b}</MenuItem>)}
                            </Select>
                        </FormControl>
                        <ListItemText primary={layer.name} />
                    </ListItemButton>
                </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3, position: 'relative' }}>
        <Toolbar />
        <Typography variant="h4" gutterBottom>Design: {id}</Typography>

        <Box sx={{ position: 'absolute', top: 100, right: 20, display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center', width: 200}}>
            <Button component="label" variant="contained">
                Add Image
                <input type="file" accept="image/*" hidden onChange={handleAddImage} />
            </Button>
             <Button onClick={handleAddText} variant="contained">Add Text</Button>
          <Box sx={{display: 'flex', justifyContent: 'space-around', width: '100%', mt: 2}}>
            <IconButton onClick={handleUndo}><UndoIcon/></IconButton>
            <IconButton onClick={handleRedo}><RedoIcon/></IconButton>
          </Box>
          <Box sx={{display: 'flex', justifyContent: 'space-around', width: '100%', mt: 2}}>
            <IconButton onClick={() => setZoom(z => z + 0.1)}><ZoomInIcon/></IconButton>
            <IconButton onClick={() => setZoom(z => z - 0.1)}><ZoomOutIcon/></IconButton>
            <IconButton onClick={() => setIsPannable(!isPannable)} color={isPannable ? "primary" : "default"}><PanToolIcon/></IconButton>
            </Box>
          <FormControl fullWidth>
            <InputLabel>Brush</InputLabel>
            <Select value={brushType} label="Brush" onChange={(e) => setBrushType(e.target.value)}>
              {brushes.map(b => <MenuItem key={b} value={b}>{b}</MenuItem>)}
            </Select>
          </FormControl>
          <IconButton onClick={(e) => setColorPickerAnchor(e.currentTarget)}>
            <FormatColorFillIcon />
          </IconButton>
          <Popover
            open={Boolean(colorPickerAnchor)}
            anchorEl={colorPickerAnchor}
            onClose={() => setColorPickerAnchor(null)}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'center',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'center',
            }}
          >
            <GradientPicker color={brushColor} onChange={(color) => setBrushColor(color.hex)} />
          </Popover>
          <Typography gutterBottom>Brush Size</Typography>
          <Slider value={brushSize} onChange={(e, newValue) => setBrushSize(newValue as number)} min={1} max={50} aria-labelledby="continuous-slider" />
          <Typography gutterBottom>Opacity</Typography>
          <Slider value={brushOpacity} onChange={(e, newValue) => setBrushOpacity(newValue as number)} min={0} max={1} step={0.1} aria-labelledby="continuous-slider" />
        </Box>

        <Box sx={{position: 'relative', width: 800, height: 600, border: '1px solid #ccc', overflow: 'hidden'}}>
            <Box sx={{position: 'relative', transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`, transformOrigin: '0 0'}}>
                <Box sx={{position: 'absolute', top: 0, left: 0, zIndex: 0, width: '100%', height: '100%'}}>
                    {garmentTemplates[selectedGarment]}
                </Box>
                {layers.map((layer, index) => (
                    <canvas
                    key={layer.id}
                    ref={layer.canvasRef}
                    width={800}
                    height={600}
                    style={{ 
                        position: 'absolute', 
                        top: 0, 
                        left: 0, 
                        zIndex: index + 1,
                        opacity: layer.isHidden ? 0 : 1, 
                        pointerEvents: (activeLayerId === layer.id || isPannable) ? 'auto' : 'none',
                    }}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    />
                ))}
                <Box sx={{position: 'absolute', top: 0, left: 0, zIndex: 10, width: '100%', height: '100%'}}>
                    {designObjects.map(obj => (
                        <TransformableObject 
                            key={obj.id} 
                            obj={obj}
                            onTransform={(transform) => handleObjectTransform(obj.id, transform)}
                            zoom={zoom}
                            pan={pan}
                            >
                            {obj.type === 'image' ? 
                                <img src={obj.content} alt="design object" style={{width: '100%', height: '100%'}} draggable="false" /> : 
                                <div style={{
                                    width: '100%', 
                                    height: '100%', 
                                    fontSize: obj.fontSize, 
                                    fontFamily: obj.fontFamily, 
                                    color: obj.color, 
                                    fontWeight: obj.fontWeight,
                                    whiteSpace: 'pre-wrap',
                                }}>{obj.text}</div>
                            }
                        </TransformableObject>
                    ))}
                </Box>
            </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Design;
