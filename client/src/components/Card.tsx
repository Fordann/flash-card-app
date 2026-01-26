import { useState } from 'react'
import styles from '../style/Card.module.css'

export interface CardData {
  id: number
  direction: string
  status: string
  note_id: number
  user_id: number
}

interface CardProps {
  card: CardData
}

export default function Card({ card }: CardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [showHint, setShowHint] = useState(false)

  return (
    <div className={styles.container}>
      <button
        className={`${styles.cardFace} ${isFlipped ? styles.flipped : ''}`}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <p className={styles.cardText}>
          Direction: {card.direction} | Status: {card.status}
        </p>
      </button>

      <div className={styles.controls}>
        <button 
          className={styles.flipButton} 
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {isFlipped ? 'Voir la question' : 'Voir la réponse'}
        </button>

        <button 
          className={`${styles.hintButton} ${showHint ? styles.hintActive : ''}`} 
          onClick={() => setShowHint(!showHint)}
        >
          {showHint ? 'Masquer l\'indice' : 'Voir l\'indice'}
        </button>
      </div>

      {showHint && (
        <div className={styles.hintContainer}>
          <p className={styles.hintText}>Indice: Consultez les détails du mot</p>
        </div>
      )}
    </div>
  )
}
