const base = 'http://127.0.0.1:4173/';
const target = await fetch('http://127.0.0.1:9222/json/new?' + encodeURIComponent(base), { method: 'PUT' }).then(r => r.json());
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0; const pending = new Map(); const requests = [];
ws.onmessage = event => { const m = JSON.parse(event.data); if (m.method === 'Network.requestWillBeSent') requests.push(m.params.request.url); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise(resolve => { const n = ++id; pending.set(n, resolve); ws.send(JSON.stringify({ id: n, method, params })); });
const evaluate = async expression => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.result.value;
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable'); await send('Network.setBypassServiceWorker', { bypass: true });
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 850, deviceScaleFactor: 1, mobile: false });
await send('Page.reload', { ignoreCache: true }); await pause(4000);
const desktopInitial = await evaluate(`({capable:matchMedia('(hover: hover) and (pointer: fine)').matches, layer:!!document.querySelector('.cursor-follower-layer'), cursorChunk:performance.getEntriesByType('resource').some(e=>e.name.includes('cursor-follower')), visible:document.querySelector('.cursor-follower-layer')?.dataset.visible})`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 120, y: 180, buttons: 0 }); await pause(80);
const first = await evaluate(`(()=>{const l=document.querySelector('.cursor-follower-layer'),d=document.querySelector('.cursor-follower-dot-position'),r=document.querySelector('.cursor-follower-ring-position');return {visible:l?.dataset.visible,dot:d?.getBoundingClientRect().toJSON(),ring:r?.getBoundingClientRect().toJSON()}})()`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 760, y: 420, buttons: 0 }); await pause(80);
const fast = await evaluate(`(()=>{const d=document.querySelector('.cursor-follower-dot-position'),r=document.querySelector('.cursor-follower-ring-position');return {dot:d?.getBoundingClientRect().toJSON(),ring:r?.getBoundingClientRect().toJSON()}})()`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 180, y: 300, buttons: 0 }); await pause(90);
const reverse = await evaluate(`(()=>{const d=document.querySelector('.cursor-follower-dot-position'),r=document.querySelector('.cursor-follower-ring-position');return {dot:d?.getBoundingClientRect().toJSON(),ring:r?.getBoundingClientRect().toJSON()}})()`);
const link = await evaluate(`(()=>{const a=[...document.querySelectorAll('a[href]')].find(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0});if(!a)return null;const r=a.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
if (link) { await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: link.x, y: link.y, buttons: 0 }); await pause(50); }
const hover = await evaluate(`(()=>({interactive:document.querySelector('.cursor-follower-ring')?.dataset.interactive}))()`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 1279, y: 500, buttons: 0 }); await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: -2, y: 500, buttons: 0 }); await pause(80);
const exited = await evaluate(`({visible:document.querySelector('.cursor-follower-layer')?.dataset.visible,layerOpacity:getComputedStyle(document.querySelector('.cursor-follower-layer')).opacity})`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 1040, y: 720, buttons: 0 }); await pause(80);
const reentered = await evaluate(`(()=>({visible:document.querySelector('.cursor-follower-layer')?.dataset.visible,dot:document.querySelector('.cursor-follower-dot-position')?.getBoundingClientRect().toJSON()}))()`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 420, y: 410, buttons: 0 }); await pause(220);
const slow = await evaluate(`(()=>({dot:document.querySelector('.cursor-follower-dot-position')?.getBoundingClientRect().toJSON(),ring:document.querySelector('.cursor-follower-ring-position')?.getBoundingClientRect().toJSON()}))()`);
const edgeExits = [];
for (const [edgeX, edgeY, outX, outY] of [[0, 400, -2, 400], [1279, 400, 1282, 400], [600, 0, 600, -2], [600, 849, 600, 852]]) {
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: edgeX, y: edgeY, buttons: 0 });
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: outX, y: outY, buttons: 0 });
  await pause(40);
  edgeExits.push(await evaluate(`document.querySelector('.cursor-follower-layer')?.dataset.visible`));
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 500, y: 350, buttons: 0 }); await pause(40);
}
await send('Runtime.evaluate', { expression: 'window.dispatchEvent(new Event("blur"))' }); await pause(30);
const blurred = await evaluate(`document.querySelector('.cursor-follower-layer')?.dataset.visible`);
await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 340, y: 230, buttons: 0 }); await pause(50);
const afterFocusPointer = await evaluate(`document.querySelector('.cursor-follower-layer')?.dataset.visible`);
await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true }); await pause(250);
const switchedToTouch = await evaluate(`({capable:matchMedia('(hover: hover) and (pointer: fine)').matches,layer:!!document.querySelector('.cursor-follower-layer'),classOnHtml:document.documentElement.classList.contains('has-cursor-follower')})`);
await send('Emulation.setTouchEmulationEnabled', { enabled: false });
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 850, deviceScaleFactor: 1, mobile: false }); await pause(250);
const switchedToDesktop = await evaluate(`({capable:matchMedia('(hover: hover) and (pointer: fine)').matches,layer:!!document.querySelector('.cursor-follower-layer'),classOnHtml:document.documentElement.classList.contains('has-cursor-follower')})`);
await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
requests.length = 0;
await send('Page.reload', { ignoreCache: true }); await pause(2500);
const mobile = await evaluate(`({capable:matchMedia('(hover: hover) and (pointer: fine)').matches,coarse:matchMedia('(pointer: coarse)').matches,layer:!!document.querySelector('.cursor-follower-layer'),classOnHtml:document.documentElement.classList.contains('has-cursor-follower'),loadedChunk:performance.getEntriesByType('resource').some(e=>e.name.includes('cursor-follower')),overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth})`);
const mobileRequestedChunk = requests.some(u => u.includes('cursor-follower'));
await send('Emulation.setTouchEmulationEnabled', { enabled: false });
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 850, deviceScaleFactor: 1, mobile: false });
await send('Page.reload', { ignoreCache: true }); await pause(2500);
const desktopAgain = await evaluate(`({capable:matchMedia('(hover: hover) and (pointer: fine)').matches,layer:!!document.querySelector('.cursor-follower-layer'),classOnHtml:document.documentElement.classList.contains('has-cursor-follower')})`);
const checks = {
  desktopComponentLoaded: desktopInitial.capable && desktopInitial.layer && desktopInitial.cursorChunk,
  fastTrackingResponsive: Math.abs(fast.dot.x - 760) < 12 && Math.abs(fast.ring.x - 760) < 80,
  directionChangeResponsive: Math.abs(reverse.dot.x - 180) < 8 && Math.abs(reverse.ring.x - 180) < 80,
  hoverInteraction: hover.interactive === 'true',
  viewportExit: exited.visible === 'false' && edgeExits.every(value => value === 'false'),
  reentryFreshPosition: reentered.visible === 'true' && Math.abs(reentered.dot.x - 1040) < 1,
  blurAndResume: blurred === 'false' && afterFocusPointer === 'true',
  touchDeviceDoesNotLoadOrRender: !mobile.capable && mobile.coarse && !mobile.layer && !mobile.classOnHtml && !mobile.loadedChunk && !mobileRequestedChunk,
  liveDeviceModeSwitch: !switchedToTouch.capable && !switchedToTouch.layer && !switchedToTouch.classOnHtml && switchedToDesktop.capable && switchedToDesktop.layer && switchedToDesktop.classOnHtml,
  desktopModeRestores: desktopAgain.capable && desktopAgain.layer && desktopAgain.classOnHtml,
};
console.log(JSON.stringify({desktopInitial,first,fast,reverse,hover,exited,reentered,slow,edgeExits,blurred,afterFocusPointer,switchedToTouch,switchedToDesktop,mobile,mobileRequestedChunk,desktopAgain,checks},null,2));
ws.close();
if (Object.values(checks).some(value => !value)) process.exitCode = 1;
