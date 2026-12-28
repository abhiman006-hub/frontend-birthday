
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PAGES } from '../App.jsx';

export default function PageTransition({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const currentIndex = PAGES.findIndex(([path]) => path === location.pathname);
  const nextPage = PAGES[currentIndex + 1];

  return (
    <motion.main
      className="page"
      initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6 }}
    >
      {children}

      {nextPage && (
        <motion.button
          className="next-arrow"
          onClick={() => navigate(nextPage[0])}
          whileHover={{ scale: 1.08, y: -3 }}
          whileTap={{ scale: 0.94 }}
          aria-label={`Continue to ${nextPage[0]}`}
          title="Continue to next page"
        >
          <span>Continue</span>
          <ArrowRight size={21} />
        </motion.button>
      )}
    </motion.main>
  );
}
