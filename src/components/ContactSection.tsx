import { useState, useEffect } from 'react';
import {
  Send,
  AlertTriangle,
  Copy,
  Check,
  Loader2,
  Mail,
  ExternalLink,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { CONTACT_EMAIL } from '../data/portfolioData';
import {
  inspectInputPayload,
  checkSubmissionRateLimit,
  recordSubmissionAttempt,
} from '../utils/securityFirewall';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'success'; text: string }
  | { type: 'activation'; text: string }
  | { type: 'error'; text: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const COOLDOWN_SECONDS = 15;
const RATE_LIMIT_KEY = 'azmeer_vertex_contact_rl';

function stripControlChars(value: string, preserveNewlines = false): string {
  const pattern = preserveNewlines
    ? /[\u0000-\u0009\u000B-\u001F\u007F]/g
    : /[\u0000-\u001F\u007F]/g;
  return value.replace(pattern, '').trim();
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [lastPayload, setLastPayload] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => {
      setCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = stripControlChars(name);
    const trimmedEmail = stripControlChars(email);
    const trimmedMessage = stripControlChars(message, true);

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    } else if (trimmedName.length > 120) {
      nextErrors.name = 'Name must be 120 characters or fewer.';
    } else {
      const nameCheck = inspectInputPayload(trimmedName);
      if (!nameCheck.allowed) {
        nextErrors.name = nameCheck.reason;
      }
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    } else if (trimmedEmail.length > 160) {
      nextErrors.email = 'Email must be 160 characters or fewer.';
    } else {
      const emailCheck = inspectInputPayload(trimmedEmail);
      if (!emailCheck.allowed) {
        nextErrors.email = emailCheck.reason;
      }
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message =
        'Please describe your project or message (at least 10 characters).';
    } else if (trimmedMessage.length > 5000) {
      nextErrors.message = 'Message must be 5,000 characters or fewer.';
    } else {
      const msgCheck = inspectInputPayload(trimmedMessage);
      if (!msgCheck.allowed) {
        nextErrors.message = msgCheck.reason;
      }
    }

    return nextErrors;
  };

  const buildFallbackLinks = (payload = { name, email, message }) => {
    const safeName = payload.name.trim() || 'Portfolio Visitor';
    const safeEmail = payload.email.trim();
    const safeMessage = payload.message.trim();
    const subject = `Project Inquiry from ${safeName}`;
    const body = `Name: ${safeName}\nEmail: ${safeEmail}\n\nProject / Message:\n${safeMessage}`;

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      CONTACT_EMAIL
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    return { mailtoUrl, gmailUrl, formatted: body };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (cooldown > 0) return;

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: 'idle' });
      return;
    }

    // Silent drop if hidden spam trap field is filled by a bot
    if (honeypot.trim().length > 0) {
      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been received.',
      });
      setName('');
      setEmail('');
      setMessage('');
      return;
    }

    const rateCheck = checkSubmissionRateLimit(RATE_LIMIT_KEY, 3, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      setStatus({
        type: 'error',
        text: `Too many requests in a short time. Please wait ${Math.ceil(
          rateCheck.retryAfterSeconds / 60
        )} minute(s) before trying again, or use Open Gmail.`,
      });
      return;
    }

    const payload = {
      name: stripControlChars(name).slice(0, 120),
      email: stripControlChars(email).slice(0, 160),
      message: stripControlChars(message, true).slice(0, 5000),
    };
    setLastPayload(payload);
    setIsSubmitting(true);
    setStatus({ type: 'idle' });
    recordSubmissionAttempt(RATE_LIMIT_KEY, 10 * 60 * 1000);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          message: payload.message,
          _subject: `AZMEER VERTEX — New Inquiry from ${payload.name}`,
          _replyto: payload.email,
          _template: 'table',
          _captcha: 'false',
          _honey: '',
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isSuccess =
        response.ok &&
        data !== null &&
        (data.success === true || data.success === 'true');

      if (isSuccess) {
        setStatus({
          type: 'success',
          text: `Your message has been sent directly to ${CONTACT_EMAIL}. Thank you for reaching out!`,
        });
        setName('');
        setEmail('');
        setMessage('');
        setCooldown(COOLDOWN_SECONDS);
        return;
      }

      const rawServerMessage =
        data && typeof data.message === 'string'
          ? stripControlChars(data.message).slice(0, 240)
          : '';
      const needsActivation = /activat|confirm|verify/i.test(rawServerMessage);

      if (needsActivation) {
        setStatus({
          type: 'activation',
          text: `One-time verification needed: An activation email has been sent to ${CONTACT_EMAIL}. Open Gmail and click "Activate Form" once — after that, every message will arrive directly in your inbox.`,
        });
        return;
      }

      setStatus({
        type: 'error',
        text:
          rawServerMessage ||
          'Could not send the message automatically right now. You can send it directly using Gmail or copy the message below.',
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error while connecting to the mail service. Please check your connection or use the Direct Gmail button below.',
      });
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleCopyMessage = async () => {
    const activePayload = lastPayload.message ? lastPayload : { name, email, message };
    const { formatted } = buildFallbackLinks(activePayload);
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const fallbackPayload = lastPayload.message ? lastPayload : { name, email, message };
  const { gmailUrl, mailtoUrl } = buildFallbackLinks(fallbackPayload);
  const directGmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_EMAIL
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 lg:py-24 bg-[#070709] border-t border-white/5"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <h2
                id="contact-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance"
              >
                Let&apos;s Build Something{' '}
                <span className="text-[#E50920]">Great Together.</span>
              </h2>
            </div>

            <p className="text-base leading-relaxed text-zinc-300">
              Have an idea, collaboration, or project you want built? Enter your
              name, email, and work details in the form — messages are delivered
              directly to my Gmail inbox.
            </p>

            {/* Direct Gmail Contact Card */}
            <div className="chamfer-sm glass-panel p-5 border border-white/10 space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <Mail className="w-4 h-4 text-[#E50920] shrink-0" />
                <span>Direct Gmail Delivery</span>
              </div>

              <p className="font-mono text-sm text-zinc-100 break-all">
                {CONTACT_EMAIL}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={directGmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#E50920] rounded-md hover:bg-[#c8071b] transition-colors whitespace-nowrap"
                >
                  <span>Open Gmail</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-200 bg-white/[0.05] border border-white/15 rounded-md hover:text-white hover:border-[#E50920]/60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E50920]" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#E50920]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-2 pt-2 border-t border-white/10 text-xs text-zinc-400 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-[#E50920] shrink-0 mt-0.5" />
                <span>
                  On the very first submission, check Gmail for a one-time
                  FormSubmit activation link and click Activate once.
                </span>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="chamfer-card glass-panel-crimson p-6 sm:p-8 space-y-5"
            >
              {/* Hidden honeypot field against automated spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="_honey"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'contact-name-error' : undefined
                    }
                    className={`w-full px-4 py-3 text-sm text-white bg-[#050505] border rounded-md transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-[#ff4d5e]'
                        : 'border-white/15 focus:border-[#E50920]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#ff5c6c]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={160}
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    className={`w-full px-4 py-3 text-sm text-white bg-[#050505] border rounded-md transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-[#ff4d5e]'
                        : 'border-white/15 focus:border-[#E50920]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#ff5c6c]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-zinc-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={5000}
                  placeholder="Tell me about the work, idea, or project you need done..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  className={`w-full px-4 py-3 text-sm text-white bg-[#050505] border rounded-md transition-colors focus:outline-none resize-y ${
                    errors.message
                      ? 'border-[#ff4d5e]'
                      : 'border-white/15 focus:border-[#E50920]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-[#ff5c6c]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button & Privacy Notice */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting || cooldown > 0}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#E50920] to-[#B00618] rounded-md shadow-[0_0_22px_rgba(229,9,32,0.4)] hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : cooldown > 0 ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Sent (Wait {cooldown}s)</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
                <p className="text-xs text-zinc-400">
                  Sent directly to reply to your inquiry. Not stored in any site database.
                </p>
              </div>

              {/* Success State */}
              {status.type === 'success' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-md bg-emerald-950/40 border border-emerald-500/45 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs sm:text-sm">
                    <p className="font-semibold text-white">Message Sent</p>
                    <p className="text-zinc-200 leading-relaxed">
                      {status.text}
                    </p>
                  </div>
                </div>
              )}

              {/* One-Time Activation State */}
              {status.type === 'activation' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-md bg-[#1a0f08] border border-amber-500/50 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-xs sm:text-sm">
                      <p className="font-semibold text-white">
                        One-Time Gmail Activation Required
                      </p>
                      <p className="text-zinc-200 leading-relaxed">
                        {status.text}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#E50920] rounded-md hover:bg-[#c8071b] transition-colors"
                    >
                      <span>Send via Gmail Now</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-white/[0.06] border border-white/15 rounded-md hover:border-[#E50920] transition-colors cursor-pointer"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#E50920]" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#E50920]" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Error State with Direct Gmail & Mailto Fallbacks */}
              {status.type === 'error' && (
                <div
                  role="alert"
                  className="p-4 rounded-md bg-[#1a0a0d] border border-[#E50920]/60 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-[#E50920] shrink-0 mt-0.5" />
                    <div className="space-y-1 text-xs sm:text-sm">
                      <p className="font-semibold text-white">
                        Unable to Send Automatically
                      </p>
                      <p className="text-zinc-300 leading-relaxed">
                        {status.text}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#E50920] rounded-md hover:bg-[#c8071b] transition-colors"
                    >
                      <span>Send in Gmail</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-white/[0.06] border border-white/15 rounded-md hover:border-[#E50920] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#E50920]" />
                      <span>Open Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-white/[0.06] border border-white/15 rounded-md hover:border-[#E50920] transition-colors cursor-pointer"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#E50920]" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#E50920]" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
