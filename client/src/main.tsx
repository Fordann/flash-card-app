import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { apiStore } from './store/apiStore.ts'

import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={apiStore}>
      <App />
    </Provider>
  </StrictMode>,
)
