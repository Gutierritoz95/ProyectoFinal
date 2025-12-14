import { useState } from 'react'
import './History.css'

function History({ history, onClear, onItemClick }) {
  const [collapsed, setCollapsed] = useState(false)

  const toggleCollapsed = () => {
    setCollapsed(!collapsed)
  }

  return (
    <div className="history-section">
      <div className="history-header">
        <h3>Historial</h3>
        <div className="history-buttons">
          <button 
            className={`toggle-history-btn ${collapsed ? 'collapsed' : ''}`}
            onClick={toggleCollapsed}
            title="Minimizar/Expandir"
          >
            {collapsed ? '▶' : '▼'}
          </button>
          <button className="clear-history-btn" onClick={onClear}>
            Limpiar
          </button>
        </div>
      </div>
      <div className={`history-list ${collapsed ? 'collapsed' : ''}`}>
        {history.length === 0 ? (
          <p className="history-empty">No hay operaciones aún</p>
        ) : (
          [...history].reverse().map((item, index) => (
            <div 
              key={history.length - index - 1}
              className="history-item"
              onClick={() => onItemClick(item)}
            >
              <span className="history-operation">{item.operation}</span>
              <span className="history-result">= {item.result}</span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default History
