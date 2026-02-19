export const ROUTES = {
  DASHBOARD: '/dashboard',
  DUE_TODAY: '/due-today',
  NEW_CARD: '/new-card',
  SETTINGS: '/settings',
  DECK: {
    FLASHCARDS: '/deck/flashcards',
    NOTES: '/deck/notes',
    NEW: '/deck/new',
  },
  IMPORT: '/import',
  TRASH: '/trash',
  SCHEDULE: '/schedule',
  PDF_VIEWER: (id: string) => `/pdf/${id}`,
} as const;

// Type helper to ensure type safety
export type RouteValues = typeof ROUTES[keyof typeof ROUTES] | typeof ROUTES.DECK[keyof typeof ROUTES.DECK];
