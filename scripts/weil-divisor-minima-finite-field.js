// Integer-only point-count verification for y^2=x^5-x-1.
const assert=require('node:assert/strict');
const rows=[[3,2,1,15,-3,7,5,9],[11,2,5,135,-7,31,13,15],[13,2,15,187,1,9,69,27],[29,2,38,866,8,44,120,36],[47,5,49,2109,1,-50,577,75],[113,3,113,12601,-1,-84,1241,111],[149,2,147,21949,-3,-122,1689,129]];
const sf=n=>{for(let i=2;i*i<=n;i++)if(n%(i*i)===0)return false;return true};
for(const [p,d,...want] of rows){
 const mod=x=>(x%p+p)%p, sq=new Set(Array.from({length:p},(_,i)=>mod(i*i)));
 const chi=x=>mod(x)===0?0:sq.has(mod(x))?1:-1;
 assert.equal(chi(d),-1);
 const mul=([a,b],[c,e])=>[mod(a*c+d*b*e),mod(a*e+b*c)];
 const v=(a,b)=>{const x=[a,b],x2=mul(x,x),x5=mul(mul(x2,x2),x);return [mod(x5[0]-a-1),mod(x5[1]-b)]};
 let N1=p+1,N2=p*p+1;
 for(let a=0;a<p;a++) { N1+=chi(a**5-a-1); for(let b=0;b<p;b++){const [u,w]=v(a,b);N2+=chi(u*u-d*w*w)}}
 let a=N1-p-1,b=(N2-p*p-1+a*a)/2,D=a*a-4*(b-2*p);
 let t=1;while(t*t<=D||((t-D)%2)!==0)t++;
 assert.equal(Number.isInteger(b),true);
 assert.ok(b%p!==0 && a!==0 && a*a!==p+b && a*a!==2*b && a*a!==3*b-3*p);
 assert.ok((D%4===1&&sf(D))||(D%4===0&&sf(D/4)&&[2,3].includes(D/4%4)));
 assert.deepEqual([N1,N2,a,b,D,3*t],want);
 console.log(p,N1,N2,a,b,D,3*t);
}
