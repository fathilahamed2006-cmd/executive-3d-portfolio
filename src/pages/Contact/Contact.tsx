import { useId, useState, type ChangeEvent, type FormEvent } from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { SocialLinks } from '../../components/common/SocialLinks';
import { useReveal } from '../../hooks/useReveal';
import { profile } from '../../data/profile';

interface Values { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Values, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'unconfigured';

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WHATSAPP_HREF = `https://wa.me/919944728838?text=${encodeURIComponent(
  'Hello Fathil, I visited your portfolio and would like to discuss a project with you.',
)}`;
const ENQUIRY_EMAIL_HREF = `mailto:${profile.email}?subject=${encodeURIComponent('Project Enquiry – Portfolio')}&body=${encodeURIComponent(
  'Hello Fathil,\n\nI visited your portfolio and would like to discuss a project with you. Please let me know a convenient time to connect.\n\nProject details:\n[Briefly describe your project, goals, and timeline]\n\nBest regards,\n[Your name]',
)}`;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Enter your name (at least 2 characters).';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.';
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject (at least 3 characters).';
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.';
  return e;
}

export default function Contact() {
  const root = useReveal<HTMLDivElement>();
  const uid = useId();
  const [values, setValues] = useState<Values>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof Values]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(
    `${values.message}\n\n— ${values.name} (${values.email})`,
  )}`;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    if ((new FormData(e.currentTarget).get('_gotcha') as string)?.length) return; // honeypot
    if (!ENDPOINT) return setStatus('unconfigured');

    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('sent');
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('failed');
    }
  };

  const field = (name: keyof Values, label: string, type = 'text', rows?: number) => {
    const id = `${uid}-${name}`;
    const err = errors[name];
    const common = {
      id, name, value: values[name], onChange, 'aria-invalid': !!err, 'aria-describedby': err ? `${id}-err` : undefined,
      required: true, autoComplete: name === 'name' ? 'name' : name === 'email' ? 'email' : 'off',
    };
    return (
      <div className="field">
        <label htmlFor={id}>{label}</label>
        {rows ? <textarea rows={rows} {...common} /> : <input type={type} {...common} />}
        {err && <p className="field__error" id={`${id}-err`}>{err}</p>}
      </div>
    );
  };

  return (
    <div ref={root} className="page">
      <PageHeader title="Contact" intro="Send a message or reach me directly." />

      <section className="block" data-reveal>
        <h2>Services</h2>
        <ul className="tags" aria-label="Professional services">
          {profile.services.map((service) => <li key={service}>{service}</li>)}
        </ul>
      </section>

      <section className="block" data-reveal>
        <ul className="contact-list">
          <li><Mail size={18} aria-hidden="true" /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><Phone size={18} aria-hidden="true" /><a href={profile.phoneHref}>{profile.phone}</a></li>
          <li><MapPin size={18} aria-hidden="true" />{profile.location}</li>
        </ul>
        <div className="social" role="group" aria-label="Project enquiry">
          <a className="btn btn--primary btn--sm" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={16} aria-hidden="true" /> WhatsApp Enquiry
          </a>
          <a className="btn btn--ghost btn--sm" href={ENQUIRY_EMAIL_HREF}>
            <Mail size={16} aria-hidden="true" /> Email Me
          </a>
        </div>
        <SocialLinks />
      </section>

      <form className="card form" onSubmit={onSubmit} noValidate data-reveal>
        <h2>Send a message</h2>
        {field('name', 'Name')}
        {field('email', 'Email', 'email')}
        {field('subject', 'Subject')}
        {field('message', 'Message', 'text', 5)}
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />

        <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>

        <div role="status" aria-live="polite" className="form__status">
          {status === 'sent' && <p className="ok">Your message was sent. Thank you — I'll reply by email.</p>}
          {status === 'failed' && (
            <p className="bad">
              The message could not be sent. Try again, or <a href={mailto}>send it from your email app</a>.
            </p>
          )}
          {status === 'unconfigured' && (
            <p className="note">
              This form isn't connected to a mail service yet, so nothing has been sent.{' '}
              <a href={mailto}>Open your email app with this message ready to send</a>.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
