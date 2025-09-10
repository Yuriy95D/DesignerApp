import { Box, Typography } from '@mui/material';
import { CustomPicker } from 'react-color';
import { Saturation, Hue } from 'react-color/lib/components/common';

const GradientPicker = (props: any) => {
  return (
    <Box sx={{ p: 2, width: 300 }}>
        <Typography variant="h6">Color</Typography>
        <Box sx={{ height: 200, position: 'relative', mb: 2}}>
            <Saturation {...props} />
        </Box>
        <Box sx={{ height: 20, position: 'relative'}}>
            <Hue {...props} />
        </Box>
    </Box>
  );
}

export default CustomPicker(GradientPicker);
