import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../upstream/'+path,import.meta.url),'utf8');
const game=read('Game.lean');
function imports(s) {
  return [...s.matchAll(/^import (Game\.Levels\.[\w.]+)/gm)].map(m=>m[1].replaceAll('.','/')+'.lean');
}
export const worlds=imports(game).map((worldPath,w)=>{
  const id=worldPath.split('/').pop().replace('.lean','');
  const world=read(worldPath);
  const prerequisites=[...game.matchAll(/^Dependency (\w+) → (\w+)/gm)].filter(m=>m[2]===id).map(m=>m[1]);
  const levels=imports(world).map((path,i)=>{
    const s=read(path);
    const key=(w+1)+'-'+(i+1);
    if(Number(s.match(/^Level\s+(\d+)/m)?.[1])!==i+1) throw Error(path);
    return {key,path,s};
  });
  return {id,worldPath,world,prerequisites,levels};
});
export {read};

export function extract({s,key}) {
  const [head,body] = s.split(/^Statement\s+/m)[1].split(/:=\s*by\b(.*)/s);
  let header=head.replace(/^\(preamble[\s\S]*?\)\s*:/,':').replace(/^[\w.]+\s+/,'').replace(/\s+/g,' ').trim();
  if (key==='10-6') header='{P : Prop} (dne : ∀ S : Prop, ¬ ¬ S → S) : P ∨ ¬ P';
  const lines=body.replace(/^\s*Hint\s+[^"]*"(?:[^"\\]|\\.)*"/gm,'')
    .replace(/^--.*$/gm,'').split(/\n(?=\S)/)[0].split('\n');
  const steps=[];
  let branch=false;
  for (const line of lines) {
    const code=line.replace(/--.*/,'').trim();
    if (!code) continue;
    if(code==='Branch'){branch=true;continue;}
    if(branch && /^    /.test(line)) continue;
    branch=false;
    if(code.startsWith('|')) steps[steps.length-1]+=' '+code;
    else steps.push(code);
  }
  const attrs=field=>(s.match(new RegExp('^'+field+'\\s+"((?:[^"\\\\]|\\\\.)*)"','m'))?.[1]??'').replaceAll('\\\\','\\').replaceAll('\\"','"').trim();
  return {...declaration(header,key),steps,title:attrs('Title'),intro:attrs('Introduction'),conclusion:attrs('Conclusion')};
}

export function declaration(header,key) {
  const context=[];
  let depth=0,start;
  for(let i=0;i<header.length;i++){
    const ch=header[i];
    if(!depth && ch===':') {
      const statement=header.slice(i+1).trim();
      return {header,context,statement};
    }
    if('({['.includes(ch)) {if(!depth)start=i+1;depth++;}
    else if(')}]'.includes(ch) && --depth===0) context.push(header.slice(start,i));
  }
  throw Error(key+' '+header);
}
