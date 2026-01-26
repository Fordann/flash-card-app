import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../config/routes';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#121212',
        color: '#9e9e9e',
      }}
    >
      <Typography variant="h1" sx={{ fontSize: '6rem', fontWeight: 700, color: '#ffffff' }}>
        404
      </Typography>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Page not found
      </Typography>
      <Button
        variant="contained"
        onClick={() => navigate(ROUTES.DUE_TODAY)}
        sx={{
          backgroundColor: '#2a2a2a',
          '&:hover': {
            backgroundColor: '#3a3a3a',
          },
        }}
      >
        Go back home
      </Button>
    </Box>
  );
};

export default NotFound;
