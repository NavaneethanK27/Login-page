import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import  Registor  from  './pages/Register.jsx'
import Login from './pages/Login.jsx'
import './index.css'
import './styles/Register.css'
import './styles/Login.css'
import './styles/Home.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode>,
)
