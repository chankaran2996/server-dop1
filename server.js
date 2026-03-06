import express from 'express';
import cros from 'cors';
import dotenv from 'dotenv';
import connectDB from './Database/connection.js';
import { fileURLToPath } from 'url';
import path from 'path';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import authRouter from './Routers/authRoute.js';
import coookieParser from 'cookie-parser';
import adminRouter from './Routers/adminRoute.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cros(
  {
    origin: '*'
  }
));
app.use(express.json());

app.use(coookieParser());

// Required for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load Swagger JSON
const swaggerDocument = JSON.parse(
  fs.readFileSync(path.join(__dirname, "./Swagger/swagger.json"), "utf-8")
);

// Mount Swagger UI at /api/v1/docs
app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));


app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.use("/api/v1/auth", authRouter);

app.use("/api/v1/admin", adminRouter);


app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on http://localhost:${PORT}`);
});