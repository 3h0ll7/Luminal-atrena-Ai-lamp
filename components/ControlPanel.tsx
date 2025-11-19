import React, { useState } from 'react';
import { LampState } from '../types';
import { Power, Wand2, Loader2, Sun, Palette } from 'lucide-react';

interface ControlPanelProps {
  state: LampState;
  onToggle: () => void;
  onUpdateColor: (color: string) => void;
  onUpdateBrightness: (brightness: number) => void;
  onAIRequest: (prompt: string) => void;
  isAILoading: boolean;
  aiMessage: string | null;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  state,
  onToggle,
  onUpdateColor,
  onUpdateBrightness,
  onAIRequest,
  isAILoading,
  aiMessage
}) => {
  const [prompt, setPrompt] = useState('');

  const handleAISubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onAIRequest(prompt);
      setPrompt('');
    }
  };

  return (
    <div className="w-full max-w-md bg-neutral-900/80 backdrop-blur-md rounded-3xl p-6 border border-neutral-800 shadow-2xl text-neutral-200">
      
      {/* Header Status */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-wider text-white">LUMINA<span className="text-purple-500">OS</span></h2>
          <p className="text-xs text-neutral-500 uppercase tracking-widest">v2.5 Connected</p>
        </div>
        
        <button
          onClick={onToggle}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-105 active:scale-95 ${
            state.isOn 
              ? 'bg-white text-black shadow-white/20' 
              : 'bg-neutral-800 text-neutral-500 border border-neutral-700'
          }`}
        >
          <Power size={24} />
        </button>
      </div>

      {/* Main Manual Controls */}
      <div className={`space-y-6 transition-opacity duration-500 ${state.isOn ? 'opacity-100 pointer-events-auto' : 'opacity-40 pointer-events-none'}`}>
        
        {/* Brightness Slider */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-neutral-400">
            <span className="flex items-center gap-1"><Sun size={12}/> INTENSITY</span>
            <span>{state.brightness}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={state.brightness}
            onChange={(e) => onUpdateBrightness(parseInt(e.target.value))}
            className="w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-white hover:accent-purple-400 transition-all"
          />
        </div>

        {/* Color Picker */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-neutral-400">
             <span className="flex items-center gap-1"><Palette size={12}/> CHROMATICS</span>
             <span className="uppercase">{state.color}</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['#ffffff', '#ff5733', '#33ff57', '#3357ff', '#f033ff', '#33fff5', '#ffbd33'].map((c) => (
              <button
                key={c}
                onClick={() => onUpdateColor(c)}
                className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${state.color === c ? 'border-white scale-110' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
              />
            ))}
             <input 
                type="color" 
                value={state.color}
                onChange={(e) => onUpdateColor(e.target.value)}
                className="w-8 h-8 p-0 border-0 rounded-full overflow-hidden cursor-pointer"
             />
          </div>
        </div>
      </div>

      {/* AI Section Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-neutral-700 to-transparent my-8"></div>

      {/* AI Interface */}
      <div className="space-y-4">
         <label className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2">
            <Wand2 size={12} /> AI Mood Weaver
         </label>

         <form onSubmit={handleAISubmit} className="relative">
            <input
                type="text"
                disabled={!state.isOn || isAILoading}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={state.isOn ? "Describe a mood (e.g., 'Cyberpunk rain')" : "Turn on to activate AI"}
                className="w-full bg-neutral-800/50 border border-neutral-700 rounded-xl py-3 px-4 pr-12 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all disabled:opacity-50"
            />
            <button 
                type="submit"
                disabled={!prompt.trim() || !state.isOn || isAILoading}
                className="absolute right-2 top-2 p-1.5 bg-purple-600 hover:bg-purple-500 rounded-lg text-white transition-colors disabled:opacity-0"
            >
                {isAILoading ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
            </button>
         </form>

         {/* AI Message Display */}
         <div className="h-12 flex items-center justify-center">
             {aiMessage && (
                 <p className="text-xs text-center text-neutral-300 animate-pulse font-mono">
                    "{aiMessage}"
                 </p>
             )}
         </div>
      </div>

    </div>
  );
};

export default ControlPanel;