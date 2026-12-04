export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="page__header" data-reveal>
      <h1 className="page__title">{title}</h1>
      {intro && <p className="page__intro">{intro}</p>}
    </header>
  );
}
