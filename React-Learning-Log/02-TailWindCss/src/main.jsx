import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './Header.jsx'
import Card from './Card.jsx'
import Card02 from './Card02.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='min-w-0 w-full wrap-break-word'>
      <Header/>
      <App />
      <h1 className='text-center mt-6 text-3xl font-bold'>This Card</h1>
      <Card />
      <h1 className='text-center mt-6 text-3xl font-bold'>This Card02 using repeat</h1>
      <Card02 />
    </div>
  </StrictMode>,
)
