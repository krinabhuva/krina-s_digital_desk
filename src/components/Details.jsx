import d from '../data/portfolio'
import { Section, Tags, Ext } from './ui'
export default function Details() {
  const { solved, url } = d.leetcode
  return (<>
    <Section id="skills" n="04" title="Skills">{Object.entries(d.skills).map(([g, s]) => <div className="row" key={g}><h3>{g}</h3><Tags items={s} /></div>)}</Section>
    <Section id="education" n="05" title="Education">{d.education.map(([a, b, c]) => <div className="row" key={a}><p>{c}</p><div><h3>{a}</h3><p>{b}</p></div></div>)}
      <p>Languages: {d.languages}</p></Section>
    <Section id="certifications" n="06" title="Certifications"><ul className="more">{d.certifications.map(c => <li key={c}><b>NPTEL</b><span>{c}</span></li>)}</ul></Section>
    <Section id="profiles" n="07" title="Coding profiles">
      <p className="lead">{solved} problems solved on {url ? <Ext href={url}>LeetCode</Ext> : 'LeetCode'}.</p>
      <p className="actions">{d.links.map(([n, u]) => <Ext className="btn" key={n} href={u}>{n}</Ext>)}</p></Section>
    <Section id="contact" n="08" title="Contact"><p className="lead">Hiring for a software or AI/ML role? I’d love to hear from you.</p>
      <a className="mail" href={'mailto:' + d.email}>{d.email}</a></Section>
    <footer>© {new Date().getFullYear()} {d.name}</footer>
  </>)
}
