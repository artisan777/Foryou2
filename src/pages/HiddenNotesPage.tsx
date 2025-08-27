import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star, Flower, Moon, Sun, Sparkles } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import MagicButton from '../components/MagicButton';
import FloatingParticles from '../components/FloatingParticles';

const HiddenNotesPage: React.FC = () => {
  const navigate = useNavigate();
  const [collectedNotes, setCollectedNotes] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);

  const notes = [
    { 
      id: 0, 
      icon: Heart, 
      message: "Your laugh is my favorite symphony 🎵", 
      color: "text-red-500",
      bgColor: "from-red-400 to-pink-500"
    },
    { 
      id: 1, 
      icon: Star, 
      message: "You make ordinary moments feel extraordinary ✨", 
      color: "text-yellow-500",
      bgColor: "from-yellow-400 to-orange-500"
    },
    { 
      id: 2, 
      icon: Flower, 
      message: "Every day with you feels like spring 🌸", 
      color: "text-pink-500",
      bgColor: "from-pink-400 to-rose-500"
    },
    { 
      id: 3, 
      icon: Moon, 
      message: "You're the dream I never want to wake up from 🌙", 
      color: "text-blue-400",
      bgColor: "from-blue-400 to-indigo-500"
    },
    { 
      id: 4, 
      icon: Sun, 
      message: "Your smile brightens even my darkest days ☀️", 
      color: "text-orange-500",
      bgColor: "from-orange-400 to-yellow-500"
    },
    { 
      id: 5, 
      icon: Sparkles, 
      message: "You're the magic I never knew I was missing ✨", 
      color: "text-purple-500",
      bgColor: "from-purple-400 to-indigo-500"
    }
  ];

  const handleNoteClick = (noteId: number) => {
    if (!collectedNotes.includes(noteId)) {
      setCollectedNotes([...collectedNotes, noteId]);
      
      // Play a different tone for each note
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 400 + (noteId * 100);
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
      
      // Show hint after collecting all notes
      if (collectedNotes.length + 1 === notes.length) {
        setTimeout(() => setShowHint(true), 1000);
      }
    }
  };

  return (
    <PageTransition>
      <FloatingParticles />
      <div className="min-h-screen bg-gradient-to-br from-purple-300 via-pink-300 to-indigo-400 px-4 py-8 relative overflow-hidden">
        
        {/* Background sparkles */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-white text-sm"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3
              }}
            >
              ✨
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="handwritten text-5xl md:text-7xl text-white mb-4">
              Hidden Notes
            </h1>
            <p className="text-lg md:text-xl text-purple-100">
              Click on each magical icon to reveal a special message
            </p>
          </motion.div>

          {/* Progress */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <p className="text-white text-lg">
              Messages collected: {collectedNotes.length} / {notes.length}
            </p>
            <div className="flex justify-center mt-4 space-x-2">
              {notes.map((_, index) => (
                <div
                  key={index}
                  className={`w-4 h-4 rounded-full ${
                    collectedNotes.includes(index) ? 'bg-yellow-400' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Interactive Icons Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-12">
            {notes.map((note, index) => {
              const IconComponent = note.icon;
              const isCollected = collectedNotes.includes(note.id);
              
              return (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <motion.div
                    className={`
                      relative cursor-pointer rounded-full p-8 bg-white/20 backdrop-blur-sm
                      border-2 border-white/30 hover:border-white/60 transition-all duration-300
                      ${isCollected ? 'ring-4 ring-yellow-400' : ''}
                    `}
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleNoteClick(note.id)}
                    animate={isCollected ? { y: [-5, 0, -5] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <IconComponent 
                      size={48} 
                      className={`${note.color} mx-auto ${isCollected ? 'drop-shadow-lg' : ''}`}
                    />
                    
                    {isCollected && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
                      >
                        ✓
                      </motion.div>
                    )}
                  </motion.div>

                  {/* Message popup */}
                  {isCollected && (
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className={`
                        absolute top-full mt-4 left-1/2 transform -translate-x-1/2
                        bg-gradient-to-r ${note.bgColor} text-white p-4 rounded-lg shadow-lg
                        min-w-max max-w-xs z-10
                      `}
                    >
                      <div className="handwritten text-lg text-center">
                        {note.message}
                      </div>
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-white/20"></div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Hidden hint revelation */}
          {showHint && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-8 rounded-2xl shadow-2xl mb-8"
            >
              <h3 className="handwritten text-3xl md:text-4xl mb-4">
                🎉 All messages collected! 🎉
              </h3>
              <p className="text-lg md:text-xl mb-4">
                You've found all the hidden pieces of my heart...
              </p>
              <p className="playful text-2xl">
                But there's still one more secret waiting to be revealed... ✨
              </p>
            </motion.div>
          )}

          {/* Reveal button */}
          {collectedNotes.length === notes.length && showHint && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <MagicButton 
                onClick={() => navigate('/mirror')} 
                variant="magical"
              >
                Reveal the Secret 🪞
              </MagicButton>
            </motion.div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default HiddenNotesPage;