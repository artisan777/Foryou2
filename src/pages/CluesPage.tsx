import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scroll, Star, CheckCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import MagicButton from '../components/MagicButton';
import FloatingParticles from '../components/FloatingParticles';

const CluesPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [revealedMessage, setRevealedMessage] = useState('');

  const riddles = [
    {
      question: "What grows stronger with time, needs no sunlight, but brightens every day?",
      answers: ["A tree", "Our love", "A flower", "The moon"],
      correct: "Our love",
      message: "Every moment with you makes my heart shine brighter ✨"
    },
    {
      question: "What has no wings but can make you fly, has no voice but makes you sing?",
      answers: ["Music", "Happiness", "Dreams", "Your smile"],
      correct: "Your smile",
      message: "Your smile lifts me to the clouds every single time 🌙"
    }
  ];

  const handleAnswerClick = (answer: string) => {
    setSelectedAnswer(answer);
    setTimeout(() => {
      if (answer === riddles[currentQuestion].correct) {
        setRevealedMessage(riddles[currentQuestion].message);
        setShowResult(true);
        
        setTimeout(() => {
          if (currentQuestion < riddles.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedAnswer(null);
            setShowResult(false);
            setRevealedMessage('');
          } else {
            setTimeout(() => navigate('/notes'), 1500);
          }
        }, 3000);
      } else {
        // Wrong answer, try again
        setTimeout(() => {
          setSelectedAnswer(null);
        }, 1500);
      }
    }, 1000);
  };

  return (
    <PageTransition>
      <FloatingParticles />
      <div className="min-h-screen bg-gradient-to-br from-amber-200 via-orange-200 to-pink-300 flex flex-col items-center justify-center px-4 relative overflow-hidden">
        
        {/* Floating decorations */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                opacity: [0.3, 0.7, 0.3],
                rotate: [0, 5, -5, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.4
              }}
            >
              {['📝', '💭', '🌟', '💫'][i % 4]}
            </motion.div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto text-center z-10">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <Scroll size={80} className="text-amber-700 mx-auto mb-4 float" />
            <h1 className="handwritten text-5xl md:text-7xl text-amber-800 mb-4">
              First Clue
            </h1>
            <p className="text-lg text-amber-600">
              Solve the riddle to unlock the next piece of the puzzle
            </p>
          </motion.div>

          {/* Riddle Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl mb-8"
          >
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-center mb-6">
                <Star className="text-yellow-500 mr-2" size={24} />
                <span className="text-lg font-semibold text-purple-700">
                  Riddle {currentQuestion + 1} of {riddles.length}
                </span>
                <Star className="text-yellow-500 ml-2" size={24} />
              </div>

              <h2 className="playful text-2xl md:text-3xl text-gray-800 mb-8">
                {riddles[currentQuestion].question}
              </h2>

              {/* Answer options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {riddles[currentQuestion].answers.map((answer, index) => (
                  <motion.button
                    key={index}
                    className={`p-4 rounded-xl text-lg font-medium transition-all duration-300 ${
                      selectedAnswer === answer
                        ? answer === riddles[currentQuestion].correct
                          ? 'bg-green-500 text-white'
                          : 'bg-red-400 text-white'
                        : 'bg-purple-100 hover:bg-purple-200 text-purple-800'
                    }`}
                    onClick={() => handleAnswerClick(answer)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={selectedAnswer !== null}
                  >
                    {answer}
                    {selectedAnswer === answer && answer === riddles[currentQuestion].correct && (
                      <CheckCircle className="inline-block ml-2" size={20} />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Revealed message */}
          {showResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-r from-pink-400 to-purple-500 text-white p-6 rounded-2xl shadow-lg mb-8"
            >
              <h3 className="handwritten text-2xl md:text-3xl mb-3">Perfect! ✨</h3>
              <p className="text-lg">{revealedMessage}</p>
            </motion.div>
          )}

          {/* Progress indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex justify-center space-x-2 mt-8"
          >
            {riddles.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index <= currentQuestion ? 'bg-purple-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </motion.div>
        </div>

        {/* Continue button (appears after all riddles) */}
        {currentQuestion >= riddles.length - 1 && showResult && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
            className="mt-8"
          >
            <MagicButton onClick={() => navigate('/notes')} variant="primary">
              Continue the Journey
            </MagicButton>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
};

export default CluesPage;