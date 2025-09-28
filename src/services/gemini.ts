export interface ChatMessage {
  id: string;
  message: string;
  isUser: boolean;
  timestamp: Date;
}

export class GeminiService {
  private apiKey: string;
  private baseUrl =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * Send messages to Gemini API and receive response
   * @param messages Array of ChatMessage
   * @returns Response text from Gemini
   */
  async sendMessage(messages: ChatMessage[]): Promise<string> {
    if (!this.apiKey) throw new Error('API key is required');
    if (!messages || messages.length === 0) throw new Error('Messages array is empty');

    // Build conversation array in Gemini format
    const conversation = messages.map((msg) => ({
      role: msg.isUser ? 'user' : 'assistant',
      content: [{ type: 'text', text: msg.message }],
    }));

    // Ensure latest message is from user
    const latestMessage = messages[messages.length - 1];
    if (!latestMessage.isUser)
      throw new Error('Latest message must be from user');

    try {
      const body = {
        messages: conversation.slice(-10), // send last 10 messages
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 2048,
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_HIGH_ONLY' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_HIGH_ONLY' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_HIGH_ONLY' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_HIGH_ONLY' },
        ],
      };

      console.log('Request body:', JSON.stringify(body, null, 2));

      const response = await fetch(`${this.baseUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: { message: 'Unknown error' } }));
        throw new Error(error.error?.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log('API response:', JSON.stringify(data, null, 2));

      if (!data.candidates || data.candidates.length === 0)
        throw new Error('No response generated');

      const candidate = data.candidates[0];

      if (candidate.finishReason === 'SAFETY')
        return 'Response blocked due to safety concerns';

      return candidate.content?.[0]?.text || 'No response received';
    } catch (error) {
      if (error instanceof Error) throw error;
      throw new Error('Failed to send message');
    }
  }

  /**
   * Update the API key at runtime
   * @param apiKey New API key
   */
  updateApiKey(apiKey: string) {
    this.apiKey = apiKey;
  }
}
