import { useState } from 'react'
import Deck from './Deck'
import styles from '../style/DeckList.module.css'
import { useGetDecksQuery } from '../store/api/decksApi'
import type { DeckType } from '../types/deck'

export default function DeckList() {
  const { data: decks, isLoading, error} = useGetDecksQuery();
  const [selectedDeck, setSelectedDeck] = useState<DeckType | null>(null)

  if (isLoading) return <div className={styles.loading}>Loading</div>
  if (error) return <div>Error loading decks</div>

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Mes Decks</h1>
        <p className={styles.subtitle}>Sélectionnez un deck pour commencer</p>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {decks?.length === 0 ? (
        <div className={styles.empty}>
          <p>No decks available</p>
          <p className={styles.emptySubtext}>Create a new deck to start</p>
        </div>
      ) : (
        <div className={styles.deckGrid}>
          {decks?.map((deck) => (
            <Deck
              key={deck.id}
              deck={deck}
              onSelect={setSelectedDeck}
            />
          ))}
        </div>
      )}

      {selectedDeck && (
        <div className={styles.selectedDeck}>
          <div className={styles.selectedContent}>
            <h2>Deck sélectionné: {selectedDeck.name}</h2>
            <p>Nombre de cartes: À implémenter</p>
            <button 
              className={styles.closeButton}
              onClick={() => setSelectedDeck(null)}
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
