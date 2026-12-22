"use strict";
function gcd(a,b){return b?gcd(b,a%b):a;}
function units(n){return Array.from({length:n-1},(_,i)=>i+1).filter(a=>gcd(a,n)===1);}
function bareiss(A){
  A=A.map(row=>row.map(BigInt));const n=A.length;
  if(n===0)return 1n;let den=1n,sign=1n;
  for(let k=0;k<n-1;k++){
    let pivot=k;while(pivot<n&&A[pivot][k]===0n)pivot++;
    if(pivot===n)return 0n;
    if(pivot!==k){[A[k],A[pivot]]=[A[pivot],A[k]];sign=-sign;}
    for(let i=k+1;i<n;i++){
      for(let j=k+1;j<n;j++){
        const x=A[i][j]*A[k][k]-A[i][k]*A[k][j];
        if(x%den!==0n)throw Error("nonexact Bareiss division");
        A[i][j]=x/den;
      }
      A[i][k]=0n;
    }
    den=A[k][k];
  }
  return sign*A[n-1][n-1];
}
function signMatrix(n){
  const r=units(n).filter(a=>2*a<n), q0=Math.floor((n-1)/2);
  return r.map(a=>Array.from({length:q0},(_,i)=>a+a*(i+1)%n<n?1:-1));
}
function primePowerIndex(n){
  const U=units(n).filter(a=>2*a<n),q=U.length,H=n%2?n:n/2;
  const T=U.map(r=>U.map(a=>BigInt(2*(r*a%n)-n)));
  const B=T.map(row=>[BigInt(H)*row[0],...row.slice(1).map((v,i)=>v-BigInt(U[i+1])*row[0])]);
  let det=bareiss(B);if(det<0n)det=-det;
  const den=BigInt(n)**BigInt(q)*2n**BigInt(q-1);
  if(det%den!==0n)throw Error("index must be integer");
  return String(det/den);
}
const F=signMatrix(23);
const c=[1,-1,0,1,0,1,0,1,-1,1,0],w=Array(11).fill(1);w[10]=-1;
const v=[2,2,2,2,1,2,1,2,2,1,1];
if(F.length!==11||F.some(row=>row.length!==11)||bareiss(F)!==-3072n)throw Error("matrix determinant mismatch");
if(F.some((row,i)=>row.reduce((s,x,j)=>s+x*c[j],0)!==3*w[i]))throw Error("tensor coefficients mismatch");
if(F[0].some((_,j)=>F.reduce((s,row,i)=>s+v[i]*row[j],0)%3!==0))throw Error("mod3 obstruction mismatch");
if(v.reduce((s,x,i)=>s+x*w[i],0)%3===0)throw Error("obstruction absent");
const ns=[3,4,5,7,8,9,11,13,16,17,19,23,25,27,29,31,32,37,41,43,47,49,64,81];
console.log(JSON.stringify({p23det:String(bareiss(F)),coefficients:c,type:w,mod3dot:v.reduce((s,x,i)=>s+x*w[i],0)%3,factorCount:c.reduce((s,x)=>s+Math.abs(x),0),indices:Object.fromEntries(ns.map(n=>[n,primePowerIndex(n)]))}));
function columnIndex(M){
  const A=M.map(row=>row.map(BigInt)), r=A.length, cols=A[0].length;
  let index=1n;
  function swap(i,j){for(let k=0;k<r;k++)[A[k][i],A[k][j]]=[A[k][j],A[k][i]];}
  for(let k=0;k<r;k++){
    let j=k;while(j<cols&&A[k][j]===0n)j++;
    if(j===cols)throw Error("rank deficient");swap(k,j);
    for(let l=k+1;l<cols;l++){
      while(A[k][l]!==0n){
        let q=A[k][l]/A[k][k];
        for(let h=0;h<r;h++)A[h][l]-=q*A[h][k];
        if(A[k][l]!==0n)swap(k,l);
      }
    }
    index*=A[k][k]<0n?-A[k][k]:A[k][k];
  }
  return index;
}
function parityIndex(n){const F=signMatrix(n);return columnIndex(F)/2n**BigInt(F.length-1);}
const composites=[33,35,39,44,45,51,52,55,56,57,60,63,65,66,68,69,70,72,75,76,77,78,80];
const v64=[1,12,11,2,8,7,14,13,13,14,7,8,2,11,12,1], w64=Array(16).fill(1);w64[0]=-1;
const F64=signMatrix(64);
if(F64[0].some((_,j)=>F64.reduce((s,row,i)=>s+v64[i]*row[j],0)%17!==0))throw Error("mod17 obstruction mismatch");
if(v64.reduce((s,x,i)=>s+x*w64[i],0)%17===0)throw Error("n64 obstruction absent");
if(ns.some(n=>String(parityIndex(n))!==primePowerIndex(n)))throw Error("independent index mismatch");
console.log(JSON.stringify({compositeIndices:Object.fromEntries(composites.map(n=>[n,String(parityIndex(n))])),n64Obstruction:v64.reduce((s,x,i)=>s+x*w64[i],0)%17}));

const F60=signMatrix(60), w60=Array(8).fill(1);w60[7]=-1;
const c60=Array(29).fill(0);c60[0]=1;c60[1]=1;c60[3]=1;c60[12]=-1;
if(F60.some((row,i)=>row.reduce((s,x,j)=>s+x*c60[j],0)!==2*w60[i]))throw Error("n60 tensor coefficients mismatch");
if(F60[0].some((_,j)=>F60.slice(1).reduce((s,row)=>s+(row[j]-F60[0][j])/2,0)%2!==0))throw Error("n60 parity obstruction mismatch");
if(w60.slice(1).reduce((s,x)=>s+(x-w60[0])/2,0)%2===0)throw Error("n60 obstruction absent");
console.log(JSON.stringify({n60Index:String(parityIndex(60)),n60coeff:[1,2,4,-13],n60minimalN:2}));