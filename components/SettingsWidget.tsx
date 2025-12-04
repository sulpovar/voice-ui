'use client';

import { useState, useEffect } from 'react';

type OutputMode = 'text' | 'audio';

interface SettingsWidgetProps {
    mode: OutputMode;
    onModeChange: (mode: OutputMode) => void;
}

export default function SettingsWidget({ mode, onModeChange }: SettingsWidgetProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed top-6 right-6 z-50">
            {/* Settings Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center justify-center shadow-lg"
                aria-label="Settings"
            >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            </button>

            {/* Settings Panel */}
            {isOpen && (
                <div className="absolute top-16 right-0 w-64 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-4 shadow-xl">
                    <h3 className="text-white font-semibold mb-4">Output Mode</h3>

                    <div className="space-y-3">
                        {/* Text Mode Option */}
                        <button
                            onClick={() => onModeChange('text')}
                            className={`w-full p-3 rounded-xl transition-all duration-300 flex items-center gap-3 ${mode === 'text'
                                    ? 'bg-indigo-500/50 border-2 border-indigo-400'
                                    : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                                }`}
                        >
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${mode === 'text' ? 'border-indigo-400' : 'border-white/30'
                                }`}>
                                {mode === 'text' && (
                                    <div className="w-3 h-3 rounded-full bg-indigo-400" />
                                )}
                            </div>
                            <div className="flex items-center gap-2 flex-1">
                                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M4 4h16v2H4V4zm0 4h16v2H4V8zm0 4h16v2H4v-2zm0 4h10v2H4v-2z" />
                                </svg>
                                <span className="text-white text-sm font-medium">Text Only</span>
                            </div>
                        </button>

                        {/* Audio Mode Option */}
                        <button
                            onClick={() => onModeChange('audio')}
                            className={`w-full p-3 rounded-xl transition-all duration-300 flex items-center gap-3 ${mode === 'audio'
                                    ? 'bg-purple-500/50 border-2 border-purple-400'
                                    : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                                }`}
                        >
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${mode === 'audio' ? 'border-purple-400' : 'border-white/30'
                                }`}>
                                {mode === 'audio' && (
                                    <div className="w-3 h-3 rounded-full bg-purple-400" />
                                )}
                            </div>
                            <div className="flex items-center gap-2 flex-1">
                                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                                </svg>
                                <span className="text-white text-sm font-medium">Audio Response</span>
                            </div>
                        </button>
                    </div>

                    <p className="text-white/60 text-xs mt-4">
                        {mode === 'audio'
                            ? 'Responses will be spoken aloud'
                            : 'Responses will be shown as text'}
                    </p>
                </div>
            )}
        </div>
    );
}
