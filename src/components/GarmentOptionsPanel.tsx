import { Box, Typography, Select, MenuItem, FormControl, InputLabel } from "@mui/material";

interface Option {
    label: string;
    value: string;
    onChange: (value: string) => void;
    items: string[];
}

interface GarmentOptionsPanelProps {
    options: Option[];
}

function GarmentOptionsPanel({ options }: GarmentOptionsPanelProps) {
    return (
        <Box sx={{p: 2}}>
            <Typography variant="h6" gutterBottom>Garment Options</Typography>
            {options.map(option => (
                <FormControl fullWidth sx={{mb: 2}} key={option.label}>
                    <InputLabel>{option.label}</InputLabel>
                    <Select value={option.value} label={option.label} onChange={(e) => option.onChange(e.target.value)}>
                        {option.items.map(item => <MenuItem key={item} value={item}>{item}</MenuItem>)}
                    </Select>
                </FormControl>
            ))}
        </Box>
    );
}

export default GarmentOptionsPanel;
