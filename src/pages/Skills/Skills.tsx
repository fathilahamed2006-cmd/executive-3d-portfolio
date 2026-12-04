import { useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import gsap from 'gsap';
import { SkillIcon } from '../../components/ui/SkillIcon';
import { PageHeader } from '../../components/ui/PageHeader';
import { useReveal } from '../../hooks/useReveal';
import { skillCategories } from '../../data/skills';
import { projects } from '../../data/projects';
import { EASE, dur, prefersReducedMotion } from '../../utils/motion';

const norm = (s: string) => s.toLowerCase();

export default function Skills() {
  const root = useReveal<HTMLDivElement>();
  const [catId, setCatId] = useState(skillCategories[0].id);
  const [selId, setSelId] = useState<string | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const first = useRef(true);

  const cat = skillCategories.find((c) => c.id === catId) ?? skillCategories[0];
  const selected = cat.skills.find((s) => s.id === selId) ?? null;

  // Staggered card entrance on every category change.
  useLayoutEffect(() => {
    const g = grid.current;
    if (!g || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-card',
        { opacity: 0, y: 14, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: EASE.out, stagger: 0.045, delay: first.current ? 0.7 : 0, clearProps: 'opacity,transform' },
      );
      first.current = false;
    }, g);
    return () => ctx.revert();
  }, [catId]);

  // Detail panel transition.
  useLayoutEffect(() => {
    const d = detail.current;
    if (!d || !selected) return;
    const t = gsap.fromTo(d, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: dur(0.4), ease: EASE.out, clearProps: 'opacity,transform' });
    return () => { t.kill(); };
  }, [selected]);

  const usage = useMemo(() => {
    if (!selected) return { projects: [] as string[], categories: [] as string[] };
    const names = [selected.name, ...(selected.aliases ?? [])].map(norm);
    return {
      projects: projects.filter((p) => p.technologies.some((t) => names.includes(norm(t)))).map((p) => p.title),
      categories: skillCategories.filter((c) => c.skills.some((s) => norm(s.name) === norm(selected.name))).map((c) => c.title),
    };
  }, [selected]);

  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = skillCategories.findIndex((c) => c.id === catId);
    const n = skillCategories.length;
    let next = i;
    if (e.key === 'ArrowRight') next = (i + 1) % n;
    else if (e.key === 'ArrowLeft') next = (i - 1 + n) % n;
    else return;
    e.preventDefault();
    setCatId(skillCategories[next].id);
    setSelId(null);
    tabs.current[next]?.focus();
  };

  return (
    <div ref={root} className="page">
      <PageHeader title="Skills" intro="Technologies and tools from my resume, grouped by area. Select a card for details." />

      <div className="tabs" role="tablist" aria-label="Skill categories" onKeyDown={onTabKey} data-reveal>
        {skillCategories.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={c.id === catId}
            aria-controls="skills-panel"
            tabIndex={c.id === catId ? 0 : -1}
            className="tab"
            type="button"
            onClick={() => { setCatId(c.id); setSelId(null); }}
          >
            <SkillIcon name={c.icon} size={16} />
            {c.title}
          </button>
        ))}
      </div>

      <div id="skills-panel" role="tabpanel" aria-labelledby={`tab-${cat.id}`} className="skills">
        <p className="muted" data-reveal>{cat.summary}</p>
        <div className="skills__layout">
          <div className="skills__grid" ref={grid}>
            {cat.skills.map((s) => (
              <button
                key={s.id}
                type="button"
                className="skill-card"
                aria-pressed={s.id === selId}
                onClick={() => setSelId(s.id === selId ? null : s.id)}
              >
                <span className="skill-card__icon"><SkillIcon name={s.icon} /></span>
                <span className="skill-card__name">{s.name}</span>
              </button>
            ))}
          </div>

          <aside className="skills__detail card" aria-live="polite" data-reveal>
            {selected ? (
              <div ref={detail}>
                <span className="skill-card__icon skill-card__icon--lg"><SkillIcon name={selected.icon} size={28} /></span>
                <h2>{selected.name}</h2>
                <p>{selected.description}</p>
                <dl className="facts">
                  <dt>Listed under</dt>
                  <dd>{usage.categories.join(' and ')}</dd>
                  {usage.projects.length > 0 && (
                    <>
                      <dt>Used in my projects</dt>
                      <dd>{usage.projects.join('; ')}</dd>
                    </>
                  )}
                </dl>
              </div>
            ) : (
              <p className="muted">Select a technology to see what it is and where it appears in my work.</p>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
