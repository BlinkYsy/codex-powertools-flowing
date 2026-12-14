import assert from 'node:assert/strict';
import test from 'node:test';
import * as renderer from '../desktop/renderer.mjs';

const shown = () => [1];
const hidden = () => [];
function doc(legacy = {}, shell = null) {
  const rail = { querySelector: selector => legacy[selector.match(/"([^"]+)"/)?.[1]] ?? null };
  return { querySelector: selector => selector === '[data-app-navigation-rail]' ? rail : shell };
}

test('puts the labelled entry in the expanded shell even when the old rail has a layout box', () => {
  const old = { getClientRects: shown };
  const shell = { getClientRects: shown };
  assert.deepEqual(renderer.findSidebarAnchor(doc({'builtin:sites':old}, shell)), { rail:shell, anchor:null, labelled:true });
});
test('keeps the legacy icon when the expanded shell is absent', () => {
  const sites = { getClientRects: shown };
  assert.equal(renderer.findSidebarAnchor(doc({'builtin:sites':sites})).anchor, sites);
});
test('does not mount into a collapsed shell', () => {
  assert.deepEqual(renderer.findSidebarAnchor(doc({}, { getClientRects:hidden })), { rail:null, anchor:null, labelled:false });
});
test('a hidden tab, clipped element or covered entry is not visible merely because it has a box', () => {
  const item={ isConnected:true, getBoundingClientRect:()=>({left:5,right:205,top:10,bottom:40}), contains:el=>el==='label' };
  const page={visibilityState:'visible', documentElement:{clientWidth:800,clientHeight:600}, elementFromPoint:()=> 'label'};
  assert.equal(renderer.sidebarEntryIsVisible(page,item),true);
  assert.equal(renderer.sidebarEntryIsVisible({...page,visibilityState:'hidden'},item),false);
  assert.equal(renderer.sidebarEntryIsVisible({...page,elementFromPoint:()=>null},item),false);
  assert.equal(renderer.sidebarEntryIsVisible({...page,documentElement:{clientWidth:800,clientHeight:9}},item),false);
});
