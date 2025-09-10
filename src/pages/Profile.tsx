import { useState } from 'react';
import { Box, Typography, Button, Grid, Card, CardContent, Avatar, TextField } from "@mui/material";
import { Link } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

const mockDesigns = [
    { id: uuidv4(), name: 'My First Design', lastModified: '2 days ago' },
    { id: uuidv4(), name: 'Summer Collection', lastModified: '1 week ago' },
    { id: uuidv4(), name: 'Project X', lastModified: '3 weeks ago' },
]

const mockUser = {
    displayName: "John Doe",
    email: "john.doe@example.com",
    photoURL: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
}

function Profile() {

    const [designs, setDesigns] = useState(mockDesigns);
    const [user, setUser] = useState(mockUser);

    const handleCreateNewDesign = () => {
        const newDesign = { id: uuidv4(), name: 'Untitled Design', lastModified: 'Just now' };
        setDesigns([...designs, newDesign]);
    }

    return (
        <Box sx={{
            minHeight: '100vh',
            background: 'url(https://www.transparenttextures.com/patterns/noisy-net.png), linear-gradient(45deg, #212121 30%, #373737 90%)',
            padding: '2rem'
        }}>
            <Grid container spacing={4}>
                <Grid item xs={12} md={4}>
                    <Card sx={{ 
                        backgroundColor: 'rgba(30, 30, 30, 0.8)',
                        borderRadius: '16px',
                        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.18)',
                    }}>
                        <CardContent sx={{textAlign: 'center', padding: '2rem'}}>
                            <Avatar src={user.photoURL} sx={{width: 150, height: 150, margin: '0 auto 1.5rem'}} />
                            <Typography variant="h4" gutterBottom>{user.displayName}</Typography>
                            <Typography variant="body1" color="text.secondary">{user.email}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={8}>
                    <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3}}>
                        <Typography variant="h3" sx={{color: 'primary.main', textShadow: '0 0 20px rgba(187, 134, 252, 0.5)'}}>My Designs</Typography>
                        <Button variant="contained" onClick={handleCreateNewDesign} component={Link} to={`/design/${uuidv4()}`}>Create New</Button>
                    </Box>
                    <Grid container spacing={3}>
                        {designs.map(design => (
                            <Grid item xs={12} sm={6} md={4} key={design.id}>
                                <Card sx={{
                                    backgroundColor: 'rgba(30, 30, 30, 0.8)',
                                    borderRadius: '16px',
                                    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255, 255, 255, 0.18)',
                                    transition: 'all 0.3s ease-in-out',
                                    '&:hover': {
                                        transform: 'translateY(-5px)',
                                        boxShadow: '0 0 20px 5px rgba(187, 134, 252, 0.5)',
                                    }
                                }}>
                                    <CardContent>
                                        <Typography variant="h6" component={Link} to={`/design/${design.id}`} sx={{textDecoration: 'none', color: 'primary.light'}}>{design.name}</Typography>
                                        <Typography variant="body2" color="text.secondary">{design.lastModified}</Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
            </Grid>
        </Box>
    );
}

export default Profile;
