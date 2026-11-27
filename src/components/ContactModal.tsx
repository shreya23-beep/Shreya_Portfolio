import React, { useState } from 'react';
import { X, Send, Mail, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolio';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('SWE / AI Internship Inquiry - Shreya S');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#B85D19', '#5C4132', '#D3BBA3'],
    });
    setTimeout(() => {
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(
        `From: ${senderName} (${senderEmail})\n\n${message}`
      )}`;
      window.open(mailtoUrl, '_blank');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in font-sans">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#FFFFFF] border border-[#D3BBA3] shadow-warm-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F8F5EC] border-b border-[#D3BBA3]/60">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-[#B85D19]" />
            <h3 className="font-serif font-medium text-base text-[#413E3D]">Message Shreya S</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#7D6F65] hover:text-[#413E3D] hover:bg-[#F3E5D8] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-serif font-medium text-[#413E3D]">Message Dispatched</h4>
            <p className="text-xs text-[#5C4132] leading-relaxed font-sans">
              Opening your default email client to deliver your note to{' '}
              <span className="text-[#B85D19] font-semibold">{PERSONAL_INFO.email}</span>. Shreya will
              respond promptly!
            </p>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-[#B85D19] text-[#FFFFFF] text-xs font-mono"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs font-sans bg-[#FAF8EE]">
            <div>
              <label className="block text-[#5C4132] font-medium mb-1">Your Name / Organization:</label>
              <input
                required
                type="text"
                placeholder="e.g. Alex Mercer"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#D3BBA3] text-[#413E3D] focus:outline-none focus:border-[#B85D19]"
              />
            </div>

            <div>
              <label className="block text-[#5C4132] font-medium mb-1">Your Email Address:</label>
              <input
                required
                type="email"
                placeholder="recruiter@company.com"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#D3BBA3] text-[#413E3D] focus:outline-none focus:border-[#B85D19]"
              />
            </div>

            <div>
              <label className="block text-[#5C4132] font-medium mb-1">Subject:</label>
              <input
                required
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#D3BBA3] text-[#413E3D] focus:outline-none focus:border-[#B85D19]"
              />
            </div>

            <div>
              <label className="block text-[#5C4132] font-medium mb-1">Message:</label>
              <textarea
                required
                rows={4}
                placeholder="Hi Shreya, I reviewed your work on Veridex AI and training at Samsung R&D and would like to discuss..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#D3BBA3] text-[#413E3D] focus:outline-none focus:border-[#B85D19]"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-[11px] text-[#7D6F65]">
                To: <span className="text-[#B85D19] font-medium">{PERSONAL_INFO.email}</span>
              </span>
              <button
                type="submit"
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#B85D19] hover:bg-[#A0522D] text-[#FFFFFF] font-semibold transition-all shadow-warm-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
