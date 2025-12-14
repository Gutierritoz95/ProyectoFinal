import './StartScreen.css'

function StartScreen({ onStart }) {
  return (
    <div className="screen start-screen">
      <div className="start-container">
        <img 
          src="/images/SkillingCenter_Logotipo_01.webp" 
          alt="Skilling Center Tecmilenio" 
          className="logo"
        />
        <h1>Calculadora</h1>
        <button className="start-btn" onClick={onStart}>
          Comenzar
        </button>
      </div>
    </div>
  )
}

export default StartScreen
