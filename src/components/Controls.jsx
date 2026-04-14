import { Plus, Minus, RotateCcw, Volume2, VolumeX, Sun, Moon } from 'lucide-react';

const Controls = ({ 
  dispatch, 
  step, 
  isMuted, 
  theme, 
  canIncrement, 
  canDecrement 
}) => {
  const steps = [1, 5, 10, 100];

  return (
    <>
      <button 
        className="sound-toggle btn-outline" 
        onClick={() => dispatch({ type: 'TOGGLE_SOUND' })}
        title={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      <button 
        className="theme-toggle btn-outline" 
        onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
        title="Toggle Theme"
      >
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </button>

      <div className="step-selector">
        {steps.map((s) => (
          <button
            key={s}
            className={`step-btn ${step === s ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_STEP', payload: s })}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="main-controls">
        <button 
          className="btn-primary" 
          onClick={() => dispatch({ type: 'DECREMENT' })}
          disabled={!canDecrement}
        >
          <Minus size={32} />
        </button>
        
        <button 
          className="btn-primary" 
          onClick={() => dispatch({ type: 'INCREMENT' })}
          disabled={!canIncrement}
        >
          <Plus size={32} />
        </button>
      </div>

      <div className="controls-grid">
        <button 
          className="btn-outline" 
          onClick={() => dispatch({ type: 'RESET' })}
        >
          <RotateCcw size={18} /> Reset
        </button>
        
        <button 
          className="btn-outline" 
          onClick={() => dispatch({ type: 'UNDO' })}
          disabled={false} // Logic handled in reducer
        >
          Undo
        </button>
      </div>
    </>
  );
};

export default Controls;
