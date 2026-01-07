import db from '../models/index.js';

export const createWatchlist = async (titles) => {
    if (!Array.isArray(titles) || titles.length === 0) {
        throw new Error('Prazan array naslova poslan na backend');
    }

    const watchlist = await db.Watchlist.create({ titles });
    return watchlist;
};

export const getWatchlist = async () => {
    const result = await db.Watchlist.findAll();
    return result;
}