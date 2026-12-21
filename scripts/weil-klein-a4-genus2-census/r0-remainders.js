
const p=43,q=1849,md=x=>(x%p+p)%p;
const bm=(x,y)=>md((x%p)*(y%p)+2*(x/p|0)*(y/p|0))+p*md((x%p)*(y/p|0)+(x/p|0)*(y%p));
const ba=(x,y)=>(x%p+y%p)%p+p*(((x/p|0)+(y/p|0))%p);
const ma=new Uint16Array(q*q),aa=new Uint16Array(q*q),N=Array.from({length:q},(_,i)=>md(-(i%p))+p*md(-(i/p|0)));
for(let i=0;i<q;i++)for(let j=0;j<q;j++){ma[i*q+j]=bm(i,j);aa[i*q+j]=ba(i,j);}
const M=(x,y)=>ma[x*q+y],A=(x,y)=>aa[x*q+y],S=(x,y)=>A(x,N[y]);
const pw=(x,n)=>{let a=1;for(;n;n>>=1,x=M(x,x))if(n&1)a=M(x,a);return a;};const iv=Array.from({length:q},(_,i)=>pw(i,q-2));
const pr=(...a)=>a.reduce(M,1),su=(...a)=>a.reduce(A,0);
const norm=V=>{let d=iv[V.find(x=>x)];return V.map(x=>M(x,d));};
const idx=([a,b,c])=>a?q*b+c:b?q*q+c:q*q+q;
const g=([a,b,c])=>norm([M(iv[37],c),a,b]);
const tau=([a,b,c])=>norm([M(pw(iv[9],4),a),b,M(9,c)]);

const mu=(a,B)=>B.map(x=>M(a,x)), su4=(...V)=>V.reduce((x,y)=>x.map((a,i)=>A(a,y[i])),[0,0,0,0]);
const mulP=(a,b)=>{let r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=A(r[i+j],M(a[i],b[j]));return r;};
const lp=Array.from({length:7},(_,i)=>{let w=[1],d=1;for(let j=0;j<7;j++)if(j!==i){w=mulP(w,[N[j],1]);d=M(d,S(i,j));}return w.map(x=>M(x,iv[d]));});
function remF(C,k0,k1){
let {m:[m0,n0,m1,n1],fs:[[c0],[c1]],a,b}=C;
let u=[N[k0],N[m0],N[n0],N[c0]],v=[N[k1],N[m1],N[n1],N[c1]],d=iv[A(M(c0,c0),c1)];
let w=mu(N[d],su4([0,A(M(c0,k0),k1),N[k0],A(M(c0,m0),m1)],mu(su(M(c0,n0),N[m0],n1),u),mu(N[n0],v)));
let z=su4(mu(N[c0],w),[0,N[k0],0,N[m0]],mu(N[n0],u));
let x=(x)=>su4([0,x[0],0,x[1]],mu(x[2],u),mu(x[3],w));
let y=(x)=>su4([0,0,x[0],0],mu(x[1],u),mu(x[2],v),mu(x[3],z));
let h=(u)=>su4(u,mu(a,x(u)),mu(b,y(u)));
let P=(f)=>{let a=[1,0,0,0];for(let i=0;i<5;i++)a=f(a);return a;};
return su4(y(P(x)),mu(6,h(P(y))),mu(37,x(P(h))));
}
function interp(F){const w=Array.from({length:4},()=>Array.from({length:7},()=>Array(7).fill(0)));
for(let i=0;i<7;i++)for(let j=0;j<7;j++){let r=remF(F,i,j);for(let k=0;k<4;k++)if(r[k])for(let a=0;a<7;a++)for(let b=0;b<7;b++)w[k][a][b]=A(w[k][a][b],pr(r[k],lp[i][a],lp[j][b]));}
return w;
}
const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a;};
function polyrem(a,b){a=a.slice();let v=iv[b.at(-1)];while(a.length>=b.length){let s=a.length-b.length,c=M(a.at(-1),v);for(let i=0;i<b.length;i++)a[s+i]=S(a[s+i],M(c,b[i]));trim(a);}return a;}
function gcd(a,b){while(b.length){let c=polyrem(a,b);a=b;b=c;}return a;}
function e0(w,x){let r=Array(7).fill(0);for(let i=6;i>=0;i--)for(let j=0;j<7;j++)r[j]=A(M(r[j],x),w[i][j]);return trim(r);}
function e1(w,x){let r=0;for(let i=w.length-1;i>=0;i--)r=A(M(r,x),w[i]);return r;}
function solve(w, C){let out=[],validate=0,total=0;
for(let k0=0;k0<q;k0++){
let z=e0(w[0],k0);for(let i=1;i<4;i++){z=gcd(z,e0(w[i],k0));if(z.length===1)break;}
if(z.length===1)continue;total++;
for(let k1=0;k1<q;k1++)if(!e1(z,k1)){if(remF(C,k0,k1).some(v=>v))throw [C,k0,k1];out.push([k0,k1]);}
}
return [total,out];}

const input=[{"ell":[1,1,24],"a":34,"b":34,"W":[39,1,19],"m":[10,18,34,28],"fs":[[17,1],[7,0,1]],"pairdeg":2},{"ell":[1,1,24],"a":34,"b":34,"W":[1137,1,409],"m":[144,18,304,1007],"fs":[[408,1],[1233,0,1]],"pairdeg":2},{"ell":[1,1,24],"a":34,"b":34,"W":[750,1,1484],"m":[1735,18,1551,878],"fs":[[1483,1],[674,0,1]],"pairdeg":2},{"ell":[1,2,90],"a":494,"b":988,"W":[602,979,1],"m":[1029,79,577,1098],"fs":[[511,1],[1247,0,1]],"pairdeg":2},{"ell":[1,2,1767],"a":1397,"b":945,"W":[1247,936,1],"m":[900,1842,1308,797],"fs":[[1414,1],[602,0,1]],"pairdeg":2},{"ell":[1,44,652],"a":108,"b":1058,"W":[607,352,1],"m":[924,553,168,740],"fs":[[176,1],[1285,0,1]],"pairdeg":2},{"ell":[1,44,1711],"a":1227,"b":380,"W":[418,1238,1],"m":[994,386,637,109],"fs":[[619,1],[1474,0,1]],"pairdeg":2},{"ell":[1,45,1466],"a":1786,"b":859,"W":[1623,389,1],"m":[1020,1203,223,76],"fs":[[1119,1],[269,0,1]],"pairdeg":2},{"ell":[1,46,961],"a":1474,"b":1222,"W":[418,1809,1],"m":[432,858,89,239],"fs":[[926,1],[1474,0,1]],"pairdeg":2},{"ell":[1,46,1621],"a":826,"b":1011,"W":[529,1232,1],"m":[969,1749,838,648],"fs":[[616,1],[1363,0,1]],"pairdeg":2},{"ell":[1,50,608],"a":280,"b":940,"W":[1177,1778,1],"m":[1506,1166,307,1349],"fs":[[1835,1],[715,0,1]],"pairdeg":2},{"ell":[1,52,992],"a":1275,"b":1342,"W":[1519,1004,1],"m":[1734,1175,1472,1838],"fs":[[1448,1],[373,0,1]],"pairdeg":2},{"ell":[1,56,471],"a":1702,"b":704,"W":[1280,244,1],"m":[845,1197,916,1457],"fs":[[1068,1],[612,0,1]],"pairdeg":2},{"ell":[1,62,1818],"a":1428,"b":1484,"W":[1148,1309,1],"m":[1564,1545,147,23],"fs":[[676,1],[744,0,1]],"pairdeg":2},{"ell":[1,63,322],"a":1569,"b":449,"W":[1105,995,1],"m":[848,1,228,900],"fs":[[1422,1],[787,0,1]],"pairdeg":2},{"ell":[1,72,1015],"a":1689,"b":1114,"W":[1126,424,1],"m":[277,1203,1687,1565],"fs":[[1158,1],[766,0,1]],"pairdeg":2},{"ell":[1,73,1795],"a":1163,"b":1662,"W":[422,1024,1],"m":[692,1417,25,1293],"fs":[[1458,1],[1470,0,1]],"pairdeg":2},{"ell":[1,74,529],"a":1164,"b":1007,"W":[516,32,1],"m":[1801,925,639,578],"fs":[[16,1],[1333,0,1]],"pairdeg":2},{"ell":[1,75,958],"a":143,"b":1056,"W":[1798,191,1],"m":[1557,1284,1388,1791],"fs":[[117,1],[94,0,1]],"pairdeg":2},{"ell":[1,75,1497],"a":1447,"b":403,"W":[1619,1500,1],"m":[1104,482,1759,582],"fs":[[750,1],[273,0,1]],"pairdeg":2},{"ell":[1,93,1682],"a":830,"b":1328,"W":[858,828,1],"m":[1406,766,1786,622],"fs":[[1360,1],[1034,0,1]],"pairdeg":2}];
const out=input.map(C=>[C.ell,solve(interp(C),C)]);console.log(JSON.stringify(out));
