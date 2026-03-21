import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Component1 } from './component.jsx'
import { Counter } from './Usestate.jsx'
import { Useeffect } from './useEffect.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Reactrouter } from './reactRouter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Component1/>
    <Counter/>
    <Useeffect/>
    <Reactrouter/>
  </StrictMode>,
)
