import { type Request, type Response } from 'express';
import { User } from './userModel.js';

export const getAllUsers = async (_req: Request, res: Response) => {
  const users = await User.find();

  res.status(200).json({
    status: 'success',
    results: users.length,
    data: {
      users,
    },
  });
};

export const createUser = async (req: Request, res: Response) => {
  const newUser = await User.create(req.body);

  res.status(201).json({
    status: 'success',
    data: {
      user: newUser,
    },
  });
};

export const getUserById = async (req: Request, res: Response) => {
  const { userId } = req.params;

  const user = await User.findById(userId);

  res.status(200).json({
    status: 'success',
    data: {
      user,
    },
  });
};
