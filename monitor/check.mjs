import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const nodes={},node=id=>nodes[id]??={style:{},getContext:()=>new Proxy({measureText:()=>({width:200})},{get:(o,k)=>o[k]||(()=>{})})}
const document={querySelector:node,getElementById:node}
runInNewContext(readFileSync(new URL('index.html',import.meta.url),'utf8').split('<script>')[1].split('</script>')[0]+`
parse('id;status;valor;horas\\nA;aberta;1;2\\nA;aberta;1;3')
assert.match($('err').textContent,/duplicado/)
brand='Exemplo'; sample()
assert.match(view.innerHTML,/2 para revisar/)
assert.match(view.innerHTML,/3.390,00/)
go(3);$('form').onsubmit({preventDefault(){}})
assert.equal($('publish').disabled,true)
$('ok').checked=true;$('ok').onchange();$('publish').onclick()
assert.equal(queued,true)
go(3);$('cost').value='500';$('form').onsubmit({preventDefault(){}})
assert.equal(approved,false)
assert.equal(queued,false)
`,{document,assert})
console.log('OK')
import {access,canQueue} from './access.mjs'
const a={activatedAt:1000,id:'a',adAccount:'ad',connected:true,spendLimitCents:1000}
const v={id:'r1',company:'a',adAccount:'ad',totalCents:900}
const p={company:'a',revision:'r1',revoked:false,authorizedBy:'a1'}
assert.equal(access(a,604800999),'trial')
assert.equal(access(a,604801000),'expired')
assert.equal(canQueue(a,v,p,2000),true)
for(const d of [{company:'b'},{totalCents:1001},{id:'r2'}])assert.equal(canQueue(a,{...v,...d},p,2000),false)
assert.equal(canQueue(a,v,p,604801000),false)
console.log('access OK')
