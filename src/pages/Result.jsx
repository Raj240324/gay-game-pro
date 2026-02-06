
import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Share2, AlertOctagon, RotateCcw } from 'lucide-react';
import Confetti, { fireExplosion } from '../components/Confetti';
import { FireworksBackground } from '@/components/ui/fireworks-show';
import resultVideo from '../assets/result_video.mp4';
import rajaImage from '../assets/raja parambarai.jpg';

const Result = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const outcome = searchParams.get('outcome');
  const videoRef = useRef(null);
  
  const [loading, setLoading] = useState(outcome === 'no');
  const [showContent, setShowContent] = useState(outcome !== 'no');

  useEffect(() => {
    // Both YES and NO lead to the same fate here, but let's keep the logic clean
    if (outcome === 'no') {
        setLoading(false);
        setShowContent(true);
        fireExplosion();
    } else {
      fireExplosion();
    }
  }, [outcome]);

  // Attempt to autoplay video unmuted when it becomes visible
  useEffect(() => {
    if (outcome !== 'yes' && videoRef.current) {
      videoRef.current.volume = 1.0;
      videoRef.current.play().catch(e => console.log("Autoplay blocked:", e));
    }
  }, [showContent, outcome]);

  const handleShare = async () => {
    const shareData = {
      title: 'Fun Gay Site',
      text: 'Check out this hilarious site!',
      url: window.location.origin, // Share the home page
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.origin);
        alert('Link copied to clipboard! Share it with your friend.');
      } catch (err) {
        console.error('Failed to copy keys', err);
      }
    }
  };

  return (
    <FireworksBackground className="min-h-screen bg-slate-900 overflow-hidden flex items-center justify-center">
      <div className="flex items-center justify-center w-full h-full p-2 md:p-4 relative z-10">
        <Confetti trigger={showContent} />
        
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute top-0 left-1/4 w-full h-full bg-gradient-to-b from-pink-500/10 to-transparent" />
        </div>

        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring" }}
          className="glass-card max-w-2xl w-full p-6 md:p-10 text-center relative z-20 border-t-4 border-t-pink-500 flex flex-col justify-center max-h-[90vh]"
        >
          <div className="flex justify-center mb-4 md:mb-6 shrink-0">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="bg-green-500 rounded-full p-2 md:p-4 shadow-lg shadow-green-500/50"
            >
              <CheckCircle className="w-10 h-10 md:w-16 md:h-16 text-white" />
            </motion.div>
          </div>

          <h1 className="text-xl md:text-3xl font-bold mb-2 md:mb-4 shrink-0">
              {outcome === 'yes' ? (
                  <span>OTTHUKITTAN DA! <br/>ORU VALIYA UNMAIYA OTTHUKITTAN! 🥳</span>
              ) : (
                  <span>ENAKKU APPOVEY ORU DOUBT MACHI... <span className="text-pink-400">NEE GAY NU! </span>🏳️‍🌈</span>
              )}
          </h1>
          
          {/* Image Integration - Only shown for YES outcome */}
          {outcome === 'yes' && (
              <div className="mb-4 md:mb-6 flex justify-center w-full shrink-0">
                  <img 
                      src={rajaImage} 
                      alt="Raja Parambarai"
                      className="rounded-xl shadow-2xl border-4 border-white/10 w-auto h-32 md:h-64 object-cover" 
                  />
              </div>
          )}

          <p className="text-sm md:text-xl text-gray-300 mb-4 md:mb-6 max-w-lg mx-auto shrink-0">
              {outcome === 'yes' 
                  ? "Romba perumaya irukku da... Maraikama Unmaiya Sonathukku! (Proud of you!)"
                  : "Paravala...Machi Ippovachum Nee Confirm Pannita! Seekiram oru nalla paiyana paathu vaikkuren."
              }
          </p>

          {/* Video Integration - Only shown for NO outcome (Trolling) */}
          {outcome !== 'yes' && (
              <div className="mb-4 md:mb-6 flex justify-center w-full shrink-0">
                  <video 
                      ref={videoRef}
                      src={resultVideo} 
                      className="rounded-xl shadow-2xl border-4 border-white/10 w-auto h-32 md:h-64 object-cover" 
                      controls 
                      autoPlay 
                      loop
                      playsInline
                      muted={false}
                  />
              </div>
          )}

          <div className="flex flex-row gap-2 md:gap-4 justify-center shrink-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleShare}
              className="btn-primary gap-2 text-sm md:text-base px-3 py-2 md:px-6 md:py-3"
            >
              <Share2 className="w-4 h-4 md:w-5 md:h-5" /> Share
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              className="px-4 py-2 md:px-6 md:py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all border-b-4 border-slate-900 active:border-b-0 active:translate-y-1 text-sm md:text-base"
            >
              <RotateCcw className="w-4 h-4 md:w-5 md:h-5" /> Back to Start
            </motion.button>
          </div>

        </motion.div>
      </div>
    </FireworksBackground>
  );
};

export default Result;
