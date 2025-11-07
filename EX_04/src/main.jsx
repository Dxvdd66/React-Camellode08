import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App, { FakeApi } from './fakeApi.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    < fakeApi/>
  </StrictMode>,
)
