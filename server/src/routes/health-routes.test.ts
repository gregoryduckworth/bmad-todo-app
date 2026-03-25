import { describe, it, expect } from 'vitest';
import express from 'express';
import request from 'supertest';
import healthRoutes from './health-routes.js';

function createApp() {
  const app = express();
  app.use('/api', healthRoutes);
  return app;
}

describe('GET /api/health', () => {
  it('responds with 200 and ok status', async () => {
    const app = createApp();
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
