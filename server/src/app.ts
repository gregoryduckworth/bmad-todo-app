import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import { readFileSync } from 'fs';
import { parse } from 'yaml';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import healthRoutes from './routes/health-routes.js';
import todoRoutes from './routes/todo-routes.js';
import { errorHandler } from './middleware/error-handler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// OpenAPI docs
try {
  const specPath = join(__dirname, 'openapi.yaml');
  const spec = parse(readFileSync(specPath, 'utf8'));
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(spec));
} catch {
  // OpenAPI spec not available yet — skip mounting Swagger UI
}

// Routes
app.use('/api', healthRoutes);
app.use('/api/todos', todoRoutes);

// Error handling (must be last)
app.use(errorHandler);

export default app;
