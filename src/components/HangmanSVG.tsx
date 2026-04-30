import { motion, AnimatePresence } from 'framer-motion';
import { Difficulty } from '../types';

interface Props {
  wrongCount: number;
  maxWrong: number;
  won: boolean;
  lost: boolean;
  difficulty: Difficulty;
}

const spring: any = { type: 'spring', stiffness: 200, damping: 15 };

export default function HangmanSVG({ wrongCount, maxWrong, won, lost, difficulty }: Props) {
  // We have 18 detailed parts as requested:
  // 1: Face, 2: Mouth, 3: Eyes, 4: Nose, 5: Hair, 6: Neck, 7: Tummy, 
  // 8: U-Arm-L, 9: L-Arm-L, 10: U-Arm-R, 11: L-Arm-R,
  // 12: Pants, 13: U-Leg-L, 14: L-Leg-L, 15: Foot-L, 16: U-Leg-R, 17: L-Leg-R, 18: Foot-R
  // 19: Eyebrow-L, 20: Eyebrow-R
  
  // Complexity scaling: on harder difficulties, we show more parts at once (fewer steps)
  const totalDetailedParts = 20;
  const partsToShow = Math.min(Math.ceil((wrongCount / maxWrong) * totalDetailedParts), totalDetailedParts);

  return (
    <div className="relative w-full h-full max-w-[340px] sm:max-w-[420px] mx-auto perspective-[1200px] flex items-center justify-center">
      <motion.svg
        viewBox="0 0 220 320"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full max-h-full drop-shadow-[0_25px_50px_rgba(0,0,0,0.6)]"
      >
        <defs>
          <radialGradient id="skinGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff1e6" />
            <stop offset="70%" stopColor="#f8c9b0" />
            <stop offset="100%" stopColor="#e29578" />
          </radialGradient>
          
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6d4c41" />
            <stop offset="50%" stopColor="#4e342e" />
            <stop offset="100%" stopColor="#3e2723" />
          </linearGradient>

          <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>

          <linearGradient id="pantsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="woodGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#57534e" />
            <stop offset="100%" stopColor="#292524" />
          </linearGradient>

          <filter id="fluff">
            <feTurbulence type="fractalNoise" baseFrequency="0.1" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
          </filter>
        </defs>

        {/* Gallows (Adjusted position) */}
        <g stroke="url(#woodGrad)" strokeWidth="8" strokeLinecap="round" fill="none" className="opacity-80">
          <path d="M10 300 L110 300" /> {/* Base */}
          <path d="M30 300 L30 20 L150 20 L150 50" /> {/* Pole & Arm */}
          <path d="M30 60 L70 20" strokeWidth="5" /> {/* Support */}
          <line x1="150" y1="20" x2="150" y2="55" stroke="#fbbf24" strokeWidth="3" strokeDasharray="4 3" />
        </g>

        <AnimatePresence>
          <motion.g
            animate={lost ? { rotate: [-2, 2, -2], x: [-1, 1, -1] } : {}}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "150px", originY: "50px" }}
          >
            {/* 6. Neck (Rendered behind) */}
            {partsToShow >= 6 && (
              <motion.rect 
                key="neck" 
                x="140" y="115" width="20" height="15" rx="2"
                fill="url(#skinGrad)" 
                initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} 
                style={{ originY: "115px" }} 
              />
            )}

            {/* 5. Fluffy Hair (Rendered behind face) */}
            {partsToShow >= 5 && (
              <motion.path 
                key="hair" 
                d="M110 90 C100 20 200 20 190 90 C205 115 180 130 150 120 C120 130 95 115 110 90 Z" 
                fill="url(#hairGrad)" 
                filter="url(#fluff)"
                initial={{ opacity: 0, scale: 0.8 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={spring} 
              />
            )}

            {/* 1. Face (Rendered ON TOP of hair) */}
            {partsToShow >= 1 && (
              <motion.ellipse 
                key="face" 
                cx="150" cy="90" rx="30" ry="38"
                fill="url(#skinGrad)" 
                initial={{ opacity: 0, scale: 0.5 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={spring} 
              />
            )}

            {/* Features (On top of face) */}
            {partsToShow >= 19 && (
              <motion.path key="eb-l" d="M132 78 Q138 73 144 78" fill="none" stroke="#3e2723" strokeWidth="2" strokeLinecap="round" />
            )}
            {partsToShow >= 20 && (
              <motion.path key="eb-r" d="M156 78 Q162 73 168 78" fill="none" stroke="#3e2723" strokeWidth="2" strokeLinecap="round" />
            )}

            {partsToShow >= 4 && (
              <motion.path key="nose" d="M147 100 Q150 106 153 100" fill="none" stroke="#af6d52" strokeWidth="2" strokeLinecap="round" />
            )}

            {partsToShow >= 3 && (
              <g key="eyes">
                <motion.circle cx="138" cy="88" r="4" fill="#0f172a" />
                <circle cx="137" cy="86" r="1.5" fill="#fff" opacity="0.6" />
                <motion.circle cx="162" cy="88" r="4" fill="#0f172a" />
                <circle cx="161" cy="86" r="1.5" fill="#fff" opacity="0.6" />
              </g>
            )}

            {partsToShow >= 2 && (
              <motion.path 
                key="mouth" 
                d={won ? "M135 112 Q150 125 165 112" : lost ? "M140 115 Q150 108 160 115" : "M143 113 L157 113"} 
                fill="none" 
                stroke={won ? "#10b981" : lost ? "#ef4444" : "#af6d52"} 
                strokeWidth="3" strokeLinecap="round" 
              />
            )}

            {/* 7. Tummy */}
            {partsToShow >= 7 && (
              <motion.path 
                key="tummy" 
                d="M125 130 L175 130 L185 190 L115 190 Z" 
                fill="url(#shirtGrad)" 
                initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} 
                style={{ originY: "130px" }} transition={spring} 
              />
            )}

            {/* 12. Pants */}
            {partsToShow >= 12 && (
              <motion.path 
                key="pants" 
                d="M115 190 L185 190 L190 225 L110 225 Z" 
                fill="url(#pantsGrad)" 
                initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} 
                style={{ originY: "190px" }} transition={spring} 
              />
            )}

            {/* Arms */}
            {partsToShow >= 8 && <motion.path key="u-arm-l" d="M125 140 L100 175" stroke="url(#shirtGrad)" strokeWidth="18" strokeLinecap="round" />}
            {partsToShow >= 9 && <motion.path key="l-arm-l" d="M100 175 L85 210" stroke="url(#skinGrad)" strokeWidth="16" strokeLinecap="round" />}
            {partsToShow >= 10 && <motion.path key="u-arm-r" d="M175 140 L200 175" stroke="url(#shirtGrad)" strokeWidth="18" strokeLinecap="round" />}
            {partsToShow >= 11 && <motion.path key="l-arm-r" d="M200 175 L215 210" stroke="url(#skinGrad)" strokeWidth="16" strokeLinecap="round" />}

            {/* Legs */}
            {partsToShow >= 13 && <motion.path key="u-leg-l" d="M135 225 L125 260" stroke="url(#pantsGrad)" strokeWidth="20" strokeLinecap="round" />}
            {partsToShow >= 14 && <motion.path key="l-leg-l" d="M125 260 L120 285" stroke="url(#skinGrad)" strokeWidth="18" strokeLinecap="round" />}
            {partsToShow >= 15 && <motion.rect key="foot-l" x="105" y="282" width="26" height="12" rx="6" fill="#1e293b" />}

            {partsToShow >= 16 && <motion.path key="u-leg-r" d="M165 225 L175 260" stroke="url(#pantsGrad)" strokeWidth="20" strokeLinecap="round" />}
            {partsToShow >= 17 && <motion.path key="l-leg-r" d="M175 260 L180 285" stroke="url(#skinGrad)" strokeWidth="18" strokeLinecap="round" />}
            {partsToShow >= 18 && <motion.rect key="foot-r" x="168" y="282" width="26" height="12" rx="6" fill="#1e293b" />}
          </motion.g>
        </AnimatePresence>
      </motion.svg>
      
      {/* Ground shadow */}
      <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-4/5 h-8 bg-black/40 rounded-[100%] blur-3xl -z-10" />
    </div>
  );
}
