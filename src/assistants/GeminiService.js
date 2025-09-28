import { GoogleGenAI } from '@google/genai';

export class GeminiService {
  constructor(apiKey) {
    this.ai = new GoogleGenAI({ apiKey });
  }

  async generateContent(prompt, model = 'gemini-2.0-flash') {
    try {
      const result = await this.ai.models.generateContent({
        model,
        contents: prompt,
      });
      return result?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    } catch (error) {
      console.error('GeminiService error:', error);
      throw error;
    }
  }

  async *streamContent(prompt, model = 'gemini-2.0-flash') {
    try {
      const stream = await this.ai.models.generateContentStream({
        model,
        contents: prompt,
      });
      for await (const chunk of stream) {
        const text = chunk?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
        yield text;
      }
    } catch (error) {
      console.error('GeminiService stream error:', error);
      throw error;
    }
  }
}
