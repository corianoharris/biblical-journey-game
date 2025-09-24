import { useState, useEffect, useRef } from 'react';
// import * as anime from 'animejs';
import Hangman from './components/Hangman';
import Trivia from './components/Trivia';
import ContentManager from './components/ContentManager';
import { biblicalEvents, difficultySettings } from './gameData';
import { getAgeRangeFromUser, setAgeRangeForUser, AGE_RANGES } from './utils/contentLoader';
import './App.css';

function App() {
  const [gameState, setGameState] = useState('menu'); // 'menu', 'playing', 'levelComplete', 'levelLoss', 'gameComplete', 'contentManager'
  const [selectedMode, setSelectedMode] = useState(null); // 'hangman' or 'trivia'
  const [currentLevel, setCurrentLevel] = useState(1);
  const [totalScore, setTotalScore] = useState(0);
  const [levelScores, setLevelScores] = useState([]);
  const [selectedAgeRange, setSelectedAgeRange] = useState('ages-4-6');
  const [gameSessionId, setGameSessionId] = useState(0);
  const [forceReset, setForceReset] = useState(0);
  
  const menuRef = useRef(null);
  const gameRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    // Load saved age range
    const savedAgeRange = getAgeRangeFromUser();
    setSelectedAgeRange(savedAgeRange);
    
    // Initial menu animation - temporarily disabled
    // if (gameState === 'menu' && titleRef.current) {
    //   anime.default({
    //     targets: titleRef.current,
    //     opacity: [0, 1],
    //     scale: [0.5, 1],
    //     duration: 1500,
    //     easing: 'easeOutElastic(1, .8)'
    //   });
    // }
  }, [gameState]);

  const startGame = (mode) => {
    console.log('=== startGame called ===');
    console.log('Starting new game with mode:', mode, '- resetting all scores');
    console.log('Current state before reset - gameState:', gameState, 'currentLevel:', currentLevel);
    
    // Force complete reset to overcome Vite HMR issues
    setForceReset(prev => prev + 1);
    setSelectedMode(mode);
    setGameState('playing');
    setCurrentLevel(1);
    setTotalScore(0);
    setLevelScores([]);
    setGameSessionId(prev => prev + 1); // Force game components to remount
    
    console.log('New game started with clean state - should now be gameState: playing, currentLevel: 1');
    console.log('=== startGame complete ===');
  };

  const handleLevelComplete = (score) => {
    setLevelScores(prev => [...prev, score]);
    setTotalScore(prev => prev + score);
    
    // Don't increment level yet - wait for user to click continue
    setGameState('levelComplete');
  };

  const handleLevelLoss = () => {
    setGameState('levelLoss');
  };

  const handleCancel = () => {
    // Return to main menu and reset everything
    console.log('Cancelling game - resetting all scores and state');
    setGameState('menu');
    setSelectedMode(null);
    setCurrentLevel(1);
    setTotalScore(0);
    setLevelScores([]);
    setGameSessionId(prev => prev + 1); // Force game components to remount
    console.log('Game cancelled and reset');
  };

  const handleSwitchMode = (newMode) => {
    // Switch game mode while keeping current level and score
    setSelectedMode(newMode);
    setGameState('playing');
    setGameSessionId(prev => prev + 1); // Force game components to remount when switching modes
  };

  const handleAgeRangeChange = (ageRange) => {
    setSelectedAgeRange(ageRange);
    setAgeRangeForUser(ageRange);
  };

  const openContentManager = () => {
    setGameState('contentManager');
  };

  const closeContentManager = () => {
    setGameState('menu');
  };

  const resetGame = () => {
    console.log('Resetting game - clearing all scores and state');
    setGameState('menu');
    setSelectedMode(null);
    setCurrentLevel(1);
    setTotalScore(0);
    setLevelScores([]);
    setGameSessionId(prev => prev + 1); // Force game components to remount
    console.log('Game reset complete');
  };

  const renderMenu = () => (
    <div className="menu-container" ref={menuRef}>
      <div className="title-container">
        <h1 className="game-title" ref={titleRef}>
          🌟 Biblical Race Quest 🌟
        </h1>
        <p className="game-subtitle">
          Race through biblical history with Hangman and Trivia!
        </p>
      </div>

      <div className="age-selector">
        <h3>👶 Select Age Range:</h3>
        <div className="age-buttons">
          {AGE_RANGES.map(range => (
            <button
              key={range.id}
              className={`age-btn ${selectedAgeRange === range.id ? 'selected' : ''}`}
              onClick={() => handleAgeRangeChange(range.id)}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="mode-selection">
        <h2>Choose Your Adventure:</h2>
        <div className="mode-buttons">
          <button 
            className="mode-btn hangman-btn"
            onClick={() => startGame('hangman')}
          >
            <div className="mode-icon">🎯</div>
            <h3>Hangman Race</h3>
            <p>Guess biblical words and race to victory!</p>
          </button>
          
          <button 
            className="mode-btn trivia-btn"
            onClick={() => startGame('trivia')}
          >
            <div className="mode-icon">🧠</div>
            <h3>Trivia Race</h3>
            <p>Answer questions and speed to the finish!</p>
          </button>
        </div>
      </div>

      <div className="admin-section">
        <button 
          className="admin-btn"
          onClick={openContentManager}
        >
          ⚙️ Content Manager
        </button>
        <p className="admin-description">Customize words and questions by age range</p>
      </div>
      
      <div className="game-info">
        <h3>🏁 How to Play:</h3>
        <ul>
          <li>Choose your age range for appropriate content</li>
          <li>Choose between Hangman or Trivia mode</li>
          <li>Race against biblical characters through 5 levels</li>
          <li>Correct answers move you forward</li>
          <li>Wrong answers help your opponent</li>
          <li>First to reach the finish line wins!</li>
          <li>No losing - just keep trying until you succeed!</li>
        </ul>
      </div>
    </div>
  );

  const renderGame = () => {
    const currentEvent = biblicalEvents.find(event => event.id === currentLevel);
    const difficulty = difficultySettings[selectedMode][currentLevel];

    // Debug logging
    console.log('Current Level:', currentLevel);
    console.log('Selected Mode:', selectedMode);
    console.log('Available Events:', biblicalEvents.map(e => e.id));
    console.log('Current Event:', currentEvent);
    console.log('Difficulty:', difficulty);

    // Safety check for currentEvent and difficulty
    if (!currentEvent || !difficulty) {
      return (
        <div className="game-container" ref={gameRef}>
          <div className="error-content">
            <h2>⚠️ Level Not Found</h2>
            <p>Unable to load level {currentLevel}. Please try again.</p>
            <p>Available levels: {biblicalEvents.map(e => e.id).join(', ')}</p>
            <button onClick={resetGame} className="retry-btn">🏠 Back to Menu</button>
          </div>
        </div>
      );
    }

    return (
      <div className="game-container" ref={gameRef}>
        <div className="level-header">
          <h2>Level {currentLevel}: {currentEvent.title}</h2>
          <div className="level-info">
            <span>Mode: {selectedMode === 'hangman' ? '🎯 Hangman' : '🧠 Trivia'}</span>
            <span>Age Range: {AGE_RANGES.find(r => r.id === selectedAgeRange)?.label}</span>
          </div>
        </div>
        
        <div className="score-display">
          <div className="current-score">
            Level Score: {levelScores[currentLevel - 1] || 0}
          </div>
          <div className="total-score">
            Total Score: {totalScore}
          </div>
        </div>
        
    {selectedMode === 'hangman' ? (
      <Hangman
        key={`hangman-${gameSessionId}-${currentLevel}-${forceReset}`}
        level={currentLevel}
        eventData={currentEvent}
        onComplete={handleLevelComplete}
        onLose={handleLevelLoss}
        onCancel={handleCancel}
        onSwitchMode={handleSwitchMode}
        difficulty={difficulty}
        ageRange={selectedAgeRange}
      />
    ) : (
      <Trivia
        key={`trivia-${gameSessionId}-${currentLevel}-${forceReset}`}
        level={currentLevel}
        eventData={currentEvent}
        onComplete={handleLevelComplete}
        onLose={handleLevelLoss}
        onCancel={handleCancel}
        onSwitchMode={handleSwitchMode}
        difficulty={difficulty}
        ageRange={selectedAgeRange}
      />
    )}
      </div>
    );
  };

  const renderLevelComplete = () => {
    console.log('renderLevelComplete called - currentLevel:', currentLevel, 'gameState:', gameState);
    // Find the event for the completed level (currentLevel since we don't increment until continue is clicked)
    const completedLevel = currentLevel;
    const currentEvent = biblicalEvents.find(event => event.id === completedLevel);
    
    // Safety check for currentEvent
    if (!currentEvent) {
      console.error('Level complete error - completedLevel:', completedLevel, 'available events:', biblicalEvents.map(e => e.id));
      return (
        <div className="level-complete">
          <div className="error-content">
            <h2>⚠️ Level Not Found</h2>
            <p>Unable to load level {completedLevel} information. Please try again.</p>
            <p>Available levels: {biblicalEvents.map(e => e.id).join(', ')}</p>
            <button onClick={resetGame} className="retry-btn">🏠 Back to Menu</button>
          </div>
        </div>
      );
    }

  return (
      <div className="level-complete">
        <div className="completion-header">
          <h2>🎉 Level Complete! 🎉</h2>
          <h3>{currentEvent.title}</h3>
        </div>
        
        <div className="level-stats">
          <div className="stat-card">
            <h4>🏆 Level Score</h4>
            <div className="score-display">{levelScores[levelScores.length - 1] || 0}</div>
          </div>
          
          <div className="stat-card">
            <h4>📊 Total Score</h4>
            <div className="score-display">{totalScore}</div>
          </div>
        </div>
        
        <div className="completion-message">
          <p>Great job! You've successfully completed this biblical adventure!</p>
          {currentLevel <= 5 ? (
            <p>Get ready for the next level!</p>
          ) : (
            <p>You've completed all levels!</p>
          )}
        </div>
        
        <div className="completion-actions">
          {currentLevel < 5 ? (
            <>
              <button className="continue-btn" onClick={() => {
                // Force complete reset to overcome Vite HMR issues
                setForceReset(prev => prev + 1);
                setCurrentLevel(prev => prev + 1);
                setGameState('playing');
                setGameSessionId(prev => prev + 1); // Force game components to remount for new level
              }}>
                ➡️ Continue to Level {currentLevel + 1}
              </button>
              <button className="home-btn" onClick={resetGame}>
                🏠 Back to Home
              </button>
            </>
          ) : (
            <>
              <button className="complete-btn" onClick={() => setGameState('gameComplete')}>
                🏆 View Final Results
              </button>
              <button className="home-btn" onClick={resetGame}>
                🏠 Back to Home
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  const renderLevelLoss = () => (
    <div className="level-loss">
      <div className="loss-header">
        <h2>💪 Keep Going!</h2>
        <h3>Practice Makes Perfect!</h3>
      </div>
      
      <div className="loss-message">
        <p>Don't worry - every champion faces challenges!</p>
        <p>Take a moment to think, then try again!</p>
      </div>
      
      <div className="loss-actions">
        <button className="retry-btn" onClick={() => setGameState('playing')}>
          🔄 Try Again
        </button>
        <button className="menu-btn" onClick={resetGame}>
          🏠 Back to Menu
        </button>
      </div>
    </div>
  );

  const renderGameComplete = () => (
    <div className="game-complete">
      <div className="completion-header">
        <h1>🎉 Congratulations! 🎉</h1>
        <h2>You've completed the Biblical Journey!</h2>
      </div>
      
      <div className="final-stats">
        <div className="stat-card">
          <h3>🏆 Final Score</h3>
          <div className="score-display">{totalScore}</div>
        </div>
        
        <div className="stat-card">
          <h3>📊 Level Breakdown</h3>
          <div className="level-scores">
            {levelScores.map((score, index) => (
              <div key={index} className="level-score">
                <span>Level {index + 1}: {score} points</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="completion-actions">
        <button className="play-again-btn" onClick={resetGame}>
          🔄 Play Again
        </button>
      </div>
    </div>
  );

  const renderContentManager = () => (
    <ContentManager onBack={closeContentManager} />
  );

  // Debug logging
  console.log('App render - gameState:', gameState, 'currentLevel:', currentLevel, 'selectedMode:', selectedMode);

  return (
    <div className="app">
      {gameState === 'menu' && renderMenu()}
      {gameState === 'playing' && renderGame()}
      {gameState === 'levelComplete' && renderLevelComplete()}
      {gameState === 'gameComplete' && renderGameComplete()}
      {gameState === 'levelLoss' && renderLevelLoss()}
      {gameState === 'contentManager' && renderContentManager()}
      
      {/* Footer with copyright */}
      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Coriano Harris - <a href="https://corianoharris.com" target="_blank" rel="noopener noreferrer">corianoharris.com</a></p>
      </footer>
    </div>
  );
}

export default App;