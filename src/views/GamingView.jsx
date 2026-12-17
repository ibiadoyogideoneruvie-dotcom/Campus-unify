import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { TRIVIA_QUESTIONS, WORD_CHALLENGE_ITEMS, MATH_CHALLENGES } from '../data/mockData';
import confetti from 'canvas-confetti';
import {
  Gamepad2,
  Trophy,
  HelpCircle,
  SpellCheck,
  Calculator,
  Timer,
  CheckCircle,
  XCircle,
  RotateCcw,
} from 'lucide-react';

export const GamingView = () => {
  const { user } = useAuth();
  const { awardGameScore, addToast } = useApp();

  const [activeGame, setActiveGame] = useState('trivia'); // 'trivia' | 'word' | 'math'
  const [gameState, setGameState] = useState('menu'); // 'menu' | 'playing' | 'completed'

  // Game 1: Trivia State
  const [triviaIndex, setTriviaIndex] = useState(0);
  const [triviaScore, setTriviaScore] = useState(0);
  const [selectedTriviaOption, setSelectedTriviaOption] = useState(null);
  const [showTriviaExplanation, setShowTriviaExplanation] = useState(false);

  // Game 2: Word Challenge State
  const [wordIndex, setWordIndex] = useState(0);
  const [wordScore, setWordScore] = useState(0);
  const [userWordGuess, setUserWordGuess] = useState('');
  const [wordFeedback, setWordFeedback] = useState(null);

  // Game 3: Math Challenge State
  const [mathIndex, setMathIndex] = useState(0);
  const [mathScore, setMathScore] = useState(0);
  const [userMathGuess, setUserMathGuess] = useState('');
  const [mathTimer, setMathTimer] = useState(30);
  const mathScoreRef = useRef(0);

  useEffect(() => {
    mathScoreRef.current = mathScore;
  }, [mathScore]);

  const finishGame = useCallback((gameTitle, finalScore) => {
    setGameState('completed');
    awardGameScore(gameTitle, finalScore);
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  }, [awardGameScore]);

  // Math countdown timer
  useEffect(() => {
    if (activeGame !== 'math' || gameState !== 'playing') return;
    const timer = setInterval(() => {
      setMathTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setTimeout(() => {
            finishGame('Mathematics Challenge', mathScoreRef.current);
          }, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeGame, gameState, finishGame]);

  const startGame = (gameKey) => {
    setActiveGame(gameKey);
    setGameState('playing');

    if (gameKey === 'trivia') {
      setTriviaIndex(0);
      setTriviaScore(0);
      setSelectedTriviaOption(null);
      setShowTriviaExplanation(false);
    } else if (gameKey === 'word') {
      setWordIndex(0);
      setWordScore(0);
      setUserWordGuess('');
      setWordFeedback(null);
    } else if (gameKey === 'math') {
      setMathIndex(0);
      setMathScore(0);
      setUserMathGuess('');
      setMathTimer(30);
    }
  };

  // Trivia Option Handler
  const handleAnswerTrivia = (optionIdx) => {
    if (selectedTriviaOption !== null) return;
    setSelectedTriviaOption(optionIdx);
    setShowTriviaExplanation(true);

    const currentQ = TRIVIA_QUESTIONS[triviaIndex];
    let newScore = triviaScore;
    if (optionIdx === currentQ.correctIndex) {
      newScore += currentQ.points;
      setTriviaScore(newScore);
    }

    setTimeout(() => {
      if (triviaIndex + 1 < TRIVIA_QUESTIONS.length) {
        setTriviaIndex(triviaIndex + 1);
        setSelectedTriviaOption(null);
        setShowTriviaExplanation(false);
      } else {
        finishGame('General Knowledge Trivia', newScore);
      }
    }, 2000);
  };

  // Word Guess Handler
  const handleWordSubmit = (e) => {
    e.preventDefault();
    const currentItem = WORD_CHALLENGE_ITEMS[wordIndex];
    if (userWordGuess.trim().toUpperCase() === currentItem.word) {
      const newScore = wordScore + 25;
      setWordScore(newScore);
      setWordFeedback('correct');

      setTimeout(() => {
        if (wordIndex + 1 < WORD_CHALLENGE_ITEMS.length) {
          setWordIndex(wordIndex + 1);
          setUserWordGuess('');
          setWordFeedback(null);
        } else {
          finishGame('Word Challenge', newScore);
        }
      }, 1200);
    } else {
      setWordFeedback('wrong');
      setTimeout(() => setWordFeedback(null), 1000);
    }
  };

  // Math Guess Handler
  const handleMathSubmit = (e) => {
    e.preventDefault();
    const currentChallenge = MATH_CHALLENGES[mathIndex];
    if (Number(userMathGuess) === currentChallenge.answer) {
      const newScore = mathScore + 20;
      setMathScore(newScore);
      setUserMathGuess('');

      if (mathIndex + 1 < MATH_CHALLENGES.length) {
        setMathIndex(mathIndex + 1);
      } else {
        finishGame('Mathematics Challenge', newScore);
      }
    } else {
      addToast({ type: 'error', message: 'Incorrect, try again quickly!' });
      setUserMathGuess('');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '24px',
          background: 'var(--grad-hero)',
          color: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <Gamepad2 size={28} />
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>
              Campus Gaming Zone
            </h2>
          </div>
          <p style={{ fontSize: '0.9rem', opacity: 0.9, maxWidth: '600px' }}>
            Sharpen your intellect and represent your university! Play real interactive trivia, vocabulary puzzles, and math challenges to climb the Delta State Leaderboard.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              padding: '10px 18px',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Your Gaming Points
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>⚡ {user?.points || 0}</div>
          </div>
        </div>
      </div>

      {/* GAME SELECTION MENU */}
      {gameState === 'menu' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {/* Game 1: Trivia */}
          <div
            className="glass-panel"
            style={{
              padding: '24px',
              background: 'var(--bg-secondary)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '16px',
              border: '1px solid var(--border-color)',
            }}
          >
            <div>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(58, 134, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '14px',
                }}
              >
                <HelpCircle size={26} color="var(--primary)" />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>General Knowledge Trivia</h3>
                <span className="badge badge-blue">6 Questions</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.5 }}>
                Test your knowledge of Delta State history, River Ethiope, Nigerian geography, science, and campus milestones.
              </p>
            </div>

            <button
              onClick={() => startGame('trivia')}
              className="btn-primary"
              style={{ width: '100%', padding: '12px' }}
            >
              Play Trivia Now
            </button>
          </div>

          {/* Game 2: Word Challenge */}
          <div
            className="glass-panel"
            style={{
              padding: '24px',
              background: 'var(--bg-secondary)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '16px',
              border: '1px solid var(--border-color)',
            }}
          >
            <div>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(114, 9, 183, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '14px',
                }}
              >
                <SpellCheck size={26} color="var(--secondary)" />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Campus Word Challenge</h3>
                <span className="badge badge-purple">Vocabulary</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.5 }}>
                Unscramble university terms and campus anagrams against the clock. Test your vocabulary speed and precision.
              </p>
            </div>

            <button
              onClick={() => startGame('word')}
              className="btn-primary"
              style={{ width: '100%', padding: '12px', background: 'var(--grad-sunset)' }}
            >
              Play Word Challenge
            </button>
          </div>

          {/* Game 3: Math Challenge */}
          <div
            className="glass-panel"
            style={{
              padding: '24px',
              background: 'var(--bg-secondary)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '16px',
              border: '1px solid var(--border-color)',
            }}
          >
            <div>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(245, 158, 11, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '14px',
                }}
              >
                <Calculator size={26} color="var(--accent-gold)" />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Mathematics Challenge</h3>
                <span className="badge badge-amber">30s Speed Sprint</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.5 }}>
                Solve mental arithmetic and percentage calculations rapidly under countdown pressure. Perfect brain workout!
              </p>
            </div>

            <button
              onClick={() => startGame('math')}
              className="btn-primary"
              style={{ width: '100%', padding: '12px', background: 'var(--grad-cyan-blue)' }}
            >
              Play Math Sprint
            </button>
          </div>
        </div>
      )}

      {/* GAME 1: PLAYING TRIVIA */}
      {gameState === 'playing' && activeGame === 'trivia' && (
        <div
          className="glass-panel"
          style={{
            maxWidth: '680px',
            margin: '0 auto',
            width: '100%',
            padding: '32px',
            background: 'var(--bg-secondary)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>
              Question {triviaIndex + 1} of {TRIVIA_QUESTIONS.length}
            </span>
            <span className="badge badge-amber">Score: {triviaScore} pts</span>
          </div>

          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.4, marginBottom: '24px' }}>
            {TRIVIA_QUESTIONS[triviaIndex].question}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {TRIVIA_QUESTIONS[triviaIndex].options.map((opt, idx) => {
              const isSelected = selectedTriviaOption === idx;
              const isCorrect = idx === TRIVIA_QUESTIONS[triviaIndex].correctIndex;

              let btnBg = 'var(--bg-tertiary)';
              let btnBorder = 'var(--border-color)';
              if (selectedTriviaOption !== null) {
                if (isCorrect) {
                  btnBg = 'rgba(16, 185, 129, 0.2)';
                  btnBorder = '#10b981';
                } else if (isSelected) {
                  btnBg = 'rgba(239, 68, 68, 0.2)';
                  btnBorder = '#ef4444';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerTrivia(idx)}
                  style={{
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-md)',
                    background: btnBg,
                    border: `1px solid ${btnBorder}`,
                    color: 'var(--text-primary)',
                    textAlign: 'left',
                    fontWeight: 600,
                    fontSize: '0.92rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: selectedTriviaOption !== null ? 'default' : 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <span>
                    <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                  </span>
                  {selectedTriviaOption !== null && isCorrect && <CheckCircle size={18} color="#10b981" />}
                  {selectedTriviaOption !== null && isSelected && !isCorrect && <XCircle size={18} color="#ef4444" />}
                </button>
              );
            })}
          </div>

          {showTriviaExplanation && (
            <div
              style={{
                marginTop: '20px',
                padding: '14px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(58, 134, 255, 0.12)',
                border: '1px solid rgba(58, 134, 255, 0.3)',
                fontSize: '0.84rem',
                color: 'var(--text-secondary)',
              }}
            >
              💡 <strong>Fact:</strong> {TRIVIA_QUESTIONS[triviaIndex].explanation}
            </div>
          )}
        </div>
      )}

      {/* GAME 2: PLAYING WORD CHALLENGE */}
      {gameState === 'playing' && activeGame === 'word' && (
        <div
          className="glass-panel"
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            width: '100%',
            padding: '32px',
            background: 'var(--bg-secondary)',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--secondary)' }}>
              Word {wordIndex + 1} of {WORD_CHALLENGE_ITEMS.length}
            </span>
            <span className="badge badge-amber">Score: {wordScore} pts</span>
          </div>

          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
            Hint: {WORD_CHALLENGE_ITEMS[wordIndex].hint}
          </div>

          {/* Scrambled Word Display */}
          <div
            style={{
              fontSize: '2.6rem',
              fontWeight: 800,
              letterSpacing: '0.3em',
              color: 'var(--accent-cyan)',
              margin: '20px 0',
              fontFamily: 'monospace',
            }}
          >
            {WORD_CHALLENGE_ITEMS[wordIndex].scrambled}
          </div>

          <form onSubmit={handleWordSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '360px', margin: '0 auto' }}>
            <input
              type="text"
              value={userWordGuess}
              onChange={(e) => setUserWordGuess(e.target.value)}
              placeholder="Type your unscrambled word..."
              autoFocus
              style={{
                textAlign: 'center',
                textTransform: 'uppercase',
                fontWeight: 700,
                fontSize: '1.2rem',
                letterSpacing: '0.1em',
                borderColor: wordFeedback === 'correct' ? '#10b981' : wordFeedback === 'wrong' ? '#ef4444' : 'var(--border-color)',
              }}
            />

            <button type="submit" className="btn-primary" style={{ padding: '12px', fontSize: '1rem' }}>
              Submit Answer
            </button>
          </form>

          {wordFeedback === 'correct' && (
            <div style={{ color: '#10b981', fontWeight: 700, marginTop: '14px' }}>
              ✓ Correct! +25 points
            </div>
          )}
          {wordFeedback === 'wrong' && (
            <div style={{ color: '#ef4444', fontWeight: 700, marginTop: '14px' }}>
              ✗ Not quite, try again!
            </div>
          )}
        </div>
      )}

      {/* GAME 3: PLAYING MATH CHALLENGE */}
      {gameState === 'playing' && activeGame === 'math' && (
        <div
          className="glass-panel"
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            width: '100%',
            padding: '32px',
            background: 'var(--bg-secondary)',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
              Equation {mathIndex + 1} of {MATH_CHALLENGES.length}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontWeight: 800,
                  color: mathTimer <= 10 ? '#ef4444' : 'var(--primary)',
                }}
              >
                <Timer size={16} /> {mathTimer}s
              </span>
              <span className="badge badge-amber">Score: {mathScore}</span>
            </div>
          </div>

          <div
            style={{
              fontSize: '2.8rem',
              fontWeight: 800,
              color: '#ffffff',
              margin: '24px 0',
              fontFamily: 'monospace',
            }}
          >
            {MATH_CHALLENGES[mathIndex].equation} = ?
          </div>

          <form onSubmit={handleMathSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '320px', margin: '0 auto' }}>
            <input
              type="number"
              value={userMathGuess}
              onChange={(e) => setUserMathGuess(e.target.value)}
              placeholder="Enter numerical answer"
              autoFocus
              style={{ textAlign: 'center', fontWeight: 700, fontSize: '1.4rem' }}
            />

            <button type="submit" className="btn-primary" style={{ padding: '12px', fontSize: '1rem' }}>
              Submit
            </button>
          </form>
        </div>
      )}

      {/* COMPLETED STATE MODAL / CARD */}
      {gameState === 'completed' && (
        <div
          className="glass-panel"
          style={{
            maxWidth: '520px',
            margin: '20px auto',
            width: '100%',
            padding: '36px 24px',
            background: 'var(--bg-secondary)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(245, 158, 11, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
            }}
          >
            <Trophy size={36} color="var(--accent-gold)" />
          </div>

          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '6px' }}>
            Challenge Completed! 🎉
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Points have been synchronized to your Delta State student profile and added to the statewide leaderboard rankings!
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
              marginBottom: '24px',
            }}
          >
            <div style={{ background: 'var(--bg-tertiary)', padding: '12px 24px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Game Score</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>
                {activeGame === 'trivia' ? triviaScore : activeGame === 'word' ? wordScore : mathScore}
              </div>
            </div>
            <div style={{ background: 'var(--bg-tertiary)', padding: '12px 24px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Leaderboard Points</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                +{Math.round((activeGame === 'trivia' ? triviaScore : activeGame === 'word' ? wordScore : mathScore) / 5)}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button
              onClick={() => startGame(activeGame)}
              className="btn-secondary"
              style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <RotateCcw size={16} /> Play Again
            </button>
            <button
              onClick={() => setGameState('menu')}
              className="btn-primary"
              style={{ padding: '10px 24px' }}
            >
              Back to Gaming Hub
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
