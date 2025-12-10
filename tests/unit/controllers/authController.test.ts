import { authController } from './authController';
import { Request, Response } from 'express';

jest.mock('./authService'); // Mock your service layer

describe('authController', () => {
    let req: Partial<Request>;
    let res: Partial<Response>;

    beforeEach(() => {
        req = {};
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
    });

    it('should register a user successfully', async () => {
        req.body = { username: 'testuser', password: 'password123' };
        await authController.register(req as Request, res as Response);
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'User registered successfully' }));
    });

    it('should handle registration errors', async () => {
        req.body = { username: 'testuser' }; // Missing password
        await authController.register(req as Request, res as Response);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Password is required' }));
    });
});
