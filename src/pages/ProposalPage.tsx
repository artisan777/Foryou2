import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Download, Sparkles } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import MagicButton from '../components/MagicButton';

const ProposalPage: React.FC = () => {
  const [showProposal, setShowProposal] = useState(false);
  const [heartsClicked, setHeartsClicked] = useState(false);
  const [confetti, setConfetti] = useState<Array<{id: number, x: number, y: number, color: string}>>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowProposal(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const createConfetti = () => {
    const colors = ['#ff6b6b', '#ffd93d', '#6bcf7f', '#4d96ff', '#ff9ff3', '#54a0ff'];
    const newConfetti = [];
    
    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: Date.now() + i,
        x: Math.random() * window.innerWidth,
        y: -10,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    
    setConfetti(newConfetti);
  };

  const handleYesClick = () => {
    setHeartsClicked(true);
    createConfetti();
    
    // Play celebration sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Play a chord progression
    [440, 554, 659, 880].forEach((freq, index) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = freq;
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime + index * 0.2);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + index * 0.2 + 1);
      
      oscillator.start(audioContext.currentTime + index * 0.2);
      oscillator.stop(audioContext.currentTime + index * 0.2 + 1);
    });
  };

  const downloadToken = () => {
    // Create a simple token/certificate
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;

    if (ctx) {
      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#ff9a9e');
      gradient.addColorStop(1, '#fad0c4');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Text
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 48px serif';
      ctx.textAlign = 'center';
      ctx.fillText('💕 Love Token 💕', canvas.width / 2, 150);
      
      ctx.font = '32px serif';
      ctx.fillText('Our Journey Begins', canvas.width / 2, 250);
      
      ctx.font = '24px serif';
      ctx.fillText('Thank you for saying YES!', canvas.width / 2, 350);
      ctx.fillText('This is just the beginning...', canvas.width / 2, 400);
      
      ctx.font = '20px serif';
      ctx.fillText(new Date().toLocaleDateString(), canvas.width / 2, 500);

      // Download
      const link = document.createElement('a');
      link.download = 'love-token.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-pink-400 via-red-400 to-purple-500 flex flex-col items-center justify-center px-4 relative overflow-hidden">
        
        {/* Animated background hearts */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-white/20 text-4xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-50, 50, -50],
                x: [-30, 30, -30],
                rotate: [0, 360],
                scale: [0.8, 1.2, 0.8],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: i * 0.3
              }}
            >
              💖
            </motion.div>
          ))}
        </div>

        {/* Confetti */}
        {confetti.map((piece) => (
          <motion.div
            key={piece.id}
            className="absolute w-3 h-3 rounded"
            style={{
              left: piece.x,
              backgroundColor: piece.color
            }}
            initial={{ y: -10, opacity: 1 }}
            animate={{ 
              y: window.innerHeight + 10,
              x: piece.x + (Math.random() - 0.5) * 200,
              rotate: 360,
              opacity: 0
            }}
            transition={{ 
              duration: 3,
              ease: "easeOut"
            }}
          />
        ))}

        <div className="text-center z-10 max-w-4xl mx-auto">
          {/* Initial animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-8"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart size={100} className="text-white mx-auto mb-6 drop-shadow-lg" />
            </motion.div>
          </motion.div>

          {/* Proposal text */}
          {showProposal && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mb-12"
            >
              <h1 className="handwritten text-4xl md:text-6xl lg:text-8xl text-white mb-8 leading-tight">
                I've loved this journey with you...
              </h1>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <p className="handwritten text-3xl md:text-5xl text-yellow-200 mb-8">
                  Will you be mine? 💕
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* Yes button */}
          {showProposal && !heartsClicked && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 2 }}
            >
              <MagicButton 
                onClick={handleYesClick} 
                variant="magical"
                className="text-2xl md:text-3xl px-12 py-6 pulse"
              >
                Yes! ❤️
              </MagicButton>
            </motion.div>
          )}

          {/* Success message */}
          {heartsClicked && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="text-center"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.3, 1],
                  rotate: [0, 360]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-8"
              >
                <Sparkles size={120} className="text-yellow-300 mx-auto drop-shadow-lg" />
              </motion.div>

              <h2 className="handwritten text-4xl md:text-6xl text-white mb-6">
                🎉 Amazing! 🎉
              </h2>
              
              <p className="text-xl md:text-2xl text-yellow-200 mb-8">
                This is just the beginning of our magical story together! ✨
              </p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-8"
              >
                <p className="playful text-lg md:text-xl text-white">
                  "Every love story is beautiful, but ours is my favorite" 💫
                </p>
              </motion.div>

              {/* Download token */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                <MagicButton 
                  onClick={downloadToken} 
                  variant="secondary"
                  className="mb-6"
                >
                  <Download className="mr-2" size={20} />
                  Download Love Token
                </MagicButton>
              </motion.div>

              {/* Final floating hearts */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                className="relative"
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-6xl"
                    style={{
                      left: `${20 + i * 15}%`,
                      top: '50%'
                    }}
                    animate={{
                      y: [-20, -100, -20],
                      opacity: [0, 1, 0],
                      scale: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.5
                    }}
                  >
                    💕
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </div>

        {/* Background music hint */}
        {heartsClicked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <p className="text-white/70 text-sm text-center">
              🎵 Play your favorite romantic song for the perfect moment 🎵
            </p>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
};

export default ProposalPage;