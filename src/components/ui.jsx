export const Ext = ({ href, children, ...p }) => <a href={href} target="_blank" rel="noreferrer" {...p}>{children}</a>
export const Section = ({ id, n, title, children }) => (
  <section id={id} aria-labelledby={id + '-h'}><h2 id={id + '-h'}><small>{n}</small>{title}</h2>{children}</section>
)
export const Tags = ({ items }) => <ul className="tags">{items.map(t => <li key={t}>{t}</li>)}</ul>
