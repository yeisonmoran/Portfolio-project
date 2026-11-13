import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { ChatProvider } from './context/ChatProvider.jsx'
import { PortfolioProvider } from './context/PortfolioProvider.jsx'
import './styles/global.css'
import './styles/layout.css'
import './styles/components.css'
import './styles/pages.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <PortfolioProvider>
        <ChatProvider>
          <App />
        </ChatProvider>
      </PortfolioProvider>
    </BrowserRouter>
  </StrictMode>,
)
