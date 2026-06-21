const { gerarImagem } = require('../services/aiService');
const { validateGenerateImageRequest } = require('../validators/imageValidator');

async function generateImage(req, res, next) {
  const validationError = validateGenerateImageRequest(req.body);
  if (validationError) {
    return res.status(400).json({ success: false, error: validationError });
  }

  const { prompt, provider } = req.body;

  try {
    const url = await gerarImagem(prompt, provider);
    return res.json({ success: true, url });
  } catch (error) {
    return next(error);
  }
}

module.exports = { generateImage };
