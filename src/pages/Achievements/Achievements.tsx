import { Award, GraduationCap, Trophy, Users } from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { useReveal } from '../../hooks/useReveal';
import { achievements } from '../../data/achievements';

const icons = { python: GraduationCap, internship: Award, hackhive: Users, nism: Trophy } as const;

export default function Achievements() {
  const root = useReveal<HTMLDivElement>();
  return (
    <div ref={root} className="page">
      <PageHeader title="Certifications & achievements" intro="Credentials and participation listed on my resume." />
      <ul className="credentials">
        {achievements.map((a) => {
          const Icon = icons[a.id as keyof typeof icons] ?? Award;
          return (
            <li key={a.id} className="credential card" data-reveal>
              <span className="credential__icon"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
              <div>
                <h2>{a.title}</h2>
                <p className="muted">{a.issuer}</p>
                {a.kind && <span className="status status--plain">{a.kind}</span>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
