import SkillCard from '../components/SkillCard'
import { skills } from '../data/site'
export default function Skills(){return <section className="page"><p className="eyebrow">Tools I use</p><h1 className="page-title">Skills & Technologies</h1><p className="page-copy">A practical frontend toolkit for creating polished, responsive web experiences.</p><div className="section-grid md:grid-cols-2">{skills.map(skill=><SkillCard key={skill[0]} skill={skill}/>)}</div></section>}
