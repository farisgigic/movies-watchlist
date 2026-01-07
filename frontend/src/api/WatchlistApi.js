import API from './ApiInstance';


export const saveWatchlistApi = (titles) => {
    return API.post('/watchlist', { titles });
};

export const getWatchlist = () => {
    return API.get('/watchlist/all');
};