import dotenv from 'dotenv';

dotenv.config();

export const serverConfig = {
  port: Number(process.env.PORT || 4000),
  allowedOrigins: (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,capacitor://localhost')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  requestTimeoutMs: Number(process.env.REQUEST_TIMEOUT_MS || 25000),
  rateLimitMaxPerMin: Number(process.env.RATE_LIMIT_MAX_PER_MIN || 30),
  keys: {
    gemini: process.env.GEMINI_API_KEY || '',
    openai: process.env.OPENAI_API_KEY || '',
    claude: process.env.ANTHROPIC_API_KEY || '',
    elevenlabs: process.env.ELEVENLABS_API_KEY || ''
  }
};
