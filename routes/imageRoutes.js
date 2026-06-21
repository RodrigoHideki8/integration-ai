const express = require('express');
const { generateImage } = require('../controllers/imageController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();
router.post('/gerar', authenticate, generateImage);

module.exports = router;
