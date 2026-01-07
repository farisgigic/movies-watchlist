import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectToDatabase } from './config/connect.js';

import watchlistRoute from './routes/watchlistRoute.js';
import titleRoutes from './routes/titleRoute.js';

dotenv.config();

const app = express();
app.use(express.json());

app.get('/', async (_, res) => {
    res.send('Database connected');
});

const PORT = process.env.PORT || 9099;

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));
app.use('/api/watchlist', watchlistRoute);
app.use('/api/titles', titleRoutes);

(async () => {
    try {
        await connectToDatabase();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (err) {
        console.log("Error connecting to the database:", err);
    }
})();