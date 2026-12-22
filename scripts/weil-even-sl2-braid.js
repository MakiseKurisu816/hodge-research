// Exact modular Lie algebra certificate for two folded Prym families.
function solve(m,H,p,z,h,maxSteps=1000,variant=0) { 
 const mod=x=>((x%p)+p)%p, mp=x=>((x%m)+m)%m, d=H.length+1,n=4;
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
 const gm=mm,gv=mi,eq=(A,B)=>A.every((r,i)=>r.every((v,j)=>v===B[i][j])),rep=x=>x;
 const T=mat(d,d,(i,j)=>i===j?(i===d-1?1:pow(z,H[i])):0),eta=mod(1+2*H.reduce((s,a)=>s+pow(z,a),0));
 let S=mat(d,d,(i,j)=>inv(eta)*(i===d-1?(j===d-1?1:2):j===d-1?1:H.filter(y=>mp(H[i]*y*y)===H[j]).reduce((s,y)=>s+pow(z,mp(2*H[i]*y))+pow(z,mp(-2*H[i]*y)),0)));
 const neg=A=>mat(A.length,A[0].length,(i,j)=>-A[i][j]);
 if(!eq(mm(S,S),neg(I(d))))throw Error('S²');let ST=mm(S,T);if(!eq(mm(mm(ST,ST),ST),neg(I(d))))S=neg(S);ST=mm(S,T);if(!eq(mm(mm(ST,ST),ST),neg(I(d))))throw Error('ST³');
 const words=m===19?['0101','1010','00010000100','00100001000101']:variant===0?['0101','1011','00000001000','01001001000001']:['0101','1010','00010010111','0001001000111'];
 const tuple0=words.map(w=>Array.from(w).reduce((a,c)=>mm(a,c==='0'?T:S),I(d)));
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
   let a=B.tuple[i],b=B.tuple[i+1],g=dir>0?gm(gm(a,b),gv(a)):b,j=dir>0?a:gm(gm(gv(b),a),b),tuple=B.tuple.map(x=>x.map(r=>r.slice()));tuple[i]=g;tuple[i+1]=j;
   let C=basis(tuple),Z=B.S.map(r=>r.slice()),zi=Z.slice(i*d,(i+1)*d),zj=Z.slice((i+1)*d,(i+2)*d),zi1,zj1;
   if(dir>0){zi1=add(mm(add(I(d),C.M[i],-1),zi),mm(B.M[i],zj));zj1=zi}
   else {zi1=zj;zj1=mm(rep(gv(b)),add(zi,mm(add(B.M[i],I(d),-1),zj)))}
   for(let k=0;k<d;k++){Z[i*d+k]=zi1[k];Z[(i+1)*d+k]=zj1[k]}
   let T=mm(C.coords,C.rows.map(i=>Z[i]));return {C,T};
 }
 let B=basis(tuple0),P=I(h),Pinv=I(h),lie=[],piv=[],report=[];
 function addLie(A){let v=A.flat();for(let i=0;i<piv.length;i++){const k=piv[i],x=v[k];if(x!==0)v=v.map((y,j)=>mod(y-x*lie[i][j]));}const k=v.findIndex(x=>x!==0);if(k<0)return false;let a=inv(v[k]);v=v.map(x=>mod(x*a));piv.push(k);lie.push(v);return true;}
 function closure(A){const before=lie.length;if(!addLie(A))return false;for(let j=before;j<lie.length;j++){let X=mat(h,h,(a,b)=>lie[j][a*h+b]);for(let i=0;i<j;i++){let Y=mat(h,h,(a,b)=>lie[i][a*h+b]);addLie(add(mm(X,Y),mm(Y,X),-1));}if(lie.length>=h*h-1)break;}return true;}
 function collision(B,i){let prod=mm(B.tuple[i],B.tuple[i+1]);if(rr(add(prod,I(d),-1)).rank===d)return null;let ord=1,P=prod;while(!eq(P,I(d))){P=mm(P,prod);if(++ord>4*m)throw Error('order');}let A=I(h),C=B;for(let j=0;j<2*ord;j++){let x=transition(C,i,1);A=mm(x.T,A);C=x.C;}if(C.tuple.some((x,j)=>!eq(x,B.tuple[j])))throw Error('not pure');let N=add(A,I(h),-1);if(mm(N,N).some(r=>r.some(x=>x!==0)))throw Error('N²');return {N,ord};}
 let seed=123456789,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
 for(let k=0;k<maxSteps;k++){
   for(let i=0;i<n-1;i++){let c=collision(B,i);if(!c)continue;
      let N=mm(mm(Pinv,c.N),P);if(closure(N))report.push([k,i,c.ord,rr(c.N).rank,lie.length]);if(lie.length>=h*h-1)return {rank:lie.length,steps:k,report};
   }
   let i=(rand()>>>8)%(n-1),dir=(rand()>>>12)&1?1:-1,step=transition(B,i,dir);P=mm(step.T,P);Pinv=mm(Pinv,mi(step.T));B=step.C;
 }
 return {rank:lie.length,steps:maxSteps,report};
}
for(let [p,z] of [[23,2],[67,9]])for(let [h,v] of [[6,0],[8,1]]){let r=solve(11,[1,3,4,5,9],p,z,h,1000,v);console.log(11,p,h,JSON.stringify(r));if(r.rank!==h*h-1)throw Error('rank');}
for(let [p,z] of [[191,5],[229,16]]){let r=solve(19,[1,4,5,6,7,9,11,16,17],p,z,8,1000);console.log(19,p,JSON.stringify(r));if(r.rank!==63)throw Error('rank');}
