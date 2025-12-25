import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CreateBookContext } from './BookContext.jsx'
import { CreateLogContext } from './LogHook.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CreateLogContext>


      <CreateBookContext>

        <App />
      </CreateBookContext>
    </CreateLogContext>
  </StrictMode>,
)
