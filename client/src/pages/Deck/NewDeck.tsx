import { Box, Typography } from '@mui/material';
import DeckList from '../../components/DeckList';
import CreateDeckModal from '../../modals/decks/CreateDeckModal';

const NewDeck = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h2">Decks</Typography>
          <CreateDeckModal />
        </Box>
        <DeckList />
    </Box>
  );
};

export default NewDeck;
