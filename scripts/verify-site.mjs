import {readFile,access} from 'node:fs/promises';
import {projects,team} from '../src/data.js';
const errors=[];
const routes=['','work','about','contact','legal',...projects.map(p=>'work/'+p.slug)];
const assets=new Set(['hero','house','interior','studio','models','sketch','team-hero',...team.map(t=>t.image),...projects.flatMap(p=>p.gallery.map(g=>g.image))]);
if(new Set(projects.map(p=>p.slug)).size!==projects.length)errors.push('Duplicate project paths.');
for(const p of projects){if(!p.name||!p.description||!p.story||!p.approach||p.gallery.length<2)errors.push('Incomplete project: '+p.slug)}
for(const route of routes){try{const html=await readFile('dist/'+(route?route+'/':'')+'index.html','utf8');if(!html.includes('<title>')||!html.includes('rel="canonical"'))errors.push('Missing page metadata: '+route)}catch{errors.push('Missing static page: '+route)}}
for(const name of assets){try{const bytes=await readFile('public/images/'+name+'.jpg');if(bytes[0]!==255||bytes[1]!==216)errors.push('Invalid JPEG: '+name);await access('dist/images/'+name+'.jpg')}catch{errors.push('Missing image: '+name)}}
const services=await readFile('src/ServicesSection.jsx','utf8');if(services.includes('<p className="office-note">'))errors.push('Removed office label is still present.');
for(const path of ['dist/404.html','dist/sitemap.xml','dist/robots.txt']){try{await access(path)}catch{errors.push('Missing '+path)}}
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(`Verified ${routes.length} static pages, ${projects.length} complete project records, ${assets.size} JPEG assets, metadata and route support.`);
