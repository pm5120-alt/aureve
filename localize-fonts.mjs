import {mkdir,writeFile} from 'node:fs/promises';
const url='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;450;500;600&display=swap';
let css=await (await fetch(url,{headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'}})).text();
const latin=[...css.matchAll(/\/\* latin \*\/\s*(@font-face\s*\{[^}]+\})/g)];
if(latin.length)css=latin.map(m=>m[1]).join('\n');
await mkdir('public/fonts',{recursive:true});
const urls=[...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))];
for(let i=0;i<urls.length;i++){const u=urls[i];const extension=u.split('.').pop();const name=`font-${i}.${extension}`;await writeFile(`public/fonts/${name}`,Buffer.from(await (await fetch(u)).arrayBuffer()));css=css.split(u).join(`/fonts/${name}`);}
await writeFile('public/fonts/fonts.css',css);
for(const [name,url] of Object.entries({Cormorant:'https://raw.githubusercontent.com/google/fonts/main/ofl/cormorantgaramond/OFL.txt',DMSans:'https://raw.githubusercontent.com/google/fonts/main/ofl/dmsans/OFL.txt'})){const res=await fetch(url);if(!res.ok)throw new Error(`License fetch failed: ${name}`);await writeFile(`public/fonts/${name}-OFL.txt`,await res.text());}
console.log(`Self-hosted ${urls.length} font files with OFL licenses.`);
