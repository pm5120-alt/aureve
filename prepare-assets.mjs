import sharp from 'sharp';
import {readFile,mkdir} from 'node:fs/promises';
const {sources}=JSON.parse(await readFile('asset-sources.json','utf8'));
await mkdir('public/images',{recursive:true});
for(const [name,path] of Object.entries(sources)) {
 await sharp(path).resize({width:name==='hero'?1800:1200,withoutEnlargement:true}).webp({quality:84}).toFile(`public/images/${name}.webp`);
}
console.log('Six original photographs optimized to WebP.');
