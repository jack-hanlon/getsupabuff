"use client";

import { useState, KeyboardEvent } from "react";
import { Send, Paperclip, Mic, X } from "lucide-react";
import { type Program } from "./ProgramCard";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
  context?: Program | null;
  onRemoveContext?: () => void;
}

export function ChatInput({
  onSendMessage,
  disabled = false,
  placeholder = "Ask about your workouts, nutrition, or fitness goals...",
  context,
  onRemoveContext,
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage("");
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);

    // Auto-resize textarea
    const textarea = e.target;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
  };

  return (
    <div className="bg-[#242424] border-t border-slate-800 p-4">
      {/* Context chip */}
      {context && (
        <div className="mb-3">
          <div className="inline-flex items-center space-x-2 bg-[#006239] text-white px-3 py-2 rounded-full text-sm">
            <span className="font-medium">{context.title}</span>
            <button
              onClick={onRemoveContext}
              className="p-1 hover:bg-[#004d2a] rounded-full transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}
      
      <div className="flex items-end space-x-3">
        {/* Attachment button */}
        <button
          className="p-2 text-slate-400 hover:text-white hover:bg-[#2E2E2E] rounded-lg transition-colors flex-shrink-0"
          disabled={disabled}
        >
          <Paperclip className="w-5 h-5" />
        </button>

        {/* Text input */}
        <div className="flex-1 relative">
          <textarea
            value={message}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className="w-full bg-[#2E2E2E] text-white placeholder-slate-400 rounded-2xl px-4 py-3 pr-12 resize-none focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent border border-slate-700 text-sm"
            style={{ minHeight: "44px", maxHeight: "120px" }}
          />

          {/* Voice input button */}
          <button
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-slate-400 hover:text-white transition-colors"
            disabled={disabled}
          >
            <Mic className="w-4 h-4" />
          </button>
        </div>

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={disabled || !message.trim()}
          className="p-3 bg-[#006239] hover:bg-gray-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-2xl transition-colors flex-shrink-0"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
