import { useState } from 'react'
import StartScreen from './components/StartScreen'
import Calculator from './components/Calculator'
import './App.css'

function App() {
  const [showCalculator, setShowCalculator] = useState(false)

  const handleStart = () => {
    setShowCalculator(true)
  }

  const handleBack = () => {
    setShowCalculator(false)
  }

  return (
    <div className="app">
      {!showCalculator ? (
        <StartScreen onStart={handleStart} />
      ) : (
        <Calculator onBack={handleBack} />
      )}
    </div>
  )
}

export default App
