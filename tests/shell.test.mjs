import {projects} from '../src/data/projects.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import {execute} from '../src/lib/shell.mjs';const s={cwd:'home',history:['help']};test('navigation',()=>{assert.equal(execute('cd projects',s).cwd,'projects');assert.equal(execute('cd missing',s).text,'Directory not found: missing');assert.equal(execute('exit',s).navigate,'/')});test('safe outputs',()=>{assert.equal(execute('echo <script>',s).text,'<script>');assert.equal(execute('open memoir',s).url,undefined);assert.equal(execute('open freetrove',s).url,'https://freetrove.pages.dev/');assert.equal(execute('clear',s).clear,true)});
test('BillBug uses its current name and puts the live editor before source', () => {
  const project = projects.find(p => p.id === 'billbug');
  assert.equal(project.name, 'BillBug');
  assert.equal(project.status, 'Live site');
  assert.equal(project.actionLabel, 'Open BillBug');
  assert.equal(project.sourceUrl, 'https://github.com/pixelgig/BillBug');
  assert.deepEqual(execute('open billbug', s), {text: 'Open BillBug', url: 'https://billbug.pages.dev/'});
  assert.ok(execute('projects', s).text.split('\n').includes('billbug — BillBug [Live site]'));
});
