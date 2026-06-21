const { GoogleGenerativeAI } = require('@google/generative-ai');

function createGeminiProvider(apiKey) {
  const client = new GoogleGenerativeAI(apiKey);

  async function generateImage(prompt) {
    const model = client.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent(prompt);
    return result?.response?.text?.() || null;
  }

  return { generateImage };
}

module.exports = { createGeminiProvider };
