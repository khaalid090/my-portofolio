import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACT_INFO, CV_INFO } from '../data/portfolio';

interface ContactSectionProps {
  prefilledProject: string | null;
  onClearPrefill: () => void;
}

interface SavedInquiry {
  name: string;
  email: string;
  message: string;
  sentAt: string;
}

const STORAGE_KEY = 'khalid_portfolio_last_inquiry';

export function ContactSection({ prefilledProject, onClearPrefill }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [lastInquiry, setLastInquiry] = useState<SavedInquiry | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedInquiry) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!prefilledProject) return;
    setMessage(
      `Hello Khalid,\n\nI would like to request a walkthrough or live demo of ${prefilledProject} and discuss a potential project or collaboration.`
    );
    setSubmitted(false);
    onClearPrefill();
  }, [prefilledProject, onClearPrefill]);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const record: SavedInquiry = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      sentAt: new Date().toLocaleString(),
    };
    setLastInquiry(record);
    setSubmitted(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name.trim() || 'Prospective Client'}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    `Hello Khalid, my name is ${name.trim() || 'Website Visitor'} (${email.trim() || 'email not provided'}).\n\n${message.trim()}`
  )}`;

  return (
    <section id="contact" className="bg-light-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Direct Details Column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-medium uppercase tracking-wider text-light-secondary">
              Get In Touch
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] sm:text-[34px] sm:leading-[40px] lg:text-[36px] lg:leading-[44px] font-medium tracking-tight text-light-on-surface">
              Let’s Discuss Your Next Project
            </h2>
            <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">
              I welcome opportunities to collaborate on web platforms, mobile apps, and custom
              business systems. Reach out to walk through my work or discuss a role.
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-5 border-t border-light-outline-variant">
            <div className="flex items-center justify-between gap-3">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-3 text-light-on-surface hover:text-light-secondary transition-colors duration-150 min-w-0"
              >
                <span className="w-10 h-10 shrink-0 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center">
                  <Mail className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-xs text-light-on-surface-variant">
                    Email
                  </span>
                  <span className="font-body text-[15px] truncate">{CONTACT_INFO.email}</span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-champagne-gold transition-colors cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-light-secondary" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3">
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-light-on-surface hover:text-light-secondary transition-colors duration-150 min-w-0"
              >
                <span className="w-10 h-10 shrink-0 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center">
                  <Phone className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-xs text-light-on-surface-variant">
                    Phone / WhatsApp
                  </span>
                  <span className="font-body text-[15px] tabular-nums">
                    {CONTACT_INFO.whatsappDisplay}
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.whatsappDisplay, 'phone')}
                aria-label="Copy WhatsApp number"
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-champagne-gold transition-colors cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-light-secondary" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-label text-xs font-medium text-light-on-surface hover:border-champagne-gold transition-colors duration-150 whitespace-nowrap"
              >
                <span>GitHub (@khaalid090)</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-champagne-soft border border-champagne-gold rounded-sm font-label text-xs font-medium text-light-secondary hover:bg-champagne-soft/80 transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Direct WhatsApp</span>
              </a>
              <a
                href={CV_INFO.url}
                download={CV_INFO.downloadName}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-label text-xs font-medium text-light-on-surface hover:border-champagne-gold transition-colors duration-150 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
            <p className="font-body text-xs text-light-on-surface-variant">
              Based in {CONTACT_INFO.location}
            </p>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 sm:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-label text-xs font-medium text-light-on-surface">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Management / Hiring Lead"
                  className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant/75 border border-light-outline-variant rounded-sm font-body text-[15px] focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-label text-xs font-medium text-light-on-surface">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder={CONTACT_INFO.email}
                    className="w-full pl-10 pr-3.5 py-2.5 bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant/75 border border-light-outline-variant rounded-sm font-body text-[15px] focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-label text-xs font-medium text-light-on-surface">
                Message
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Share interview availability or questions about my projects..."
                className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant/75 border border-light-outline-variant rounded-sm font-body text-[15px] focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none resize-y"
              />
            </label>

            {submitted && (
              <div className="p-4 bg-champagne-soft/75 border border-champagne-gold rounded-sm flex flex-col gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="font-body text-sm text-light-on-surface">
                    Thank you — your inquiry is prepared and ready to deliver via email or WhatsApp.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-light-primary text-light-on-primary text-xs font-medium rounded-sm hover:bg-light-primary-container transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant text-xs font-medium rounded-sm hover:border-champagne-gold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              {lastInquiry && !submitted ? (
                <span className="font-body text-xs text-light-on-surface-variant">
                  Last prepared inquiry saved on {lastInquiry.sentAt}
                </span>
              ) : (
                <span className="font-body text-xs text-light-on-surface-variant">
                  Prepare your message, then choose email or WhatsApp.
                </span>
              )}

              <button
                type="submit"
                className="ml-auto shrink-0 inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-light-primary text-light-on-primary rounded-sm border border-light-primary font-label text-sm font-medium hover:bg-light-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Prepare Inquiry</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
