import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Mail, MapPin, Phone, Github, Linkedin, CheckCircle, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface SentMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [error, setError] = useState('');
  const [localOutbox, setLocalOutbox] = useState<SentMessage[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    if (!name || !email || !message) {
      setError('Please provide a name, email address, and message content.');
      return;
    }

    setSending(true);

    // Simulate endpoint dispatch
    setTimeout(() => {
      setSending(false);
      setSentSuccess(true);

      const newMsg: SentMessage = {
        id: Math.random().toString(36).substring(2, 9),
        name,
        email,
        subject: subject || 'No Subject Specified',
        message,
        timestamp: new Date().toLocaleTimeString(),
      };

      setLocalOutbox((prev) => [newMsg, ...prev]);
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Auto clear alert
      setTimeout(() => setSentSuccess(false), 5000);
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 bg-[#020617] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="glow-orb orb-2 bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2" />

      <div className="max-w-[1200px] mx-auto px-10 relative z-10 flex justify-center">
        <div className="w-full">
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-16" id="contact-heading">
            <h2 className="font-mono text-xs text-blue-400 font-bold tracking-[0.3em] uppercase mb-2">Connect</h2>
            <h3 className="font-display font-bold text-3xl sm:text-4xl text-gradient tracking-tight">Get In Touch</h3>
            <p className="text-slate-400 font-sans text-xs sm:text-sm mt-3 font-light">
              Have a project description, recruitment opening, or internships? Drop a line directly into my outbox.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start" id="contact-layout-grid">
            {/* Left Column: Direct Credentials & Coordinates */}
            <div className="lg:col-span-5 space-y-8" id="contact-info-col">
              <div className="space-y-4">
                <p className="text-slate-400 font-sans text-xs sm:text-sm font-light leading-relaxed">
                  Feel free to connect via standard channels or dispatch message logs. I attempt to respond within 24 hours.
                </p>
              </div>

              {/* List coordinates blocks */}
              <div className="space-y-8" id="contact-detail-items">
                <div className="flex items-center gap-4 p-4 rounded-xl glass">
                  <div className="p-2.5 rounded-lg bg-slate-950 text-blue-400 border border-white/5">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-wide">Electronic Address</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-sans text-xs sm:text-sm text-zinc-200 hover:text-blue-400 transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl glass">
                  <div className="p-2.5 rounded-lg bg-slate-950 text-blue-400 border border-white/5">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-wide">Physical Node</p>
                    <p className="font-sans text-xs sm:text-sm text-zinc-200">{PERSONAL_INFO.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl glass">
                  <div className="p-2.5 rounded-lg bg-slate-950 text-blue-400 border border-white/5">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-wide">Phone Number</p>
                    <p className="font-sans text-xs sm:text-sm text-zinc-200">{PERSONAL_INFO.phone}</p>
                  </div>
                </div>
              </div>

              {/* Micro Links container */}
              <div className="space-y-3">
                <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-wide">Follow Developer</p>
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg glass text-zinc-400 hover:text-zinc-100 font-display text-xs transition-all"
                    id="contact-social-github-btn"
                  >
                    <Github size={14} />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg glass text-zinc-400 hover:text-zinc-100 font-display text-xs transition-all"
                    id="contact-social-linkedin-btn"
                  >
                    <Linkedin size={14} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </section>
  );
}

