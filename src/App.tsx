import { useState } from 'react'
import TraderKikiEcommerce from './components/ecommerce'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TraderKikiEcommerce />
    </>
  )
}

export default App
