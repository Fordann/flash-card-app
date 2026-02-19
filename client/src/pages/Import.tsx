import { Box, Typography } from '@mui/material';
import ImportPdfModal from '../modals/ImportPdfModal';

const Import = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>Import</Typography>
      <ImportPdfModal />
    </Box>
  );
};

export default Import;
