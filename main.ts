import{mkdirSync as M,readdirSync as L,readFileSync as F,writeFileSync as W}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,V={e:'#VALUE!'},D={e:'#DIV/0!'},X={e:'#REF!'},U={e:'#NUM!'},A={e:'#N/A'},C={e:'#CIRC!'},N={e:'#NAME?'},B=Symbol(),f=v=>v&&v.e,H=-2209161600000,Z=H+52704e5,T=e=>{throw e};
const un=v=>typeof v=='number'?v:typeof v=='boolean'?+v:v===B?0:(s=>{if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/.test(s))T(V);return s.at(-1)=='%'?+s.slice(0,-1)/100:+s})(v.trim());
const tx=v=>typeof v=='string'?v:v===B?'':typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const tb=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v===B?!1:(l=>l=='true'?!0:l=='false'?!1:T(V))(v.toLowerCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,zb=(v,o)=>v===B?typeof o=='number'?0:typeof o=='string'?'':!1:v,cm=(a,b)=>a<b?-1:a>b?1:0;
const cp=(a,b)=>{a=zb(a,b);b=zb(b,a);const x=rk(a),y=rk(b);return x!=y?cm(x,y):typeof a=='number'?cm(a,b):typeof a=='string'?cm(a.toLowerCase(),b.toLowerCase()):a===b?0:a?1:-1};
let S,J;const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pk=()=>{for(;S[J]==' ';)J++;return S[J]||''},go=()=>{const c=pk(),d=S[J+1];return d=='='&&(c=='<'||c=='>')?c+'=':c=='<'&&d=='>'?"<>":c},rg=(a,b)=>['R',Math.min(a[1],b[1]),Math.min(a[2],b[2]),Math.max(a[1],b[1]),Math.max(a[2],b[2])];
function G(p){let l=P();for(;;){const o=go(),b=BP[o];if(!b||b<p)break;J+=o.length;l=[o,l,G(b+1)];b==1&&l.unshift('c')}return l}
function P(){let q;const c=pk(),s=S.slice(J);
if(c=='"'){const m=/^"([^"]|"")*"/.exec(s);q=['s',m[0].slice(1,-1).replace(/""/g,'"')];J+=m[0].length}else if(c=='-'||c=='+'){J++;const v=P();return c=='-'?['~',v]:v}else if(c=='('){J++;q=G(0);if(pk()!=')')T(0);J++}else if(/\d/.test(c)){const m=/^\d+\.?\d*/.exec(s);q=['n',+m[0]];J+=m[0].length}else if(/[A-Za-z$]/.test(c)){const m=/^[A-Za-z$][A-Za-z0-9$]*/.exec(s),w=m[0].toUpperCase();J+=w.length;if(pk()=='('){J++;const A=[];if(pk()==')')J++;else{for(;;){A.push(G(0));if(pk()!=',')break;J++}if(pk()!=')')T(0);J++}q=['f',w,A]}else if(w=='TRUE'||w=='FALSE')q=['b',w[0]=='T'];else{const t=w.replace(/\$/g,'');if(/^[A-Z]\d+$/.test(t)){q=['r',t.charCodeAt(0)-65,+t.slice(1)-1];if(pk()==':'){J++;const z=P();if(z[0]!='r')T(0);q=rg(q,z)}}else q=['!']}}else q=['!'];
for(;pk()=='%';){J++;q=['%',q]}return q}
const rs=(c,r)=>String.fromCharCode(65+c)+(r+1),AC={SUM:199,AVERAGE:199,MIN:199,MAX:199,COUNT:199,CONCAT:199,IF:203,VLOOKUP:304,INDEX:203,MATCH:203,LEFT:102,RIGHT:102,LEN:101,DATE:303,YEAR:101,MONTH:101,DAY:101};
const pc=c=>c[0]=='='?(()=>{let a;try{S=c.slice(1);J=0;a=G(0);if(pk())T(0)}catch{a=['!']}return{f:1,a}})():c[0]=="'"?{v:c.slice(1)}:c=='TRUE'?{v:!0}:c=='FALSE'?{v:!1}:/^-?\d+(\.\d+)?$/.test(c)?{v:+c}:{v:c};
for(const id of L(I).sort()){const p=O+'/'+id,t=F(I+'/'+id+'/workbook.txt','utf8'),g={},od=[];M(p,{recursive:!0});
for(const ln of t.split('\n'))if(ln){const[r,c]=ln.split('\t'),cl=pc(c);g[r]=cl;if(cl.f)od.push(r)}
const co=n=>{if(n[0]=='r')return[n[1],n[1],n[2],n[2],[rs(n[1],n[2])]];if(n[0]!='R')return null;const l=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)l.push(rs(c,r));return[n[1],n[3],n[2],n[4],l]};
const eg=new Map();
for(const r of od){const o=[],w=n=>{if(!Array.isArray(n))return;const rc=co(n);if(rc)o.push(...rc[4]);else for(const x of n)w(x)};w(g[r].a);eg.set(r,o.filter(x=>g[x]?.f))}
const cy=new Set();
for(const r of od){const s=new Set([r]),q=[...eg.get(r)];for(;q.length;){const x=q.pop();if(x==r){cy.add(r);break}if(!s.has(x)){s.add(x);q.push(...eg.get(x))}}}
const mm={};
const vl=r=>{let v=mm[r];if(v!==undefined)return v;const c=g[r];if(!c)v=B;else if(!c.f)v=c.v;else if(cy.has(r))v=C;else try{v=ev(c.a)}catch(e){v=e}mm[r]=v;return v};
const nt=x=>Math.trunc(un(ev(x))),ea=(a,fn)=>{for(const x of a){const rc=co(x);if(rc)for(const r of rc[4])fn(vl(r),0);else try{fn(ev(x),1)}catch(e){fn(e,1)}}};
const lk=(v,l,ty)=>{let la=-1;for(let i=0;i<l.length;i++){const c=l[i];if(c===B||f(c)||typeof c!=typeof v)continue;const d=cp(c,v);if(!ty){if(!d)return i}else{if(ty==1?d>0:d<0)break;la=i}}return ty?la:-1};
const bd=(v,m)=>{if(v<1)T(V);if(v>m)T(X)};
function ag(nm,a){const ns=[];ea(a,(v,r)=>{if(f(v))T(v);if(r)v=un(v);if(typeof v=='number')ns.push(v)});
if(nm=='SUM'||nm=='AVERAGE'){if(nm=='AVERAGE'&&!ns.length)T(D);let s=0;for(const n of ns)if(!isFinite(s+=n))T(U);return nm=='SUM'?s:s/ns.length}
return ns.length?Math[nm=='MIN'?'min':'max'](...ns):0}
function ca(nm,a){const nd=AC[nm];if(!nd)T(N);if(a.length<(nd/100|0)||a.length>nd%100)T(V);
if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX')return ag(nm,a);
if(nm=='COUNT'){let n=0;ea(a,(v,r)=>{if(typeof v=='number')n++;else if(r){if(typeof v=='boolean')n++;else if(typeof v=='string'){try{un(v);n++}catch{}}}});return n}
if(nm=='CONCAT'){let s='';ea(a,v=>{if(f(v))T(v);s+=tx(v)});return s}
if(nm=='IF'){const b=tb(ev(a[0]));return b?ev(a[1]):a.length>2?ev(a[2]):!1}
if(nm=='VLOOKUP'){const v=ev(a[0]);if(v===B)T(A);const rc=co(a[1]);if(!rc)T(V);const col=nt(a[2]),w=rc[1]-rc[0]+1;let ap=!0;if(a.length>3)ap=tb(ev(a[3]));bd(col,w);const ix=lk(v,rc[4].filter((_,i)=>i%w==0).map(vl),ap?1:0);if(ix<0)T(A);return vl(rs(rc[0]+col-1,rc[2]+ix))}
if(nm=='INDEX'){const rc=co(a[0]);if(!rc)T(V);const h=rc[3]-rc[2]+1,w=rc[1]-rc[0]+1;let row=nt(a[1]),col=1;if(a.length>2)col=nt(a[2]);else if(h==1&&w>1){col=row;row=1}bd(row,h);bd(col,w);return vl(rs(rc[0]+col-1,rc[2]+row-1))}
if(nm=='MATCH'){const v=ev(a[0]);if(v===B)T(A);const rc=co(a[1]);if(!rc)T(V);let ty=1;if(a.length>2){const t=nt(a[2]);ty=t>0?1:t<0?-1:0}if(rc[3]>rc[2]&&rc[1]>rc[0])T(A);const ix=lk(v,rc[4].map(vl),ty);if(ix<0)T(A);return ix+1}
if(nm=='LEFT'||nm=='RIGHT'){const s=tx(ev(a[0]));let n=1;if(a.length>1)n=nt(a[1]);if(n<0)T(V);return nm=='LEFT'?s.slice(0,n):n==0?'':s.slice(-n)}
if(nm=='LEN')return tx(ev(a[0])).length;
if(nm=='DATE'){const y=a.map(nt);if(y[0]<1900||y[0]>9999)T(U);const d=Date.UTC(y[0],y[1]-1,y[2]);let s=(d-H)/864e5-(d<Z);if(s<61||s>2958465)T(U);return s}
const n=un(ev(a[0])),s=Math.floor(n);if(s<61||s>2958465)T(U);const w=new Date(H+s*864e5);return nm=='YEAR'?w.getUTCFullYear():nm=='MONTH'?w.getUTCMonth()+1:w.getUTCDate()}
function ev(n){switch(n[0]){
case'n':case's':case'b':return n[1];
case'!':T(N);
case'r':{const v=vl(rs(n[1],n[2]));if(f(v))T(v);return v}
case'R':T(V);
case'~':return-un(ev(n[1]));
case'%':{const r=un(ev(n[1]))/100;if(!isFinite(r))T(U);return r}
case'&':return tx(ev(n[1]))+tx(ev(n[2]));
case'c':{const d=cp(ev(n[2]),ev(n[3]));return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[n[1]]}
case'+':case'-':case'*':case'/':case'^':{const x=un(ev(n[1])),y=un(ev(n[2])),o=n[0];let s;if(o=='/'){if(!y)T(D);s=x/y}else if(o=='^'){if(!x&&!y)T(U);if(!x&&y<0)T(D);s=x**y}else s=o=='+'?x+y:o=='-'?x-y:x*y;if(!isFinite(s))T(U);return s}
case'f':return ca(n[1],n[2]);
default:T(V)}}
const fm=v=>v===B?'0':f(v)?v.e:typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE';
W(p+'/values.txt',od.map(r=>`${r}\t${fm(vl(r))}\n`).join(''))}