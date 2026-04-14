import { useReducer, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import Display from './Display';
import Controls from './Controls';
import History from './History';
import { playPopSound } from '../utils/audio';

const INITIAL_STATE = {
  count: 0,
  step: 1,
  history: [],
  error: '',
  theme: localStorage.getItem('theme') || 'dark',
  isMuted: localStorage.getItem('isMuted') === 'true',
};

const MAX_LIMIT = 1000;
const MIN_LIMIT = 0;

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT': {
      const newIncCount = state.count + state.step;
      if (newIncCount > MAX_LIMIT) {
        return { ...state, error: `Limit reached! Max is ${MAX_LIMIT}` };
      }
      return {
        ...state,
        count: newIncCount,
        history: [state.count, ...state.history].slice(0, 5),
        error: '',
      };
    }

    case 'DECREMENT': {
      const newDecCount = state.count - state.step;
      if (newDecCount < MIN_LIMIT) {
        return { ...state, error: "Count cannot go below 0!" };
      }
      return {
        ...state,
        count: newDecCount,
        history: [state.count, ...state.history].slice(0, 5),
        error: '',
      };
    }

    case 'RESET':
      return {
        ...state,
        count: 0,
        history: [state.count, ...state.history].slice(0, 5),
        error: '',
      };

    case 'SET_STEP':
      return { ...state, step: action.payload };

    case 'TOGGLE_THEME': {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      return { ...state, theme: newTheme };
    }

    case 'TOGGLE_SOUND': {
      const newMute = !state.isMuted;
      localStorage.setItem('isMuted', newMute);
      return { ...state, isMuted: newMute };
    }

    case 'LOAD_SAVED':
      return { ...state, count: action.payload };

    case 'UNDO':
      if (state.history.length === 0) return state;
      return {
        ...state,
        count: state.history[0],
        history: state.history.slice(1),
        error: '',
      };

    default:
      return state;
  }
}


const Counter = () => {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  // Persistence: Load on mount
  useEffect(() => {
    const saved = localStorage.getItem('counter_value');
    if (saved !== null) {
      dispatch({ type: 'LOAD_SAVED', payload: parseInt(saved, 10) });
    }
  }, []);

  // Persistence: Save on change
  useEffect(() => {
    localStorage.setItem('counter_value', state.count.toString());
    if (state.count === MAX_LIMIT) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#9333ea', '#4f46e5', '#3b82f6']
      });
    }
  }, [state.count]);

  // Theme support
  useEffect(() => {
    document.body.className = state.theme;
  }, [state.theme]);

  // Audio feedback
  const playSoundEffect = useCallback((isError = false) => {
    if (!state.isMuted) {
      playPopSound(isError ? 150 : 600, isError ? 'error' : 'click');
    }
  }, [state.isMuted]);

  // Effect to trigger sound on count/error change
  useEffect(() => {
    if (state.count !== 0 || state.error) {
      playSoundEffect(!!state.error);
    }
  }, [state.count, state.error, playSoundEffect]);

  // Keyboard support
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'ArrowUp') dispatch({ type: 'INCREMENT' });
    if (e.key === 'ArrowDown') dispatch({ type: 'DECREMENT' });
    if (e.key === 'r' || e.key === 'R') dispatch({ type: 'RESET' });
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="counter-card">
      <Controls 
        dispatch={dispatch}
        step={state.step}
        isMuted={state.isMuted}
        theme={state.theme}
        canIncrement={state.count + state.step <= MAX_LIMIT}
        canDecrement={state.count - state.step >= MIN_LIMIT}
      />
      
      <Display count={state.count} error={state.error} />
      
      <History history={state.history} />
    </div>
  );
};

export default Counter;
