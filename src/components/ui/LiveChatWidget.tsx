'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageBubble } from '@/components/chat/MessageBubble';
import { ChatInput } from '@/components/chat/ChatInput';
import { X, Send, MessageSquare } from 'lucide-react';

interface LiveChatWidgetProps {
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

export function LiveChatWidget({ 
  isOpen = false, 
  onOpenChange 
}: LiveChatWidgetProps = {}) {
  const [messages, setMessages] = useState<Array<{id: string; content: string; type: 'user' | 'agent'; timestamp: number}>>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [widgetIsOpen, setWidgetIsOpen] = useState(isOpen);

  // Toggle widget open/close
  const toggleWidget = () => {
    setWidgetIsOpen(!widgetIsOpen);
    onOpenChange?.(!widgetIsOpen);
  };

  // Handle sending message
  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: Math.random().toString(36).substr(2, 9),
      content: inputValue,
      type: 'user' as const,
      timestamp: Date.now()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate agent typing
    setIsTyping(true);
    
    // Simulate agent response after delay
    setTimeout(() => {
      const agentMessage = {
        id: Math.random().toString(36).substr(2, 9),
        content: "Thanks for reaching out! Our team will get back to you shortly. Is there anything specific you'd like to know about our services?",
        type: 'agent' as const,
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, agentMessage]);
      setIsTyping(false);
    }, 1500);
  };

  // Handle enter key
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Chat Toggle Button */}
      <motion.button
        onClick={toggleWidget}
        className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7047eb] to-[#00c6ff] flex items-center justify-center shadow-lg shadow-purple-500/20 hover:scale-105 transition-transform duration-300"
        initial={{ scale: 0.95 }}
        animate={{ scale: widgetIsOpen ? 0.9 : 1 }}
        exit={{ scale: 0.9 }}
      >
        <MessageSquare className="w-6 h-6 text-white" />
      </motion.button>

      {/* Chat Widget */}
      <motion.div
        initial={{ scale: 0, y: 20 }}
        animate={{ scale: widgetIsOpen ? 1 : 0, y: widgetIsOpen ? 0 : 20 }}
        exit={{ scale: 0, y: 20 }}
        className={`fixed bottom-20 right-4 z-50 ${widgetIsOpen ? 'block' : 'hidden'} w-[320px] h-[480px]`}
      >
        <div className="flex flex-col h-full bg-gradient-to-b from-[#030014] via-[#0a0618] to-[#030014]">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7047eb] to-[#00c6ff] flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Loud Live Support</h3>
                <p className="text-xs text-zinc-400">Online now</p>
              </div>
            </div>
            <button
              onClick={toggleWidget}
              className="p-1 rounded hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4 text-zinc-400 hover:text-white" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((message, index) => (
              <MessageBubble
                key={message.id}
                message={{
                  id: message.id,
                  content: message.content,
                  type: message.type,
                  timestamp: message.timestamp
                }}
                isLast={index === messages.length - 1}
              />
            ))}
            
            {/* Typing indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 text-zinc-500 text-sm">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                <span className="ml-2">Typing...</span>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="px-4 py-3 border-t border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-accent rounded-xl h-10 px-3"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="w-10 h-10 bg-gradient-to-br from-[#7047eb] to-[#00c6ff] rounded-full flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                <Send className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}