document.querySelectorAll('.box').forEach(b=>b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')});
const s=document.querySelector('.story');s.innerHTML=s.textContent.split(' ').map(w=>'<span>'+w+'</span>').join(' ');
function light(){const r=s.getBoundingClientRect(),p=(innerHeight*.85-r.top)/(r.height+innerHeight*.25);[...s.children].forEach((w,i,a)=>w.classList.toggle('on',i<p*a.length))}
addEventListener('scroll',light,{passive:true});light();
const $=i=>document.getElementById(i),n=i=>Math.max(0,+$(i).value||0),rs=v=>new Intl.NumberFormat(code==='INR'?'en-IN':'en',{style:'currency',currency:code,maximumFractionDigits:v<100?2:0}).format(v);
function calc(){const ad=n('leads')*n('cpl'),tax=$('gst').checked?ad*n('rate_t')/100:0,total=ad+tax+n('fee')+n('art');
$('ad').textContent=rs(ad);$('tax').textContent=rs(tax);$('total').textContent=rs(total);$('all').textContent=n('leads')?rs(total/n('leads')):'0';
const sp=n('spend'),run=k=>{const c=n('cpc')?sp/n('cpc')*Math.min(n('cvr')*k,100)/100:0,r=c*n('val');return{c,r,roi:sp?(r*n('mar')/100-sp)/sp*100:0}},a=run(1);
$('sales').textContent=Math.round(a.c);$('rev').textContent=rs(a.r);$('roas').textContent=(sp?a.r/sp:0).toFixed(1)+'x';$('roi').textContent=Math.round(a.roi)+'%';
const all=[run(.7),a,run(1.3)],max=Math.max(1,...all.map(x=>x.r));
all.forEach((x,i)=>{$('t'+i).textContent=['Low','Expected','High'][i]+': '+rs(x.r)+' revenue, '+Math.round(x.roi)+'% ROI';$('m'+i).style.width=x.r/max*100+'%'})}
let code='INR',rates=null;
const list=Intl.supportedValuesOf?Intl.supportedValuesOf('currency'):['INR','USD','EUR','GBP','AED','SGD','AUD','CAD','JPY','MYR','SAR','LKR'],names=new Intl.DisplayNames(['en'],{type:'currency'});
list.forEach(c=>$('cur').add(new Option(c+', '+names.of(c),c,c==='INR',c==='INR')));
$('cur').onchange=()=>{const next=$('cur').value,ok=rates&&rates[next]&&rates[code];
if(ok)['cpl','fee','art','spend','cpc','val'].forEach(i=>$(i).value=+(n(i)*rates[next]/rates[code]).toFixed(4));
$('rate').textContent=ok?'Converted using daily exchange rates.':'Live rate not available here, so numbers are not converted. Enter your amounts in '+next+'.';
$('gst').checked=next==='INR';code=next;document.querySelectorAll('.sym').forEach(e=>e.textContent=next);calc()};
fetch('https://open.er-api.com/v6/latest/INR').then(r=>r.json()).then(d=>{if(d.result==='success')rates=d.rates}).catch(()=>{});
document.querySelectorAll('.calc input').forEach(i=>i.oninput=calc);calc();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.box,h2,details,.brands li').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
addEventListener('scroll',()=>$('bar').style.transform='scaleX('+scrollY/(document.documentElement.scrollHeight-innerHeight)+')',{passive:true});
document.querySelectorAll('.btn').forEach(b=>{b.onpointerdown=e=>{const r=b.getBoundingClientRect(),d=document.createElement('span');d.className='rip';d.style.left=e.clientX-r.left+'px';d.style.top=e.clientY-r.top+'px';b.append(d);setTimeout(()=>d.remove(),600)}});
