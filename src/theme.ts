import { createTheme } from '@mui/material/styles';

// Define the color palette
const theme = createTheme({
  palette: {
    primary: {
      main: '#1A237E', // A deep, authoritative blue
    },
    secondary: {
      main: '#D500F9', // A vibrant, energetic magenta
    },
    background: {
      default: '#F5F5F5', // A light, clean grey for the main background
      paper: '#FFFFFF',    // White for paper elements like cards and drawers
    },
    text: {
      primary: '#212121', // Dark grey for primary text, for readability
      secondary: '#757575', // Lighter grey for secondary text
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h4: {
      fontWeight: 700,
      fontSize: '2.2rem',
      color: '#1A237E',
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none', // Buttons with normal capitalization
    },
  },
  shape: {
    borderRadius: 8, // Slightly softer edges for components
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          color: '#212121',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: 'none',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        contained: {
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          '&:hover': {
            boxShadow: '0 6px 12px rgba(0,0,0,0.15)',
            transform: 'translateY(-2px)',
          },
        },
        containedPrimary: {
            background: 'linear-gradient(45deg, #1A237E 30%, #303F9F 90%)',
        }
      },
    },
    MuiIconButton: {
        styleOverrides: {
            root: {
                transition: 'transform 0.2s ease-in-out',
                '&:hover': {
                    transform: 'scale(1.1)',
                    color: '#D500F9',
                }
            }
        }
    },
    MuiSlider: {
      styleOverrides: {
        root: {
          color: '#303F9F',
        },
        thumb: {
          '&:hover, &.Mui-focusVisible': {
            boxShadow: '0px 0px 0px 8px rgba(213, 0, 249, 0.16)',
          },
        },
      },
    },
    MuiPopover: {
        styleOverrides: {
            paper: {
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                borderRadius: 12,
            }
        }
    }
  },
});

export default theme;
