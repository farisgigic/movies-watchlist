import * as watchlistService from '../services/watchlistService.js';
import { bannedKeywords } from '../utils/blocklist.js';

export const createWatchlist = async (req, res) => {
    try {
        const { titles } = req.body;

        if (!titles || !Array.isArray(titles) || titles.length === 0) {
            return res.status(400).json({ error: 'Prazan array naslova poslan na backend' });
        }


        const foundBanned = titles.filter(title =>
            bannedKeywords.some(keyword =>
                title.toLowerCase().includes(keyword.toLowerCase())
            )
        );
        // console.log(foundBanned);
        // console.log(foundBanned.length);
        if (foundBanned.length > 0) {
            return res.status(400).json({
                message: 'Some titles are blocked due to licesing restrictions.'
            });
        }

        const watchlist = await watchlistService.createWatchlist(titles);
        return res.status(201).json({
            message: 'Watchlist created successfully',
            data: watchlist
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error', message: error.message });
    }
};

export const getWatchlist = async (_, res) => {
    const result = await watchlistService.getWatchlist();
    return res.status(201).json({ data: result });
}

