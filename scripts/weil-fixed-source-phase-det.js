const perms=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]];
const O=perms.flatMap(p=>Array.from({length:8},(_,m)=>p.map((x,i)=>((m>>i)&1)?-x:x)));
const mod=x=>((x%43)+43)%43;
const pow=(a,n)=>Array.from({length:n}).reduce(v=>mod(v*a),1);
const M=O.map(k=>O.map(j=>pow(4,((k.reduce((s,x,i)=>s+x*j[i],0)%7)+7)%7)));
let det=1;
for(let k=0;k<48;k++){
  let r=M.findIndex((row,i)=>i>=k&&row[k]); if(r<0)throw Error("singular");
  if(r!==k){[M[r],M[k]]=[M[k],M[r]];det=mod(-det);}
  let v=M[k][k]; det=mod(det*v); const q=pow(v,41);
  for(let i=k+1;i<48;i++){
    const c=mod(M[i][k]*q);
    for(let j=k;j<48;j++)M[i][j]=mod(M[i][j]-c*M[k][j]);
  }
}
if(det!==6)throw Error("unexpected determinant");
console.log(det);
