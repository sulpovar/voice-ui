'use client';

import { useEffect, useRef } from 'react';

interface TextToSpeechProps {
    text: string;
    enabled: boolean;
    onStart?: () => void;
    onEnd?: () => void;
}

export default function TextToSpeech({ text, enabled, onStart, onEnd }: TextToSpeechProps) {
    const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

    useEffect(() => {
        if (!enabled || !text || typeof window === 'undefined') {
            return;
        }

        // Check if speech synthesis is supported
        if (!window.speechSynthesis) {
            console.warn('Speech synthesis not supported');
            return;
        }

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        // Create new utterance
        const utterance = new SpeechSynthesisUtterance(text);
        utteranceRef.current = utterance;

        // Configure voice settings
        utterance.rate = 1.0; // Speed
        utterance.pitch = 1.0; // Pitch
        utterance.volume = 1.0; // Volume

        // Event handlers
        utterance.onstart = () => {
            onStart?.();
        };

        utterance.onend = () => {
            onEnd?.();
        };

        utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event);
            onEnd?.();
        };

        // Speak the text
        window.speechSynthesis.speak(utterance);

        // Cleanup function
        return () => {
            window.speechSynthesis.cancel();
        };
    }, [text, enabled, onStart, onEnd]);

    return null; // This component doesn't render anything
}
