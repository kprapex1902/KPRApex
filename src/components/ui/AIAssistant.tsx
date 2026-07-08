"use client";

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLeadsStore } from '@/store/leadsStore';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const AIAssistant: React.FC = () => {
  const addLead = useLeadsStore((state) => state.addLead);

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Hello! I am the KPR Apex Intelligent Assistant. 🚀\n\nHow can I help you build your digital product today? Ask me about our services, project timelines, or enter your email for a callback.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue.trim();
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMessage: Message = {
      id: Math.random().toString(),
      sender: 'user',
      text: userText,
      timestamp: timeStr,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const aiResponseText = getAIResponse(userText);
      const aiMessage: Message = {
        id: Math.random().toString(),
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 850);
  };

  const getAIResponse = (input: string): string => {
    const text = input.toLowerCase();

    // Check for email submission
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const foundEmails = text.match(emailRegex);
    if (foundEmails && foundEmails.length > 0) {
      const email = foundEmails[0];
      
      addLead({
        name: 'AI Chat Client',
        email: email,
        phone: 'Captured via Chat',
        company: 'AI Assistant Capture',
        services: ['Consultation (AI Assist)'],
        timeline: 'Immediate',
        budget: 'N/A',
        estimatedCost: 'N/A',
        hours: 0,
        description: `Callback request captured via floating AI Assistant chatbot. Message content: "${input}"`,
      });

      return `Perfect! I've registered your email (${email}) for a priority callback. A lead engineer will contact you within 24 hours. Is there anything specific about your project you'd like them to know?`;
    }

    if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
      return "Hi there! Welcome to KPR Apex. How can we help you today? Ask me about our engineering services, budget estimates, or how we build products.";
    }

    if (text.includes('service') || text.includes('do you do') || text.includes('build') || text.includes('capability')) {
      return "We build premium end-to-end applications! Our capabilities include:\n\n1. 💻 Frontend Websites\n2. 🔌 Full Stack Websites\n3. 📊 Data Analysis Dashboards\n4. 🧠 AI ML Projects\n5. 🔬 Data Science Projects\n6. 📁 Interactive Presentations";
    }

    if (text.includes('price') || text.includes('cost') || text.includes('budget') || text.includes('how much')) {
      return "Our projects are custom-scoped based on 3 plans:\n\n• Basic Plan: from ₹25,000\n• Advanced Plan: from ₹75,000\n• Premium Plan (with Hosting): from ₹1,50,000\n\nYou can calculate an estimate and submit your project specs directly by visiting our Contact page!";
    }

    if (text.includes('time') || text.includes('duration') || text.includes('how long') || text.includes('schedule')) {
      return "Standard project delivery timelines are between 1 to 3 months depending on complexity. We support express development (<1 month) with speed premiums. We structure our milestones clearly: Discover, Design, Dev, and Launch.";
    }

    if (text.includes('contact') || text.includes('call') || text.includes('hire') || text.includes('meet') || text.includes('email') || text.includes('phone')) {
      return "We would love to talk! You can reach us directly at kprapex1902@gmail.com. Alternatively, write your email address in this chat and I will register it directly to our dashboard for a priority callback.";
    }

    if (text.includes('portfolio') || text.includes('work') || text.includes('case study') || text.includes('project')) {
      return "We have shipped products for startups, creators, and businesses, including Apex ERP platforms, AI dashboards, and luxurious e-commerce systems. Check out our dedicated Portfolio page!";
    }

    if (text.includes('who are you') || text.includes('kpr') || text.includes('about') || text.includes('company')) {
      return "KPR Apex is a high-end digital agency. We blend minimalistic luxury aesthetics with cutting-edge engineering (React, Next.js, data analysis dashboards, AI ML solutions) to build scalable digital headquarters.";
    }

    return "I appreciate that. We'd love to help you build that! Please type your email address here to have a lead engineer call you, or visit our Contact page to calculate a price in Rupees.";
  };

  return (
    <>
      {/* Floating Bubble */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Chatbot"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-brand-accent to-brand-secondary text-white flex items-center justify-center border-none cursor-pointer z-50 shadow-lg shadow-brand-secondary/40 hover:scale-105 active:scale-100 transition-all duration-200"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel fixed bottom-24 right-6 w-[380px] max-w-[calc(100vw-48px)] h-[500px] z-50 flex flex-col overflow-hidden rounded-3xl border border-border-primary shadow-2xl bg-bg-card/75"
          >
            {/* Header */}
            <div className="p-4 border-b border-border-primary flex items-center justify-between bg-brand-primary/5">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-bg-secondary border border-border-primary flex items-center justify-center text-brand-accent">
                    <Bot size={22} />
                  </div>
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-bg-card" />
                </div>
                <div>
                  <h4 className="text-[0.95rem] font-bold text-text-primary">Apex Intelligence</h4>
                  <div className="text-[0.72rem] text-text-muted flex items-center gap-1">
                    <Sparkles size={10} className="text-brand-accent" />
                    <span>Agent AI Active</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-text-secondary hover:text-text-primary cursor-pointer">
                <X size={18} />
              </button>
            </div>

            {/* Messages container */}
            <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-4">
              {messages.map((msg) => {
                const isAI = msg.sender === 'ai';
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-2 max-w-[85%] ${
                      isAI ? 'self-start' : 'self-end flex-row-reverse'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isAI ? 'bg-brand-accent/10 text-brand-accent' : 'bg-brand-secondary/10 text-brand-secondary'
                      }`}
                    >
                      {isAI ? <Bot size={14} /> : <User size={14} />}
                    </div>

                    <div>
                      <div
                        className={`p-3 text-[0.85rem] whitespace-pre-line ${
                          isAI
                            ? 'rounded-tr-xl rounded-b-xl bg-bg-secondary border border-border-primary text-text-primary'
                            : 'rounded-tl-xl rounded-b-xl bg-gradient-to-r from-brand-accent to-brand-secondary text-white'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <div className={`text-[0.7rem] text-text-muted mt-1 ${isAI ? 'text-left' : 'text-right'}`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input bar */}
            <form
              onSubmit={handleSend}
              className="p-3 border-t border-border-primary flex gap-2 bg-bg-primary"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about pricing or leave email..."
                className="flex-grow px-4 py-2.5 rounded-full border border-border-primary bg-bg-secondary text-text-primary text-[0.85rem] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-gradient-to-r from-brand-accent to-brand-secondary text-white flex items-center justify-center border-none cursor-pointer shadow-md hover:scale-105 transition-all duration-200"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
