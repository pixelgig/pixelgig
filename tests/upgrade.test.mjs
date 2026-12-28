import test from 'node:test';import assert from 'node:assert/strict';import {calculate} from '../src/lib/calculator.mjs';import {execute,complete} from '../src/lib/shell.mjs';import {catalog,github} from '../src/lib/catalog.mjs';
const state={cwd:'home',history:[],aliases:Object.create(null),index:[{title:'Local drafts',url:'/journal/local/',description:'Browser storage',kind:'note',text:'PDF export'}]};
test('catalog and project links',()=>{assert.equal(catalog.find(p=>p.id==='billbug').name,'BillBug');assert.equal(execute('open billbug',state).url,'https://billbug.pages.dev/');assert.equal(execute('open memoir',state).url,undefined);assert.ok(github.repositories.every(r=>r.url.startsWith('https://github.com/pixelgig/')));});
test('virtual shell',()=>{assert.ok(execute('cat billbug',state).text.includes('GST'));assert.ok(execute('find PDF',state).text.includes('Local drafts'));assert.deepEqual(complete('open bill',state),['open billbug']);assert.equal(execute('theme amber',state).theme,'amber');assert.equal(execute('snake',state).game,'snake');assert.equal(execute('curl https://example.org',state).text,'Virtual file not found. No arbitrary network or file access.');});
test('safe calculator',()=>{assert.equal(calculate('(2+3)*4'),20);assert.equal(calculate('2*-3'),-6);assert.throws(()=>calculate('1/0'));assert.throws(()=>calculate('globalThis'));assert.throws(()=>calculate('2**2'));assert.throws(()=>calculate('1;2'));});
test('aliases',()=>{const result=execute('alias p projects',state);assert.equal(result.alias.key,'p');const s={...state,aliases:{p:'projects'}};assert.ok(execute('p',s).text.includes('BillBug'));assert.ok(!execute('alias help projects',state).alias);});

import allowed from '../src/data/github-allowlist.json' with {type:'json'};
test('one card per allowlisted repository with a direct GitHub link',()=>{
  const entries=catalog.filter(p=>p.details.repo);
  assert.deepEqual(entries.map(p=>p.details.repo).sort(),[...allowed].sort());
  assert.equal(new Set(catalog.map(p=>p.id)).size,catalog.length);
  for(const p of entries) assert.equal(p.sourceUrl || p.url,'https://github.com/pixelgig/'+p.details.repo);
});
