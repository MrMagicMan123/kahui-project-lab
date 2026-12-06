import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,readFile,rm,access,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {setTimeout as wait} from 'node:timers/promises';

const candidates=[process.env.CHROME_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
let chrome;
for(const path of candidates){try{await access(path);chrome=path;break}catch{}}
assert.ok(chrome,'Set CHROME_PATH to the Chrome executable');
const profile=await mkdtemp(join(tmpdir(),'project-lab-'));
const proc=spawn(chrome,['--headless','--no-sandbox','--disable-gpu','--disable-background-networking','--allow-file-access-from-files','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore',windowsHide:true});
let ws;
try{
let port;for(let i=0;i<100;i++){try{port=(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0];break}catch{await wait(100)}}
const pages=await(await fetch('http://localhost:'+port+'/json/list')).json();ws=new WebSocket(pages.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r,{once:true}));
let seq=0;const pending=new Map(),errors=[];ws.onmessage=e=>{const v=JSON.parse(e.data);if(v.method==='Runtime.exceptionThrown')errors.push(v.params.exceptionDetails.exception?.description??v.params.exceptionDetails.text);if(pending.has(v.id)){pending.get(v.id)(v);pending.delete(v.id)}};
function call(method,params={}){const id=++seq;return new Promise((resolve,reject)=>{pending.set(id,v=>v.error?reject(Error(v.error.message)):resolve(v.result));ws.send(JSON.stringify({id,method,params}))})}
async function js(expression){const v=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(v.exceptionDetails)throw Error(v.exceptionDetails.exception?.description);return v.result.value}
await call('Runtime.enable');await call('Page.navigate',{url:new URL('index.html',import.meta.url).href});
for(let i=0;i<60&&!(await js("!!document.querySelector('.card')"));i++)await wait(100);
assert.equal(await js("document.querySelectorAll('.card').length"),15);
await js("document.querySelectorAll('#filters button')[2].click()");assert.equal(await js("document.querySelectorAll('.card').length"),4);
await js("document.querySelector('#filters button').click()");
await js("$('project-query').value='three.js';$('project-query').dispatchEvent(new Event('input'))");
assert.ok(await js("!!document.querySelector('#cards a[href=\"#guide\"]')"));
await js("$('project-query').value='zzzzmissing';$('project-query').dispatchEvent(new Event('input'));$('clear-search').click()");
assert.equal(await js("document.querySelectorAll('.card').length"),15);
await js("document.querySelector('a.card').scrollIntoView({block:'center'})");
const cardPoint=await js("(()=>{const r=document.querySelector('a.card').getBoundingClientRect();return {x:r.left+20,y:r.top+16}})()");
await call('Input.dispatchMouseEvent',{type:'mouseMoved',...cardPoint});
assert.ok(await js("document.querySelector('a.card').matches(':hover')"));
await call('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...cardPoint});
assert.ok(await js("document.querySelector('a.card').matches(':active') && getComputedStyle(document.querySelector('a.card')).translate!=='none'"));
await call('Input.dispatchMouseEvent',{type:'mouseMoved',x:1,y:1});
await call('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',x:1,y:1});
await js("document.querySelector('#filters button').focus()");
await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',windowsVirtualKeyCode:9});
await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',windowsVirtualKeyCode:9});
assert.ok(await js("document.activeElement.matches(':focus-visible') && getComputedStyle(document.activeElement).outlineStyle==='solid'"));
await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
assert.ok(await js("getComputedStyle(document.querySelector('a.card')).transitionDuration==='0s'"));
await call('Emulation.setEmulatedMedia',{features:[]});
console.log('PASS pointer hover and press, keyboard focus and reduced motion');
if(process.env.LAB_SCREENSHOT){await call('Emulation.setDeviceMetricsOverride',{width:1360,height:920,deviceScaleFactor:1,mobile:false});await js("window.scrollTo(0,0)");const im=await call('Page.captureScreenshot');await writeFile(process.env.LAB_SCREENSHOT,Buffer.from(im.data,'base64'))}
if(process.env.LAB_CARDS_PREVIEW){
 await js("document.querySelector('.catalog-heading').scrollIntoView()");
 const im=await call('Page.captureScreenshot');
 await writeFile(process.env.LAB_CARDS_PREVIEW,Buffer.from(im.data,'base64'));
}
const tests={
 kai:"$('t4').click();$('askPass').click();$('t3').click();$('cap').value=0;$('save').click();$('t4').click();$('askPass').click();$('t1').click();$('ch1').click();$('msg').value='I can help.';$('send').click();document.body.innerText.includes('I can help.') && state.kai.used===1 && state.kai.events.at(-1).includes('Handover')",
 eval:"const f=document.querySelector('iframe');for(let i=0;i<50&&!f.contentDocument?.querySelector('#fault');i++)await new Promise(r=>setTimeout(r,50));f.contentDocument.querySelector('#fault').click();await new Promise(r=>setTimeout(r,10));return f.contentDocument.querySelector('#verdict').textContent==='Fail'",
 office:"$('qty').value=4;$('sample').click();$('rev').click();$('sample').click();$('approve').click();state.office.stage==='Complete' && state.office.qty===4 && state.office.rev===1",
 creators:"$('genre').value='Travel';$('genre').dispatchEvent(new Event('change'));$('invite0').click();$('result').textContent.includes('Trail Desk') && !$('partners').textContent.includes('Finch')",
 analyst:"$('series').value='Thin sample';$('review').click();$('result').textContent.includes('Withhold')",
 wallet:"$('reserve').click();$('reserve').click();$('refund').click();$('refund').click();state.wallet.balance===12 && state.wallet.records['review-1']==='refunded'",
 access:"$('who').value='Lee';$('activate').click();const denied=$('result').textContent.includes('Denied');$('who').value='Ana';$('activate').click();$('revoke').click();$('check').click();denied && $('result').textContent.includes('denied')",
 audit:"$('vol').value=.05;$('audit').click();$('result').textContent.includes('Rejected')",
 workspace:"$('query').value='invoice';$('query').dispatchEvent(new Event('input'));const hidden=$('docs').textContent.includes('No accessible');$('team').value='Finance';$('team').dispatchEvent(new Event('change'));$('proposal0').click();hidden && $('result').textContent.includes('queued')",
 wellness:"$('plan').click();const off=$('result').textContent.includes('excluded');$('consent').click();$('plan').click();off && $('result').textContent.includes('3,200')",
 web:"$('title').value='New exhibit';$('preview').click();const unchanged=$('live').textContent==='Finch Studio';$('publish').click();unchanged && $('live').textContent==='New exhibit'",
 shop:"$('checkout').click();state.shop.tokens.length===1 && $('result').textContent.includes('Test purchase')",
 vendors:"$('submit').click();$('accept0').click();state.vendors.proposals[0].status==='Accepted'",
 art:"const before=$('art').toDataURL();$('seed').value='another';$('generate').click();const changed=$('art').toDataURL()!==before;$('seed').value='moon-7';$('generate').click();changed && $('art').toDataURL()===before",
 guide:"$('room2').click();$('rotate').click();$('language').click();state.guide.room===2 && state.guide.angle===45 && document.body.innerText.includes('工作室') && !!document.querySelector('a[href=\"https://guide.houseplus.sg\"]')"
};
for(const [id,steps] of Object.entries(tests)){
 await js("location.hash="+JSON.stringify(id));await wait(50);
 assert.ok(await js("document.querySelectorAll('.system-path li').length>=3 && document.querySelectorAll('.study-links a').length>=1"),id+' case study');
 if(['access','wallet','audit','analyst'].includes(id))assert.ok(await js("!!document.querySelector('.trade-map')"),id+' connected backend map');
 if(['wellness','guide'].includes(id))assert.ok(await js("Promise.all([...document.querySelectorAll('.venue-images img')].map(i=>i.decode())).then(()=>document.querySelectorAll('.venue-images img').length===2)"),id+' venue images');
 assert.ok(await js("(()=>{const edges=[...document.querySelectorAll('.record-edge')];if(edges.length<3)return false;const next=edges.find(e=>e.getAttribute('aria-pressed')==='false');next.click();return next.getAttribute('aria-pressed')==='true' && document.querySelector('#record-detail').textContent.includes(next.querySelector('strong').textContent)})()"),id+' selectable data map');
 if(process.env.LAB_THUMBS){
   const box=await js("(()=>{const r=document.querySelector('#surface').getBoundingClientRect();return {x:r.left+scrollX,y:r.top+scrollY,width:r.width,height:Math.min(r.height,400),scale:1}})()");
   const capture=await call('Page.captureScreenshot',{clip:box,captureBeyondViewport:true});
   await writeFile(join(process.env.LAB_THUMBS,id+'.png'),Buffer.from(capture.data,'base64'));
 }
 const code=id==='eval'?steps:steps.slice(0,steps.lastIndexOf(';')+1)+'return '+steps.slice(steps.lastIndexOf(';')+1);
 assert.equal(await js('(async()=>{'+code+'})()'),true,id);if(id==='kai'){
   await js("$('t4').click();$('askPass').click()");
   assert.ok(await js("document.querySelector('#desk details:last-of-type') && $('desk').textContent.includes('session call limit was reached')"));
 }
 if(id==='office')assert.equal(await js("document.querySelector('.process-flow [aria-current]').textContent"),'Batch complete');
 console.log('PASS',id)
}
await call('Emulation.setDeviceMetricsOverride',{width:375,height:812,deviceScaleFactor:1,mobile:true});
for(const id of ['',...Object.keys(tests)]){await js('location.hash='+JSON.stringify(id));await wait(30);assert.ok(await js('document.documentElement.scrollWidth<=innerWidth'),id+' mobile overflow')}
assert.deepEqual(errors,[]);console.log('PASS gallery filters, mobile widths and runtime errors');
}finally{ws?.close();proc.kill();await wait(350);await rm(profile,{recursive:true,force:true,maxRetries:4,retryDelay:250}).catch(()=>{})}






