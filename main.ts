import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',K={b:1},f=x=>x&&x.e,V={e:'#VALUE!'},D={e:'#DIV/0!'},X={e:'#REF!'},U={e:'#NUM!'},A={e:'#N/A'},CC={e:'#CIRC!'},NM={e:'#NAME?'},NR=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?%?$/,H=Date.UTC(1899,11,30);
let S,J;
function un(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===K)return 0;const s=v.trim();if(!NR.test(s))throw V;return s.endsWith('%')?+s.slice(0,-1)/100:+s}
function tx(v){if(typeof v=='string')return v;if(v===K)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return String(+v.toPrecision(15))}
function tb(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===K)return false;const l=v.toLowerCase();if(l=='true')return true;if(l=='false')return false;throw V}
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const zb=(v,o)=>v===K?(typeof o=='number'?0:typeof o=='string'?'':false):v;
function cp(a,b){a=zb(a,b);b=zb(b,a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(typeof a=='number')return a<b?-1:a>b?1:0;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a===b?0:a?1:-1}
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pk=()=>{while(S[J]==' ')J++;return S[J]||''};
const go=()=>{const c=pk(),d=S[J+1];return d=='='&&(c=='<'||c=='>')?c+'=':c=='<'&&d=='>'?'<>' :c};
const rg=(a,b)=>['R',Math.min(a[1],b[1]),Math.min(a[2],b[2]),Math.max(a[1],b[1]),Math.max(a[2],b[2])];
function B(p){let l=R();for(;;){const o=go(),b=BP[o];if(!b||b<p)break;J+=o.length;const r=B(b+1);l=b==1?['c',o,l,r]:o=='&'?['&',l,r]:[o,l,r]}return l}
function R(){let q;const c=pk();
if(c=='"'){const m=/^"([^"]|"")*"/.exec(S.slice(J));q=['s',m[0].slice(1,-1).replace(/""/g,'"')];J+=m[0].length}
else if(c=='-'||c=='+'){J++;const v=R();if(c=='-')return['~',v];return v}
else if(c=='('){J++;q=B(0);if(pk()!=')')throw 0;J++}
else if(c>='0'&&c<='9'){const m=/^\d+(\.\d*)?/.exec(S.slice(J));q=['n',+m[0]];J+=m[0].length}
else if(c>='A'&&c<='Z'||c>='a'&&c<='z'||c=='$'){const m=/^[A-Za-z$][A-Za-z0-9$]*/.exec(S.slice(J)),w=m[0];J+=w.length;
if(pk()=='('){J++;const A=[];if(pk()==')')J++;else for(;;){A.push(B(0));if(pk()==','){J++;continue}if(pk()!=')')throw 0;J++;break}q=['f',w.toUpperCase(),A]}
else{const U=w.toUpperCase();if(U=='TRUE')q=['b',true];else if(U=='FALSE')q=['b',false];else{const t=w.replace(/\$/g,'');if(/^[A-Z]\d+$/i.test(t)){q=['r',t.toUpperCase().charCodeAt(0)-65,+t.slice(1)-1];if(pk()==':'){J++;const z=R();if(z[0]!='r')throw 0;q=rg(q,z)}}else q=['!']}}}
else q=['!'];
for(;pk()=='%';){J++;q=['%',q]}
return q}
const rs=(c,r)=>String.fromCharCode(65+c)+(r+1);
const AC={SUM:199,AVERAGE:199,MIN:199,MAX:199,COUNT:199,CONCAT:199,IF:203,VLOOKUP:304,INDEX:203,MATCH:203,LEFT:102,RIGHT:102,LEN:101,DATE:303,YEAR:101,MONTH:101,DAY:101};
const pc=c=>{if(c[0]=='='){let a;try{S=c.slice(1);J=0;a=B(0);if(pk())throw 0}catch{a=['!']}return{f:1,a}}if(c[0]=="'")return{v:c.slice(1)};if(c=='TRUE')return{v:true};if(c=='FALSE')return{v:false};if(/^-?\d+(\.\d+)?$/.test(c))return{v:+c};return{v:c}};
function solve(t){const g={},od=[];
for(const ln of t.split('\n')){if(!ln)continue;const[r,c]=ln.split('\t'),cl=pc(c);g[r]=cl;if(cl.f)od.push(r)}
const wk=(n,o)=>{if(!Array.isArray(n))return;if(n[0]=='r')o.push(rs(n[1],n[2]));else if(n[0]=='R'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(rs(c,r))}else for(const x of n)wk(x,o)};
const eg=new Map();
for(const r of od){const o=[];wk(g[r].a,o);eg.set(r,o.filter(x=>g[x]?.f))}
const cy=new Set();
for(const r of od){const s=new Set([r]),q=[...eg.get(r)];for(;q.length;){const x=q.pop();if(x==r){cy.add(r);break}if(!s.has(x)){s.add(x);q.push(...eg.get(x))}}}
const mm={};
const vl=r=>{let v=mm[r];if(v!==undefined)return v;const c=g[r];v=!c?K:!c.f?c.v:cy.has(r)?CC:undefined;if(v===undefined){try{v=ev(c.a)}catch(e){v=e}}mm[r]=v;return v};
const co=n=>{if(n[0]=='r')return[n[1],n[1],n[2],n[2],[rs(n[1],n[2])]];if(n[0]=='R'){const l=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)l.push(rs(c,r));return[n[1],n[3],n[2],n[4],l]}return null};
const nt=x=>Math.trunc(un(ev(x)));
function lk(v,l,ty){let la=-1;for(let i=0;i<l.length;i++){const c=l[i];if(c===K||f(c)||typeof c!=typeof v)continue;const d=cp(c,v);if(ty==0){if(d==0)return i}else{if(ty==1?d>0:d<0)break;la=i}}return ty==0?-1:la}
function ag(nm,a){const ns=[];for(const x of a){const rc=co(x);if(rc){for(const r of rc[4]){const v=vl(r);if(f(v))throw v;if(typeof v=='number')ns.push(v)}}else ns.push(un(ev(x)))}
if(nm=='SUM'){let s=0;for(const n of ns)if(!isFinite(s+=n))throw U;return s}
if(nm=='AVERAGE'){if(!ns.length)throw D;let s=0;for(const n of ns)if(!isFinite(s+=n))throw U;return s/ns.length}
return ns.length?Math[nm=='MIN'?'min':'max'](...ns):0}
function ca(nm,a){const nd=AC[nm];if(!nd)throw NM;if(a.length<(nd/100|0)||a.length>nd%100)throw V;
if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX')return ag(nm,a);
if(nm=='COUNT'){let n=0;for(const x of a){const rc=co(x);if(rc){for(const r of rc[4])if(typeof vl(r)=='number')n++}else{let v;try{v=ev(x)}catch(e){continue}if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){try{un(v);n++}catch(e){}}}}return n}
if(nm=='CONCAT'){let s='';for(const x of a){const rc=co(x);if(rc){for(const r of rc[4]){const v=vl(r);if(f(v))throw v;s+=tx(v)}}else s+=tx(ev(x))}return s}
if(nm=='IF'){const b=tb(ev(a[0]));return b?ev(a[1]):a.length>2?ev(a[2]):false}
if(nm=='VLOOKUP'){const v=ev(a[0]);if(v===K)throw A;const rc=co(a[1]);if(!rc)throw V;const col=nt(a[2]),w=rc[1]-rc[0]+1;let ap=true;if(a.length>3)ap=tb(ev(a[3]));if(col<1)throw V;if(col>w)throw X;const ix=lk(v,rc[4].filter((_,i)=>i%w==0).map(vl),ap?1:0);if(ix<0)throw A;return vl(rs(rc[0]+col-1,rc[2]+ix))}
if(nm=='INDEX'){const rc=co(a[0]);if(!rc)throw V;const h=rc[3]-rc[2]+1,w=rc[1]-rc[0]+1;let row=nt(a[1]),col=1;if(a.length>2)col=nt(a[2]);else if(h==1&&w>1){col=row;row=1}if(row<1)throw V;if(row>h)throw X;if(col<1)throw V;if(col>w)throw X;return vl(rs(rc[0]+col-1,rc[2]+row-1))}
if(nm=='MATCH'){const v=ev(a[0]);if(v===K)throw A;const rc=co(a[1]);if(!rc)throw V;let ty=1;if(a.length>2){const t=nt(a[2]);ty=t>0?1:t<0?-1:0}if(rc[3]>rc[2]&&rc[1]>rc[0])throw A;const ix=lk(v,rc[4].map(vl),ty);if(ix<0)throw A;return ix+1}
if(nm=='LEFT'||nm=='RIGHT'){const s=tx(ev(a[0]));let n=1;if(a.length>1)n=nt(a[1]);if(n<0)throw V;return nm=='LEFT'?s.slice(0,n):n==0?'':s.slice(-n)}
if(nm=='LEN')return tx(ev(a[0])).length;
if(nm=='DATE'){const y=a.map(nt);if(y[0]<1900||y[0]>9999)throw U;const d=Date.UTC(y[0],y[1]-1,y[2]);let s=(d-H)/864e5;if(d<Date.UTC(1900,2,1))s--;if(s<61||s>2958465)throw U;return s}
const n=un(ev(a[0])),s=Math.floor(n);if(s<61||s>2958465)throw U;const w=new Date(H+s*864e5);return nm=='YEAR'?w.getUTCFullYear():nm=='MONTH'?w.getUTCMonth()+1:w.getUTCDate()}
function ev(n){switch(n[0]){
case'n':case's':case'b':return n[1];
case'!':throw NM;
case'r':{const v=vl(rs(n[1],n[2]));if(f(v))throw v;return v}
case'R':throw V;
case'~':return-un(ev(n[1]));
case'%':{const r=un(ev(n[1]))/100;if(!isFinite(r))throw U;return r}
case'&':return tx(ev(n[1]))+tx(ev(n[2]));
case'c':{const d=cp(ev(n[2]),ev(n[3]));return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[n[1]]}
case'+':case'-':case'*':case'/':case'^':{const x=un(ev(n[1])),y=un(ev(n[2]));
if(n[0]=='/'){if(y==0)throw D;const q=x/y;if(!isFinite(q))throw U;return q}
if(n[0]=='^'){if(x==0&&y==0)throw U;if(x==0&&y<0)throw D;const p=Math.pow(x,y);if(!isFinite(p))throw U;return p}
const s=n[0]=='+'?x+y:n[0]=='-'?x-y:x*y;if(!isFinite(s))throw U;return s}
case'f':return ca(n[1],n[2]);
default:throw V}}
const fm=v=>v===K?'0':f(v)?v.e:typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE';
return od.map(r=>r+'\t'+fm(vl(r))+'\n').join('')}
for(const id of b(I).sort()){const p=O+'/'+id;a(p,{recursive:true});d(p+'/values.txt',solve(c(I+'/'+id+'/workbook.txt','utf8')))}
