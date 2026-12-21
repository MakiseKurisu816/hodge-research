#!/usr/bin/env node
'use strict';
// Exact boundary arithmetic for the aligned nested Fermat source.
const aligned=[];
for(const [slot,count,r] of [['X',21,1],['Y',14,3],['Y',7,6],['Z',21,1]])
 for(const [old,n] of [['X',21],['Y',21],['Z',21],['O',63]])
  aligned.push([count*n,[(slot==='X')-(slot==='Y'),(slot==='Z')-(slot==='Y')+r*((old==='X')-(old==='Z')),(slot==='Z')-(slot==='Y')+r*((old==='Y')-(old==='Z'))]]);
const generic=[[1,0,0],[-1,-1,-1],[0,1,1],[0,1,0],[0,0,1],[0,-1,-1]].map(v=>[2646,v]);
const deg=(a,i)=>a.reduce((z,[n,v])=>z+n*Math.max(0,v[i]),0);
const test=(a,b)=>[[0,1],[0,2],[1,2]].map(([i,j])=>{
 const raw=deg(a,i)*deg(b,j)+deg(a,j)*deg(b,i);
 let base=0;for(const [n,v] of a)for(const [k,w] of b)
   if(v[i]*w[i]>0&&v[j]*w[j]>0)
     base+=n*k*Math.min(Math.abs(v[i]*w[j]),Math.abs(v[j]*w[i]));
 return [raw,base,raw-base];
});
const results=[test(aligned,aligned),test(aligned,generic)], target=42n**3n*6n*147n;
const lower=results.map(r=>String((9n*144n*21n**3n*BigInt(r[0][2]))/(21n*target)));
if(JSON.stringify(results)!==JSON.stringify([[[23337720,6353046,16984674],[23337720,6353046,16984674],[38896200,21911526,16984674]],[[25671492,5834430,19837062],[25671492,5834430,19837062],[46675440,26838378,19837062]]])||lower.join()!=='148554,173502')throw Error('aligned boundary arithmetic');
console.log(JSON.stringify({results,lower}));
