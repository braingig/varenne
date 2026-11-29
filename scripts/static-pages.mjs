import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {projects} from '../src/data.js';
const origin='https://varenne-architecture.braingigllc.chatgpt.site';
const source=await readFile('dist/index.html','utf8');
const routes=[['','Varenne — Architecture & Design','Thoughtful architecture, interiors, and landscapes. An independent studio guided by clarity, context, and craft.'],['work','Work — Varenne','Explore Varenne’s architecture, interiors, and landscape concepts in grid, list, and gallery views.'],['about','About — Varenne','Meet the ideas and people behind Varenne’s considered approach to architecture.'],['contact','Contact — Varenne','Start a conversation with Varenne about your next project.'],['legal','Site Information — Varenne','Information about this illustrative architecture portfolio and its generated imagery.'],...projects.map(p=>['work/'+p.slug,p.name+' — Varenne',p.description])];
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for(const [path,title,description] of routes){const html=source.replace(/<title>.*?<\/title>/,`<title>${escape(title)}</title>`).replace(/<meta name="description" content="[^"]*"\s*\/>/,`<meta name="description" content="${escape(description)}"/>`).replace('</head>',`<link rel="canonical" href="${origin}/${path}"/><meta property="og:title" content="${escape(title)}"/><meta property="og:description" content="${escape(description)}"/><meta property="og:type" content="website"/><meta property="og:url" content="${origin}/${path}"/></head>`);const dir='dist'+(path?'/'+path:'');await mkdir(dir,{recursive:true});await writeFile(dir+'/index.html',html)}
await writeFile('dist/404.html',source.replace(/<title>.*?<\/title>/,'<title>Page not found — Varenne</title>'));
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(([p])=>`<url><loc>${origin}/${p}</loc></url>`).join('')+'</urlset>');
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`Prepared ${routes.length} static routes, sitemap, and 404 page.`);
