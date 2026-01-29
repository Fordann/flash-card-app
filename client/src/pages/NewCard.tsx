import { Box, Chip, CircularProgress, Grid, Paper, Typography } from '@mui/material';
import CreateCardModal from '../modals/cards/CreateCardModal';
import Card from '../components/Card';
import { useGetCardsFromDeckQuery } from '../store/api';
import { useGetDecksQuery } from '../store/api';
import { useState } from 'react';

const NewCard = () => {
  const { data: decks } = useGetDecksQuery();
  const [deckSelected, setDeckSelected] = useState<string | null>(null);
  const { data: cards, error, isLoading } = useGetCardsFromDeckQuery(deckSelected!, { skip: !deckSelected });

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h2">Cards</Typography>
        {deckSelected && <CreateCardModal deckId={deckSelected} />}
      </Box>

      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress color="primary" />
        </Box>
      )}

      {error && (
        <Paper sx={{ p: 3, borderLeft: 4, borderColor: 'error.main' }}>
          <Typography color="error">Error loading cards</Typography>
        </Paper>
      )}
      {decks && decks.length > 0 && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
          {decks.map((deck) => (
            <Chip
              key={deck.id}
              label={deck.name}
              color="primary"
              variant={deckSelected === deck.id ? "filled" : "outlined"}
              clickable
              onClick={() => {setDeckSelected(deck.id)}}  
            />
          ))}
        </Box>
      )}
      {!deckSelected && (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h3" color="text.secondary">
            No deck selected
          </Typography>
          <Typography variant="body2" color="text.disabled" sx={{ mt: 1 }}>
            Select a deck to view its cards
          </Typography>
        </Paper>
      )}
      {cards && cards.length === 0 && (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h3" color="text.secondary">
            No cards in this deck
          </Typography>
          <Typography variant="body2" color="text.disabled" sx={{ mt: 1 }}>
            Create a new card to start
          </Typography>
        </Paper>
      )}

      {cards && cards.length > 0 && (
        <Grid container spacing={1.5}>
          {cards.map((card) => (
            <Grid size={{ xs: 6, sm: 4, md: 3 }} key={card.id}>
              <Paper sx={{ p: 1, position: 'relative' }}>
                <Chip
                  label={card.note.deck.name}
                  size="small"
                  color="primary"
                  sx={{ position: 'absolute', top: 8, right: 8, fontSize: '0.75rem', height: 24 }}
                />
                <Card card={card} />
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default NewCard;
