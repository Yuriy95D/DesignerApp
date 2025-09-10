import { Box, Typography, Select, MenuItem, FormControl, InputLabel } from "@mui/material";

const stitchTypes = ['single', 'double', 'triple', 'zigzag', 'embroidery'];

interface StitchingPanelProps {
    selectedStitch: string;
    onSelectStitch: (stitch: string) => void;
}

function StitchingPanel({ selectedStitch, onSelectStitch }: StitchingPanelProps) {
    return (
        <Box sx={{p: 2}}>
            <Typography variant="h6" gutterBottom>Stitching</Typography>
            <FormControl fullWidth>
                <InputLabel>Stitch Type</InputLabel>
                <Select value={selectedStitch} label="Stitch Type" onChange={(e) => onSelectStitch(e.target.value)}>
                    {stitchTypes.map(stitch => <MenuItem key={stitch} value={stitch}>{stitch}</MenuItem>)}
                </Select>
            </FormControl>
        </Box>
    );
}

export default StitchingPanel;
