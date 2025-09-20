import React, { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useSpeechSynthesis } from 'react-speech-kit';

interface VoiceSearchProps {
  onResult: (transcript: string) => void;
  isListening: boolean;
  onToggle: () => void;
}

const VoiceSearch: React.FC<VoiceSearchProps> = ({ onResult, isListening, onToggle }) => {
  const { speak } = useSpeechSynthesis();

  const handleClick = () => {
    onToggle();
    if (!isListening) {
      speak({ text: "Voice search activated. Please say the medicine name." });
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`p-3 rounded-full transition-all duration-200 ${
        isListening
          ? 'bg-red-500 text-white animate-pulse'
          : 'bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300'
      }`}
      title={isListening ? "Stop listening" : "Start voice search"}
    >
      {isListening ? <MicOff size={20} /> : <Mic size={20} />}
    </button>
  );
};

export default VoiceSearch;