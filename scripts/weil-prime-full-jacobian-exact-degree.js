// Exact reduced degree for the full prime square-multiple determinant construction.
'use strict';
function conv(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function add(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n))}
function counts(p){let a=[1n],b=[1n];for(let j=0;j<p-2;j++){[a,b]=[add(conv(a,[1n,1n]),conv(b,[0n,1n])),add(a,conv(b,[1n,1n]))]}return add(a,b)}
function fac(x){let y=1n;for(let i=2n;i<=x;i++)y*=i;return y}
function fall(x,r){let y=1n;for(let i=0;i<r;i++)y*=x-BigInt(i);return y}
function deg(p,k,b){const C=counts(p);let P=Array(p).fill(0n),m=BigInt(p*k),G=BigInt(p*(p-1)*k/2);for(let j=0;j<C.length;j++)P[p-1-j]=C[j]*(m*b)**BigInt(j);let Q=[1n];for(let i=0;i<k;i++)Q=conv(Q,P);const c=BigInt((p-1)*k);return 3n**c*fac(c)*BigInt(p)**BigInt(k*(p-2))*Q.reduce((s,x,r)=>s+x*fall(G,r),0n)}
const tests=[[5,1,2n,104878800000n],[5,1,10n,2920179600000n],[5,2,2n,179298343932321600000000000n],[5,2,10n,143980882072627924800000000000n]];
for(const [p,k,b,expected] of tests){const actual=deg(p,k,b);if(actual!==expected)throw Error('Unexpected degree');console.log({p,k,b:String(b),degree:String(actual),counts:counts(p).map(String)})}
