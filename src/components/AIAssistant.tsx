import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, Loader2, Minimize2, CornerDownLeft } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILLS } from '../data';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      text: "Hi there! I am Abishek's AI assistant twin. Ask me anything about his full-stack skills, college academic grades, or portfolio projects!",
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const quickPrompts = [
    "What databases does he use?",
    "Tell me about DevFlow",
    "Is he available for work?",
    "What is his GPA?"
  ];

  const getAIResponse = (query: string): string => {
    const q = query.toLowerCase();

    // 1. Database and Backend query
    if (q.includes('database') || q.includes('postgres') || q.includes('mongo') || q.includes('sql') || q.includes('redis')) {
      return "Abishek is experienced with relational and non-relational databases. He frequently uses PostgreSQL with Prisma ORM and Mongoose with MongoDB. He also configures Redis as a speed layer to handle high-performance caching.";
    }

    // 2. DevFlow project
    if (q.includes('devflow') || q.includes('community')) {
      const devflow = PROJECTS.find(p => p.id === 'devflow');
      return `DevFlow is one of Abishek's major fullstack creations. It is a developer QA platform styled with dark glassmorphism. It uses Express and MongoDB on the backend, React on the frontend, and features custom AI answering flows, JWT authentication, and user reputation metrics. Response latency is optimized under ~120ms.`;
    }

    // 3. Availability for work
    if (q.includes('job') || q.includes('work') || q.includes('role') || q.includes('hiring') || q.includes('available')) {
      return "Yes! Abishek Joel E is actively seeking Full Stack Developer roles. He is excited to contribute to robust backend APIs, secure systems, and responsive layouts. You can contact him directly at eaj281@gmail.com.";
    }

    // 4. GPA/Academic qualifications
    if (q.includes('gpa') || q.includes('cgpa') || q.includes('college') || q.includes('education') || q.includes('degree')) {
      return `Abishek is studying Computer Science & Engineering under Anna University, expecting to graduate in 2025. He has maintained an impressive CGPA score of 8.5/10.`;
    }

    // 5. Skills
    if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('frontend') || q.includes('backend')) {
      return "Abishek's main stack features React (18/19), TypeScript, Tailwind CSS v4, Node.js, and Express.js. He also builds configurations with Git, Docker, and Firebase. You can inspect his visual Skills section on the portfolio.";
    }

    // 6. Resume
    if (q.includes('resume') || q.includes('cv') || q.includes('download')) {
      return "You can download his formatted professional resume by scrolling down to the CV section and clicking the 'Download Resume' action button. It will instantly compile a clean text export!";
    }

    // Default Fallback
    return "That's a great question! Abishek has built dynamic websites using Node.js, React, and MongoDB, and is passionate about clean software architectures. For specific career queries, feel free to drop a line to eaj281@gmail.com!";
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      text: textToSend,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking and typing latency
    setTimeout(() => {
      const aiReplyText = getAIResponse(textToSend);
      const aiMsg: Message = {
        id: Math.random().toString(),
        text: aiReplyText,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div id="ai-twin-assistant-container" className="fixed bottom-6 left-6 z-50">
      
      {/* Dynamic launcher button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`p-3.5 rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-all ${
          isOpen
            ? 'glass text-zinc-100'
            : 'bg-gradient-to-tr from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold shadow-lg shadow-blue-500/10'
        }`}
        id="ai-assistant-toggle"
      >
        {isOpen ? <Minimize2 size={20} /> : <MessageSquare size={20} />}
      </motion.button>

      {/* Chat window panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="absolute bottom-16 left-0 w-[310px] sm:w-[350px] h-[450px] glass overflow-hidden flex flex-col"
            id="ai-assistant-window"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-60" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-display font-bold text-xs text-zinc-200 uppercase tracking-wide">Abishek&apos;s AI Twin</span>
                  <span className="font-mono text-[9px] text-zinc-500">Autonomous Portfolio Bot</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded hover:bg-white/5 text-zinc-400 hover:text-rose-400 transition-colors cursor-pointer"
                id="ai-assistant-close"
              >
                <X size={14} />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin select-text text-left">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                  id={`ai-message-${msg.id}`}
                >
                  <div
                    className={`px-3 py-2.5 rounded-xl font-sans text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-blue-950/40 text-blue-200 border border-blue-500/35 rounded-tr-none backdrop-blur-md'
                        : 'bg-slate-900/80 text-zinc-200 border border-white/5 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="font-mono text-[8px] text-slate-500 mt-1">{msg.timestamp}</span>
                </div>
              ))}

              {/* Typing simulation */}
              {isTyping && (
                <div className="flex items-center gap-2 mr-auto bg-slate-900/80 border border-white/5 px-3 py-2 rounded-xl rounded-tl-none">
                  <Loader2 size={12} className="animate-spin text-blue-400" />
                  <span className="font-mono text-[10px] text-zinc-500">AI twin is compiling thoughts...</span>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Quick Prompts shortcuts */}
            {messages.length < 3 && !isTyping && (
              <div className="px-4 py-2 border-t border-white/5 flex flex-wrap gap-1.5" id="ai-assistant-quick-prompts">
                {quickPrompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => handleSendMessage(p)}
                    className="px-2 py-1 rounded bg-slate-900/50 border border-white/5 text-slate-400 hover:text-blue-400 font-sans text-[10px] transition-all cursor-pointer text-left"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Input Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="px-4 py-3 bg-slate-900/60 border-t border-white/5 flex items-center gap-2"
              id="ai-assistant-form"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Abishek's skills..."
                className="flex-1 bg-slate-950/70 border border-white/5 rounded-lg px-3 py-1.5 font-sans text-xs text-zinc-200 placeholder-zinc-700 outline-none focus:border-blue-500/50"
                id="ai-assistant-input"
              />
              <button
                type="submit"
                className="p-1.5 rounded bg-gradient-to-tr from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white transition-all cursor-pointer shadow"
                id="ai-assistant-send-btn"
              >
                <Send size={12} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
