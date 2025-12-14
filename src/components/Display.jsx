import './Display.css'

function Display({ operation, result }) {
  return (
    <div className="display">
      <div className="display-operation">{operation}</div>
      <div className="display-result">{result}</div>
    </div>
  )
}

export default Display
