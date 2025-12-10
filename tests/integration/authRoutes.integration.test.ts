import request from 'supertest';
import app from './app'; // Your Express app
import { User } from './models/User';

describe('Auth API', () => {
  it('should register a user and return a token', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({ username: 'testuser', password: 'password123' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('token');
  });

  it('should login a user and return a token', async () => {
    await User.create({ username: 'testuser', password: 'password123' });
    const response = await request(app)
      .post('/api/auth/login')
      .send({ username: 'testuser', password: 'password123' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});
