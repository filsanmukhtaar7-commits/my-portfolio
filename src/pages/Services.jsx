import ServiceCard from '../components/ServiceCard'
import { services } from '../data/site'
export default function Services(){return <section className="page"><p className="eyebrow">How I can help</p><h1 className="page-title">Services</h1><p className="page-copy">From first idea to a responsive final interface, I focus on digital work that is useful and considered.</p><div className="section-grid">{services.map(service=><ServiceCard key={service[1]} service={service}/>)}</div></section>}
