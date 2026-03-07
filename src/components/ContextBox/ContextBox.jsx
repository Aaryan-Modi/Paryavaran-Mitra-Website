import "./ContextBox.css";

export default function ContextBox({ title, children }) {
  return (
    <aside className="context-box">
      {title && <h3 className="context-box__title">{title}</h3>}
      <div className="context-box__content">{children}</div>
    </aside>
  );
}
