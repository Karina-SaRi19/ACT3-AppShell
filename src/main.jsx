import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import '../src/App.css'
import './registerServiceWorker'

createRoot(document.getElementById('root')).render(<App />)
