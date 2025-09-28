import { OpenAI } from 'openai';

export class OpenAIService {
  constructor(apiKey) {
    this.openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });
  }

  async *streamContent(messages, model = 'gpt-4.1-mini') {
    const response = await this.openai.chat.completions.create({
      model,
      messages,
      stream: true
    });
    for await (const chunk of response) {
      if (chunk.choices?.[0]?.delta?.content) {
        yield chunk.choices[0].delta.content;
      }
    }
  }

  async generateChatCompletion(messages, model = 'gpt-4.1-mini') {
    try {
      const validMessages = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));
      const response = await this.openai.chat.completions.create({
        model,
        messages: [...validMessages],
      });
      return response?.choices?.[0]?.message?.content ?? '';
    } catch (error) {
      console.error('OpenAIService error:', error);
      throw error;
    }
  }
}
