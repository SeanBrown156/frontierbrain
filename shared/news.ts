// Dependency-free: the news routine runs tools/tests/news.test.ts in a sandbox where `npm ci` cannot complete.
import type {NewsWeek} from './workbench.ts';

export function weekStart(date:string):string{const d=new Date(date.slice(0,10)+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);}
// Weekly news comes from the repository (the news routine commits it to main) and from the data directory (a local
// research run). Per week, the more recently researched copy wins, so neither silently shadows the other.
export function mergeNews(...sources:NewsWeek[][]):NewsWeek[]{const byStart=new Map<string,NewsWeek>();
  for(const w of sources.flat()){const had=byStart.get(w.start);if(!had||Date.parse(w.researchedAt)>Date.parse(had.researchedAt))byStart.set(w.start,w);}
  return [...byStart.values()].sort((a,b)=>b.start.localeCompare(a.start));}
