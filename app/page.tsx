'use client';

import { useState } from 'react';
import VoiceInput from '@/components/VoiceInput';
import ResultDisplay from '@/components/ResultDisplay';
import SettingsWidget from '@/components/SettingsWidget';
import TextToSpeech from '@/components/TextToSpeech';

type OutputMode = 'text' | 'audio';

export default function Home() {
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputMode, setOutputMode] = useState<OutputMode>('text');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleTranscript = async (transcript: string) => {
    setIsLoading(true);
    setError(null);
    setResult('');

    try {
      const response = await fetch('/api/process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ command: transcript }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to process command');
      }

      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
      {/* Background effects */}
      <div className="fixed inset-0 bg-[url('/grid.svg')] bg-center opacity-20" />
      <div className="fixed inset-0 bg-gradient-to-t from-black/50 to-transparent" />

      {/* Settings Widget */}
      <SettingsWidget mode={outputMode} onModeChange={setOutputMode} />

      {/* Text-to-Speech Component */}
      <TextToSpeech
        text={result}
        enabled={outputMode === 'audio' && !isLoading && !error && !!result}
        onStart={() => setIsSpeaking(true)}
        onEnd={() => setIsSpeaking(false)}
      />

      <main className="relative min-h-screen flex flex-col items-center justify-between p-6 pb-8">
        {/* Header */}
        <div className="w-full max-w-2xl text-center pt-8">
          <h1 className="text-4xl font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
            Voice Command LLM
          </h1>
          <p className="text-gray-400 text-sm">
            Speak your command and let AI assist you
          </p>
          {outputMode === 'audio' && (
            <p className="text-purple-400 text-xs mt-2 flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
              </svg>
              Audio mode enabled
            </p>
          )}
        </div>

        {/* Voice Input Section */}
        <div className="w-full max-w-2xl flex-1 flex items-center justify-center">
          <VoiceInput onTranscript={handleTranscript} isProcessing={isLoading || isSpeaking} />
        </div>

        {/* Result Section */}
        <div className="w-full max-w-2xl">
          <ResultDisplay result={result} isLoading={isLoading} error={error} isSpeaking={isSpeaking} />
        </div>

        {/* Footer */}
        <div className="w-full max-w-2xl text-center pt-4">
          <p className="text-gray-500 text-xs">
            Powered by AI • Best on Chrome/Edge
          </p>
        </div>
      </main>
    </div>
  );
}
