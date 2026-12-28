
import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';

import Navbar from './components/Navbar.jsx';
import FloatingHearts from './components/FloatingHearts.jsx';
import RosePetals from './components/RosePetals.jsx';
import BackgroundRomance from './components/BackgroundRomance.jsx';
import PageTransition from './components/PageTransition.jsx';

import Welcome from './pages/Welcome.jsx';
import Birthday from './pages/Birthday.jsx';
import Shayari from './pages/Shayari.jsx';
import LoveLetter from './pages/LoveLetter.jsx';
import Memories from './pages/Memories.jsx';
import CoupleQuiz from './pages/CoupleQuiz.jsx';
import FinalQuestions from './pages/FinalQuestions.jsx';

export const PAGES = [
  ['/', Welcome],
  ['/birthday', Birthday],
  ['/shayari', Shayari],
  ['/letter', LoveLetter],
  ['/memories', Memories],
  ['/quiz', CoupleQuiz],
  ['/questions', FinalQuestions],
];

export default function App() {
  const location = useLocation();

  // Scroll to the top whenever the route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Background parallax effect
  const parallax = (e) => {
    document.documentElement.style.setProperty(
      '--px',
      `${(e.clientX / window.innerWidth - 0.5) * -24}px`
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`app theme-${location.pathname.slice(1) || 'welcome'}`}
        onPointerMove={parallax}
      >
        {/* Background animations */}
        <BackgroundRomance />
        <FloatingHearts />
        <RosePetals />

        {/* Navigation */}
        <Navbar paths={PAGES.map((page) => page[0])} />

        {/* Page transitions and routing */}
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {PAGES.map(([path, Page]) => (
              <Route
                key={path}
                path={path}
                element={
                  <PageTransition>
                    <Page />
                  </PageTransition>
                }
              />
            ))}

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
