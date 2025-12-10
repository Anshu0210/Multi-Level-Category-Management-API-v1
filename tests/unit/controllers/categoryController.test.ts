import { categoryController } from './categoryController';
import { Request, Response } from 'express';

jest.mock('./categoryService'); // Mock your service layer

describe('categoryController', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;

  beforeEach(() => {
    req = {};
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  });

  it('should create a category successfully', async () => {
    req.body = { name: 'New Category' };
    await categoryController.create(req as Request, res as Response);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Category created successfully' }));
  });

  it('should handle category creation errors', async () => {
    req.body = {}; // Missing name
    await categoryController.create(req as Request, res as Response);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Category name is required' }));
  });
});
