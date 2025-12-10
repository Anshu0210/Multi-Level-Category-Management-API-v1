it('should handle unexpected errors', async () => {
    const req = { body: { username: 'testuser' } } as Request;
    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    } as unknown as Response;

    // Simulate an error in the controller
    jest.spyOn(authController, 'register').mockImplementationOnce(() => {
        throw new Error('Unexpected error');
    });

    await authController.register(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Internal Server Error' }));
});
