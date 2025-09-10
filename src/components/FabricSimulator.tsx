import { useState, useEffect } from 'react';
import { Box, Typography, Card, CardMedia, CardActionArea } from "@mui/material";

// Mock data simulating Firestore
const mockFabrics = [
    {
        id: 'denim',
        name: 'Denim',
        textureUrl: 'https://www.transparenttextures.com/patterns/fabric-2.png'
    },
    {
        id: 'cotton',
        name: 'Cotton',
        textureUrl: 'https://www.transparenttextures.com/patterns/lil-fiber.png'
    },
    {
        id: 'leather',
        name: 'Leather',
        textureUrl: 'https://www.transparenttextures.com/patterns/leather.png'
    },
    {
        id: 'wool',
        name: 'Wool',
        textureUrl: 'https://www.transparenttextures.com/patterns/pinstripe.png'
    }
];

interface Fabric {
    id: string;
    name: string;
    textureUrl: string;
}

interface FabricSimulatorProps {
    onSelectFabric: (textureUrl: string) => void;
}

function FabricSimulator({ onSelectFabric }: FabricSimulatorProps) {
    const [fabrics, setFabrics] = useState<Fabric[]>([]);
    const [selectedFabric, setSelectedFabric] = useState<string | null>(null);

    useEffect(() => {
        // In a real app, you would fetch this from Firestore
        // db.collection('fabrics').get().then(snapshot => ...)
        setFabrics(mockFabrics);
    }, []);

    const handleSelectFabric = (fabric: Fabric) => {
        setSelectedFabric(fabric.id);
        onSelectFabric(fabric.textureUrl);
    }

    return (
        <Box>
            <Typography variant="h6" gutterBottom>Choose a Fabric</Typography>
            <Box sx={{display: 'flex', gap: 2}}>
                {fabrics.map(fabric => (
                    <Card key={fabric.id} sx={{ 
                        maxWidth: 150,
                        border: selectedFabric === fabric.id ? '2px solid #BB86FC' : 'none',
                        boxShadow: selectedFabric === fabric.id ? '0 0 20px 5px rgba(187, 134, 252, 0.5)' : 'none'
                    }}>
                        <CardActionArea onClick={() => handleSelectFabric(fabric)}>
                            <CardMedia
                                component="img"
                                height="100"
                                image={fabric.textureUrl}
                                alt={fabric.name}
                                sx={{backgroundColor: '#555'}}
                            />
                            <Typography variant="body2" sx={{textAlign: 'center', p: 1}}>{fabric.name}</Typography>
                        </CardActionArea>
                    </Card>
                ))}
            </Box>
        </Box>
    );
}

export default FabricSimulator;
