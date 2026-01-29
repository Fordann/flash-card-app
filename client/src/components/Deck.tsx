import { Box, Card, CardContent, Typography } from '@mui/material'
import type { DeckType } from '../types/deck'
import { useGetCardsFromDeckQuery } from '../store/api'

interface DeckProps {
  deck: DeckType
  onSelect?: (deck: DeckType) => void
}

export default function Deck({ deck, onSelect }: DeckProps) {
  const { data: cards } = useGetCardsFromDeckQuery(deck.id)

  return (
    <Card
      onClick={() => onSelect?.(deck)}
      sx={{
        cursor: 'pointer',
        border: 2,
        borderColor: 'transparent',
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: 'primary.main',
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
          <Typography variant="h3" sx={{ flex: 1 }}>
            {deck.name}
          </Typography>
        </Box>

        {deck.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, lineHeight: 1.5 }}>
            {deck.description}
          </Typography>
        )}

        {cards && (
          <Typography variant="body2" color="text.disabled">
            {cards.length} {cards.length === 1 ? 'carte' : 'cartes'}
          </Typography>
        )}
      </CardContent>
    </Card>
  )
}
