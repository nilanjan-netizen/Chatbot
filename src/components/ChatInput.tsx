import React, { useState, KeyboardEvent, useRef, useEffect } from 'react';
import { Send, Loader2, Paperclip } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, disabled, isLoading }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  return (
    <div className="border-t border-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="relative flex items-end gap-3">
          <div className="flex-1 relative">
            <div className="relative flex items-end bg-white border border-gray-300 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500">
              <button className="p-3 text-gray-400 hover:text-gray-600 transition-colors duration-200">
                <Paperclip className="w-5 h-5" />
              </button>
              
              <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message Gemini..."
                disabled={disabled}
                rows={1}
                className="flex-1 px-0 py-3 border-0 resize-none focus:outline-none focus:ring-0 text-gray-900 placeholder-gray-500 bg-transparent max-h-32 min-h-[24px]"
                style={{ lineHeight: '1.5' }}
              />
              
              <button
                onClick={handleSubmit}
                disabled={!message.trim() || disabled || isLoading}
                className="p-3 text-gray-400 hover:text-white hover:bg-blue-600 disabled:text-gray-300 disabled:hover:text-gray-300 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-all duration-200 rounded-full m-1"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-center mt-2">
          <p className="text-xs text-gray-500 text-center">
            Gemini can make mistakes. Consider checking important information.
          </p>
        </div>
      </div>
    </div>
  );
};