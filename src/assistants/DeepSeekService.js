// DeepSeekService.js
import { OpenAI } from "openai";

export class DeepSeekService {
  constructor(apiKey) {
    this.openai = new OpenAI({
      apiKey,
      baseURL: "https://api.deepseek.com",
      dangerouslyAllowBrowser: true
    });
  }

  async *streamContent(messages, model = "deepseek-chat") {
    const validMessages = messages.map(msg => ({
      role: msg.role,
      content: msg.content
    }));
    const response = await this.openai.chat.completions.create({
      model: model,
      messages: validMessages,
      stream: true
    });
    if (response[Symbol.asyncIterator]) {
      for await (const chunk of response) {
        if (chunk.choices && chunk.choices[0] && chunk.choices[0].delta && chunk.choices[0].delta.content) {
          yield chunk.choices[0].delta.content;
        }
      }
    }
  }
}
