import { useEffect } from 'react';
import confetti from 'canvas-confetti';

const Confetti = ({ trigger = true, duration = 3000 }) => {
  useEffect(() => {
    if (trigger) {
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#ec4899', '#8b5cf6', '#6366f1'] // Pink, Violet, Indigo
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#ec4899', '#8b5cf6', '#6366f1']
        });

        if (Date.now() < end) {
          animationId = requestAnimationFrame(frame);
        }
      };

      let animationId = requestAnimationFrame(frame);
      
      return () => {
          cancelAnimationFrame(animationId);
          confetti.reset();
      };
    }
  }, [trigger, duration]);

  return null; // Logic only component, or could return a canvas if manually controlled
};

export const fireExplosion = () => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ec4899', '#8b5cf6', '#6366f1']
  });
};

export default Confetti;
