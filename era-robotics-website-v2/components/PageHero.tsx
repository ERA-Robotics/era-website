type Props = {
  label: string;
  title: string;
  muted?: string;
  description?: string;
  children?: React.ReactNode;
};

export default function PageHero({ label, title, muted, description, children }: Props) {
  return (
    <section className="page-hero">
      <div className="shell">
        <p className="label reveal">{label}</p>
        <h1 className="display reveal reveal-2">
          {muted && <span className="muted">{muted}</span>}
          {title}
        </h1>
        {description && <p className="lead reveal reveal-3">{description}</p>}
        {children}
      </div>
    </section>
  );
}
