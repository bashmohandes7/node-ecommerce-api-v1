import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import dbConnection from "./config/database.js";
import categoryRoutes from "./routes/category-route.js";
dotenv.config(
    {
        path: '.env'
    }
);
// connect to database
dbConnection();
const app = express();
const PORT = process.env.PORT || 3000;
// logging middleware
app.use(process.env.NODE_ENV === 'development' ? morgan('dev') : morgan('combined'));
app.use(express.json());

// mount routes
app.use('/api/v1/categories', categoryRoutes);
app.get('/test', (req, res) => {
    res.send('Hello World');
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});