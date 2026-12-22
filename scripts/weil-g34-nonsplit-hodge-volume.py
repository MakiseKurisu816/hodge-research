# Reproducible nonzero modular Hodge-volume certificate. Usage: python script.py cmplxg34.jl
# Input: pinned Chevie.jl source 041c8015c06a182d12fc4f9b7ee6965c17873075.
import re,ast,numpy as np,math,sys,hashlib
from sympy import isprime,primitive_root,factorint
from fractions import Fraction
from math import lcm,factorial

def check(P,control=False):
 assert isprime(P)
 z=int(primitive_root(P));j=pow(z,(P-1)//3,P);j2=j*j%P
 raw_data=open(sys.argv[1],'rb').read()
 assert hashlib.sha256(raw_data).hexdigest()=='f9c11c0c6ff017a7efb11a5162145aa008f45cd72ea25f117060dbf6b182b6d9'
 s=raw_data.decode()
 def brackets(src,i):
  assert src[i]=='[';n=1
  for k in range(i+1,len(src)):
   n+=(src[k]=='[')-(src[k]==']')
   if n==0:return src[i:k+1]
  raise ValueError('bracket')
 def array_after(mark,src=s):return ast.literal_eval(brackets(src,src.index(mark)+len(mark)).replace('nothing','None'))
 names=array_after('chevieset(:G34, :classnames, ')
 words=[n.replace('.','').replace('z','653421'*7).replace('c','653421').replace('d','54213') for n in names]
 lens=np.array([len(x) for x in words]);orders=np.array(array_after(':orders => '));sizes=np.array(array_after(':classes => '));pm=array_after('chevieset(:G34, :PowerMaps, ')
 assert all((P-1)%int(o)==0 for o in orders)
 def arrexpr(t):return t.replace('\n','').replace('^','**').replace('//2','*inv2')
 ht=s[s.index('chevieset(:G34, :HeckeCharTable'):s.index('chevieset(:G34, :CharTable')]
 code={}
 for m in re.finditer(r'\b(?:function\s+)?(f\d+)\(([^)]*)\)\s*=?\s*',ht):
  if m.group(1) in code:continue
  body=brackets(ht,ht.index('[',m.end()));code[m.group(1)]=(m.group(2).split(','),compile(arrexpr(body),'<data>','eval'))
 def makef(n):
  params,c=code[n]
  def f(*a):
   D=dict(zip(params,a));D.update(missing=0,inv2=pow(2,-1,P))
   if 'q' in D:assert D['q']==1;D['v']=D.get('e',D.get('j',1))
   return np.array(eval(c,{'__builtins__':{}},D),dtype=object)%P
  return f
 F={k:makef(k) for k in code}
 def adj(f,x,y,*a):return f(1,*a)*np.array([(-y)**k for k in lens])%P
 def E(a,b=1):return pow(j,b,P)
 raw=brackets(ht,ht.index('tbl[:irreducibles]=toM(')+len('tbl[:irreducibles]=toM('))
 raw=raw.replace('map(i->x^i,l)','np.ones(169,dtype=int)').replace('map(i->y^i,l)','(-1)**lens')
 T=np.array(eval(raw,{'__builtins__':{}},{**F,'adj':adj,'E':E,'x':1,'y':-1,'lens':lens,'np':np,'int':int}),dtype=np.int64)%P
 ct=s[s.index('chevieset(:G34, :CharTable'):s.index('chevieset(:G34, :HeckeRepresentation')]
 m=re.search(r'res\[:irreducibles\]\[39:169,\s*(\[[^\]]*\])\]\s*=\s*toM\(',ct);cols=np.array(ast.literal_eval(m.group(1)))-1
 C=np.array(eval(arrexpr(brackets(ct,m.end())),{'__builtins__':{}},{'j':j,'j2':j2,'rootm3':1+2*j,'inv2':pow(2,-1,P)}),dtype=np.int64)%P
 T[38:,cols]=C
 def pmap(c,n):
  for p,k in factorint(n).items():
   for _ in range(k):c=pm[p-1][c]-1
  return c
 invclasses=np.array([pmap(c,int(orders[c])-1) if orders[c]>1 else 0 for c in range(169)])
 D=T[:,0]; N=int(sizes.sum());assert N==39191040
 assert np.array_equal(((T*sizes)@T[:,invclasses].T)%P,N*np.eye(169,dtype=np.int64)%P)
 taut=T[4];mult=[];beta=[]
 for c,o0 in enumerate(orders):
  o=int(o0);u=pow(z,(P-1)//o,P);traces=[int(taut[pmap(c,n)]) if n else 6 for n in range(o)]
  ms=[sum(traces[n]*pow(u,-k*n,P) for n in range(o))*pow(o,-1,P)%P for k in range(o)];assert sum(ms)==6 and min(ms)>=0 and max(ms)<=6
  mult.append(ms);beta.append(sum(m*k*(o-k) for k,m in enumerate(ms))*pow(2*o*o,-1,P)%P)
 candidates=[(i+1,names[i],m,int(sizes[i])) for i,m in enumerate(mult) if m==[0,1,2,1,0,2] or m==[0,2,0,1,2,1]]
 print('candidates',candidates)
 assert [c[0] for c in candidates]==[97,107] and mult[1]==[5,1] and sizes[1]==126
 from math import factorial
 FWD=T*sizes[None,:]%P
 FWD=FWD*np.array([pow(int(d),-1,P) for d in D])[:,None]%P
 INV=(T[:,invclasses].T*D[None,:]%P)*pow(N,-1,P)%P
 assert np.array_equal(FWD@INV%P,np.eye(169,dtype=np.int64))
 B=np.array(beta,dtype=np.int64)
 def calc(kmax,dmax,roots,extra=0):
  I=np.ones(169,dtype=np.int64);fac=[factorial(i)%P for i in range(2*kmax+2)];fi=[pow(f,-1,P) for f in fac]
  BP=[FWD@((pow_beta[:,None]*INV)%P)%P for pow_beta in [np.array([pow(int(b),e,P) for b in B],dtype=np.int64) for e in range(2*kmax+2)]]
  L={};F={(0,0,0):I};Tree={}
  for k in range(1,kmax+1):
   for m in range(2,k+1):
    for b in range(dmax+1):
     out=np.zeros(169,dtype=np.int64)
     for j0 in range(1,k-m+2):
      for c in range(b+1):
       if (k-j0,m-1,b-c) in F:out=(out+L[j0,c]*F[k-j0,m-1,b-c])%P
     F[k,m,b]=out*pow(m,-1,P)%P
   for a in range(k-1):
    out=np.zeros(169,dtype=np.int64)
    for m in range(a+2,k+1):out=(out+fac[m-2]*fi[a]*F[k,m,m-2-a])%P
    Tree[k,a]=out
   if k==1:
    for b in range(dmax+1):L[k,b]=FWD[:,1]*pow(int(B[1]),b,P)%P*(fi[b]**2%P)%P
   else:
    for b in range(dmax+1):
     out=np.zeros(169,dtype=np.int64)
     for a in range(k-1):
      e=a+b+1;term=BP[e]@Tree[k,a]%P
      out=(out-term*pow(e,-1,P)*fi[a]%P*(fi[b]**2%P))%P
     L[k,b]=out
   for b in range(dmax+1):F[k,1,b]=L[k,b]
  answers=[]
  for root in roots:
   out=np.zeros(169,dtype=np.int64)
   for a in range(kmax-1-extra):out=(out+pow(int(B[root]),a,P)*fi[a]*Tree[kmax,a+extra])%P
   ident=np.sum(D*D%P*FWD[:,root]%P*out%P)%P*pow(N,-1,P)%P
   answer=int(ident)*fac[kmax]%P*fac[kmax-2-extra]%P*pow(N,-1,P)%P
   mass=int(np.sum(D*D%P*FWD[:,root]%P*np.array([pow(int(x),kmax,P) for x in FWD[:,1]])%P)%P)*pow(N,-1,P)**2%P
   print('integral',kmax+1,root+1,answer,'mass',mass,'weight',B[root]);answers.append((answer,mass))
  return answers
 result=calc(14,12,[96,106])
 if control:assert calc(19,17,[1],extra=1)[0][0]==8992827763775515244000224*pow(405,-1,P)%P
 L=lcm(*(Fraction(sum(m*k*(int(o)-k) for k,m in enumerate(ms)),2*int(o)**2).denominator for ms,o in zip(mult,orders)))
 assert L==30240
 assert result[0]==result[1]
 return result[0],N,L

def combine(x,M,r,p):
 return x+M*((r-x)*pow(M,-1,p)%p)
if len(sys.argv)>2 and sys.argv[2]=='--crt':
 primes=[2521,7561,12601,15121,20161,30241,35281,42841,45361,47881,55441,65521,68041,78121,93241,100801,110881,126001,128521,131041,141121,146161,151201,156241,158761,161281,176401,178921,186481,196561,199081]
 a=b=0;M=1
 for p in primes:
  (r,m),N,L=check(p,p==2521)
  D=N*L**12
  a=combine(a,M,r*D%p,p)
  b=combine(b,M,m*N%p,p)
  M*=p
 bound=(2**14+15)**12*126**14*factorial(12)*2**12*L**12
 assert M>2*bound and M>2*126**14
 if a>M//2:a-=M
 if b>M//2:b-=M
 assert abs(a)<=bound and 0<=b<=126**14
 answer=Fraction(a,D);mass=Fraction(b,N)
 print('CRT modulus bits',M.bit_length(),'bound bits',bound.bit_length(),'volume',answer,'mass',mass)
 assert answer==Fraction(712976732768300,81) and mass==29272100479740518400
 (r,m),_,_=check(206641)
 assert r==answer.numerator*pow(answer.denominator,-1,206641)%206641 and m==mass.numerator*pow(mass.denominator,-1,206641)%206641
else:
 for p,expected in [(2521,1927),(7561,5258)]:
  (r,m),_,_=check(p,True)
  assert r==expected
