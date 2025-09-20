import express, { type Request, type Response } from 'express';
import morgan from 'morgan';
import { userRouter } from './modules/user/userRoutes.js';

const app = express();

app.use(morgan('dev'));

app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.status(200).send('Hello, World!');
});

app.use('/api/users', userRouter);

export { app };
