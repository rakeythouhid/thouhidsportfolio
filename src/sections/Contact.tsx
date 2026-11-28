import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { profileData } from '@/data/profile';
import { getEmailConfigStatus, sendContactEmail } from '@/utils/email';
import { cn } from '@/utils/cn';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const emailServiceStatus = getEmailConfigStatus();

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!data.email.trim() || !EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please include a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.emailPlaceholder);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');
    setStatusMessage('');

    try {
      await sendContactEmail({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setStatus('success');
      setStatusMessage(
        'Thank you for reaching out. Your message has been sent successfully.'
      );
      setValues(INITIAL_VALUES);
    } catch (error) {
      setStatus('error');
      if (
        error instanceof Error &&
        error.message === 'EMAILJS_NOT_CONFIGURED'
      ) {
        setStatusMessage(
          'Contact form delivery is not configured yet (missing EmailJS environment variables). Please connect via GitHub or LinkedIn in the meantime.'
        );
      } else {
        setStatusMessage(
          'Unable to send your message right now. Please try again shortly or reach out via LinkedIn or GitHub.'
        );
      }
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-[#25262B]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Contact"
            title="Get in Touch"
            description={profileData.contactPrompt}
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Left column: Direct links & email placeholder */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#25262B] bg-[#111318] p-6 sm:p-8">
              <div>
                <h3 className="text-lg font-semibold text-[#F5F5F7]">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Open to software engineering internships, collaborative
                  projects, and technical conversations.
                </p>

                <div className="mt-6 space-y-3.5">
                  <div className="rounded-xl border border-[#25262B] bg-[#08090B] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                        <Mail className="h-3.5 w-3.5 text-[#8B9DFF]" />
                        Email{' '}
                        {!profileData.isEmailConfigured && '(Placeholder)'}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 rounded-md border border-[#25262B] px-2 py-1 text-[11px] text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-[#8B9DFF]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="mt-2 break-all font-mono text-sm text-[#F5F5F7]">
                      {profileData.emailPlaceholder}
                    </p>
                    {!profileData.isEmailConfigured && (
                      <p className="mt-1 text-[11px] text-[#71717A]">
                        Update in src/data/profile.ts
                      </p>
                    )}
                  </div>

                  {profileData.socials.map((social) => {
                    const Icon =
                      social.label === 'GitHub' ? Github : Linkedin;
                    return (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[56px] items-center justify-between rounded-xl border border-[#25262B] bg-[#08090B] px-4 py-3 transition-colors hover:border-[#3A3D47]"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-4 w-4 text-[#8B9DFF]" />
                          <div>
                            <p className="text-sm font-medium text-[#F5F5F7]">
                              {social.label}
                            </p>
                            <p className="font-mono text-xs text-[#A1A1AA]">
                              {social.handle}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs text-[#8B9DFF]">
                          Visit →
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {!emailServiceStatus.configured && (
                <p className="mt-6 rounded-xl border border-[#25262B] bg-[#08090B]/70 p-3.5 text-xs leading-relaxed text-[#A1A1AA]">
                  EmailJS keys are configured via environment variables (
                  <code className="text-[#F5F5F7]">.env.example</code>) so no
                  private credentials are exposed in source code.
                </p>
              )}
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#25262B] bg-[#111318] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#F5F5F7]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className={cn(
                      'mt-2 w-full rounded-xl border bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:border-[#8B9DFF] focus:outline-none',
                      errors.name ? 'border-red-400/70' : 'border-[#25262B]'
                    )}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#F5F5F7]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@domain.com"
                    className={cn(
                      'mt-2 w-full rounded-xl border bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:border-[#8B9DFF] focus:outline-none',
                      errors.email ? 'border-red-400/70' : 'border-[#25262B]'
                    )}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#F5F5F7]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  placeholder="Internship opportunity, collaboration, or inquiry"
                  className={cn(
                    'mt-2 w-full rounded-xl border bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:border-[#8B9DFF] focus:outline-none',
                    errors.subject ? 'border-red-400/70' : 'border-[#25262B]'
                  )}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#F5F5F7]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  placeholder="Share a brief note about your opportunity, idea, or project..."
                  className={cn(
                    'mt-2 w-full resize-y rounded-xl border bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:border-[#8B9DFF] focus:outline-none',
                    errors.message ? 'border-red-400/70' : 'border-[#25262B]'
                  )}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-sm text-amber-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B9DFF] to-[#7488FF] px-6 py-3 text-sm font-semibold text-[#08090B] transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
