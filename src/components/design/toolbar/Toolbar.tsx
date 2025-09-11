import { useState } from 'react';
import { Paper, ToggleButton, ToggleButtonGroup, Divider } from '@mui/material';
import {
  Mouse as SelectIcon,
  Create as PenIcon,
  Brush as BrushIcon,
  Category as ShapeIcon,
  TextFields as TextIcon,
  Crop as EraserIcon, // Using Crop icon as an eraser
  Undo as UndoIcon,
  Redo as RedoIcon,
  Timeline as StitchIcon, // Using Timeline for stitching
  Widgets as ComponentIcon, // Using Widgets for components
} from '@mui/icons-material';
import ShapeSubMenu from './ShapeSubMenu';
import ComponentSubMenu from './ComponentSubMenu';

interface ToolbarProps {
  activeTool: string;
  onToolChange: (tool: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onShapeSelect: (shape: string) => void;
  onComponentSelect: (component: string) => void;
}

const Toolbar = ({ activeTool, onToolChange, onUndo, onRedo, canUndo, canRedo, onShapeSelect, onComponentSelect }: ToolbarProps) => {
  const [shapeMenuAnchorEl, setShapeMenuAnchorEl] = useState<null | HTMLElement>(null);
  const [componentMenuAnchorEl, setComponentMenuAnchorEl] = useState<null | HTMLElement>(null);

  const handleToolChange = (
    event: React.MouseEvent<HTMLElement>,
    newTool: string,
  ) => {
    if (newTool === 'shape') {
      setShapeMenuAnchorEl(event.currentTarget);
    } else if (newTool === 'component') {
      setComponentMenuAnchorEl(event.currentTarget);
    } else if (newTool !== null) {
      onToolChange(newTool);
    }
  };
  
  const handleCloseShapeMenu = () => {
    setShapeMenuAnchorEl(null);
  };

  const handleCloseComponentMenu = () => {
    setComponentMenuAnchorEl(null);
  };

  const handleShapeSelect = (shape: string) => {
    onShapeSelect(shape);
    handleCloseShapeMenu();
  }

  const handleComponentSelect = (component: string) => {
    onComponentSelect(component);
    handleCloseComponentMenu();
  }

  return (
    <Paper 
        elevation={3} 
        sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            p: 1, 
            gap: 1,
            position: 'absolute',
            top: '50%',
            left: (theme) => theme.spacing(2),
            transform: 'translateY(-50%)',
            zIndex: 1200
        }}
    >
      <ToggleButtonGroup
        orientation="vertical"
        value={activeTool}
        exclusive
        onChange={handleToolChange}
      >
        <ToggleButton value="select" aria-label="select">
          <SelectIcon />
        </ToggleButton>
        <ToggleButton value="pen" aria-label="pen">
          <PenIcon />
        </ToggleButton>
        <ToggleButton value="eraser" aria-label="eraser">
          <EraserIcon />
        </ToggleButton>
        <ToggleButton value="brush" aria-label="brush">
          <BrushIcon />
        </ToggleButton>
        <ToggleButton value="shape" aria-label="shape">
          <ShapeIcon />
        </ToggleButton>
        <ToggleButton value="text" aria-label="text">
          <TextIcon />
        </ToggleButton>
        <ToggleButton value="stitch" aria-label="stitch">
          <StitchIcon />
        </ToggleButton>
        <ToggleButton value="component" aria-label="component">
          <ComponentIcon />
        </ToggleButton>
      </ToggleButtonGroup>
      <ShapeSubMenu 
        anchorEl={shapeMenuAnchorEl} 
        onClose={handleCloseShapeMenu} 
        onSelectShape={handleShapeSelect} 
      />
      <ComponentSubMenu
        anchorEl={componentMenuAnchorEl}
        onClose={handleCloseComponentMenu}
        onSelectComponent={handleComponentSelect}
      />
      <Divider />
      <ToggleButtonGroup orientation="vertical">
        <ToggleButton value="undo" aria-label="undo" onClick={onUndo} disabled={!canUndo}>
            <UndoIcon />
        </ToggleButton>
        <ToggleButton value="redo" aria-label="redo" onClick={onRedo} disabled={!canRedo}>
            <RedoIcon />
        </ToggleButton>
      </ToggleButtonGroup>
    </Paper>
  );
};

export default Toolbar;
