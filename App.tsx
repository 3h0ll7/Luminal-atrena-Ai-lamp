import React, { useState, useCallback } from 'react';
import LevitatingLamp from './components/LevitatingLamp';
import ControlPanel from './components/ControlPanel';
import { LampState } from './types';
import { generateLightingConfig } from './services/geminiService';

const App: React.FC = () => {
  const [lampState, setLampState] = useState<LampState>({
    isOn: false,
    color: '#ffffff',
    brightness: 80,
    temperature: 50,
    mode: 'manual'
  });

  const [isAILoading, setIsAILoading] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);

  const togglePower = useCallback(() => {
    setLampState(prev => ({ ...prev, isOn: !prev.isOn }));
    if (!lampState.isOn) {
        setAiMessage(null);
    }
  }, [lampState.isOn]);

  const updateColor = useCallback((color: string) => {
    setLampState(prev => ({ ...prev, color, mode: 'manual' }));
  }, []);

  const updateBrightness = useCallback((brightness: number) => {
    setLampState(prev => ({ ...prev, brightness, mode: 'manual' }));
  }, []);

  const handleAIRequest = async (prompt: string) => {
    setIsAILoading(true);
    setAiMessage("Analyzing request...");
    
    try {
      const response = await generateLightingConfig(prompt);
      
      setLampState(prev => ({
        ...prev,
        color: response.color,
        brightness: response.brightness,
        mode: 'ai'
      }));
      setAiMessage(response.message);
    } catch (error) {
      setAiMessage("Error communicating with AI Core.");
    } finally {
      setIsAILoading(false);
    }
  };

  // Dynamic background based on lamp state
  const backgroundStyle: React.CSSProperties = {
    background: lampState.isOn 
        ? `radial-gradient(circle at 50% 30%, ${lampState.color}15 0%, #0a0a0a 60%)` 
        : '#0a0a0a',
  };

  return (
    <div 
        className="min-h-screen w-full flex flex-col md:flex-row items-center justify-center p-4 md:p-10 gap-10 md:gap-20 transition-colors duration-1000"
        style={backgroundStyle}
    >
      {/* Left Side: The Physical Object */}
      <div className="flex-1 flex items-center justify-center h-full min-h-[500px]">
        <LevitatingLamp state={lampState} />
      </div>

      {/* Right Side: The Interface */}
      <div className="flex-1 flex items-center justify-center w-full max-w-md z-10">
        <ControlPanel 
            state={lampState}
            onToggle={togglePower}
            onUpdateColor={updateColor}
            onUpdateBrightness={updateBrightness}
            onAIRequest={handleAIRequest}
            isAILoading={isAILoading}
            aiMessage={aiMessage}
        />
      </div>

      {/* Ambient dust particles (simulated) */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </div>
  );
};

export default App;