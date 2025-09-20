import { Router } from 'express';
import { createUser, getAllUsers, getUserById } from './userController.js';

const userRouter = Router();

userRouter.route('/').get(getAllUsers).post(createUser);

userRouter.route('/:userId').get(getUserById);

export { userRouter };
