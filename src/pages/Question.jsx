import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import funnyComedy from '../assets/funny-comedy.gif';
import narasimma from '../assets/narasimma.gif';
import vadivelHug from '../assets/vadievel-hug.gif';
import nagaram from '../assets/nagaram.gif';
import vijayakanth from '../assets/vijayakanth.gif';
import vadiveluTamil from '../assets/vadivelu-tamil.gif';
import vadivelurun from '../assets/vadivelu-run.gif';
import vadivelulast from '../assets/vadivelu-last.gif';
import vadivelulie from '../assets/vadivelu-lie.gif';

const Question = () => {
  const navigate = useNavigate();
  const [noBtnPos, setNoBtnPos] = useState({ x: 0, y: 0 });
  const [hoverCount, setHoverCount] = useState(0);
  const [isMoved, setIsMoved] = useState(false);

  const trollingTexts = [
    "NO 🤨",
    "Are you sure?",
    "Don't lie",
    "Just admit it",
    "Why are you running?",
    "Computers never lie",
  ];

  const trollingGifs = [
    null, // Initial state, no GIF
    funnyComedy,
    vijayakanth,
    vadivelHug,
    vadivelurun,
    vadivelulie,
    vadivelulast,
  ];

  const handleNoInteraction = (e) => {
    if (hoverCount >= 6) {
      navigate('/result?outcome=no');
      return;
    }
    
    e.preventDefault(); // Prevent click if not ready
    
    // Calculate random position within viewport (minus button size approx)
    const newX = Math.random() * (window.innerWidth - 200); // Increased buffer
    const newY = Math.random() * (window.innerHeight - 150);

    setNoBtnPos({ x: newX, y: newY });
    setIsMoved(true);
    setHoverCount(prev => prev + 1);
  };

  const currentNoText = hoverCount >= 6 ? "OK FINE... CLICK ME 🙄" : trollingTexts[hoverCount % trollingTexts.length];
  const currentGif = hoverCount < trollingGifs.length ? trollingGifs[hoverCount] : trollingGifs[hoverCount % trollingGifs.length];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-slate-900">
        
      <div className="absolute inset-0 z-0">
         <div className="absolute top-[20%] left-[20%] w-64 h-64 bg-indigo-600/20 rounded-full blur-[80px]" />
         <div className="absolute bottom-[20%] right-[20%] w-64 h-64 bg-pink-600/20 rounded-full blur-[80px]" />
      </div>

      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="z-10 text-center mb-12"
      >
        <span className="inline-block px-4 py-1 rounded-full bg-white/10 text-pink-300 text-sm font-semibold tracking-wider mb-4 border border-white/10">
          QUESTION 1 OF 1
        </span>
        <h2 className="text-5xl md:text-8xl font-extrabold text-white tracking-tight drop-shadow-2xl">
          MACHI NEE <span className="text-gradient">GAY? </span> 
 THANA <br />
        </h2>
        <p className="text-slate-400 mt-2 text-lg">Unmaiya sollidu...</p>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-center z-20 w-full max-w-4xl h-48 relative">
        {/* YES BUTTON */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/result?outcome=yes')}
          className="w-40 md:w-56 py-4 md:py-6 bg-green-500 hover:bg-green-600 text-white text-xl md:text-3xl font-bold rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-colors duration-200 border-b-4 border-green-700 active:border-b-0 active:translate-y-1"
        >
          YES
        </motion.button>

        {/* NO BUTTON */}
        <motion.button
          onMouseEnter={handleNoInteraction}
          onClick={handleNoInteraction} // Handle clicks for mobile/fast users
          animate={isMoved ? { 
            x: noBtnPos.x, 
            y: noBtnPos.y,
            position: 'fixed',
            left: 0,
            top: 0
          } : {}}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={`min-w-[160px] md:min-w-[224px] py-2 md:py-4 px-4 text-xl md:text-xl font-bold rounded-2xl shadow-xl flex flex-col items-center justify-center gap-2 transition-colors duration-200 border-b-4 text-center
            ${hoverCount >= 6 
              ? 'bg-green-500 hover:bg-green-600 border-green-700 text-white cursor-pointer active:border-b-0 active:translate-y-1' 
              : 'bg-red-500 text-white border-red-700 cursor-not-allowed'
            }
            ${isMoved ? 'z-50' : ''}`} // Ensure it's on top when moving
        >
          {currentGif && (
            <img 
              src={currentGif} 
              alt="Reaction" 
              className="w-20 h-20 object-cover rounded-lg mb-1 pointer-events-none" 
            />
          )}
          <span>{currentNoText}</span>
        </motion.button>
      </div>
    </div>
  );
};

export default Question;
