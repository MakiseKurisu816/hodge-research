// Integral graph/meridian calculation for the cyclic Prym lift lattice.
const I=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));
const T=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const MM=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0n)));
const sub=(A,B)=>A.map((r,i)=>r.map((x,j)=>x-B[i][j]));
const zeros=(r,c)=>Array.from({length:r},()=>Array(c).fill(0n));
const mul=(g,h)=>((g%8+(g>=8?3:1)*(h%8))%8)+8*((Math.floor(g/8)+Math.floor(h/8))%2);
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

const gs=[8,1,2,4,4,4],nG=6,rel=[1,2,-1,-2,3,4,5,6],inverse=g=>Array.from({length:16},(_,i)=>i).find(i=>mul(g,i)===0);
function graph(H){const cos=g=>Math.min(...H.map(h=>mul(h,g))),reps=[...new Set(Array.from({length:16},(_,g)=>cos(g)))],idx=g=>reps.indexOf(cos(g)),n=reps.length,edges=[];
 for(let v=0;v<n;v++)for(let i=0;i<nG;i++)edges.push([v,idx(mul(reps[v],gs[i])),i]);
 let path=Array(n).fill(null),tree=new Set();path[0]=Array(nG*n).fill(0n);
 for(let k=0;k<n;k++)for(let j=0;j<edges.length;j++){const [u,v]=edges[j];if(path[u]!==null&&path[v]===null){path[v]=path[u].slice();path[v][j]++;tree.add(j)}else if(path[v]!==null&&path[u]===null){path[u]=path[v].slice();path[u][j]--;tree.add(j)}}
 if(path.some(x=>x===null))throw Error('disconnected');
 let free=edges.map((_,i)=>i).filter(i=>!tree.has(i));let C=free.map(e=>{let [u,v]=edges[e],x=path[u].map((z,i)=>z-path[v][i]);x[e]++;return x});
 let faces=[];function follow(start,path){let v=start,q=[];for(let j of path){let h=Math.abs(j)-1;if(j>0){let e=v*nG+h;q.push([e,1]);v=edges[e][1]}else{let w=idx(mul(reps[v],inverse(gs[h])));q.push([w*nG+h,-1]);v=w}}if(v!==start)throw Error('face loop');return q};
 for(let v=0;v<n;v++)faces.push([1,follow(v,rel)]);
 for(let h=2;h<nG;h++){let seen=new Set();for(let v=0;v<n;v++){if(seen.has(v))continue;let w=v,q=[];do{seen.add(w);q.push([w*nG+h,1]);w=edges[w*nG+h][1]}while(w!==v);faces.push([-1,q])}}
 let A=free.map(e=>faces.map(([s,q])=>q.reduce((a,[j,x])=>a+(j===e?BigInt(x):0n),0n))),D=diag(A);if(D.p.some(x=>x!==1n))throw Error('face torsion');
 let rk=free.length-D.k,B=MM(T(C),D.Ui.map(r=>r.slice(D.k))),U=D.U.slice(D.k);return {reps,idx,n,edges,free,C,faces,rk,B,U};
}
function push(A,B,left=0){let em=A.edges.map(([u,v,i])=>nG*B.idx(mul(left,A.reps[u]))+i);return MM(B.U,B.free.map(e=>Array.from({length:A.rk},(_,k)=>A.B.reduce((s,r,j)=>s+(em[j]===e?r[k]:0n),0n))))}
function cup(A){let free=new Map(A.free.map((e,i)=>[e,i])),q=zeros(A.rk,A.rk); for(let [sign,face] of A.faces){let vals=face.map(([e,s])=>free.has(e)?A.U.map(r=>BigInt(s)*r[free.get(e)]):Array(A.rk).fill(0n));
 for(let i=0;i<vals.length;i++)for(let j=i+1;j<vals.length;j++)for(let r=0;r<A.rk;r++)for(let c=0;c<A.rk;c++)q[r][c]+=BigInt(sign)*(vals[i][r]*vals[j][c]-vals[j][r]*vals[i][c]);}
 return q.map(r=>r.map(x=>{if(x%2n)throw Error('not integral');return x/2n}));}
let X=graph([0]),Y=graph([0,1,2,3,4,5,6,7]),D=graph([0,8]),D2=graph([0,8,4,12]);
let pi=push(X,Y),q=push(X,D),io=push(D,D,4),A=sub(I(D.rk),io),F=MM(A,q),dp=diag(pi),df=diag(F),dstack=diag([...F,...pi]),da=diag(A);let AA=da.Ui.map(r=>r.slice(0,da.k)),K=dp.V.map(r=>r.slice(dp.k)),LC=MM(MM(da.U,F).slice(0,da.k),K),ld=diag(LC),L=MM(AA,ld.Ui.map(r=>r.map((x,k)=>x*ld.p[k])));const prod=a=>a.reduce((x,y)=>x*y,1n);
let cupD=cup(D),cd=diag(cupD);if(cd.p.some(x=>x!==1n))throw Error('cup');let omega=MM(cd.V,cd.U),ha=MM(MM(T(AA),omega),AA),hl=MM(MM(T(L),omega),L),hda=diag(ha),hdl=diag(hl);
const out={ranks:[X,Y,D,D2].map(a=>a.rk),F:prod(df.p),pi:prod(dp.p),stack:prod(dstack.p),lift:prod(ld.p),ha:hda.p,hl:hdl.p,entry:hl[0][3],gcd4:hl.every(r=>r.every(x=>x%4n===0n))};
console.log(JSON.stringify(out,(_,a)=>typeof a==='bigint'?String(a):a));if(prod(ld.p)!==16384n||!out.gcd4||hdl.p.some(x=>x!==4n))throw Error('lift polarization');

const Yco=Y.free.map(e=>Array.from({length:X.rk},(_,k)=>X.B.reduce((s,r,j)=>{let [u,v,i]=X.edges[j],f=Y.idx(X.reps[u])*nG+i;return s+(f===e?r[k]:0n)},0n)));
const cv=q=>Y.free.map(e=>q.reduce((s,[j,x])=>s+(j===e?BigInt(x):0n),0n)),constraints=[];
for(let [sg,q] of Y.faces.slice(0,Y.n))constraints.push(cv(q));
for(let j=2;j<nG;j++){let e=1,g=gs[j];while(g!==0){g=mul(g,gs[j]);e++}let us=[];for(let v=0;v<Y.n;v++){let u=cv([[v*nG+j,1]]);us.push(u);constraints.push(u.map(x=>x*BigInt(e)))}constraints.push(us[0].map((x,i)=>x+us[1][i]))}
let CM=T(constraints),M=Yco.map((r,i)=>r.concat(CM[i].map(x=>-x))),DM=diag(M),KX=DM.V.slice(0,X.rk).map(r=>r.slice(DM.k)),pairF=MM(F,KX),ad=diag(pairF),J=push(X,X,1),FA=MM(F,sub(I(X.rk),J)),aug=diag(FA);
const BA=ad.Ui.map(r=>r.slice(0,ad.k));let imageA=MM(BA,ad.p.map((x,i)=>ad.p.map((y,j)=>i===j?x:0n))),Haug=MM(MM(T(imageA),omega),imageA).map(r=>r.map(x=>{if(x%4n)throw Error('not divisible4');return x/4n})),ha2=diag(Haug);
console.log(JSON.stringify({pairIndex:prod(ad.p),augIndex:prod(aug.p),Haug:ha2.p,radicalDim:ha2.p.filter(x=>x%2n===0n).length},(_,x)=>typeof x==='bigint'?String(x):x));if(prod(ad.p)!==131072n||prod(aug.p)!==131072n)throw Error('pair lift');
