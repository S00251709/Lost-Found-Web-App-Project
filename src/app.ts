import express, {Application, Request, Response} from "express" ;
import itemRoutes from "./routes/items" ;
import { logger } from './middleware/logging.middleware';
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
import cors from 'cors';
import { errorHandler } from './middleware/error.middleware';
import authRoutes from './routes/auth';

export const app: Application = express();

// Enable CORS for requests from the Angular frontend running on localhost:4200
app.use(cors({
  origin: 'http://localhost:4200'
}));

// Middleware to parse JSON bodies
app.use(express.json());

// Swagger documentation route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// Use the logging middleware
app.use(logger);

// Test endpoint to check if the server is running
app.get("/ping", async (_req : Request, res: Response) => {
    res.json({
    message: "Lost and found API is running",
    });
});

// Use the item routes for handling item-related requests
app.use('/api/v1/items', itemRoutes);
app.use('/api/v1/auth', authRoutes);

app.use(errorHandler);