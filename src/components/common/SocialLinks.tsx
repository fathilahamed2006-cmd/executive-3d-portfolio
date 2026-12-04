import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { profile } from '../../data/profile';

const links = [
  { label: 'GitHub', href: profile.github, Icon: Github, external: true },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin, external: true },
  { label: 'Instagram', href: profile.instagram, Icon: Instagram, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail, external: false },
];

export function SocialLinks() {
  return (
    <ul className="social">
      {links.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            className="chip-link"
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <Icon size={16} aria-hidden="true" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
