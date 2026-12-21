// Second check: F_43[i], i^2=-1. No cyclic permutation for charts Z=aX+bY,b!=0.
// Build F'H-GW=FJ without taking a polynomial remainder, then
// reduce the sextic symbolically over the two unspecified coefficients.
// Compile with g++ -std=c++17 -O3 independent.cpp -o check && ./check
#ifdef NDEBUG
#error "Assertions are part of the certificate"
#endif
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdio>
#include <map>
#include <vector>
using namespace std;
constexpr int Q=43*43;
using e=unsigned short;
static e plusF[Q][Q],timesF[Q][Q],negative[Q],inverse[Q];
struct Z{
 e val;
 Z(int v=0):val(v){}
 Z operator+(Z y)const{return plusF[val][y.val];}
 Z operator*(Z y)const{return timesF[val][y.val];}
 Z operator-()const{return negative[val];}
 Z operator-(Z y)const{return *this+(-y);}
 Z operator/(Z y)const{assert(y.val);return *this*Z(inverse[y.val]);}
 bool operator==(Z y)const{return val==y.val;}
 bool operator!=(Z y)const{return val!=y.val;}
 void operator+=(Z y){*this=*this+y;}
 void operator-=(Z y){*this=*this-y;}
};
void init(){
 for(int a=0;a<Q;a++){
  for(int b=0;b<Q;b++){
   Z x=a,y=b;
   plusF[a][b]=(a%43+b%43)%43+43*((a/43+b/43)%43);
   timesF[a][b]=(a%43*(b%43)-a/43*(b/43)+43*43)%43+43*((a%43*(b/43)+b%43*(a/43))%43);
   if(x+y==0)negative[a]=b;
   if(x*y==1)inverse[a]=b;
  }
  assert(!a||inverse[a]);
 }
}
template<int n> struct Space{
 Z rows[n][n]{};
 bool used[n]{};
 int rank=0;
 void put(Z *w){
  for(int i=0;i<n;i++)if(w[i]!=0){
   if(used[i]){
    Z s=w[i];
    for(int j=i;j<n;j++)w[j]-=s*rows[i][j];
   }else{
    rank++;used[i]=true;
    for(int j=i;j<n;j++)rows[i][j]=w[j]/w[i];
    return;
   }
  }
 }
 void solve(Z *v){
  for(int i=n-1;i>=0;i--)if(used[i]){
   v[i]=0;
   for(int j=i+1;j<n;j++)v[i]-=v[j]*rows[i][j];
  }
 }
};
template<int n> void invert(Z a[n][2*n]){
 for(int i=0;i<n;i++){
  int r=i;while(r<n&&a[r][i]==0)r++;assert(r<n);
  for(int j=i;j<2*n;j++)swap(a[r][j],a[i][j]);
  Z b=Z(1)/a[i][i];for(int j=i;j<2*n;j++)a[i][j]=b*a[i][j];
  for(int k=0;k<n;k++)if(k!=i&&a[k][i]!=0){
   Z s=a[k][i];for(int j=i;j<2*n;j++)a[k][j]-=s*a[i][j];
  }
 }
}
int id(int a,int b){return (a+b)*(a+b+1)/2+b;}
int countRank[11],zeroW,squareW,regular,countMac[16];
void test(Z a,Z b,Z *s,Z *F){
 // Unknowns W0,W1,W2,H0..3,J0..2 in ascending affine t.
 Z d0=s[0],d1=s[1]/Z(2),d2=s[2];
 if(d0==0&&d1==0&&d2==0){zeroW++;return;}
 if(d0*d2==d1*d1){
  squareW++;
  Z x=d2,y=-d1;
  if(x==0)y=1;
  Z power=1,result=F[0];
  for(int j=1;j<=6;j++){power=power*y;result=result*x+power*F[j];}
  assert(result!=0);
  return;
 }
 regular++;
 // Find binary quadrics A,B with W=B A'-A B'.
 Z P[3][3]={{0,-d0,-d1},{d0,0,-d2},{d1,d2,0}};
 int i=0,j=1;
 if(!P[0][1].val){j=2;if(!P[0][2].val)i=1;}
 Z C[2][3],L[2][2];
 for(int k=0;k<=2;k++){C[0][k]=P[k][j]/P[i][j];C[1][k]=P[i][k];}
 // Rows of J are cubic coefficients of xB, yB, -xA, -yA.
 Z J[4][8]={};
 for(int k=0;k<4;k++){
  J[k][k+4]=1;
  for(int l=0;l<3;l++)J[k][l+k%2]=k<2?C[1][l]:-C[0][l];
 }
 invert<4>(J);
 for(int k=0;k<4;k++)for(int l=0;l<4;l++)
  L[k/2][k%2]+=s[3+l]*J[l][4+k];
 for(int h=0;h<4;h++){
  Z v=0;
  for(int l=0;l<2;l++)if(h>=l&&h<=2+l)v+=C[1][h-l]*L[0][l]-C[0][h-l]*L[1][l];
  assert(v==s[3+h]);
 }
 // Akl[D][j][index]: coefficient of x^(D-j)y^j as polynomial in k,l.
 Z Akl[7][7][10]={};
 int bin[6][6]={{1}};
 for(int u=1;u<=5;u++)for(int v=0;v<=u;v++)bin[u][v]=(v?bin[u-1][v-1]:0)+bin[u-1][v];
 Z ap[6]={1},bp[6]={1};
 for(int u=1;u<=5;u++){ap[u]=ap[u-1]*a;bp[u]=bp[u-1]*b;}
 for(int D=0;D<=5;D++)for(int j0=0;j0<=D;j0++)
  Akl[D+1][j0][0]-=Z(6*bin[5][D]*bin[D][j0]%43)*ap[D-j0]*bp[j0];
 Akl[6][1][0]+=1;Akl[5][5][0]+=6;Akl[6][5][0]+=Z(6)*a;Akl[6][6][0]+=Z(6)*b;
 // For each cubic, solve via J^{-1} and replace by lower terms of A and B.
 for(int D=6;D>=3;D--)for(int j0=0;j0<=D;j0++){
  int v=min(3,j0);
  for(int h=0;h<4;h++){
   int w=(1-h/2),y=j0-v+h%2;
   Z c=(w?Z(1):Z(42))*J[v][4+h];
   for(int i1=0;i1<=(6-D)/2;i1++)for(int j1=0;i1+j1<=(6-D)/2;j1++){
    Z z=c*Akl[D][j0][id(i1,j1)];
    Akl[D-1][y][id(i1,j1)]-=z*L[w][0];
    Akl[D-1][y+1][id(i1,j1)]-=z*L[w][1];
    Akl[D-2][y][id(i1+1-w,j1+w)]-=z;
   }
  }
 }
 // Pivot on the two independent leading columns of the quadrics.
 int rest=3-i-j;
 Z det=C[0][i]*C[1][j]-C[0][j]*C[1][i];
 for(int a1=0;a1<=2;a1++)for(int b1=0;b1+a1<=2;b1++){
  int u=id(a1,b1);
  Z ci=Akl[2][i][u],cj=Akl[2][j][u];
  Z mul[2]={(ci*C[1][j]-cj*C[1][i])/det,(cj*C[0][i]-ci*C[0][j])/det};
  for(int w=0;w<2;w++){
   Akl[2][rest][u]-=mul[w]*C[w][rest];
   for(int k=0;k<2;k++)Akl[1][k][u]-=mul[w]*L[w][k];
   Akl[0][0][id(a1+1-w,b1+w)]-=mul[w];
  }
 }
 Z* eq[]={Akl[0][0],Akl[1][0],Akl[1][1],Akl[2][rest]};
 Space<15> space{};
 for(int k=3;k>=0;k--){
  int D=k?2:3;
  for(int r=0;r+D<=4;r++)for(int s=0;r+s+D<=4;s++){
   Z row[15]={};
   for(int w=0;w<=D;w++)for(int t=0;w+t<=D;t++)row[14-id(w+r,t+s)]=eq[k][id(w,t)];
   space.put(row);
  }
 }
 assert(space.used[14]); // constant unit is the last pivot
 countMac[space.rank]++;
}
void line(Z a,Z b){
 Z F[7]={},G[6]={};
 // Obtain F and G by elementary polynomial multiplication.
 Z v[6]={1};
 for(int r=1;r<=5;r++){
  for(int i=r;i>0;i--)v[i]=v[i]*a+v[i-1]*b;
  v[0]=v[0]*a;
  if(r==4)for(int i=0;i<=4;i++)G[i]=Z(13)*v[i];
 }
 for(int i=0;i<=5;i++)F[i]=-Z(6)*v[i];
 F[1]+=1;F[5]+=Z(6)*a;F[6]+=Z(6)*b;G[5]+=6;
 Space<10> ker{};
 for(int i=0;i<=8;i++){
  Z row[10]={};
  for(int j=0;j<3;j++){
   if(i>=j&&i-j<6)row[j]=-G[i-j];
   if(i>=j&&i-j<=6)row[7+j]=-F[i-j];
  }
  for(int j=0;j<4;j++)if(i>=j&&i-j<6)row[3+j]=Z(i-j+1)*F[i-j+1];
  ker.put(row);
 }
 countRank[ker.rank]++;
 vector<int> free;
 for(int i=0;i<10;i++)if(!ker.used[i])free.push_back(i);
 assert(free.size()==1||free.size()==2);
 Z s[10]={};s[free[0]]=1;ker.solve(s);test(a,b,s,F);
 if(free.size()==2)for(int t=0;t<Q;t++){
  s[free[0]]=t;s[free[1]]=1;ker.solve(s);test(a,b,s,F);
 }
}
int main(){
 init();
 // b modulo the 21 squares in F_43^*. All a, no cyclic permutation here.
 bool skip[Q]={};int orbits=0;
 for(int b=1;b<Q;b++)if(!skip[b]){
  orbits++;
  for(int t=1;t<=21;t++)skip[(Z(b)*Z(t)*Z(t)).val]=true;
  for(int a=0;a<Q;a++)line(a,b);
 }
 assert(orbits==88);
 assert(countRank[9]==162709&&countRank[8]==3);
 assert(zeroW==3&&squareW==72&&regular==168184);
 assert(countMac[14]==63&&countMac[15]==168121);
 printf("lines %d, kernels of dimension 1 and 2: %d %d\n",orbits*Q,countRank[9],countRank[8]);
 printf("zero W %d, double root away from F %d, regular %d\n",zeroW,squareW,regular);
 for(int r=0;r<16;r++)if(countMac[r])printf("rank %d: %d\n",r,countMac[r]);
 puts("all regular candidates excluded by an explicit constant pivot");
}
