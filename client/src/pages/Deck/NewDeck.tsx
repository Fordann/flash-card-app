import { Box, Typography } from '@mui/material';
import DeckList from '../../components/DeckList';

const NewDeck = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">New Deck</Typography>
        <DeckList />
    </Box>
  );
};

export default NewDeck;
