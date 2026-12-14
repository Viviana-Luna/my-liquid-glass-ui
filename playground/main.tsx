import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './playground.css'
import { PlaygroundApp } from './App'

const rootEl = document.getElementById('root')
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <PlaygroundApp />
    </StrictMode>,
  )
}
