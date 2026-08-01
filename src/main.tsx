import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider as UrqlProvider } from 'urql'
import { client } from './lib/graphqlClient'
import { THEME_PALETTES, CURRENT_THEME } from '@/lib/config/theme.config.ts'
import './index.css'
import App from './App.tsx'

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const activePalette = THEME_PALETTES[CURRENT_THEME]
  return (
    <div
      style={activePalette as React.CSSProperties}
      className="min-h-screen bg-theme-bg text-theme-base"
    >
      {children}
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UrqlProvider value={client}>
      <BrowserRouter>
        <ThemeWrapper>
          <App />
        </ThemeWrapper>
      </BrowserRouter>
    </UrqlProvider>
  </StrictMode>
)
