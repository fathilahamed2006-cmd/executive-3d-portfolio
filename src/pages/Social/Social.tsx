import { ExternalLink, Github, Instagram, Linkedin } from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { useReveal } from '../../hooks/useReveal';
import { profile } from '../../data/profile';

const items = [
  { label: 'LinkedIn', text: 'linkedin.com/in/fathilahamed', href: profile.linkedin, Icon: Linkedin },
  { label: 'GitHub', text: 'github.com/fathilahamed2006-cmd', href: profile.github, Icon: Github },
  { label: 'Instagram', text: profile.instagramHandle, href: profile.instagram, Icon: Instagram },
  { label: 'Earlier portfolio', text: 'fathilahamed2006-cmd.github.io/fathil-ahamed-portfolio', href: profile.portfolio, Icon: ExternalLink },
];

export default function Social() {
  const root = useReveal<HTMLDivElement>();
  return (
    <div ref={root} className="page">
      <PageHeader title="Professional profiles" intro="Where to find my work and professional presence online." />
      <ul className="credentials">
        {items.map(({ label, text, href, Icon }) => (
          <li key={label} data-reveal>
            <a className="credential card credential--link" href={href} target="_blank" rel="noopener noreferrer">
              <span className="credential__icon"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
              <span>
                <strong>{label}</strong>
                <span className="muted block-text">{text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
