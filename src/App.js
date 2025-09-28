
import './App.css';
import Chat from './components/chat.js';
import { useState,useEffect } from 'react';
import Controls from './components/controls.js';
import { GeminiService } from './assistants/GeminiService.js';
import { DeepSeekService } from './assistants/DeepSeekService.js';
import { OpenAIService } from './assistants/OpenAIService.js';
import { AnthropicService } from './assistants/AnthropicService.js';
import Loader from './utils/Loader.js';

function App() {
  const [message, setMessage] = useState([]);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState('light');
  const [service, setService] = useState('gemini'); // 'gemini', 'deepseek', 'openai', 'anthropic'

  // API keys from env
  const genAIKey = process.env.REACT_APP_GEMINI_API_KEY;
  const deepSeekKey = process.env.REACT_APP_DEEPSEEK_API_KEY;
  const openAIKey = process.env.REACT_APP_OPENAI_API_KEY;
  const anthropicKey = process.env.REACT_APP_ANTHROPIC_API_KEY;

  // Service instances
  const services = {
    gemini: new GeminiService(genAIKey),
    deepseek: new DeepSeekService(deepSeekKey),
    openai: new OpenAIService(openAIKey),
    anthropic: new AnthropicService(anthropicKey)
  };

  // Unified streaming handler
  const submitHandle = async (content) => {
    setMessage(prevMessages => [
      ...prevMessages,
      { role: "user", content },
      { role: "bot", content: "" }
    ]);
    setLoading(true);
    let botMsg = "";
    try {
      // Prepare input for each service
      let stream;
      if (service === 'gemini') {
        stream = services.gemini.streamContent(content);
      } else if (service === 'deepseek') {
        // DeepSeek expects messages array
        const messages = [
          { role: "user", content }
        ];
        stream = services.deepseek.streamContent(messages);
      } else if (service === 'openai') {
        // OpenAI expects messages array
        const messages = [
          { role: "user", content }
        ];
        stream = services.openai.streamContent(messages);
      } else if (service === 'anthropic') {
        // Anthropic expects messages array
        const messages = [
          { role: "user", content }
        ];
        stream = services.anthropic.streamContent(messages);
      }
      for await (const chunk of stream) {
        botMsg += chunk;
        setMessage(prevMessages => {
          const updated = [...prevMessages];
          updated[updated.length - 1] = { role: "bot", content: botMsg };
          return updated;
        });
      }
    } catch (error) {
      setMessage(prevMessages => [
        ...prevMessages,
        { role: "bot", content: `Sorry, I couldn't get a response from ${service}. Please try again later.` }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Set color-scheme on document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  return (
    <div className={`App theme-${theme}`}>
      <header className="Header">
        <img className="Logo" src="/chat-bot.png" />
        <h2 className="Title">AI Chatbot</h2>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
          <button className="theme-toggle-btn" onClick={() => setTheme('light')} disabled={theme === 'light'}>
            🌞 Light
          </button>
          <button className="theme-toggle-btn" onClick={() => setTheme('dark')} disabled={theme === 'dark'}>
            🌙 Dark
          </button>
          <select value={service} onChange={e => setService(e.target.value)} style={{ marginLeft: '16px', padding: '6px', borderRadius: '8px' }}>
            <option value="gemini">Gemini</option>
            <option value="deepseek">DeepSeek</option>
            <option value="openai">OpenAI</option>
            <option value="anthropic">Anthropic Claude</option>
          </select>
        </div>
      </header>
      <div className="ChatContainer">
        <Chat message={message} />
        {loading && <Loader />}
      </div>
      <Controls handleContentSubmit={submitHandle} />
    </div>
  );
}

export default App;
