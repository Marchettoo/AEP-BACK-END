import express, { Application } from 'express';
import cors from 'cors';
import { router } from './routes';
import { errorHandler } from './shared/middlewares/errorHandler';
import { env } from './config/env';

const app: Application = express();

//app.use(cors({
//  origin: env.CORS_ORIGIN,
//  credentials: true,
//}));
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1', router);

app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
  });
});

app.use(errorHandler);

export { app };
