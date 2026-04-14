import { motion as Motion, AnimatePresence } from 'framer-motion';

const Display = ({ count, error }) => {
  return (
    <div className="display-container">
      <AnimatePresence mode="popLayout">
        <Motion.div
          key={count}
          initial={{ y: 20, opacity: 0, scale: 0.8 }}
          animate={{ 
            y: 0, 
            opacity: 1, 
            scale: 1,
            x: error ? [0, -10, 10, -10, 10, 0] : 0 
          }}
          exit={{ y: -20, opacity: 0, scale: 0.8 }}
          transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 10,
            x: { duration: 0.4, ease: "easeInOut" }
          }}
          className="count-value"
        >
          {count}
        </Motion.div>
      </AnimatePresence>
      
      <div className="error-msg">
        <AnimatePresence>
          {error && (
            <Motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {error}
            </Motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Display;
