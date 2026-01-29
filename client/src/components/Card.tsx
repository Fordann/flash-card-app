import { useState, useEffect } from 'react'
import { Box, Paper, Typography } from '@mui/material'
import { type CardType } from '../types'

interface CardProps {
  card: CardType
}

export default function Card({ card }: CardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  useEffect(() => {
    setIsFlipped(false)
  }, [card.id])

  return (
    <Box sx={{ p: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
      <Paper
        component="button"
        onClick={() => setIsFlipped(!isFlipped)}
        elevation={0}
        sx={{
          width: '100%',
          minHeight: 120,
          bgcolor: isFlipped ? 'secondary.dark' : 'action.hover',
          borderRadius: 2,
          p: 1.5,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          border: 2,
          borderColor: isFlipped ? 'secondary.main' : 'divider',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:hover': {
            borderColor: 'primary.main',
          },
        }}
      >
        <Typography
          variant="body1"
          sx={{
            textAlign: 'center',
            color: 'text.primary',
            fontWeight: 500,
            fontSize: 14,
          }}
        >
          {isFlipped ? card.note.content.back : card.note.content.front}
        </Typography>
      </Paper>
    </Box>
  )
}
