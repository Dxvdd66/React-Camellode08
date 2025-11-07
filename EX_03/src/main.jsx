import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import {ListadoApp} from './userApp'
import { FakeApi } from './fakeApi'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
