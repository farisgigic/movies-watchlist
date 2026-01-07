import db from '../models/index.js';
const { Title } = db;

export const processTitles = async (titlesArray) => {
    if (!titlesArray || !Array.isArray(titlesArray) || titlesArray.length === 0) {
        throw new Error('Poslan prazan array naslova na backend');
    }

    for (let t of titlesArray) {
        t = t.trim();
        if (!t) continue;

        const [row, created] = await Title.findOrCreate({
            where: { title: t },
            default: { count: 1 }
        });
        if (!created) {
            //povecaj broj koliko ih ima
            await Title.increment('count', { by: 1, where: { title: t } });
        }
    }

    return { message: 'Titles processed successfully' };
};

export const getTopTitles = async (limit = 10) => {
    return await Title.findAll({
        order: [['count', 'DESC']],
        limit
    });
};
