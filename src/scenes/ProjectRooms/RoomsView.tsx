import { Suspense, lazy, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { projects, projectIndex } from '../../data/projects';
import { ProjectVisual } from '../../components/ui/ProjectVisual';
import { hrefs, navigate } from '../../utils/routes';
import { EASE, dur, prefersReducedMotion } from '../../utils/motion';

const ProjectRoomsScene = lazy(() => import('./ProjectRoomsScene'));

interface Props {
  projectId: string;
  use3D: boolean;
  low: boolean;
  onFail: () => void;
}

export function RoomsView({ projectId, use3D, low, onFail }: Props) {
  const index = projectIndex(projectId);
  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);

  // Cinematic entry: the whole room fades up once.
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const t = gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: dur(1.1), ease: EASE.soft, clearProps: 'opacity' });
    return () => { t.kill(); };
  }, []);

  // Details panel crossfade whenever the room changes.
  useLayoutEffect(() => {
    const el = card.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(el, { opacity: 0, y: 14, duration: 0.7, ease: EASE.out, delay: 0.5, clearProps: 'all' });
      gsap.from(el.querySelectorAll('[data-room-item]'), { opacity: 0, y: 10, duration: 0.5, ease: EASE.out, stagger: 0.05, delay: 0.7, clearProps: 'all' });
    }, el);
    return () => ctx.revert();
  }, [project.id]);

  // Arrow keys move between rooms.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key === 'ArrowRight') navigate(hrefs.explore(next.id));
      if (e.key === 'ArrowLeft') navigate(hrefs.explore(prev.id));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next.id, prev.id]);

  return (
    <div ref={stage} className="rooms" style={{ ['--accent' as string]: project.accent }}>
      {use3D ? (
        <div className="rooms__canvas" aria-hidden="true">
          <Suspense fallback={<div className="loader" role="status">Entering the exhibition…</div>}>
            <ProjectRoomsScene index={index} low={low} onFail={onFail} />
          </Suspense>
        </div>
      ) : (
        <div className="rooms__flat" aria-hidden="true">
          <ProjectVisual kind={project.visual} accent={project.accent} label="" />
        </div>
      )}

      <article ref={card} className="room-card" aria-labelledby="room-title" aria-live="polite">
        <p className="muted" data-room-item>Room {index + 1} of {projects.length}</p>
        <h1 id="room-title" data-room-item>{project.title}</h1>
        <p data-room-item><span className={`status status--${project.status.replace(/\s/g, '').toLowerCase()}`}>{project.status}</span>{project.event && <span className="muted"> {project.event}</span>}</p>
        {project.description.map((d) => <p key={d} data-room-item>{d}</p>)}
        <h2 data-room-item>Purpose</h2>
        <p data-room-item>{project.purpose}</p>
        <h2 data-room-item>Key features</h2>
        <ul className="bullets" data-room-item>{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
        {project.technologies.length > 0 && (
          <>
            <h2 data-room-item>Technology stack</h2>
            <ul className="tags" data-room-item>{project.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
          </>
        )}
        {project.notes?.map((n) => <p key={n} className="note" data-room-item>{n}</p>)}
        <div className="project-card__actions" data-room-item>
          {project.github && <a className="btn btn--ghost btn--sm" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" /> GitHub</a>}
          {project.live && <a className="btn btn--ghost btn--sm" href={project.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /> Live demo</a>}
        </div>
        {!project.github && !project.live && <p className="muted small" data-room-item>No repository or live demo link has been published for this project yet.</p>}
      </article>

      <nav className="rooms__nav" aria-label="Project rooms">
        <a className="btn btn--ghost btn--sm" href={hrefs.explore(prev.id)} aria-label={`Previous room: ${prev.title}`}><ArrowLeft size={16} aria-hidden="true" /> Previous</a>
        <a className="btn btn--ghost btn--sm" href={hrefs.explore(next.id)} aria-label={`Next room: ${next.title}`}>Next <ArrowRight size={16} aria-hidden="true" /></a>
        <a className="btn btn--ghost btn--sm" href={hrefs.page('projects')}>Back to gallery</a>
        <a className="btn btn--primary btn--sm" href={hrefs.home}>Back to office</a>
      </nav>
    </div>
  );
}
