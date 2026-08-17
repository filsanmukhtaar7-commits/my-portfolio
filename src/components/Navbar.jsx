import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Moon, Sun } from 'lucide-react'
const links = [['Home','/'],['About','/about'],['Skills','/skills'],['Services','/services'],['Projects','/projects'],['Education','/education'],['Gallery','/gallery'],['Contact','/contact']]
export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false)
  const cls = ({isActive}) => `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-violet-600 text-white' : 'text-slate-600 hover:text-violet-600 dark:text-slate-300 dark:hover:text-white'}`
  return <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-slate-50/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#090b16]/80"><nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
    <NavLink to="/" className="py-4 font-bold tracking-tight">Filsan <span className="text-violet-600 dark:text-violet-400">Mukhtaar</span></NavLink>
    <div className="hidden items-center gap-1 lg:flex">{links.map(([label,to])=><NavLink key={to} to={to} className={cls}>{label}</NavLink>)}</div>
    <div className="flex items-center gap-2"><button aria-label="Toggle color theme" onClick={()=>setTheme(theme === 'dark' ? 'light' : 'dark')} className="btn h-10 w-10 !p-0 hover:bg-violet-100 dark:hover:bg-white/10">{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button><button aria-label="Toggle menu" onClick={()=>setOpen(!open)} className="btn h-10 w-10 !p-0 lg:hidden">{open?<X/>:<Menu/>}</button></div>
  </nav>{open && <div className="border-t border-slate-200 px-5 py-3 dark:border-white/10 lg:hidden">{links.map(([label,to])=><NavLink onClick={()=>setOpen(false)} key={to} to={to} className={({isActive})=>`${cls({isActive})} block`}>{label}</NavLink>)}</div>}</header>
}
