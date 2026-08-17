import { Code2, Palette, Wrench, MonitorSmartphone, HeartPulse, Leaf, Cpu } from 'lucide-react'
import profilePhoto from '../assets/images/filsan mukhtaar.jpg'

export const profile = { name: 'Filsan Mukhtaar', title: 'Creative Web Developer', email: 'filsanmukhtaar87@gmail.com', phone: '0619121386', university: 'Metropolitan University', location: 'Labo Dhagax' }
export const socialLinks = { GitHub: '#github-link', LinkedIn: '#linkedin-link', Instagram: '#instagram-link', WhatsApp: '#whatsapp-link' }
export const skills = [
  ['HTML5', 100, '#f97316'], ['CSS3', 100, '#38bdf8'], ['JavaScript', 100, '#facc15'], ['React', 98, '#67e8f9'], ['Tailwind CSS', 98, '#a78bfa'], ['Git', 98, '#f87171'], ['GitHub', 100, '#c4b5fd'], ['Responsive Design', 98, '#34d399']
]
export const services = [
  [Code2, 'Web Development', 'Modern websites built with clean code, clear structure, and practical functionality.'],
  [MonitorSmartphone, 'Responsive Web Design', 'Layouts that feel natural and polished on phones, tablets, and desktop screens.'],
  [Cpu, 'Frontend Development', 'Thoughtful, interactive interfaces built with modern frontend tools.'],
  [Palette, 'UI/UX Design', 'Clear visual systems that make digital experiences easier and more enjoyable to use.'],
  [Wrench, 'Website Maintenance', 'Reliable updates, refinements, and ongoing care for existing websites.'],
  [HeartPulse, 'Hardware Support', 'Practical assistance and problem-solving for everyday hardware needs.']
]
export const projects = [
  { title: 'NovaCare', slug: 'novacare', image: 'novacare', category: 'Healthcare Website', filters: ['React'], description: 'Website caafimaad oo casri ah oo loogu talagalay adeegyada caafimaadka.', tech: ['React', 'Tailwind CSS'], hue: 'from-fuchsia-600 to-indigo-700', liveUrl: '', githubUrl: 'https://github.com/filsanmukhtaar7-commits/NovaCare-Xarun-caafimaad-oo-dadka-ka-caawisa-xanuunka-jirka-iyo-soo-kabashada./tree/main/novacare' },
  { title: 'GreenPulse', slug: 'greenpulse', image: 'greenpulse', category: 'Business Website', filters: ['JavaScript'], description: 'Website casri ah oo soo bandhigaya adeegyo ganacsi iyo xog si nadiif ah loo habeeyey.', tech: ['JavaScript', 'CSS3'], hue: 'from-orange-500 to-amber-600', liveUrl: '', githubUrl: 'https://github.com/filsanmukhtaar7-commits/green-pulse' },
  { title: 'AquaEco', slug: 'aquaeco', image: 'aquaeco', category: 'Environmental Website', filters: ['React', 'JavaScript'], description: 'Website ku saabsan deegaanka, technology iyo sustainability.', tech: ['React', 'JavaScript'], hue: 'from-sky-500 to-emerald-600', liveUrl: '', githubUrl: 'https://github.com/filsanmukhtaar7-commits/biyo-u-wanaagsan-degaanka' },
  { title: 'Sundus Beauty', slug: 'sundus-beauty', image: 'sundus-beauty', category: 'Beauty Website', filters: ['HTML/CSS'], description: 'Website qurux iyo beauty ah oo leh muuqaal nadiif ah, elegant ah, iyo navigation cad.', tech: ['HTML5', 'CSS3'], hue: 'from-rose-400 to-pink-700', liveUrl: '', githubUrl: 'https://github.com/filsanmukhtaar7-commits/sundus-mukhtaar-osmaan' }
]
export const galleryImages = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}', { eager: true, query: '?url', import: 'default' })
export const projectImages = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}', { eager: true, query: '?url', import: 'default' })
export { profilePhoto }
