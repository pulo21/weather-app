import express from 'express';
import {
  getWeatherByCity,
  getWeatherByCoords,
  getSearchHistory,
  clearSearchHistory,
} from '../controllers/weatherController.js';

const router = express.Router();

router.get('/city/:city', getWeatherByCity);
router.get('/coords', getWeatherByCoords);
router.get('/history', getSearchHistory);
router.delete('/history', clearSearchHistory);

export default router;