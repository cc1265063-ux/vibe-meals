import { useState, useEffect, useRef } from 'react';
import { Mic, Loader2 } from 'lucide-react';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  onCommand?: (command: string) => void;
  disabled?: boolean;
}

export default function VoiceInput({ onTranscript, onCommand, disabled = false }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Check for browser support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      const Recognition = SpeechRecognition;
      const recognition = new Recognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setError(null);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript.trim();
        console.log('Voice transcript:', transcript);
        
        // Check for commands
        const lowerTranscript = transcript.toLowerCase();
        if (onCommand) {
          if (lowerTranscript.includes('make me a meal') || 
              lowerTranscript.includes('make a meal') ||
              lowerTranscript.includes('create a meal') ||
              lowerTranscript.includes('generate a meal') ||
              lowerTranscript.includes('random meal')) {
            onCommand('generate-meal');
            return;
          }
        }
        
        // Otherwise, treat as ingredient input
        onTranscript(transcript);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        
        switch (event.error) {
          case 'no-speech':
            setError('No speech detected. Please try again.');
            break;
          case 'audio-capture':
            setError('No microphone found. Please check your microphone.');
            break;
          case 'not-allowed':
            setError('Microphone permission denied. Please enable microphone access.');
            break;
          default:
            setError('Speech recognition error. Please try again.');
        }
        
        setTimeout(() => setError(null), 3000);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setIsSupported(false);
      setError('Voice input is not supported in your browser. Please use Chrome, Edge, or Safari.');
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [onTranscript, onCommand]);

  const startListening = () => {
    if (!isSupported || disabled) return;
    
    try {
      if (recognitionRef.current) {
        recognitionRef.current.start();
      }
    } catch (err) {
      console.error('Error starting recognition:', err);
      setError('Failed to start voice input. Please try again.');
      setTimeout(() => setError(null), 3000);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (!isSupported) {
    return (
      <div className="text-xs text-gray-500 dark:text-gray-400">
        Voice input not supported
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={toggleListening}
        disabled={disabled}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium ${
          isListening
            ? 'bg-red-500 text-white animate-pulse'
            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        title={isListening ? 'Stop listening' : 'Start voice input'}
      >
        {isListening ? (
          <>
            <Loader2 className="animate-spin" size={18} />
            <span>Listening...</span>
          </>
        ) : (
          <>
            <Mic size={18} />
            <span>Voice Input</span>
          </>
        )}
      </button>
      
      {error && (
        <div className="absolute top-full left-0 mt-2 px-3 py-2 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg text-sm text-red-700 dark:text-red-300 z-50 min-w-[250px]">
          {error}
        </div>
      )}
      
      {isListening && (
        <div className="absolute top-full left-0 mt-2 px-3 py-2 bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700 rounded-lg text-sm text-blue-700 dark:text-blue-300 z-50">
          <p className="font-medium">🎤 Listening...</p>
          <p className="text-xs mt-1">Say an ingredient name or "make me a meal"</p>
        </div>
      )}
    </div>
  );
}


