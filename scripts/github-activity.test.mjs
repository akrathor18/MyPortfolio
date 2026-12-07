import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { validateSnapshot, summarizeContributions, isSnapshotStale, readActivitySnapshot } from '../src/lib/github-activity.js';

function fixture() {
  const days = [];
  const start = new Date('2024-02-25T00:00:00Z');
  for (let i=0;i<22;i++){const d=new Date(start);d.setUTCDate(d.getUTCDate()+i);days.push({date:d.toISOString().slice(0,10),count:i>=3&&i<=5||i===8?1:0,level:i>=3&&i<=5||i===8?'FIRST_QUARTILE':'NONE'});}
  const weeks=[];for(let i=0;i<days.length;i+=7)weeks.push(days.slice(i,i+7));
  return {schemaVersion:1,username:'akrathor18',profileUrl:'https://github.com/akrathor18',range:{start:days[0].date,end:days.at(-1).date},fetchedAt:'2026-12-01T00:00:00Z',totalContributions:4,weeks};
}
assert.equal(validateSnapshot(fixture(),Date.parse('2026-12-03T00:00:00Z')).totalContributions,4);
{
 const base=fixture();for(const mutate of [x=>x.weeks[0][1].date=x.weeks[0][0].date,x=>x.weeks[1][0].date='2024-03-04',x=>x.weeks[0][0].count=-1,x=>x.fetchedAt='nope',x=>x.totalContributions=0]){const x=structuredClone(base);mutate(x);assert.throws(()=>validateSnapshot(x,Date.parse('2026-12-03T00:00:00Z')));}
}
assert.deepEqual(summarizeContributions(fixture().weeks.flat()),{totalContributions:4,activeDays:4,longestStreak:3});
{
 const x=fixture();assert.equal(isSnapshotStale(x,Date.parse('2026-12-20T00:00:00Z')),true);
 assert.equal(await readActivitySnapshot(join(tmpdir(),'missing-github-data.json')),null);
 const dir=await mkdtemp(join(tmpdir(),'activity-test-'));try{const file=join(dir,'snapshot.json');await writeFile(file,'{');assert.equal(await readActivitySnapshot(file),null);await writeFile(file,JSON.stringify(x));assert.ok((await readActivitySnapshot(file)).snapshot);}finally{await rm(dir,{recursive:true,force:true});}
}
console.log('GitHub activity validation, date boundaries, statistics and fallback checks passed.');
