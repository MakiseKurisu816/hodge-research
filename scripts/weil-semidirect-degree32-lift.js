// Integral graph/meridian calculation for the cyclic Prym lift lattice.
const I=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));
const T=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const MM=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0n)));
const sub=(A,B)=>A.map((r,i)=>r.map((x,j)=>x-B[i][j]));
const zeros=(r,c)=>Array.from({length:r},()=>Array(c).fill(0n));
const mul=(g,h)=>((g%8+(g>=8?3:1)*(h%8))%8)+8*((Math.floor(g/8)+Math.floor(h/8))%2);
function graph(H){const cos=g=>Math.min(...H.map(h=>mul(h,g))),reps=[...new Set(Array.from({length:16},(_,g)=>cos(g)))],idx=g=>reps.indexOf(cos(g)),n=reps.length,edges=[];
 for(let v=0;v<n;v++)for(let i=0;i<3;i++)edges.push([v,idx(mul(reps[v],[1,8,0][i])),i]);
 let path=Array(n).fill(null),tree=new Set();path[0]=Array(3*n).fill(0n);
 for(let k=0;k<n;k++)for(let j=0;j<edges.length;j++){const [u,v]=edges[j];if(path[u]!==null&&path[v]===null){path[v]=path[u].slice();path[v][j]++;tree.add(j)}else if(path[v]!==null&&path[u]===null){path[u]=path[v].slice();path[u][j]--;tree.add(j)}}
 if(path.some(x=>x===null))throw Error("disconnected");
 let free=edges.map((_,i)=>i).filter(i=>!tree.has(i));let C=free.map(e=>{let [u,v]=edges[e],x=path[u].map((z,i)=>z-path[v][i]);x[e]++;return x});
 return {reps,idx,n,edges,free,C};
}
function push(A,B,left=0){let em=A.edges.map(([u,v,i])=>3*B.idx(mul(left,A.reps[u]))+i);
 let H=B.free.map(e=>A.C.map(c=>c.reduce((s,x,j)=>s+(em[j]===e?x:0n),0n)));
 let K=B.C.map(c=>A.free.map(j=>c[em[j]]));return [H,K];
}
function diag(A){let a=A.map(r=>r.slice()),m=a.length,n=a[0].length,U=I(m),Ui=I(m),V=I(n),k=0;
 function sr(i,j){[a[i],a[j]]=[a[j],a[i]];[U[i],U[j]]=[U[j],U[i]];for(let r of Ui)[r[i],r[j]]=[r[j],r[i]]}
 function sc(i,j){for(let r of a)[r[i],r[j]]=[r[j],r[i]];for(let r of V)[r[i],r[j]]=[r[j],r[i]]}
 function ar(i,j,q){for(let c=0;c<n;c++)a[i][c]+=q*a[j][c];for(let c=0;c<m;c++)U[i][c]+=q*U[j][c];for(let r of Ui)r[j]-=q*r[i]}
 function ac(i,j,q){for(let r of a)r[i]+=q*r[j];for(let r of V)r[i]+=q*r[j]}
 while(k<Math.min(m,n)){let pos=null;for(let i=k;i<m&&!pos;i++)for(let j=k;j<n&&!pos;j++)if(a[i][j])pos=[i,j];if(!pos)break;sr(k,pos[0]);sc(k,pos[1]);
  while(true){let changed=false;for(let i=k+1;i<m;i++)if(a[i][k]){ar(i,k,-a[i][k]/a[k][k]);if(a[i][k])sr(i,k);changed=true;break}if(changed)continue;for(let j=k+1;j<n;j++)if(a[k][j]){ac(j,k,-a[k][j]/a[k][k]);if(a[k][j])sc(j,k);changed=true;break}if(!changed)break}
  if(a[k][k]<0n){for(let j=0;j<n;j++)a[k][j]*=-1n;for(let j=0;j<m;j++)U[k][j]*=-1n;for(let r of Ui)r[k]*=-1n}k++;
 }
 if(JSON.stringify(MM(MM(U,A),V),(_,x)=>typeof x==="bigint"?String(x):x)!==JSON.stringify(a,(_,x)=>typeof x==="bigint"?String(x):x))throw Error("diagonal verification");
 if(MM(U,Ui).some((r,i)=>r.some((x,j)=>x!==BigInt(i===j))))throw Error("inverse verification");
 return {a,U,Ui,V,k,p:Array.from({length:k},(_,i)=>a[i][i])}
}
const X=graph([0]),Y=graph([0,1,2,3,4,5,6,7]),D=graph([0,8]),E=graph([0,8,4,12]);
const Q=push(X,D),Pi=push(X,Y),iota=push(D,D,4);
const tostring=x=>JSON.parse(JSON.stringify(x,(_,a)=>typeof a==="bigint"?String(a):a));
const result=[],LB=[];
for(let j=0;j<2;j++){let A=sub(I(D.free.length),iota[j]),F=MM(A,Q[j]),ad=diag(A),fd=diag(F),pd=diag(Pi[j]),stack=diag([...F,...Pi[j]]);
 if(ad.k!==8||ad.p.some(x=>x!==1n))throw Error("anti lattice");
 let AK=ad.Ui.map(r=>r.slice(0,8)),K=pd.V.map(r=>r.slice(pd.k)),lc=MM(MM(ad.U,F).slice(0,8),K),ld=diag(lc);
 let basis=MM(AK,ld.Ui.map(r=>r.map((x,k)=>x*ld.p[k])));
 const index=ld.p.reduce((a,b)=>a*b,1n);LB.push(basis);
 result.push({anti:ad.p,F:fd.p,Pi:pd.p,stack:stack.p,lift:ld.p,index});
}
const pair=MM(T(LB[0]),LB[1]).map(r=>r.map(x=>{if(x%2n)throw Error("not even");return x/2n}));
const ec=MM(T(LB[0]),D.C);
const sk=zeros(8,8);
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){
 let x=0n;for(let v=0;v<D.n;v++){let a=[],b=[];
 for(let k=0;k<3;k++){let out=v*3+k,inc=D.edges.findIndex(([u,w,t])=>w===v&&t===k);a.push(ec[i][out],-ec[i][inc]);b.push(ec[j][out],-ec[j][inc]);}
 for(let k=0;k<6;k++)for(let l=k+1;l<6;l++)x+=a[k]*b[l]-b[k]*a[l];
 }
 if(x%4n)throw Error("nonintegral anti pairing");sk[i][j]=x/4n;sk[j][i]=-sk[i][j];
}
const all=sk.map((r,i)=>r.concat(pair[i])).concat(T(pair).map(r=>r.map(x=>-x).concat(Array(8).fill(0n))));
function rank2(A){let a=A.map(r=>r.map(x=>Number((x%2n+2n)%2n))),k=0;for(let j=0;j<a[0].length;j++){let i=a.findIndex((r,i)=>i>=k&&r[j]);if(i<0)continue;[a[k],a[i]]=[a[i],a[k]];for(let i=k+1;i<a.length;i++)if(a[i][j])a[i]=a[i].map((x,l)=>x^a[k][l]);k++}return k}
const vol2=diag(all).p.reduce((a,b)=>a*b,1n);
console.log(JSON.stringify(tostring({graphRanks:[X,Y,D,E].map(q=>q.free.length),result,pair,sk,rank2:rank2(all),det:vol2})));
if(result[0].index!==8n||result[1].index!==4n||rank2(all)!==6||vol2!==1024n)throw Error("certificate");
