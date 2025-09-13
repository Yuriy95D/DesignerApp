import { Box, IconButton, Tooltip, Divider } from '@mui/material';
import {
    Create as PenIcon,
    Undo as UndoIcon,
    Redo as RedoIcon,
    TextFields as TextIcon,
    Brush as BrushIcon,
    Gesture as StitchIcon,
    Mouse as SelectIcon,
    Delete as EraserIcon
} from '@mui/icons-material';
import ShapeMenu from './ShapeMenu';
import ComponentMenu from './ComponentMenu';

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

const Toolbar = (props: ToolbarProps) => {

    const tools = [
        { id: 'select', icon: <SelectIcon />, label: 'Select' },
        { id: 'pen', icon: <PenIcon />, label: 'Pen' },
        { id: 'brush', icon: <BrushIcon />, label: 'Brush' },
        { id: 'eraser', icon: <EraserIcon />, label: 'Eraser' },
        { id: 'text', icon: <TextIcon />, label: 'Text' },
        { id: 'stitch', icon: <StitchIcon />, label: 'Stitch' },
    ];

    return (
        <Box sx={{ p: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {tools.map(tool => (
                <Tooltip title={tool.label} key={tool.id}>
                    <IconButton 
                        onClick={() => props.onToolChange(tool.id)} 
                        color={props.activeTool === tool.id ? 'primary' : 'default'}
                    >
                        {tool.icon}
                    </IconButton>
                </Tooltip>
            ))}
            <ShapeMenu onShapeSelect={props.onShapeSelect} />
            <ComponentMenu onComponentSelect={props.onComponentSelect} />
            <Divider sx={{my: 1, width: '100%'}} />
            <Tooltip title="Undo">
                <span>
                    <IconButton onClick={props.onUndo} disabled={!props.canUndo}>
                        <UndoIcon />
                    </IconButton>
                </span>
            </Tooltip>
            <Tooltip title="Redo">
                 <span>
                    <IconButton onClick={props.onRedo} disabled={!props.canRedo}>
                        <RedoIcon />
                    </IconButton>
                </span>
            </Tooltip>
        </Box>
    );
}

export default Toolbar;