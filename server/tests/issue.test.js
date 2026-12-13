import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app.js';

// Prevent app.js middleware from trying to connect to MongoDB during unit tests
process.env.NODE_ENV = 'test';
process.env.SKIP_DB_MIDDLEWARE = 'true';

describe('ResolveIt Express API Suite', () => {
  it('GET /api/health returns 200 and health status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('ResolveIt API is healthy');
  });

  it('GET /api/unknown-endpoint returns 404 with structured error', async () => {
    const res = await request(app).get('/api/unknown-endpoint');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/Route not found/);
  });

  it('POST /api/issues rejects missing required fields with 400', async () => {
    const res = await request(app).post('/api/issues').send({
      title: 'Shrt',
      description: 'Too short',
      category: 'InvalidCategory',
      priority: 'Urgent',
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(Array.isArray(res.body.errors)).toBe(true);
    expect(res.body.errors.length).toBeGreaterThanOrEqual(3);
  });

  it('GET /api/issues/:id rejects malformed MongoDB ObjectId with 400', async () => {
    const res = await request(app).get('/api/issues/not-a-valid-object-id');
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/Invalid issue ID format/);
  });

  it('PUT /api/issues/:id rejects empty update payload with 400', async () => {
    const validObjectId = '665f1b2c9a1d2e3f4a5b6c7d';
    const res = await request(app).put(`/api/issues/${validObjectId}`).send({});
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/Update payload cannot be empty/);
  });

  it('GET /api/issues rejects invalid status query parameter with 400', async () => {
    const res = await request(app).get('/api/issues?status=archived');
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/Invalid status filter/);
  });
});