const availableProviders = ['openai', 'gemini'];

function validateGenerateImageRequest(body) {
  if (!body || typeof body !== 'object') {
    return 'Payload inválido';
  }

  if (!body.prompt || typeof body.prompt !== 'string') {
    return 'O campo prompt é obrigatório e deve ser texto';
  }

  if (body.provider && !availableProviders.includes(body.provider.toLowerCase())) {
    return `Provedor inválido. Use: ${availableProviders.join(', ')}`;
  }

  return null;
}

module.exports = { validateGenerateImageRequest };
