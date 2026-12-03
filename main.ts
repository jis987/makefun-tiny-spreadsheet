import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',U=process.env.MAKEFUN_OUTPUT_DIR||'/output',E=e=>{throw{e};},X=v=>typeof v=='object'&&v!==null&&v.e,NR=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%)?$/,N=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return+v;if(v===null)return 0;const s=v.trim(),m=NR.exec(s);if(!m)E('#VALUE!');const n=+m[1];return m[2]?n/100:n;},T=v=>typeof v=='number'?''+ +v.toPrecision(15):typeof v=='boolean'?v?'TRUE':'FALSE':v===null?'':v,H=v=>{if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;return{true:true,false:false}[v.toLowerCase()]??E('#VALUE!');},TV=(v,o)=>v===null?(typeof o=='number'?[1,0]:typeof o=='string'?[2,'']:[3,0]):typeof v=='number'?[1,v]:typeof v=='string'?[2,v.toLowerCase()]:[3,+v],C=(a,b)=>{const A=TV(a,b),B=TV(b,a);return A[0]-B[0]||(A[1]<B[1]?-1:+(A[1]>B[1]));},S=(y,mo,d)=>Date.UTC(y,mo-1,d)/864e5+25569,G=s=>{const d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()];},O=c=>c.charCodeAt(0)-64,F2=v=>{if(!Number.isFinite(v))E('#NUM!');return v;},Q=a=>Math.trunc(N(a)),B2=(o,x,y)=>{x=N(x);y=N(y);if(!y&&o=='/')E('#DIV/0!');return F2(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y);},PW=(x,y)=>{x=N(x);y=N(y);if(!x&&!y)E('#NUM!');if(!x&&y<0)E('#DIV/0!');return F2(Math.pow(x,y));};
let c,m,rs;
const Y=(a,b)=>{const k=a*1000+b,cl=c.get(k);if(!cl)return null;if(cl.js===undefined){if(X(cl.v))throw cl.v;return cl.v;}if(m.has(k))return m.get(k);const v=eval(cl.js);return m.set(k,v),v;},R=(a,b,d,f)=>{const o=[];for(let r=Math.min(b,f);r<=Math.max(b,f);r++)for(let q=Math.min(a,d);q<=Math.max(a,d);q++)o.push([q,r]);return o;},L=(v,s,t)=>{const[vt]=TV(v);let g=-1;for(let i=0;i<s.length;i++){try{const z=Y(s[i][0],s[i][1]);if(z===null)continue;if(TV(z)[0]!==vt)continue;const d=C(z,v);if(t===0){if(d===0)return i;}else if(t>0){if(d<=0)g=i;else break;}else{if(d>=0)g=i;else break;}}catch(e){}}return g;},AG=(f,...a)=>{let s=0,n=0,mn=1/0,mx=-1/0;const P2=v=>{if(typeof v!='number')return;s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v;};for(const x of a){if(Array.isArray(x))for(const[c,r]of x)P2(Y(c,r));else P2(N(x));}return f=='SUM'?F2(s):f=='MIN'?n?F2(mn):0:f=='MAX'?n?F2(mx):0:!n?E('#DIV/0!'):F2(s/n);},CT=(...a)=>{let n=0;for(const x of a){if(Array.isArray(x))for(const[c,r]of x){try{const v=Y(c,r);if(v!==null&&typeof v=='number')n++;}catch(e){}}else if(typeof x=='number'||typeof x=='boolean'||typeof x=='string'&&NR.test(x.trim()))n++;}return n;},IF=(c,a,b)=>H(c)?a():b?b():false,VL=(v,b,co,ap)=>{if(v===null)E('#N/A');co=Q(co);if(co<1)E('#VALUE!');if(co>b[2]-b[0]+1)E('#REF!');const n=L(v,R(b[0],b[1],b[0],b[3]),H(ap??true)?1:0);if(n===-1)E('#N/A');return Y(b[0]+co-1,b[1]+n);},IX=(b,r,z)=>{if(z===undefined){if(b[3]===b[1]&&b[2]>b[0]){z=r;r=1;}else z=1;}if((r=Q(r))<1||(z=Q(z))<1)E('#VALUE!');if(r>b[3]-b[1]+1||z>b[2]-b[0]+1)E('#REF!');return Y(b[0]+z-1,b[1]+r-1);},MT=(v,b,t)=>{if(v===null)E('#N/A');if(b[0]!==b[2]&&b[1]!==b[3])E('#N/A');const n=L(v,R(b[0],b[1],b[2],b[3]),Q(t??1));if(n===-1)E('#N/A');return n+1;},CC=(...a)=>{let s='';for(const x of a){if(Array.isArray(x))for(const[c,r]of x)s+=T(Y(c,r));else s+=T(x);}return s;},LR=(t,n,lf)=>{t=T(t);n=n===undefined?1:Math.trunc(N(n));if(n<0)E('#VALUE!');return lf?t.slice(0,n):t.slice(-n||t.length);},LN=t=>T(t).length,DT=(y,mo,d)=>{y=Q(y),mo=Q(mo),d=Q(d);if(y<1900||y>9999)E('#NUM!');const s=S(y,mo,d);if(s<61||s>2958465)E('#NUM!');return s;},YM=(s,i)=>{s=Math.floor(N(s));if(s<61||s>2958465)E('#NUM!');return G(s)[i];},YR=s=>YM(s,0),MO=s=>YM(s,1),DY=s=>YM(s,2),LF=(t,n)=>LR(t,n,true),RT=(t,n)=>LR(t,n,false),PR={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1};
function P(f){const T=(f.match(/\s+|"(?:[^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|\d+(?:\.\d+)?|<=|>=|<>|./g)||[]).filter(t=>!/^\s+$/.test(t));let p=0;
 const rc=t=>{const m=/^\$?([A-Za-z])\$?(\d+)$/.exec(t);return[O(m[1]),+m[2]];};
 const A=()=>{let t=T[p++];if(!t)return['N'];
  if(t=='('){const e=E(0);p++;return e;}
  if(t[0]=='"')return['s',t.slice(1,-1).replace(/""/g,'"')];
  if(/^\d/.test(t))return['n',+t];
  if(/^[A-Za-z$]/.test(t)){if(T[p]=='('){p++;const a=[];while(T[p]!==')'){a.push(E(0));if(T[p]==',')p++;}p++;return['f',t,a];}
   if(/^\$?[A-Za-z]\$?\d+$/.test(t)){const r=rc(t);if(T[p]==':'){p++;const u=rc(T[p++]);return['R',r[0],r[1],u[0],u[1]];}return['r',r[0],r[1]];}
   const u=t.toUpperCase();if(u=='TRUE')return['b',true];if(u=='FALSE')return['b',false];}
  return['N'];};
 const U=()=>{let t=T[p];if(t=='-'){p++;return['neg',U()];}if(t==='+'){p++;return U();}let x=A();while(T[p]=='%'){p++;x=['%',x];}return x;};
 const E=m=>{let l=U();for(;;){const o=T[p],q=PR[o];if(q==null||q<m)break;p++;l=[o,l,E(q+1)];}return l;};
 return E(0);}
const J=x=>{const t=x[0];
 if(t=='n'||t=='b')return''+x[1];
 if(t=='s')return JSON.stringify(x[1]);
 if(t=='r'){rs.push([x[1],x[2],x[1],x[2]]);return'Y('+x[1]+','+x[2]+')';}
 if(t=='R'){rs.push([x[1],x[2],x[3],x[4]]);return"E('#VALUE!')";}
 if(t=='N')return"E('#NAME?')";
 if(t=='f')return JC(x[1],x[2]);
 if(t=='neg')return'(-N('+J(x[1])+'))';
 if(t=='%')return'F2(N('+J(x[1])+')/100)';
 if(t=='&')return'(T('+J(x[1])+')+T('+J(x[2])+'))';
 if('+-*/'.includes(t))return"B2('"+t+"',"+J(x[1])+','+J(x[2])+')';
 if(t=='^')return'PW('+J(x[1])+','+J(x[2])+')';
 const op=t=='='?'===':t=='<>'?'!==':t;return'(C('+J(x[1])+','+J(x[2])+')'+op+'0)';},AR={SUM:[1,255],AVERAGE:[1,255],MIN:[1,255],MAX:[1,255],COUNT:[1,255],CONCAT:[1,255],IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]},FN={SUM:"AG('SUM',",AVERAGE:"AG('AVERAGE',",MIN:"AG('MIN',",MAX:"AG('MAX',",COUNT:"CT(",CONCAT:"CC(",VLOOKUP:"VL(",INDEX:"IX(",MATCH:"MT(",LEFT:"LF(",RIGHT:"RT(",LEN:"LN(",DATE:"DT(",YEAR:"YR(",MONTH:"MO(",DAY:"DY("},JC=(nm,a)=>{const f=nm.toUpperCase();
 const ra=x=>{if(x[0]=='r'){rs.push([x[1],x[2],x[1],x[2]]);return[x[1],x[2],x[1],x[2]];}if(x[0]=='R'){rs.push([x[1],x[2],x[3],x[4]]);return[Math.min(x[1],x[3]),Math.min(x[2],x[4]),Math.max(x[1],x[3]),Math.max(x[2],x[4])];}return null;};
 let bad1=false;
 const s=a.map((x,i)=>{
  if(['SUM','AVERAGE','MIN','MAX','COUNT','CONCAT'].includes(f)){const q=ra(x);if(q)return'R('+q.join(',')+')';}
  if((f=='VLOOKUP'||f=='MATCH')&&i==1||f=='INDEX'&&!i){const q=ra(x);if(q)return'['+q.join(',')+']';bad1=true;return J(x);}
  return J(x);});
 const ar=AR[f];
 if(ar&&(a.length<ar[0]||a.length>ar[1]))return'('+s.join(',')+",E('#VALUE!'))";
 if(bad1)return'('+s[0]+",E('#VALUE!'))";
 if(f=='IF')return'IF('+s[0]+','+s.slice(1).map(z=>'()=>'+z).join(',')+')';
 if(!FN[f])return"E('#NAME?')";
 return FN[f]+s.join(',')+')';},W=v=>X(v)?v.e:v===null?'0':typeof v=='number'?''+v:typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v),Z=()=>{
 for(let n=1;n<11;n++){const id='i'+('00'+n).slice(-3);
  c=new Map();m=new Map();
  for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;const i=ln.indexOf('\t');const rf=ln.slice(0,i),cn=ln.slice(i+1);
   const w=/^([A-Za-z]+)(\d+)$/.exec(rf),k=O(w[1])*1000+ +w[2];
   if(cn[0]==='='){rs=[];const js=J(P(cn.slice(1)));c.set(k,{js,rs,rf});}
   else if(cn[0]==="'")c.set(k,{v:cn.slice(1)});
   else if(cn==='TRUE'||cn==='FALSE')c.set(k,{v:cn==='TRUE'});
   else if(/^-?\d+(\.\d+)?$/.test(cn))c.set(k,{v:+cn});
   else c.set(k,{v:cn});}
  const s=new Set();
  for(const[k,cl]of c){if(cl.js===undefined)continue;const seen=new Set();const go=x=>{if(seen.has(x))return false;seen.add(x);const q=c.get(x);if(!q?.js)return false;for(const[a,b,d,f]of q.rs)for(const[qq,rr]of R(a,b,d,f)){const z=qq*1000+rr;if(z===k||go(z))return true;}return false;};if(go(k))s.add(k);}
  for(const k of s){const cl=c.get(k);cl.js=undefined;cl.v={e:'#CIRC!'};}
  let out='';
  for(const[k,cl]of c){if(!cl.rf)continue;let v;try{v=cl.js===undefined?cl.v:Y(Math.floor(k/1000),k%1000);}catch(e){v=e;}out+=cl.rf+'\t'+W(v)+'\n';}
  fs.mkdirSync(U+'/'+id,{recursive:true});fs.writeFileSync(U+'/'+id+'/values.txt',out);}};
Z();
