import express from 'express';
import { addTitlesController, getTopTitlesController } from '../controllers/titleController.js';

const router = express.Router();

router.post('/', addTitlesController);
router.get('/top', getTopTitlesController)

export default router;
