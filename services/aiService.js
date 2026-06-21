const { createOpenAiProvider } = require('./aiProviders/openAiProvider');
const { createGeminiProvider } = require('./aiProviders/geminiProvider');
const { openAiApiKey, geminiApiKey } = require('../config/config');

const providers = {
  openai: createOpenAiProvider(openAiApiKey),
  gemini: createGeminiProvider(geminiApiKey),
};

async function gerarImagem(prompt, provider = 'openai') {
  const selectedProvider = providers[provider?.toLowerCase()] || providers.openai;
  const url = await selectedProvider.generateImage(prompt);

  if (!url) {
    const error = new Error('Falha ao gerar imagem');
    error.statusCode = 502;
    throw error;
  }

  return url;
}

module.exports = { gerarImagem };