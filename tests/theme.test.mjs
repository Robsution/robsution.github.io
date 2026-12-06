import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const script = await readFile(new URL('../src/assets/theme.js', import.meta.url), 'utf8');
function start(stored, blocked = false, systemDark = false) {
  const events = {}, dataset = {}, attributes = {};
  const button = {hidden: true, setAttribute: (k,v) => attributes[k]=v, addEventListener: (k,v) => events[k]=v};
  const storage = {value: stored, getItem() {if(blocked) throw Error(); return this.value;}, setItem(k,v) {if(blocked) throw Error(); this.value=v;}};
  vm.runInNewContext(script, {matchMedia:()=>({matches:systemDark,addEventListener:()=>{}}),localStorage:storage, document:{documentElement:{dataset}, addEventListener:(k,v)=>events[k]=v, querySelector:()=>button}});
  events.DOMContentLoaded();
  return {events,dataset,button,storage,attributes};
}
test('Theme follows the system by default and cycles through persisted light and dark overrides', () => {
  const state=start(null);
  assert.equal(state.dataset.mode,undefined);
  assert.equal(state.button.hidden,false);
  state.events.click(); assert.equal(state.dataset.mode,'dark');
  state.events.click(); assert.equal(state.dataset.mode,'light');
  assert.equal(start(state.storage.value).dataset.mode,'light');
  state.events.click(); assert.equal(state.dataset.mode,'dark');
  assert.equal(state.attributes['aria-label'],'Switch to light mode');
  const darkSystem=start(null,false,true);
  darkSystem.events.click(); assert.equal(darkSystem.dataset.mode,'light');
});
test('Theme controls survive unavailable storage and ignore invalid preferences', () => {
  assert.equal(start('invalid').dataset.mode,undefined);
  const state=start(null,true);
  state.events.click(); assert.equal(state.dataset.mode,'dark');
  state.events.click(); assert.equal(state.dataset.mode,'light');
});
