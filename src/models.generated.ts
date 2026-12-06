// Generated for Google AI Studio provider (https://generativelanguage.googleapis.com/v1beta/openai/models)
// Curated baseline catalog with official context windows, capabilities, and USD/1M token pricing.

export type AiStudioTransport = 'native' | 'openai-chat'
export type NvidiaCloudTransport = AiStudioTransport

export interface ModelCost {
  readonly input: number
  readonly output: number
  readonly cacheRead: number
  readonly offPeakInput?: number
  readonly offPeakOutput?: number
  readonly offPeakCacheRead?: number
}

export interface AiStudioModelMeta {
  readonly id: string
  readonly name: string
  readonly transport: AiStudioTransport
  readonly contextWindow: number
  readonly maxTokens: number
  readonly input: readonly ('text' | 'image')[]
  readonly reasoning: readonly string[]
  readonly reasoningToggle: boolean
  readonly tools: boolean
  readonly free: boolean
  readonly available: boolean
  readonly defaultReasoning?: string
  readonly cost: ModelCost
}

export type OllamaCloudModelMeta = AiStudioModelMeta

export const GENERATED_MODELS: Record<string, AiStudioModelMeta> = {
  'gemini-2.5-pro': {
    id: 'gemini-2.5-pro',
    name: 'Gemini 2.5 Pro',
    transport: 'openai-chat',
    contextWindow: 1_048_576,
    maxTokens: 65_536,
    input: ['text', 'image'],
    reasoning: ['low', 'medium', 'high'],
    reasoningToggle: false,
    tools: true,
    free: false,
    available: true,
    defaultReasoning: 'medium',
    cost: { input: 1.25, output: 10.0, cacheRead: 0.3125 },
  },
  'gemini-2.5-flash': {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    transport: 'openai-chat',
    contextWindow: 1_048_576,
    maxTokens: 65_536,
    input: ['text', 'image'],
    reasoning: ['off', 'low', 'medium', 'high'],
    reasoningToggle: true,
    tools: true,
    free: false,
    available: true,
    defaultReasoning: 'medium',
    cost: { input: 0.3, output: 2.5, cacheRead: 0.075 },
  },
  'gemini-2.5-flash-lite': {
    id: 'gemini-2.5-flash-lite',
    name: 'Gemini 2.5 Flash-Lite',
    transport: 'openai-chat',
    contextWindow: 1_048_576,
    maxTokens: 65_536,
    input: ['text', 'image'],
    reasoning: ['off', 'low', 'medium', 'high'],
    reasoningToggle: true,
    tools: true,
    free: false,
    available: true,
    defaultReasoning: 'off',
    cost: { input: 0.1, output: 0.4, cacheRead: 0.025 },
  },
  'gemini-2.0-flash': {
    id: 'gemini-2.0-flash',
    name: 'Gemini 2.0 Flash',
    transport: 'openai-chat',
    contextWindow: 1_048_576,
    maxTokens: 8_192,
    input: ['text', 'image'],
    reasoning: [],
    reasoningToggle: false,
    tools: true,
    free: false,
    available: true,
    cost: { input: 0.1, output: 0.4, cacheRead: 0.025 },
  },
  'gemini-2.0-flash-lite': {
    id: 'gemini-2.0-flash-lite',
    name: 'Gemini 2.0 Flash-Lite',
    transport: 'openai-chat',
    contextWindow: 1_048_576,
    maxTokens: 8_192,
    input: ['text', 'image'],
    reasoning: [],
    reasoningToggle: false,
    tools: true,
    free: false,
    available: true,
    cost: { input: 0.075, output: 0.3, cacheRead: 0.01875 },
  },
  'gemini-1.5-pro': {
    id: 'gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    transport: 'openai-chat',
    contextWindow: 2_097_152,
    maxTokens: 8_192,
    input: ['text', 'image'],
    reasoning: [],
    reasoningToggle: false,
    tools: true,
    free: false,
    available: true,
    cost: { input: 1.25, output: 5.0, cacheRead: 0.3125 },
  },
  'gemini-1.5-flash': {
    id: 'gemini-1.5-flash',
    name: 'Gemini 1.5 Flash',
    transport: 'openai-chat',
    contextWindow: 1_048_576,
    maxTokens: 8_192,
    input: ['text', 'image'],
    reasoning: [],
    reasoningToggle: false,
    tools: true,
    free: false,
    available: true,
    cost: { input: 0.075, output: 0.3, cacheRead: 0.01875 },
  },
  'gemma-3-27b-it': {
    id: 'gemma-3-27b-it',
    name: 'Gemma 3 27B IT',
    transport: 'openai-chat',
    contextWindow: 131_072,
    maxTokens: 8_192,
    input: ['text', 'image'],
    reasoning: [],
    reasoningToggle: false,
    tools: false,
    free: true,
    available: true,
    cost: { input: 0, output: 0, cacheRead: 0 },
  },
  'gemma-3-12b-it': {
    id: 'gemma-3-12b-it',
    name: 'Gemma 3 12B IT',
    transport: 'openai-chat',
    contextWindow: 131_072,
    maxTokens: 8_192,
    input: ['text', 'image'],
    reasoning: [],
    reasoningToggle: false,
    tools: false,
    free: true,
    available: true,
    cost: { input: 0, output: 0, cacheRead: 0 },
  },
  'gemma-3-4b-it': {
    id: 'gemma-3-4b-it',
    name: 'Gemma 3 4B IT',
    transport: 'openai-chat',
    contextWindow: 131_072,
    maxTokens: 8_192,
    input: ['text', 'image'],
    reasoning: [],
    reasoningToggle: false,
    tools: false,
    free: true,
    available: true,
    cost: { input: 0, output: 0, cacheRead: 0 },
  },
}
