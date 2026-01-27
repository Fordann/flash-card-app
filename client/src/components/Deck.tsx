import { useState } from 'react'
import styles from '../style/Deck.module.css'
import type { DeckType } from '../types/deck'

interface DeckProps {
  deck: DeckType
  onSelect?: (deck: DeckType) => void
}

export default function Deck({ deck, onSelect }: DeckProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`${styles.deckCard} ${isHovered ? styles.hovered : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect?.(deck)}
    >
      <div className={styles.deckHeader}>
        <h3 className={styles.deckTitle}>{deck.name}</h3>
        <span className={`${styles.badge} ${deck.is_public ? styles.public : styles.private}`}>
          {deck.is_public ? 'Public' : 'Privé'}
        </span>
      </div>

      {deck.description && (
        <p className={styles.deckDescription}>{deck.description}</p>
      )}

      <div className={styles.deckFooter}>
        <span className={styles.deckId}>ID: {deck.id}</span>
        {isHovered && onSelect && (
          <button className={styles.selectButton}>
            Sélectionner
          </button>
        )}
      </div>
    </div>
  )
}
