import { useState, useEffect, useRef } from 'react';
import { RacingTrack } from './Characters';
import { useCharacterDialogue } from '../hooks/useCharacterDialogue';
import { contentLoader } from '../utils/contentLoader';
// import * as anime from 'animejs';

const Hangman = ({ level, eventData, onComplete, onLose, onCancel, onSwitchMode, difficulty, ageRange = 'ages-4-6' }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [availableWords, setAvailableWords] = useState([]);
  const [loadingContent, setLoadingContent] = useState(true);
  
  // Racing mechanics
  const [userPosition, setUserPosition] = useState(0);
  const [biblicalPosition, setBiblicalPosition] = useState(0);
  const [userMoving, setUserMoving] = useState(false);
  const [biblicalMoving, setBiblicalMoving] = useState(false);
  const [raceFinished, setRaceFinished] = useState(false);
  const [userWon, setUserWon] = useState(false);
  const [lastAction, setLastAction] = useState(null);
  
  const wordRef = useRef(null);
  const hangmanRef = useRef(null);
  const letterRefs = useRef([]);

  const currentWord = availableWords[currentWordIndex] || { word: '', hint: '' };
  const maxWrongGuesses = difficulty.maxWrongGuesses;
  const finishLine = 85; // Finish line at 85%
  const moveDistance = availableWords.length > 0 ? Math.min(100 / availableWords.length, 15) : 15; // Better movement - up to 15% per word
  
  const wordArray = currentWord.word ? currentWord.word.split('') : [];
  const isWordComplete = wordArray.every(letter => 
    guessedLetters.includes(letter) || letter === ' '
  );

  // Initialize component state on mount
  useEffect(() => {
    console.log('Hangman component mounting/resetting - resetting all state');
    // Reset all game state when component mounts
    setUserPosition(0);
    setBiblicalPosition(0);
    setUserMoving(false);
    setBiblicalMoving(false);
    setRaceFinished(false);
    setUserWon(false);
    setLastAction(null);
    setCurrentWordIndex(0);
    setGuessedLetters([]);
    setWrongGuesses(0);
    setGameCompleted(false);
    setShowHint(false);
    setScore(0);
    setIsPaused(false);
    setLoadingContent(true);
  }, []); // Empty dependency array - only run on mount

  // Load custom content when level or ageRange changes
  useEffect(() => {
    loadWords();
  }, [level, ageRange]);

  const loadWords = async () => {
    setLoadingContent(true);
    try {
      const words = await contentLoader.getHangmanWords(level, ageRange);
      
      // Try to match custom words with original hints from eventData
      const wordsWithHints = words.map(customWord => {
        // Find matching word in eventData to get the original hint
        const originalWordData = eventData.hangmanWords.find(wordData => 
          wordData.word.toUpperCase() === customWord.toUpperCase()
        );
        
        if (originalWordData) {
          return { word: customWord, hint: originalWordData.hint };
        } else {
          // If no match found, create a generic hint
          return { word: customWord, hint: `Biblical word from ${eventData.title}` };
        }
      });
      
      setAvailableWords(wordsWithHints);
      setCurrentWordIndex(0);
      setGuessedLetters([]);
      setWrongGuesses(0);
      setGameCompleted(false);
      setScore(0);
      setUserPosition(0);
      setBiblicalPosition(0);
      setRaceFinished(false);
      setUserWon(false);
      setLastAction(null);
    } catch (error) {
      console.error('Error loading words:', error);
      // Fallback to eventData if content loading fails
      setAvailableWords(eventData.hangmanWords.map(word => ({ word: word.word, hint: word.hint })));
    }
    setLoadingContent(false);
  };

  // Initialize dialogue system
  const dialogue = useCharacterDialogue(level, userPosition, biblicalPosition, lastAction);

  // Check race completion
  useEffect(() => {
    console.log('Hangman race check - userPosition:', userPosition, 'biblicalPosition:', biblicalPosition, 'finishLine:', finishLine, 'raceFinished:', raceFinished);
    
    if (userPosition >= finishLine && !raceFinished) {
      console.log('User won - calling onComplete');
      setRaceFinished(true);
      setUserWon(true);
      setGameCompleted(true);
      setLastAction({ type: 'win' });
      setTimeout(() => onComplete(score), 2000);
    } else if (biblicalPosition >= finishLine && !raceFinished) {
      console.log('Biblical character won - calling onLose');
      setRaceFinished(true);
      setUserWon(false);
      setLastAction({ type: 'lose' });
      setTimeout(() => onLose(), 2000);
    }
  }, [userPosition, biblicalPosition, raceFinished, score, onComplete, onLose, finishLine]);

  useEffect(() => {
    // Animate word appearance - temporarily disabled
    // if (wordRef.current) {
    //   anime({
    //     targets: wordRef.current.children,
    //     opacity: [0, 1],
    //     translateY: [-20, 0],
    //     delay: anime.stagger(100),
    //     duration: 800,
    //     easing: 'easeOutElastic(1, .8)'
    //   });
    // }
  }, [currentWordIndex]);

  useEffect(() => {
    // Show hint after delay based on difficulty
    const timer = setTimeout(() => {
      setShowHint(true);
    }, difficulty.hintDelay);

    return () => clearTimeout(timer);
  }, [currentWordIndex, difficulty.hintDelay]);

  useEffect(() => {
    if (isWordComplete && !gameCompleted && !raceFinished) {
      setScore(prev => prev + (maxWrongGuesses - wrongGuesses) * 10);
      
      // Move user character forward when word is completed
      const wordCompletionBonus = moveDistance * 3; // Good bonus for completing a word
      setUserMoving(true);
      setUserPosition(prev => Math.min(prev + wordCompletionBonus, finishLine));
      setLastAction({ type: 'correct' });
      setTimeout(() => setUserMoving(false), 500);
      
      // Move to next word or continue racing
      setTimeout(() => {
        if (currentWordIndex < availableWords.length - 1) {
          nextWord();
        }
        // Don't call onComplete here - let the racing logic handle completion
      }, 1500);
    }
  }, [isWordComplete, currentWordIndex, gameCompleted, raceFinished, wrongGuesses, maxWrongGuesses, moveDistance, finishLine]);

  const nextWord = () => {
    if (currentWordIndex < availableWords.length - 1) {
      setCurrentWordIndex(prev => prev + 1);
      setGuessedLetters([]);
      setWrongGuesses(0);
      setShowHint(false);
    }
  };

  const handleGuess = (letter) => {
    if (guessedLetters.includes(letter) || gameCompleted || raceFinished || isPaused) return;
    
    setGuessedLetters(prev => [...prev, letter]);
    
    if (!wordArray.includes(letter)) {
      setWrongGuesses(prev => prev + 1);
      
      // Move biblical character forward on wrong guess (smaller step)
      setBiblicalMoving(true);
      setBiblicalPosition(prev => Math.min(prev + (moveDistance * 0.5), finishLine));
      setLastAction({ type: 'wrong' });
      setTimeout(() => setBiblicalMoving(false), 500);
    }
    // No movement for correct letters - only when whole word is completed
  };

  const renderWord = () => {
    return wordArray.map((letter, index) => (
      <span
        key={index}
        ref={el => letterRefs.current[index] = el}
        className="hangman-letter"
      >
        {guessedLetters.includes(letter) || letter === ' ' ? letter : '_'}
      </span>
    ));
  };

  const renderAlphabet = () => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    return alphabet.map(letter => (
      <button
        key={letter}
        onClick={() => handleGuess(letter)}
        disabled={guessedLetters.includes(letter)}
        className={`alphabet-btn ${guessedLetters.includes(letter) ? 'used' : ''}`}
      >
        {letter}
      </button>
    ));
  };

  const renderHangman = () => {
    const parts = ['head', 'body', 'left-arm', 'right-arm', 'left-leg', 'right-leg'];
    return (
      <div className="hangman-drawing" ref={hangmanRef}>
        <div className="gallows"></div>
        {parts.slice(0, wrongGuesses).map((part, index) => (
          <div key={part} className={`hangman-part ${part}`}></div>
        ))}
      </div>
    );
  };

  if (loadingContent) {
    return (
      <div className="hangman-racing-game">
        <div className="loading-content">
          <h2>📖 Loading Content...</h2>
          <p>Preparing words for your adventure!</p>
        </div>
      </div>
    );
  }

  if (availableWords.length === 0) {
    return (
      <div className="hangman-racing-game">
        <div className="error-content">
          <h2>⚠️ No Content Available</h2>
          <p>Unable to load words for this level and age range.</p>
          <button onClick={loadWords} className="retry-btn">🔄 Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="hangman-racing-game">
      <div className="game-header">
        <h2>{eventData.title}</h2>
        <div className="game-stats">
          <span>Level: {level}</span>
          <span>Word: {currentWordIndex + 1}/{availableWords.length}</span>
          <span>Score: {score}</span>
          <span>Progress: {Math.round(userPosition)}%</span>
        </div>
        <div className="game-controls">
          <button 
            className="pause-btn"
            onClick={() => setIsPaused(!isPaused)}
            disabled={gameCompleted || raceFinished}
          >
            {isPaused ? '▶️ Resume' : '⏸️ Pause'}
          </button>
          <button 
            className="cancel-btn"
            onClick={onCancel}
          >
            ❌ Cancel
          </button>
        </div>
      </div>

      {/* Racing Track */}
      <RacingTrack 
        userPosition={userPosition}
        biblicalPosition={biblicalPosition}
        level={level}
        userMoving={userMoving}
        biblicalMoving={biblicalMoving}
        dialogue={dialogue}
      />

      {/* Word Display */}
      <div className="word-container">
        <div className="word-display" ref={wordRef}>
          {renderWord()}
        </div>
        
        {showHint && (
          <div className="hint-container">
            <p className="hint">💡 Hint: {currentWord.hint}</p>
          </div>
        )}
      </div>

      {/* Alphabet */}
      <div className={`alphabet-container ${isPaused ? 'disabled' : ''}`}>
        {renderAlphabet()}
      </div>

      {/* Pause Menu */}
      {isPaused && (
        <div className="pause-menu-overlay">
          <div className="pause-menu">
            <h3>⏸️ Game Paused</h3>
            <p>What would you like to do?</p>
            <div className="pause-options">
              <button 
                className="resume-btn"
                onClick={() => setIsPaused(false)}
              >
                ▶️ Resume Hangman
              </button>
              <button 
                className="switch-mode-btn"
                onClick={() => onSwitchMode('trivia')}
              >
                🧠 Switch to Trivia
              </button>
              <button 
                className="cancel-btn"
                onClick={onCancel}
              >
                🏠 Back to Main Menu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Race Results */}
      {raceFinished && (
        <div className={`race-result ${userWon ? 'victory' : 'defeat'}`}>
          {userWon ? (
            <div>
              <h3>🏆 VICTORY!</h3>
              <p>You beat {level === 1 ? 'Adam' : level === 2 ? 'Moses' : level === 3 ? 'David' : 'Jesus'}!</p>
              <p>Final Score: {score}</p>
            </div>
          ) : (
            <div>
              <h3>💪 TRY AGAIN!</h3>
              <p>{level === 1 ? 'Adam' : level === 2 ? 'Moses' : level === 3 ? 'David' : 'Jesus'} reached the finish first!</p>
              <p>Don't give up - practice makes perfect!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Hangman;
