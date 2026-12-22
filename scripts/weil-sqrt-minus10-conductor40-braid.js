// Exact modular Lie algebra certificate for two folded Prym families.
function solve(m,H,p,z,tuple0,maxSteps=1000,h=8,intervals=null) {
 const mod=x=>((x%p)+p)%p, mp=x=>((x%m)+m)%m, d=H.length,n=tuple0.length;
 const pow=(a,b)=>{let x=1; for(let k=b;k>0;k>>=1,a=mod(a*a))if(k&1)x=mod(x*a);return x};
 if(pow(z,m)!==1||[...Array(m-1)].some((_,i)=>pow(z,i+1)===1))throw Error('nonprimitive');
 const inv=a=>pow(mod(a),p-2);
 const mat=(r,c,f=()=>0)=>Array.from({length:r},(_,i)=>Array.from({length:c},(_,j)=>mod(f(i,j))));
 const I=r=>mat(r,r,(i,j)=>+(i===j));
 const tr=A=>mat(A[0].length,A.length,(i,j)=>A[j][i]);
 const mm=(A,B)=>mat(A.length,B[0].length,(i,j)=>A[i].reduce((s,x,k)=>mod(s+x*B[k][j]),0));
 const add=(A,B,sgn=1)=>mat(A.length,A[0].length,(i,j)=>A[i][j]+sgn*B[i][j]);
 const mcol=(A,j)=>A.map(row=>[row[j]]);
 const cols=(arr)=>arr[0].map((_,i)=>arr.flatMap(A=>A[i]));
 function rr(M) {let A=M.map(r=>r.slice()),rank=0,piv=[];for(let c=0;c<A[0].length&&rank<A.length;c++){let k=A.findIndex((r,j)=>j>=rank&&r[c]!==0);if(k<0)continue;[A[k],A[rank]]=[A[rank],A[k]];const a=inv(A[rank][c]);A[rank]=A[rank].map(x=>mod(x*a));for(let j=0;j<A.length;j++)if(j!==rank&&A[j][c]!==0){const x=A[j][c];A[j]=A[j].map((y,i)=>mod(y-x*A[rank][i]));}piv.push(c);rank++;}return {A,rank,piv};}
 const ker=M=>{let {A,piv}=rr(M),free=Array.from({length:M[0].length},(_,i)=>i).filter(i=>!piv.includes(i));return mat(M[0].length,free.length,(i,j)=>i===free[j]?1:piv.includes(i)?-A[piv.indexOf(i)][free[j]]:0)};
 function mi(M){let n=M.length,{A,piv}=rr(cols([M,I(n)]));if(piv.slice(0,n).some((x,i)=>x!==i)||piv.length!==n)throw Error('sing inverse');return A.map(r=>r.slice(n));}
 const gm=(x,y)=>[mp(x[0]+x[1]*y[0]),mp(x[1]*y[1])];
 const gv=x=>{let k=H.find(t=>mp(t*x[1])===1);return [mp(-k*x[0]),k]};
 const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
 const rep=x=>mat(d,d,(i,j)=>H[j]===mp(H[i]*x[1])?pow(z,mp(x[0]*H[i])):0);
 function basis(tuple){
   const M=tuple.map(rep);let R=M.map(B=>{const C=add(I(d),B,-1),J=rr(C).piv;return J.length?cols(J.map(j=>mcol(C,j))):null});let blocks=R.map(A=>A[0].length),offs=[0];for(let x of blocks)offs.push(offs.at(-1)+x);
   let C=mat(n*d,offs.at(-1),(i,j)=>{let b=Math.floor(i/d);return j>=offs[b]&&j<offs[b+1]?R[b][i%d][j-offs[b]]:0});
   let L=mat(d,n*d),Q=I(d);for(let b=0;b<n;b++){for(let i=0;i<d;i++)for(let j=0;j<d;j++)L[i][b*d+j]=Q[i][j];Q=mm(Q,M[b]);}
   if(Q.some((r,i)=>r.some((x,j)=>x!==(+(i===j)))))throw Error('prod');
   let K=mm(C,ker(mm(L,C)));let cob=M.flatMap(B=>add(I(d),B,-1));let ext=cols([cob,K]),J=rr(ext).piv; if(J.length!==h+d||J.slice(0,d).some((j,i)=>j!==i))throw Error('dim '+J.length);
   let F=cols(J.map(j=>mcol(ext,j))),S=F.map(r=>r.slice(d));let rows=rr(tr(F)).piv,invF=mi(rows.map(i=>F[i]));
   return {tuple,M,S,rows,coords:invF.slice(d)};
 }
 function transition(B,i,dir=1) {
   let a=B.tuple[i],b=B.tuple[i+1],g=dir>0?gm(gm(a,b),gv(a)):b,j=dir>0?a:gm(gm(gv(b),a),b),tuple=B.tuple.map(x=>x.slice());tuple[i]=g;tuple[i+1]=j;
   let C=basis(tuple),Z=B.S.map(r=>r.slice()),zi=Z.slice(i*d,(i+1)*d),zj=Z.slice((i+1)*d,(i+2)*d),zi1,zj1;
   if(dir>0){zi1=add(mm(add(I(d),C.M[i],-1),zi),mm(B.M[i],zj));zj1=zi}
   else {zi1=zj;zj1=mm(rep(gv(b)),add(zi,mm(add(B.M[i],I(d),-1),zj)))}
   for(let k=0;k<d;k++){Z[i*d+k]=zi1[k];Z[(i+1)*d+k]=zj1[k]}
   let T=mm(C.coords,C.rows.map(i=>Z[i]));return {C,T};
 }
 let B=basis(tuple0),P=I(h),Pinv=I(h),lie=[],piv=[],report=[];
 function addLie(A){let v=A.flat();for(let i=0;i<piv.length;i++){const k=piv[i],x=v[k];if(x!==0)v=v.map((y,j)=>mod(y-x*lie[i][j]));}const k=v.findIndex(x=>x!==0);if(k<0)return false;let a=inv(v[k]);v=v.map(x=>mod(x*a));piv.push(k);lie.push(v);return true;}
 function closure(A){const before=lie.length;if(!addLie(A))return false;for(let j=before;j<lie.length;j++){let X=mat(h,h,(a,b)=>lie[j][a*h+b]);for(let i=0;i<j;i++){let Y=mat(h,h,(a,b)=>lie[i][a*h+b]);addLie(add(mm(X,Y),mm(Y,X),-1));}if(lie.length>=h*h-1)break;}return true;}
 function node(B,l,r){let P=I(d),u=mat(d,h);for(let j=l;j<=r;j++){u=add(u,mm(P,B.S.slice(j*d,(j+1)*d)));P=mm(P,B.M[j]);}let Pow=I(d),sum=I(d),e=1;
while(true){Pow=mm(Pow,P);if(Pow.every((row,i)=>row.every((v,j)=>v===+(i===j))))break;sum=add(sum,Pow);if(++e>4*m)throw Error('node order');}
let w=mm(sum,u),Z=mat(n*d,h);for(let i=l;i<=r;i++){let X=mm(add(I(d),B.M[i],-1),w);for(let j=0;j<d;j++)Z[i*d+j]=X[j];}
let N=mm(B.coords,B.rows.map(i=>Z[i]));if(mm(N,N).some(r=>r.some(x=>x!==0)))throw Error('node square');return N;}
 if(intervals)return intervals.map(([l,r])=>node(B,l,r).flat());
 let seed=123456789,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
 for(let k=0;k<maxSteps;k++){
   for(let i=0;i<n-1;i++)for(let j=i+1;j<n;j++)if(j-i+1<n-1){let N=mm(mm(Pinv,node(B,i,j)),P);if(closure(N))report.push([k,i,j,lie.length]);if(lie.length>=h*h-1)return {rank:lie.length,steps:k,report};}
   let i=(rand()>>>8)%(n-1),dir=(rand()>>>12)&1?1:-1,step=transition(B,i,dir);P=mm(step.T,P);Pinv=mm(Pinv,mi(step.T));B=step.C;
 }
 return {rank:lie.length,steps:maxSteps,report};
}
const HH=[1,7,9,11,13,19,23,37];const seeds=[[8,[[1,9],[9,7],[26,13],[0,19]]],[10,[[0,23],[27,23],[20,37],[3,37]]],[12,[[8,19],[3,7],[28,19],[7,9],[14,7]]],[14,[[0,11],[4,13],[36,37],[35,37],[9,23]]],[16,[[30,11],[24,9],[14,13],[24,9],[29,23],[5,9]]]];
for(let [h,t] of seeds){let r=solve(40,HH,41,6,t,1000,h);console.log(h,JSON.stringify(r));if(r.rank!==h*h-1)throw Error('rank')}
for(let [h,t,J,cols] of [[10,[[3,37],[0,23],[20,37],[31,23]],[[1,2]],[0]],[12,[[8,19],[10,7],[20,19],[17,7],[7,9]],[[1,2],[0,2]],[0,9]],[14,[[24,37],[15,23],[25,37],[10,11],[28,13]],[[1,2],[0,2]],[0,11]],[16,seeds[4][1],[[1,2],[0,2],[3,4]],[0,8,102]]])console.log('period',h,JSON.stringify(solve(40,HH,41,6,t,1000,h,J).map(row=>cols.map(c=>row[c]))));
