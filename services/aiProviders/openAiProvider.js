const { OpenAI } = require('openai');

function createOpenAiProvider(apiKey) {
  const client = new OpenAI({ apiKey });

  async function generateImage(prompt) {
    const response = await client.images.generate({ model: 'gpt-4o-mini', prompt });
    return response?.data?.[0]?.url || null;
  }

  return { generateImage };
}

module.exports = { createOpenAiProvider };
