'use client';

import { useState, useEffect, useRef } from 'react';

interface VoiceInputProps {
    onTranscript: (transcript: string) => void;
    isProcessing: boolean;
}

export default function VoiceInput({ onTranscript, isProcessing }: VoiceInputProps) {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [isSupported, setIsSupported] = useState(true);
    const recognitionRef = useRef<SpeechRecognition | null>(null);

    useEffect(() => {
        // Check if Web Speech API is supported
        if (typeof window !== 'undefined') {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

            if (!SpeechRecognition) {
                setIsSupported(false);
                return;
            }

            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = true;
            recognition.lang = 'en-US';

            recognition.onresult = (event) => {
                const current = event.resultIndex;
                const transcriptText = event.results[current][0].transcript;
                setTranscript(transcriptText);

                // If final result, send to parent
                if (event.results[current].isFinal) {
                    onTranscript(transcriptText);
                    setIsListening(false);
                }
            };

            recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                setIsListening(false);

                if (event.error === 'not-allowed') {
                    alert('Microphone access denied. Please enable microphone permissions.');
                }
            };

            recognition.onend = () => {
                setIsListening(false);
            };

            recognitionRef.current = recognition;
        }

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, [onTranscript]);

    const toggleListening = () => {
        if (!recognitionRef.current) return;

        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        } else {
            setTranscript('');
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    if (!isSupported) {
        return (
            <div className="text-center p-6 bg-red-500/10 border border-red-500/20 rounded-2xl">
                <p className="text-red-400">
                    Voice recognition is not supported in your browser. Please use Chrome or Edge.
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center gap-4">
            <button
                onClick={toggleListening}
                disabled={isProcessing}
                className={`
          relative w-24 h-24 rounded-full transition-all duration-300
          ${isListening
                        ? 'bg-gradient-to-br from-red-500 to-pink-600 scale-110 animate-pulse'
                        : 'bg-gradient-to-br from-indigo-500 to-purple-600 hover:scale-105'
                    }
          ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          shadow-lg shadow-indigo-500/50
          flex items-center justify-center
        `}
            >
                {isListening ? (
                    <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <rect x="6" y="4" width="4" height="16" rx="2" />
                        <rect x="14" y="4" width="4" height="16" rx="2" />
                    </svg>
                ) : (
                    <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                        <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                    </svg>
                )}

                {isListening && (
                    <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75" />
                )}
            </button>

            <div className="text-center">
                <p className="text-sm font-medium text-gray-400 mb-1">
                    {isListening ? 'Listening...' : isProcessing ? 'Processing...' : 'Tap to speak'}
                </p>
                {transcript && (
                    <p className="text-white/80 text-sm max-w-md px-4">
                        &ldquo;{transcript}&rdquo;
                    </p>
                )}
            </div>
        </div>
    );
}
