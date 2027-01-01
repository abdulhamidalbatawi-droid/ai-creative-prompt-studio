import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { serverConfig } from './config.js';
import { aiRoutes } from './routes/aiRoutes.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: serverConfig.allowedOrigins,
    methods: ['GET', 'POST']
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: serverConfig.rateLimitMaxPerMin,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'ai-creative-prompt-studio-server', version: '1.0.0' });
});

app.use('/api/ai', aiRoutes);

app.use((_req, res) => {
  res.status(404).json({ ok: false, error: 'Endpoint tidak ditemukan.' });
});

app.listen(serverConfig.port, () => {
  console.log(`AI Creative Prompt Studio server berjalan di http://localhost:${serverConfig.port}`);
});
