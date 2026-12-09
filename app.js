'use strict';
const $=s=>document.querySelector(s);
const PER=[['d1',1/365],['d7',7/365],['d14',14/365],['d30',30/365],['m',1/12],['q',1/4],['h',1/2],['y',1],['c',null]];
const T={zh:{sub:'ANNUAL PERCENTAGE RATE CALCULATOR',slogan:'让每一份收益清晰可见。',principal:'投入本金',rate:'年化收益率',annual:'预计年度收益',period:'收益周期',amount:'收益金额',prate:'收益率 (%)',clear:'清空数据',copy:'复制结果',dec:'小数位',tag:'免费 · 开源 · 隐私优先',rules:'采用单利 APR：年收益＝本金×年化率；日收益＝年收益÷365；月＝÷12；季＝÷4；半年＝÷2。30 天与自然月分别计算。表格中的金额与收益率均可直接编辑，系统按最近编辑的两个独立条件（本金、年化率、收益金额）反推其余数据。',disc:'收益仅供参考，不构成投资建议。短期收益折算的年化率不代表未来能持续。所有计算均在本地完成，不上传任何数据。',total:'预计本息合计',copied:'已复制',d1:'每日',d7:'7 天',d14:'14 天',d30:'30 天',m:'每月',q:'每季度',h:'每半年',y:'每年',c:'自定义天数',lang:'English'},
en:{sub:'ANNUAL PERCENTAGE RATE CALCULATOR',slogan:'Make every return clear.',principal:'Principal',rate:'APR',annual:'Estimated yearly income',period:'Period',amount:'Income',prate:'Return (%)',clear:'Clear',copy:'Copy table',dec:'Decimals',tag:'Free · Open source · Private',rules:'Simple-interest APR: yearly income = principal × APR; daily = yearly ÷ 365; monthly ÷ 12; quarterly ÷ 4; half-year ÷ 2. 30 days and a calendar month are shown separately. Every amount and rate in the table is editable; the two most recently edited independent inputs (principal, APR, income) determine the rest.',disc:'For reference only, not financial advice. A short-term yield annualised is not a promise it will continue. All calculation runs locally; nothing is uploaded.',total:'Principal + yearly income',copied:'Copied',d1:'Daily',d7:'7 days',d14:'14 days',d30:'30 days',m:'Monthly',q:'Quarterly',h:'Half-year',y:'Yearly',c:'Custom days',lang:'简体中文'}};
const def={P:null,R:null,A:null,order:[],days:90,dec:4,cur:'USDT',theme:'auto',lang:/^zh/i.test(navigator.language)?'zh':'en'};
let S=Object.assign({},def);
try{Object.assign(S,JSON.parse(localStorage.getItem('aprcalc')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('aprcalc',JSON.stringify(S))}catch(e){}};
const num=v=>typeof v==='number'&&isFinite(v);
// parse: undefined = invalid, null = empty, number otherwise
function parse(s){const t=String(s).replace(/[,\s]/g,'');if(t==='')return null;if(!/^-?\d*\.?\d+$/.test(t)&&!/^-?\d+\.$/.test(t))return undefined;const n=Number(t);return isFinite(n)?n:undefined}
// R is stored as a fraction (0.05 = 5%); A is yearly income
function solve(){
  const k=S.order.filter(x=>S[x]!==null).slice(0,2);
  ['P','R','A'].forEach(x=>{if(!k.includes(x))S[x]=null});
  if(k.length<2)return;
  const[P,R,A]=[S.P,S.R,S.A];
  if(!k.includes('A'))S.A=P*R;
  else if(!k.includes('R'))S.R=P!==0?A/P:null;
  else S.P=R!==0?A/R:null;
  ['P','R','A'].forEach(x=>{if(S[x]!==null&&!num(S[x]))S[x]=null});
}
function touch(key,val){S[key]=val;S.order=S.order.filter(x=>x!==key);if(val!==null)S.order.unshift(key);solve();render();save()}
const yf=i=>PER[i][1]===null?S.days/365:PER[i][1];
function fmt(n,d){if(!num(n))return '';let s=n.toFixed(d);if(Number(s)===0)s=(0).toFixed(d);return s}
const trim=(n,d)=>num(n)?String(+n.toFixed(d)):'';
const sign=n=>!num(n)||Number(n.toFixed(S.dec))===0?'':n>0?'pos':'neg';
function group(n,d){return num(n)?Number(fmt(n,d)).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}):'—'}
const rows=$('#rows');
PER.forEach(([k],i)=>{const tr=document.createElement('tr');if(k==='y')tr.className='year';
  tr.innerHTML=`<td>${k==='c'?'<input class="days" inputmode="numeric" aria-label="days"> <span data-k="c"></span>':`<span data-k="${k}"></span>`}</td><td><input data-i="${i}" data-t="a" inputmode="decimal" autocomplete="off"></td><td><input data-i="${i}" data-t="q" inputmode="decimal" autocomplete="off"></td>`;rows.appendChild(tr)});
function setv(el,v){if(document.activeElement!==el)el.value=v}
function render(){
  const t=T[S.lang],d=S.dec;
  document.documentElement.lang=S.lang==='zh'?'zh-CN':'en';
  document.querySelectorAll('[data-i]:not(input)').forEach(e=>{if(t[e.dataset.i])e.textContent=t[e.dataset.i]});
  document.querySelectorAll('[data-k]').forEach(e=>e.textContent=t[e.dataset.k]);
  $('#lang').textContent=t.lang;$('#theme').textContent={auto:'◐',light:'☀',dark:'☾'}[S.theme];
  document.querySelectorAll('.cu').forEach(e=>e.textContent=S.cur);$('#cur').value=S.cur;$('#dec').value=d;
  setv($('#P'),trim(S.P,6));setv($('#R'),num(S.R)?trim(S.R*100,6):'');
  const h=$('#hero');h.textContent=group(S.A,2);h.className='num '+sign(S.A);
  $('#total').textContent=num(S.A)&&num(S.P)?`${t.total} ${group(S.P+S.A,2)} ${S.cur}`:'';
  const dayEl=document.querySelector('.days');setv(dayEl,S.days);
  rows.querySelectorAll('input[data-i]').forEach(el=>{const f=yf(+el.dataset.i);let v=null;
    if(f>0){v=el.dataset.t==='a'?(num(S.A)?S.A*f:null):(num(S.R)?S.R*f*100:null)}
    setv(el,fmt(v,d));el.className=sign(v)});
}
rows.addEventListener('input',e=>{const el=e.target;
  if(el.classList.contains('days')){const n=parse(el.value);if(n&&n>0&&n<=36500){S.days=n;render();save()}return}
  if(!el.dataset.i)return;const v=parse(el.value);if(v===undefined)return;
  const f=yf(+el.dataset.i);if(!(f>0))return;
  if(el.dataset.t==='a')touch('A',v===null?null:v/f);else touch('R',v===null?null:v/100/f)});
$('#P').addEventListener('input',e=>{const v=parse(e.target.value);if(v!==undefined)touch('P',v)});
$('#R').addEventListener('input',e=>{const v=parse(e.target.value);if(v!==undefined)touch('R',v===null?null:v/100)});
document.addEventListener('focusout',()=>setTimeout(render,0));
$('#cur').onchange=e=>{S.cur=e.target.value;render();save()};
$('#dec').onchange=e=>{S.dec=+e.target.value;render();save()};
$('#lang').onclick=()=>{S.lang=S.lang==='zh'?'en':'zh';render();save()};
$('#theme').onclick=()=>{S.theme={auto:'light',light:'dark',dark:'auto'}[S.theme];if(S.theme==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=S.theme;render();save()};
$('#clear').onclick=()=>{S.P=S.R=S.A=null;S.order=[];render();save()};
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1400)}
$('#copy').onclick=async()=>{const t=T[S.lang],d=S.dec;
  const lines=[`${t.period}\t${t.amount} (${S.cur})\t${t.prate}`];
  PER.forEach(([k],i)=>{const f=yf(i);lines.push(`${k==='c'?S.days+(S.lang==='zh'?' 天':' days'):t[k]}\t${num(S.A)?fmt(S.A*f,d):''}\t${num(S.R)?fmt(S.R*f*100,d)+'%':''}`)});
  const txt=lines.join('\n');
  try{await navigator.clipboard.writeText(txt)}catch(e){const a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove()}
  toast(t.copied)};
solve();render();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
