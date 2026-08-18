import { createRoot } from 'react-dom/client'
import App from './components/App'

createRoot(document.querySelector<HTMLDivElement>('#app')!).render(<App />)