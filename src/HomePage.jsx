import React,{useState,useEffect,useRef} from 'react';

import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import './style.css';
import ServicesSection from './ServicesSection';
import {InteractiveSketch,VisionWheel,StudioOrbit,ClosingOrbit,EditorialFooter} from './MotionSections';
gsap.registerPlugin(ScrollTrigger);
import {projects,image,projectHref} from './data';

function RevealTitle({children,className=''}){return <h2 className={`reveal ${className}`}>{children}</h2>}
export default function HomePage(){
 const root=useRef(); const [loaded,setLoaded]=useState(false);const [cursor,setCursor]=useState({x:-100,y:-100,show:false});
 useEffect(()=>{let t=setTimeout(()=>setLoaded(true),900);return()=>clearTimeout(t)},[]);
 useEffect(()=>{let ctx=gsap.context(()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced)return;
 gsap.utils.toArray('.reveal').forEach(el=>gsap.fromTo(el,{y:55,opacity:0},{y:0,opacity:1,duration:1.15,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%',once:true}}));
 gsap.utils.toArray('.parallax').forEach(el=>gsap.fromTo(el,{yPercent:-7},{yPercent:7,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:1}}));
 gsap.to('.hero-photo',{yPercent:16,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 gsap.fromTo('.services-line',{yPercent:105},{yPercent:0,duration:1.1,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.services-statement',start:'top 88%',once:true}});
 gsap.fromTo('.office-rule',{scaleX:0},{scaleX:1,duration:1,stagger:.045,ease:'power2.out',scrollTrigger:{trigger:'.office-directory',start:'top 90%',once:true}});
 gsap.fromTo('.office-row-inner',{yPercent:110},{yPercent:0,duration:.85,stagger:.045,ease:'power3.out',scrollTrigger:{trigger:'.office-directory',start:'top 90%',once:true}});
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
 },root);return()=>ctx.revert()},[]);
 return <div ref={root}>


 <main>
 <section className="hero" id="index"><img className="hero-photo" src={image('hero')} alt="Contemporary bronze pavilion standing in a natural meadow beneath a clouded sky" fetchPriority="high"/><div className="hero-shade"/><h1 className={loaded?'arrived':''}>Varenne<br/>Architectural <em>Bureau</em></h1><div className="hero-note"><span>Independent minds.<br/>Enduring spaces.</span><a href="#about" className="scroll-cue" aria-label="Discover the studio"><span>Scroll to discover</span><i/></a></div></section>
 <section className="statement" id="about"><span className="eyebrow reveal">Architecture as a way of seeing</span><RevealTitle>Systematic<br/>Clarity <em>&</em> Creativity</RevealTitle><div className="statement-notes reveal"><p>Sustainability strategy, material efficiency,<br/>passive systems, and lasting value.</p><p>Concept, architecture, interiors,<br/>landscape, and every detail in between.</p></div></section>
 <div className="landscape" data-nav-theme="paper"><img className="parallax" src={image('house')} alt="Contemporary courtyard home with a curved roof and expansive glass" loading="lazy"/><span>Living with the landscape — The Olive House</span></div>
 <section className="studio section-pad"><div className="studio-facts reveal"><div><span>Practice</span><p>Independent architecture<br/>& interior design</p></div><div><span>Perspective</span><p>Context first.<br/>People always.</p></div><div><span>Services</span><p>From the first question to the final detail — architecture, interiors, landscape, and spatial strategy.</p></div></div><div className="studio-story"><p className="large-copy reveal">Architecture rooted in<br className="desktop"/> precision <em>and</em> emotion.</p><p className="reveal">We design with a deep understanding of context, function, and timeless form — shaping environments that feel effortless, intuitive, and distinctly refined. From quiet homes to shared civic spaces, each project begins with listening.</p><div className="studio-columns reveal"><div><span className="small-label">Our approach</span><p>Observe carefully.<br/>Question assumptions.<br/>Build with purpose.</p></div><div><span className="small-label">Our commitments</span><p>Honest materials.<br/>Environmental responsibility.<br/>Long-term thinking.</p></div></div></div></section>
 <ServicesSection/>
 <section className="process"><RevealTitle>From Sketch<br/><em>to Strategy</em></RevealTitle><InteractiveSketch/><div className="process-copy section-pad reveal"><span>Every line is a question.<br/>Every space, a possibility.</span><div><p>We begin with the essentials — sketches, diagrams, raw outlines. This is where we test the logic of space, the rhythm of movement, and the relationship between people and built form.</p><p>Through a dialogue between intuition and analysis, each idea becomes a clear architectural direction. Thoughtful, adaptable, and ready to be built.</p></div></div><div className="development" data-nav-theme="paper"><img className="parallax" src={image('interior')} alt="Sunlight crossing a travertine gallery and sculptural staircase" loading="lazy"/><div><RevealTitle>Precision in<br/><em>Development</em></RevealTitle><p className="reveal">The idea takes on architectural clarity.<br/>Material, proportion, and light become one.</p></div></div></section>
 <section className="projects section-pad" id="work"><div className="section-heading reveal"><span>Selected Projects (8)</span><span>Architecture / Interior / Landscape</span></div><div className="project-grid">{projects.map((p,i)=><a className={`project project-${i}`} key={p.name} href={projectHref(p)} onMouseMove={e=>setCursor({x:e.clientX,y:e.clientY,show:true})} onMouseLeave={()=>setCursor(c=>({...c,show:false}))} aria-label={`Explore ${p.name}`}><div className="project-photo"><img src={image(p.image)} loading="lazy" alt={`${p.name} — ${p.type} architectural concept`} style={{objectPosition:i===3?'85% 60%':i===4?'20% 70%':'center'}}/><span className="project-open">Explore project</span></div><div className="project-caption"><span>{p.name}<small>{p.type} · {p.place}</small></span><span>{p.area}</span></div></a>)}</div><a className="all-work-link reveal" href="/work">Explore all work</a></section>
 <VisionWheel/>
 <div className="dark-story" data-nav-theme="paper"><StudioOrbit/><ClosingOrbit/><EditorialFooter/></div>
 </main>
 <div className={`cursor ${cursor.show?'visible':''}`} style={{left:cursor.x,top:cursor.y}} aria-hidden="true">Explore</div>

 </div>
}