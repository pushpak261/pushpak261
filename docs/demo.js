'use strict';
const el = id => document.getElementById(id);
const show = (id, value) => { el(id).textContent = value; };
const money = cents => '₹' + (cents / 100).toFixed(2);
let balance = 10000, payments = new Map();
function renderPayments(){show('balance',money(balance));show('recipient',money(10000-balance));show('transfers',payments.size);}
el('pay').addEventListener('click',()=>{
  const key=el('key').value.trim(), raw=el('amount').value, amount=Math.round(Number(raw)*100);
  if(!key || !/^\d+(\.\d{1,2})?$/.test(raw) || !Number.isSafeInteger(amount) || amount<=0){show('paymentResult','Enter a valid positive amount (up to two decimal places) and a key.');return;}
  if(payments.has(key)){const prior=payments.get(key);show('paymentResult',prior.amount===amount?'Replay: original receipt '+prior.receipt+'; no new debit.':'Conflict: this key belongs to a different amount.');return;}
  if(amount>balance){show('paymentResult','Rejected: insufficient simulated balance.');return;}
  balance-=amount;const receipt='PAY-'+String(payments.size+1).padStart(3,'0');payments.set(key,{amount,receipt});renderPayments();show('paymentResult','Committed '+receipt+' for '+money(amount)+'. Retry with the same key to verify.');
});
el('payReset').addEventListener('click',()=>{balance=10000;payments.clear();renderPayments();show('paymentResult','Simulation reset.');});
let stock=10,rejected=0,orders=new Map(),batch=0;
function renderStock(){show('stock',stock);show('orders',orders.size);show('rejected',rejected);}
function checkout(key){if(orders.has(key))return 'replay';if(stock===0){rejected++;return 'rejected';}stock--;orders.set(key,'ORDER-'+String(orders.size+1).padStart(3,'0'));return 'committed';}
el('order').addEventListener('click',()=>{const key=el('orderKey').value.trim();if(!key){show('orderResult','Enter a checkout key.');return;}const result=checkout(key);renderStock();show('orderResult',result==='rejected'?'Out of stock: no order committed.':(result==='replay'?'Original receipt: ':'Committed: ')+orders.get(key)+(result==='replay'?'; stock unchanged.':'.'));});
el('burst').addEventListener('click',()=>{let success=0,denied=0;batch++;for(let i=0;i<40;i++){const result=checkout(Symbol('batch-'+batch+'-'+i));if(result==='committed')success++;else if(result==='rejected')denied++;}renderStock();show('orderResult',success+' committed; '+denied+' rejected. This is a sequential illustration, not a concurrency benchmark.');});
el('stockReset').addEventListener('click',()=>{stock=10;rejected=0;orders.clear();batch=0;renderStock();show('orderResult','Ten units available.');});
const listings=[{title:'Backend Engineer',skills:['java','spring boot','kafka','postgresql'],source:'Build Java and Spring Boot APIs with Kafka and PostgreSQL.'},{title:'Search Platform Developer',skills:['python','fastapi','qdrant','redis'],source:'Implement Python and FastAPI retrieval services using Qdrant and Redis.'},{title:'Full-stack Engineer',skills:['java','react','mysql','spring boot'],source:'Maintain Java and Spring Boot services with React and MySQL.'}];
function rank(){const requested=[...new Set(el('skills').value.toLowerCase().split(',').map(s=>s.trim()).filter(Boolean))];const ranked=listings.map(l=>({...l,matched:requested.filter(s=>l.skills.includes(s))})).sort((a,b)=>b.matched.length-a.matched.length||a.title.localeCompare(b.title));const root=el('results');root.replaceChildren();for(const item of ranked){const article=document.createElement('article'), title=document.createElement('strong'), evidence=document.createElement('span'), quote=document.createElement('p');title.textContent=item.title+' — '+item.matched.length+'/'+requested.length+' skills';evidence.textContent='Matched: '+(item.matched.join(', ')||'none');quote.textContent='Listing: “'+item.source+'”';article.append(title,evidence,quote);root.append(article);}}
el('rank').addEventListener('click',rank);rank();
