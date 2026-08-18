import React, { useState } from 'react';
import { Mail, Copy, Check, Send, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#9810FA', '#E5DBB2', '#34D399'],
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;

    // Form direct mailto composition
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${subject || 'New Collaboration'}`
    )}&body=${encodeURIComponent(
      `Hi Raihan,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailtoUrl;

    setSentSuccess(true);
    confetti({
      particleCount: 70,
      spread: 90,
      colors: ['#9810FA', '#38BDF8', '#E5DBB2'],
    });

    setTimeout(() => {
      setSentSuccess(false);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#9810FA]/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs font-bold text-[#9810FA] tracking-widest uppercase">// 06. INITIATE CONTACT</span>
        <div className="h-px w-16 bg-[#9810FA]/40"></div>
      </div>

      <div className="mb-14 text-center md:text-left">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-tight">
          LET'S BUILD SOMETHING <br className="hidden md:inline" />
          <span className="text-[#9810FA]">REMARKABLE</span> TOGETHER.
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base mt-3 max-w-2xl">
          Whether you're looking for a passionate Software Engineering intern, a full-stack engineer, or an AI collaborator—my inbox is always open.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Direct Links & Info */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick Copy Email Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0c0b16] border border-[#27273A] glow-card relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#1E1A4D] border border-[#3B3663] flex items-center justify-center text-[#9810FA]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono text-zinc-400">DIRECT EMAIL</div>
                <div className="text-sm sm:text-base font-bold text-white font-mono">{personalInfo.email}</div>
              </div>
            </div>

            <button
              onClick={handleCopyEmail}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#1E1A4D] hover:bg-[#282363] text-white text-xs sm:text-sm font-mono font-bold border border-[#3B3663] transition-all hover:border-[#9810FA]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Email Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#E5DBB2]" />
                  <span>Click to Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Social Links Matrix */}
          <div className="p-6 rounded-3xl bg-[#0c0b16] border border-[#27273A] space-y-3">
            <div className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
              // CONNECT & CHANNELS
            </div>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#121024] hover:bg-[#1E1A4D] border border-[#27273A] text-zinc-300 hover:text-white transition-all group"
            >
              <div className="flex items-center gap-3">
                <GithubIcon className="w-5 h-5 text-white" />
                <div>
                  <div className="text-xs font-mono font-bold text-white">GitHub</div>
                  <div className="text-[11px] text-zinc-400">Explore open source repositories</div>
                </div>
              </div>
              <span className="text-xs font-mono text-[#9810FA] group-hover:translate-x-1 transition-transform">→</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#121024] hover:bg-[#1E1A4D] border border-[#27273A] text-zinc-300 hover:text-white transition-all group"
            >
              <div className="flex items-center gap-3">
                <LinkedinIcon className="w-5 h-5 text-[#38BDF8]" />
                <div>
                  <div className="text-xs font-mono font-bold text-white">LinkedIn</div>
                  <div className="text-[11px] text-zinc-400">Professional network & updates</div>
                </div>
              </div>
              <span className="text-xs font-mono text-[#9810FA] group-hover:translate-x-1 transition-transform">→</span>
            </a>

            <div className="p-3.5 rounded-xl bg-[#121024] border border-[#27273A] flex items-center gap-3 text-zinc-400 text-xs font-mono">
              <MapPin className="w-4 h-4 text-[#9810FA]" />
              <span>Based in Indonesia • Open to Remote Worldwide</span>
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Terminal Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0c0b16] border border-[#27273A] shadow-2xl relative glow-card">
            
            {/* Terminal Chrome Bar */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                <span className="ml-2 font-mono text-xs text-zinc-400">contact_protocol.sh</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                ONLINE
              </span>
            </div>

            {sentSuccess ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white font-mono">Message Dispatch Initialized!</h3>
                <p className="text-sm text-zinc-300 max-w-sm mx-auto">
                  Opening your default mail client with formatted details. Raihan will respond as soon as possible!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-zinc-300 mb-1.5">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#121024] border border-[#27273A] text-white text-sm focus:outline-none focus:border-[#9810FA] focus:ring-1 focus:ring-[#9810FA] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-300 mb-1.5">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#121024] border border-[#27273A] text-white text-sm focus:outline-none focus:border-[#9810FA] focus:ring-1 focus:ring-[#9810FA] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1.5">
                    SUBJECT / TOPIC
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineering Role / Project Proposal"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#121024] border border-[#27273A] text-white text-sm focus:outline-none focus:border-[#9810FA] focus:ring-1 focus:ring-[#9810FA] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-300 mb-1.5">
                    YOUR MESSAGE *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your project, timeline, or position requirements..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#121024] border border-[#27273A] text-white text-sm focus:outline-none focus:border-[#9810FA] focus:ring-1 focus:ring-[#9810FA] transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#9810FA] hover:bg-[#a825ff] text-white text-sm font-mono font-bold tracking-wider flex items-center justify-center gap-2 glow-primary transition-all hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Send className="w-4 h-4" />
                  <span>TRANSMIT MESSAGE NOW</span>
                </button>
              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
};
