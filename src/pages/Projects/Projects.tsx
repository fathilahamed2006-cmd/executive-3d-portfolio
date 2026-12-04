import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown, ExternalLink, Github } from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { ProjectVisual } from '../../components/ui/ProjectVisual';
import { useReveal } from '../../hooks/useReveal';
import { projects } from '../../data/projects';
import { profile } from '../../data/profile';
import { hrefs } from '../../utils/routes';
import { EASE, dur, prefersReducedMotion } from '../../utils/motion';
import type { Project, ProjectStatus } from '../../types';

const FILTERS: ('All' | ProjectStatus)[] = ['All', 'Completed', 'In Development', 'Prototype'];

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const detail = useRef<HTMLDivElement>(null);
  const panelId = `detail-${project.id}`;

  useLayoutEffect(() => {
    const d = detail.current;
    if (!open || !d) return;
    const t = gsap.fromTo(d, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: dur(0.45), ease: EASE.out, clearProps: 'height,opacity' });
    return () => { t.kill(); };
  }, [open]);

  const toggle = () => {
    if (!open) return setOpen(true);
    if (!detail.current) return setOpen(false);
    gsap.to(detail.current, { height: 0, opacity: 0, duration: dur(0.3), ease: EASE.softIn, onComplete: () => setOpen(false) });
  };

  return (
    <article className="project-card card" style={{ ['--accent' as string]: project.accent }}>
      <ProjectVisual kind={project.visual} accent={project.accent} label={`Abstract preview for ${project.title}`} />
      <div className="project-card__body">
        <div className="project-card__head">
          <h2>{project.title}</h2>
          <span className={`status status--${project.status.replace(/\s/g, '').toLowerCase()}`}>{project.status}</span>
        </div>
        {project.event && <p className="muted">{project.event}</p>}
        {project.description.map((p) => <p key={p}>{p}</p>)}

        {project.technologies.length > 0 && (
          <ul className="tags" aria-label="Technology stack">
            {project.technologies.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}

        {open && (
          <div ref={detail} id={panelId} className="project-card__detail">
            <h3>Purpose</h3>
            <p>{project.purpose}</p>
            <h3>Key features</h3>
            <ul className="bullets">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
            {project.notes?.map((n) => <p key={n} className="note">{n}</p>)}
          </div>
        )}

        <div className="project-card__actions">
          <a className="btn btn--primary btn--sm" href={hrefs.explore(project.id)}>Explore project</a>
          <button type="button" className="btn btn--ghost btn--sm" aria-expanded={open} aria-controls={panelId} onClick={toggle}>
            Details <ChevronDown size={16} aria-hidden="true" className={open ? 'flip' : ''} />
          </button>
          {project.github && (
            <a className="btn btn--ghost btn--sm" href={project.github} target="_blank" rel="noopener noreferrer">
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
          )}
          {project.live && (
            <a className="btn btn--ghost btn--sm" href={project.live} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={16} aria-hidden="true" /> Live demo
            </a>
          )}
        </div>
        {!project.github && !project.live && (
          <p className="muted small">
            No repository or live demo link has been published for this project yet. See my{' '}
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub profile</a>.
          </p>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const root = useReveal<HTMLDivElement>();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const list = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const shown = filter === 'All' ? projects : projects.filter((p) => p.status === filter);

  useLayoutEffect(() => {
    const el = list.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.project-card', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: EASE.out, stagger: 0.08, delay: first.current ? 0.7 : 0, clearProps: 'opacity,transform' });
      first.current = false;
    }, el);
    return () => ctx.revert();
  }, [filter]);

  return (
    <div ref={root} className="page">
      <PageHeader title="Projects" intro="Three projects at different stages. Each can be explored in its own 3D room." />
      <div className="filters" role="group" aria-label="Filter projects by status" data-reveal>
        {FILTERS.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={f === filter} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="project-list" ref={list} aria-live="polite">
        {shown.map((p) => <ProjectCard key={p.id} project={p} />)}
        {shown.length === 0 && <p className="muted">No projects match this filter.</p>}
      </div>
    </div>
  );
}
