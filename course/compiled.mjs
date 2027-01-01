import {levels as original} from './proofs.mjs';
import {levels as practice} from './practice.mjs';
export const levels = [...original,...practice.map(l=>({...l,gameTitle:'热身 · Warm-up',
  courseTitle:'原创热身',editions:{en:{...l.editions.en,courseTitle:'Original warm-up'}}}))];
export const sourceByLevel=new Map(levels.filter(l=>l.sourceUrl).map(l=>[l.id,l.sourceUrl]));
