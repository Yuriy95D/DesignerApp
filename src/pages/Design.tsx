import { useState, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box, CssBaseline, AppBar, Toolbar as MuiToolbar, Typography, Button, Menu, MenuItem, Grid } from '@mui/material';
import { Link } from 'react-router-dom';
import { Stage, Layer, Rect, Line, Transformer, Circle, Arrow, Text, Image } from 'react-konva';
import Konva from 'konva';
import useImage from 'use-image';
import { useSnackbar } from 'notistack';
import { v4 as uuidv4 } from 'uuid';
import { useDesigns } from '../hooks/useDesigns';
import { getTextureById } from '../services/textureService';
import { getComponentById } from '../services/componentService';

// New UI Components
import Toolbar from '../components/design/toolbar/Toolbar';
import PropertiesPanel from '../components/design/properties/PropertiesPanel';
import LayerManager from '../components/design/layers/LayerManager';
import SaveDesignDialog from '../components/design/SaveDesignDialog';
import type { Design as DesignType, Layer as LayerType, CanvasObject } from '../types';

const BackgroundImage = ({ imageUrl, width, height }) => {
    const [image] = useImage(imageUrl || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
    return <Image image={image} x={0} y={0} width={width} height={height} />;
};

const Shape = ({ shape, ...props }) => {
    const texture = shape.texture ? getTextureById(shape.texture) : null;
    const [image] = useImage(texture?.image || '');

    const shapeProps = {
        ...props,
        fillPatternImage: image,
        fillPatternRepeat: 'repeat',
    };

    if (shape.tool === 'rect') {
        return <Rect {...shapeProps} />;
    } else if (shape.tool === 'circle') {
        const radius = Math.sqrt(Math.pow(shape.width, 2) + Math.pow(shape.height, 2));
        return <Circle {...shapeProps} radius={radius} />;
    } else if (shape.tool === 'arrow') {
        return <Arrow {...shapeProps} points={[shape.x, shape.y, shape.x + shape.width, shape.y + shape.height]} />;
    }

    return null;
}

const Stitch = ({ points, stroke, strokeWidth, style }) => {
    let dash: number[] = [];
    if (style === 'double') {
        dash = [10, 5];
    } else if (style === 'zigzag') {
        dash = [5, 5];
    }

    return <Line points={points} stroke={stroke} strokeWidth={strokeWidth} dash={dash} lineCap="round" />;
};

const Component = ({ component, ...props }) => {
    const componentMeta = getComponentById(component.componentId);
    const [image] = useImage(componentMeta?.image || '');
    return <Image image={image} {...props} />;

}

function Design() {
  const { id } = useParams();
  const stageRef = useRef<Konva.Stage>(null);
  const transformerRef = useRef<Konva.Transformer>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const { enqueueSnackbar } = useSnackbar();
  const { designs, saveDesign, updateDesign } = useDesigns();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);


  // Tool and object states
  const [activeTool, setActiveTool] = useState('select');
  const [activeTexture, setActiveTexture] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [layers, setLayers] = useState<LayerType[]>([]);
  const [activeComponent, setActiveComponent] = useState<string | null>(null);
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [brushColor, setBrushColor] = useState('#df4b26');
  const [brushSize, setBrushSize] = useState(10);
  const [opacity, setOpacity] = useState(1);
  const [stitchStyle, setStitchStyle] = useState('single');
  const [stitchColor, setStitchColor] = useState('#000000');
  const [stitchWidth, setStitchWidth] = useState(2);

  // Canvas dimensions
  const [canvasWidth, setCanvasWidth] = useState(window.innerWidth);
  const [canvasHeight, setCanvasHeight] = useState(window.innerHeight);

  // Dialog state
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);

  // History for undo/redo
  const [history, setHistory] = useState<any[]>([]);
  const [historyStep, setHistoryStep] = useState(0);

  useEffect(() => {
    setHistory([[]]);
  }, [])
  
  const [selectedLayers, setSelectedLayers] = useState<LayerType[]>([]);

  useEffect(() => {
    enqueueSnackbar('Welcome to the design tool! Unleash your creativity.', { variant: 'success' });
  }, [enqueueSnackbar]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasContainerRef.current) {
        setCanvasWidth(canvasContainerRef.current.offsetWidth);
        setCanvasHeight(canvasContainerRef.current.offsetHeight);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial size

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Change cursor based on active tool
  useEffect(() => {
    const stage = stageRef.current;
    if (stage) {
      if (activeTool === 'pen' || activeTool === 'eraser' || activeTool === 'rect' || activeTool === 'circle' || activeTool === 'arrow' || activeTool === 'text' || activeTool === 'brush' || activeTool === 'stitch' || activeTool === 'component') {
        stage.container().style.cursor = 'crosshair';
      } else {
        stage.container().style.cursor = 'default';
      }
    }
  }, [activeTool]);

  // Attaches transformer to selected shapes
  useEffect(() => {
    if (transformerRef.current) {
      const selectedNodes = selectedLayers.map(layer => stageRef.current?.findOne(`#${layer.id}`));
      transformerRef.current.nodes(selectedNodes as Konva.Node[]);
      transformerRef.current.getLayer()?.batchDraw();
    }
  }, [selectedLayers]);

  const handleToolChange = (tool: string) => {
    setActiveTool(tool);
    setSelectedLayers([]);
  };

  const handleShapeSelect = (shape: string) => {
      setActiveTool(shape);
  }

  const handleComponentSelect = (component: string) => {
    setActiveTool('component');
    setActiveComponent(component);
  }

  const handleMouseDown = (e: Konva.KonvaEventObject<MouseEvent>) => {
    const stage = e.target.getStage();
    if (!stage) return;

    const pos = stage.getPointerPosition();
    if (!pos) return;

    if (activeTool === 'select') {
        const clickedOnEmpty = e.target === stage;
        if (clickedOnEmpty) {
          setSelectedLayers([]);
          return;
        }

        const layerId = e.target.id();
        const layer = layers.find(l => l.id === layerId);
        if(layer) {
            setSelectedLayers([layer]);
        }

        return;
    }

    const newObject: CanvasObject = {
        id: uuidv4(),
        x: pos.x,
        y: pos.y,
    } as CanvasObject;

    if (activeTool === 'pen' || activeTool === 'brush' || activeTool === 'eraser' || activeTool === 'stitch') {
        setIsDrawing(true);
        const newLayer: LayerType = {
            id: newObject.id,
            name: `${activeTool} Layer`,
            visible: true,
            objects: [{...newObject, type: 'line', tool: activeTool, points: [pos.x, pos.y]} as CanvasObject],
            zIndex: layers.length
        };
        setLayers([...layers, newLayer]);
        return;
    }

    if (activeTool === 'rect' || activeTool === 'circle' || activeTool === 'arrow') {
        setIsDrawing(true);
        const newLayer: LayerType = {
            id: newObject.id,
            name: `${activeTool} Layer`,
            visible: true,
            objects: [{...newObject, type: 'shape', tool: activeTool, width: 0, height: 0, fill: brushColor, opacity, texture: activeTexture} as CanvasObject],
            zIndex: layers.length
        };
        setLayers([...layers, newLayer]);
        return;
    }

    if (activeTool === 'component' && activeComponent) {
        const newLayer: LayerType = {
            id: newObject.id,
            name: `Component Layer`,
            visible: true,
            objects: [{...newObject, type: 'component', componentId: activeComponent, width: 50, height: 50} as CanvasObject],
            zIndex: layers.length
        };
        setLayers([...layers, newLayer]);
        return;
    }

    if (activeTool === 'text') {
        const newLayer: LayerType = {
            id: newObject.id,
            name: `Text Layer`,
            visible: true,
            objects: [{...newObject, type: 'text', text: 'New Text', fontSize: 20, fill: brushColor, opacity} as CanvasObject],
            zIndex: layers.length
        };
        setLayers([...layers, newLayer]);
    }
  };

  const handleMouseMove = (e: Konva.KonvaEventObject<MouseEvent>) => {
    const stage = e.target.getStage();
    if (!stage || !isDrawing) return;
    const pos = stage.getPointerPosition();
    if(!pos) return;

    const updatedLayers = [...layers];
    const lastLayer = updatedLayers[updatedLayers.length - 1];
    const lastObject = lastLayer.objects[lastLayer.objects.length - 1];

    if (lastObject.type === 'line') {
        lastObject.points = lastObject.points.concat([pos.x, pos.y]);
    } else if (lastObject.type === 'shape') {
        lastObject.width = pos.x - lastObject.x;
        lastObject.height = pos.y - lastObject.y;
    }
    
    setLayers(updatedLayers);
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
    
    const newHistory = history.slice(0, historyStep + 1);
    setHistory([...newHistory, layers]);
    setHistoryStep(newHistory.length);
  };
  
  const handleTextDblClick = (e: Konva.KonvaEventObject<MouseEvent>, layerId: string) => {
    const textNode = e.target;
    const textPosition = textNode.getAbsolutePosition();
    const stageBox = stageRef.current?.container().getBoundingClientRect();

    const areaPosition = {
        x: (stageBox?.left ?? 0) + textPosition.x,
        y: (stageBox?.top ?? 0) + textPosition.y,
    };

    const textarea = document.createElement('textarea');
    document.body.appendChild(textarea);
    const layer = layers.find(l => l.id === layerId);
    const textObject = layer?.objects.find(o => o.type === 'text');

    if(textObject && textObject.type === 'text'){
        textarea.value = textObject.text;
        textarea.style.position = 'absolute';
        textarea.style.top = areaPosition.y + 'px';
        textarea.style.left = areaPosition.x + 'px';
        textarea.style.width = textNode.width() + 'px';

        textarea.focus();

        textarea.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const newLayers = layers.map(l => {
                    if (l.id === layerId) {
                        return {
                            ...l,
                            objects: l.objects.map(o => o.id === textObject.id ? { ...o, text: textarea.value } : o)
                        }
                    }
                    return l;
                });
                setLayers(newLayers);
                document.body.removeChild(textarea);
            }
        });
    }
    
  };

  const handleUndo = () => {
    if (historyStep > 0) {
      const newStep = historyStep - 1;
      setHistoryStep(newStep);
      setLayers(history[newStep]);
    }
  };

  const handleRedo = () => {
    if (historyStep < history.length - 1) {
      const newStep = historyStep + 1;
      setHistoryStep(newStep);
      setLayers(history[newStep]);
    }
  };

  const handleSave = async (designName: string) => {
    if (!stageRef.current) return;

    const designData = {
        name: designName,
        layers: history[historyStep]
    };

    if (id) {
        await updateDesign(id, designData);
        enqueueSnackbar('Design updated successfully!', { variant: 'success' });
    } else {
        await saveDesign(designData);
        enqueueSnackbar('Design saved successfully!', { variant: 'success' });
    }
  };

  const handleDesignsClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleDesignsClose = () => {
    setAnchorEl(null);
  };

  const handleLoadDesign = (design: DesignType) => {
    setLayers(design.layers || []);
    const newHistory = [design.layers || []];
    setHistory(newHistory);
    setHistoryStep(0);
    
    setBackgroundImage(design.backgroundImage || null);
    handleDesignsClose();
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        const newLayer: LayerType = {
            id: uuidv4(),
            name: `Image Layer`,
            visible: true,
            objects: [{
                id: uuidv4(), 
                type: 'image', 
                src: reader.result as string, 
                x: 50, 
                y: 50, 
                width: 200, 
                height: 200
            } as CanvasObject],
            zIndex: layers.length
        };
        setLayers([...layers, newLayer]);
    };
    reader.readAsDataURL(file);
  };

  const handleBackgroundImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setBackgroundImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleTextureChange = (textureId: string | null) => {
      setActiveTexture(textureId);
  };
  
  const handleAddLayer = () => {
    const newLayer: LayerType = {
        id: uuidv4(),
        name: `Rectangle Layer`,
        visible: true,
        objects: [{
            id: uuidv4(),
            type: 'shape',
            tool: 'rect',
            x: 50,
            y: 50,
            width: 100,
            height: 100,
            fill: brushColor,
            opacity: opacity,
            texture: activeTexture,
        } as CanvasObject],
        zIndex: layers.length
    };
    setLayers([...layers, newLayer]);
  };

  const handleDeleteLayer = (layerId: string) => {
    setLayers(layers.filter((layer) => layer.id !== layerId));
  };

  const handleToggleLayerVisibility = (layerId: string) => {
    setLayers(layers.map(layer => layer.id === layerId ? { ...layer, visible: !layer.visible } : layer));
  };

  const moveItem = (array: LayerType[], fromIndex: number, toIndex: number) => {
    const newArray = [...array];
    const [item] = newArray.splice(fromIndex, 1);
    newArray.splice(toIndex, 0, item);
    return newArray.map((layer, index) => ({ ...layer, zIndex: index }));
  };

  const handleMoveLayerUp = (layerId: string) => {
    const fromIndex = layers.findIndex(layer => layer.id === layerId);
    if (fromIndex > 0) {
        const toIndex = fromIndex - 1;
        setLayers(moveItem(layers, fromIndex, toIndex));
    }
  };

  const handleMoveLayerDown = (layerId: string) => {
    const fromIndex = layers.findIndex(layer => layer.id === layerId);
    if (fromIndex < layers.length - 1) {
        const toIndex = fromIndex + 1;
        setLayers(moveItem(layers, fromIndex, toIndex));
    }
  };

  const handleUpdateLayer = (layerId: string, properties: Partial<CanvasObject>) => {
    const newLayers = layers.map(l => {
        if (l.id === layerId) {
            return {
                ...l,
                objects: l.objects.map(o => ({ ...o, ...properties }))
            }
        }
        return l;
    });
    setLayers(newLayers);
  }

  const canUndo = historyStep > 0;
  const canRedo = historyStep < history.length - 1;

  const currentLayers = history[historyStep] || [];

  return (
    <Box sx={{ display: 'flex', height: '100vh', flexDirection: 'column' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <MuiToolbar>
            <Typography variant="h6" noWrap component="div">
                Clothing Design App v2.0
            </Typography>
            <Box sx={{ flexGrow: 1 }} />
            <Button color="inherit" component={Link} to="/">Home</Button>
            <Button color="inherit" onClick={() => setSaveDialogOpen(true)}>Save</Button>
            <Button color="inherit" onClick={handleDesignsClick}>Designs</Button>
            <Button component="label" color="inherit">
                Upload
                <input type="file" accept="image/*" hidden onChange={handleImageUpload} />
            </Button>
            <Button component="label" color="inherit">
                Background
                <input type="file" accept="image/*" hidden onChange={handleBackgroundImageUpload} />
            </Button>
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleDesignsClose}
            >
                {designs.map((design) => (
                    <MenuItem key={design.id} onClick={() => handleLoadDesign(design)}>
                        {design.name}
                    </MenuItem>
                ))}
            </Menu>
        </MuiToolbar>
      </AppBar>

      <SaveDesignDialog
        open={saveDialogOpen}
        onClose={() => setSaveDialogOpen(false)}
        onSave={handleSave}
      />
      
      <Box sx={{ flexGrow: 1, mt: '64px', display: 'flex' }}>
        <Grid container sx={{ flexGrow: 1}}>
            <Grid item xs={2} sx={{ borderRight: 1, borderColor: 'divider'}}>
                <Toolbar 
                    activeTool={activeTool} 
                    onToolChange={handleToolChange} 
                    onUndo={handleUndo}
                    onRedo={handleRedo}
                    canUndo={canUndo}
                    canRedo={canRedo}
                    onShapeSelect={handleShapeSelect}
                    onComponentSelect={handleComponentSelect}
                />
            </Grid>
            <Grid item xs={8} ref={canvasContainerRef} sx={{ height: 'calc(100vh - 64px)'}}>
                <Stage 
                    width={canvasWidth}
                    height={canvasHeight}
                    onMouseDown={handleMouseDown}
                    onMousemove={handleMouseMove}
                    onMouseup={handleMouseUp}
                    ref={stageRef}
                >
                    <Layer>
                        <BackgroundImage imageUrl={backgroundImage} width={canvasWidth} height={canvasHeight} />

                        {currentLayers.map(layer => (
                            layer.visible && layer.objects.map(object => {
                                if (object.type === 'shape') {
                                    return <Shape key={object.id} id={layer.id} shape={object} {...object} draggable />;
                                } else if (object.type === 'text') {
                                    return <Text key={object.id} id={layer.id} {...object} draggable onDblClick={(e) => handleTextDblClick(e, layer.id)} />;
                                } else if (object.type === 'image') {
                                    const [img] = useImage(object.src);
                                    return <Image key={object.id} id={layer.id} image={img} {...object} draggable />;
                                } else if (object.type === 'stitch') {
                                    return <Stitch key={object.id} id={layer.id} {...object} />;
                                } else if (object.type === 'component') {
                                    return <Component key={object.id} id={layer.id} component={object} {...object} draggable />;
                                } else if (object.type === 'line') {
                                    return (
                                        <Line
                                            key={object.id}
                                            id={layer.id}
                                            points={object.points}
                                            stroke={object.color}
                                            strokeWidth={object.size || (object.tool === 'brush' ? 10 : object.tool === 'pen' ? 2 : 20)}
                                            opacity={object.opacity}
                                            tension={0.5}
                                            lineCap="round"
                                            globalCompositeOperation={
                                                object.tool === 'eraser' ? 'destination-out' : 'source-over'
                                            }
                                            draggable
                                        />
                                    );
                                }
                                return null;
                            })
                        ))}
                        <Transformer ref={transformerRef} />
                    </Layer>
                </Stage>
            </Grid>
            <Grid item xs={2} sx={{ borderLeft: 1, borderColor: 'divider'}}>
                <PropertiesPanel
                    selectedLayers={selectedLayers}
                    onUpdateLayer={handleUpdateLayer} 
                    onColorChange={setBrushColor}
                    brushColor={brushColor} 
                    brushSize={brushSize} 
                    onBrushSizeChange={setBrushSize} 
                    opacity={opacity} 
                    onOpacityChange={setOpacity} 
                    onTextureChange={handleTextureChange}
                    activeTexture={activeTexture}
                    activeTool={activeTool}
                    stitchStyle={stitchStyle}
                    onStitchStyleChange={setStitchStyle}
                    stitchColor={stitchColor}
                    onStitchColorChange={setStitchColor}
                    stitchWidth={stitchWidth}
                    onStitchWidthChange={setStitchWidth}
                />
                <LayerManager
                    layers={currentLayers}
                    onAddLayer={handleAddLayer}
                    onDeleteLayer={handleDeleteLayer}
                    onToggleLayerVisibility={handleToggleLayerVisibility}
                    onMoveLayerUp={handleMoveLayerUp}
                    onMoveLayerDown={handleMoveLayerDown}
                />
            </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default Design;
