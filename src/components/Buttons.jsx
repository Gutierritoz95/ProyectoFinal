import './Buttons.css'

function Buttons({ onNumberClick, onOperatorClick, onEquals, onClear, onDelete }) {
  return (
    <div className="buttons">
      <button className="btn btn-function" onClick={onClear}>C</button>
      <button className="btn btn-function" onClick={onDelete}>←</button>
      <button className="btn btn-operator" onClick={() => onOperatorClick('/')}>÷</button>
      <button className="btn btn-operator" onClick={() => onOperatorClick('*')}>×</button>
      
      <button className="btn btn-number" onClick={() => onNumberClick('7')}>7</button>
      <button className="btn btn-number" onClick={() => onNumberClick('8')}>8</button>
      <button className="btn btn-number" onClick={() => onNumberClick('9')}>9</button>
      <button className="btn btn-operator" onClick={() => onOperatorClick('-')}>-</button>
      
      <button className="btn btn-number" onClick={() => onNumberClick('4')}>4</button>
      <button className="btn btn-number" onClick={() => onNumberClick('5')}>5</button>
      <button className="btn btn-number" onClick={() => onNumberClick('6')}>6</button>
      <button className="btn btn-operator" onClick={() => onOperatorClick('+')}>+</button>
      
      <button className="btn btn-number" onClick={() => onNumberClick('1')}>1</button>
      <button className="btn btn-number" onClick={() => onNumberClick('2')}>2</button>
      <button className="btn btn-number" onClick={() => onNumberClick('3')}>3</button>
      <button className="btn btn-equals btn-equals-span" onClick={onEquals}>=</button>
      
      <button className="btn btn-number btn-zero-span" onClick={() => onNumberClick('0')}>0</button>
      <button className="btn btn-number" onClick={() => onNumberClick('.')}>.</button>
    </div>
  )
}

export default Buttons
