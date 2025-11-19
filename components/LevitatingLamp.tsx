import React from 'react';
import { LampState } from '../types';

interface LevitatingLampProps {
  state: LampState;
}

const LevitatingLamp: React.FC<LevitatingLampProps> = ({ state }) => {
  const { isOn, color, brightness } = state;

  // Convert hex to RGB for CSS variable manipulation if needed, 
  // or just use inline styles for the glow effect.
  const glowIntensity = isOn ? brightness / 100 : 0;
  
  // Dynamic styles based on state
  const orbStyle: React.CSSProperties = {
    backgroundColor: isOn ? color : '#1a1a1a',
    boxShadow: isOn 
      ? `inset -10px -10px 30px rgba(0,0,0,0.5), 
         inset 10px 10px 30px rgba(255,255,255,0.5),
         0 0 ${30 * glowIntensity + 10}px ${color}, 
         0 0 ${80 * glowIntensity + 20}px ${color}, 
         0 0 ${150 * glowIntensity + 50}px ${color}`
      : 'inset -5px -5px 15px rgba(0,0,0,0.8), inset 5px 5px 15px rgba(255,255,255,0.05)',
    transition: 'background-color 1s ease, box-shadow 1s ease',
  };

  const floorReflectionStyle: React.CSSProperties = {
    backgroundColor: color,
    opacity: isOn ? glowIntensity * 0.4 : 0,
    filter: 'blur(40px)',
    transform: 'scale(1.5, 0.2)',
    transition: 'all 1s ease',
  };

  return (
    <div className="relative h-[500px] w-[300px] flex flex-col items-center justify-end select-none">
      
      {/* The Floating Orb */}
      <div className="animate-float absolute top-20 z-20 group cursor-pointer">
        <div 
          className={`w-48 h-48 rounded-full relative ${isOn ? 'animate-flicker' : ''}`}
          style={orbStyle}
        >
            {/* Surface Details (Gloss) */}
            <div className="absolute top-4 left-8 w-12 h-6 bg-white opacity-20 rounded-full rotate-[-15deg] blur-sm pointer-events-none"></div>
            
            {/* Internal Core (Only visible when on) */}
            {isOn && (
                <div className="absolute inset-0 m-auto w-24 h-24 rounded-full bg-white blur-xl opacity-80 pointer-events-none"></div>
            )}
        </div>
      </div>

      {/* Magnetic Field / Energy Stream (Visualizing the levitation) */}
      <div className={`absolute bottom-24 w-1 h-32 bg-gradient-to-t from-transparent via-blue-500/20 to-transparent transition-opacity duration-1000 ${isOn ? 'opacity-100' : 'opacity-20'}`}></div>

      {/* The Base */}
      <div className="relative z-10 w-40 h-16 bg-neutral-800 rounded-[100%] shadow-2xl border-t border-neutral-700 flex items-center justify-center">
         {/* Metallic texture overlay */}
         <div className="absolute inset-0 rounded-[100%] bg-gradient-to-b from-neutral-700 to-neutral-900 opacity-90"></div>
         
         {/* Indicator Light on Base */}
         <div className={`relative w-2 h-2 rounded-full transition-all duration-500 ${isOn ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-900'}`}></div>
      </div>

      {/* Floor Reflection / Shadow */}
      <div className="absolute bottom-5 w-40 h-40 rounded-full pointer-events-none" style={floorReflectionStyle}></div>
      
      {/* Ambient Glow Hit on Base */}
      <div 
        className="absolute bottom-16 w-32 h-10 rounded-full pointer-events-none transition-all duration-1000"
        style={{
            background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
            opacity: isOn ? 0.2 : 0
        }}
      ></div>

    </div>
  );
};

export default LevitatingLamp;