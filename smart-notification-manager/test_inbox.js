// Lightweight DOM integration smoke test; no browser dependencies.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
class Element {
 constructor(tag='div'){this.tag=tag;this.children=[];this.value='';this.checked=false;this.disabled=false;this.textContent='';}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=[...nodes];this.textContent=''}
 setAttribute(k,v){this[k]=v}
 remove(){}
 click(){if(this.onclick)this.onclick()}
 querySelector(){return new Element('button')}
}
const elements={}; const get=id=>elements[id]??=(new Element());
for(const id of ['readFilter','filter','category'])get(id).value='all';
get('sort').value='new';
const store={};const document={getElementById:get,createElement:t=>new Element(t),body:new Element('body')};
const context=vm.createContext({document,localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},confirm:()=>true,Date,console,Blob,URL});
const html=fs.readFileSync('demo.html','utf8');
vm.runInContext(html.split('<script>')[1].split('</script>')[0],context);
(async()=>{
 get('msg').value='Urgent submit assignment today';
 await get('form').onsubmit({preventDefault(){},submitter:new Element('button')});
 assert.match(get('stats').textContent,/1 total.*1 unread.*1 high/);
 let article=get('inbox').children[0];
 const select=article.children.find(x=>x.tag==='label').children[0];
 select.value='Low';select.onchange();
 assert.match(get('stats').textContent,/0 high/);
 article=get('inbox').children[0];
 const buttons=article.children.filter(x=>x.tag==='button');
 buttons[0].onclick();
 assert.match(get('stats').textContent,/0 unread/);
 get('undoRemove').disabled=true;
 get('inbox').children[0].children.filter(x=>x.tag==='button')[1].onclick();
 assert.match(get('stats').textContent,/0 total/);
 get('undoRemove').onclick();
 assert.match(get('stats').textContent,/1 total/);
 assert.equal(JSON.parse(store['snm-offline-v1'])[0].priority,'Low');
 get('markAllRead').onclick();
 assert.match(get('stats').textContent,/0 unread/);
 console.log('Offline inbox integration smoke tests passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
