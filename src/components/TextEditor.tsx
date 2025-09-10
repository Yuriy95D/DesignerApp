import { useState } from 'react';
import { Popover, Box, TextField, Button, Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import { MuiColorInput } from 'mui-color-input';

interface TextEditorProps {
    open: boolean;
    anchorEl: HTMLElement | null;
    onClose: () => void;
    text: string;
    onTextChange: (text: string) => void;
    fontSize: number;
    onFontSizeChange: (size: number) => void;
    fontFamily: string;
    onFontFamilyChange: (font: string) => void;
    color: string;
    onColorChange: (color: string) => void;
    fontWeight: string;
    onFontWeightChange: (weight: string) => void;
}

const fontFamilies = ['Arial', 'Verdana', 'Times New Roman', 'Courier New', 'Georgia', 'Impact'];
const fontWeights = ['normal', 'bold'];

function TextEditor({ open, anchorEl, onClose, text, onTextChange, fontSize, onFontSizeChange, fontFamily, onFontFamilyChange, color, onColorChange, fontWeight, onFontWeightChange }: TextEditorProps) {
    return (
        <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={onClose}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'center',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'center',
            }}
        >
            <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2, width: 300 }}>
                <TextField
                    label="Text"
                    value={text}
                    onChange={(e) => onTextChange(e.target.value)}
                    multiline
                    rows={4}
                />
                <TextField
                    label="Font Size"
                    type="number"
                    value={fontSize}
                    onChange={(e) => onFontSizeChange(parseInt(e.target.value, 10))}
                />
                <FormControl fullWidth>
                    <InputLabel>Font Family</InputLabel>
                    <Select value={fontFamily} label="Font Family" onChange={(e) => onFontFamilyChange(e.target.value)}>
                        {fontFamilies.map(font => <MenuItem key={font} value={font}>{font}</MenuItem>)}
                    </Select>
                </FormControl>
                <MuiColorInput value={color} onChange={onColorChange} />
                <FormControl fullWidth>
                    <InputLabel>Font Weight</InputLabel>
                    <Select value={fontWeight} label="Font Weight" onChange={(e) => onFontWeightChange(e.target.value)}>
                        {fontWeights.map(weight => <MenuItem key={weight} value={weight}>{weight}</MenuItem>)}
                    </Select>
                </FormControl>
                <Button onClick={onClose}>Close</Button>
            </Box>
        </Popover>
    );
}

export default TextEditor;
