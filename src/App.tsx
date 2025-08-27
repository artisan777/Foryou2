import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import CluesPage from './pages/CluesPage';
import HiddenNotesPage from './pages/HiddenNotesPage';
import MagicMirrorPage from './pages/MagicMirrorPage';
import ProposalPage from './pages/ProposalPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/clues" element={<CluesPage />} />
            <Route path="/notes" element={<HiddenNotesPage />} />
            <Route path="/mirror" element={<MagicMirrorPage />} />
            <Route path="/proposal" element={<ProposalPage />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;