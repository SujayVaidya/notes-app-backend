import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { ROUTES } from './constants/routes';
import { env } from './config/env';
import healthRoutes from './routes/health.routes';
import apiRoutes from './routes';
import { errorMiddleware } from './middleware/error.middleware';

const app = express();

const allowedOrigins = env.CORS_ORIGIN.split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
  }),
);
app.use(express.json());

app.use(ROUTES.HEALTH, healthRoutes);
app.use(ROUTES.BASE, apiRoutes);

app.use(errorMiddleware);

export default app;
