import { createRoot } from 'react-dom/client'
import Header from './components/Header'
import Intro from './components/Intro'
import Projects from './components/Projects'
import Details from './components/Details'
import './index.css'
createRoot(document.getElementById('root')).render(<><Header /><main><Intro /><Projects /><Details /></main></>)
