import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AnimeProvider } from './context/AnimeContext.jsx'
import { HashRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <AnimeProvider>
            <HashRouter>
                <App />
            </HashRouter>
        </AnimeProvider>
    </React.StrictMode>,
)
