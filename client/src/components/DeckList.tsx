import { useState, useEffect } from 'react'
import Deck from './Deck'
import type { DeckData } from './Deck'
import styles from '../style/DeckList.module.css'

export default function DeckList() {
  const [decks, setDecks] = useState<DeckData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedDeck, setSelectedDeck] = useState<DeckData | null>(null)

  useEffect(() => {
    const fetchDecks = async () => {
      try {
        const res = await fetch('http://localhost:8000/decks/')
        if (!res.ok) throw new Error('Failed to fetch decks')
        const data = await res.json()
        setDecks(data)
      } catch (err) {
        setError('Error fetching decks: ' + (err instanceof Error ? err.message : String(err)))
      } finally {
        setLoading(false)
      }
    }

    fetchDecks()
  }, [])

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Mes Decks</h1>
        <p className={styles.subtitle}>Sélectionnez un deck pour commencer</p>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading ? (
        <div className={styles.loading}>Chargement des decks...</div>
      ) : decks.length === 0 ? (
        <div className={styles.empty}>
          <p>Aucun deck disponible</p>
          <p className={styles.emptySubtext}>Créez un nouveau deck pour commencer</p>
        </div>
      ) : (
        <div className={styles.deckGrid}>
          {decks.map((deck) => (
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
