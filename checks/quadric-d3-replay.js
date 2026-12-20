// Node.js, exact small-integer replay. Cochain key: row,col,U chart,V chart,i,j.
const J=[[0,0,0,1],[0,0,-1,0],[0,-1,0,0],[1,0,0,0]];
const ij=[[0,0],[0,1],[1,0],[1,1]];
const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const zero=()=>Array.from({length:4},()=>Array(4).fill(0));
const skew=a=>{const M=zero();pairs.forEach(([i,j],k)=>{M[i][j]=a[k];M[j][i]=-a[k]});return M};
const add=(M,k,v)=>{if(v)M.set(k.join(','),(M.get(k.join(','))||0)+v)};
const sum=(A,B)=>A.map((r,i)=>r.map((a,j)=>a+B[i][j]));
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,a,k)=>s+a*B[k][j],0)));
function compute(a) {
  const B=sum(J,skew(a)), D=[];
  for(let i=0;i<4;i++){
    D.push([5,i+1,...ij[i],1]);
    for(let j=0;j<4;j++) if(B[i][j])D.push([i+1,0,...ij[j],B[i][j]]);
  }
  const diff=(M,p)=>{
    const N=new Map();
    for (const [key,v] of M) if(v){
      const [r,c,U,V,i,j]=key.split(',').map(Number);
      for(const [s,t,k,l,w] of D) {
        if(t===r)add(N,[s,c,U,V,i+k,j+l],v*w);
        if(c===s)add(N,[r,t,U,V,i+k,j+l],(p%2?1:-1)*v*w);
      }
    }
    return N;
  };
  // 0,1 = charts; 2 = intersection. Univariate differential is f1-f0.
  const h=(chart,i,m)=>chart!==2?[]:i>=0?[[0,-1]]:i<=m?[[1,1]]:[];
  const pr=(chart,i,m)=>chart===1&&0<=i&&i<=m?[[0,1],[1,1]]:
    chart===2&&m<i&&i<0?[[2,1]]:[];
  const H=(M,m)=>{
    const N=new Map();
    for(const [key,w] of M) if(w) {
      const [r,c,U,V,i,j]=key.split(',').map(Number);
      for(const [u,a] of h(U,i,m))add(N,[r,c,u,V,i,j],a*w);
      for(const [u,a] of pr(U,i,m))for(const [v,b] of h(V,j,m))
        add(N,[r,c,u,v,i,j],(U===2?-1:1)*a*b*w);
    }
    return N;
  };
  const G=new Map(); add(G,[0,5,2,2,-1,-1],1);
  const T=diff(H(diff(H(diff(G,-2),-1),-1),0),0);
  const P=zero(),R=zero();
  for(const [key,v] of T) if(v) {
    const [r,c,U,V,i,j]=key.split(',').map(Number);
    if(U!==0||V!==0)continue;
    if(i<0||i>1||j<0||j>1)throw Error("not a global linear section");
    const k=2*i+j;
    if(c===0&&r>=1&&r<=4)P[r-1][k]=v;
    else if(r===5&&c>=1&&c<=4)R[k][c-1]=v;
    else throw Error("unrecognized component");
  }
  return sum(P,mul(R,B));
}
const nodes=[Array(6).fill(0)];
for(let i=0;i<6;i++) {
  for(const q of [1,2])nodes.push(Array.from({length:6},(_,j)=>i===j?q:0));
  for(let j=i+1;j<6;j++)nodes.push(Array.from({length:6},(_,k)=>k===i||k===j?1:0));
}
for(const x of nodes) {
  const [a,b,c,d,e,f]=x, p=a*f-b*e+c*d;
  const expected=sum(J.map(r=>r.map(z=>(1-p)*z)),skew([2*a,0,c-d,d-c,0,2*f]));
  if(JSON.stringify(compute(x))!==JSON.stringify(expected))throw Error('node '+x);
}
if(nodes.length!==28)throw Error("wrong node count");
console.log("Verified pre-gauge coefficients at 28 exact interpolation nodes.");
