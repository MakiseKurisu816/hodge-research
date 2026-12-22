// Stable hyperelliptic graph determinant for the mixed 0+1^3 Abel–Prym map.
const p=101,mod=(x,q=p)=>(x%q+q)%q;
const inv=x=>{let s=1;for(let k=p-2;k;k>>=1,x=mod(x*x))if(k&1)s=mod(s*x);return s};
const mul=(g,h)=>{let a=g%8,b=(g>>3)&1,c=g>>4,d=h%8,e=(h>>3)&1,f=h>>4;return mod(a+(b?3:1)*(c?-1:1)*d,8)+8*((b+e)%2)+16*((c+f)%2)};
const n=128,rows=[],s=[16,17,24,16];
function row(terms){let r=Array(n).fill(0);for(const [i,x] of terms)r[i]=mod(r[i]+x);rows.push(r)}
for(let g=0;g<32;g++){row(Array.from({length:4},(_,i)=>[4*g+i,1]));for(let i=0;i<4;i++){row([[4*g+i,1],[4*mul(g,s[i])+i,1]]);row([[4*mul(8,g)+i,1],[4*g+i,-1]]);row([[4*mul(4,g)+i,1],[4*g+i,1]])}}
function rr(A){let B=A.map(r=>r.slice()),piv=[],l=0;for(let j=0;j<B[0].length&&l<B.length;j++){let k=B.findIndex((r,i)=>i>=l&&r[j]);if(k<0)continue;[B[l],B[k]]=[B[k],B[l]];let v=inv(B[l][j]);B[l]=B[l].map(x=>mod(x*v));for(let i=0;i<B.length;i++)if(i!==l&&B[i][j]){let z=B[i][j];B[i]=B[i].map((x,k)=>mod(x-z*B[l][k]))}piv.push(j);l++}return {B,piv}}
const {B,piv}=rr(rows),free=Array.from({length:n},(_,i)=>i).filter(i=>!piv.includes(i));
const basis=free.map(c=>{let v=Array(n).fill(0);v[c]=1;piv.forEach((j,k)=>v[j]=mod(-B[k][c]));return v});
const pts=[],gg=[1,0,0,2],zz=[4,5,6,7],aa=[0,1,1,1];gg.forEach((g,i)=>{pts.push([g,zz[i]],[mul(aa[i]+16,g),zz[i]])});
const M=pts.map(([g,z])=>basis.map(v=>mod([0,1,2,3].reduce((t,i)=>t+v[4*g+i]*inv(z-i),0))));
function det(A){let B=A.map(r=>r.slice()),d=1;for(let j=0;j<B.length;j++){let k=B.findIndex((r,i)=>i>=j&&r[j]);if(k<0)return 0;if(k!==j){[B[j],B[k]]=[B[k],B[j]];d=mod(-d)}d=mod(d*B[j][j]);let v=inv(B[j][j]);for(let i=j+1;i<B.length;i++){let t=mod(B[i][j]*v);for(let l=j+1;l<B.length;l++)B[i][l]=mod(B[i][l]-t*B[j][l])}}return d}
console.log(JSON.stringify({rank:piv.length,free,M,det:det(M)}));if(piv.length!==120||det(M)!==95)throw Error("certificate");
