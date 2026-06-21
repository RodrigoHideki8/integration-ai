const request = require('supertest');
const app = require('../../server');

describe('API E2E', () => {
  it('should return 400 when login payload is missing', async () => {
    const response = await request(app).post('/api/login').send({});
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it('should return 401 for invalid login credentials', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ username: 'baduser', password: 'badpass' });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  it('should return a token for valid login credentials', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ username: 'usuario', password: 'senha123' });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.token).toBeDefined();
  });

  it('should return 401 when generating image without auth token', async () => {
    const response = await request(app)
      .post('/api/gerar')
      .send({ prompt: 'uma paisagem futurista', provider: 'openai' });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });
});
