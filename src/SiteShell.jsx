import React,{createContext,useContext,useEffect,useLayoutEffect,useRef,useState} from 'react';
import HomePage from './HomePage';
import {WorkPage,AboutPage,ContactPage,ProjectPage,InformationPage,NotFoundPage} from './Pages';
import {projects} from './data';
import './pages.css';
const RouterContext=createContext(null);
export const useSite=()=>useContext(RouterContext);
export function SiteHeader({path}){
 const [theme,setTheme]=useState('ink');
 useEffect(()=>{let frame=0;const check=()=>{frame=0;let next='ink';document.querySelectorAll('[data-nav-theme]').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<=50&&r.bottom>50){let t=el.dataset.navTheme;if(t==='auto'){const rgb=getComputedStyle(el).backgroundColor.match(/[\d.]+/g);t=rgb&&Number(rgb[0])<100?'paper':'ink'}next=t}});setTheme(next)};const update=()=>{if(!frame)frame=requestAnimationFrame(check)};check();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);let timer=setTimeout(check,700);return()=>{cancelAnimationFrame(frame);clearTimeout(timer);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}},[path]);
 const active=path.startsWith('/work')?'/work':path;
 return <header className={`site-header ${theme==='paper'?'on-dark':''}`}><a className="brand" href="/" aria-label="Varenne home">Varenne<span>Architecture<br/>& Design</span></a><nav aria-label="Main navigation">{[['/','Index'],['/work','Work'],['/about','About'],['/contact','Contact']].map(([href,label],i)=><a href={href} className={active===href?'active':''} aria-current={active===href?'page':undefined} key={href}>{label}{i<3?',':''}</a>)}</nav></header>
}
export default function SiteShell(){
 const [location,setLocation]=useState(()=>({path:window.location.pathname.replace(/\/$/,'')||'/',hash:window.location.hash}));
 const [booting,setBooting]=useState(()=>!sessionStorage.getItem('varenne-visited'));
 const [transition,setTransition]=useState(false);const pending=useRef(null);
 useEffect(()=>{if(booting){sessionStorage.setItem('varenne-visited','1');let t=setTimeout(()=>setBooting(false),850);return()=>clearTimeout(t)}},[booting]);
 useEffect(()=>{const read=()=>{setLocation({path:window.location.pathname.replace(/\/$/,'')||'/',hash:window.location.hash});setTransition(false)};
 const click=e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download'))return;let url=new URL(a.href,window.location.href);if(url.origin!==window.location.origin||!['http:','https:'].includes(url.protocol))return;const path=url.pathname.replace(/\/$/,'')||'/';if(path===window.location.pathname.replace(/\/$/,'')||path==='/'&&window.location.pathname==='/'){if(url.hash)return;e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return}e.preventDefault();clearTimeout(pending.current);setTransition(true);pending.current=setTimeout(()=>{history.pushState({},'',url.pathname+url.search+url.hash);read()},matchMedia('(prefers-reduced-motion: reduce)').matches?0:180)};
 document.addEventListener('click',click);window.addEventListener('popstate',read);return()=>{clearTimeout(pending.current);document.removeEventListener('click',click);window.removeEventListener('popstate',read)}},[]);
 useLayoutEffect(()=>{window.scrollTo({top:0,behavior:'instant'});const p=projects.find(p=>location.path===`/work/${p.slug}`);document.title=p?`${p.name} — Varenne`:location.path==='/'?'Varenne — Architecture & Design':`${({'/work':'Work','/about':'About','/contact':'Contact','/legal':'Site Information'})[location.path]||'Page not found'} — Varenne`;let t=setTimeout(()=>{if(location.hash){try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({behavior:'instant'})}catch{}}},150);return()=>clearTimeout(t)},[location]);
 const p=projects.find(p=>location.path===`/work/${p.slug}`);
 const page=location.path==='/'?<HomePage/>:location.path==='/work'?<WorkPage/>:location.path==='/about'?<AboutPage/>:location.path==='/contact'?<ContactPage/>:location.path==='/legal'?<InformationPage/>:p?<ProjectPage project={p}/>:<NotFoundPage/>;
 return <RouterContext.Provider value={{path:location.path}}><a className="skip-link" href="#page-content">Skip to content</a><SiteHeader path={location.path}/><div className={`intro site-intro ${!booting?'is-loaded':''}`} aria-hidden="true"><span>Varenne</span><span>Architecture, thoughtfully.</span></div><div className={`route-curtain ${transition?'cover':''}`} aria-hidden="true"/><div className="route-page" id="page-content" key={location.path} tabIndex={-1}>{page}</div></RouterContext.Provider>
}
