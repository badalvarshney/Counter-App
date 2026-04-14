import { History as HistoryIcon } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';

const History = ({ history }) => {
  

  return (
    <div className="history-list">
      <div className="history-title">
        <HistoryIcon size={14} /> History
      </div>
      <div className="history-items">
          {history.length === 0 ? <div className="history-tag">No History</div> : null}
        <AnimatePresence mode="popLayout">
          {history.map((val, idx) => (
            <Motion.span
              layout
              key={`${val}-${idx}`}
              initial={{ opacity: 0, scale: 0.5, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.5, x: 20 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="history-tag"
            >
              {val}
            </Motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default History;
