import d from '../data/portfolio'
import { Section, Tags, Ext } from './ui'
export default function Projects() {
  return (<Section id="projects" n="03" title="Projects">
    {d.projects.map(p => <article className="row" key={p.name}>
      <div><h3>{p.name}</h3><p>{p.year}</p><Ext href={p.url}>View code on GitHub</Ext></div>
      <div><p><b>Problem.</b> {p.problem}</p><p><b>What was built.</b> {p.built}</p>
        <ul>{p.features.map(f => <li key={f}>{f}</li>)}</ul><Tags items={p.stack} /></div>
    </article>)}
    <h3>More work</h3>
    <ul className="more">{d.more.map(([n, t, u]) => <li key={n}><Ext href={u}>{n}</Ext><span>{t}</span></li>)}</ul>
  </Section>)
}
