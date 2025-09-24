import { useState, useEffect, useRef } from 'react';
import { RacingTrack } from './Characters';
import { useCharacterDialogue } from '../hooks/useCharacterDialogue';
import { contentLoader } from '../utils/contentLoader';
// import * as anime from 'animejs';

const Trivia = ({ level, eventData, onComplete, onLose, onCancel, onSwitchMode, difficulty, ageRange = 'ages-4-6' }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(difficulty.timeLimit / 1000);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [availableQuestions, setAvailableQuestions] = useState([]);
  const [loadingContent, setLoadingContent] = useState(true);
  
  // Racing mechanics
  const [userPosition, setUserPosition] = useState(0);
  const [biblicalPosition, setBiblicalPosition] = useState(0);
  const [userMoving, setUserMoving] = useState(false);
  const [biblicalMoving, setBiblicalMoving] = useState(false);
  const [raceFinished, setRaceFinished] = useState(false);
  const [userWon, setUserWon] = useState(false);
  const [lastAction, setLastAction] = useState(null);
  
  const questionRef = useRef(null);
  const optionsRef = useRef([]);
  const timerRef = useRef(null);
  const progressRef = useRef(null);

  const currentQuestion = availableQuestions[currentQuestionIndex] || { question: '', options: [], correct: 0 };
  const isCorrect = selectedAnswer === currentQuestion.correct;
  const finishLine = 85; // Finish line at 85%
  const moveDistance = availableQuestions.length > 0 ? Math.min(finishLine / availableQuestions.length, 8) : 8; // Ensure all questions reach finish line
  
  // Debug movement calculation
  useEffect(() => {
    if (availableQuestions.length > 0) {
      console.log(`Trivia movement calculation - ${availableQuestions.length} questions, moveDistance: ${moveDistance.toFixed(2)}%, finishLine: ${finishLine}%`);
      console.log(`After all ${availableQuestions.length} correct answers: ${(availableQuestions.length * moveDistance).toFixed(2)}%`);
    }
  }, [availableQuestions.length, moveDistance, finishLine]);

  // Initialize component state on mount
  useEffect(() => {
    console.log('Trivia component mounting/resetting - resetting all state');
    // Reset all game state when component mounts
    setUserPosition(0);
    setBiblicalPosition(0);
    setUserMoving(false);
    setBiblicalMoving(false);
    setRaceFinished(false);
    setUserWon(false);
    setLastAction(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setTimeLeft(difficulty.timeLimit / 1000);
    setGameCompleted(false);
    setIsPaused(false);
    setLoadingContent(true);
  }, []); // Empty dependency array - only run on mount

  // Load custom content when level or ageRange changes
  useEffect(() => {
    loadQuestions();
  }, [level, ageRange]);

  const loadQuestions = async () => {
    setLoadingContent(true);
    try {
      const questions = await contentLoader.getTriviaQuestions(level, ageRange);
      setAvailableQuestions(questions);
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setShowResult(false);
      setScore(0);
      setTimeLeft(difficulty.timeLimit / 1000);
      setGameCompleted(false);
      setUserPosition(0);
      setBiblicalPosition(0);
      setRaceFinished(false);
      setUserWon(false);
      setLastAction(null);
    } catch (error) {
      console.error('Error loading questions:', error);
      // Fallback to eventData if content loading fails
      setAvailableQuestions(eventData.triviaQuestions);
    }
    setLoadingContent(false);
  };

  // Initialize dialogue system
  const dialogue = useCharacterDialogue(level, userPosition, biblicalPosition, lastAction);

  // Check race completion
  useEffect(() => {
    console.log('Trivia race check - userPosition:', userPosition, 'biblicalPosition:', biblicalPosition, 'finishLine:', finishLine, 'raceFinished:', raceFinished);
    
    if (userPosition >= finishLine && !raceFinished) {
      console.log('User won trivia race - calling onComplete');
      setRaceFinished(true);
      setUserWon(true);
      setGameCompleted(true);
      setLastAction({ type: 'win' });
      setTimeout(() => onComplete(score), 2000);
    } else if (biblicalPosition >= finishLine && !raceFinished) {
      console.log('Biblical character won trivia race - calling onLose');
      setRaceFinished(true);
      setUserWon(false);
      setLastAction({ type: 'lose' });
      setTimeout(() => onLose(), 2000);
    }
  }, [userPosition, biblicalPosition, raceFinished, score, onComplete, onLose, finishLine]);

  useEffect(() => {
    // Reset timer for each question
    setTimeLeft(difficulty.timeLimit / 1000);
    
    // Animate question appearance - temporarily disabled
    // if (questionRef.current) {
    //   anime({
    //     targets: questionRef.current,
    //     opacity: [0, 1],
    //     translateY: [-30, 0],
    //     duration: 800,
    //     easing: 'easeOutQuad'
    //   });
    // }

    // Animate options appearance - temporarily disabled
    // if (optionsRef.current.length > 0) {
    //   anime({
    //     targets: optionsRef.current,
    //     opacity: [0, 1],
    //     translateX: [-50, 0],
    //     delay: anime.stagger(150, {start: 300}),
    //     duration: 600,
    //     easing: 'easeOutQuad'
    //   });
    // }
  }, [currentQuestionIndex, difficulty.timeLimit]);

  useEffect(() => {
    // Timer countdown
    if (timeLeft > 0 && !showResult && !gameCompleted && !isPaused) {
      const timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      
      // Update progress bar - temporarily disabled
      // if (progressRef.current) {
      //   const percentage = (timeLeft / (difficulty.timeLimit / 1000)) * 100;
      //   anime({
      //     targets: progressRef.current,
      //     width: `${percentage}%`,
      //     duration: 1000,
      //     easing: 'linear'
      //   });
      // }
      
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResult) {
      // Time's up - treat as wrong answer but still show explanation
      handleAnswer(null);
    }
  }, [timeLeft, showResult, gameCompleted, difficulty.timeLimit]);

  const handleAnswer = (answerIndex) => {
    if (showResult || gameCompleted || raceFinished || isPaused) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    const correct = answerIndex === currentQuestion.correct;
    if (correct) {
      // Move user forward on correct answer
      setUserMoving(true);
      setUserPosition(prev => {
        const newPosition = Math.min(prev + moveDistance, finishLine);
        console.log(`Trivia correct answer - moving user from ${prev.toFixed(2)}% to ${newPosition.toFixed(2)}% (moveDistance: ${moveDistance.toFixed(2)}%)`);
        return newPosition;
      });
      setScore(prev => prev + Math.max(10, timeLeft * 2));
      setLastAction({ type: 'correct' });
      setTimeout(() => setUserMoving(false), 500);
    } else {
      // Move biblical character forward on wrong answer
      setBiblicalMoving(true);
      setBiblicalPosition(prev => {
        const newPosition = Math.min(prev + moveDistance, finishLine);
        console.log(`Trivia wrong answer - moving biblical character from ${prev.toFixed(2)}% to ${newPosition.toFixed(2)}% (moveDistance: ${moveDistance.toFixed(2)}%)`);
        return newPosition;
      });
      setLastAction({ type: 'wrong' });
      setTimeout(() => setBiblicalMoving(false), 500);
    }
    
    // Animate answer feedback - temporarily disabled
    // if (optionsRef.current[answerIndex]) {
    //   anime({
    //     targets: optionsRef.current[answerIndex],
    //     backgroundColor: correct ? '#4CAF50' : '#f44336',
    //     scale: [1, 1.05, 1],
    //     duration: 800,
    //     easing: 'easeOutQuad'
    //   });
    // }
    
    // Highlight correct answer if wrong was selected - temporarily disabled
    // if (!correct && optionsRef.current[currentQuestion.correct]) {
    //   anime({
    //     targets: optionsRef.current[currentQuestion.correct],
    //     backgroundColor: '#4CAF50',
    //     duration: 800,
    //     delay: 400,
    //     easing: 'easeOutQuad'
    //   });
    // }

    setTimeout(() => {
      console.log('Trivia question progression check - currentQuestionIndex:', currentQuestionIndex, 'availableQuestions.length:', availableQuestions.length);
      if (currentQuestionIndex < availableQuestions.length - 1) {
        console.log('Moving to next question');
        nextQuestion();
      } else {
        console.log('No more questions - checking race completion');
        // If all questions are answered, check if race should complete
        if (!raceFinished) {
          console.log('All questions answered - forcing race completion check');
          // Give a small delay for final movement animations, then complete
          setTimeout(() => {
            if (userPosition >= biblicalPosition) {
              console.log('User wins by completing all questions');
              setRaceFinished(true);
              setUserWon(true);
              setGameCompleted(true);
              setLastAction({ type: 'win' });
              setTimeout(() => onComplete(score), 1000);
            } else {
              console.log('Biblical character wins by completing all questions');
              setRaceFinished(true);
              setUserWon(false);
              setLastAction({ type: 'lose' });
              setTimeout(() => onLose(), 1000);
            }
          }, 2000);
        }
      }
      // Don't call onComplete here - let the racing logic handle completion
    }, 3000);
  };

  const nextQuestion = () => {
    setCurrentQuestionIndex(prev => prev + 1);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const getTimerColor = () => {
    if (timeLeft > (difficulty.timeLimit / 1000) * 0.5) return '#4CAF50';
    if (timeLeft > (difficulty.timeLimit / 1000) * 0.25) return '#FF9800';
    return '#f44336';
  };

  if (loadingContent) {
    return (
      <div className="trivia-racing-game">
        <div className="loading-content">
          <h2>📖 Loading Content...</h2>
          <p>Preparing questions for your adventure!</p>
        </div>
      </div>
    );
  }

  if (availableQuestions.length === 0) {
    return (
      <div className="trivia-racing-game">
        <div className="error-content">
          <h2>⚠️ No Content Available</h2>
          <p>Unable to load questions for this level and age range.</p>
          <button onClick={loadQuestions} className="retry-btn">🔄 Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="trivia-racing-game">
      <div className="game-header">
        <h2>{eventData.title}</h2>
        <div className="game-stats">
          <span>Level: {level}</span>
          <span>Question: {currentQuestionIndex + 1}/{availableQuestions.length}</span>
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

      <div className="timer-container">
        <div className="timer-display" style={{ color: getTimerColor() }}>
          ⏱️ {timeLeft}s
        </div>
        <div className="timer-progress">
          <div 
            className="timer-bar" 
            ref={progressRef}
            style={{ 
              backgroundColor: getTimerColor(),
              width: `${(timeLeft / (difficulty.timeLimit / 1000)) * 100}%`
            }}
          ></div>
        </div>
      </div>

      <div className="question-container">
        <div className="question" ref={questionRef}>
          <h3>{currentQuestion.question}</h3>
        </div>

        <div className={`options-container ${isPaused ? 'disabled' : ''}`}>
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              ref={el => optionsRef.current[index] = el}
              onClick={() => handleAnswer(index)}
              disabled={showResult || raceFinished || isPaused}
              className={`option-btn ${
                showResult && index === currentQuestion.correct ? 'correct' :
                showResult && index === selectedAnswer && !isCorrect ? 'incorrect' : ''
              }`}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>

        {showResult && (
          <div className="result-container">
            <div className={`result-message ${isCorrect ? 'correct' : 'incorrect'}`}>
              {isCorrect ? '✅ Correct!' : '❌ Incorrect'}
            </div>
            {difficulty.showHints && (
              <div className="explanation">
                <p><strong>Explanation:</strong> {currentQuestion.explanation}</p>
              </div>
            )}
            {isCorrect && (
              <div className="score-bonus">
                +{Math.max(10, timeLeft * 2)} points
              </div>
            )}
          </div>
        )}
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
                ▶️ Resume Trivia
              </button>
              <button 
                className="switch-mode-btn"
                onClick={() => onSwitchMode('hangman')}
              >
                🎯 Switch to Hangman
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

export default Trivia;
