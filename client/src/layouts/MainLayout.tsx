import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import NavBar from '../components/NavBar';

const MainLayout = () => {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh'}}>
      <NavBar />
      <Box component="main" sx={{ flexGrow: 1, backgroundColor: '#cb2525' }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
