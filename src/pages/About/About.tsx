import { GraduationCap, MapPin } from 'lucide-react';
import { SocialLinks } from '../../components/common/SocialLinks';
import { useReveal } from '../../hooks/useReveal';
import { profile } from '../../data/profile';
import { experience } from '../../data/experience';
import { profileImageUrl } from '../../utils/profileImage';

export default function About() {
  const root = useReveal<HTMLDivElement>();
  const { education } = profile;
  return (
    <div ref={root} className="page">
      <header className="about__hero" data-reveal>
        <div className="avatar">
          {profileImageUrl ? (
            <img src={profileImageUrl} alt={`Portrait of ${profile.name}`} width={120} height={120} />
          ) : (
            <span aria-hidden="true">FA</span>
          )}
        </div>
        <div>
          <h1 className="page__title">{profile.name}</h1>
          <p className="about__headline">{profile.title}</p>
          <p className="meta"><MapPin size={15} aria-hidden="true" /> {profile.location}</p>
        </div>
      </header>

      <section className="block" data-reveal>
        <h2>Professional summary</h2>
        {profile.summary.map((p) => <p key={p}>{p}</p>)}
        <p className="note">“{profile.quote}”</p>
      </section>

      <section className="block" data-reveal>
        <h2>Professional services</h2>
        <ul className="tags" aria-label="Professional services">
          {profile.services.map((service) => <li key={service}>{service}</li>)}
        </ul>
      </section>

      <section className="block" data-reveal>
        <h2>Career objective</h2>
        <p>{profile.objective}</p>
      </section>

      <section className="block" data-reveal>
        <h2>Education</h2>
        <div className="card">
          <div className="card__row">
            <GraduationCap size={20} aria-hidden="true" className="accent" />
            <div>
              <h3>{education.degree}</h3>
              <p className="muted">{education.institution}, {education.location}</p>
              <p className="muted">{education.period}</p>
            </div>
          </div>
          <hr className="rule" />
          <h3>{education.school.name}</h3>
          <ul className="inline-list">
            {education.school.results.map((r) => (
              <li key={r.label}><span className="muted">{r.label}</span> {r.value}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="block" data-reveal>
        <h2>Internship experience</h2>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.id} className="timeline__item">
              <span className="timeline__dot" aria-hidden="true" />
              <p className="muted">{e.start} – {e.end}</p>
              <h3>{e.role}</h3>
              <p>{e.company} <span className="muted">· {e.type}</span></p>
              <ul className="bullets">{e.details.map((d) => <li key={d}>{d}</li>)}</ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="block" data-reveal>
        <h2>Languages</h2>
        <p>{profile.languages.join(', ')}</p>
      </section>

      <section className="block" data-reveal>
        <h2>Find me online</h2>
        <SocialLinks />
      </section>
    </div>
  );
}
