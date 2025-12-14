import { useState } from 'react'
import Display from './Display'
import Buttons from './Buttons'
import History from './History'
import './Calculator.css'

function Calculator({ onBack }) {
  const [currentResult, setCurrentResult] = useState('0')
  const [operationDisplay, setOperationDisplay] = useState('')
  const [currentOperation, setCurrentOperation] = useState('')
  const [history, setHistory] = useState([])

  const appendNumber = (number) => {
    if (currentResult === '0' || currentResult === 'Error') {
      setCurrentResult(number)
    } else {
      setCurrentResult(currentResult + number)
    }
  }

  const appendOperator = (operator) => {
    if (currentResult !== '') {
      if (operationDisplay !== '' && currentResult !== '0') {
        calculate()
      }
      setOperationDisplay(currentResult + ' ' + operator)
      setCurrentOperation(operator)
      setCurrentResult('0')
    }
  }

  const calculate = () => {
    if (operationDisplay === '' || currentResult === '') return

    try {
      const parts = operationDisplay.split(' ')
      const firstNumber = parseFloat(parts[0])
      const operator = parts[1]
      const secondNumber = parseFloat(currentResult)

      let result

      switch(operator) {
        case '+':
          result = firstNumber + secondNumber
          break
        case '-':
          result = firstNumber - secondNumber
          break
        case '*':
        case '×':
          result = firstNumber * secondNumber
          break
        case '/':
        case '÷':
          if (secondNumber === 0) {
            setCurrentResult('Error')
            setOperationDisplay('')
            return
          }
          result = firstNumber / secondNumber
          break
        default:
          return
      }

      result = Math.round(result * 100000000) / 100000000

      const fullOperation = `${firstNumber} ${operator} ${secondNumber}`
      setHistory([...history, { operation: fullOperation, result }])

      setOperationDisplay('')
      setCurrentResult(result.toString())
      setCurrentOperation('')
    } catch (error) {
      setCurrentResult('Error')
      setOperationDisplay('')
    }
  }

  const clearDisplay = () => {
    setCurrentResult('0')
    setCurrentOperation('')
    setOperationDisplay('')
  }

  const deleteLast = () => {
    if (currentResult.length > 1) {
      setCurrentResult(currentResult.slice(0, -1))
    } else {
      setCurrentResult('0')
    }
  }

  const clearHistory = () => {
    setHistory([])
  }

  const loadFromHistory = (item) => {
    setCurrentResult(item.result.toString())
    setOperationDisplay('')
  }

  return (
    <div className="screen calculator-screen">
      <div className="calculator">
        <Display 
          operation={operationDisplay}
          result={currentResult}
        />
        
        <Buttons
          onNumberClick={appendNumber}
          onOperatorClick={appendOperator}
          onEquals={calculate}
          onClear={clearDisplay}
          onDelete={deleteLast}
        />

        <button className="back-btn" onClick={onBack}>
          ← Volver al Inicio
        </button>

        <History
          history={history}
          onClear={clearHistory}
          onItemClick={loadFromHistory}
        />
      </div>
    </div>
  )
}

export default Calculator
