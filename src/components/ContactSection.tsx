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
      <div className="flex items-center gap-3 mb-4">
        <span className="px-3 py-1 font-mono text-xs font-black bg-[#9810FA] text-black border-2 border-white uppercase tracking-widest shadow-neo-white">
          // 06. INITIATE CONTACT
        </span>
      </div>

      <div className="mb-14 text-center md:text-left">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-tight">
          LET'S BUILD SOMETHING <br className="hidden md:inline" />
          <span className="text-black bg-[#9810FA] px-3 py-0.5 border-2 border-white shadow-neo-white">REMARKABLE</span> TOGETHER.
        </h2>
        <p className="text-zinc-300 font-mono text-sm sm:text-base mt-3 max-w-2xl">
          Whether you're looking for a passionate Software Engineering intern, a full-stack engineer, or an AI collaborator—my inbox is always open.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Direct Links & Info */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick Copy Email Card */}
          <div className="p-6 sm:p-8 bg-[#0c0b16] border-3 border-white shadow-neo-white relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#9810FA] border-2 border-white flex items-center justify-center text-black">
                <Mail className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <div className="text-xs font-mono font-black text-[#E5DBB2] uppercase">// DIRECT EMAIL</div>
                <div className="text-sm sm:text-base font-bold text-white font-mono">{personalInfo.email}</div>
              </div>
            </div>

            <button
              onClick={handleCopyEmail}
              className="neo-btn w-full flex items-center justify-center gap-2 py-3 bg-[#1E1A4D] hover:bg-[#282363] text-white text-xs sm:text-sm font-mono font-black border-2 border-[#E5DBB2] shadow-neo-beige uppercase"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400 stroke-[2.5]" />
                  <span className="text-emerald-400">COPIED TO CLIPBOARD!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#E5DBB2] stroke-[2.5]" />
                  <span>CLICK TO COPY EMAIL</span>
                </>
              )}
            </button>
          </div>

          {/* Social Links Matrix */}
          <div className="p-6 bg-[#0c0b16] border-3 border-[#3B3663] shadow-neo-indigo space-y-3">
            <div className="text-xs font-mono font-black text-[#9810FA] uppercase tracking-wider mb-2">
              // CONNECT & CHANNELS
            </div>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn flex items-center justify-between p-3.5 bg-[#121024] hover:bg-[#1E1A4D] border-2 border-white text-white transition-all shadow-neo-white"
            >
              <div className="flex items-center gap-3">
                <GithubIcon className="w-5 h-5 text-white" />
                <div>
                  <div className="text-xs font-mono font-black text-white uppercase">GitHub</div>
                  <div className="text-[11px] text-zinc-300 font-mono">Explore open source repositories</div>
                </div>
              </div>
              <span className="text-sm font-mono font-black text-[#9810FA]">→</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn flex items-center justify-between p-3.5 bg-[#121024] hover:bg-[#1E1A4D] border-2 border-[#38BDF8] text-white transition-all shadow-neo-cyan"
            >
              <div className="flex items-center gap-3">
                <LinkedinIcon className="w-5 h-5 text-[#38BDF8]" />
                <div>
                  <div className="text-xs font-mono font-black text-white uppercase">LinkedIn</div>
                  <div className="text-[11px] text-zinc-300 font-mono">Professional network & updates</div>
                </div>
              </div>
              <span className="text-sm font-mono font-black text-[#38BDF8]">→</span>
            </a>

            <div className="p-3.5 bg-[#121024] border-2 border-[#27273A] flex items-center gap-3 text-zinc-300 text-xs font-mono font-bold">
              <MapPin className="w-4 h-4 text-[#9810FA] stroke-[2.5]" />
              <span>Based in Indonesia • Open to Remote Worldwide</span>
            </div>
          </div>

        </div>

        {/* Right Column: Neobrutalist Terminal Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 bg-[#0c0b16] border-3 border-white shadow-neo-purple-lg relative">
            
            {/* Terminal Chrome Bar */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b-2 border-white/20">
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 bg-red-500 border border-black"></div>
                <div className="w-3.5 h-3.5 bg-yellow-500 border border-black"></div>
                <div className="w-3.5 h-3.5 bg-green-500 border border-black"></div>
                <span className="ml-2 font-mono text-xs font-bold text-white">contact_protocol.sh</span>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5 bg-black px-2 py-0.5 border border-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                ONLINE
              </span>
            </div>

            {sentSuccess ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-16 h-16 bg-emerald-400 border-2 border-white text-black flex items-center justify-center mx-auto shadow-neo-white">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="text-xl font-black text-white font-display uppercase">DISPATCH INITIALIZED!</h3>
                <p className="text-sm font-mono text-zinc-300 max-w-sm mx-auto">
                  Opening your default mail client with formatted details. Raihan will respond as soon as possible!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-white mb-1.5 uppercase">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-[#121024] border-2 border-white text-white font-mono text-sm focus:outline-none focus:bg-[#1E1A4D] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-white mb-1.5 uppercase">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-[#121024] border-2 border-white text-white font-mono text-sm focus:outline-none focus:bg-[#1E1A4D] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-white mb-1.5 uppercase">
                    SUBJECT / TOPIC
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineering Role / Project Proposal"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 bg-[#121024] border-2 border-white text-white font-mono text-sm focus:outline-none focus:bg-[#1E1A4D] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-white mb-1.5 uppercase">
                    YOUR MESSAGE *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your project, timeline, or position requirements..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 bg-[#121024] border-2 border-white text-white font-mono text-sm focus:outline-none focus:bg-[#1E1A4D] transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="neo-btn w-full py-4 bg-[#9810FA] hover:bg-[#B04BFF] text-black text-sm font-display font-black tracking-wider flex items-center justify-center gap-2 border-3 border-white shadow-neo-white uppercase"
                >
                  <Send className="w-4 h-4 stroke-[2.5]" />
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
