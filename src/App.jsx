import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('calculator');
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op) => {
    const currentValue = parseFloat(display);
    
    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '×':
        return prev * current;
      case '÷':
        return prev / current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
      setNewNumber(true);
    }
  };

  const handlePercent = () => {
    const value = parseFloat(display) / 100;
    setDisplay(String(value));
  };

  const handleToggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(value * -1));
  };

  return (
    <div className="App">
      {currentPage === 'calculator' ? (
        <Calculator 
          display={display}
          handleNumber={handleNumber}
          handleDecimal={handleDecimal}
          handleOperation={handleOperation}
          handleEquals={handleEquals}
          handleClear={handleClear}
          handlePercent={handlePercent}
          handleToggleSign={handleToggleSign}
          setCurrentPage={setCurrentPage}
        />
      ) : (
        <MemoryGame setCurrentPage={setCurrentPage} />
      )}
    </div>
  );
}

function Calculator({ 
  display, 
  handleNumber, 
  handleDecimal, 
  handleOperation, 
  handleEquals, 
  handleClear, 
  handlePercent, 
  handleToggleSign,
  setCurrentPage 
}) {
  return (
    <div className="calculator">
      <div className="display">{display}</div>
      
      <div className="buttons">
        <button className="btn btn-secondary" onClick={handleClear}>C</button>
        <button className="btn btn-secondary" onClick={handleToggleSign}>+/-</button>
        <button className="btn btn-secondary" onClick={handlePercent}>%</button>
        <button className="btn btn-operator" onClick={() => handleOperation('÷')}>÷</button>
        
        <button className="btn" onClick={() => handleNumber('7')}>7</button>
        <button className="btn" onClick={() => handleNumber('8')}>8</button>
        <button className="btn" onClick={() => handleNumber('9')}>9</button>
        <button className="btn btn-operator" onClick={() => handleOperation('×')}>×</button>
        
        <button className="btn" onClick={() => handleNumber('4')}>4</button>
        <button className="btn" onClick={() => handleNumber('5')}>5</button>
        <button className="btn" onClick={() => handleNumber('6')}>6</button>
        <button className="btn btn-operator" onClick={() => handleOperation('-')}>-</button>
        
        <button className="btn" onClick={() => handleNumber('1')}>1</button>
        <button className="btn" onClick={() => handleNumber('2')}>2</button>
        <button className="btn" onClick={() => handleNumber('3')}>3</button>
        <button className="btn btn-operator" onClick={() => handleOperation('+')}>+</button>
        
        <button className="btn btn-zero" onClick={() => handleNumber('0')}>0</button>
        <button className="btn" onClick={handleDecimal}>.</button>
        <button className="btn btn-equals" onClick={handleEquals}>=</button>
      </div>
      
      <button className="game-button" onClick={() => setCurrentPage('game')}>
        🎮 Memory Match
      </button>
    </div>
  );
}

function MemoryGame({ setCurrentPage }) {
  const emojis = ['🐶', '🐱', '🐸'];
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      if (cards[first] === cards[second]) {
        setMatched([...matched, first, second]);
        setFlipped([]);
        setMoves(moves + 1);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setMoves(moves + 1);
        }, 800);
      }
    }
  }, [flipped]);

  useEffect(() => {
    if (matched.length === 6 && matched.length > 0) {
      setGameWon(true);
    }
  }, [matched]);

  const initializeGame = () => {
    const shuffled = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setGameWon(false);
  };

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) {
      return;
    }
    setFlipped([...flipped, index]);
  };

  return (
    <div className="memory-game">
      <div className="game-header">
        <h1>Memory Match</h1>
        <div className="moves-counter">Moves: {moves}</div>
      </div>

      <div className="cards-grid">
        {cards.map((emoji, index) => (
          <div
            key={index}
            className={`card ${flipped.includes(index) || matched.includes(index) ? 'flipped' : ''}`}
            onClick={() => handleCardClick(index)}
          >
            <div className="card-inner">
              <div className="card-front">?</div>
              <div className="card-back">{emoji}</div>
            </div>
          </div>
        ))}
      </div>

      {gameWon && (
        <div className="win-message">
          <div className="win-content">
            <h2>🎉 You Win! 🎉</h2>
            <p>Completed in {moves} moves</p>
            <button className="play-again-btn" onClick={initializeGame}>
              Play Again
            </button>
          </div>
        </div>
      )}

      <div className="game-actions">
        <button className="back-button" onClick={() => setCurrentPage('calculator')}>
          ← Back to Calculator
        </button>
        <button className="reset-button" onClick={initializeGame}>
          Reset Game
        </button>
      </div>
    </div>
  );
}

export default App;