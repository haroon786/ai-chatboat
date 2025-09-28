// AnthropicService.js
import { Anthropic } from "@anthropic-ai/sdk";

export class AnthropicService {
    constructor(apiKey) {
      this.client = new Anthropic({
        apiKey,
        dangerouslyAllowBrowser: true
      });
  }

  async *streamContent(messages, model = "claude-3-opus-20240229") {
    // Anthropic expects a single user message, not an array
    const systemPrompt = messages.find(m => m.role === "system")?.content || "";
    const userPrompt = messages.find(m => m.role === "user")?.content || "";
    const stream = await this.client.messages.stream({
      model,
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        { role: "user", content: userPrompt }
      ]
    });
    for await (const event of stream) {
      if (event.type === "content_block_delta") {
        yield event.delta.text;
      }
    }
  }
}
