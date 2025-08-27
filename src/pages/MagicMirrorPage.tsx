import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Heart } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import MagicButton from '../components/MagicButton';
import FloatingParticles from '../components/FloatingParticles';

const MagicMirrorPage: React.FC = () => {
  const navigate = useNavigate();
  const [isHovering, setIsHovering] = useState(false);
  const [showReflection, setShowReflection] = useState(false);
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number}>>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSparkles(prev => [
        ...prev.slice(-20),
        {
          id: Date.now(),
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight
        }
      ]);
    }, 200);

    return () => clearInterval(interval);
  }, []);

  const handleMirrorInteraction = () => {
    setShowReflection(true);
    
    // Play mystical sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 1.5);
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 1.5);
  };

  return (
    <PageTransition>
      <FloatingParticles />
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 flex flex-col items-center justify-center px-4 relative overflow-hidden">
        
        {/* Dynamic sparkles */}
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="absolute text-white pointer-events-none"
            style={{ left: sparkle.x, top: sparkle.y }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
            transition={{ duration: 2 }}
          >
            ✨
          </motion.div>
        ))}

        <div className="text-center z-10 max-w-4xl mx-auto">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="handwritten text-5xl md:text-7xl text-white mb-4">
              Magic Mirror
            </h1>
            <p className="text-lg md:text-xl text-purple-100">
              Look closely... what do you see?
            </p>
          </motion.div>

          {/* Magic Mirror */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative mb-8"
          >
            <motion.div
              className="relative w-80 h-80 md:w-96 md:h-96 mx-auto cursor-pointer"
              onHoverStart={() => setIsHovering(true)}
              onHoverEnd={() => setIsHovering(false)}
              onClick={handleMirrorInteraction}
              whileHover={{ scale: 1.05 }}
            >
              {/* Mirror frame */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 p-4 shadow-2xl">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-200 to-indigo-300 overflow-hidden relative">
                  
                  {/* Mirror surface */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-white/30 to-blue-300/50"
                    animate={{
                      background: isHovering 
                        ? "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(147,197,253,0.3) 100%)"
                        : "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(147,197,253,0.5) 100%)"
                    }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Reflection appears on hover/click */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                      opacity: (isHovering || showReflection) ? 1 : 0,
                      scale: (isHovering || showReflection) ? 1 : 0.5
                    }}
                    transition={{ duration: 1 }}
                  >
                    <div className="text-center">
                      {/* Silhouette/Heart representation */}
                      <motion.div
                        animate={{ 
                          scale: [1, 1.1, 1],
                          opacity: [0.7, 1, 0.7]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="mb-4"
                      >
                        <Heart size={80} className="text-red-400 mx-auto mb-4 heartbeat" />
                        <div className="w-24 h-32 bg-gradient-to-b from-purple-400 to-transparent rounded-full mx-auto opacity-70"></div>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Floating particles around mirror */}
                  {(isHovering || showReflection) && (
                    <>
                      {[...Array(12)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute text-yellow-300"
                          style={{
                            left: `${50 + 40 * Math.cos((i * 2 * Math.PI) / 12)}%`,
                            top: `${50 + 40 * Math.sin((i * 2 * Math.PI) / 12)}%`,
                          }}
                          animate={{
                            scale: [0, 1, 0],
                            rotate: [0, 360],
                            opacity: [0, 1, 0]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.1
                          }}
                        >
                          ✨
                        </motion.div>
                      ))}
                    </>
                  )}
                </div>
              </div>

              {/* Mirror shine effect */}
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{
                  background: [
                    "conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.3) 10deg, transparent 20deg, transparent 360deg)",
                    "conic-gradient(from 360deg, transparent 0deg, rgba(255,255,255,0.3) 10deg, transparent 20deg, transparent 360deg)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>

            {/* Interaction hint */}
            {!showReflection && (
              <motion.p
                className="text-sm text-purple-200 mt-4"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Hover or click the mirror to reveal the reflection
              </motion.p>
            )}
          </motion.div>

          {/* Mystical message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mb-8"
          >
            <p className="handwritten text-2xl md:text-4xl text-white mb-4">
              "I've been on this journey just thinking about you..."
            </p>
            <p className="text-lg md:text-xl text-purple-100">
              Every reflection shows me how much you mean to me 💕
            </p>
          </motion.div>

          {/* Reveal message when mirror is activated */}
          {showReflection && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-6 rounded-2xl shadow-xl mb-8"
            >
              <Eye className="mx-auto mb-4 text-yellow-300" size={48} />
              <p className="handwritten text-xl md:text-2xl mb-2">
                In this mirror, I see us together... ✨
              </p>
              <p className="text-lg">
                And it's the most beautiful reflection I've ever seen
              </p>
            </motion.div>
          )}

          {/* Continue button */}
          {showReflection && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <MagicButton 
                onClick={() => navigate('/proposal')} 
                variant="magical"
              >
                Open Your Heart 💖
              </MagicButton>
            </motion.div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default MagicMirrorPage;