// Generate a stable index that separates teaching position from upstream IDs.
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {levels} from '../dist/course/compiled.mjs';
import {curriculum} from './curriculum.mjs';
const base='https://ai4mathematics.github.io/reintroductiontoproofs_bricks/';
const lines=[
  '# 课程目录 · Course index','',
  '按现在的教学顺序排列。点中文或英文标题直接开始。原版编号链接至相应的 Lean 源文件，补充关有独立标识。','',
  'Choose a title to play in that language. The source column preserves the original numbering even where the teaching order has changed.','',
  '[中文地图]('+base+'?level=proofs-1-1&map=1&lang=zh) · [World map]('+base+'?level=proofs-1-1&map=1&lang=en)',''
];
let i=0;
for(const [n,world] of curriculum.entries()){
  const info=levels[0].authoredCourse.worlds[n];
  lines.push('## '+(n+1)+' · '+info.title+' / '+info.editions.en.title,'',
    '| 教学序号 | 中文 | English | 原版 · Source |','|---|---|---|---|');
  for(const item of world.levels){
    const level=levels[i++];
    assert.equal(level.id,'proofs-'+item.key);
    const page=lang=>base+'?level='+level.id+'&lang='+lang+'&mode=blocks';
    const source=level.supplement?'补充 · Added':'['+item.key+'](upstream/'+item.path+')';
    lines.push('| '+(n+1)+'-'+item.position+' | ['+level.title+']('+page('zh')+') | ['+
      level.editions.en.title+']('+page('en')+') | '+source+' |');
  }
  lines.push('');
}
assert.equal(i,180);
const file=lines.join('\n');
if(process.argv.includes('--write'))await writeFile('COURSE.md',file);
else assert.ok((await readFile('COURSE.md','utf8'))===file,'Rebuild COURSE.md with npm run catalog');
console.log('Course index matches the built edition ('+i+' lessons)');
