import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';

// LLM Provider configuration
const LLM_PROVIDER = process.env.LLM_PROVIDER || 'openai'; // 'openai' or 'anthropic'

// Lazy-loaded clients to avoid build-time initialization
let openaiClient: OpenAI | null = null;
let anthropicClient: Anthropic | null = null;

function getOpenAIClient(): OpenAI {
    if (!openaiClient) {
        openaiClient = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });
    }
    return openaiClient;
}

function getAnthropicClient(): Anthropic {
    if (!anthropicClient) {
        anthropicClient = new Anthropic({
            apiKey: process.env.ANTHROPIC_API_KEY,
        });
    }
    return anthropicClient;
}

export interface LLMResponse {
    content: string;
    error?: string;
}

/**
 * Process a voice command using the configured LLM provider
 */
export async function processVoiceCommand(command: string): Promise<LLMResponse> {
    try {
        const systemPrompt = `You are a helpful AI assistant that processes voice commands and executes tasks. 
The user will give you commands via voice input. Parse their intent and provide clear, actionable responses.
Keep responses concise and mobile-friendly since this is a mobile application.`;

        if (LLM_PROVIDER === 'anthropic') {
            return await processWithAnthropic(command, systemPrompt);
        } else {
            return await processWithOpenAI(command, systemPrompt);
        }
    } catch (error) {
        console.error('LLM processing error:', error);
        return {
            content: '',
            error: error instanceof Error ? error.message : 'Unknown error occurred',
        };
    }
}

async function processWithOpenAI(command: string, systemPrompt: string): Promise<LLMResponse> {
    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: command },
        ],
        temperature: 0.7,
        max_tokens: 1000,
    });

    return {
        content: completion.choices[0]?.message?.content || 'No response generated',
    };
}

async function processWithAnthropic(command: string, systemPrompt: string): Promise<LLMResponse> {
    const anthropic = getAnthropicClient();
    const message = await anthropic.messages.create({
        model: process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022',
        max_tokens: 1000,
        system: systemPrompt,
        messages: [
            { role: 'user', content: command },
        ],
    });

    const textContent = message.content.find((block) => block.type === 'text');
    return {
        content: textContent && 'text' in textContent ? textContent.text : 'No response generated',
    };
}
