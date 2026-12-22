// Independent G34 stable differential period rank certificate, finite field F103.
const assert=require('node:assert/strict');
const p=103,mod=x=>(x%p+p)%p,inv=a=>{for(let t=1;t<p;t++)if(mod(a*t)===1)return t;throw Error("division by zero")},w=46,wb=56;
assert.equal(mod(w*w+w+1),0); assert.equal(mod(w*w),wb);
const root=(i,j,v=1)=>Array.from({length:6},(_,k)=>k===i-1?1:k===j-1?mod(-v):0);
const rr=w=>[root(2,3),root(3,4),root(4,5),root(1,2),root(1,2,w),[1,1,1,1,1,1],[1,w,1,w,w,1],root(3,6,w),[1,mod(w*w),1,w,mod(w*w),w],[1,1,mod(w*w),w,w,mod(w*w)]];
const R=rr(w),S=rr(wb);
function kernel(roots){
 let a=Array.from({length:6},(_,i)=>roots.map(r=>r[i])),piv=[],i=0;
 for(let j=0;j<10;j++){let k=a.findIndex((r,k)=>k>=i&&r[j]!==0);if(k<0)continue;[a[k],a[i]]=[a[i],a[k]];let q=inv(a[i][j]);a[i]=a[i].map(x=>mod(x*q));for(let t=0;t<6;t++)if(t!==i){let c=a[t][j];a[t]=a[t].map((x,k)=>mod(x-c*a[i][k]));}piv.push(j);if(++i===6)break;}
 assert.deepEqual(piv,[0,1,2,3,4,5]);
 return Array.from({length:10},(_,j)=>j).filter(j=>!piv.includes(j)).map(j=>Array.from({length:10},(_,k)=>k===j?1:piv.includes(k)?mod(-a[piv.indexOf(k)][j]):0));
}
const A=kernel(R),B=kernel(S);
for(const [roots,basis] of [[R,A],[S,B]])for(const z of basis)for(let i=0;i<6;i++)assert.equal(mod(roots.reduce((s,r,k)=>s+r[i]*z[k],0)),0);
const mat=Array.from({length:16},(_,i)=>{
 let t=i+11;const ev=(roots,z)=>Array.from({length:6},(_,j)=>mod(roots.reduce((s,r,k)=>s+r[j]*z[k]*inv(t-k-1),0)));
 return A.flatMap(z=>B.map(h=>{const u=ev(R,z),v=ev(S,h);return mod(u.reduce((s,x,j)=>s+x*v[j],0))}));
});
assert.deepEqual(mat[0],[66,99,91,27,16,44,4,16,10,57,77,69,64,77,20,69]);
assert.deepEqual(mat[15],[26,61,100,44,6,28,66,81,98,84,22,95,38,16,83,100]);
let det=1,n=mat.length,C=mat.map(r=>r.slice());
for(let i=0;i<n;i++){let k=C.findIndex((r,k)=>k>=i&&r[i]);assert.ok(k>=0);if(k!==i){[C[k],C[i]]=[C[i],C[k]];det=mod(-det)}let q=C[i][i];det=mod(det*q);for(let j=i+1;j<n;j++){let z=mod(C[j][i]*inv(q));for(let k=i;k<n;k++)C[j][k]=mod(C[j][k]-z*C[i][k]);}}
assert.equal(det,91);console.log('G34 stable multiplication rank 16, determinant mod 103 =',det);
