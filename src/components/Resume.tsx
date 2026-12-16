import { ArrowDownToLine } from 'lucide-react'

export function DownloadCV() {
  return (
    <a className="inline-link cv" href="/Ebrahim-Al-khamesi-CV.pdf" download>
      <ArrowDownToLine size={17} /> Download CV
    </a>
  )
}

const roles = [
  ['Mosaed', 'Founder & software engineer', 'Current'],
  ['Move Forward', 'Founding software developer', 'May 2022 – Present'],
  ['Freelance', 'Full-stack developer', 'Feb 2020 – Mar 2022'],
  ['GroceriStar', 'JavaScript developer', 'Mar 2019 – Jun 2019'],
]

export function Resume() {
  return (
    <section className="block-section history">
      <div className="section-head">
        <h2>Experience</h2>
        <DownloadCV />
      </div>
      <ul>
        {roles.map(([company, title, when]) => (
          <li key={company} className="index-row">
            <strong>{company}</strong>
            <span>{title}</span>
            <small>{when}</small>
          </li>
        ))}
      </ul>
    </section>
  )
}
