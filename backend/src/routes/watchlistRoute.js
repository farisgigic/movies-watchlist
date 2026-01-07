import express from 'express';
import * as watchlistController from '../controllers/WatchlistController.js';

const router = express.Router();

router.post('/', watchlistController.createWatchlist);
router.get('/all', watchlistController.getWatchlist);
export default router;
