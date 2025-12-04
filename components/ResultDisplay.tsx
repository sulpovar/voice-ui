'use client';

interface ResultDisplayProps {
    result: string;
    isLoading: boolean;
    error: string | null;
    isSpeaking?: boolean;
}

export default function ResultDisplay({ result, isLoading, error, isSpeaking }: ResultDisplayProps) {
    if (isLoading) {
        return (
            <div className="w-full p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl">
                <div className="flex items-center justify-center gap-3">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <p className="text-center text-gray-400 text-sm mt-3">Processing your command...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full p-6 bg-red-500/10 backdrop-blur-lg border border-red-500/20 rounded-2xl">
                <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                    </svg>
                    <div>
                        <h3 className="text-red-400 font-semibold mb-1">Error</h3>
                        <p className="text-red-300/80 text-sm">{error}</p>
                    </div>
                </div>
            </div>
        );
    }

    if (!result) {
        return (
            <div className="w-full p-8 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl text-center">
                <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <p className="text-gray-400 text-sm">
                    Your results will appear here
                </p>
            </div>
        );
    }

    return (
        <div className="w-full p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/10 rounded-2xl">
            <div className="flex items-start gap-3 mb-3">
                <svg className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
                </svg>
                <h3 className="text-indigo-400 font-semibold">Response</h3>
                {isSpeaking && (
                    <div className="ml-auto flex items-center gap-2 text-purple-400 text-xs">
                        <svg className="w-4 h-4 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
                        </svg>
                        Speaking...
                    </div>
                )}
            </div>
            <div className="prose prose-invert prose-sm max-w-none">
                <p className="text-white/90 whitespace-pre-wrap leading-relaxed">
                    {result}
                </p>
            </div>
        </div>
    );
}
