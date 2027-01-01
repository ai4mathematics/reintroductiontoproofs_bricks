// Visible only after the student has finished the level. These also give
// teachers concrete examples of different strategies accepted by Lean.
const variants={
  '1-3':['exact y','x 的类型不对，但 y 和 z 都有类型 B。','The type of x does not match, but y and z both have type B.'],
  '1-5':['exact P','也可选 P。给出 P 这个命题和给出 p 这份证明是不同的任务。','P also works. Giving the proposition P and giving the proof p are different tasks.'],
  '1-7':['exact Unit','上一关的例子仍然成立。比较 Unit 和 Prop 各自的元素。','The preceding example still works. Compare the elements of Unit and Prop.'],
  '2-1':['intro t\nassumption','输入名可以改变。Lean 按类型找到 t。','The input name can change. Lean finds t by its type.'],
  '2-2':['apply f\nexact a','先确定需要的输入类型，再提供输入。','First determine the required input type, then supply an input.'],
  '2-3':['exact f a','也可正向求值，直接提交函数的输出。','Evaluate the function and supply its output in one step.'],
  '2-4':['intro x\napply g\napply f\nexact x','倒推借助目标的变化，表达与嵌套项相同的复合。','Working backwards through the goals builds the same composition as the nested term.'],
  '2-5':['exact fun _ ↦ a','匿名函数中的下划线表示不需要使用输入。','The underscore means the function does not need its input.'],
  '2-6':['exact f a','先固定第一个参数，整个结果仍是一个函数。','Fix only the first argument. The result is still a function.'],
  '2-8':['intro g\nintro f\nexact g ∘ f','函数复合记号省去了显式引入最后一个输入的步骤。','Composition notation avoids introducing the last argument explicitly.'],
  '2-9':['intro a\nintro f\napply f\nexact a','从输出类型倒推输入类型。','Work backwards from the output type to the input type.'],
  '3-1':['assumption','自动匹配与明确指定证据都可以。','Compare an automatic lookup with naming the evidence.'],
  '3-2':['exact h p','把前件的证明交给蕴含，得到后件的证明。','Apply the implication to the proof of its premise.'],
  '3-3':['apply h\nexact p','从 Q 反推需要 P。倒推目标不代表可以反转蕴含。','The goal Q reduces to P. Working backwards does not reverse the implication.'],
  '3-4':['have q := h1 p\nexact h2 q','给中间结论取名，可把两次正向推理分开看。','Naming the intermediate result separates the two forward inferences.'],
  '3-7':['intro p\napply h\nexact p','也可引入 P 的证据，再把它交给整条蕴含。','Alternatively, assume P and pass that evidence to the given implication.'],
  '4-4':['intro pair\nconstructor\nexact pair.2\nexact pair.1','分别构造输出的两项，可以直接看到所需类型的顺序。','Building the output one field at a time shows the order of the required types.'],
  '4-6':['intro f\nintro a\nintro b\napply f\nconstructor\nexact a\nexact b','先用 apply 暴露对输入的需求，再分开提供两个分量。','Use apply to expose the input pair, then supply its components separately.'],
  '4-7':['intro f\nintro pair\napply f\nexact pair.1\nexact pair.2','把有序对分成两个输入，逐项交给函数。','Supply the components of the pair as two separate arguments.'],
  '5-2':['exact h','目标与现有证据的类型相同，可以把整个合取交给 Lean。','The entire conjunction already has the required type.'],
  '5-4':['constructor\nexact And.symm\nexact And.symm','两个方向都可重用上一关推导的交换律。','Use the symmetry proved in the previous level in both directions.'],
  '5-6':['intro p\nintro q\napply h\nconstructor\nexact p\nexact q','先倒推到合取，再逐条提供证据。','Reduce the goal to a conjunction and prove each side.'],
  '6-1':['apply Sum.inl\nexact a','left 在这里选择的就是左嵌入。','Here left selects the left injection.'],
  '6-2':['right\nexact b','右标签决定下一步需要 B 中的元素。','The right tag means the next step requires a value of type B.'],
  '6-5':['intro s\nrcases s with a | b\nright\nexact a\nleft\nexact b','两支分别保留原值并交换标签。','Each case keeps the value and changes the tag.'],
  '7-1':['right\nexact q','已知两边时，任意一边的证明都能完成析取。','Both sides are available, so the right alternative works as well.'],
  '7-3':['intro h\ncases h\nright\nassumption\nleft\nassumption','用 cases 后可以让 Lean 按类型使用自动引入的证据。','After cases, let Lean match the automatically introduced evidence by type.'],
  '8-5':['constructor\nintro empty\ncases empty\nintro pair\nexact pair.2','第一支没有输入情形。第二支可以直接投影。','The first map has no input cases. The second is a projection.'],
  '9-3':['intro p\nintro np\napply np\nexact p','把否定看成一条通往 False 的规则。','Read a negation as a rule leading to False.'],
  '10-6':['exact dne _ (fun h => h (Or.inr (fun p => h (Or.inl p))))','这行把同一段反驳嵌在一个项里。找出假设 h 在哪里被用了两次。','This condenses the refutation into one term. Identify the two uses of h.'],
  '11-4':['rw [← p]','同一个等式也可以朝反方向改写。','The same equality can be used in reverse.'],
  '11-5':['rw [p]\nrw [q]','沿着等式链正向替换，每次移动一端。','Follow the chain of equalities forwards one replacement at a time.'],
  '12-8':['intro p\ncases p','不同构造子不可能相等，对等式证明分类没有可能的分支。','Distinct constructors cannot be equal, so eliminating the equality leaves no cases.'],
  '13-4':['use true\nrfl','两种布尔值都满足条件，存在性只要求提供一个。','Either Boolean works. An existence proof needs just one witness.'],
  '13-5':['rcases x with a | b\nleft\nexact ⟨a, rfl⟩\nright\nexact ⟨b, rfl⟩','见证和性质证明可以一起打包。','Bundle a witness with its proof.'],
  '14-7':['intro x y p\napply gf_is_inj\nexact congrArg g p','用 congrArg 把 g 作用到相等的两边。所需复合式按定义与结果相同。','Use congrArg to apply g to both equal inputs. The composition reduces to the resulting expression.'],
  '15-7':['refine ⟨?_, ?_, ?_, ?_⟩\nintro x\ncases x\nexact true\nexact false\nintro b\ncases b\nright\nexact ()\nleft\nexact ()\nintro x\ncases x\nrfl\nrfl\nintro b\ncases b\nrfl\nrfl','改用左边对应 true，反方向也要同时调整。','Assign true to the left tag and adjust the return map to match.'],
  '16-5':['funext n\ninduction n\nrfl\nrfl','归纳也能完成。比较哪一项按定义就可以计算。','Induction works too. Compare this with what already reduces by definition.'],
  '16-9':['intro m n\ninduction m\nrw [zero_add]\nrfl\nrename_i k hk\nrw [succ_add, hk, add_succ]','改为对第一个加数归纳，后继出现在另一边。','Induct on the first summand instead. The successor appears on the opposite side.'],
  '16-11':['intro hyp\nlet ⟨n, hn⟩ := hyp\ncases hn','没有等式构造子能把后继和零联系起来。','No equality constructor can identify a successor with zero.'],
  '17-1':['intro b\nexact Unit','常值族忽略输入，每处都可选择 ()。','A constant family can ignore its input and admit () in each fiber.'],
  '17-2':['intro A\nintro x\nexact x','先接收类型，再接收该类型的元素。','First receive a type, then an element of it.']
};

export function solutions(problem,zh,en) {
  const routes=[{title:{zh:'参考路线',en:'One way to solve it'},
    note:{zh:zh.hints[0].text,en:en.hints[0].text},proof:problem.steps.join('\n')}];
  const other=variants[problem.key];
  if(other) routes.push({title:{zh:'换一种思路',en:'Another approach'},
    proof:other[0],note:{zh:other[1],en:other[2]}});
  return routes;
}
