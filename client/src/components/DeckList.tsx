import { useState } from 'react'
import {
  Box,
  CircularProgress,
  Grid,
  Modal,
  Paper,
  Typography,
  Button
} from '@mui/material'
import Deck from './Deck'
import { useGetDecksQuery } from '../store/api/decksApi'
import { useGetCardsFromDeckQuery } from '../store/api/cardsApi'
import Card from './Card'

export default function DeckList() {
  const { data: decks, isLoading, error } = useGetDecksQuery()
  const [selectedDeck, setSelectedDeck] = useState<string | null>(null)
  const { data: cards } = useGetCardsFromDeckQuery(selectedDeck!, { skip: !selectedDeck })
  const [currentCardIndex, setCurrentCardIndex] = useState(0)

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <CircularProgress color="primary" />
      </Box>
    )
  }

  const handleNextCard = () => {
    if (cards?.length && currentCardIndex < cards.length - 1) {
      setCurrentCardIndex((prevIndex) => (prevIndex + 1));
    }
    else {
      setSelectedDeck(null);
      setCurrentCardIndex(0);
    }
  };

  if (error) {
    return (
      <Paper
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          p: 4,
          borderLeft: 4,
          borderColor: 'error.main',
        }}
      >
        <Typography color="error">Error loading decks</Typography>
      </Paper>
    )
  }

  return (
    <Box>
      {decks?.length === 0 ? (
        <Paper sx={{ maxWidth: 1200, mx: 'auto', p: 4, textAlign: 'center' }}>
          <Typography variant="h3" color="text.secondary">
            No decks available
          </Typography>
          <Typography variant="body2" color="text.disabled" sx={{ mt: 1 }}>
            Create a new deck to start
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={2.5} sx={{ maxWidth: 1200, mx: 'auto' }}>
          {decks?.map((deck) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={deck.id}>
              <Deck deck={deck} onSelect={() => setSelectedDeck(deck.id)} />
            </Grid>
          ))}
        </Grid>
      )}

      <Modal
        open={!!selectedDeck}
        onClose={() => setSelectedDeck(null)}
        sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      >
        <Paper
          sx={{
            maxWidth: 500,
            width: '90%',
            p: 4,
            outline: 'none',
          }}
        >
          {cards?.[0] ? (
            <>
              <Card card={cards[currentCardIndex]} />
              <Button variant="outlined" onClick={handleNextCard}>
                Next Card
              </Button>
            </>
          ) : (
            <Typography color="text.secondary" textAlign="center">
              No cards available
            </Typography>
          )}
        </Paper>
      </Modal>
    </Box>
  )
}
