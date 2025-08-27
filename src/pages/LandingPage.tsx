import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import MagicButton from '../components/MagicButton';
import FloatingParticles from '../components/FloatingParticles';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  const openEnvelope = () => {
    setEnvelopeOpened(true);
    // Play chime sound
    setTimeout(() => {
      navigate('/clues');
    }, 2000);
  };

  return (
    <PageTransition>
      <FloatingParticles />
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-300 relative overflow-hidden px-4">
        
        {/* Background decorations */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-pink-300"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 20 + 10}px`
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.8, 1.2, 0.8],
                rotate: [0, 360]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.5
              }}
            >
              ✨
            </motion.div>
          ))}
        </div>

        {/* Main content */}
        <div className="text-center z-10">
          <motion.h1 
            className="handwritten text-6xl md:text-8xl text-purple-800 mb-8"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            A Little Surprise...
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-purple-600 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            Just for you 💝
          </motion.p>

          {/* Animated Envelope */}
          <motion.div
            className="relative mb-12 cursor-pointer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            onClick={openEnvelope}
          >
            <motion.div
              className="float"
              animate={envelopeOpened ? { 
                rotateX: 180, 
                scale: 1.2,
                opacity: 0 
              } : {}}
              transition={{ duration: 1.5 }}
            >
              <div className="relative">
                <Mail size={120} className="text-yellow-600 drop-shadow-lg" />
                <Heart 
                  size={40} 
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-red-500 heartbeat" 
                />
              </div>
            </motion.div>

            {/* Click hint */}
            {!envelopeOpened && (
              <motion.p
                className="text-sm text-purple-500 mt-4"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Click to open the envelope ✨
              </motion.p>
            )}
          </motion.div>

          {/* Envelope opening animation */}
          {envelopeOpened && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="mb-8"
            >
              <div className="text-4xl mb-4">📜</div>
              <p className="handwritten text-2xl text-purple-700">
                Your magical journey begins...
              </p>
            </motion.div>
          )}

          {/* Button appears after delay */}
          {!envelopeOpened && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 2 }}
            >
              <MagicButton onClick={openEnvelope} variant="magical">
                Open the Letter
              </MagicButton>
            </motion.div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default LandingPage;