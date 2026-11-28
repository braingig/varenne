import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import './style.css';
import {InteractiveSketch,VisionWheel,StudioOrbit,ClosingOrbit,EditorialFooter} from './MotionSections';
gsap.registerPlugin(ScrollTrigger);
const image=(name)=>`/images/${name}.jpg`;
const projects=[
 {name:'Meadow Pavilion',type:'Culture',area:'3,240 m²',place:'Provence, France',year:'2026',image:'hero',description:'A public pavilion held between meadow and sky. A folded roof and a rhythmic facade give a generous civic building an intimate, human scale.'},
 {name:'The Olive House',type:'Residential',area:'680 m²',place:'Lucca, Italy',year:'2026',image:'house',description:'An open conversation between a home and its landscape. Glazed living spaces follow the garden, sheltered by a single floating roof.'},
 {name:'Still Gallery',type:'Interior',area:'1,180 m²',place:'Antwerp, Belgium',year:'2025',image:'interior',description:'A sequence of quiet rooms shaped by daylight. Natural stone, walnut, and a sculptural stair create a considered backdrop for art and everyday encounters.'},

 {name:'Brickworks',type:'Adaptive reuse',area:'8,200 m²',place:'Ghent, Belgium',year:'2026',image:'brick',description:'An industrial landmark renewed for everyday life. Brick, glass, and a planted courtyard connect the building’s working past with its shared future.'},
 {name:'Timber Hall',type:'Culture',area:'3,345 m²',place:'Oslo, Norway',year:'2026',image:'timber',description:'A civic room with a precise timber rhythm. Deep facade fins temper the light and give the hall a changing expression throughout the day.'},
 {name:'Tide House',type:'Residential',area:'991 m²',place:'Cascais, Portugal',year:'2025',image:'coast',description:'A home set between land and sea. Quiet concrete volumes, shaded terraces, and a measured structure frame the coastal horizon.'},
 {name:'Maison Serein',type:'Hospitality',area:'5,840 m²',place:'Lyon, France',year:'2026',image:'hotel',description:'A contemporary interpretation of the city block, with limestone, generous arcades, and a rhythm of deep-set windows.'},
 {name:'The Birch Garden',type:'Landscape',area:'1,360 m²',place:'Utrecht, Netherlands',year:'2025',image:'garden',description:'Water, trees, and a small pavilion compose a garden for stillness. A careful sequence of paths connects architecture with the changing seasons.'},
];
function RevealTitle({children,className=''}){return <h2 className={`reveal ${className}`}>{children}</h2>}
function App(){
 const root=useRef(); const [selected,setSelected]=useState(null);const [loaded,setLoaded]=useState(false);const [active,setActive]=useState('index');const [cursor,setCursor]=useState({x:-100,y:-100,show:false});
 useEffect(()=>{let t=setTimeout(()=>setLoaded(true),900);return()=>clearTimeout(t)},[]);
 useEffect(()=>{let ctx=gsap.context(()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced)return;
 gsap.utils.toArray('.reveal').forEach(el=>gsap.fromTo(el,{y:55,opacity:0},{y:0,opacity:1,duration:1.15,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%',once:true}}));
 gsap.utils.toArray('.parallax').forEach(el=>gsap.fromTo(el,{yPercent:-7},{yPercent:7,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:1}}));
 gsap.to('.hero-photo',{yPercent:16,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 gsap.utils.toArray('.project').forEach((el,i)=>{
  gsap.fromTo(el,{y:90,autoAlpha:0},{y:0,autoAlpha:1,duration:1.15,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 95%',once:true}});
  gsap.fromTo(el.querySelector('img'),{yPercent:-9,scale:1.14},{yPercent:9,scale:1.14,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1.1}});
 });
 const vision=gsap.timeline({scrollTrigger:{trigger:'.philosophy',start:'top top',end:'bottom bottom',scrub:1}});
 vision.to('.vision-wheel',{rotation:150,ease:'none',duration:1},0)
 .to('.philosophy',{backgroundColor:'#101c2b',color:'#f5f7fa',duration:.35},.5)
 .to('.vision-first',{y:-45,opacity:0,duration:.18},.38)
 .fromTo('.vision-second',{y:45,opacity:0},{y:0,opacity:1,duration:.2},.53)
 .to('.orbit-label b',{rotation:-150,ease:'none',duration:1},0);
 const desktop=()=>window.innerWidth>760;
 const people=gsap.timeline({scrollTrigger:{trigger:'.people-orbit',start:'top top',end:'bottom bottom',scrub:1,invalidateOnRefresh:true}});
 people.to('.photo-wheel',{rotation:100,ease:'none',duration:1},0)
 .to('.people-intro',{y:-100,opacity:0,duration:.14},.04)
 .to('.photo-wheel',{top:()=>desktop()?'50%':'66%',duration:.18,ease:'power1.inOut'},.16)
 .fromTo('.foundation',{opacity:0,y:40},{opacity:1,y:0,duration:.1},.35)
 .to('.foundation',{opacity:0,y:-40,duration:.1},.51)
 .to('.photo-wheel',{left:'25%',top:'50%',scale:()=>desktop()?.6:.26,duration:.15,ease:'power1.inOut'},.58)
 .fromTo('.studio-metrics',{opacity:0,y:50},{opacity:1,y:0,duration:.16},.74);
 gsap.fromTo('.discipline-wheel',{rotation:-40},{rotation:40,ease:'none',scrollTrigger:{trigger:'.closing-orbit',start:'top bottom',end:'bottom top',scrub:1}});
 ScrollTrigger.create({trigger:'.hero',start:'bottom 80px',onEnter:()=>document.querySelector('header').classList.add('past-hero'),onLeaveBack:()=>document.querySelector('header').classList.remove('past-hero')});
 gsap.utils.toArray('.landscape, .development').forEach(el=>ScrollTrigger.create({trigger:el,start:'top 70px',end:'bottom 70px',onToggle:self=>document.querySelector('header').classList.toggle('on-image',self.isActive)}));
 ScrollTrigger.create({trigger:'.philosophy',start:'top top',end:'bottom bottom',onUpdate:self=>document.querySelector('header').classList.toggle('on-vision-dark',self.isActive&&self.progress>.68),onLeave:()=>document.querySelector('header').classList.remove('on-vision-dark'),onLeaveBack:()=>document.querySelector('header').classList.remove('on-vision-dark')});
 ScrollTrigger.create({trigger:'.dark-story',start:'top 70px',end:'bottom top',onToggle:self=>document.querySelector('header').classList.toggle('on-dark',self.isActive)});
 },root);return()=>ctx.revert()},[]);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)})},{rootMargin:'-15% 0px -65% 0px'});document.querySelectorAll('main [id]').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);
 useEffect(()=>{document.body.style.overflow=selected?'hidden':'';const key=e=>{if(e.key==='Escape')setSelected(null)};window.addEventListener('keydown',key);return()=>{document.body.style.overflow='';window.removeEventListener('keydown',key)}},[selected]);
 const openProject=p=>setSelected(p);
 return <div ref={root}>
 <a className="skip-link" href="#about">Skip to content</a>
 <div className={`intro ${loaded?'is-loaded':''}`} aria-hidden="true"><span>Varenne</span><span>Architecture, thoughtfully.</span></div>
 <header><a className="brand" href="#index" aria-label="Varenne home">Varenne<span>Architecture<br/>& Design</span></a><nav aria-label="Main navigation">{[['index','Index'],['work','Work'],['about','About'],['contact','Contact']].map(([id,label],i)=><a key={id} className={active===id?'active':''} href={`#${id}`}>{label}{i<3?',':''}</a>)}</nav></header>
 <main>
 <section className="hero" id="index"><img className="hero-photo" src={image('hero')} alt="Contemporary bronze pavilion standing in a natural meadow beneath a clouded sky" fetchPriority="high"/><div className="hero-shade"/><h1 className={loaded?'arrived':''}>Varenne<br/>Architectural <em>Bureau</em></h1><div className="hero-note"><span>Independent minds.<br/>Enduring spaces.</span><a href="#about" className="scroll-cue" aria-label="Discover the studio"><span>Scroll to discover</span><i/></a></div></section>
 <section className="statement" id="about"><span className="eyebrow reveal">Architecture as a way of seeing</span><RevealTitle>Systematic<br/>Clarity <em>&</em> Creativity</RevealTitle><div className="statement-notes reveal"><p>Sustainability strategy, material efficiency,<br/>passive systems, and lasting value.</p><p>Concept, architecture, interiors,<br/>landscape, and every detail in between.</p></div></section>
 <div className="landscape"><img className="parallax" src={image('house')} alt="Contemporary courtyard home with a curved roof and expansive glass" loading="lazy"/><span>Living with the landscape — The Olive House</span></div>
 <section className="studio section-pad"><div className="studio-facts reveal"><div><span>Practice</span><p>Independent architecture<br/>& interior design</p></div><div><span>Perspective</span><p>Context first.<br/>People always.</p></div><div><span>Services</span><p>From the first question to the final detail — architecture, interiors, landscape, and spatial strategy.</p></div></div><div className="studio-story"><p className="large-copy reveal">Architecture rooted in<br className="desktop"/> precision <em>and</em> emotion.</p><p className="reveal">We design with a deep understanding of context, function, and timeless form — shaping environments that feel effortless, intuitive, and distinctly refined. From quiet homes to shared civic spaces, each project begins with listening.</p><div className="studio-columns reveal"><div><span className="small-label">Our approach</span><p>Observe carefully.<br/>Question assumptions.<br/>Build with purpose.</p></div><div><span className="small-label">Our commitments</span><p>Honest materials.<br/>Environmental responsibility.<br/>Long-term thinking.</p></div></div></div></section>
 <section className="services section-pad"><RevealTitle>Architectural concept,<br/>facade and planning solutions,<br/><em>from vision to reality.</em></RevealTitle><div className="service-table reveal"><span className="small-label">Disciplines</span><div>{[['Architecture','Residential & public buildings'],['Interiors','Private & shared spaces'],['Landscape','Gardens & the spaces between'],['Strategy','Research, concept & feasibility']].map(([a,b])=><div className="service-row" key={a}><span>{a}</span><span>{b}</span><span className="service-cross">+</span></div>)}</div></div></section>
 <section className="process"><RevealTitle>From Sketch<br/><em>to Strategy</em></RevealTitle><InteractiveSketch/><div className="process-copy section-pad reveal"><span>Every line is a question.<br/>Every space, a possibility.</span><div><p>We begin with the essentials — sketches, diagrams, raw outlines. This is where we test the logic of space, the rhythm of movement, and the relationship between people and built form.</p><p>Through a dialogue between intuition and analysis, each idea becomes a clear architectural direction. Thoughtful, adaptable, and ready to be built.</p></div></div><div className="development"><img className="parallax" src={image('interior')} alt="Sunlight crossing a travertine gallery and sculptural staircase" loading="lazy"/><div><RevealTitle>Precision in<br/><em>Development</em></RevealTitle><p className="reveal">The idea takes on architectural clarity.<br/>Material, proportion, and light become one.</p></div></div></section>
 <section className="projects section-pad" id="work"><div className="section-heading reveal"><span>Selected Projects (8)</span><span>Architecture / Interior / Landscape</span></div><div className="project-grid">{projects.map((p,i)=><button className={`project project-${i}`} key={p.name} onClick={()=>openProject(p)} onMouseMove={e=>setCursor({x:e.clientX,y:e.clientY,show:true})} onMouseLeave={()=>setCursor(c=>({...c,show:false}))} aria-label={`Explore ${p.name}`}><div className="project-photo"><img src={image(p.image)} loading="lazy" alt={`${p.name} — ${p.type} architectural concept`} style={{objectPosition:i===3?'85% 60%':i===4?'20% 70%':'center'}}/><span className="project-open">Explore project</span></div><div className="project-caption"><span>{p.name}<small>{p.type} · {p.place}</small></span><span>{p.area}</span></div></button>)}</div></section>
 <VisionWheel/>
 <div className="dark-story"><StudioOrbit/><ClosingOrbit/><EditorialFooter/></div>
 </main>
 <div className={`cursor ${cursor.show&&!selected?'visible':''}`} style={{left:cursor.x,top:cursor.y}} aria-hidden="true">Explore</div>
 {selected&&<ProjectModal project={selected} close={()=>setSelected(null)}/>}
 </div>
}
function ProjectModal({project,close}){const closeRef=useRef();useEffect(()=>{const previous=document.activeElement;closeRef.current.focus();return()=>previous?.focus()},[]);return <div className="modal-backdrop" onClick={close}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={e=>e.stopPropagation()} onKeyDown={e=>{if(e.key==='Tab'){e.preventDefault();closeRef.current.focus()}}}><button ref={closeRef} className="close-modal" onClick={close} aria-label="Close project">Close <span>×</span></button><img src={image(project.image)} alt={project.name}/><div className="modal-info"><span className="small-label">{project.type} · {project.year}</span><h2 id="project-title">{project.name}</h2><p>{project.description}</p><div className="modal-meta"><span>{project.place}</span><span>{project.area}</span><span>Architectural concept</span></div></div></section></div>}
createRoot(document.getElementById('root')).render(<App/>);
