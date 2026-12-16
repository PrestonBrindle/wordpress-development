import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
test('document structure and JavaScript syntax',()=>{
 assert.ok(html.startsWith('<!doctype html>'));
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 const refs=[...html.matchAll(/(?:aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g)].flatMap(m=>m[1].split(' '));
 for(const ref of refs)assert.ok(ids.includes(ref),'Missing ID: '+ref);
 assert.doesNotThrow(()=>new Function(script));
});
test('block markup escapes user content and serializes rating',()=>{
 const code=script.slice(script.indexOf('function escapeHtml'),script.indexOf('function render()'));
 const {escapeHtml,markup}=new Function(code+';return {escapeHtml,markup}')();
 assert.equal(escapeHtml('<&>'),'&lt;&amp;&gt;');
 const result=markup({category:'Travel',title:'<script>',summary:'A & B',rating:4});
 assert.ok(result.includes('&lt;script&gt;'));
 assert.ok(result.includes('A &amp; B'));
 assert.ok(result.includes('Rating: 4 / 5'));
});
