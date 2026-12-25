import d from '../data/portfolio'
import { Section } from './ui'
export default function Intro() {
  const e = d.experience
  return (<>
    <div id="home" className="cover">
      <div className="card">
        <h1><em>Krina’s</em>Digital Desk</h1>
        <p className="role">{d.role}</p>
        <ol>{['Home','About','Experience','Projects','Skills','Education','Contact'].map((x, i) =>
          <li key={x}><a href={x === 'Home' ? '#hello' : '#' + x.toLowerCase()}><span>{x}</span><i /><span>{['I','II','III','IV','V','VI','VII'][i]}</span></a></li>)}</ol>
      </div>
    </div>
    <div id="hello" className="hero">
      <div className="copy">
        <p className="pill">Explore my</p>
        <p className="big">Portfolio</p>
        <div className="quote"><p>Hi, I’m <b>{d.name}</b>. {d.intro}</p></div>
        <p className="actions"><a className="btn solid" href="#projects">View projects</a><a className="btn" href={d.resume} download>Download resume</a></p>
      </div>
      <div className="person"><img src="/images/krina-cutout.webp" alt="Krina Bhuva smiling" /></div>
      <div className="bar"><span>{d.leetcode.solved} LeetCode problems solved</span><a href="#contact">Let’s work together</a></div>
    </div>
    <Section id="about" n="01" title="About"><p className="statement">{d.about}</p></Section>
    <Section id="experience" n="02" title="Experience"><div className="split">
      <figure><img src="/images/internship-desk.jpg" loading="lazy" alt="Desk with a laptop showing Python code, a monitor, a notebook and flowers" />
        <figcaption>My internship desk, with the editor and server running.</figcaption></figure>
      <div className="job"><p>{e.dates}</p><h3>{e.role}</h3><p><b>{e.company}</b></p><ul>{e.points.map(x => <li key={x}>{x}</li>)}</ul></div>
    </div></Section>
  </>)
}
