import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#BB86FC',
      light: '#D8B5FD',
      dark: '#A16BFB',
    },
    secondary: {
      main: '#03DAC6',
      light: '#7CFEF0',
      dark: '#01B9A4',
    },
    background: {
      default: '#121212',
      paper: '#1E1E1E',
    },
    text: {
      primary: '#EAEAEA',
      secondary: '#B0B0B0',
    },
  },
  typography: {
    fontFamily: 'Poppins, sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '3.5rem',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2.5rem',
    },
    h3: {
      fontWeight: 500,
      fontSize: '2rem',
    },
    h4: {
        fontWeight: 500,
        fontSize: '1.5rem',
    },
    body1: {
      fontSize: '1rem',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(90deg, rgba(30,30,30,0.8) 0%, rgba(30,30,30,1) 100%)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px 0 rgba( 31, 38, 135, 0.37 )',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            boxShadow: '0 0 20px 5px rgba(187, 134, 252, 0.5)',
            transform: 'scale(1.05)'
          },
        },
      },
    },
    MuiDrawer: {
        styleOverrides: {
            paper: {
                background: 'rgba(30,30,30,0.8)',
                backdropFilter: 'blur(10px)',
            }
        }
    }
  },
});

export default theme;
