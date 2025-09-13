import { Box, Typography, Select, MenuItem } from "@mui/material";
import { textures } from "../../../services/textureService";

interface TextureSettingsProps {
    activeTexture: string | null;
    onTextureChange: (textureId: string | null) => void;
}

const TextureSettings = ({ activeTexture, onTextureChange }: TextureSettingsProps) => {
    return (
        <Box>
            <Typography gutterBottom>Texture</Typography>
            <Select
                value={activeTexture || ''}
                onChange={(e) => onTextureChange(e.target.value || null)}
                fullWidth
            >
                <MenuItem value="">None</MenuItem>
                {textures.map((texture) => (
                    <MenuItem key={texture.id} value={texture.id}>
                        {texture.name}
                    </MenuItem>
                ))}
            </Select>
        </Box>
    );
}

export default TextureSettings;