import test from 'node:test';import assert from 'node:assert';import{answer,evaluate}from'../src/engine.js';
test('cited answer',()=>{const a=answer('debit card annual fee');assert.equal(a.abstain,false);assert.ok(a.citation)});
test('abstains trap',()=>assert.equal(answer('crypto trading fee').abstain,true));
test('eval',()=>{const e=evaluate();assert.equal(e.abstentionAccuracy,100)});
