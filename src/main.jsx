import React from 'react'
import { hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import 'lenis/dist/lenis.css'

hydrateRoot(document.getElementById('root'),
  <React.StrictMode><App /></React.StrictMode>
)
