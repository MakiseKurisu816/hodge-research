// Exact Eisenstein inner products, certified finite-field indexing of root spans.
const add=([a,b],[c,d])=>[a+c,b+d],neg=([a,b])=>[-a,-b],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],bar=([a,b])=>[a-b,-b],norm=([a,b])=>a*a-a*b+b*b;
const w=[[1,0],[0,1],[-1,-1]],theta=[1,2],R=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=0;k<3;k++)R.push(Array.from({length:6},(_,l)=>l===i?theta:l===j?neg(mul(theta,w[k])):[0,0]));
for(let a=0;a<243;a++){let x=a,v=[0];for(let i=0;i<5;i++){v.push(x%3);x=Math.floor(x/3)}if(v.reduce((s,x)=>s+x,0)%3===0)R.push(v.map(i=>w[i]))}
const dot=(x,y)=>x.reduce((s,a,i)=>add(s,mul(bar(a),y[i])),[0,0]);
let pairs={};for(let i=0;i<R.length;i++){if(norm(dot(R[i],R[i]))!==36)throw Error("norm");for(let j=i+1;j<R.length;j++){let d=norm(dot(R[i],R[j]));pairs[d]=(pairs[d]||0)+1}}
const p=103,md=x=>(x%p+p)%p,inv=x=>{for(let y=1;y<p;y++)if(md(x*y)===1)return y;throw Error("inverse")},rv=R.map(r=>r.map(([a,b])=>md(a+46*b)));
function rr(A){let B=A.map(r=>r.slice()),piv=[],l=0;for(let j=0;j<6&&l<B.length;j++){let k=B.findIndex((r,i)=>i>=l&&r[j]);if(k<0)continue;[B[k],B[l]]=[B[l],B[k]];let b=inv(B[l][j]);B[l]=B[l].map(x=>md(x*b));for(let i=0;i<B.length;i++)if(i!==l){let v=B[i][j];B[i]=B[i].map((x,k)=>md(x-v*B[l][k]))}piv.push(j);l++}return [B,piv]}
function det(A){let d=[0,0];for(let j=0;j<3;j++)d=add(d,mul(mul(A[0][j],A[1][(j+1)%3]),A[2][(j+2)%3]));for(let j=0;j<3;j++)d=add(d,neg(mul(mul(A[0][j],A[1][(j+2)%3]),A[2][(j+1)%3])));if(d[1])throw Error("nonreal");return d[0]}
let seen=new Set(),table={};for(let j=1;j<R.length;j++)for(let k=j+1;k<R.length;k++){let indices=[0,j,k], [B,piv]=rr(indices.map(i=>rv[i]));if(piv.length!==3)continue;let key=B.flat().join(",");if(seen.has(key))continue;seen.add(key);let n=0;for(let r of rv){let a=r.slice();for(let i=0;i<3;i++){let d=a[piv[i]];a=a.map((x,k)=>md(x-d*B[i][k]))}if(a.every(x=>!x))n++}
let d=det(indices.map(i=>indices.map(j=>dot(R[i],R[j])))),q=n+":"+d;table[q]=(table[q]||0)+1}
console.log(R.length,pairs,seen.size,table);
if(R.length!==126||pairs[0]!==2835||pairs[9]!==5040||seen.size!==1810||table["3:216"]!==270||table["4:162"]!==960||table["6:108"]!==540||table["9:81"]!==40)throw Error("certificate");
// Exact calculation for an explicit nonsplit, balanced rank-eight branch tuple.
{const A=([a,b],[c,d])=>[a+c,b+d],N=([a,b])=>[-a,-b],T=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d],J=([a,b])=>[a-b,-b],Z=[0n,0n],ONE=[1n,0n],P=[1n,1n]; // P=ζ6=1+ω
let Rn=R.map(r=>r.map(x=>x.map(BigInt)));
const I6=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>i===j?ONE:Z));
const mm=(U,V)=>U.map(row=>V[0].map((_,j)=>row.reduce((s,x,k)=>A(s,T(x,V[k][j])),Z)));
const mat=i=>Rn[i].map((x,j)=>Rn[i].map((y,k)=>A(j===k?[3n,0n]:Z,N(T(x,J(y))))));
for(const word of [[15,27,36,0,1,45,108,61,112,37,70,25,76,39],[15,27,36,0,1,45,16,41]]){let g=I6;for(let i of word)g=mm(g,mat(i));const den=3n**BigInt(word.length),tr=[];
let G=I6;for(let k=0;k<=6;k++){if(k===6){for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(G[i][j][0]!== (i===j?den**6n:0n)||G[i][j][1]!==0n)throw Error("order");break}let t=G.reduce((s,r,i)=>A(s,r[i]),Z);if(t.some(x=>x%(den**BigInt(k))!==0n))throw Error("trace");tr.push(t.map(x=>x/(den**BigInt(k))));G=mm(G,g)}
let powers=[ONE];for(let k=1;k<6;k++)powers.push(T(powers[k-1],P));let eig=[];for(let j=0;j<6;j++){let x=tr.reduce((s,t,k)=>A(s,T(t,powers[(6-j*k%6)%6])),Z);if(x[1]||x[0]%6n!==0n)throw Error("eigen");eig.push(Number(x[0]/6n))}
let det=[1n,0n];for(let i=0;i<6;i++)for(let k=0;k<eig[i];k++)det=T(det,A(powers[i],[-1n,0n]));console.log(eig,det.map(String));if(eig.join(",")!=="0,1,2,1,0,2"||det[0]!==6n||det[1])throw Error("nonsplit tuple");
}
}
