// Exact modular Lie algebra certificate for two folded Prym families.
function solve(m,u,p,z,maxSteps=1000,variant=0) {
 const mod=x=>((x%p)+p)%p, mp=x=>((x%m)+m)%m, d=(m===7?3:m===8?2:4),n=(m===8&&variant?10:m===7||m===8?7:6),h=8;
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
 const up=[1];for(let j=1;j<d;j++)up.push(mp(up[j-1]*u));
 const gm=(x,y)=>[mp(x[0]+up[x[1]]*y[0]),(x[1]+y[1])%d];
 const gv=x=>{let k=(d-x[1])%d;return [mp(-up[k]*x[0]),k]};
 const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
 const rep=x=>mat(d,d,(i,j)=>i===(j-x[1]+d)%d?pow(z,mp(x[0]*up[i])):0);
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
 let r=[0,1],s=[1,1],t=[0,2],B=basis(m===8&&variant===2?[[1,0],[7,0],r,r,r,r,r,r,r,r]:m===8&&variant===1?[r,r,r,r,r,r,r,r,s,gv(s)]:m===8?[r,r,[1,0],[7,0],[2,0],[2,0],[4,0]]:m===7?[r,s,gv(s),gv(r),r,r,r]:[r,s,gv(s),gv(r),t,gv(t)]),P=I(h),Pinv=I(h),lie=[],piv=[],report=[];
 function addLie(A){let v=A.flat();for(let i=0;i<piv.length;i++){const k=piv[i],x=v[k];if(x!==0)v=v.map((y,j)=>mod(y-x*lie[i][j]));}const k=v.findIndex(x=>x!==0);if(k<0)return false;let a=inv(v[k]);v=v.map(x=>mod(x*a));piv.push(k);lie.push(v);return true;}
 function closure(A){const before=lie.length;if(!addLie(A))return false;for(let j=before;j<lie.length;j++){let X=mat(h,h,(a,b)=>lie[j][a*h+b]);for(let i=0;i<j;i++){let Y=mat(h,h,(a,b)=>lie[i][a*h+b]);addLie(add(mm(X,Y),mm(Y,X),-1));}if(lie.length>=h*h-1)break;}return true;}
 function collision(B,i){let a=transition(B,i,1),b=transition(a.C,i,1);if(b.C.tuple.some((x,j)=>!eq(x,B.tuple[j])))throw Error('not pure');let N=add(mm(b.T,a.T),I(h),-1);if(mm(N,N).some(r=>r.some(x=>x!==0)))throw Error('N²');return N;}
 let seed=123456789,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
 for(let k=0;k<maxSteps;k++){
   for(let i=0;i<n-1;i++)if(eq(gm(B.tuple[i],B.tuple[i+1]),[0,0])){
      let N=mm(mm(Pinv,collision(B,i)),P);if(closure(N))report.push([k,i,lie.length]);if(lie.length>=63)return {rank:lie.length,steps:k,report};
   }
   let i=(m===8?(rand()>>>8):rand())%(n-1),dir=(rand()>>>12)&1?1:-1,step=transition(B,i,dir);P=mm(step.T,P);Pinv=mm(Pinv,mi(step.T));B=step.C;
 }
 return {rank:lie.length,steps:maxSteps,report};
}
for (const args of [[15,2,31,9],[20,3,41,2],[7,2,29,16],[8,3,17,2],[8,3,17,2,1000,1],[8,3,17,2,1000,2]]) {const r=solve(...args);console.log(JSON.stringify(r));if(r.rank!==63)throw Error("Lie algebra rank");}
