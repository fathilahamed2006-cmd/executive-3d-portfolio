import { ArrowRight, Box } from 'lucide-react';
import { profile } from '../../data/profile';
import { PAGE_TITLES, hrefs } from '../../utils/routes';
import type { PageId } from '../../types';

const CARDS: { id: PageId; text: string }[] = [
  { id: 'about', text: 'Profile, education and internship' },
  { id: 'skills', text: 'Technologies by category' },
  { id: 'projects', text: 'Three projects and their 3D rooms' },
  { id: 'achievements', text: 'Certifications and participation' },
  { id: 'contact', text: 'Email, phone and a message form' },
];

interface Props {
  use3D: boolean;
  canEnable3D: boolean;
  onEnable3D: () => void;
}

/** Conventional navigation on the home view: a compact hint over the 3D office, or a full hero without 3D. */
export function HomeOverlay({ use3D, canEnable3D, onEnable3D }: Props) {
  if (use3D) {
    return (
      <div className="home-hint">
        <h1>{profile.name}</h1>
        <p>{profile.title}</p>
        <p className="muted small">Select a highlighted object in the office, or use the menu above.</p>
      </div>
    );
  }
  return (
    <div className="hero">
      <h1>{profile.name}</h1>
      <p className="hero__title">{profile.title}</p>
      <p className="hero__text">{profile.summary[0]}</p>
      <ul className="hero__cards">
        {CARDS.map((c) => (
          <li key={c.id}>
            <a className="card hero__card" href={hrefs.page(c.id)}>
              <strong>{PAGE_TITLES[c.id]}</strong>
              <span className="muted">{c.text}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      {canEnable3D ? (
        <button type="button" className="btn btn--primary" onClick={onEnable3D}>
          <Box size={16} aria-hidden="true" /> Enter the 3D office
        </button>
      ) : (
        <p className="muted small">The 3D office isn't available on this device, so the portfolio is shown in its standard layout.</p>
      )}
    </div>
  );
}
