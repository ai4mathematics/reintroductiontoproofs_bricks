// Invoked on request by the studio. Do not store a solution as a student's
// draft, issue editor commands, or try to replace Lean's type checker.
const card=(text,anchor='stage')=>({text,anchor,plain:true,trigger:'help'});

function tacticAt(source,result) {
  const line=result?.diagnostics?.find(d=>d.severity==='error' && d.sourceLine)?.sourceLine;
  const steps=source.trimEnd().split('\n');
  return (steps[line?line-1:steps.length-1]||'').trim().replace(/^·\s*/u,'').split(/\s+/u)[0];
}

// Prefer the actual failed command to the topic of the whole lesson. A
// mistake introducing a variable should not produce a tip about a later rw.
function error({level,source,result,language}){
  if(result.blockedTheorem||result.placeholder||result.failed) return null;
  const op=tacticAt(source,result);
  const message=result.diagnostics?.find(d=>d.severity==='error')?.message??'';
  const note=(zh,en)=>({...card(language==='en'?en:zh),trigger:'error'});
  if (/unknown (identifier|constant)/iu.test(message)) return note(
    '对照当前变量与假设，确认大小写和下标。上一分支里的名字可能已经不能用了。',
    'Compare spelling, case and subscripts with the current context. A name from an earlier branch may be out of scope.');
  if (/no goals to be solved/iu.test(message)) return note(
    '上一步已完成所有目标。删掉多出来的这一步即可。',
    'The previous step closed the last goal. Remove the extra step.');
  if(level.id==='proofs-10-6' && !message) return null;
  if(['proofs-1-3','proofs-1-5'].includes(level.id) && op==='exact') return null;
  if(level.id==='proofs-1-6' && op==='exact') return note(
    '() 是 Unit 的元素，Unit 是一个小类型，而 Type 本身在更高的 Type 1 中。再看目标要求哪一层。',
    'The value () belongs to Unit. Unit is a small type. Type itself lives in Type 1. Which level does the goal ask for?');
  switch(op){
    case 'intro': case 'funext': return note(
      '看当前目标的最外层。intro 需要可引入的输入或前提，funext 用于函数等式。若需要改名，选一个尚未使用的名字。',
      'Read the outermost part of the goal. Use intro for an input or premise and funext for equality of functions. Choose a fresh name if needed.');
    case 'exact': return note(
      '看报错中的实际类型和期望类型。若交出的是函数，检查它还需要几个参数。可在工作区直接更换选项。',
      'Compare the given type with the expected type. If you supplied a function, check how many arguments it still needs. Edit the choice in the workspace.');
    case 'apply': return note(
      '看规则最后能得到什么。它的结论要与当前目标相符。不能因为已知结论，就反推出前提。',
      'What can this rule produce? Its conclusion must match the current goal. Knowing a conclusion alone does not give the premise.');
    case 'assumption': return note(
      '自动匹配只能寻找类型已经符合目标的项。若手里的证据还要经过一条规则，试试先使用那条规则。',
      'Automatic matching needs a term with the required type already in scope. If a rule is needed to turn your evidence into the goal, use the rule first.');
    case 'cases': case 'rcases': return note(
      '分类拆的是已有对象。先核对它的类型和分组。竖线表示不同分支，尖括号表示同一分支里的多个分量。',
      'Split an object already in the context. Check its type and grouping. A vertical bar creates alternatives. Angle brackets unpack components together.');
    case 'left': case 'right': return note(
      '选择左右适用于“二选一”的目标。若要把一个已知的“或”拆开讨论，应当对那条假设分类。',
      'Choose a side when the goal asks for one of two alternatives. To use an assumption containing alternatives, split that assumption into cases.');
    case 'constructor': case 'refine': return note(
      '先看目标需要几项。模板中的每个 ?_ 都要填，先给出的对象还可能决定后面要证的条件。',
      'Count the components required by the goal. Each ?_ is a separate task, and earlier choices can determine later conditions.');
    case 'use': return note(
      '见证必须属于 ∃ 指定的类型。若目标已经变成条件，说明上一个见证已选好，接下来要证明条件。',
      'A witness must have the type requested by ∃. If you already see the condition, the previous witness was chosen. Prove that condition now.');
    case 'rw': return note(
      '检查替换的位置和方向。正向寻找等号左边的式子，反向寻找右边。若式子尚未出现，先考虑是否要展开定义。',
      'Check the destination and direction. Forward rewriting looks for the left side, reverse rewriting for the right. You may need to expose a definition first.');
    case 'rfl': return note(
      '两边必须能按定义算成相同的项。若计算卡在未知输入上，试着找一条等式或分析输入的情况。',
      'Both sides must agree by definition. If computation is stuck on an unknown input, look for an equality or consider the possible inputs.');
    case 'induction': case 'rename_i': return note(
      '归纳要选当前上下文中的自然数。后继分支里，先给带 ✝ 的局部项取名，再使用归纳假设。',
      'Induct on a natural number in the current context. In the successor case, name the entries marked ✝ before using the induction hypothesis.');
    case 'let': case 'have': return note(
      '先单独检查 := 右边的值或证明，再检查你希望给它的类型。新名字只在引入它的分支中使用。',
      'Check the expression after := first, then its intended type. The new name only applies in the branch in which it was introduced.');
    default: return note('查看第一条报错，先修改对应的积木或撤销这一步。','Start with the first error. Edit that brick or undo the step.');
  }
}

// The next *kind* of action is useful only on a known route. A different
// argument, branch or proof strategy falls back to the observed Lean goal.
function nextKind(level,source) {
  const submitted=source.trim().split(/\r?\n/u).map(l=>l.trim());
  const sample=level.fixtures.valid[0].split('\n');
  if(submitted.length>=sample.length) return '';
  const names=new Map();
  for(const [i,step] of submitted.entries()){
    const bind=/^(intro|funext) ([\p{L}_][\p{L}\p{M}\p{N}_']*)$/u;
    const before=sample[i].match(bind),after=step.match(bind);
    if(before && after && before[1]===after[1]) {
      names.set(before[2],after[2]);
      continue;
    }
    if(sample[i].replace(/[\p{L}_][\p{L}\p{M}\p{N}_']*/gu,k=>names.get(k)??k)!==step) return '';
  }
  return sample[submitted.length].split(' ')[0];
}

const tips={
  intro:[
    ['目标在等待什么输入或临时假设？给它一个名字后，剩下要完成哪一部分？',
     'What input or temporary assumption does the goal need? Once it has a name, what will remain?'],
    ['用 intro 引入一项。检查新增的一行，再读新的目标。','Use intro once. Read the new entry in the context and then the new goal.']],
  apply:[
    ['从当前目标往回想。哪条规则的结论正是你想得到的？它需要什么前提？',
     'Work back from the current goal. Which rule has that conclusion? What premises would it need?'],
    ['用 apply 选择那条规则。直接点规则名可把未填的前提留作新目标。','Use apply. Select the rule name itself to leave its missing arguments as new goals.']],
  assumption:[
    ['比较目标和每条假设冒号右边的内容。是否已经有了需要的项？','Compare the goal with each type after the colon. Do you already have the required term?'],
    ['用 assumption 让 Lean 查找匹配的项。即使自动生成的名字带 ✝，也可以这样使用。','Use assumption to find a matching term. This also works with automatically named entries marked ✝.']],
  constructor:[
    ['目标由几项组成？需要同时满足哪些要求？','What are the components of this goal? Which requirements must all be met?'],
    ['用 constructor 拆开当前目标。先完成第一项，Lean 会自动移到下一项。','Use constructor. Finish the first component and Lean advances to the next.']],
  refine:[
    ['要构造的对象包含哪些数据？后面的条件依赖哪些先给出的值？','What data does this object contain? Which later conditions depend on the earlier values?'],
    ['在 refine 中选择空位数与所需分量相符的模板。每个 ?_ 对应一个任务。','In refine, choose the template with the required number of slots. Each ?_ is one task.']],
  sides:[
    ['这里不需要同时构造两边。根据这一分支已有的条件，哪一边能完成？','Only one side is needed. Which can you build from the evidence available in this branch?'],
    ['用 left 或 right 选择要构造的那一侧。若里面仍有选择，再看内层的括号。','Choose the desired side with left or right. If another choice remains, inspect its grouping.']],
  cases:[
    ['哪个已有对象的不同取值会改变接下来的推理？需要讨论几种情况？','Which object can take different forms that affect the argument? How many cases are there?'],
    ['用 cases 选择这个对象。若类型没有构造子，这一分支就会结束。','Use cases on that object. If the type has no constructors, this branch closes.']],
  rcases:[
    ['哪条已知条件包含可拆开的信息？分量能一起使用，还是必须分情况？','Which assumption bundles the information you need? Can you use the parts together, or are there separate alternatives?'],
    ['选择 rcases 的拆分模板。⟨…⟩ 取出共同的数据，竖线分开各支。检查本支新增的名字。','Choose an rcases pattern. Angle brackets unpack components together. Bars separate cases. Read the names added in this branch.']],
  have:[
    ['先想一个能连接条件与目标的中间结论。它可以由哪些已知证据推出？','What intermediate fact would connect the assumptions to the goal? Which evidence would establish it?'],
    ['用 have 给中间证明取名。Lean 检查后会添加一条局部条件，主目标仍在。','Use have to name an intermediate proof. Lean adds the new fact and keeps the main goal open.']],
  let:[
    ['哪个值或定义接下来会用到？能否先把它单独取出来？','Which value or definition will you need? Can you isolate it first?'],
    ['用 let 为这个局部值取名。看 := 右边的表达式用到了哪些已有对象。','Use let to name the local value. Check which objects occur in the expression after :=.']],
  rfl:[
    ['试着按定义计算两边。化简后它们是否已经相同？','Evaluate both sides by definition. Do they already agree?'],
    ['试用 rfl。它只检查按定义成立的相等，不会自动搜索其他定理。','Try rfl. It checks definitional equality without searching for further theorems.']],
  rw:[
    ['对照等号或等价号两边。换掉哪个部分能让当前任务更简单？','Compare the two sides of an equality or equivalence. Which replacement would simplify the current task?'],
    ['用 rw 选规则、方向和位置。← 表示从右往左。若目标已消失，无需再加 rfl。','Choose a rule, direction and destination in rw. The arrow ← rewrites from right to left. If the goal closes, no rfl is needed.']],
  use:[
    ['希望存在的对象要满足什么？把候选值代进去，看看条件变成了什么。','What must the witness satisfy? Imagine substituting a candidate and read the resulting condition.'],
    ['用 use 给出一个见证。若新的目标仍以 ∃ 开头，还需要另一个见证。','Choose one witness with use. A new goal starting with ∃ calls for another witness.']],
  funext:[
    ['要证明两个函数相等，能否先比较它们在同一个任意输入上的输出？','To show two functions equal, can you first compare their outputs on one arbitrary input?'],
    ['用 funext 为任意输入取名。下一步比较两侧得到的值。','Use funext to name an arbitrary input. Then compare the resulting values.']],
  induction:[
    ['等式或性质在哪个自然数上按递归定义展开？从零到后继要保留什么结论？','Which natural number controls the recursion? What must be preserved from one number to its successor?'],
    ['用 induction 选这个数。先处理零，再利用较小情形的结论处理后继。','Choose the number with induction. Handle zero first, then use the smaller case for the successor.']],
  rename_i:[
    ['带 ✝ 的名字由 Lean 生成。哪一个是较小的自然数，哪一条是关于它的归纳假设？','Lean generated the names marked ✝. Which entry is the smaller number and which one is its induction hypothesis?'],
    ['用 rename_i 同时给这两项命名。接下来可以直接引用归纳假设。','Use rename_i to name both entries. The induction hypothesis is then available by name.']],
  match:[
    ['每一种可能的输入分别要产生什么输出？','What output is needed for each possible input?'],
    ['用 match 对照每个构造子和对应的返回值，再选模板。','In match, check each constructor and the result assigned to it before selecting a template.']],
  exfalso:[
    ['哪些已知条件彼此矛盾？','Which assumptions contradict one another?'],
    ['用 exfalso 把目标改为 False，再给出矛盾的证据。','Use exfalso to change the goal to False and derive a contradiction.']],
};

function hints({level,source,result,branch,language}){
  const en=language==='en';
  if(!result || result.ok || result.failed || result.stopped) return [];
  if(branch) return [card(en?'Only the first goal accepts the next brick. Return to it to continue.':'目前只能给第一个目标加积木，请先回到它再继续。')];
  if(!result.incomplete) {
    return [card(en?'Correct the first error before adding a step. Edit the placed brick or undo it.':'先处理第一处错误。修改已放置的积木，或撤销后再试。')];
  }
  const goal=result.goalStates[0];
  if(!goal) return [];
  const target=goal.target.trim();
  const available=op=>level.blocks.some(b=>b.code.split(' ')[0]===op);
  const remaining=result.goalStates.length;
  const progress=remaining>1?(en?'Active goal first ('+remaining+' remaining). ':'还剩 '+remaining+' 个目标，先完成当前这一个。'):'';
  const reply=(idea,action)=>[card(progress+idea),card(action,'toolbox')];
  const same=goal.context.some(row=>row.split(' : ').slice(1).join(' : ').split(' := ')[0].trim()===target);
  const kind=nextKind(level,source);
  if(!kind && same && available('assumption')) return pair(tips.assumption);
  if(!kind && goal.context.some(line=>line.includes('✝')) && available('rename_i') && goal.name?.endsWith('succ')) return pair(tips.rename_i);
  if(!kind && target.startsWith('∃') && available('use')) return pair(tips.use);
  if(!kind && /^[∀¬]/u.test(target) && available('intro')) return pair(tips.intro);
  if(!kind && /^([^=]+) = \1$/u.test(target) && available('rfl')) return pair(tips.rfl);

  function pair([idea,action]) {return reply(idea[Number(en)],action[Number(en)]);}
  if(kind==='left'||kind==='right')return pair(tips.sides);
  if(Object.hasOwn(tips,kind))return pair(tips[kind]);
  if(kind==='exact'&&same) return reply(
    en?'One entry already has the required type. Which type after a colon matches the current goal?':'当前已经有一项的类型正好符合目标。哪一行冒号后面的内容与目标相同？',
    en?'Use exact. Choose the name to the left of that colon and click the brick.':'用 exact 选择那一行冒号左侧的名字，再点积木。');
  if(kind==='exact') {
    const next=level.fixtures.valid[0].split('\n')[source.trim().split('\n').length].slice(6);
    if(next.startsWith('⟨'))return reply(
      en?'What should each component of the result contain? Pay attention to the order.':'结果的各个分量应该是什么？注意它们的顺序。',
      en?'In exact, check the components inside ⟨ ⟩ one at a time before choosing the whole term.':'在 exact 中先逐一核对 ⟨ ⟩ 里的分量，再选完整表达式。');
    if(/\.[12]/u.test(next))return reply(
      en?'Which part of a pair or conjunction has the type you need?':'有序对或合取的哪一部分具有需要的类型？',
      en?'In exact look for .1 for the first component or .2 for the second. Check which object is being projected.':'在 exact 中用 .1 取第一项、.2 取第二项。注意投影作用在哪个对象上。');
    if(next.includes(' ') && !next.includes('↦'))return reply(
      en?'Which function or rule can produce the desired result? What inputs would it need?':'哪个函数或规则能给出需要的结果？它还缺哪些输入？',
      en?'In exact, choose a complete expression or expand a function with its arrow to fill the argument slots.':'在 exact 中找完整表达式，或点函数名右边的箭头逐层填入参数。');
    return reply(en?'What value, function or proof would fill this particular goal?':'这个目标需要你交出什么值、函数或证明？',
      en?'Choose a term of the required type in exact. If it is a function, check the input and output types.':'在 exact 中选择类型符合的项。若需要一个函数，检查它的输入和输出类型。');
  }
  // An alternate solution can reach a different goal from the tested route.
  // Keep the lesson's original strategy explicitly separate from this goal.
  const overview=level.hints.find(h=>h.trigger==='help'&&h.anchor==='toolbox');
  return reply(en?'Read the active target after ⊢. Which part changed in the last step, and which assumptions are still available?':
    '读 ⊢ 后的当前目标。上一步改变了什么？现在还能用哪些条件？',
    (en?'One route from the beginning of this level: ':'从本关开头出发的一条思路：')+(overview?.text||level.intro));
}

export const learnerSupport={hints,error};
