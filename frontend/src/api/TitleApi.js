import API from './ApiInstance';

export const addTitles = (titles) => { return API.post('/titles', { titles }) };
export const getTitles = (titles) => { return API.get('/titles/top') };