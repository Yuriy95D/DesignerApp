import { Box, Tooltip, Avatar } from '@mui/material';

const textures = [
    { id: 'denim', name: 'Denim', preview: '/textures/denim.png' },
    { id: 'leather', name: 'Leather', preview: '/textures/leather.png' },
    { id: 'cotton', name: 'Cotton', preview: '/textures/cotton.png' },
];

interface TextureSelectorProps {
    activeTexture: string | null;
    onTextureChange: (textureId: string | null) => void;
}

const TextureSelector = ({ activeTexture, onTextureChange }: TextureSelectorProps) => {
    return (
        <Box sx={{ display: 'flex', gap: 1}}>
            {textures.map(texture => (
                <Tooltip title={texture.name} key={texture.id}>
                    <Avatar 
                        src={texture.preview}
                        onClick={() => onTextureChange(texture.id)}
                        sx={{
                            cursor: 'pointer',
                            border: activeTexture === texture.id ? '2px solid' : '2px solid transparent',
                            borderColor: 'primary.main'
                        }}
                    />
                </Tooltip>
            ))}
             <Tooltip title="None">
                <Avatar 
                    onClick={() => onTextureChange(null)}
                    sx={{
                        cursor: 'pointer',
                        border: activeTexture === null ? '2px solid' : '2px solid transparent',
                        borderColor: 'primary.main',
                        backgroundColor: 'grey.300'
                    }}
                >
                    - 
                </Avatar>
            </Tooltip>
        </Box>
    );
}

export default TextureSelector;
