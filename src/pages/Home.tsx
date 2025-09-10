import { Button, Container, Typography, Box } from "@mui/material";
import { Link } from "react-router-dom";
import CreateIcon from '@mui/icons-material/Create';
import PeopleIcon from '@mui/icons-material/People';
import PaletteIcon from '@mui/icons-material/Palette';

function Home() {
  return (
    <Box sx={{
        minHeight: '100vh',
        background: 'url(https://www.transparenttextures.com/patterns/noisy-net.png), linear-gradient(45deg, #212121 30%, #373737 90%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    }}>
        <Container maxWidth="lg">
            <Box sx={{ 
                textAlign: 'center',
                padding: '5rem 2rem',
                backgroundColor: 'rgba(30, 30, 30, 0.8)',
                borderRadius: '16px',
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
            }}>
                <Typography variant="h1" component="h1" gutterBottom sx={{color: 'primary.main', textShadow: '0 0 20px rgba(187, 134, 252, 0.5)'}}>
                    Clothing Design Collaboration
                </Typography>
                <Typography variant="h4" component="h2" gutterBottom sx={{color: 'text.secondary', mb: 6}}>
                    Design, Collaborate, and Create the Future of Fashion
                </Typography>
                <Button variant="contained" size="large" component={Link} to="/profile" sx={{padding: '1rem 2.5rem', fontSize: '1.2rem'}}>
                    Get Started
                </Button>

                <Box sx={{display: 'flex', justifyContent: 'space-around', mt: 10}}>
                    <Box sx={{textAlign: 'center'}}>
                        <CreateIcon sx={{fontSize: 60, color: 'primary.main'}}/>
                        <Typography variant="h6">Powerful Design Tools</Typography>
                        <Typography variant="body1" sx={{color: 'text.secondary'}}>Unleash your creativity with a full suite of design tools</Typography>
                    </Box>
                    <Box sx={{textAlign: 'center'}}>
                        <PeopleIcon sx={{fontSize: 60, color: 'primary.main'}}/>
                        <Typography variant="h6">Seamless Collaboration</Typography>
                        <Typography variant="body1" sx={{color: 'text.secondary'}}>Work with your team in real-time to bring your vision to life</Typography>
                    </Box>
                    <Box sx={{textAlign: 'center'}}>
                        <PaletteIcon sx={{fontSize: 60, color: 'primary.main'}}/>
                        <Typography variant="h6">Endless Customization</Typography>
                        <Typography variant="body1" sx={{color: 'text.secondary'}}>From fabrics to stitching, every detail is under your control</Typography>
                    </Box>
                </Box>
            </Box>
        </Container>
    </Box>
  );
}

export default Home;
