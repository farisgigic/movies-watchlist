import * as titleService from '../services/titleService.js';

export const addTitlesController = async (req, res) => {
    try {
        const { titles } = req.body;

        const result = await titleService.processTitles(titles);

        return res.status(200).json(result);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: 'Server error',
            message: error.message
        });
    }
};


export const getTopTitlesController = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const titles = await titleService.getTopTitles(limit);
        res.status(200).json(titles);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error', message: error.message });
    }
};