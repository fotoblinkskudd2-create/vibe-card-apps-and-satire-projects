export const config = {
  port: Number(process.env.PORT) || 3000,
  host: process.env.HOST || '0.0.0.0',
  maxInputLength: 200,
  maxCardsStored: 500,
  dataDir: process.env.DATA_DIR || './data',
  rateLimit: {
    windowMs: 60_000,
    maxRequests: Number(process.env.RATE_LIMIT_MAX) || 30
  }
};
