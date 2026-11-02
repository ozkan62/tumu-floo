import {readdir,readFile,stat} from 'node:fs/promises';
import {join,resolve} from 'node:path';
const root=resolve('dist');
async function walk(dir){return (await Promise.all((await readdir(dir,{withFileTypes:true})).map(d=>d.isDirectory()?walk(join(dir,d.name)):join(dir,d.name)))).flat();}
const files=await walk(root),html=files.filter(f=>f.endsWith('.html'));
const problems=[];let assets=0,links=0;
async function exists(p){try{return (await stat(p)).isFile()}catch{return false}}
for(const f of html){const text=await readFile(f,'utf8');if((text.match(/<h1(?:\s|>)/g)||[]).length!==1)problems.push(`${f}: expected one H1`);if(!text.includes('lang="id"'))problems.push(`${f}: missing language`);
for(const [,url] of text.matchAll(/(?:src|href)="(\/[^"]*)"/g)){const path=decodeURI(url.split(/[?#]/)[0]);if(!path)continue;const target=join(root,path);const okay=await exists(target)||await exists(join(target,'index.html'));if(!okay)problems.push(`${f}: missing ${url}`);if(/\.(webp|jpeg|svg|png|css|js)$/.test(path))assets++;else links++;}
if(f.includes('tumu-floo-aksesori-handmade')&&/RISET KEYWORD|241063119|<mark[\s>]/.test(text))problems.push('Article contains excluded research/highlight markup');
}
console.log(JSON.stringify({pages:html.length,assetReferences:assets,internalLinks:links,problems},null,2));if(problems.length)process.exitCode=1;
