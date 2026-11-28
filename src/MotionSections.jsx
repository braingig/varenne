import React,{useEffect,useRef} from 'react';

export function InteractiveSketch(){
 const host=useRef(null),canvas=useRef(null),move=useRef(()=>{});
 useEffect(()=>{
  const node=canvas.current,ctx=node.getContext('2d'),img=new Image();let raf=0,spots=[],width=0,height=0,disposed=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function paint(time=performance.now()){
   ctx.clearRect(0,0,width,height);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
   const scale=Math.min(width/img.width,height/img.height),w=img.width*scale,h=img.height*scale;
   ctx.drawImage(img,(width-w)/2,(height-h)/2,w,h);
   spots=spots.filter(p=>time-p.t<1450);
   ctx.globalCompositeOperation='destination-out';
   spots.forEach(p=>{const age=(time-p.t)/1450,alpha=Math.sin(Math.PI*(.12+age*.88))*.52;const r=95+age*45;
    const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,`rgba(0,0,0,${alpha})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(p.x-r,p.y-r,r*2,r*2);
   });
   if(spots.length)raf=requestAnimationFrame(paint);else raf=0;
  }
  const resize=()=>{if(!img.complete||!img.naturalWidth)return;const box=host.current.getBoundingClientRect();width=node.width=Math.round(box.width);height=node.height=Math.round(box.height);paint()};
  img.onload=()=>{if(!disposed)resize()};img.src='/images/sketch.jpg';
  move.current=e=>{if(reduced||!img.complete)return;const box=host.current.getBoundingClientRect();spots.push({x:e.clientX-box.left,y:e.clientY-box.top,t:performance.now()});if(spots.length>35)spots.shift();if(!raf)raf=requestAnimationFrame(paint)};
  const observer=new ResizeObserver(resize);observer.observe(host.current);
  return()=>{disposed=true;cancelAnimationFrame(raf);observer.disconnect();move.current=()=>{}};
 },[]);
 return <div className="sketch-interactive" ref={host} onPointerMove={e=>move.current(e)}><img src="/images/sketch.jpg" alt="Interactive hand-drawn architectural concept study"/><canvas ref={canvas} aria-hidden="true"/><span className="sketch-hint">Move through an idea</span></div>;
}
export function VisionWheel(){return <section className="philosophy" aria-label="Our design philosophy"><div className="vision-stage"><div className="vision-titles"><h2 className="vision-title vision-first">Refined & Bold<br/>Essential</h2><h2 className="vision-title vision-second">Simplicity & Clarity<br/>of Approach</h2></div><div className="vision-wheel" aria-hidden="true"><svg viewBox="0 0 800 800"><defs><radialGradient id="ray-fade"><stop offset=".12" stopColor="white" stopOpacity="0"/><stop offset="1" stopColor="white"/></radialGradient><mask id="ray-mask"><rect width="800" height="800" fill="url(#ray-fade)"/></mask></defs><g mask="url(#ray-mask)">{Array.from({length:8},(_,i)=><path key={i} d="M400 400 C440 400 575 405 655 425 S750 470 790 440" transform={`rotate(${i*45} 400 400)`}/>)}</g></svg>{Array.from({length:8},(_,i)=><span className="orbit-label" key={i} style={{'--angle':`${i*45}deg`}}><b>{String(i+1).padStart(2,'0')}</b></span>)}</div></div></section>}
const photos=['studio','models','house','studio','interior','models','garden','studio','brick','models','timber','studio','coast','models','hotel','garden'];
export function StudioOrbit(){return <section className="people-orbit" id="people"><div className="people-stage"><span className="people-label">People &<br/>Process</span><h2 className="people-intro">A studio shaped by<br/>clarity, trust, and a<br/>collective pursuit of<br/>thoughtful design.</h2><div className="photo-field" aria-hidden="true"><div className="photo-wheel">{photos.map((photo,i)=><div className="orbit-photo" key={i} style={{'--tile-angle':`${i*360/photos.length}deg`}}><img src={`/images/${photo}.jpg`} alt="" loading="lazy"/></div>)}</div></div><div className="foundation"><h2>One shared<br/>foundation.</h2><div><p>Design grounded in material logic,<br/>passive strategies, and responsibility.</p><p>Spaces made for people,<br/>with care for what comes next.</p></div></div><div className="studio-metrics">{[['04','Design','disciplines'],['08','Selected','concepts'],['∞','Ways of','seeing']].map(([a,b,c])=><div className="studio-metric" key={a}><strong>{a}</strong><span>{b}<br/>{c}</span></div>)}</div></div></section>}
const disciplines=['Architecture','Interiors','Landscape','Strategy','Material','Light','Context','People','Form','Space','Nature','Craft'];
export function ClosingOrbit(){return <section className="closing-orbit"><div className="discipline-wheel" aria-hidden="true">{disciplines.map((d,i)=><span key={d} style={{'--badge-angle':`${i*30}deg`}}><b>{d}</b></span>)}</div><h2>Different<br/>Perspectives.<br/>One Considered<br/>Vision.</h2></section>}
export function EditorialFooter(){return <footer className="editorial-footer" id="contact"><div className="footer-columns"><a className="footer-studio" href="#index">Varenne<span>Architecture<br/>& Design</span></a><div><span className="footer-category">Navigation</span><div><a href="#index">Index</a><a href="#about">About</a><a href="#work">Work</a><a href="#people">People</a><a href="mailto:hello@varenne.studio">Start a project</a></div></div><div><span className="footer-category">Contact</span><div><a href="mailto:hello@varenne.studio">hello@varenne.studio</a><span>By appointment</span></div></div><div><span className="footer-category">Practice</span><div><span>Architecture</span><span>Interiors</span><span>Landscape</span><span>Strategy</span></div></div><div><span className="footer-category">Approach</span><div><span>Context first.</span><span>People always.</span><span>Architecture, thoughtfully.</span></div></div></div><a className="footer-wordmark" href="#index" aria-label="Varenne, back to top">VARENNE</a><div className="editorial-bottom"><span>All rights reserved</span><span>Concept studio · Illustrative projects</span><span>Independent architecture & design</span><span>© {new Date().getFullYear()} Varenne</span></div></footer>}
