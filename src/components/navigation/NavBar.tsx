import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageId, Route } from '../../types';
import { PAGE_TITLES, hrefs } from '../../utils/routes';

const ORDER: PageId[] = ['about', 'skills', 'projects', 'achievements', 'contact'];

interface Props {
  route: Route;
  use3D: boolean;
  can3D: boolean;
  onToggle3D: () => void;
}

export function NavBar({ route, use3D, can3D, onToggle3D }: Props) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);

  const current = route.name === 'explore' ? 'projects' : route.name;
  return (
    <header className="nav">
      <a className="nav__brand" href={hrefs.home} aria-label="Fathil Ahamed — back to the office">
        <span className="nav__mark" aria-hidden="true">FA</span>
        <span className="nav__name">Fathil Ahamed</span>
      </a>

      <nav id="site-nav" className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
        <a href={hrefs.home} aria-current={route.name === 'home' ? 'page' : undefined}>Office</a>
        {ORDER.map((id) => (
          <a key={id} href={hrefs.page(id)} aria-current={current === id ? 'page' : undefined}>
            {PAGE_TITLES[id]}
          </a>
        ))}
      </nav>

      <div className="nav__actions">
        <button
          type="button"
          className={`mode-toggle ${use3D ? 'mode-toggle--on' : ''}`}
          role="switch"
          aria-checked={use3D}
          aria-label={`3D mode ${use3D ? 'on' : 'off'}`}
          title={!can3D ? '3D is unavailable; the 2D portfolio is active.' : undefined}
          disabled={!can3D}
          onClick={onToggle3D}
        >
          <span className="mode-toggle__label">3D</span>
          <span className="mode-toggle__track" aria-hidden="true"><span /></span>
          <span className="mode-toggle__state">{use3D ? 'ON' : 'OFF'}</span>
        </button>
        <button
          type="button"
          className="btn btn--ghost btn--sm nav__menu"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
    </header>
  );
}
