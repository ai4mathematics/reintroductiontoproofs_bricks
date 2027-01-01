import Init

/-!
Independent checks for explanations that go beyond solving a level.
The examples use only Lean Init. All variables are explicitly declared.
-/

set_option autoImplicit false

namespace TeachingReview

/-- Knowing a consequent does not in general give the premise. -/
theorem noConverse : ¬ (∀ P Q : Prop, (P → Q) → Q → P) := by
  intro reverse
  exact reverse False True (fun _ ↦ True.intro) True.intro

/-- Product symmetry does not extend to reversing an arbitrary function. -/
theorem noReverseMap :
    ¬ (∀ A B : Type, Nonempty (A → B) → Nonempty (B → A)) := by
  intro reverse
  have forward : Empty → Unit := fun _ ↦ ()
  obtain ⟨back⟩ := reverse Empty Unit ⟨forward⟩
  exact Empty.elim (back ())

/-- A data-valued function cannot distinguish two proofs of an Or. -/
theorem proofTagsAgree (tag : (True ∨ True) → Bool) :
    tag (Or.inl True.intro) = tag (Or.inr True.intro) := by
  rfl

/-- Contrast tagging an actual Sum with tagging an Or proof. -/
def tagSum : Unit ⊕ Unit → Bool
  | .inl _ => false
  | .inr _ => true

theorem sumTagsDiffer : tagSum (.inl ()) ≠ tagSum (.inr ()) := by
  intro h
  cases h

/-- Parentheses around the negation matter in this definitional equality. -/
theorem notDefinition (P : Prop) : (¬P) = (P → False) := by
  rfl

/-- The conjunction version of De Morgan's conclusion would be too strong. -/
theorem deMorganCounterexample : ¬ (True ∧ False) ∧ ¬ (¬True ∧ ¬False) := by
  constructor
  · exact fun h ↦ h.2
  · exact fun h ↦ h.1 True.intro

/-- A single truth value does not work as the witness for every input. -/
theorem noUniformBoolean : ¬ (∃ b : Bool, ∀ x : Bool, x = b) := by
  rintro ⟨b, h⟩
  have impossible : true = false := (h true).trans (h false).symm
  cases impossible

/-- A subsingleton is still a type. It need not be declared in Prop. -/
example : Subsingleton Unit := inferInstance

/-- Left-inverse equations alone do not give the other composite. -/
theorem zeroBoundary : Nat.succ (Nat.pred 0) ≠ 0 := by
  intro h
  cases h

/-- One empty fiber prevents a section from existing. -/
def B : Bool → Type
  | false => Empty
  | true => Unit

def C (_ : Bool) : Type := Empty

/-- The source of this map has no elements, so a map of sections exists. -/
def mapSections (s : (b : Bool) → B b) : (b : Bool) → C b :=
  fun _ ↦ s false

/-- The reverse implication in the lesson on fiberwise maps would fail at true. -/
theorem noFiberwiseMaps : ¬ Nonempty ((b : Bool) → B b → C b) := by
  rintro ⟨f⟩
  exact Empty.elim (f true ())

#print axioms proofTagsAgree
#print axioms noUniformBoolean
#print axioms mapSections
#print axioms noFiberwiseMaps

end TeachingReview
