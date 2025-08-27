import React from 'react';
import { motion } from 'framer-motion';

interface MagicButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'magical';
}

const MagicButton: React.FC<MagicButtonProps> = ({ 
  children, 
  onClick, 
  className = '', 
  variant = 'primary' 
}) => {
  const baseClasses = "px-8 py-4 rounded-full font-semibold text-lg cursor-pointer relative overflow-hidden transition-all duration-300";
  
  const variantClasses = {
    primary: "bg-gradient-to-r from-pink-400 to-purple-500 text-white shadow-lg hover:shadow-xl",
    secondary: "bg-gradient-to-r from-blue-400 to-indigo-500 text-white shadow-lg hover:shadow-xl",
    magical: "bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-500 text-white shadow-lg hover:shadow-xl"
  };

  const playSound = () => {
    // Simple click sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  };

  const handleClick = () => {
    playSound();
    onClick();
  };

  return (
    <motion.button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="absolute inset-0 bg-white opacity-0"
        whileHover={{ opacity: 0.1 }}
        transition={{ duration: 0.3 }}
      />
      {children}
    </motion.button>
  );
};

export default MagicButton;