import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { personalData } from '../data/personalData';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [mailtoLaunched, setMailtoLaunched] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (mailtoLaunched) setMailtoLaunched(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Functional mailto fallback (no fake backend submission)
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${form.subject.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );

    window.location.href = `mailto:${personalData.email}?subject=${subject}&body=${body}`;
    setMailtoLaunched(true);
  };

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-3xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-sky-400">
            08 // Get In Touch
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Have an Idea? <span className="text-gradient-brand">Let&apos;s Build Something Great.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Open to Full Stack Developer, Python Developer, and Frontend Engineering roles,
            internships, and collaborative software projects.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-panel glass-panel-hover flex items-center justify-between gap-3 rounded-2xl p-5">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${personalData.email}`}
                    className="block truncate text-sm font-medium text-white hover:text-sky-300"
                  >
                    {personalData.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue('email', personalData.email)}
                aria-label="Copy email address"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:border-sky-400/50 hover:text-white cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-panel glass-panel-hover flex items-center justify-between gap-3 rounded-2xl p-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Phone
                  </p>
                  <a
                    href={`tel:${personalData.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-medium text-white hover:text-cyan-300"
                  >
                    {personalData.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue('phone', personalData.phone)}
                aria-label="Copy phone number"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/50 hover:text-white cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-medium text-white">{personalData.location}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3.5 pt-1">
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover flex items-center justify-center gap-2 rounded-2xl py-4 text-xs font-semibold text-slate-100 hover:text-sky-300"
              >
                <Linkedin className="h-4 w-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover flex items-center justify-center gap-2 rounded-2xl py-4 text-xs font-semibold text-slate-100 hover:text-violet-300"
              >
                <Github className="h-4 w-4 text-violet-400" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form (Validated Mailto Launcher) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs font-medium text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-[#060911] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors ${
                      errors.name
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-slate-800 focus:border-sky-500'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs font-medium text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={`w-full rounded-xl border bg-[#060911] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors ${
                      errors.email
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-slate-800 focus:border-sky-500'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Software Engineer Opportunity / Project Collaboration"
                  className={`w-full rounded-xl border bg-[#060911] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors ${
                    errors.subject
                      ? 'border-rose-500/70 focus:border-rose-400'
                      : 'border-slate-800 focus:border-sky-500'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project, or opportunity..."
                  className={`w-full resize-y rounded-xl border bg-[#060911] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors ${
                    errors.message
                      ? 'border-rose-500/70 focus:border-rose-400'
                      : 'border-slate-800 focus:border-sky-500'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              {mailtoLaunched && (
                <div className="rounded-xl border border-sky-500/35 bg-sky-500/10 p-3.5 text-xs leading-relaxed text-sky-200">
                  Your default email application has been opened with a pre-filled draft to{' '}
                  <span className="font-mono font-semibold">{personalData.email}</span>. If your
                  device doesn&apos;t have a mail client configured, please copy the email address
                  on the left to reach out directly.
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="font-mono text-[11px] text-slate-500">
                  Opens your email client directly via mailto:
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(59,130,246,0.55)] transition-all hover:brightness-110 active:scale-[0.98] cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
