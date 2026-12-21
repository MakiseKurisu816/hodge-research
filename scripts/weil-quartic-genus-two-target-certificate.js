// Run: node scripts/weil-quartic-genus-two-target-certificate.js
const mod=(x,n)=>((x%n)+n)%n;
const phi=[1,-1,0,1,-1,0,1,0,-1,1,0,-1,1];
function reduce(v){let a=v.slice();for(let i=a.length-1;i>=12;i--){let k=a[i];for(let j=0;j<=12;j++)a[i-12+j]-=k*phi[j];}return Array.from({length:12},(_,i)=>a[i]??0);}
function times(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return reduce(c);}
let logs=new Map(),u=1;for(let i=0;i<42;i++){logs.set(u,i);u=u*3%43;}
if(logs.size!==42)throw Error("3 is not primitive");
let checked=[];
for(let j=1;j<21;j++)if(j%7){
 let a=Array(21).fill(0),theta=Array(21).fill(0);
 for(let z=2;z<43;z++)a[j*logs.get(mod(6*z*(1-z)**4,43))%21]--;
 theta[0]=1;for(let r of [3,6,12])theta[j*r%21]++;
 let rhs=theta.map(v=>v*(j%3?24:-24));rhs[0]+=j%3?17:41;
 if(JSON.stringify(times(reduce(a),reduce(a)))!==JSON.stringify(reduce(rhs)))throw Error("character "+j);
 checked.push(j);
}
const mul=(a,b)=>[0,1,2,3].map(k=>mod(a[2*(k>>1)]*b[k%2]+a[2*(k>>1)+1]*b[(k%2)+2],3));
const theta=[0,1,1,1],key=a=>a.join("");
const all=[];
for(let i=0;i<81;i++){
 let a=[0,1,2,3].map(k=>Math.floor(i/3**k)%3);
 if(mod(a[0]*a[3]-a[1]*a[2],3)===2)all.push(a);
}
const good=all.filter(a=>key(mul(a,theta))!==key(mul(theta,a)));
const unseen=new Set(good.map(key)),orbits=[];
for(let a of good){
 if(!unseen.has(key(a)))continue;
 let inv=[-a[3],a[1],a[2],-a[0]].map(x=>mod(x,3));
 let orbit=new Set([a,a.map(x=>mod(-x,3)),inv,inv.map(x=>mod(-x,3))].map(key));
 orbits.push([...orbit].sort());for(let k of orbit)unseen.delete(k);
}
if(checked.length!==18||all.length!==24||good.length!==20||orbits.length!==8)throw Error("unexpected census");
console.log({checked,antiSymplectic:all.length,saturatingNonproduct:good.length,orbits});
