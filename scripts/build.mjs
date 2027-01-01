import {writeFile,copyFile,readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {browserModule} from 'lean4bricks/scripts/export-course.mjs';
import {createNodeChecker} from 'lean4bricks/scripts/lean-node.mjs';
import {makeProofChecker} from 'lean4bricks/proof.js';
import {worlds,read} from './source.mjs';
import {problems} from './lean.mjs';
import {palette} from './toolbox.mjs';
import early from '../lessons1.mjs';
import middle from '../lessons2.mjs';
import late from '../lessons3.mjs';
import {referenceLibrary} from './reference.mjs';

const docs={...early,...middle,...late};
const gameUrl='https://adam.math.hhu.de/g/emilyriehl/reintroductiontoproofs';
const upstream='https://github.com/emilyriehl/ReintroductionToProofs/blob/cca2b5de08d5ac0f265e04013572605edec6cee4/';
const plain=s=>s.replaceAll('&mdash;','—').replaceAll('&ldquo;','“').replaceAll('&rdquo;','”')
  .replaceAll('&nbsp;',' ').replaceAll('\\\\','\\').replaceAll('\\"','"').trim();
const opening=s=>plain(s.match(/^Introduction\s+"((?:[^"\\]|\\.)*)"/m)?.[1]??'');
const gameIntro=opening(read('Game.lean'));

function original(problem,source,world,edition) {
  const hints=[];
  // Keep alternative branches separate when previewing the author's hints.
  const body=source.s.indexOf(':= by',source.s.indexOf('\nStatement '))+5;
  const prefix=[],alternatives=[];
  let last=body,branch=false;
  for(const m of source.s.matchAll(/^[ \t]*Hint\s+[^"]*"((?:[^"\\]|\\.)*)"/gm)){
    const indent=m[0].length-m[0].trimStart().length;
    for(const line of source.s.slice(last,m.index).split('\n')){
      if(!line.trim()||line.trim().startsWith('--'))continue;
      if(line.trim()==='Branch') {branch=true;alternatives.length=0;continue;}
      if(!line.startsWith('    '))branch=false;
      (branch?alternatives:prefix).push(line.trim());
    }
    if(indent<4)branch=false;
    hints.push({text:plain(m[1]),line:source.s.slice(0,m.index).split('\n').length,
      after:(branch?[...prefix,...alternatives]:prefix).join('\n')});
    last=m.index+m[0].length;
  }
  return {language:'en',sourceUrl:upstream+source.path,title:problem.title,
    description:'Original English notes by Emily Riehl. These describe the original game. Follow the adapted lesson for updated mathematical notation, controls and available tactics.',
    intro:plain(problem.intro),conclusion:plain(problem.conclusion),hints,
    worldTitle:edition.en,worldIntro:opening(world.world),gameTitle:'Reintroduction to Proofs',
    gameIntro,reviewFields:[],fallbackFields:[]};
}

function lesson(problem,row,english) {
  const [title,zh,why,how,finish,en,reason,action,done]=row;
  assert.equal(row.length,9);
  assert.ok(row.every(field=>typeof field==='string'&&field.trim()),problem.key);
  let intro=english?en:zh;
  let operation=english?action:how;
  if (problem.key==='1-1') {
    intro+=(english?' Click a brick to add it. Lean checks each step automatically. Undo removes the last step.':
      ' 点积木就会加入一步，Lean 自动检查。「撤销」只退回一步。');
  }
  if (problem.key==='1-2') {
    intro=(english?'A proposition is a statement such as “2 is even”. Declaring it does not prove it. ':'命题是有真假的陈述，例如“2 是偶数”。声明一个命题并不等于证明它。')+intro;
  }
  if (problem.key==='1-3') intro+=(english?' After selecting a name, click the brick. Edit a wrong choice directly on the placed brick.':' 选完再点积木。选错可以直接改工作区那一行的参数。');
  if (problem.steps.some(s=>s.startsWith('induction '))&&problem.steps.includes('rename_i k hk'))
    operation+=english?' In the successor case use rename_i k hk to name the number and the induction hypothesis.':' 在后继分支用 rename_i k hk 给数和归纳假设取名。';
  if (problem.steps[0]?.startsWith('refine ') && !operation.includes('refine')) {
    operation=(english?'Start with refine. Choose the template with '+(problem.steps[0].split('?_').length-1)+' slots. ':
      '先用 refine，选择含 '+(problem.steps[0].split('?_').length-1)+' 个空位的模板。')+operation;
  }
  const names=problem.steps.filter(s=>s.startsWith('intro ')).map(s=>s.slice(6));
  if(names.length && names.length<=5 && problem.steps.some(s=>/^(?:let|have|rcases|match|rw|funext) /.test(s)||/[.]\d/.test(s)))
    operation+=(english?' Suggested names for intro, in order: ':' 依次引入时，建议使用这些名字以匹配菜单里的表达式：')+names.join(', ')+ (english?'.':'。');
  if (problem.key==='17-6') operation+=english?' To construct the dependent pair, use the two-slot template.':' 构造依赖对时用两个空位的模板。';
  const recovery=errorGuidance(problem,english);
  const hints=[{text:english?reason:why,anchor:'stage',trigger:'help'},
    {text:operation,anchor:'toolbox',trigger:'help'},
    {text:recovery,anchor:'stage',trigger:'error'}];
  return {title:english?problem.title:title,intro,hints,conclusion:english?done:finish,
    courseTitle:english?'Reintroduction to Proofs':'证明再入门 · 积木版'};
}

function errorGuidance(p,en) {
  const pair=p.key==='10-6' ? ['用题给的 dne。直接使用经典排中律虽然能证明目标，却不能说明它怎样从所给原则推出。','Use the supplied dne. Invoking excluded middle directly does not establish the requested implication.']
    : p.key==='1-3' ? ['看目标 B。x 的类型是 A，不能代替 B 的元素。请在工作区更换选择。','The goal is B. An x of type A cannot stand in for an element of B. Change the choice on the placed brick.']
    : p.key==='1-5' ? ['p 是 P 的证明。现在要提供命题本身，请看哪个名字的类型是 Prop。','The term p proves P. Look for a proposition itself, a name whose type is Prop.']
    : p.steps.some(s=>s.startsWith('rw ')) ? ['核对改写方向和位置。这里的 rw 有时会自动证明最后的等式，目标消失后请勿追加 rfl。','Check the direction and location. Here rw may close an equality automatically. If there are no goals left, remove the extra rfl.']
    : p.steps.some(s=>s.startsWith('rcases ')||s.startsWith('cases ')) ? ['展开当前分支的假设列表。前一分支中的局部名字不能在这里使用。可撤销一步再选。','Check the local names in the active branch. Names from a previous branch are out of scope. Undo one step to try again.']
    : p.steps.some(s=>s.startsWith('use ')) ? ['先看目标是否仍以 ∃ 开头。给出见证后，下一步要证明它满足条件。','Does the goal still start with ∃? Once you supply a witness, prove the remaining condition.']
    : p.steps.some(s=>s.startsWith('apply ')) ? ['用 apply 时，先把规则的结论和当前目标比较；用 exact 时，要给出完整的证明项。','For apply compare the conclusion of the rule with the current goal. For exact supply a complete term.']
    : ['把所选项的类型与 ⊢ 后的目标比较。可直接修改工作区里的参数，或点「撤销」再试。','Compare the type of the chosen term with the goal after ⊢. Edit the placed brick or use Undo to retry.'];
  return pair[en?1:0];
}

const raw={schemaVersion:1,id:'proofs',language:'zh',title:'证明再入门 · 积木版',
  sourceUrl:gameUrl,worlds:[],library:referenceLibrary(worlds)};
const worker=await createNodeChecker();
const check=makeProofChecker(worker.check);
let index=0;
try {
  for(const [w,world] of worlds.entries()){
    const ed=docs[world.id];
    assert.equal(ed.levels.length,world.levels.length,world.id);
    const unit={id:world.id,title:ed.zh,description:ed.intro,prerequisites:world.prerequisites,
      editions:{en:{title:ed.en,description:ed.introEn}},levels:[]};
    for(const [i,source] of world.levels.entries()){
      const p=problems[index++];
      assert.equal(p.key,source.key);
      const proof=p.steps.join('\n');
      const task={id:p.id,context:p.context,theoremHeader:p.theoremHeader,
        statement:p.statement,prelude:p.prelude,withoutChoice:p.key==='10-6'};
      const result=await check(task,proof,undefined,{steps:p.steps});
      assert.equal(result.completion,'proof',p.key+' '+result.message+' '+JSON.stringify(result.diagnostics));
      assert.equal(result.stepGoals.length,p.steps.length+1);
      assert.ok(result.stepGoals.slice(0,-1).every(goals=>goals?.length),p.key);
      const first=i===0;
      const row=ed.levels[i];
      const zh=lesson(p,row,false), en=lesson(p,row,true);
      const blocks=palette(p,result.stepGoals);
      const rules=new Set(p.steps.filter(s=>s.startsWith('rw ')).flatMap(s=>
        s.match(/\b(?:zero_add|add_succ|succ_add|pred_comp_succ)\b/g)??[]));
      const priorTheorems=[...rules].map(name=>{
        const signature=raw.library.theorems.find(t=>t.name==='Nat.'+name)?.signature??'pred ∘ succ = id';
        return {name,declaration:name+' : '+signature};
      });
      const level={priorTheorems,...task,...zh,editions:{en},blocks,composable:true,showTacticNames:true,
        sourceNotesOnly:true,originalLesson:original(p,source,world,ed),
        sourceUrl:gameUrl.replace('/g/','/#/g/')+'/world/'+world.id+'/level/'+(i+1),
        upstreamFile:source.path,upstreamTitle:p.title,fixtures:{valid:[proof],invalid:[]}};
      if(first)level.readings=[{lang:'zh',title:ed.zh,body:ed.intro},{lang:'en',title:ed.en,body:ed.introEn}];
      unit.levels.push(level);
    }
    raw.worlds.push(unit);
    console.log(w+1,world.id,unit.levels.length);
  }
} finally {await worker.dispose();}
assert.equal(index,158);
const base=await readFile('course/compiled.mjs','utf8');
const combined=`import {levels as original} from './proofs.mjs';
import {levels as practice} from './practice.mjs';
export const levels = [...original,...practice.map(l=>({...l,gameTitle:'热身 · Warm-up',
  courseTitle:'原创热身',editions:{en:{...l.editions.en,courseTitle:'Original warm-up'}}}))];
export const sourceByLevel=new Map(levels.filter(l=>l.sourceUrl).map(l=>[l.id,l.sourceUrl]));
`;
const main=browserModule(raw);
for(const folder of ['course','dist/course']) {
  await writeFile(folder+'/practice.mjs',base);
  await writeFile(folder+'/proofs.mjs',main);
  await writeFile(folder+'/compiled.mjs',combined);
}
await copyFile('upstream/LICENSE','dist/LICENSE-original');
