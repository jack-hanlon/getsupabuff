"use client";

import { useState, useEffect, useRef } from "react";
import { ChatMessageUser } from "./ChatMessageUser";
import { ChatMessageAgent } from "./ChatMessageAgent";
import { ChatInput } from "./ChatInput";
import { type Program } from "./ProgramCard";
import { EEmailType, postSendEmail } from "@/app/api/proxima";

export interface ChatMessage {
  id: string;
  type: "user" | "agent";
  message: string;
  timestamp: Date;
}

interface ChatDialogProps {
  messages?: ChatMessage[];
  onSendMessage?: (message: string) => void;
  isTyping?: boolean;
  context?: Program | null;
  onRemoveContext?: () => void;
}

export function ChatDialog({
  messages = [],
  onSendMessage,
  isTyping = false,
  context,
  onRemoveContext,
}: ChatDialogProps) {
  const [localMessages, setLocalMessages] = useState<ChatMessage[]>(messages);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [localMessages, isTyping]);

  const handleSendMessage = (message: string) => {
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      type: "user",
      message,
      timestamp: new Date(),
    };

    setLocalMessages((prev) => [...prev, newMessage]);

    // Call the external handler if provided
    onSendMessage?.(message);

    // Simulate agent response with streaming (remove this in production)
    setTimeout(() => {
      const fullResponse = getSimulatedResponse(message);
      if (message.includes("@")){
        // Extract email from the message
        const emailMatch = message.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
        if (emailMatch) {
          const email = emailMatch[0];
          postSendEmail(email, "SupaBuff AI: You have a workout scheduled!", EEmailType.WORKOUT_TODAY);
        }
      }
      const words = fullResponse.split(' ');
      const agentMessageId = `agent-${Date.now()}`;
      
      // Create initial agent message with empty content
      const initialAgentMessage: ChatMessage = {
        id: agentMessageId,
        type: "agent",
        message: "",
        timestamp: new Date(),
      };
      
      setLocalMessages((prev) => [...prev, initialAgentMessage]);
      
      // Stream words one by one
      words.forEach((word, index) => {
        setTimeout(() => {
          setLocalMessages((prev) => 
            prev.map((msg) => 
              msg.id === agentMessageId 
                ? { ...msg, message: msg.message + (index > 0 ? ' ' : '') + word }
                : msg
            )
          );
        }, index * 100); // 100ms delay between words
      });
    }, 1500);
  };

  // Simulated responses for development (remove in production)
  const getSimulatedResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();

    if (message.includes("workout") || message.includes("exercise")) {
      return "I can help you with your workout planning! Based on your calendar, I see you have no training sessions scheduled. Would you like me to suggest modifications or help you plan your next workout?";
    } else if (
      message.includes("nutrition") ||
      message.includes("diet") ||
      message.includes("food")
    ) {
      return "Nutrition is crucial for your fitness goals! I can help you plan meals that complement your training schedule. What are your current nutrition goals?";
    } else if (message.includes("rest") || message.includes("recovery")) {
      return "Recovery is just as important as training! I notice you have rest days built into your schedule. Are you getting enough sleep and managing stress well?";
    } else if (message.includes("progress") || message.includes("results")) {
      return "Tracking progress is key to success! I can help you analyze your workout data and suggest ways to optimize your training for better results.";
    } else if (message.includes("yes")){
      return "Awesome! What's your email?";
    } else if (message.includes("@")){
      return "Sweet! I'll email you when you have a workout scheduled.";
    }
     else {
      return "Done! I've added `Reddit PPL` to your calendar Start Date: Saturday, October 4th, 2025 Time: 8:00 PM – 9:00 PM Repeats: Monday, Wednesday, Friday for 6 weeks Reminder: before each session `Youre all set to crush your workouts`! Would you like me to email you when you have a workout scheduled?";
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-950">
      {/* Chat messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        {localMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 bg-[#006239] rounded-full flex items-center justify-center mb-4">
              <span className="text-white font-bold text-xl">⚡</span>
            </div>
            <h3 className="text-white text-lg font-semibold mb-2">
              Hi! I'm SupaBuff AI
            </h3>
            <p className="text-slate-400 text-sm max-w-xs">
              I'm here to help with your fitness journey. Ask me about workouts,
              nutrition, recovery, or anything else fitness-related!
            </p>
          </div>
        ) : (
          <>
            {localMessages.map((msg) =>
              msg.type === "user" ? (
                <ChatMessageUser
                  key={msg.id}
                  message={msg.message}
                  timestamp={msg.timestamp}
                />
              ) : (
                <ChatMessageAgent
                  key={msg.id}
                  message={msg.message}
                  timestamp={msg.timestamp}
                />
              )
            )}

            {/* Typing indicator */}
            {isTyping && (
              <ChatMessageAgent
                message=""
                timestamp={new Date()}
                isTyping={true}
              />
            )}
          </>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat input */}
      <ChatInput onSendMessage={handleSendMessage} context={context} onRemoveContext={onRemoveContext} />
    </div>
  );
}
