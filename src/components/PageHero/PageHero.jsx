import "./PageHero.css";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  bgImage,
  align = "center",
  children,
}) {
  return (
    <section
      className={`page-hero page-hero--${align}`}
      style={bgImage ? { backgroundImage: `linear-gradient(rgba(26,71,42,0.82), rgba(20,55,33,0.93)), url(${bgImage})` } : undefined}
    >
      <div className="page-hero__inner">
        {eyebrow && <span className="page-hero__eyebrow">{eyebrow}</span>}
        <h1 className="page-hero__title">{title}</h1>
        {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
        {children && <div className="page-hero__body">{children}</div>}
      </div>
    </section>
  );
}
