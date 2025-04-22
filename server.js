import express from 'express';
import { configDotenv } from 'dotenv';
import contactRoutes from './routes/contactRoutes.js';
import userRoutes from './routes/userRoutes.js'
import errorHandler from './middleware/errorHandler.js';
import connectDB from './config/mongodb.js';

configDotenv();
connectDB(); // <--- Don't forget this line

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/contacts", contactRoutes);
app.use("/api/users", userRoutes);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});



