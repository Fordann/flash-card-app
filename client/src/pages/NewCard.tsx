import { Box, Typography } from '@mui/material';
import CreateCardModal from '../modals/cards/CreateCardModal';

const NewCard = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">Cards</Typography>
      <CreateCardModal />
    </Box>
  );
};

export default NewCard;
