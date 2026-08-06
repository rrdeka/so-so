import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { MusicProvider } from './hooks/useMusic'
import './index.css'

// A little something for the curious 💜
console.log(
  '%c❤️ Yes, this whole website was built just to ask you one question.',
  'color:#f472b6;font-size:14px;font-weight:bold;'
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <MusicProvider>
        <App />
      </MusicProvider>
    </BrowserRouter>
  </React.StrictMode>
)
