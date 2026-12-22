const p=101,mod=x=>(x%p+p)%p;
const inv=x=>{for(let y=1;y<p;y++)if(mod(x*y)===1)return y;throw Error("zero inverse")};
const I=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const transpose=A=>A[0].map((_,j)=>A.map(row=>row[j]));
const mul=(A,B)=>A.map(row=>transpose(B).map(col=>mod(row.reduce((s,x,i)=>s+x*col[i],0))));
function rref(A,limit=A[0].length){let B=A.map(r=>r.map(mod)), piv=[],row=0,det=1;for(let j=0;j<limit&&row<B.length;j++){let k=B.findIndex((r,i)=>i>=row&&r[j]);if(k<0)continue;if(k!==row){[B[k],B[row]]=[B[row],B[k]];det=mod(-det)}let a=B[row][j];det=mod(det*a);B[row]=B[row].map(x=>mod(x*inv(a)));for(let i=0;i<B.length;i++)if(i!==row){let b=B[i][j];B[i]=B[i].map((x,l)=>mod(x-b*B[row][l]))}piv.push(j);row++}return {B,piv,det}}
function kernel(A){let {B,piv}=rref(A),n=A[0].length;return Array.from({length:n},(_,i)=>i).filter(i=>!piv.includes(i)).map(j=>Array.from({length:n},(_,i)=>i===j?1:piv.includes(i)?mod(-B[piv.indexOf(i)][j]):0))}
const C=I(8).map(r=>r.map(x=>2*x));for(const [i,j] of [[1,3],[2,4],[3,4],[4,5],[5,6],[6,7],[7,8]])C[i-1][j-1]=C[j-1][i-1]=-1;
const H=rref(C.map((row,i)=>row.concat(I(8)[i])),8).B.map(r=>r.slice(8));
const B=[[2,3,4,6,5,3,2,1],[-1,-1,-2,-2,-1,-1,0,0],[-1,-1,-2,-3,-3,-2,-1,0],[0,0,0,0,0,0,-1,-1],[0,0,1,1,1,1,1,1],[1,1,1,1,1,1,1,0],[-1,-2,-2,-3,-3,-3,-2,-1],[1,2,2,4,3,3,2,1]];
if(JSON.stringify(mul(B,B))!==JSON.stringify(I(8).map(r=>r.map(x=>mod(-x)))))throw Error("B²");
if(JSON.stringify(mul(mul(B,C),transpose(B)))!==JSON.stringify(C.map(r=>r.map(mod))))throw Error("B C B^t");
const roots=transpose(C);roots[3]=roots[3].map((x,i)=>x+roots[2][i]);
const data=i=>{const eig=kernel(B.map((row,j)=>row.map((x,k)=>mod(i*x+(j===k?1:0)))));if(eig.length!==4)throw Error("eigenspace");let P=roots.concat(eig);return {P,K:kernel(transpose(P))}};
const d1=data(10),d2=data(-10);
function evalv({P,K},t){return K.map(z=>Array.from({length:8},(_,j)=>mod(P.reduce((s,v,k)=>s+z[k]*v[j]*inv(t-(k<8?k+1:9)),0))))}
let rows=[];for(let t=30;t<=44;t++){const A=evalv(d1,t),B=evalv(d2,t);rows.push(mul(mul(A,H),transpose(B)).flat())}
const cols=[...Array.from({length:14},(_,i)=>i),15],r=rref(rows.map(row=>cols.map(i=>row[i])));
const conormal=kernel(rows)[0]; const c=rref(Array.from({length:4},(_,i)=>conormal.slice(4*i,4*i+4))); console.log(conormal,c.det,c.piv.length); if(c.det!==59||c.piv.length!==4)throw Error("conormal"); console.log(rows[0],rows[14],r.det,r.piv.length);
if(r.det!==87||r.piv.length!==15)throw Error("rank certificate mismatch");
