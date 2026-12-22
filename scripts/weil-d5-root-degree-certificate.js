// Exact graphic-matroid certificate for the paired Fermat root cover.
"use strict";
function subsets(n,k,lo=0,prefix=[],out=[]){
  if(k===0){out.push(prefix);return out;}
  for(let i=lo;i<=n-k;i++)subsets(n,k-1,i+1,[...prefix,i],out);
  return out;
}
function scan(d){
  const z=Array.from({length:d},(_,i)=>[0,i+1]);
  const T=Array.from({length:d},(_,i)=>[i+1,(i+1)%d+1]);
  const D=Array.from({length:d-3},(_,i)=>[1,i+3]);
  const pairs=z.map((e,i)=>[e,z[(i+1)%d]]);
  pairs.push([T[0],T[1]]);
  for(let i=2;i<=d-2;i++)pairs.push([D[i-2],T[i]]);
  const required=[...z,...T,...D], u=d-1, counts=Array(d-1).fill(0), failures=[];
  function tree(edges){
    const par=Array.from({length:d+1},(_,i)=>i);
    function root(i){while(par[i]!==i){par[i]=par[par[i]];i=par[i];}return i;}
    for(const [a,b] of edges){
      const x=root(a),y=root(b);if(x===y)return false;par[x]=y;
    }
    return edges.length===d;
  }
  for(const I of subsets(pairs.length,u)){
    let ok=true;
    for(const f of required){
      let pass=false;
      for(let mask=0;mask<(1<<u);mask++){
        if(tree([f,...I.map((i,j)=>pairs[i][(mask>>j)&1])])){pass=true;break;}
      }
      if(!pass){ok=false;break;}
    }
    if(ok)counts[I.filter(i=>i>=d).length]++;
    else failures.push(I.map(i=>i+1).join(""));
  }
  return {d,counts,failures};
}
const r=scan(5);
const expected=[5,22,22,5];
const expectedFailures=["1236","1237","1246","1256","1267","1268","1367","1458","2367","2458","3457","3458","3478","3578","4568","4578"];
if(JSON.stringify(r.counts)!==JSON.stringify(expected)||JSON.stringify(r.failures)!==JSON.stringify(expectedFailures))throw Error("census mismatch");
function bound(s,bm){return 3n**4n*24n*125n*r.counts.reduce((a,x,j)=>a+BigInt(x)*s**BigInt(4-j)*bm**BigInt(j),0n);}
console.log(JSON.stringify({counts:r.counts,failures:r.failures,induced:String(bound(50n,50n)),principalCenter:String(bound(50n,10n)),averagedInduced:String(bound(10n,50n)),averagedPrincipalCenter:String(bound(10n,10n))}));
