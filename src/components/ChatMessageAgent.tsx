import { Bot } from "lucide-react";

interface ChatMessageAgentProps {
  message: string;
  timestamp: Date;
  isTyping?: boolean;
}

export function ChatMessageAgent({
  message,
  timestamp,
  isTyping = false,
}: ChatMessageAgentProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  if (isTyping) {
    return (
      <div className="flex justify-start mb-4">
        <div className="max-w-xs lg:max-w-md">
          <div className="flex items-center space-x-2 mb-1">
            <div className="w-4 h-4 rounded-full bg-[#006239] flex items-center justify-center flex-shrink-0">
              <Bot className="w-2.5 h-2.5 text-white" />
            </div>
            <span className="text-xs text-slate-400">SupbaBuff AI</span>
          </div>
          <div className="bg-[#2E2E2E] text-white rounded-2xl rounded-bl-md px-4 py-3">
            <div className="flex space-x-1">
              <div
                className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              />
              <div
                className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              />
              <div
                className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start mb-4">
      <div className="max-w-xs lg:max-w-md">
        <div className="flex items-center space-x-2 mb-1">
          <div className="w-4 h-4 rounded-full bg-[#006239] flex items-center justify-center flex-shrink-0">
            <Bot className="w-2.5 h-2.5 text-white" />
          </div>
          <span className="text-xs text-slate-400">SupaBuff AI</span>
          <span className="text-xs text-slate-400">
            {formatTime(timestamp)}
          </span>
        </div>
        <div className="bg-[#2E2E2E] text-white rounded-2xl rounded-bl-md px-4 py-3">
          <p className="text-sm whitespace-pre-wrap">{message}</p>
        </div>
      </div>
    </div>
  );
}
