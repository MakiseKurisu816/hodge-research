// Primary sieve. Field index i+43*j represents i+j*e, e^2=2, 0<=i,j<43.
// For each line solve for H,W; for each W reduce the sextic mod two conics.
// All certificates use exact field arithmetic; compile without -DNDEBUG.
#ifdef NDEBUG
#error "Assertions must be enabled"
#endif
#include <algorithm>
#include <array>
#include <cassert>
#include <iostream>
#include <map>
#include <string>
#include <vector>
using namespace std;
constexpr int q=1849;
static unsigned short A[q][q],M[q][q],I[q],N[q];
struct F {
 int v;
 F(int a=0):v(a){}
 F operator+(F b)const{return A[v][b.v];}
 F operator-(F b)const{return A[v][N[b.v]];}
 F operator-()const{return N[v];}
 F operator*(F b)const{return M[v][b.v];}
 F operator/(F b)const{assert(b.v);return M[v][I[b.v]];}
 bool operator==(F b)const{return v==b.v;}
 bool operator!=(F b)const{return v!=b.v;}
 F& operator+=(F b){return *this=*this+b;}
 F& operator-=(F b){return *this=*this-b;}
 F& operator*=(F b){return *this=*this*b;}
};
void init(){
 for(int a=0;a<q;a++)for(int b=0;b<q;b++){
  int i=a%43,j=a/43,k=b%43,l=b/43;
  A[a][b]=(i+k)%43+43*((j+l)%43);
  M[a][b]=(i*k+2*j*l)%43+43*((j*k+i*l)%43);
  if(!A[a][b])N[a]=b;
  if(M[a][b]==1)I[a]=b;
 }
 for(int a=1;a<q;a++)assert(I[a]);
}
F pw(F a,int n){F v=1;while(n--)v*=a;return v;}
template<int n> int reduce(F (*g)[n],int rows,int cols, int* piv){
 int r=0;
 for(int i=0;i<cols&&r<rows;i++){
  int j=r;while(j<rows&&g[j][i]==0)j++;
  if(j==rows)continue;
  if(piv)piv[r]=i;
  auto iv=F(1)/g[j][i];
  for(int u=i;u<n;u++){swap(g[j][u],g[r][u]);g[r][u]*=iv;}
  for(int k=0;k<rows;k++)if(k!=r&&g[k][i]!=0){
   F c=g[k][i];for(int u=i;u<n;u++)g[k][u]-=c*g[r][u];
  }r++;
 }
 return r;
}
using P=array<F,7>;

map<string,int> counts;
void process(F a,F b,P p,P f);
void line(F a,F b){
 // X=1, Y=t, Z=a+bt+u.
 P f{},g{}; f[1]=1;f[5]+=F(6)*a;f[6]=F(6)*b; g[5]=6;
 int bin5[]={1,5,10,10,5,1},bin4[]={1,4,6,4,1};
 for(int j=0;j<=5;j++)f[j]-=F(6)*F(bin5[j])*pw(a,5-j)*pw(b,j);
 for(int j=0;j<=4;j++)g[j]-=F(30)*F(bin4[j])*pw(a,4-j)*pw(b,j);
 F eq[6][7]={};
 for(int j=0;j<7;j++){
  F t[9]={};
  if(j<4){for(int i=1;i<=6;i++)t[i-1+j]=f[i]*F(i);}
  else for(int i=0;i<=5;i++)t[i+j-4]=-g[i];
  for(int i=8;i>=6;i--){
    F c=t[i]/f[6]; for(int k=0;k<=6;k++)t[i-6+k]-=c*f[k];
  }
  for(int i=0;i<6;i++)eq[i][j]=t[i];
 }
 int piv[6];int r=reduce(eq,6,7,piv);
 counts["line rank "+to_string(r)]++;
 vector<P> basis;
 for(int j=0;j<7;j++)if(find(piv,piv+r,j)==piv+r){
  P p{};p[j]=1;
  for(int i=0;i<r;i++)p[piv[i]]=-eq[i][j];
  basis.push_back(p);
 }
 assert(r>=5);
 process(a,b,basis[0],f);
 if(r==5)for(int t=0;t<q;t++){
  P p=basis[1];for(int i=0;i<7;i++)p[i]+=F(t)*basis[0][i];
  process(a,b,p,f);
 }
}
int main(){
 init();
 // Q has automorphisms diag(1,9,9^-4) and (X,Y,Z)->(Y,Z,7X).
 vector<bool> seen(q*q);
 for(int b=1;b<q;b++)for(int a=0;a<q;a++)if(!seen[a*q+b]){
    F x=-F(a),y=-F(b),z=1;
    for(int i=0;i<3;i++){
      for(int j=0;j<21;j++){
        if(z!=0&&y!=0)seen[(-x/z).v*q+(-y/z).v]=true;
        y=y/F(9);z=z*pw(F(9),4);
      }
      auto t=x;x=y;y=z;z=t/F(7);
    }
    line(a,b);
 }
 assert(counts["line rank 5"]==1 && counts["line rank 6"]==54295);
 assert(counts["nondegenerate W"]==56120 && counts["square W"]==24 && counts["zero W"]==1);
 assert(counts["Macaulay rank 15"]==56099 && counts["Macaulay rank 14"]==21);
 assert(counts["square base"]==0 && counts["remaining"]==0);
 for(auto i:counts)cout<<i.first<<": "<<i.second<<endl;
}
using R=array<F,4>;
R operator+(R a,const R&b){for(int i=0;i<4;i++)a[i]+=b[i];return a;}
R operator*(F a,R b){for(int i=0;i<4;i++)b[i]*=a;return b;}
// In the u=1 chart the basis is (1,x,y,x^2).
// xy=-cx^2-mx-ny-k, y^2=-dx^2-ux-vy-l. Use y(xy)=x(y^2) for x^3.
// Original coordinates are X=x+r*y, Y=y, Z=1+a*X+b*Y.
struct Pencil{
 F a,b,r,c,d,m,n,u,v;
 R rem(F k,F l){
  R one{1},x{0,1},y{0,0,1},x2{0,0,0,1};
  R xy{-k,-m,-n,-c},y2{-l,-u,-v,-d};
  F inv=F(1)/(c*c+d);
  R x3=inv*((-u-c*m)*x2+(m-v-c*n)*xy+n*y2+(-l-c*k)*x+k*y);
  R x2y=-c*x3+-m*x2+-n*xy+-k*x;
  auto X=[&](R t)->R{return t[0]*x+t[1]*x2+t[2]*xy+t[3]*x3;};
  auto Y=[&](R t)->R{return t[0]*y+t[1]*xy+t[2]*y2+t[3]*x2y;};
  auto U=[&](R t)->R{return X(t)+r*Y(t);};
  auto Z=[&](R t)->R{return t+a*X(t)+(a*r+b)*Y(t);};
  R t0=y,t1=Z(one),t2=U(one);
  for(int i=0;i<5;i++){t0=U(t0);t1=Y(t1);t2=Z(t2);}
  return t0+F(6)*t1+(-F(6))*t2;
 }
};
int idx(int i,int j){return (i+j)*(i+j+1)/2+j;}
F inter[10][20];
void interpolate(){
 for(int i=0;i<=3;i++)for(int j=0;i+j<=3;j++){
  int h=idx(i,j);
  for(int k=0;k<=3;k++)for(int m=0;m+k<=3;m++)
   inter[h][idx(k,m)]=pw(F(i),k)*pw(F(j),m);
  inter[h][10+h]=1;
 }
 assert(reduce(inter,10,10,nullptr)==10);
}
void process(F a,F b,P p,P f){
 if(p[4]==0&&p[5]==0&&p[6]==0){counts["zero W"]++;return;}
 if(p[5]*p[5]==F(4)*p[4]*p[6]){
  counts["square W"]++;
  if(p[6]!=0){
   F x=-p[5]/(F(2)*p[6]),s=0;
   for(int j=6;j>=0;j--)s=s*x+f[j];
   if(s==0)counts["square base"]++;
  }
  return;
 }
 counts["nondegenerate W"]++;
 static bool done=false;if(!done){interpolate();done=true;}
 // A shear of the two coordinates, leaving the transverse coordinate fixed,
 // ensures that the coefficient of t^2 in W is nonzero.
 F r=0;
 if(p[6]==0){
   r=1;if(p[4]+p[5]==0)r=2;
   p[3]+=p[2]*r+p[1]*r*r+p[0]*r*r*r;
   p[2]+=F(2)*p[1]*r+F(3)*p[0]*r*r;p[1]+=F(3)*p[0]*r;
   p[6]+=p[4]*r*r+p[5]*r;p[5]+=F(2)*p[4]*r;
   counts["chart changed"]++;
 }
 F h=-F(1)/p[6];for(auto &z:p)z*=h;
 F c=-p[5]/F(2),d=p[4],n=p[3];
 F m=(p[0]+c*n*d+c*c*p[2]-c*p[1])/(c*c+d);
 F v=m-p[2],u=n*d-c*v-p[1];
 assert(m*d-c*u==p[0]&&n*d-u-c*v==p[1]&&m-v==p[2]);
 Pencil P0{a,b,r,c,d,m,n,u,v};
 // Triangular interpolation in (k,l). The two constants have weight two.
 R vals[10],poly[10];
 for(int i=0;i<=3;i++)for(int j=0;i+j<=3;j++)vals[idx(i,j)]=P0.rem(i,j);
 for(int i=0;i<10;i++){
  R z{};
  for(int j=0;j<10;j++)z=z+inter[i][10+j]*vals[j];
  poly[i]=z;
  if(i>=6)for(int l=1;l<4;l++)assert(z[l]==0);
 }
 R check{};for(int i=0;i<=3;i++)for(int j=0;i+j<=3;j++)
  check=check+(pw(F(72),i)*pw(F(154),j))*poly[idx(i,j)];
 assert(P0.rem(72,154)==check);
 // The four polynomials in k,l must vanish simultaneously.
 F mac[22][15]={};int row=0;
 for(int t=0;t<4;t++){
   int e=t?2:3;
   for(int a1=0;a1<=4-e;a1++)for(int b1=0;a1+b1<=4-e;b1++){
     for(int i=0;i<=e;i++)for(int j=0;i+j<=e;j++)mac[row][idx(a1+i,b1+j)]=poly[idx(i,j)][t];
     row++;
   }
 }
 int rank=reduce(mac,row,15,nullptr);
 counts["Macaulay rank "+to_string(rank)]++;
 bool unit=mac[0][0]==1;for(int i=1;i<15;i++)if(mac[0][i]!=0)unit=false;
 if(!unit){
  counts["remaining"]++;
  if(counts["remaining"]<=16)cout<<"remaining "<<a.v<<" "<<b.v<<" "<<c.v<<" "<<d.v<<" "<<r.v<<endl;
 }
}
