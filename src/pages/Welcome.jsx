import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import nagaram from '../assets/nagaram.gif';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-slate-900">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-500/20 rounded-full blur-[100px] animate-pulse-fast" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-500/20 rounded-full blur-[100px] delay-1000 animate-pulse-fast" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="glass-card max-w-2xl w-full p-8 md:p-12 text-center relative z-10"
      >
        <div className="flex justify-center mb-6">
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="p-1 bg-white/10 rounded-full overflow-hidden shadow-2xl border-4 border-pink-500/30"
          >
            <img 
              src={nagaram} 
              alt="Vanakkam Da Mapla" 
              className="w-32 h-32 md:w-48 md:h-48 object-cover rounded-full"
            />
          </motion.div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-sans tracking-tight">
          Vanakkam Da Mapla! 👋
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg mx-auto leading-relaxed">
          Oru mukkiyamana kelvi... Unmaiya mattum sollavum!<br/>
          <span className="text-pink-400 font-semibold">Yaarukkum theriyathu (maybe).</span>
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/question')}
          className="btn-primary mx-auto text-xl px-8 py-4"
        >
          Dhairiyama Ulla Va <ArrowRight className="w-5 h-5 ml-2" />
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Welcome;
