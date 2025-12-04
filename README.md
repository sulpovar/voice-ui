# Voice Command LLM Application

A Progressive Web App (PWA) that enables voice-controlled interactions with Large Language Models (LLMs) on mobile devices. Built with Next.js and deployable on Vercel.

## Features

- 🎤 **Voice Recognition**: Uses Web Speech API for real-time voice input
- 🤖 **LLM Integration**: Supports both OpenAI and Anthropic models
- 📱 **Mobile-First PWA**: Installable on mobile devices with offline capabilities
- 🎨 **Modern UI**: Glassmorphism design with smooth animations
- ⚡ **Fast & Responsive**: Optimized for mobile performance

## Prerequisites

- Node.js 18+ and npm
- An API key from OpenAI or Anthropic

## Installation

1. Clone the repository:
```bash
cd /Users/igor/github/20251203-voice
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.local.example .env.local
```

4. Edit `.env.local` and add your API keys:
```env
LLM_PROVIDER=openai  # or 'anthropic'
OPENAI_API_KEY=your_openai_api_key_here
```

## Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser (Chrome or Edge recommended).

## Deployment on Vercel

1. Install Vercel CLI (optional):
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Set environment variables in Vercel dashboard:
   - Go to your project settings
   - Add the same environment variables from `.env.local`

## Usage

1. **Grant Microphone Permission**: On first use, allow microphone access when prompted
2. **Tap to Speak**: Click the microphone button and speak your command
3. **View Results**: The AI response will appear below the microphone

## Browser Compatibility

- ✅ **Best**: Chrome, Edge (full Web Speech API support)
- ⚠️ **Limited**: Safari (partial support)
- ❌ **Not Supported**: Firefox (no Web Speech API)

## PWA Installation

On mobile devices:
1. Open the app in Chrome/Edge
2. Tap the menu (⋮) and select "Add to Home Screen"
3. Launch from your home screen like a native app

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **PWA**: next-pwa
- **LLM SDKs**: OpenAI, Anthropic
- **Voice**: Web Speech API

## Project Structure

```
├── app/
│   ├── api/process/     # LLM processing API route
│   ├── layout.tsx       # Root layout with PWA metadata
│   ├── page.tsx         # Main application page
│   └── globals.css      # Global styles
├── components/
│   ├── VoiceInput.tsx   # Voice recognition component
│   └── ResultDisplay.tsx # Result display component
├── lib/
│   └── llm.ts          # LLM integration layer
├── public/
│   ├── manifest.json   # PWA manifest
│   └── icons/          # App icons
└── types/
    └── speech-recognition.d.ts # Web Speech API types
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `LLM_PROVIDER` | LLM provider to use (`openai` or `anthropic`) | Yes |
| `OPENAI_API_KEY` | OpenAI API key | If using OpenAI |
| `OPENAI_MODEL` | OpenAI model (default: `gpt-4o-mini`) | No |
| `ANTHROPIC_API_KEY` | Anthropic API key | If using Anthropic |
| `ANTHROPIC_MODEL` | Anthropic model (default: `claude-3-5-sonnet-20241022`) | No |

## License

MIT
