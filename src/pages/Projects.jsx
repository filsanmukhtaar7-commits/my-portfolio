import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/site'
const filters=['All','React','JavaScript','HTML/CSS']
export default function Projects(){const [active,setActive]=useState('All');const visible=active==='All'?projects:projects.filter(p=>p.filters.includes(active));return <section className="page"><p className="eyebrow">Selected work</p><h1 className="page-title">Projects</h1><p className="page-copy">These are the projects I have personally built. Project links can be added to the central configuration when they are available.</p><div className="mt-8 flex flex-wrap gap-2">{filters.map(f=><button onClick={()=>setActive(f)} className={`rounded-lg px-4 py-2 text-sm font-bold transition ${active===f?'bg-violet-600 text-white':'glass hover:border-violet-400'}`} key={f}>{f}</button>)}</div><div className="section-grid">{visible.map(p=><ProjectCard key={p.title} project={p}/>)}</div></section>}
