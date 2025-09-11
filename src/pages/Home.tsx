import { Link } from 'react-router-dom';
import { Button, Typography, Container, Box } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

function Home() {
    const { currentUser } = useAuth();

    const handleLogout = async () => {
        await signOut(auth);
    }

  return (
    <Container maxWidth="md">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography component="h1" variant="h3" sx={{ mb: 4 }}>
          Welcome to the Clothing Design App
        </Typography>
        {currentUser ? (
            <>
                <Button component={Link} to="/design/new" variant="contained" size="large">
                    Start Designing
                </Button>
                <Button onClick={handleLogout} variant="outlined" sx={{ mt: 2 }}>
                    Logout
                </Button>
            </>
        ) : (
            <Button component={Link} to="/login" variant="contained" size="large">
                Get Started
            </Button>
        )}
        
      </Box>
    </Container>
  );
}

export default Home;
