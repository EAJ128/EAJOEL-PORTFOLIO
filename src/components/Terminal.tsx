import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal, Send, X, ArrowRight, CornerDownLeft, Sparkles, RefreshCw } from 'lucide-react';
import { TerminalLog } from '../types';
import { PERSONAL_INFO, PROJECTS } from '../data';

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TerminalConsole({ isOpen, onClose }: TerminalProps) {
  const [commandInput, setCommandInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [logs, setLogs] = useState<TerminalLog[]>([]);
  const terminalBottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize console with a neat boot screen
  useEffect(() => {
    if (logs.length === 0) {
      const bootSequence: TerminalLog[] = [
        {
          output: `ABISHEK_JOEL_SHELL [Version 1.4.2-stable]`,
          type: 'system',
          timestamp: new Date().toLocaleTimeString()
        },
        {
          output: `(c) ${new Date().getFullYear()} Abishek Joel. Core engine operational.`,
          type: 'system',
          timestamp: new Date().toLocaleTimeString()
        },
        {
          output: `Type 'help' to retrieve a list of executable full-stack queries.`,
          type: 'success',
          timestamp: new Date().toLocaleTimeString()
        }
      ];
      setLogs(bootSequence);
    }
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isOpen]);

  // Focus input on mount or toggle
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = commandInput.trim().toLowerCase();
    if (!cmd) return;

    // Save to history
    setCommandHistory(prev => [commandInput, ...prev]);
    setHistoryIndex(-1);

    // Create prompt log
    const newPromptLog: TerminalLog = {
      input: commandInput,
      output: '',
      type: 'input',
      timestamp: new Date().toLocaleTimeString()
    };

    let responseOutput: React.ReactNode | string = '';
    let responseType: 'system' | 'success' | 'error' = 'system';

    // Parse commands
    switch (cmd) {
      case 'help':
      case 'commands':
      case '?':
        responseOutput = (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-zinc-300 font-mono text-xs">
            <div><span className="text-blue-400 font-semibold">about</span> - Biography & aspirations</div>
            <div><span className="text-blue-400 font-semibold">skills</span> - Full-stack tech proficiency breakdown</div>
            <div><span className="text-blue-400 font-semibold">projects</span> - Showcase of featured repositories</div>
            <div><span className="text-blue-400 font-semibold">contact</span> - Links & physical locations</div>
            <div><span className="text-blue-400 font-semibold">clear</span> - Flush logs & output screen</div>
            <div><span className="text-blue-400 font-semibold">npm start</span> - Launch developer simulation server</div>
            <div><span className="text-blue-400 font-semibold">resume</span> - Display credentials & degree statistics</div>
            <div><span className="text-blue-400 font-semibold">exit</span> - Minimize the developer console</div>
          </div>
        );
        responseType = 'success';
        break;

      case 'about':
        responseOutput = (
          <div className="text-zinc-300 font-mono text-xs space-y-1.5 leading-relaxed">
            <p className="text-zinc-100 font-semibold text-sm">AJ_DEVELOPER_PROFILE_V1.0</p>
            <p className="text-zinc-400">---</p>
            <p><span className="text-zinc-400">Identity:</span> {PERSONAL_INFO.name}</p>
            <p><span className="text-zinc-400">Focus:</span> {PERSONAL_INFO.title}</p>
            <p><span className="text-zinc-400">Core Mission:</span> {PERSONAL_INFO.tagline}</p>
            <p><span className="text-zinc-400">Experience:</span> Worked on optimizing query pathways, caching microservices with Redis, building clean layouts using React and Framer Motion.</p>
          </div>
        );
        break;

      case 'skills':
        responseOutput = (
          <div className="space-y-2 font-mono text-xs text-zinc-300">
            <p className="text-zinc-100 font-semibold">TECHNICAL_STACK_AUDIT:</p>
            <div className="space-y-1.5">
              <div>
                <span className="text-blue-400 font-semibold">React & TypeScript:</span> [█████████████████░] 92%
              </div>
              <div>
                <span className="text-blue-400 font-semibold">Node.js & Express:</span> [████████████████░░] 89%
              </div>
              <div>
                <span className="text-blue-400 font-semibold">Tailwind CSS:</span> [█████████████████░] 95%
              </div>
              <div>
                <span className="text-blue-400 font-semibold">PostgreSQL & DBs:</span>  [██████████████░░░░] 85%
              </div>
              <div>
                <span className="text-blue-400 font-semibold">Docker & Tooling:</span>  [████████████░░░░░░] 78%
              </div>
            </div>
            <p className="text-zinc-500 text-[10px] italic">Audited live from portfolio schema. Level values represent hands-on project confidence.</p>
          </div>
        );
        responseType = 'success';
        break;

      case 'projects':
        responseOutput = (
          <div className="space-y-3 font-mono text-xs text-zinc-300">
            <p className="text-zinc-100 font-semibold">HOSTED_REPOSITORIES ({PROJECTS.length}):</p>
            {PROJECTS.map((p, idx) => (
              <div key={p.id} className="border-l-2 border-zinc-800 pl-3 py-1 space-y-1">
                <p className="font-semibold text-blue-400">[{idx + 1}] {p.title}</p>
                <p className="text-zinc-400 text-[11px]">{p.description}</p>
                <p className="text-[10px] text-zinc-500">Tags: {p.tags.join(', ')}</p>
                <p className="text-[10px] text-violet-400">GitHub: {p.githubUrl}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        responseOutput = (
          <div className="space-y-1.5 font-mono text-xs text-zinc-300">
            <p className="text-zinc-100 font-semibold">NETWORK_INTERFACES:</p>
            <p><span className="text-zinc-400">Email:</span> <a href={`mailto:${PERSONAL_INFO.email}`} className="text-blue-400 hover:underline">{PERSONAL_INFO.email}</a></p>
            <p><span className="text-zinc-400">LinkedIn:</span> <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">{PERSONAL_INFO.linkedin}</a></p>
            <p><span className="text-zinc-400">GitHub:</span> <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">{PERSONAL_INFO.github}</a></p>
            <p><span className="text-zinc-400">Physical Node:</span> {PERSONAL_INFO.location}</p>
          </div>
        );
        responseType = 'success';
        break;

      case 'resume':
        responseOutput = (
          <div className="space-y-2 font-mono text-xs text-zinc-300">
            <p className="text-zinc-100 font-semibold">ACADEMIC_&_PROFESSIONAL_SUMMARY:</p>
            <div className="border-l-2 border-emerald-500/50 pl-3 space-y-1">
              <p className="font-semibold text-emerald-400">Degree Focus:</p>
              <p>{PERSONAL_INFO.education[0].degree}</p>
              <p className="text-zinc-400 text-[11px]">{PERSONAL_INFO.education[0].institution} | {PERSONAL_INFO.education[0].period}</p>
              <p className="text-emerald-400 font-semibold">Grade Score: {PERSONAL_INFO.education[0].grade}</p>
            </div>
            <p className="text-zinc-500 text-[10px]">Type &apos;contact&apos; or scroll to Resume section to download the formatted PDF.</p>
          </div>
        );
        break;

      case 'clear':
        setLogs([]);
        setCommandInput('');
        return;

      case 'exit':
        onClose();
        setCommandInput('');
        return;

      case 'npm start':
      case 'node run':
      case 'node start':
        responseOutput = (
          <div className="space-y-1 font-mono text-xs text-emerald-400">
            <p className="text-zinc-400 font-semibold">Launching simulated express microservice...</p>
            <p>&gt; node server.ts</p>
            <p className="text-zinc-500">[nodemon] 3.1.0 - watching extensions: ts,json</p>
            <p className="text-zinc-500">[nodemon] starting `tsx server.ts`</p>
            <p className="text-zinc-200">🚀 Express server instance initialized successfully on PORT: 3000</p>
            <p className="text-zinc-200">📦 Connected to local Database engine (MongoDB/Mongoose Cluster)</p>
            <p className="text-zinc-200">⚡ Redis In-Memory caching layers synced: (Latency &lt; 1ms)</p>
            <p className="text-cyan-400 font-bold">&gt;&gt; Live status: Ready for full stack operations!</p>
          </div>
        );
        responseType = 'success';
        break;

      default:
        responseOutput = `Command not recognized: '${commandInput}'. Type 'help' to review eligible instructions.`;
        responseType = 'error';
    }

    setLogs(prev => [
      ...prev,
      newPromptLog,
      {
        output: responseOutput,
        type: responseType,
        timestamp: new Date().toLocaleTimeString()
      }
    ]);

    setCommandInput('');
  };

  // Listen to keyboard up/down arrows for command history traversal
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      
      const nextIndex = historyIndex + 1;
      if (nextIndex < commandHistory.length) {
        setHistoryIndex(nextIndex);
        setCommandInput(commandHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = historyIndex - 1;
      if (nextIndex >= 0) {
        setHistoryIndex(nextIndex);
        setCommandInput(commandHistory[nextIndex]);
      } else {
        setHistoryIndex(-1);
        setCommandInput('');
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="dev-terminal-container"
      className="fixed bottom-6 right-6 w-full max-w-xl z-50 px-4 md:px-0"
    >
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        className="glass overflow-hidden shadow-2xl"
        id="dev-terminal"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between bg-slate-900/80 px-4 py-2.5 border-b border-white/5">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-blue-400" />
            <span className="font-mono text-xs font-semibold text-zinc-300">Abishek Shell (AJ_SH)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                setLogs([
                  {
                    output: 'Terminal refreshed. Command history preserved.',
                    type: 'system',
                    timestamp: new Date().toLocaleTimeString()
                  }
                ]);
              }}
              className="p-1 rounded hover:bg-white/5 text-zinc-400 hover:text-blue-400 transition-colors cursor-pointer"
              title="Reset Terminal"
              id="terminal-reset"
            >
              <RefreshCw size={12} />
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded hover:bg-white/5 text-zinc-400 hover:text-rose-400 transition-colors cursor-pointer"
              title="Close Terminal"
              id="terminal-close"
            >
              <X size={13} />
            </button>
          </div>
        </div>

        {/* Terminal Logs Viewport */}
        <div 
          className="h-80 overflow-y-auto p-4 space-y-3 font-mono text-xs scrollbar-thin select-text"
          id="terminal-logs-viewport"
        >
          {logs.map((log, idx) => {
            if (log.type === 'input') {
              return (
                <div key={idx} className="flex items-start gap-1.5 text-zinc-300">
                  <span className="text-blue-400 font-bold">abishek-joel:~#</span>
                  <span>{log.input}</span>
                </div>
              );
            }

            const textColors = {
              system: 'text-zinc-400',
              success: 'text-emerald-400',
              error: 'text-rose-400'
            };

            return (
              <div key={idx} className={`leading-relaxed ${textColors[log.type]}`}>
                {typeof log.output === 'string' ? <p>{log.output}</p> : log.output}
              </div>
            );
          })}
          <div ref={terminalBottomRef} />
        </div>

        {/* Command Input Form */}
        <form 
          onSubmit={handleCommandSubmit}
          className="flex items-center gap-2 bg-slate-900/60 px-4 py-2.5 border-t border-white/5"
          id="terminal-form"
        >
          <span className="font-mono text-xs text-blue-400 font-bold select-none">abishek-joel:~#</span>
          <input
            ref={inputRef}
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help' or commands..."
            className="flex-1 bg-transparent border-none outline-none text-zinc-100 font-mono text-xs placeholder-zinc-600 focus:ring-0"
            id="terminal-input"
          />
          <button
            type="submit"
            className="p-1 rounded text-zinc-400 hover:text-blue-400 transition-all focus:outline-none cursor-pointer"
            id="terminal-submit-btn"
          >
            <CornerDownLeft size={14} />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
