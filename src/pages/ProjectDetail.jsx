import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { projects, projectImages } from '../data/site'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <section className="page"><h1 className="page-title">Project not found</h1><Link className="btn-primary mt-7" to="/projects">Back to Projects</Link></section>
  const image = Object.entries(projectImages).find(([path]) => path.toLowerCase().includes(`/${project.image.toLowerCase()}.`))?.[1]
  return <section className="page"><Link className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-violet-600 hover:text-violet-500 dark:text-violet-400" to="/projects"><ArrowLeft size={17}/> Back to Projects</Link><p className="eyebrow">{project.category}</p><h1 className="page-title">{project.title}</h1><p className="page-copy">{project.description}</p><div className="mt-8 flex flex-wrap gap-2">{project.tech.map(tech=><span className="rounded-md bg-violet-100 px-3 py-1.5 text-sm font-bold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300" key={tech}>{tech}</span>)}</div>{image && <img className="glass mt-10 w-full rounded-2xl object-contain" src={image} alt={`${project.title} project screenshot`}/>} {project.liveUrl && <a className="btn-primary mt-8" href={project.liveUrl} target="_blank" rel="noreferrer">Open live website <ExternalLink size={17}/></a>}</section>
}
