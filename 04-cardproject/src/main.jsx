import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './card1.css'
import { Mycard } from './Mycard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Mycard/>
  </StrictMode>,
)
