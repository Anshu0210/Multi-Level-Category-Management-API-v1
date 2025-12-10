import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../../src/app'; // Your Express app
import { User } from '../../src/models/User'; // Adjust based on your project structure
import jwt from 'jsonwebtoken';
import { Category } from '../../src/models/Category'; // Your Category model

let mongoServer: MongoMemoryServer;
let token: string;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);

  // Create a test user and generate token
  const user = await User.create({ username: 'testuser', password: 'password123' });
  token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'testsecret', { expiresIn: '1h' });
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('Category Routes - Integration', () => {
  it('should create a category when authorized', async () => {
    const response = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'New Category' });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('name', 'New Category');
  });

  it('should return 401 if no token is provided', async () => {
    const response = await request(app)
      .post('/api/categories')
      .send({ name: 'Unauthorized Category' });

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty('message');
  });

  it('should return 400 for missing category name', async () => {
    const response = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({}); // No name

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('message');
  });

  it('should list categories', async () => {
    await Category.create({ name: 'Category One' });

    const response = await request(app)
      .get('/api/categories')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
    expect(response.body.length).toBeGreaterThan(0);
  });
});
