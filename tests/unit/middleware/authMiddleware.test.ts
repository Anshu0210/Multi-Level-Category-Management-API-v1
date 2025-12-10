import { authMiddleware } from './authMiddleware';
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

jest.mock('jsonwebtoken');

describe('authMiddleware', () => {
  it('should pass with valid token', () => {
    const req = { headers: { authorization: 'Bearer validtoken' } } as Request;
    const res = {} as Response;
    const next = jest.fn();

    jwt.verify = jest.fn().mockReturnValue({ id: 'userId' });

    authMiddleware(req, res, next);

    expect(next).toHaveBeenCalled();
  });

  it('should throw error with invalid token', () => {
    const req = { headers: { authorization: 'Bearer invalidtoken' } } as Request;
    const res = {} as Response;
    const next = jest.fn();

    jwt.verify = jest.fn().mockImplementation(() => {
      throw new Error('Invalid token');
    });

    authMiddleware(req, res, next);

    expect(next).toHaveBeenCalledWith(new Error('Unauthorized'));
  });
});
