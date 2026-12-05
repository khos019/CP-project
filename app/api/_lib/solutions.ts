/* Reference solutions for the duel bot. SERVER ONLY.
 *
 * This file must never be imported from anywhere under app/ui. The same rule
 * app/api/judge/tests.ts already follows for hidden test data, and for the same
 * reason: anything the browser bundle can reach, a learner can read. There is a
 * test (tests/solutions-are-server-only.test.mjs) that fails the build if the
 * marker below ever appears in dist/client.
 *
 * MARKER: ALGOYOL_SERVER_ONLY_SOLUTIONS
 *
 * Two kinds of source per problem:
 *
 *   solution — a correct reference implementation.
 *   wrong    — a *realistic* near miss. Not gibberish and not an empty main:
 *              a 32-bit overflow, a truncating division, a greedy that ignores
 *              a case, a sqrt() that loses precision at 1e18. These are the
 *              mistakes people actually make, which is what makes a bot's
 *              WRONG_ANSWER look like a player having a bad round rather than
 *              a machine pretending.
 *
 * Nothing here is ever returned to a client. The bot submits it to the same
 * judge a human uses and the duel only ever learns the verdict.
 */

export type ProblemSolutions = { solution: string; wrong: string[] };

const cpp = (body: string) => `#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n${body}\nreturn 0;}\n`;

export const solutions: Record<string, ProblemSolutions> = {
  // ---------------------------------------------------------------- 800
  "sum-two": {
    solution: cpp(`long long a,b;cin>>a>>b;cout<<a+b<<"\\n";`),
    // A typo that compiles: the operator nobody proof-reads.
    wrong: [cpp(`long long a,b;cin>>a>>b;cout<<a-b<<"\\n";`)],
  },
  "array-reverse": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
for(int i=n-1;i>=0;--i)cout<<a[i]<<(i?" ":"\\n");`),
    // Read it, print it, forget to turn it around.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`)],
  },
  "count-parity": {
    solution: cpp(`int n;cin>>n;long long e=0,o=0,x;while(n--){cin>>x;if(x%2==0)e++;else o++;}
cout<<e<<" "<<o<<"\\n";`),
    // x % 2 == 1 is false for negative odd numbers in C++.
    wrong: [cpp(`int n;cin>>n;long long e=0,o=0,x;while(n--){cin>>x;if(x%2==1)o++;else e++;}
cout<<e<<" "<<o<<"\\n";`)],
  },
  "digit-sum": {
    solution: cpp(`string s;cin>>s;long long t=0;for(char c:s)t+=c-'0';cout<<t<<"\\n";`),
    // Reading an 18-digit number into an int.
    wrong: [cpp(`int n;cin>>n;long long t=0;while(n>0){t+=n%10;n/=10;}cout<<t<<"\\n";`)],
  },
  "vowel-count": {
    solution: cpp(`string s;cin>>s;long long c=0;for(char ch:s)if(strchr("aeiou",ch))c++;cout<<c<<"\\n";`),
    // y is not a vowel here.
    wrong: [cpp(`string s;cin>>s;long long c=0;for(char ch:s)if(strchr("aeiouy",ch))c++;cout<<c<<"\\n";`)],
  },
  "range-spread": {
    solution: cpp(`int n;cin>>n;long long x,mn=LLONG_MAX,mx=LLONG_MIN;while(n--){cin>>x;mn=min(mn,x);mx=max(mx,x);}
cout<<mx-mn<<"\\n";`),
    // Answered a different question.
    wrong: [cpp(`int n;cin>>n;long long x,mx=LLONG_MIN;while(n--){cin>>x;mx=max(mx,x);}cout<<mx<<"\\n";`)],
  },
  "temperature-average": {
    solution: cpp(`int n;cin>>n;long long s=0,x;for(int i=0;i<n;++i){cin>>x;s+=x;}
long long q=s/n;if(s%n!=0&&((s<0)!=(n<0)))--q;cout<<q<<"\\n";`),
    // Integer division truncates toward zero; the statement wants a floor.
    wrong: [cpp(`int n;cin>>n;long long s=0,x;for(int i=0;i<n;++i){cin>>x;s+=x;}cout<<s/n<<"\\n";`)],
  },
  "multiples-sum": {
    solution: cpp(`long long n;cin>>n;long long t=0;for(long long i=1;i<n;++i)if(i%3==0||i%5==0)t+=i;cout<<t<<"\\n";`),
    // Off by one at the boundary: "below n" is not "up to n".
    wrong: [cpp(`long long n;cin>>n;long long t=0;for(long long i=1;i<=n;++i)if(i%3==0||i%5==0)t+=i;cout<<t<<"\\n";`)],
  },

  // ---------------------------------------------------------------- 900
  "gcd-lcm": {
    solution: cpp(`long long a,b;cin>>a>>b;long long g=gcd(a,b);cout<<g<<" "<<a/g*b<<"\\n";`),
    // Both numbers are right, in the wrong order.
    wrong: [cpp(`long long a,b;cin>>a>>b;long long g=gcd(a,b);cout<<a/g*b<<" "<<g<<"\\n";`)],
  },
  "palindrome-word": {
    solution: cpp(`string s;cin>>s;string r=s;reverse(r.begin(),r.end());cout<<(s==r?"YES":"NO")<<"\\n";`),
    // Compares only the first half against itself.
    wrong: [cpp(`string s;cin>>s;bool ok=true;for(size_t i=0;i<s.size()/2;++i)if(s[i]!=s[i+1])ok=false;
cout<<(ok?"YES":"NO")<<"\\n";`)],
  },
  "power-of-two": {
    solution: cpp(`unsigned long long n;cin>>n;cout<<((n&&(n&(n-1))==0)?"YES":"NO")<<"\\n";`),
    // Even is not the same as a power of two.
    wrong: [cpp(`unsigned long long n;cin>>n;cout<<((n%2==0)?"YES":"NO")<<"\\n";`)],
  },
  "running-max": {
    solution: cpp(`int n;cin>>n;long long x,mx=LLONG_MIN;for(int i=0;i<n;++i){cin>>x;mx=max(mx,x);cout<<mx<<(i+1<n?" ":"\\n");}`),
    // Starts the running maximum at zero, so negatives never win.
    wrong: [cpp(`int n;cin>>n;long long x,mx=0;for(int i=0;i<n;++i){cin>>x;mx=max(mx,x);cout<<mx<<(i+1<n?" ":"\\n");}`)],
  },
  "second-largest": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());a.erase(unique(a.begin(),a.end()),a.end());
if(a.size()<2)cout<<-1<<"\\n";else cout<<a[a.size()-2]<<"\\n";`),
    // "Second largest" is not "the second element from the end".
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
if(n<2)cout<<-1<<"\\n";else cout<<a[n-2]<<"\\n";`)],
  },
  "factorial-mod": {
    solution: cpp(`long long n;cin>>n;const long long M=1000000007;long long r=1;
for(long long i=2;i<=n;++i)r=r*i%M;cout<<r<<"\\n";`),
    // Forgets the modulus entirely.
    wrong: [cpp(`long long n;cin>>n;long long r=1;for(long long i=2;i<=n;++i)r=r*i;cout<<r<<"\\n";`)],
  },

  // --------------------------------------------------------------- 1000
  "anagram-check": {
    solution: cpp(`string a,b;cin>>a>>b;sort(a.begin(),a.end());sort(b.begin(),b.end());
cout<<(a==b?"YES":"NO")<<"\\n";`),
    // Same length is not the same multiset.
    wrong: [cpp(`string a,b;cin>>a>>b;cout<<(a.size()==b.size()?"YES":"NO")<<"\\n";`)],
  },
  "bit-count": {
    solution: cpp(`unsigned long long n;cin>>n;cout<<__builtin_popcountll(n)<<"\\n";`),
    // popcount on 32 bits loses the top half.
    wrong: [cpp(`unsigned long long n;cin>>n;cout<<__builtin_popcount((unsigned)n)<<"\\n";`)],
  },
  "count-distinct": {
    solution: cpp(`int n;cin>>n;set<long long>s;long long x;while(n--){cin>>x;s.insert(x);}cout<<s.size()<<"\\n";`),
    // Only removes neighbouring duplicates, without sorting first.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
cout<<(int)(unique(a.begin(),a.end())-a.begin())<<"\\n";`)],
  },
  "word-count": {
    solution: cpp(`string w;long long c=0;while(cin>>w)c++;cout<<c<<"\\n";`),
    // Counts separators, so runs of spaces inflate the answer.
    wrong: [cpp(`string line;getline(cin,line);long long c=line.empty()?0:1;
for(char ch:line)if(ch==' ')c++;cout<<c<<"\\n";`)],
  },
  "char-frequency": {
    solution: cpp(`string s;cin>>s;int f[256]={0};for(unsigned char c:s)f[c]++;
int best=-1;char ch='a';for(int c=0;c<256;++c)if(f[c]>best){best=f[c];ch=(char)c;}
cout<<ch<<"\\n";`),
    // Ties go to the largest character instead of the smallest.
    wrong: [cpp(`string s;cin>>s;int f[256]={0};for(unsigned char c:s)f[c]++;
int best=-1;char ch='a';for(int c=0;c<256;++c)if(f[c]>=best){best=f[c];ch=(char)c;}
cout<<ch<<"\\n";`)],
  },

  // --------------------------------------------------------------- 1100+
  "balanced-brackets": {
    solution: cpp(`string s;cin>>s;vector<char>st;bool ok=true;
for(char c:s){if(c=='('||c=='['||c=='{')st.push_back(c);
else{if(st.empty()){ok=false;break;}char t=st.back();st.pop_back();
if((c==')'&&t!='(')||(c==']'&&t!='[')||(c=='}'&&t!='{')){ok=false;break;}}}
cout<<((ok&&st.empty())?"YES":"NO")<<"\\n";`),
    // Counting depth without matching types accepts "([)]".
    wrong: [cpp(`string s;cin>>s;int d=0;bool ok=true;
for(char c:s){if(c=='('||c=='['||c=='{')d++;else{d--;if(d<0){ok=false;break;}}}
cout<<((ok&&d==0)?"YES":"NO")<<"\\n";`)],
  },
  "max-subarray": {
    solution: cpp(`int n;cin>>n;long long best=LLONG_MIN,cur=0,x;
for(int i=0;i<n;++i){cin>>x;cur=max(x,cur+x);best=max(best,cur);}cout<<best<<"\\n";`),
    // Starting the best at zero silently assumes an empty subarray is allowed.
    wrong: [cpp(`int n;cin>>n;long long best=0,cur=0,x;
for(int i=0;i<n;++i){cin>>x;cur=max(0LL,cur+x);best=max(best,cur);}cout<<best<<"\\n";`)],
  },
  "window-sum": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long cur=0;for(long long i=0;i<k;++i)cur+=a[i];long long best=cur;
for(long long i=k;i<n;++i){cur+=a[i]-a[i-k];best=max(best,cur);}cout<<best<<"\\n";`),
    // Same zero-initialised maximum, same failure on all-negative input.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long cur=0,best=0;for(long long i=0;i<k;++i)cur+=a[i];best=max(best,cur);
for(long long i=k;i<n;++i){cur+=a[i]-a[i-k];best=max(best,cur);}cout<<best<<"\\n";`)],
  },
  "first-not-less": {
    solution: cpp(`long long n,x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;
auto it=lower_bound(a.begin(),a.end(),x);
cout<<(it==a.end()?-1:(int)(it-a.begin())+1)<<"\\n";`),
    // Zero-indexed answer where the statement asks for a position.
    wrong: [cpp(`long long n,x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;
auto it=lower_bound(a.begin(),a.end(),x);
cout<<(it==a.end()?-1:(int)(it-a.begin()))<<"\\n";`)],
  },
  "kth-largest": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.rbegin(),a.rend());cout<<a[k-1]<<"\\n";`),
    // Off by one: k-th largest read as an index rather than a rank.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.rbegin(),a.rend());cout<<a[min(k,n-1)]<<"\\n";`)],
  },
  "binary-search-sqrt": {
    solution: cpp(`unsigned long long n;cin>>n;unsigned long long lo=0,hi=2000000000ULL;
while(lo<hi){unsigned long long m=lo+(hi-lo+1)/2;if(m<=n/max(m,1ULL))lo=m;else hi=m-1;}
cout<<lo<<"\\n";`),
    // sqrt() on a double runs out of mantissa around 1e18.
    wrong: [cpp(`unsigned long long n;cin>>n;cout<<(unsigned long long)sqrt((double)n)<<"\\n";`)],
  },
  "rotate-array": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
k%=n;rotate(a.begin(),a.begin()+(n-k)%n,a.end());
for(long long i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`),
    // Rotates the wrong way.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
k%=n;rotate(a.begin(),a.begin()+k,a.end());
for(long long i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`)],
  },
  "prime-count": {
    solution: cpp(`long long n;cin>>n;if(n<2){cout<<0<<"\\n";return 0;}
vector<char>c(n+1,0);long long cnt=0;
for(long long i=2;i<=n;++i){if(!c[i]){cnt++;for(long long j=i*i;j<=n;j+=i)c[j]=1;}}
cout<<cnt<<"\\n";`),
    // Counts 1 as a prime — the oldest mistake in the subject.
    wrong: [cpp(`long long n;cin>>n;long long cnt=0;
for(long long i=1;i<=n;++i){bool p=true;for(long long d=2;d*d<=i;++d)if(i%d==0){p=false;break;}
if(p)cnt++;}cout<<cnt<<"\\n";`)],
  },
  "fast-power": {
    solution: cpp(`long long a,b,m;cin>>a>>b>>m;long long r=1%m;a%=m;
while(b){if(b&1)r=(__int128)r*a%m;a=(__int128)a*a%m;b>>=1;}cout<<r<<"\\n";`),
    // Multiplies b times instead of squaring — the right answer, far too late.
    wrong: [cpp(`long long a,b,m;cin>>a>>b>>m;long long r=1%m;a%=m;
for(long long i=0;i<b;++i)r=r*a%m;cout<<r<<"\\n";`)],
  },
  "stairs-ways": {
    solution: cpp(`long long n;cin>>n;const long long M=1000000007;long long a=1,b=1;
for(long long i=2;i<=n;++i){long long c=(a+b)%M;a=b;b=c;}cout<<b<<"\\n";`),
    // Fibonacci without the modulus overflows long before 1e6.
    wrong: [cpp(`long long n;cin>>n;long long a=1,b=1;
for(long long i=2;i<=n;++i){long long c=a+b;a=b;b=c;}cout<<b<<"\\n";`)],
  },
  "collatz-steps": {
    solution: cpp(`long long n;cin>>n;long long s=0;while(n!=1){n=(n%2==0)?n/2:3*n+1;s++;}cout<<s<<"\\n";`),
    // Counts the starting value as a step.
    wrong: [cpp(`long long n;cin>>n;long long s=1;while(n!=1){n=(n%2==0)?n/2:3*n+1;s++;}cout<<s<<"\\n";`)],
  },
  // --------------------------------------------------------------- 1100
  "caesar-shift": {
    solution: cpp(`string s;long long k;cin>>s>>k;k%=26;
for(char&c:s)c='a'+(char)((c-'a'+k)%26);cout<<s<<"\\n";`),
    // Shifts the wrong way down the alphabet.
    wrong: [cpp(`string s;long long k;cin>>s>>k;k%=26;
for(char&c:s)c='a'+(char)((c-'a'-k+26)%26);cout<<s<<"\\n";`)],
  },
  "diagonal-sum": {
    solution: cpp(`int n;cin>>n;vector<vector<long long>>a(n,vector<long long>(n));
for(auto&r:a)for(auto&x:r)cin>>x;long long d1=0,d2=0;
for(int i=0;i<n;++i){d1+=a[i][i];d2+=a[i][n-1-i];}cout<<d1<<" "<<d2<<"\\n";`),
    // Off by one on the anti-diagonal.
    wrong: [cpp(`int n;cin>>n;vector<vector<long long>>a(n,vector<long long>(n));
for(auto&r:a)for(auto&x:r)cin>>x;long long d1=0,d2=0;
for(int i=0;i<n;++i){d1+=a[i][i];d2+=a[i][max(0,n-i-2)];}cout<<d1<<" "<<d2<<"\\n";`)],
  },
  "frequency-mode": {
    solution: cpp(`int n;cin>>n;map<long long,long long>f;long long x;
while(n--){cin>>x;f[x]++;}long long best=-1,val=0;
for(auto&p:f)if(p.second>best){best=p.second;val=p.first;}cout<<val<<"\\n";`),
    // Ties go to whichever value was met first rather than the smallest.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
map<long long,long long>f;for(auto x:a)f[x]++;long long best=-1,val=0;
for(auto x:a)if(f[x]>best){best=f[x];val=x;}cout<<val<<"\\n";`)],
  },
  "sum-of-squares": {
    solution: cpp(`long long n;cin>>n;const long long M=1000000007;
auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};
long long a=n%M,b=(n+1)%M,c=(2*(n%M)+1)%M;
cout<<a*b%M*c%M*pw(6,M-2)%M<<"\\n";`),
    // Loops to n, which is fine at 100 and hopeless at 1e18.
    wrong: [cpp(`long long n;cin>>n;const long long M=1000000007;long long s=0;
for(long long i=1;i<=n;++i)s=(s+i%M*(i%M))%M;cout<<s<<"\\n";`)],
  },

  // --------------------------------------------------------------- 1200
  "count-divisors": {
    solution: cpp(`long long n;cin>>n;long long c=0;
for(long long d=1;d*d<=n;++d)if(n%d==0){c+=2;if(d*d==n)c--;}cout<<c<<"\\n";`),
    // Walks every candidate up to n instead of stopping at the square root.
    wrong: [cpp(`long long n;cin>>n;long long c=0;
for(long long d=1;d<=n;++d)if(n%d==0)c++;cout<<c<<"\\n";`)],
  },
  "longest-equal-run": {
    solution: cpp(`int n;cin>>n;long long x,prev=0;int best=0,cur=0;
for(int i=0;i<n;++i){cin>>x;if(i&&x==prev)cur++;else cur=1;prev=x;best=max(best,cur);}
cout<<best<<"\\n";`),
    // Counts the breaks between runs rather than the runs.
    wrong: [cpp(`int n;cin>>n;long long x,prev=0;int best=0,cur=0;
for(int i=0;i<n;++i){cin>>x;if(i&&x==prev)cur++;else cur=0;prev=x;best=max(best,cur);}
cout<<best<<"\\n";`)],
  },
  "matrix-transpose": {
    solution: cpp(`int r,c;cin>>r>>c;vector<vector<long long>>a(r,vector<long long>(c));
for(auto&row:a)for(auto&x:row)cin>>x;
for(int j=0;j<c;++j){for(int i=0;i<r;++i)cout<<a[i][j]<<(i+1<r?" ":"\\n");}`),
    // Assumes the matrix is square.
    wrong: [cpp(`int r,c;cin>>r>>c;vector<vector<long long>>a(r,vector<long long>(c));
for(auto&row:a)for(auto&x:row)cin>>x;
for(int j=0;j<min(r,c);++j){for(int i=0;i<min(r,c);++i)cout<<a[i][j]<<(i+1<min(r,c)?" ":"\\n");}`)],
  },
  "perfect-number": {
    solution: cpp(`long long n;cin>>n;if(n<2){cout<<"NO\\n";return 0;}long long s=1;
for(long long d=2;d*d<=n;++d)if(n%d==0){s+=d;if(d!=n/d)s+=n/d;}
cout<<(s==n?"YES":"NO")<<"\\n";`),
    // Counts n among its own proper divisors.
    wrong: [cpp(`long long n;cin>>n;long long s=0;
for(long long d=1;d*d<=n;++d)if(n%d==0){s+=d;if(d!=n/d)s+=n/d;}
cout<<(s==n?"YES":"NO")<<"\\n";`)],
  },
  "prefix-queries": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>p(n+1,0);
for(int i=1;i<=n;++i){long long x;cin>>x;p[i]=p[i-1]+x;}
while(q--){int l,r;cin>>l>>r;cout<<p[r]-p[l-1]<<"\\n";}`),
    // Off by one: drops the first element of every range.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>p(n+1,0);
for(int i=1;i<=n;++i){long long x;cin>>x;p[i]=p[i-1]+x;}
while(q--){int l,r;cin>>l>>r;cout<<p[r]-p[l]<<"\\n";}`)],
  },
  "remove-duplicates-sorted": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
a.erase(unique(a.begin(),a.end()),a.end());
for(size_t i=0;i<a.size();++i)cout<<a[i]<<(i+1<a.size()?" ":"\\n");`),
    // Compares against the first element instead of the previous one.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>o;
for(int i=0;i<n;++i)if(i==0||a[i]!=a[0])o.push_back(a[i]);
for(size_t i=0;i<o.size();++i)cout<<o[i]<<(i+1<o.size()?" ":"\\n");`)],
  },
  "run-length": {
    solution: cpp(`string s;cin>>s;for(size_t i=0;i<s.size();){size_t j=i;
while(j<s.size()&&s[j]==s[i])j++;cout<<s[i]<<(j-i);i=j;}cout<<"\\n";`),
    // Count first, character second.
    wrong: [cpp(`string s;cin>>s;for(size_t i=0;i<s.size();){size_t j=i;
while(j<s.size()&&s[j]==s[i])j++;cout<<(j-i)<<s[i];i=j;}cout<<"\\n";`)],
  },

  // --------------------------------------------------------------- 1300
  "bracket-depth": {
    solution: cpp(`string s;cin>>s;int d=0,best=0;
for(char c:s){if(c=='(')d++;else d--;best=max(best,d);}cout<<best<<"\\n";`),
    // Reports where the depth ended, not how deep it went.
    wrong: [cpp(`string s;cin>>s;int d=0;for(char c:s){if(c=='(')d++;else d--;}cout<<d<<"\\n";`)],
  },
  "count-sort-range": {
    solution: cpp(`int n;cin>>n;vector<int>f(101,0);int x;
while(n--){cin>>x;f[x]++;}bool first=true;
for(int v=0;v<=100;++v)for(int i=0;i<f[v];++i){if(!first)cout<<" ";cout<<v;first=false;}
cout<<"\\n";`),
    // Stops at 99, so the largest value disappears.
    wrong: [cpp(`int n;cin>>n;vector<int>f(101,0);int x;
while(n--){cin>>x;f[x]++;}bool first=true;
for(int v=0;v<100;++v)for(int i=0;i<f[v];++i){if(!first)cout<<" ";cout<<v;first=false;}
cout<<"\\n";`)],
  },
  "fibonacci-mod": {
    solution: cpp(`long long n;cin>>n;const long long M=1000000007;long long a=1,b=1;
if(n<=2){cout<<1<<"\\n";return 0;}
for(long long i=3;i<=n;++i){long long c=(a+b)%M;a=b;b=c;}cout<<b<<"\\n";`),
    // No modulus, so it overflows long before 1e6.
    wrong: [cpp(`long long n;cin>>n;long long a=1,b=1;
if(n<=2){cout<<1<<"\\n";return 0;}
for(long long i=3;i<=n;++i){long long c=a+b;a=b;b=c;}cout<<b<<"\\n";`)],
  },
  "matrix-spiral": {
    solution: cpp(`int r,c;cin>>r>>c;vector<vector<long long>>a(r,vector<long long>(c));
for(auto&row:a)for(auto&x:row)cin>>x;
int top=0,bot=r-1,left=0,right=c-1;vector<long long>out;
while(top<=bot&&left<=right){
 for(int j=left;j<=right;++j)out.push_back(a[top][j]);top++;
 for(int i=top;i<=bot;++i)out.push_back(a[i][right]);right--;
 if(top<=bot){for(int j=right;j>=left;--j)out.push_back(a[bot][j]);bot--;}
 if(left<=right){for(int i=bot;i>=top;--i)out.push_back(a[i][left]);left++;}}
for(size_t i=0;i<out.size();++i)cout<<out[i]<<(i+1<out.size()?" ":"\\n");`),
    // Drops the guards, so a single remaining row is walked twice.
    wrong: [cpp(`int r,c;cin>>r>>c;vector<vector<long long>>a(r,vector<long long>(c));
for(auto&row:a)for(auto&x:row)cin>>x;
int top=0,bot=r-1,left=0,right=c-1;vector<long long>out;
while(top<=bot&&left<=right){
 for(int j=left;j<=right;++j)out.push_back(a[top][j]);top++;
 for(int i=top;i<=bot;++i)out.push_back(a[i][right]);right--;
 for(int j=right;j>=left;--j)out.push_back(a[bot][j]);bot--;
 for(int i=bot;i>=top;--i)out.push_back(a[i][left]);left++;}
for(size_t i=0;i<out.size();++i)cout<<out[i]<<(i+1<out.size()?" ":"\\n");`)],
  },
  "pair-sum-count": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;for(long long i=0;i<n;++i)for(long long j=i+1;j<n;++j)if(a[i]+a[j]==k)c++;
cout<<c<<"\\n";`),
    // Counts each pair in both directions.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;for(long long i=0;i<n;++i)for(long long j=0;j<n;++j)if(i!=j&&a[i]+a[j]==k)c++;
cout<<c<<"\\n";`)],
  },
  "queue-simulation": {
    solution: cpp(`int q;cin>>q;queue<long long>Q;
while(q--){int t;cin>>t;if(t==1){long long x;cin>>x;Q.push(x);}
else{if(Q.empty())cout<<-1<<"\\n";else{cout<<Q.front()<<"\\n";Q.pop();}}}`),
    // A stack is not a queue.
    wrong: [cpp(`int q;cin>>q;vector<long long>S;
while(q--){int t;cin>>t;if(t==1){long long x;cin>>x;S.push_back(x);}
else{if(S.empty())cout<<-1<<"\\n";else{cout<<S.back()<<"\\n";S.pop_back();}}}`)],
  },
  "triangle-area": {
    solution: cpp(`long long x1,y1,x2,y2,x3,y3;cin>>x1>>y1>>x2>>y2>>x3>>y3;
long long cr=(x2-x1)*(y3-y1)-(y2-y1)*(x3-x1);cout<<llabs(cr)<<"\\n";`),
    // Signed area: negative whenever the points wind the other way.
    wrong: [cpp(`long long x1,y1,x2,y2,x3,y3;cin>>x1>>y1>>x2>>y2>>x3>>y3;
cout<<((x2-x1)*(y3-y1)-(y2-y1)*(x3-x1))<<"\\n";`)],
  },
  "xor-range": {
    solution: cpp(`unsigned long long n;cin>>n;unsigned long long r;
switch(n%4){case 0:r=n;break;case 1:r=1;break;case 2:r=n+1;break;default:r=0;}
cout<<r<<"\\n";`),
    // Loops the whole range, which is fine at 7 and impossible at 1e18.
    wrong: [cpp(`unsigned long long n;cin>>n;unsigned long long r=0;
for(unsigned long long i=1;i<=n;++i)r^=i;cout<<r<<"\\n";`)],
  },

  // --------------------------------------------------------------- 1400
  "components-count": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>p(n+1);iota(p.begin(),p.end(),0);
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
int c=n;while(m--){int a,b;cin>>a>>b;int ra=f(a),rb=f(b);if(ra!=rb){p[ra]=rb;c--;}}
cout<<c<<"\\n";`),
    // Classic 1-indexing slip: the unused slot 0 is counted as a component.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>p(n+1);iota(p.begin(),p.end(),0);
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
while(m--){int a,b;cin>>a>>b;int ra=f(a),rb=f(b);if(ra!=rb)p[ra]=rb;}
int c=0;for(int v=0;v<=n;++v)if(f(v)==v)c++;cout<<c<<"\\n";`)],
  },
  "flood-fill-area": {
    solution: cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;
vector<vector<char>>vis(r,vector<char>(c,0));int best=0;
int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};
for(int i=0;i<r;++i)for(int j=0;j<c;++j)if(g[i][j]=='#'&&!vis[i][j]){
 int cnt=0;vector<pair<int,int>>st{{i,j}};vis[i][j]=1;
 while(!st.empty()){auto[x,y]=st.back();st.pop_back();cnt++;
  for(int d=0;d<4;++d){int nx=x+dx[d],ny=y+dy[d];
   if(nx>=0&&ny>=0&&nx<r&&ny<c&&g[nx][ny]=='#'&&!vis[nx][ny]){vis[nx][ny]=1;st.push_back({nx,ny});}}}
 best=max(best,cnt);}
cout<<best<<"\\n";`),
    // Diagonals count too, so separate regions merge.
    wrong: [cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;
vector<vector<char>>vis(r,vector<char>(c,0));int best=0;
for(int i=0;i<r;++i)for(int j=0;j<c;++j)if(g[i][j]=='#'&&!vis[i][j]){
 int cnt=0;vector<pair<int,int>>st{{i,j}};vis[i][j]=1;
 while(!st.empty()){auto[x,y]=st.back();st.pop_back();cnt++;
  for(int dx=-1;dx<=1;++dx)for(int dy=-1;dy<=1;++dy){int nx=x+dx,ny=y+dy;
   if((dx||dy)&&nx>=0&&ny>=0&&nx<r&&ny<c&&g[nx][ny]=='#'&&!vis[nx][ny]){vis[nx][ny]=1;st.push_back({nx,ny});}}}
 best=max(best,cnt);}
cout<<best<<"\\n";`)],
  },
  "manhattan-closest": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(auto&q:p)cin>>q.first>>q.second;long long best=LLONG_MAX;
for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)
 best=min(best,llabs(p[i].first-p[j].first)+llabs(p[i].second-p[j].second));
cout<<best<<"\\n";`),
    // Euclidean where the statement says Manhattan.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(auto&q:p)cin>>q.first>>q.second;long long best=LLONG_MAX;
for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){long long dx=p[i].first-p[j].first,dy=p[i].second-p[j].second;
 best=min(best,dx*dx+dy*dy);}
cout<<best<<"\\n";`)],
  },
  "merge-intervals": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);
for(auto&p:v)cin>>p.first>>p.second;sort(v.begin(),v.end());
int c=0;long long end=LLONG_MIN;
for(auto&p:v){if(p.first>end){c++;end=p.second;}else end=max(end,p.second);}
cout<<c<<"\\n";`),
    // Touching endpoints are treated as separate intervals.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);
for(auto&p:v)cin>>p.first>>p.second;sort(v.begin(),v.end());
int c=0;long long end=LLONG_MIN;
for(auto&p:v){if(p.first>=end){c++;end=p.second;}else end=max(end,p.second);}
cout<<c<<"\\n";`)],
  },
  "peak-element": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
for(int i=0;i<n;++i){bool l=(i==0)||a[i]>a[i-1],r=(i==n-1)||a[i]>a[i+1];
 if(l&&r){cout<<i+1<<"\\n";return 0;}}
cout<<1<<"\\n";`),
    // Scans from the right, so it finds the rightmost peak.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
for(int i=n-1;i>=0;--i){bool l=(i==0)||a[i]>a[i-1],r=(i==n-1)||a[i]>a[i+1];
 if(l&&r){cout<<i+1<<"\\n";return 0;}}
cout<<1<<"\\n";`)],
  },
  "string-rotation": {
    solution: cpp(`string s,t;cin>>s>>t;
if(s.size()!=t.size()){cout<<"NO\\n";return 0;}
cout<<(((s+s).find(t)!=string::npos)?"YES":"NO")<<"\\n";`),
    // Same letters is not the same rotation.
    wrong: [cpp(`string s,t;cin>>s>>t;string a=s,b=t;
sort(a.begin(),a.end());sort(b.begin(),b.end());
cout<<(a==b?"YES":"NO")<<"\\n";`)],
  },
  "tree-leaf-count": {
    solution: cpp(`int n;cin>>n;vector<int>d(n+1,0);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;d[a]++;d[b]++;}
int c=0;for(int v=2;v<=n;++v)if(d[v]==1)c++;cout<<c<<"\\n";`),
    // Counts the root as a leaf when it has a single child.
    wrong: [cpp(`int n;cin>>n;vector<int>d(n+1,0);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;d[a]++;d[b]++;}
int c=0;for(int v=1;v<=n;++v)if(d[v]==1)c++;cout<<c<<"\\n";`)],
  },
  "two-pointer-closest": {
    solution: cpp(`long long n,t;cin>>n>>t;vector<long long>a(n);for(auto&x:a)cin>>x;
long long i=0,j=n-1,best=a[0]+a[1];
while(i<j){long long s=a[i]+a[j];
 if(llabs(s-t)<llabs(best-t)||(llabs(s-t)==llabs(best-t)&&s<best))best=s;
 if(s<t)i++;else j--;}
cout<<best<<"\\n";`),
    // Only ever adds neighbouring elements, so most pairs are never tried.
    wrong: [cpp(`long long n,t;cin>>n>>t;vector<long long>a(n);for(auto&x:a)cin>>x;
long long best=a[0]+a[1];
for(long long i=0;i+1<n;++i){long long s=a[i]+a[i+1];if(llabs(s-t)<llabs(best-t))best=s;}
cout<<best<<"\\n";`)],
  },

  // --------------------------------------------------------------- 1500
  "activity-select": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);
for(auto&p:v)cin>>p.second>>p.first;sort(v.begin(),v.end());
long long last=LLONG_MIN;int c=0;
for(auto&p:v)if(p.second>=last||last==LLONG_MIN){c++;last=p.first;}
cout<<c<<"\\n";`),
    // Sorted by start time, which is the greedy that does not work.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);
for(auto&p:v)cin>>p.first>>p.second;sort(v.begin(),v.end());
long long last=LLONG_MIN;int c=0;
for(auto&p:v)if(p.first>=last||last==LLONG_MIN){c++;last=p.second;}
cout<<c<<"\\n";`)],
  },
  "bfs-levels": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<long long>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);
while(!q.empty()){int v=q.front();q.pop();for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}
for(int v=1;v<=n;++v)cout<<d[v]<<(v<n?" ":"\\n");`),
    // Counts the start as step one, so every distance is off by one.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<long long>d(n+1,-1);queue<int>q;d[1]=1;q.push(1);
while(!q.empty()){int v=q.front();q.pop();for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}
for(int v=1;v<=n;++v)cout<<d[v]<<(v<n?" ":"\\n");`)],
  },
  "fractional-tasks": {
    solution: cpp(`long long n,T;cin>>n>>T;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());long long s=0;int c=0;
for(auto x:a){if(s+x>T)break;s+=x;c++;}cout<<c<<"\\n";`),
    // Takes the longest tasks first.
    wrong: [cpp(`long long n,T;cin>>n>>T;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.rbegin(),a.rend());long long s=0;int c=0;
for(auto x:a){if(s+x>T)break;s+=x;c++;}cout<<c<<"\\n";`)],
  },
  "grid-paths": {
    solution: cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;
const long long M=1000000007;vector<vector<long long>>dp(r,vector<long long>(c,0));
for(int i=0;i<r;++i)for(int j=0;j<c;++j){if(g[i][j]=='#'){dp[i][j]=0;continue;}
 if(i==0&&j==0){dp[i][j]=1;continue;}
 long long v=0;if(i)v+=dp[i-1][j];if(j)v+=dp[i][j-1];dp[i][j]=v%M;}
cout<<dp[r-1][c-1]<<"\\n";`),
    // Walls are counted as walkable.
    wrong: [cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;
const long long M=1000000007;vector<vector<long long>>dp(r,vector<long long>(c,0));
for(int i=0;i<r;++i)for(int j=0;j<c;++j){
 if(i==0&&j==0){dp[i][j]=1;continue;}
 long long v=0;if(i)v+=dp[i-1][j];if(j)v+=dp[i][j-1];dp[i][j]=v%M;}
cout<<dp[r-1][c-1]<<"\\n";`)],
  },
  "grid-shortest": {
    solution: cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;
vector<vector<int>>d(r,vector<int>(c,-1));queue<pair<int,int>>q;
if(g[0][0]=='#'){cout<<-1<<"\\n";return 0;}
d[0][0]=0;q.push({0,0});int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};
while(!q.empty()){auto[x,y]=q.front();q.pop();
 for(int k=0;k<4;++k){int nx=x+dx[k],ny=y+dy[k];
  if(nx>=0&&ny>=0&&nx<r&&ny<c&&g[nx][ny]!='#'&&d[nx][ny]<0){d[nx][ny]=d[x][y]+1;q.push({nx,ny});}}}
cout<<d[r-1][c-1]<<"\\n";`),
    // Straight-line distance, as if the walls were not there.
    wrong: [cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;
cout<<(r-1)+(c-1)<<"\\n";`)],
  },
  "house-robber": {
    solution: cpp(`int n;cin>>n;long long take=0,skip=0,x;
for(int i=0;i<n;++i){cin>>x;long long nt=skip+x,ns=max(skip,take);take=max(nt,0LL);skip=ns;}
cout<<max(take,skip)<<"\\n";`),
    // Adjacent elements can both be taken.
    wrong: [cpp(`int n;cin>>n;long long s=0,x;
for(int i=0;i<n;++i){cin>>x;if(x>0)s+=x;}cout<<s<<"\\n";`)],
  },
  "longest-distinct": {
    solution: cpp(`string s;cin>>s;vector<int>last(256,-1);int best=0,start=0;
for(int i=0;i<(int)s.size();++i){unsigned char c=s[i];
 if(last[c]>=start)start=last[c]+1;last[c]=i;best=max(best,i-start+1);}
cout<<best<<"\\n";`),
    // Measures the longest stretch with no *adjacent* repeat, which is a
    // different and much easier question.
    wrong: [cpp(`string s;cin>>s;int best=1,cur=1;
for(size_t i=1;i<s.size();++i){if(s[i]!=s[i-1])cur++;else cur=1;best=max(best,cur);}
cout<<best<<"\\n";`)],
  },
  "max-heap-k": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
nth_element(a.begin(),a.begin()+k-1,a.end(),greater<long long>());
cout<<accumulate(a.begin(),a.begin()+k,0LL)<<"\\n";`),
    // Sums the k smallest.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());cout<<accumulate(a.begin(),a.begin()+k,0LL)<<"\\n";`)],
  },
  "permutations-count": {
    solution: cpp(`int n;cin>>n;vector<long long>d(max(2,n+1),0);d[0]=1;if(n>=1)d[1]=0;
for(int i=2;i<=n;++i)d[i]=(long long)(i-1)*(d[i-1]+d[i-2]);
cout<<d[n]<<"\\n";`),
    // Counts every permutation, not the ones with no fixed point.
    wrong: [cpp(`int n;cin>>n;long long f=1;for(int i=2;i<=n;++i)f*=i;cout<<f<<"\\n";`)],
  },
  "sort-by-frequency": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
map<long long,int>f;for(auto x:a)f[x]++;
vector<pair<long long,int>>v(f.begin(),f.end());
sort(v.begin(),v.end(),[](auto&p,auto&q){return p.second!=q.second?p.second>q.second:p.first<q.first;});
bool first=true;for(auto&p:v)for(int i=0;i<p.second;++i){if(!first)cout<<" ";cout<<p.first;first=false;}
cout<<"\\n";`),
    // Ties break toward the larger value.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
map<long long,int>f;for(auto x:a)f[x]++;
vector<pair<long long,int>>v(f.begin(),f.end());
sort(v.begin(),v.end(),[](auto&p,auto&q){return p.second!=q.second?p.second>q.second:p.first>q.first;});
bool first=true;for(auto&p:v)for(int i=0;i<p.second;++i){if(!first)cout<<" ";cout<<p.first;first=false;}
cout<<"\\n";`)],
  },
  "stack-next-greater": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n),r(n,-1);for(auto&x:a)cin>>x;
vector<int>st;
for(int i=0;i<n;++i){while(!st.empty()&&a[st.back()]<a[i]){r[st.back()]=a[i];st.pop_back();}st.push_back(i);}
for(int i=0;i<n;++i)cout<<r[i]<<(i+1<n?" ":"\\n");`),
    // Accepts an equal element as "greater".
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n),r(n,-1);for(auto&x:a)cin>>x;
vector<int>st;
for(int i=0;i<n;++i){while(!st.empty()&&a[st.back()]<=a[i]){r[st.back()]=a[i];st.pop_back();}st.push_back(i);}
for(int i=0;i<n;++i)cout<<r[i]<<(i+1<n?" ":"\\n");`)],
  },
  "substring-occurrences": {
    solution: cpp(`string s,p;cin>>s>>p;long long c=0;
for(size_t i=0;i+p.size()<=s.size();++i)if(s.compare(i,p.size(),p)==0)c++;
cout<<c<<"\\n";`),
    // Skips past each match, so overlaps are lost.
    wrong: [cpp(`string s,p;cin>>s>>p;long long c=0;size_t i=0;
while(i+p.size()<=s.size()){if(s.compare(i,p.size(),p)==0){c++;i+=p.size();}else i++;}
cout<<c<<"\\n";`)],
  },
  // --------------------------------------------------------------- 1600
  "coin-change": {
    solution: cpp(`int n;long long t;cin>>n>>t;vector<long long>c(n);for(auto&x:c)cin>>x;
vector<long long>dp(t+1,LLONG_MAX/2);dp[0]=0;
for(long long v=1;v<=t;++v)for(auto x:c)if(x<=v)dp[v]=min(dp[v],dp[v-x]+1);
cout<<(dp[t]>=LLONG_MAX/2?-1:dp[t])<<"\\n";`),
    // Greedy on the largest coin, which is only right for some coin systems.
    wrong: [cpp(`int n;long long t;cin>>n>>t;vector<long long>c(n);for(auto&x:c)cin>>x;
sort(c.rbegin(),c.rend());long long k=0;
for(auto x:c){k+=t/x;t%=x;}cout<<(t==0?k:-1)<<"\\n";`)],
  },
  "cycle-detect-undirected": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>p(n+1);iota(p.begin(),p.end(),0);
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
bool cyc=false;
for(int i=0;i<m;++i){int a,b;cin>>a>>b;int ra=f(a),rb=f(b);if(ra==rb)cyc=true;else p[ra]=rb;}
cout<<(cyc?"YES":"NO")<<"\\n";`),
    // Looks for a branching vertex, which is neither necessary nor sufficient.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>d(n+1,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;d[a]++;d[b]++;}
bool cyc=false;for(int v=1;v<=n;++v)if(d[v]>=3)cyc=true;
cout<<(cyc?"YES":"NO")<<"\\n";`)],
  },
  "inversion-count": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long c=0;
for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)if(a[i]>a[j])c++;cout<<c<<"\\n";`),
    // Only neighbouring pairs.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long c=0;
for(int i=0;i+1<n;++i)if(a[i]>a[i+1])c++;cout<<c<<"\\n";`)],
  },
  "min-path-sum": {
    solution: cpp(`int r,c;cin>>r>>c;vector<vector<long long>>a(r,vector<long long>(c));
for(auto&row:a)for(auto&x:row)cin>>x;
for(int i=0;i<r;++i)for(int j=0;j<c;++j){if(!i&&!j)continue;
 long long best=LLONG_MAX;if(i)best=min(best,a[i-1][j]);if(j)best=min(best,a[i][j-1]);
 a[i][j]+=best;}
cout<<a[r-1][c-1]<<"\\n";`),
    // Greedy step by step, which can walk into a wall of large numbers.
    wrong: [cpp(`int r,c;cin>>r>>c;vector<vector<long long>>a(r,vector<long long>(c));
for(auto&row:a)for(auto&x:row)cin>>x;long long s=a[0][0];int i=0,j=0;
while(i+1<r||j+1<c){
 if(i+1<r&&(j+1>=c||a[i+1][j]<=a[i][j+1]))i++;else j++;s+=a[i][j];}
cout<<s<<"\\n";`)],
  },
  "min-platforms": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n),d(n);
for(int i=0;i<n;++i)cin>>a[i]>>d[i];
sort(a.begin(),a.end());sort(d.begin(),d.end());
int i=0,j=0,cur=0,best=0;
while(i<n){if(a[i]<=d[j]){cur++;i++;best=max(best,cur);}else{cur--;j++;}}
cout<<best<<"\\n";`),
    // Compares every train with the first one only.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n),d(n);
for(int i=0;i<n;++i)cin>>a[i]>>d[i];int best=1;
for(int i=1;i<n;++i)if(a[i]<=d[0])best++;cout<<best<<"\\n";`)],
  },
  "subarray-sum-k": {
    solution: cpp(`long long n,k;cin>>n>>k;unordered_map<long long,long long>seen;
seen[0]=1;long long s=0,c=0,x;
for(long long i=0;i<n;++i){cin>>x;s+=x;auto it=seen.find(s-k);if(it!=seen.end())c+=it->second;seen[s]++;}
cout<<c<<"\\n";`),
    // A sliding window assumes every element is positive.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long s=0,c=0,l=0;
for(long long r=0;r<n;++r){s+=a[r];while(s>k&&l<=r){s-=a[l++];}if(s==k)c++;}
cout<<c<<"\\n";`)],
  },
  "topological-possible": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);vector<int>indeg(n+1,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);indeg[b]++;}
queue<int>q;for(int v=1;v<=n;++v)if(!indeg[v])q.push(v);int seen=0;
while(!q.empty()){int v=q.front();q.pop();seen++;for(int u:g[v])if(--indeg[u]==0)q.push(u);}
cout<<(seen==n?"YES":"NO")<<"\\n";`),
    // Only self-loops count as a cycle, so a -> b -> a slips through.
    wrong: [cpp(`int n,m;cin>>n>>m;bool bad=false;
for(int i=0;i<m;++i){int a,b;cin>>a>>b;if(a==b)bad=true;}
cout<<(bad?"NO":"YES")<<"\\n";`)],
  },

  // --------------------------------------------------------------- 1700
  "bipartite-check": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>col(n+1,-1);bool ok=true;
for(int s=1;s<=n&&ok;++s)if(col[s]<0){col[s]=0;queue<int>q;q.push(s);
 while(!q.empty()&&ok){int v=q.front();q.pop();
  for(int u:g[v]){if(col[u]<0){col[u]=col[v]^1;q.push(u);}else if(col[u]==col[v]){ok=false;break;}}}}
cout<<(ok?"YES":"NO")<<"\\n";`),
    // Counting edges says nothing about colourability.
    wrong: [cpp(`int n,m;cin>>n>>m;for(int i=0;i<m;++i){int a,b;cin>>a>>b;}
cout<<(m%2==0?"YES":"NO")<<"\\n";`)],
  },
  "candy-distribution": {
    solution: cpp(`int n;cin>>n;vector<long long>r(n),c(n,1);for(auto&x:r)cin>>x;
for(int i=1;i<n;++i)if(r[i]>r[i-1])c[i]=c[i-1]+1;
for(int i=n-2;i>=0;--i)if(r[i]>r[i+1])c[i]=max(c[i],c[i+1]+1);
cout<<accumulate(c.begin(),c.end(),0LL)<<"\\n";`),
    // One pass left to right ignores the neighbour on the other side.
    wrong: [cpp(`int n;cin>>n;vector<long long>r(n),c(n,1);for(auto&x:r)cin>>x;
for(int i=1;i<n;++i)if(r[i]>r[i-1])c[i]=c[i-1]+1;
cout<<accumulate(c.begin(),c.end(),0LL)<<"\\n";`)],
  },
  "coin-ways": {
    solution: cpp(`int n;long long t;cin>>n>>t;vector<long long>c(n);for(auto&x:c)cin>>x;
const long long M=1000000007;vector<long long>dp(t+1,0);dp[0]=1;
for(auto x:c)for(long long v=x;v<=t;++v)dp[v]=(dp[v]+dp[v-x])%M;
cout<<dp[t]<<"\\n";`),
    // Loops swapped, which counts orderings instead of combinations.
    wrong: [cpp(`int n;long long t;cin>>n>>t;vector<long long>c(n);for(auto&x:c)cin>>x;
const long long M=1000000007;vector<long long>dp(t+1,0);dp[0]=1;
for(long long v=1;v<=t;++v)for(auto x:c)if(x<=v)dp[v]=(dp[v]+dp[v-x])%M;
cout<<dp[t]<<"\\n";`)],
  },
  "dsu-queries": {
    solution: cpp(`int n,q;cin>>n>>q;vector<int>p(n+1);iota(p.begin(),p.end(),0);
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
while(q--){int t,a,b;cin>>t>>a>>b;
 if(t==1){int ra=f(a),rb=f(b);if(ra!=rb)p[ra]=rb;}
 else cout<<(f(a)==f(b)?"YES":"NO")<<"\\n";}`),
    // Compares parents rather than roots, so deeper links go unseen.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<int>p(n+1);iota(p.begin(),p.end(),0);
while(q--){int t,a,b;cin>>t>>a>>b;
 if(t==1)p[a]=b;
 else cout<<(p[a]==p[b]||p[a]==b||p[b]==a?"YES":"NO")<<"\\n";}`)],
  },
  "knapsack-01": {
    solution: cpp(`int n;long long W;cin>>n>>W;vector<long long>dp(W+1,0);
for(int i=0;i<n;++i){long long w,v;cin>>w>>v;
 for(long long c=W;c>=w;--c)dp[c]=max(dp[c],dp[c-w]+v);}
cout<<dp[W]<<"\\n";`),
    // Ascending capacity turns it into the unbounded knapsack.
    wrong: [cpp(`int n;long long W;cin>>n>>W;vector<long long>dp(W+1,0);
for(int i=0;i<n;++i){long long w,v;cin>>w>>v;
 for(long long c=w;c<=W;++c)dp[c]=max(dp[c],dp[c-w]+v);}
cout<<dp[W]<<"\\n";`)],
  },
  "lis-length": {
    solution: cpp(`int n;cin>>n;vector<long long>t;long long x;
for(int i=0;i<n;++i){cin>>x;auto it=lower_bound(t.begin(),t.end(),x);
 if(it==t.end())t.push_back(x);else *it=x;}
cout<<t.size()<<"\\n";`),
    // The longest increasing *contiguous* run — subsequences need not be adjacent.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int best=1,cur=1;
for(int i=1;i<n;++i){if(a[i]>a[i-1])cur++;else cur=1;best=max(best,cur);}
cout<<best<<"\\n";`)],
  },
  "median-stream": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());cout<<a[(n-1)/2]<<"\\n";`),
    // Takes the upper middle on an even count.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());cout<<a[n/2]<<"\\n";`)],
  },
  "min-jumps": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
if(n==1){cout<<0<<"\\n";return 0;}
long long jumps=0,cur=0,far=0;
for(int i=0;i<n-1;++i){far=max(far,(long long)i+a[i]);
 if(i==cur){if(far<=i){cout<<-1<<"\\n";return 0;}jumps++;cur=far;}}
cout<<(cur>=n-1?jumps:-1)<<"\\n";`),
    // Always steps the full distance, which is not always the fewest jumps.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long i=0,j=0;while(i<n-1){if(a[i]==0){cout<<-1<<"\\n";return 0;}i+=a[i];j++;}
cout<<j<<"\\n";`)],
  },
  "modular-inverse": {
    solution: cpp(`long long a,m;cin>>a>>m;long long r=1,b=a%m,e=m-2;
while(e){if(e&1)r=(__int128)r*b%m;b=(__int128)b*b%m;e>>=1;}cout<<r<<"\\n";`),
    // Searches for the inverse one value at a time.
    wrong: [cpp(`long long a,m;cin>>a>>m;
for(long long x=1;x<m;++x)if((__int128)a*x%m==1){cout<<x<<"\\n";return 0;}
cout<<0<<"\\n";`)],
  },
  "tree-subtree-sizes": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;order.reserve(n);vector<char>vis(n+1,0);
vector<int>st{1};vis[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!vis[u]){vis[u]=1;par[u]=v;st.push_back(u);}}
vector<int>sz(n+1,1);
for(int i=(int)order.size()-1;i>0;--i){int v=order[i];sz[par[v]]+=sz[v];}
int best=0;for(int v=2;v<=n;++v)best=max(best,sz[v]);cout<<best<<"\\n";`),
    // Includes the root, whose subtree is always the whole tree.
    wrong: [cpp(`int n;cin>>n;for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;}cout<<n<<"\\n";`)],
  },
  "water-container": {
    solution: cpp(`int n;cin>>n;vector<long long>h(n);for(auto&x:h)cin>>x;
long long i=0,j=n-1,best=0;
while(i<j){best=max(best,min(h[i],h[j])*(j-i));if(h[i]<h[j])i++;else j--;}
cout<<best<<"\\n";`),
    // Only ever considers the two outermost walls.
    wrong: [cpp(`int n;cin>>n;vector<long long>h(n);for(auto&x:h)cin>>x;
cout<<min(h[0],h[n-1])*(n-1)<<"\\n";`)],
  },

  // --------------------------------------------------------------- 1800
  "binary-answer-split": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long lo=*max_element(a.begin(),a.end()),hi=accumulate(a.begin(),a.end(),0LL);
auto fits=[&](long long cap){long long parts=1,cur=0;
 for(auto x:a){if(cur+x>cap){parts++;cur=x;}else cur+=x;}return parts<=k;};
while(lo<hi){long long mid=lo+(hi-lo)/2;if(fits(mid))hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`),
    // The average is a lower bound, not an achievable maximum.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long s=accumulate(a.begin(),a.end(),0LL);cout<<(s+k-1)/k<<"\\n";`)],
  },
  "binomial-mod": {
    solution: cpp(`long long n,k;cin>>n>>k;const long long M=1000000007;
if(k<0||k>n){cout<<0<<"\\n";return 0;}
vector<long long>f(n+1,1);for(long long i=1;i<=n;++i)f[i]=f[i-1]*i%M;
auto pw=[&](long long b,long long e){long long r=1;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};
cout<<f[n]*pw(f[k]*f[n-k]%M,M-2)%M<<"\\n";`),
    // Pascal's triangle: correct, and quadratic where n reaches 1e5.
    wrong: [cpp(`long long n,k;cin>>n>>k;const long long M=1000000007;
vector<vector<long long>>c(n+1,vector<long long>(n+1,0));
for(long long i=0;i<=n;++i){c[i][0]=1;for(long long j=1;j<=i;++j)c[i][j]=(c[i-1][j-1]+c[i-1][j])%M;}
cout<<c[n][k]<<"\\n";`)],
  },
  "distinct-substrings-small": {
    solution: cpp(`string s;cin>>s;set<string>seen;
for(size_t i=0;i<s.size();++i)for(size_t l=1;i+l<=s.size();++l)seen.insert(s.substr(i,l));
cout<<seen.size()<<"\\n";`),
    // Counts every substring position, duplicates included.
    wrong: [cpp(`string s;cin>>s;long long n=s.size();cout<<n*(n+1)/2<<"\\n";`)],
  },
  "interval-cover": {
    solution: cpp(`long long n,T;cin>>n>>T;vector<pair<long long,long long>>v(n);
for(auto&p:v)cin>>p.first>>p.second;sort(v.begin(),v.end());
long long at=0,i=0,used=0;
while(at<T){long long best=at;
 while(i<n&&v[i].first<=at){best=max(best,v[i].second);i++;}
 if(best==at){cout<<-1<<"\\n";return 0;}
 at=best;used++;}
cout<<used<<"\\n";`),
    // Uses everything it was given rather than the fewest that suffice.
    wrong: [cpp(`long long n,T;cin>>n>>T;
for(long long i=0;i<n;++i){long long l,r;cin>>l>>r;}
cout<<n<<"\\n";`)],
  },
  "lcs-length": {
    solution: cpp(`string a,b;cin>>a>>b;int n=a.size(),m=b.size();
vector<int>prev(m+1,0),cur(m+1,0);
for(int i=1;i<=n;++i){for(int j=1;j<=m;++j)
 cur[j]=(a[i-1]==b[j-1])?prev[j-1]+1:max(prev[j],cur[j-1]);
 swap(prev,cur);}
cout<<prev[m]<<"\\n";`),
    // Longest common *substring*, which requires the characters to be adjacent.
    wrong: [cpp(`string a,b;cin>>a>>b;int n=a.size(),m=b.size(),best=0;
vector<int>prev(m+1,0),cur(m+1,0);
for(int i=1;i<=n;++i){for(int j=1;j<=m;++j){
 cur[j]=(a[i-1]==b[j-1])?prev[j-1]+1:0;best=max(best,cur[j]);}
 swap(prev,cur);}
cout<<best<<"\\n";`)],
  },
  "partition-equal": {
    solution: cpp(`int n;cin>>n;vector<int>a(n);int s=0;
for(auto&x:a){cin>>x;s+=x;}
if(s%2){cout<<"NO\\n";return 0;}
vector<char>dp(s/2+1,0);dp[0]=1;
for(int x:a)for(int v=s/2;v>=x;--v)if(dp[v-x])dp[v]=1;
cout<<(dp[s/2]?"YES":"NO")<<"\\n";`),
    // An even total does not mean the halves can be built.
    wrong: [cpp(`int n;cin>>n;int s=0,x;for(int i=0;i<n;++i){cin>>x;s+=x;}
cout<<(s%2==0?"YES":"NO")<<"\\n";`)],
  },
  "subset-sum-exists": {
    solution: cpp(`int n;long long t;cin>>n>>t;vector<long long>a(n);for(auto&x:a)cin>>x;
int h=n/2;vector<long long>L,R;
for(int m=0;m<(1<<h);++m){long long s=0;for(int i=0;i<h;++i)if(m>>i&1)s+=a[i];L.push_back(s);}
for(int m=0;m<(1<<(n-h));++m){long long s=0;for(int i=0;i<n-h;++i)if(m>>i&1)s+=a[h+i];R.push_back(s);}
sort(R.begin(),R.end());
for(long long s:L)if(binary_search(R.begin(),R.end(),t-s)){cout<<"YES\\n";return 0;}
cout<<"NO\\n";`),
    // Confuses "the total is big enough" with "some subset hits it exactly".
    wrong: [cpp(`int n;long long t;cin>>n>>t;long long s=0,x;
for(int i=0;i<n;++i){cin>>x;s+=x;}
cout<<(s>=t?"YES":"NO")<<"\\n";`)],
  },
  "tree-diameter": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
auto bfs=[&](int s){vector<int>d(n+1,-1);queue<int>q;d[s]=0;q.push(s);int far=s;
 while(!q.empty()){int v=q.front();q.pop();if(d[v]>d[far])far=v;
  for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}
 return make_pair(far,d[far]);};
auto a=bfs(1);auto b=bfs(a.first);cout<<b.second<<"\\n";`),
    // The depth from node 1, which is only the diameter by luck.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);int best=0;
while(!q.empty()){int v=q.front();q.pop();best=max(best,d[v]);
 for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}
cout<<best<<"\\n";`)],
  },

  // --------------------------------------------------------------- 1900
  "dijkstra-shortest": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,long long>>>g(n+1);
for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;
 g[a].push_back({b,w});g[b].push_back({a,w});}
vector<long long>d(n+1,LLONG_MAX);d[1]=0;
priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<>>pq;pq.push({0,1});
while(!pq.empty()){auto[dv,v]=pq.top();pq.pop();if(dv>d[v])continue;
 for(auto&[u,w]:g[v])if(dv+w<d[u]){d[u]=dv+w;pq.push({d[u],u});}}
cout<<(d[n]==LLONG_MAX?-1:d[n])<<"\\n";`),
    // Breadth-first counts edges, not weight.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,long long>>>g(n+1);
for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;
 g[a].push_back({b,w});g[b].push_back({a,w});}
vector<long long>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);
while(!q.empty()){int v=q.front();q.pop();
 for(auto&[u,w]:g[v])if(d[u]<0){d[u]=d[v]+w;q.push(u);}}
cout<<d[n]<<"\\n";`)],
  },
  "edit-distance": {
    solution: cpp(`string a,b;getline(cin,a);getline(cin,b);int n=a.size(),m=b.size();
vector<int>prev(m+1),cur(m+1);
for(int j=0;j<=m;++j)prev[j]=j;
for(int i=1;i<=n;++i){cur[0]=i;
 for(int j=1;j<=m;++j)cur[j]=(a[i-1]==b[j-1])?prev[j-1]:1+min({prev[j-1],prev[j],cur[j-1]});
 swap(prev,cur);}
cout<<prev[m]<<"\\n";`),
    // Counts differing positions, which cannot see an insertion.
    wrong: [cpp(`string a,b;getline(cin,a);getline(cin,b);
int d=llabs((long long)a.size()-(long long)b.size());
for(size_t i=0;i<min(a.size(),b.size());++i)if(a[i]!=b[i])d++;
cout<<d<<"\\n";`)],
  },
  "longest-palindrome-sub": {
    solution: cpp(`string s;cin>>s;int n=s.size();
vector<vector<int>>dp(n,vector<int>(n,0));
for(int i=n-1;i>=0;--i){dp[i][i]=1;
 for(int j=i+1;j<n;++j)dp[i][j]=(s[i]==s[j])?dp[i+1][j-1]+2:max(dp[i+1][j],dp[i][j-1]);}
cout<<dp[0][n-1]<<"\\n";`),
    // The longest palindromic *substring*, which must be contiguous.
    wrong: [cpp(`string s;cin>>s;int n=s.size(),best=1;
for(int c=0;c<n;++c){int i=c,j=c;while(i>=0&&j<n&&s[i]==s[j]){best=max(best,j-i+1);i--;j++;}
 i=c;j=c+1;while(i>=0&&j<n&&s[i]==s[j]){best=max(best,j-i+1);i--;j++;}}
cout<<best<<"\\n";`)],
  },
  "mst-weight": {
    solution: cpp(`int n,m;cin>>n>>m;vector<array<long long,3>>e(m);
for(auto&x:e){cin>>x[1]>>x[2]>>x[0];}
sort(e.begin(),e.end());
vector<int>p(n+1);iota(p.begin(),p.end(),0);
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
long long total=0;int used=0;
for(auto&x:e){int ra=f((int)x[1]),rb=f((int)x[2]);if(ra!=rb){p[ra]=rb;total+=x[0];used++;}}
cout<<(used==n-1?total:-1)<<"\\n";`),
    // Every edge, not a spanning tree's worth of them.
    wrong: [cpp(`int n,m;cin>>n>>m;long long t=0;
for(int i=0;i<m;++i){long long a,b,w;cin>>a>>b>>w;t+=w;}cout<<t<<"\\n";`)],
  },
  "nqueens-count": {
    solution: cpp(`int n;cin>>n;vector<int>col(n,0);long long cnt=0;
function<void(int,int,int,int)>go=[&](int row,int cols,int d1,int d2){
 if(row==n){cnt++;return;}
 for(int c=0;c<n;++c){int b=1<<c,x=1<<(row+c),y=1<<(row-c+n);
  if((cols&b)||(d1&x)||(d2&y))continue;
  go(row+1,cols|b,d1|x,d2|y);}};
go(0,0,0,0);cout<<cnt<<"\\n";`),
    // Every arrangement of columns, ignoring the diagonals.
    wrong: [cpp(`int n;cin>>n;long long f=1;for(int i=2;i<=n;++i)f*=i;cout<<f<<"\\n";`)],
  },
  "trapping-rain": {
    solution: cpp(`int n;cin>>n;vector<long long>h(n);for(auto&x:h)cin>>x;
long long i=0,j=n-1,lm=0,rm=0,total=0;
while(i<j){if(h[i]<h[j]){lm=max(lm,h[i]);total+=lm-h[i];i++;}
 else{rm=max(rm,h[j]);total+=rm-h[j];j--;}}
cout<<total<<"\\n";`),
    // Fills the whole box up to the tallest wall.
    wrong: [cpp(`int n;cin>>n;vector<long long>h(n);for(auto&x:h)cin>>x;
long long mx=*max_element(h.begin(),h.end()),s=0;
for(auto x:h)s+=mx-x;cout<<s<<"\\n";`)],
  },
  "io-echo-sum": {
    solution: cpp(`int n;cin>>n;long long s=0,x;while(n--){cin>>x;s+=x;}cout<<s<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;int s=0,x;while(n--){cin>>x;s+=x;}cout<<s<<"\\n";`)],
  },
  "var-swap": {
    solution: cpp(`long long a,b;cin>>a>>b;cout<<b<<" "<<a<<"\\n";`),
    wrong: [cpp(`long long a,b;cin>>a>>b;cout<<a<<" "<<b<<"\\n";`)],
  },
  "cond-grade": {
    solution: cpp(`int n;cin>>n;cout<<(n>=90?"A":n>=80?"B":n>=70?"C":"D")<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;cout<<(n>90?"A":n>80?"B":n>70?"C":"D")<<"\\n";`)],
  },
  "loop-multiples": {
    solution: cpp(`long long n,k;cin>>n>>k;cout<<n/k<<"\\n";`),
    wrong: [cpp(`long long n,k;cin>>n>>k;cout<<n/k+1<<"\\n";`)],
  },
  "loop-power-table": {
    solution: cpp(`int n;cin>>n;for(int i=0;i<=n;++i)cout<<(1LL<<i)<<(i<n?" ":"\\n");`),
    wrong: [cpp(`int n;cin>>n;for(int i=0;i<=n;++i)cout<<(1<<i)<<(i<n?" ":"\\n");`)],
  },
  "array-index-query": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int i;cin>>i;cout<<a[i-1]<<"\\n";}`),
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int i;cin>>i;cout<<a[i%n]<<"\\n";}`)],
  },
  "array-count-greater": {
    solution: cpp(`int n;long long x;cin>>n>>x;int c=0;long long v;while(n--){cin>>v;if(v>x)++c;}cout<<c<<"\\n";`),
    wrong: [cpp(`int n;long long x;cin>>n>>x;int c=0;long long v;while(n--){cin>>v;if(v>=x)++c;}cout<<c<<"\\n";`)],
  },
  "string-upper": {
    solution: cpp(`string s;cin>>s;for(auto&c:s)c=toupper(c);cout<<s<<"\\n";`),
    wrong: [cpp(`string s;cin>>s;for(auto&c:s)c=tolower(c);cout<<s<<"\\n";`)],
  },
  "string-count-char": {
    solution: cpp(`string s,t;cin>>s>>t;char c=t[0];int n=0;for(char x:s)if(x==c)++n;cout<<n<<"\\n";`),
    wrong: [cpp(`string s,t;cin>>s>>t;cout<<(int)s.size()<<"\\n";`)],
  },
  "func-min-of-three": {
    solution: cpp(`long long a,b,c;cin>>a>>b>>c;cout<<min(a,min(b,c))<<"\\n";`),
    wrong: [cpp(`long long a,b,c;cin>>a>>b>>c;cout<<min(a,b)<<"\\n";`)],
  },
  "matrix-row-sums": {
    solution: cpp(`int r,c;cin>>r>>c;for(int i=0;i<r;++i){long long s=0,x;for(int j=0;j<c;++j){cin>>x;s+=x;}cout<<s<<(i+1<r?" ":"\\n");}`),
    wrong: [cpp(`int r,c;cin>>r>>c;long long s=0,x;for(int i=0;i<r*c;++i){cin>>x;s+=x;}cout<<s<<"\\n";`)],
  },
  "stl-sort-unique": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());a.erase(unique(a.begin(),a.end()),a.end());for(size_t i=0;i<a.size();++i)cout<<a[i]<<(i+1<a.size()?" ":"\\n");`),
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());unique(a.begin(),a.end());for(size_t i=0;i<a.size();++i)cout<<a[i]<<(i+1<a.size()?" ":"\\n");`)],
  },
  "complexity-ops": {
    solution: cpp(`long long n;cin>>n;cout<<n*n<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;cout<<n*n<<"\\n";`)],
  },
  "worst-case-scan": {
    solution: cpp(`long long n;cin>>n;cout<<n<<"\\n";`),
    wrong: [cpp(`long long n;cin>>n;cout<<n/2<<"\\n";`)],
  },
  "memory-estimate": {
    solution: cpp(`long long n;cin>>n;cout<<n*4/1024<<"\\n";`),
    wrong: [cpp(`long long n;cin>>n;cout<<n*4/1000<<"\\n";`)],
  },
  "amortized-doubling": {
    solution: cpp(`long long n;cin>>n;long long cap=1;int c=0;while(cap<n){cap*=2;++c;}cout<<c<<"\\n";`),
    wrong: [cpp(`long long n;cin>>n;long long cap=1;int c=1;while(cap<n){cap*=2;++c;}cout<<c<<"\\n";`)],
  },
  "constraint-pick": {
    solution: cpp(`long long n;cin>>n;cout<<((n*n<=100000000LL)?1:0)<<"\\n";`),
    wrong: [cpp(`long long n;cin>>n;cout<<((n*n<100000000LL)?1:0)<<"\\n";`)],
  },
  "log-steps": {
    solution: cpp(`long long n;cin>>n;int c=0;while(n>1){n/=2;++c;}cout<<c<<"\\n";`),
    wrong: [cpp(`long long n;cin>>n;cout<<(long long)log2((double)n)+1<<"\\n";`)],
  },
  "stack-postfix": {
    solution: cpp(`string t;vector<long long>st;while(cin>>t){if(t=="+"||t=="-"||t=="*"){long long b=st.back();st.pop_back();long long a=st.back();st.pop_back();st.push_back(t=="+"?a+b:t=="-"?a-b:a*b);}else st.push_back(stoll(t));}cout<<st.back()<<"\\n";`),
    wrong: [cpp(`string t;vector<long long>st;while(cin>>t){if(t=="+"||t=="-"||t=="*"){long long a=st.back();st.pop_back();long long b=st.back();st.pop_back();st.push_back(t=="+"?a+b:t=="-"?a-b:a*b);}else st.push_back(stoll(t));}cout<<st.back()<<"\\n";`)],
  },
  "queue-rotate": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;k%=n;for(long long i=0;i<n;++i)cout<<a[(i+k)%n]<<(i+1<n?" ":"\\n");`),
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;for(long long i=0;i<n;++i)cout<<a[(i+1)%n]<<(i+1<n?" ":"\\n");`)],
  },
  "deque-window-min": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;deque<int>d;string out;for(int i=0;i<n;++i){while(!d.empty()&&a[d.back()]>=a[i])d.pop_back();d.push_back(i);if(d.front()<=i-k)d.pop_front();if(i>=k-1)out+=to_string(a[d.front()])+" ";}out.pop_back();cout<<out<<"\\n";`),
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;deque<int>d;string out;for(int i=0;i<n;++i){while(!d.empty()&&a[d.back()]>=a[i])d.pop_back();d.push_back(i);if(i>=k-1)out+=to_string(a[d.front()])+" ";}out.pop_back();cout<<out<<"\\n";`)],
  },
  "heap-merge-cost": {
    solution: cpp(`int n;cin>>n;priority_queue<long long,vector<long long>,greater<long long>>q;for(int i=0;i<n;++i){long long x;cin>>x;q.push(x);}long long t=0;while(q.size()>1){long long a=q.top();q.pop();long long b=q.top();q.pop();t+=a+b;q.push(a+b);}cout<<t<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;priority_queue<long long>q;for(int i=0;i<n;++i){long long x;cin>>x;q.push(x);}long long t=0;while(q.size()>1){long long a=q.top();q.pop();long long b=q.top();q.pop();t+=a+b;q.push(a+b);}cout<<t<<"\\n";`)],
  },
  "set-missing-smallest": {
    solution: cpp(`int n;cin>>n;set<long long>s;for(int i=0;i<n;++i){long long x;cin>>x;s.insert(x);}long long k=1;while(s.count(k))++k;cout<<k<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;for(int i=0;i<n;++i){long long x;cin>>x;}cout<<n+1<<"\\n";`)],
  },
  "map-word-freq": {
    solution: cpp(`map<string,int>c;string w;while(cin>>w)++c[w];int best=0;string ans;for(auto&p:c)if(p.second>best){best=p.second;ans=p.first;}cout<<ans<<"\\n";`),
    wrong: [cpp(`map<string,int>c;string w;while(cin>>w)++c[w];int best=0;string ans;for(auto&p:c)if(p.second>=best){best=p.second;ans=p.first;}cout<<ans<<"\\n";`)],
  },
  "prefix-2d-sum": {
    solution: cpp(`int r,c;cin>>r>>c;vector<vector<long long>>g(r,vector<long long>(c));for(auto&row:g)for(auto&x:row)cin>>x;int r1,c1,r2,c2;cin>>r1>>c1>>r2>>c2;long long s=0;for(int i=r1-1;i<r2;++i)for(int j=c1-1;j<c2;++j)s+=g[i][j];cout<<s<<"\\n";`),
    wrong: [cpp(`int r,c;cin>>r>>c;vector<vector<long long>>g(r,vector<long long>(c));for(auto&row:g)for(auto&x:row)cin>>x;int r1,c1,r2,c2;cin>>r1>>c1>>r2>>c2;long long s=0;for(int i=r1-1;i<r2-1;++i)for(int j=c1-1;j<c2-1;++j)s+=g[i][j];cout<<s<<"\\n";`)],
  },
  "dsu-largest-set": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>p(n+1),sz(n+1,1);for(int i=0;i<=n;++i)p[i]=i;function<int(int)>f=[&](int x){while(p[x]!=x)x=p[x]=p[p[x]];return x;};for(int i=0;i<m;++i){int a,b;cin>>a>>b;int ra=f(a),rb=f(b);if(ra!=rb){p[ra]=rb;sz[rb]+=sz[ra];}}int best=0;for(int v=1;v<=n;++v)best=max(best,sz[f(v)]);cout<<best<<"\\n";`),
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>p(n+1);for(int i=0;i<=n;++i)p[i]=i;function<int(int)>f=[&](int x){while(p[x]!=x)x=p[x]=p[p[x]];return x;};int c=0;for(int i=0;i<m;++i){int a,b;cin>>a>>b;if(f(a)!=f(b)){p[f(a)]=f(b);++c;}}cout<<c+1<<"\\n";`)],
  },
  "bit-fenwick-sum": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>f(n+1,0);
auto add=[&](int i,long long v){for(;i<=n;i+=i&-i)f[i]+=v;};
auto sum=[&](int i){long long s=0;for(;i>0;i-=i&-i)s+=f[i];return s;};
for(int i=1;i<=n;++i){long long x;cin>>x;add(i,x);}
while(q--){int t;cin>>t;if(t==1){int i;long long x;cin>>i>>x;add(i,x);}else{int l,r;cin>>l>>r;cout<<sum(r)-sum(l-1)<<'\\n';}}`),
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int t;cin>>t;if(t==1){int i;long long x;cin>>i>>x;a[i-1]=x;}else{int l,r;cin>>l>>r;long long s=0;for(int i=l-1;i<r;++i)s+=a[i];cout<<s<<"\\n";}}`)],
  },
  "graph-degree-max": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>d(n+1,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;++d[a];++d[b];}int best=1;for(int v=2;v<=n;++v)if(d[v]>d[best])best=v;cout<<best<<"\\n";`),
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>d(n+1,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;++d[a];++d[b];}int best=1;for(int v=2;v<=n;++v)if(d[v]>=d[best])best=v;cout<<best<<"\\n";`)],
  },
  "graph-path-exists": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}int u,v;cin>>u>>v;vector<char>s(n+1,0);vector<int>st{u};s[u]=1;while(!st.empty()){int x=st.back();st.pop_back();for(int y:g[x])if(!s[y]){s[y]=1;st.push_back(y);}}cout<<(s[v]?"YES":"NO")<<"\\n";`),
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);}int u,v;cin>>u>>v;vector<char>s(n+1,0);vector<int>st{u};s[u]=1;while(!st.empty()){int x=st.back();st.pop_back();for(int y:g[x])if(!s[y]){s[y]=1;st.push_back(y);}}cout<<(s[v]?"YES":"NO")<<"\\n";`)],
  },
  "graph-count-edges-tree": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}if(m!=n-1){cout<<"NO\\n";return 0;}vector<char>s(n+1,0);vector<int>st{1};s[1]=1;int c=1;while(!st.empty()){int x=st.back();st.pop_back();for(int y:g[x])if(!s[y]){s[y]=1;++c;st.push_back(y);}}cout<<(c==n?"YES":"NO")<<"\\n";`),
    wrong: [cpp(`int n,m;cin>>n>>m;for(int i=0;i<m;++i){int a,b;cin>>a>>b;}cout<<(m==n-1?"YES":"NO")<<"\\n";`)],
  },
  "grid-count-islands": {
    solution: cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;int n=0;for(int y=0;y<r;++y)for(int x=0;x<c;++x){if(g[y][x]!=35)continue;++n;vector<pair<int,int>>st{{y,x}};g[y][x]=46;while(!st.empty()){auto[cy,cx]=st.back();st.pop_back();int dy[]={1,-1,0,0},dx[]={0,0,1,-1};for(int k=0;k<4;++k){int ny=cy+dy[k],nx=cx+dx[k];if(ny>=0&&ny<r&&nx>=0&&nx<c&&g[ny][nx]==35){g[ny][nx]=46;st.push_back({ny,nx});}}}}cout<<n<<"\\n";`),
    wrong: [cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;int n=0;for(int y=0;y<r;++y)for(int x=0;x<c;++x)if(g[y][x]==35)++n;cout<<n<<"\\n";`)],
  },
  "graph-farthest": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);while(!q.empty()){int v=q.front();q.pop();for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}int best=0;for(int v=1;v<=n;++v)best=max(best,d[v]);cout<<best<<"\\n";`),
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>d(n+1,0);queue<int>q;vector<char>s(n+1,0);s[1]=1;q.push(1);while(!q.empty()){int v=q.front();q.pop();for(int u:g[v])if(!s[u]){s[u]=1;d[u]=d[v]+1;q.push(u);}}cout<<d[n]<<"\\n";`)],
  },
  "graph-indegree-zero": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>d(n+1,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;++d[b];}string out;for(int v=1;v<=n;++v)if(d[v]==0)out+=to_string(v)+" ";if(out.empty())cout<<"-1\\n";else{out.pop_back();cout<<out<<"\\n";}`),
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>d(n+1,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;++d[a];}string out;for(int v=1;v<=n;++v)if(d[v]==0)out+=to_string(v)+" ";if(out.empty())cout<<"-1\\n";else{out.pop_back();cout<<out<<"\\n";}`)],
  },
  "graph-bfs-bipartite-sides": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>col(n+1,0);long long c0=0,c1=0;for(int s=1;s<=n;++s){if(col[s])continue;col[s]=1;++c0;queue<int>q;q.push(s);while(!q.empty()){int v=q.front();q.pop();for(int u:g[v]){if(col[u]==col[v]){cout<<"-1\\n";return 0;}if(!col[u]){col[u]=-col[v];if(col[u]==1)++c0;else ++c1;q.push(u);}}}}cout<<max(c0,c1)<<" "<<min(c0,c1)<<"\\n";`),
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>col(n+1,0);long long c0=0,c1=0;for(int s=1;s<=n;++s){if(col[s])continue;col[s]=1;++c0;queue<int>q;q.push(s);while(!q.empty()){int v=q.front();q.pop();for(int u:g[v]){if(col[u]==col[v]){cout<<"-1\\n";return 0;}if(!col[u]){col[u]=-col[v];if(col[u]==1)++c0;else ++c1;q.push(u);}}}}cout<<c1<<" "<<c0<<"\\n";`)],
  },
  "graph-weight-total": {
    solution: cpp(`int n,m;cin>>n>>m;long long s=0;for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;s+=w;}cout<<s<<"\\n";`),
    wrong: [cpp(`int n,m;cin>>n>>m;int s=0;for(int i=0;i<m;++i){int a,b,w;cin>>a>>b>>w;s+=w;}cout<<s<<"\\n";`)],
  },
  "dijkstra-all-dist": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;g[a].push_back({b,w});g[b].push_back({a,w});}const long long INF=(long long)4e18;vector<long long>d(n+1,INF);d[1]=0;priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<>>q;q.push({0,1});while(!q.empty()){auto[cur,v]=q.top();q.pop();if(cur>d[v])continue;for(auto[u,w]:g[v])if(cur+w<d[u]){d[u]=cur+w;q.push({d[u],u});}}for(int v=1;v<=n;++v)cout<<(d[v]<INF?d[v]:-1)<<(v<n?" ":"\\n");`),
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;g[a].push_back(b);g[b].push_back(a);}vector<long long>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);while(!q.empty()){int v=q.front();q.pop();for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}for(int v=1;v<=n;++v)cout<<d[v]<<(v<n?" ":"\\n");`)],
  },
  "sort-descending": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.rbegin(),a.rend());for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`),
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`)],
  },
  "sort-abs": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end(),[](long long x,long long y){return llabs(x)!=llabs(y)?llabs(x)<llabs(y):x<y;});for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`),
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end(),[](long long x,long long y){return llabs(x)>llabs(y);});for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`)],
  },
  "sort-anagram-group": {
    solution: cpp(`int n;cin>>n;set<string>s;while(n--){string w;cin>>w;sort(w.begin(),w.end());s.insert(w);}cout<<s.size()<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;set<string>s;while(n--){string w;cin>>w;s.insert(w);}cout<<s.size()<<"\\n";`)],
  },
  "sort-median-pairs": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long best=LLONG_MAX;for(int i=0;i+1<n;++i)best=min(best,a[i+1]-a[i]);cout<<best<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long best=LLONG_MAX;for(int i=0;i+1<n;++i)best=min(best,llabs(a[i+1]-a[i]));cout<<best<<"\\n";`)],
  },
  "sort-count-pairs-less": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long c=0;int i=0,j=n-1;while(i<j){if(a[i]+a[j]<k){c+=j-i;++i;}else --j;}cout<<c<<"\\n";`),
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long c=0;int i=0,j=n-1;while(i<j){if(a[i]+a[j]<=k){c+=j-i;++i;}else --j;}cout<<c<<"\\n";`)],
  },
  "sort-relative-order": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>a(n),o(m);for(auto&x:a)cin>>x;for(auto&x:o)cin>>x;map<long long,int>rk;for(int i=0;i<m;++i)rk[o[i]]=i;stable_sort(a.begin(),a.end(),[&](long long x,long long y){int rx=rk.count(x)?rk[x]:m,ry=rk.count(y)?rk[y]:m;if(rx!=ry)return rx<ry;if(rx==m)return x<y;return false;});for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`),
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>a(n),o(m);for(auto&x:a)cin>>x;for(auto&x:o)cin>>x;map<long long,int>rk;for(int i=0;i<m;++i)rk[o[i]]=i;stable_sort(a.begin(),a.end(),[&](long long x,long long y){int rx=rk.count(x)?rk[x]:m,ry=rk.count(y)?rk[y]:m;return rx<ry;});for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`)],
  },
  "sort-kth-smallest": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());while(q--){int k;cin>>k;cout<<a[k-1]<<"\\n";}`),
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.rbegin(),a.rend());while(q--){int k;cin>>k;cout<<a[k-1]<<"\\n";}`)],
  },
  "sort-by-length": {
    solution: cpp(`int n;cin>>n;vector<string>w(n);for(auto&s:w)cin>>s;sort(w.begin(),w.end(),[](const string&a,const string&b){return a.size()!=b.size()?a.size()<b.size():a<b;});for(int i=0;i<n;++i)cout<<w[i]<<(i+1<n?" ":"\\n");`),
    wrong: [cpp(`int n;cin>>n;vector<string>w(n);for(auto&s:w)cin>>s;sort(w.begin(),w.end());for(int i=0;i<n;++i)cout<<w[i]<<(i+1<n?" ":"\\n");`)],
  },
  "greedy-coin-canonical": {
    solution: cpp(`long long n;cin>>n;int v[]={100,50,20,10,5,2,1};long long c=0;for(int x:v){c+=n/x;n%=x;}cout<<c<<"\\n";`),
    wrong: [cpp(`long long n;cin>>n;int v[]={100,50,10,5,2,1};long long c=0;for(int x:v){c+=n/x;n%=x;}cout<<c<<"\\n";`)],
  },
  "greedy-min-jumps-fuel": {
    solution: cpp(`int n;long long c;cin>>n>>c;vector<long long>g(n);for(auto&x:g)cin>>x;long long fuel=c;int stops=0;for(long long x:g){if(x>c){cout<<"-1\\n";return 0;}if(fuel<x){++stops;fuel=c;}fuel-=x;}cout<<stops<<"\\n";`),
    wrong: [cpp(`int n;long long c;cin>>n>>c;vector<long long>g(n);for(auto&x:g)cin>>x;long long fuel=c;int stops=0;for(long long x:g){if(x>c){cout<<"-1\\n";return 0;}if(fuel<c){++stops;fuel=c;}fuel-=x;}cout<<stops<<"\\n";`)],
  },
  "greedy-max-pairs": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;sort(a.begin(),a.end());sort(b.begin(),b.end());int i=0,c=0;for(long long v:b)if(i<n&&a[i]<v){++c;++i;}cout<<c<<"\\n";`),
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;sort(a.begin(),a.end());sort(b.begin(),b.end());int i=0,c=0;for(long long v:b)if(i<n&&a[i]<=v){++c;++i;}cout<<c<<"\\n";`)],
  },
  "greedy-remove-digits": {
    solution: cpp(`string s;int k;cin>>s>>k;string st;for(char ch:s){while(k&&!st.empty()&&st.back()>ch){st.pop_back();--k;}st.push_back(ch);}while(k--)st.pop_back();int i=0;while(i+1<(int)st.size()&&st[i]==48)++i;string r=st.substr(i);if(r.empty()||r=="0")cout<<"0\\n";else cout<<r<<"\\n";`),
    wrong: [cpp(`string s;int k;cin>>s>>k;string r=s.substr(k);if(r.empty())cout<<"0\\n";else cout<<r<<"\\n";`)],
  },
  "greedy-station-cover": {
    solution: cpp(`int n;long long r;cin>>n>>r;vector<long long>h(n);for(auto&x:h)cin>>x;sort(h.begin(),h.end());int c=0,k=0;while(k<n){++c;long long reach=h[k]+2*r;while(k<n&&h[k]<=reach)++k;}cout<<c<<"\\n";`),
    wrong: [cpp(`int n;long long r;cin>>n>>r;vector<long long>h(n);for(auto&x:h)cin>>x;sort(h.begin(),h.end());int c=0,k=0;while(k<n){++c;long long reach=h[k]+r;while(k<n&&h[k]<=reach)++k;}cout<<c<<"\\n";`)],
  },
  "greedy-max-events": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);for(auto&p:v){cin>>p.second>>p.first;}sort(v.begin(),v.end());long long end=LLONG_MIN;int c=0;for(auto&p:v)if(p.second>end){++c;end=p.first;}cout<<c<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);for(auto&p:v){cin>>p.first>>p.second;}sort(v.begin(),v.end());long long end=LLONG_MIN;int c=0;for(auto&p:v)if(p.first>end){++c;end=p.second;}cout<<c<<"\\n";`)],
  },
  "bs-count-occurrences": {
    solution: cpp(`int n;long long x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;cout<<(upper_bound(a.begin(),a.end(),x)-lower_bound(a.begin(),a.end(),x))<<"\\n";`),
    wrong: [cpp(`int n;long long x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;cout<<(lower_bound(a.begin(),a.end(),x)-lower_bound(a.begin(),a.end(),x))<<"\\n";`)],
  },
  "bs-rotated-min": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int lo=0,hi=n-1;while(lo<hi){int mid=(lo+hi)/2;if(a[mid]>a[hi])lo=mid+1;else hi=mid;}cout<<a[lo]<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int lo=0,hi=n-1;while(lo<hi){int mid=(lo+hi)/2;if(a[mid]>a[lo])lo=mid+1;else hi=mid;}cout<<a[lo]<<"\\n";`)],
  },
  "bs-max-min-distance": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());auto ok=[&](long long d){int c=1;long long last=a[0];for(int i=1;i<n;++i)if(a[i]-last>=d){++c;last=a[i];}return c>=k;};long long lo=0,hi=a[n-1]-a[0];while(lo<hi){long long mid=(lo+hi+1)/2;if(ok(mid))lo=mid;else hi=mid-1;}cout<<lo<<"\\n";`),
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;auto ok=[&](long long d){int c=1;long long last=a[0];for(int i=1;i<n;++i)if(a[i]-last>=d){++c;last=a[i];}return c>=k;};long long lo=0,hi=4000000000LL;while(lo<hi){long long mid=(lo+hi+1)/2;if(ok(mid))lo=mid;else hi=mid-1;}cout<<lo<<"\\n";`)],
  },
  "bs-first-bad": {
    solution: cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;for(int i=0;i<n;++i)if(a[i]==1){cout<<i+1<<"\\n";return 0;}cout<<"-1\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;int ans=-1;for(int i=0;i<n;++i)if(a[i]==1)ans=i+1;cout<<ans<<"\\n";`)],
  },
  "bs-sqrt-real": {
    solution: cpp(`double x;cin>>x;double lo=-100000,hi=100000;for(int i=0;i<300;++i){double mid=(lo+hi)/2;if(mid*mid*mid<x)lo=mid;else hi=mid;}double r=(lo+hi)/2;if(fabs(r)<5e-7)r=0.0;cout<<fixed<<setprecision(6)<<r<<"\\n";`),
    wrong: [cpp(`double x;cin>>x;cout<<fixed<<setprecision(6)<<pow(x,1.0/3)<<"\\n";`)],
  },
  "bs-min-capacity": {
    solution: cpp(`int n,d;cin>>n>>d;vector<long long>w(n);for(auto&x:w)cin>>x;auto days=[&](long long cap){int c=1;long long cur=0;for(long long x:w){if(cur+x>cap){++c;cur=x;}else cur+=x;}return c;};long long lo=*max_element(w.begin(),w.end()),hi=0;for(long long x:w)hi+=x;while(lo<hi){long long mid=(lo+hi)/2;if(days(mid)<=d)hi=mid;else lo=mid+1;}cout<<lo<<"\\n";`),
    wrong: [cpp(`int n,d;cin>>n>>d;vector<long long>w(n);for(auto&x:w)cin>>x;long long s=0;for(long long x:w)s+=x;cout<<(s+d-1)/d<<"\\n";`)],
  },
  "bs-peak-ternary": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int lo=0,hi=n-1;while(lo<hi){int mid=(lo+hi)/2;if(a[mid]<a[mid+1])lo=mid+1;else hi=mid;}cout<<a[lo]<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;cout<<a[n/2]<<"\\n";`)],
  },
  "point-in-rect": {
    solution: cpp(`long long x1,y1,x2,y2,px,py;cin>>x1>>y1>>x2>>y2>>px>>py;bool in=px>=min(x1,x2)&&px<=max(x1,x2)&&py>=min(y1,y2)&&py<=max(y1,y2);cout<<(in?"YES":"NO")<<"\\n";`),
    wrong: [cpp(`long long x1,y1,x2,y2,px,py;cin>>x1>>y1>>x2>>y2>>px>>py;bool in=px>min(x1,x2)&&px<max(x1,x2)&&py>min(y1,y2)&&py<max(y1,y2);cout<<(in?"YES":"NO")<<"\\n";`)],
  },
  "geo-distance-int": {
    solution: cpp(`long long x1,y1,x2,y2;cin>>x1>>y1>>x2>>y2;long long dx=x1-x2,dy=y1-y2;cout<<dx*dx+dy*dy<<"\\n";`),
    wrong: [cpp(`int x1,y1,x2,y2;cin>>x1>>y1>>x2>>y2;int dx=x1-x2,dy=y1-y2;cout<<(long long)(dx*dx+dy*dy)<<"\\n";`)],
  },
  "geo-collinear": {
    solution: cpp(`long long x1,y1,x2,y2,x3,y3;cin>>x1>>y1>>x2>>y2>>x3>>y3;cout<<(((x2-x1)*(y3-y1)-(x3-x1)*(y2-y1))==0?"YES":"NO")<<"\\n";`),
    wrong: [cpp(`double x1,y1,x2,y2,x3,y3;cin>>x1>>y1>>x2>>y2>>x3>>y3;cout<<(fabs((y2-y1)/(x2-x1)-(y3-y1)/(x3-x1))<1e-9?"YES":"NO")<<"\\n";`)],
  },
  "geo-rect-overlap": {
    solution: cpp(`long long a[4],b[4];for(int i=0;i<4;++i)cin>>a[i];for(int i=0;i<4;++i)cin>>b[i];long long ax1=min(a[0],a[2]),ay1=min(a[1],a[3]),ax2=max(a[0],a[2]),ay2=max(a[1],a[3]);long long bx1=min(b[0],b[2]),by1=min(b[1],b[3]),bx2=max(b[0],b[2]),by2=max(b[1],b[3]);cout<<((ax1<bx2&&bx1<ax2&&ay1<by2&&by1<ay2)?"YES":"NO")<<"\\n";`),
    wrong: [cpp(`long long a[4],b[4];for(int i=0;i<4;++i)cin>>a[i];for(int i=0;i<4;++i)cin>>b[i];long long ax1=min(a[0],a[2]),ay1=min(a[1],a[3]),ax2=max(a[0],a[2]),ay2=max(a[1],a[3]);long long bx1=min(b[0],b[2]),by1=min(b[1],b[3]),bx2=max(b[0],b[2]),by2=max(b[1],b[3]);cout<<((ax1<=bx2&&bx1<=ax2&&ay1<=by2&&by1<=ay2)?"YES":"NO")<<"\\n";`)],
  },
  "geo-manhattan-circle": {
    solution: cpp(`int n;long long r;cin>>n>>r;int c=0;for(int i=0;i<n;++i){long long x,y;cin>>x>>y;if(x*x+y*y<=r*r)++c;}cout<<c<<"\\n";`),
    wrong: [cpp(`int n;long long r;cin>>n>>r;int c=0;for(int i=0;i<n;++i){long long x,y;cin>>x>>y;if(llabs(x)+llabs(y)<=r)++c;}cout<<c<<"\\n";`)],
  },
  "polygon-area2": {
    solution: cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];long long s=0;for(int i=0;i<n;++i){int j=(i+1)%n;s+=x[i]*y[j]-x[j]*y[i];}cout<<llabs(s)<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];long long s=0;for(int i=0;i+1<n;++i)s+=x[i]*y[i+1]-x[i+1]*y[i];cout<<llabs(s)<<"\\n";`)],
  },
  "geo-perimeter": {
    solution: cpp(`int n;cin>>n;vector<double>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];double t=0;for(int i=0;i<n;++i){int j=(i+1)%n;t+=hypot(x[j]-x[i],y[j]-y[i]);}cout<<fixed<<setprecision(6)<<t<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<double>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];double t=0;for(int i=0;i+1<n;++i)t+=hypot(x[i+1]-x[i],y[i+1]-y[i]);cout<<fixed<<setprecision(6)<<t<<"\\n";`)],
  },
  "geo-grid-lattice": {
    solution: cpp(`long long x1,y1,x2,y2;cin>>x1>>y1>>x2>>y2;if(x1==x2&&y1==y2){cout<<"0\\n";return 0;}cout<<gcd(llabs(x2-x1),llabs(y2-y1))-1<<"\\n";`),
    wrong: [cpp(`long long x1,y1,x2,y2;cin>>x1>>y1>>x2>>y2;if(x1==x2&&y1==y2){cout<<"0\\n";return 0;}cout<<gcd(llabs(x2-x1),llabs(y2-y1))<<"\\n";`)],
  },
  "convex-hull-size": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end());auto cr=[](auto&O,auto&A,auto&B){return (A.first-O.first)*(B.second-O.second)-(A.second-O.second)*(B.first-O.first);};auto half=[&](vector<pair<long long,long long>>v){vector<pair<long long,long long>>h;for(auto&q:v){while(h.size()>=2&&cr(h[h.size()-2],h[h.size()-1],q)<=0)h.pop_back();h.push_back(q);}return h;};auto lo=half(p);vector<pair<long long,long long>>rp(p.rbegin(),p.rend());auto hi=half(rp);int sz=(int)lo.size()-1+(int)hi.size()-1;cout<<(sz>=3?sz:2)<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end());auto cr=[](auto&O,auto&A,auto&B){return (A.first-O.first)*(B.second-O.second)-(A.second-O.second)*(B.first-O.first);};auto half=[&](vector<pair<long long,long long>>v){vector<pair<long long,long long>>h;for(auto&q:v){while(h.size()>=2&&cr(h[h.size()-2],h[h.size()-1],q)<0)h.pop_back();h.push_back(q);}return h;};auto lo=half(p);vector<pair<long long,long long>>rp(p.rbegin(),p.rend());auto hi=half(rp);int sz=(int)lo.size()-1+(int)hi.size()-1;cout<<(sz>=3?sz:2)<<"\\n";`)],
  },
  "tree-height": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);int best=0;while(!q.empty()){int v=q.front();q.pop();best=max(best,d[v]);for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}cout<<best<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);int best=0;while(!q.empty()){int v=q.front();q.pop();best=max(best,d[v]);for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}cout<<best+1<<"\\n";`)],
  },
  "tree-parent-depth": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);while(!q.empty()){int v=q.front();q.pop();for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}for(int v=1;v<=n;++v)cout<<d[v]<<(v<n?" ":"\\n");`),
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>d(n+1,-1);queue<int>q;d[n]=0;q.push(n);while(!q.empty()){int v=q.front();q.pop();for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}for(int v=1;v<=n;++v)cout<<d[v]<<(v<n?" ":"\\n");`)],
  },
  "tree-count-paths-len2": {
    solution: cpp(`int n;cin>>n;vector<long long>d(n+1,0);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;++d[a];++d[b];}long long s=0;for(int v=1;v<=n;++v)s+=d[v]*(d[v]-1)/2;cout<<s<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<long long>d(n+1,0);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;++d[a];++d[b];}long long s=0;for(int v=1;v<=n;++v)s+=d[v];cout<<s<<"\\n";`)],
  },
  "tree-sum-subtree": {
    solution: cpp(`int n;cin>>n;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),order;vector<char>seen(n+1,0);vector<int>st{1};seen[1]=1;while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}vector<long long>s(n+1);for(int v=1;v<=n;++v)s[v]=val[v];for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];if(par[v])s[par[v]]+=s[v];}for(int v=1;v<=n;++v)cout<<s[v]<<(v<n?" ":"\\n");`),
    wrong: [cpp(`int n;cin>>n;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;}for(int v=1;v<=n;++v)cout<<val[v]<<(v<n?" ":"\\n");`)],
  },
  "tree-centroid": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),order,sz(n+1,1);vector<char>seen(n+1,0);vector<int>st{1};seen[1]=1;while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];if(par[v])sz[par[v]]+=sz[v];}int best=n+1,bv=1;for(int v=1;v<=n;++v){int worst=n-sz[v];for(int u:g[v])if(u!=par[v])worst=max(worst,sz[u]);if(worst<best||(worst==best&&v<bv)){best=worst;bv=v;}}cout<<bv<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<int>d(n+1,0);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;++d[a];++d[b];}int bv=1;for(int v=2;v<=n;++v)if(d[v]>d[bv])bv=v;cout<<bv<<"\\n";`)],
  },
  "tree-is-balanced": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),order,h(n+1,0);vector<char>seen(n+1,0);vector<int>st{1};seen[1]=1;while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}bool ok=true;for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];vector<int>ch;for(int u:g[v])if(u!=par[v])ch.push_back(h[u]);if(ch.size()>1){int mx=*max_element(ch.begin(),ch.end()),mn=*min_element(ch.begin(),ch.end());if(mx-mn>1)ok=false;}h[v]=1+(ch.empty()?0:*max_element(ch.begin(),ch.end()));}if(ok)for(int v:order){vector<int>ch;for(int u:g[v])if(u!=par[v])ch.push_back(h[u]);if(ch.size()==1&&ch[0]>1)ok=false;}cout<<(ok?"YES":"NO")<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<int>d(n+1,0);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;++d[a];++d[b];}cout<<(d[1]>1?"YES":"NO")<<"\\n";`)],
  },
  "str-longest-common-prefix": {
    solution: cpp(`int n;cin>>n;vector<string>w(n);for(auto&s:w)cin>>s;string p=w[0];for(int i=1;i<n;++i){while(w[i].compare(0,p.size(),p)!=0)p.pop_back();}cout<<(p.empty()?"-":p)<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<string>w(n);for(auto&s:w)cin>>s;size_t m=w[0].size();for(auto&s:w)m=min(m,s.size());string p=w[0].substr(0,m);cout<<(p.empty()?"-":p)<<"\\n";`)],
  },
  "str-reverse-words": {
    solution: cpp(`vector<string>w;string t;while(cin>>t)w.push_back(t);for(int i=(int)w.size()-1;i>=0;--i)cout<<w[i]<<(i?" ":"\\n");`),
    wrong: [cpp(`vector<string>w;string t;while(cin>>t)w.push_back(t);string s;for(size_t i=0;i<w.size();++i)s+=w[i]+(i+1<w.size()?" ":"");reverse(s.begin(),s.end());cout<<s<<"\\n";`)],
  },
  "merge-sort-manual": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;vector<long long>c;c.reserve(n+m);merge(a.begin(),a.end(),b.begin(),b.end(),back_inserter(c));for(size_t i=0;i<c.size();++i)cout<<c[i]<<(i+1<c.size()?" ":"\\n");`),
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;for(long long x:b)a.push_back(x);for(size_t i=0;i<a.size();++i)cout<<a[i]<<(i+1<a.size()?" ":"\\n");`)],
  },
  "bucket-by-key": {
    solution: cpp(`int n;cin>>n;vector<pair<int,int>>v(n);for(auto&p:v)cin>>p.first>>p.second;sort(v.begin(),v.end(),[](auto&a,auto&b){return a.second!=b.second?a.second>b.second:a.first<b.first;});for(int i=0;i<n;++i)cout<<v[i].first<<(i+1<n?" ":"\\n");`),
    wrong: [cpp(`int n;cin>>n;vector<pair<int,int>>v(n);for(auto&p:v)cin>>p.first>>p.second;stable_sort(v.begin(),v.end(),[](auto&a,auto&b){return a.second>b.second;});for(int i=0;i<n;++i)cout<<v[i].first<<(i+1<n?" ":"\\n");`)],
  },
  "bt-generate-binary": {
    solution: cpp(`int n;cin>>n;cout<<(1LL<<n)<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;cout<<(1LL<<(n-1))<<"\\n";`)],
  },
  "bt-no-adjacent-ones": {
    solution: cpp(`int n;cin>>n;long long a=1,b=2;for(int i=1;i<n;++i){long long c=a+b;a=b;b=c;}cout<<b<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;cout<<(1LL<<n)<<"\\n";`)],
  },
  "bt-sudoku-row": {
    solution: cpp(`int z=0;for(int i=0;i<9;++i){int x;cin>>x;if(x==0)++z;}long long f=1;for(int i=2;i<=z;++i)f*=i;cout<<f<<"\\n";`),
    wrong: [cpp(`int z=0;for(int i=0;i<9;++i){int x;cin>>x;if(x==0)++z;}cout<<z<<"\\n";`)],
  },
  "bt-string-permutations": {
    solution: cpp(`string s;cin>>s;int c[26]={0};for(char ch:s)++c[ch-97];long long f=1;for(int i=2;i<=(int)s.size();++i)f*=i;for(int i=0;i<26;++i){long long g=1;for(int j=2;j<=c[i];++j)g*=j;f/=g;}cout<<f<<"\\n";`),
    wrong: [cpp(`string s;cin>>s;long long f=1;for(int i=2;i<=(int)s.size();++i)f*=i;cout<<f<<"\\n";`)],
  },
  "bt-count-paths-grid": {
    solution: cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;vector<vector<long long>>dp(r,vector<long long>(c,0));for(int y=0;y<r;++y)for(int x=0;x<c;++x){if(g[y][x]==35)continue;if(!y&&!x)dp[y][x]=1;else dp[y][x]=(y?dp[y-1][x]:0)+(x?dp[y][x-1]:0);}cout<<dp[r-1][c-1]<<"\\n";`),
    wrong: [cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;vector<vector<long long>>dp(r,vector<long long>(c,0));for(int y=0;y<r;++y)for(int x=0;x<c;++x){if(!y&&!x)dp[y][x]=1;else dp[y][x]=(y?dp[y-1][x]:0)+(x?dp[y][x-1]:0);}cout<<dp[r-1][c-1]<<"\\n";`)],
  },
  "bt-sum-combinations": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>dp(n+1,0);dp[0]=1;for(int v=1;v<=k;++v)for(int s=v;s<=n;++s)dp[s]+=dp[s-v];cout<<dp[n]<<"\\n";`),
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>dp(n+1,0);dp[0]=1;for(int s=1;s<=n;++s)for(int v=1;v<=k;++v)if(s>=v)dp[s]+=dp[s-v];cout<<dp[n]<<"\\n";`)],
  },
  "bt-place-rooks": {
    solution: cpp(`long long n,k;cin>>n>>k;auto C=[](long long a,long long b){long long r=1;for(long long i=0;i<b;++i){r=r*(a-i)/(i+1);}return r;};long long f=1;for(long long i=2;i<=k;++i)f*=i;cout<<C(n,k)*C(n,k)*f<<"\\n";`),
    wrong: [cpp(`long long n,k;cin>>n>>k;auto C=[](long long a,long long b){long long r=1;for(long long i=0;i<b;++i){r=r*(a-i)/(i+1);}return r;};cout<<C(n,k)*C(n,k)<<"\\n";`)],
  },
  "subset-generate-count": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;long long c=0;for(int m=0;m<(1<<n);++m){long long s=0;for(int b=0;b<n;++b)if(m>>b&1)s+=a[b];if(s<=k)++c;}cout<<c<<"\\n";`),
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;long long c=0;for(int m=1;m<(1<<n);++m){long long s=0;for(int b=0;b<n;++b)if(m>>b&1)s+=a[b];if(s<=k)++c;}cout<<c<<"\\n";`)],
  },
  "permutation-rank": {
    solution: cpp(`int n;cin>>n;vector<int>p(n);for(auto&x:p)cin>>x;vector<int>rest=p;sort(rest.begin(),rest.end());long long rank=1;for(int k=0;k<n;++k){int idx=find(rest.begin(),rest.end(),p[k])-rest.begin();long long f=1;for(int i=2;i<=n-k-1;++i)f*=i;rank+=idx*f;rest.erase(rest.begin()+idx);}cout<<rank<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<int>p(n);for(auto&x:p)cin>>x;vector<int>rest=p;sort(rest.begin(),rest.end());long long rank=0;for(int k=0;k<n;++k){int idx=find(rest.begin(),rest.end(),p[k])-rest.begin();long long f=1;for(int i=2;i<=n-k-1;++i)f*=i;rank+=idx*f;rest.erase(rest.begin()+idx);}cout<<rank<<"\\n";`)],
  },
  "bt-partition-into-k": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;long long tot=0;for(long long x:a)tot+=x;if(tot%k){cout<<"NO\\n";return 0;}long long target=tot/k;sort(a.rbegin(),a.rend());if(a[0]>target){cout<<"NO\\n";return 0;}vector<long long>b(k,0);function<bool(int)>rec=[&](int i){if(i==n)return true;set<long long>seen;for(int j=0;j<k;++j){if(b[j]+a[i]>target||seen.count(b[j]))continue;seen.insert(b[j]);b[j]+=a[i];if(rec(i+1))return true;b[j]-=a[i];}return false;};cout<<(rec(0)?"YES":"NO")<<"\\n";`),
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;long long tot=0;for(long long x:a)tot+=x;cout<<(tot%k==0?"YES":"NO")<<"\\n";`)],
  },
  "bt-word-paths": {
    solution: cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;string w;cin>>w;vector<vector<char>>used(r,vector<char>(c,0));function<bool(int,int,int)>rec=[&](int y,int x,int k)->bool{if(k==(int)w.size())return true;if(y<0||y>=r||x<0||x>=c||used[y][x]||g[y][x]!=w[k])return false;used[y][x]=1;int dy[]={1,-1,0,0},dx[]={0,0,1,-1};for(int t=0;t<4;++t)if(rec(y+dy[t],x+dx[t],k+1)){used[y][x]=0;return true;}used[y][x]=0;return false;};for(int y=0;y<r;++y)for(int x=0;x<c;++x)if(rec(y,x,0)){cout<<"YES\\n";return 0;}cout<<"NO\\n";`),
    wrong: [cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;string w;cin>>w;function<bool(int,int,int)>rec=[&](int y,int x,int k)->bool{if(k==(int)w.size())return true;if(y<0||y>=r||x<0||x>=c||g[y][x]!=w[k])return false;int dy[]={1,-1,0,0},dx[]={0,0,1,-1};for(int t=0;t<4;++t)if(rec(y+dy[t],x+dx[t],k+1))return true;return false;};for(int y=0;y<r;++y)for(int x=0;x<c;++x)if(rec(y,x,0)){cout<<"YES\\n";return 0;}cout<<"NO\\n";`)],
  },
  "bt-knight-moves": {
    solution: cpp(`int r1,c1,r2,c2;cin>>r1>>c1>>r2>>c2;if(r1==r2&&c1==c2){cout<<"0\\n";return 0;}vector<vector<int>>d(9,vector<int>(9,-1));queue<pair<int,int>>q;d[r1][c1]=0;q.push({r1,c1});int dr[]={1,2,-1,-2,1,2,-1,-2},dc[]={2,1,2,1,-2,-1,-2,-1};while(!q.empty()){auto[r,c]=q.front();q.pop();for(int k=0;k<8;++k){int nr=r+dr[k],nc=c+dc[k];if(nr>=1&&nr<=8&&nc>=1&&nc<=8&&d[nr][nc]<0){d[nr][nc]=d[r][c]+1;if(nr==r2&&nc==c2){cout<<d[nr][nc]<<"\\n";return 0;}q.push({nr,nc});}}}cout<<"-1\\n";`),
    wrong: [cpp(`int r1,c1,r2,c2;cin>>r1>>c1>>r2>>c2;cout<<max(abs(r1-r2),abs(c1-c2))<<"\\n";`)],
  },
  "dp-max-product-subarray": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long best=a[0],hi=a[0],lo=a[0];for(int i=1;i<n;++i){long long c1=a[i],c2=hi*a[i],c3=lo*a[i];hi=max(c1,max(c2,c3));lo=min(c1,min(c2,c3));best=max(best,hi);}cout<<best<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long best=a[0],cur=a[0];for(int i=1;i<n;++i){cur=max(a[i],cur*a[i]);best=max(best,cur);}cout<<best<<"\\n";`)],
  },
  "adv-inversions-fast": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>tmp(n);long long c=0;function<void(int,int)>ms=[&](int l,int r){if(r-l<2)return;int m=(l+r)/2;ms(l,m);ms(m,r);int i=l,j=m,k=l;while(i<m&&j<r){if(a[i]<=a[j])tmp[k++]=a[i++];else{tmp[k++]=a[j++];c+=m-i;}}while(i<m)tmp[k++]=a[i++];while(j<r)tmp[k++]=a[j++];for(int t=l;t<r;++t)a[t]=tmp[t];};ms(0,n);cout<<c<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long c=0;for(int i=0;i+1<n;++i)if(a[i]>a[i+1])++c;cout<<c<<"\\n";`)],
  },
  "adv-lis-nlogn": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>t;for(long long x:a){auto it=lower_bound(t.begin(),t.end(),x);if(it==t.end())t.push_back(x);else *it=x;}cout<<t.size()<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>t;for(long long x:a){auto it=upper_bound(t.begin(),t.end(),x);if(it==t.end())t.push_back(x);else *it=x;}cout<<t.size()<<"\\n";`)],
  },
  "adv-expected-rolls": {
    solution: cpp(`long long n;cin>>n;cout<<fixed<<setprecision(6)<<(double)n<<"\\n";`),
    wrong: [cpp(`long long n;cin>>n;cout<<fixed<<setprecision(6)<<(double)n/2<<"\\n";`)],
  },
  "adv-digit-dp-count": {
    solution: cpp(`long long n;int k;cin>>n>>k;long long c=0;for(long long v=1;v<=n;++v){long long s=0,t=v;while(t){s+=t%10;t/=10;}if(s==k)++c;}cout<<c<<"\\n";`),
    wrong: [cpp(`long long n;int k;cin>>n>>k;long long c=0;for(long long v=1;v<=n;++v){long long s=0,t=v;while(t){s+=t%10;t/=10;}if(s<=k)++c;}cout<<c<<"\\n";`)],
  },
  "sparse-min": {
    solution: cpp(`int n,q;cin>>n>>q;int L=1;while((1<<L)<=n)++L;
vector<vector<long long>>t(L,vector<long long>(n));
for(auto&x:t[0])cin>>x;
for(int j=1;j<L;++j)for(int i=0;i+(1<<j)<=n;++i)t[j][i]=min(t[j-1][i],t[j-1][i+(1<<(j-1))]);
while(q--){int l,r;cin>>l>>r;--l;int j=31-__builtin_clz(r-l);cout<<min(t[j][l],t[j][r-(1<<j)])<<'\\n';}`),
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int l,r;cin>>l>>r;long long m=LLONG_MAX;for(int i=l;i<r&&i<n;++i)m=min(m,a[i]);cout<<(m==LLONG_MAX?a[n-1]:m)<<"\\n";}`)],
  },
  "game-nim": {
    solution: cpp(`int n;cin>>n;long long x=0,v;while(n--){cin>>v;x^=v;}cout<<(x?"WIN":"LOSE")<<"\\n";`),
    wrong: [cpp(`int n;cin>>n;long long s=0,v;while(n--){cin>>v;s+=v;}cout<<(s%2?"WIN":"LOSE")<<"\\n";`)],
  },
  "mo-offline-distinct": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int l,r;cin>>l>>r;set<long long>s;for(int i=l-1;i<r;++i)s.insert(a[i]);cout<<s.size()<<"\\n";}`),
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int l,r;cin>>l>>r;cout<<r-l+1<<"\\n";}`)],
  },
  "matrix-power-fib": {
    solution: cpp(`long long n;cin>>n;const long long M=1000000007;auto mul=[&](array<long long,4>A,array<long long,4>B){return array<long long,4>{(A[0]*B[0]+A[1]*B[2])%M,(A[0]*B[1]+A[1]*B[3])%M,(A[2]*B[0]+A[3]*B[2])%M,(A[2]*B[1]+A[3]*B[3])%M};};array<long long,4>r{1,0,0,1},b{1,1,1,0};long long e=n-1;while(e>0){if(e&1)r=mul(r,b);b=mul(b,b);e>>=1;}cout<<r[0]%M<<"\\n";`),
    wrong: [cpp(`long long n;cin>>n;const long long M=1000000007;auto mul=[&](array<long long,4>A,array<long long,4>B){return array<long long,4>{(A[0]*B[0]+A[1]*B[2])%M,(A[0]*B[1]+A[1]*B[3])%M,(A[2]*B[0]+A[3]*B[2])%M,(A[2]*B[1]+A[3]*B[3])%M};};array<long long,4>r{1,0,0,1},b{1,1,1,0};long long e=n;while(e>0){if(e&1)r=mul(r,b);b=mul(b,b);e>>=1;}cout<<r[0]%M<<"\\n";`)],
  },
  "two-sat-simple": {
    solution: cpp(`int n,m;cin>>n>>m;vector<pair<int,int>>cl(m);for(auto&p:cl)cin>>p.first>>p.second;for(int mask=0;mask<(1<<n);++mask){bool ok=true;for(auto&[x,y]:cl){bool vx=((mask>>(abs(x)-1))&1)==(x>0);bool vy=((mask>>(abs(y)-1))&1)==(y>0);if(!vx&&!vy){ok=false;break;}}if(ok){cout<<"YES\\n";return 0;}}cout<<"NO\\n";`),
    wrong: [cpp(`int n,m;cin>>n>>m;vector<pair<int,int>>cl(m);for(auto&p:cl)cin>>p.first>>p.second;for(int mask=0;mask<(1<<n);++mask){bool ok=true;for(auto&[x,y]:cl){bool vx=(mask>>(abs(x)-1))&1;bool vy=(mask>>(abs(y)-1))&1;if(!vx&&!vy){ok=false;break;}}if(ok){cout<<"YES\\n";return 0;}}cout<<"NO\\n";`)],
  },
  "hld-path-sum": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}while(q--){int u,v;cin>>u>>v;vector<int>par(n+1,0);vector<char>seen(n+1,0);queue<int>bq;seen[u]=1;bq.push(u);while(!bq.empty()){int x=bq.front();bq.pop();for(int y:g[x])if(!seen[y]){seen[y]=1;par[y]=x;bq.push(y);}}long long s=0;int cur=v;while(true){s+=val[cur];if(cur==u)break;cur=par[cur];}cout<<s<<"\\n";}`),
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;}while(q--){int u,v;cin>>u>>v;cout<<(u==v?val[u]:val[u]+val[v])<<"\\n";}`)],
  },
  "string-min-period": {
    solution: cpp(`string s;cin>>s;int n=s.size();vector<int>pi(n,0);
for(int i=1;i<n;++i){int k=pi[i-1];while(k>0&&s[i]!=s[k])k=pi[k-1];if(s[i]==s[k])++k;pi[i]=k;}
cout<<n-pi[n-1]<<"\\n";`),
    // Two ways to lose the period: insisting it divide n, and a prefix function that gives up on the first mismatch instead of falling back through the border chain.
    wrong: [cpp(`string s;cin>>s;int n=s.size();vector<int>pi(n,0);
for(int i=1;i<n;++i){int k=pi[i-1];while(k>0&&s[i]!=s[k])k=pi[k-1];if(s[i]==s[k])++k;pi[i]=k;}
int p=n-pi[n-1];if(n%p!=0)p=n;cout<<p<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();vector<int>pi(n,0);
for(int i=1;i<n;++i){int k=pi[i-1];if(s[i]==s[k])pi[i]=k+1;else pi[i]=0;}
cout<<n-pi[n-1]<<"\\n";`)],
  },
  "string-all-borders": {
    solution: cpp(`string s;cin>>s;int n=s.size();vector<int>pi(n,0);
for(int i=1;i<n;++i){int k=pi[i-1];while(k>0&&s[i]!=s[k])k=pi[k-1];if(s[i]==s[k])++k;pi[i]=k;}
vector<int>b;for(int k=pi[n-1];k>0;k=pi[k-1])b.push_back(k);
if(b.empty()){cout<<-1<<"\\n";return 0;}
reverse(b.begin(),b.end());
for(size_t i=0;i<b.size();++i)cout<<b[i]<<(i+1<b.size()?" ":"\\n");`),
    // The chain comes out longest-first; forgetting to turn it around prints a correct set in the wrong order. The second miss reports only the longest border.
    wrong: [cpp(`string s;cin>>s;int n=s.size();vector<int>pi(n,0);
for(int i=1;i<n;++i){int k=pi[i-1];while(k>0&&s[i]!=s[k])k=pi[k-1];if(s[i]==s[k])++k;pi[i]=k;}
vector<int>b;for(int k=pi[n-1];k>0;k=pi[k-1])b.push_back(k);
if(b.empty()){cout<<-1<<"\\n";return 0;}
for(size_t i=0;i<b.size();++i)cout<<b[i]<<(i+1<b.size()?" ":"\\n");`), cpp(`string s;cin>>s;int n=s.size();vector<int>pi(n,0);
for(int i=1;i<n;++i){int k=pi[i-1];while(k>0&&s[i]!=s[k])k=pi[k-1];if(s[i]==s[k])++k;pi[i]=k;}
if(pi[n-1]==0){cout<<-1<<"\\n";return 0;}
cout<<pi[n-1]<<"\\n";`)],
  },
  "manacher-longest-pal": {
    solution: cpp(`string s;cin>>s;int n=s.size();string t="#";for(char c:s){t+=c;t+='#';}
int m=t.size();vector<int>p(m,0);int l=0,r=-1,best=0;
for(int i=0;i<m;++i){int k=(i>r)?1:min(p[l+r-i],r-i+1);
while(i-k>=0&&i+k<m&&t[i-k]==t[i+k])++k;
p[i]=k;if(i+k-1>r){l=i-k+1;r=i+k-1;}
best=max(best,k-1);}
cout<<best<<"\\n";`),
    // The radius in the padded string is one more than the length in the original; and a version that skips the padding sees only odd-length palindromes.
    wrong: [cpp(`string s;cin>>s;int n=s.size();string t="#";for(char c:s){t+=c;t+='#';}
int m=t.size();vector<int>p(m,0);int l=0,r=-1,best=0;
for(int i=0;i<m;++i){int k=(i>r)?1:min(p[l+r-i],r-i+1);
while(i-k>=0&&i+k<m&&t[i-k]==t[i+k])++k;
p[i]=k;if(i+k-1>r){l=i-k+1;r=i+k-1;}
best=max(best,k);}
cout<<best<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();int best=1;
for(int c=0;c<n;++c){int k=0;while(c-k>=0&&c+k<n&&s[c-k]==s[c+k])++k;best=max(best,2*k-1);}
cout<<best<<"\\n";`)],
  },
  "count-palindromic-substrings": {
    solution: cpp(`string s;cin>>s;int n=s.size();string t="#";for(char c:s){t+=c;t+='#';}
int m=t.size();vector<int>p(m,0);int l=0,r=-1;long long total=0;
for(int i=0;i<m;++i){int k=(i>r)?1:min(p[l+r-i],r-i+1);
while(i-k>=0&&i+k<m&&t[i-k]==t[i+k])++k;
p[i]=k;if(i+k-1>r){l=i-k+1;r=i+k-1;}
total+=k/2;}
cout<<total<<"\\n";`),
    // Off by one in how many real palindromes a padded radius stands for, and a 32-bit accumulator that overflows on a long run of equal letters.
    wrong: [cpp(`string s;cin>>s;int n=s.size();string t="#";for(char c:s){t+=c;t+='#';}
int m=t.size();vector<int>p(m,0);int l=0,r=-1;long long total=0;
for(int i=0;i<m;++i){int k=(i>r)?1:min(p[l+r-i],r-i+1);
while(i-k>=0&&i+k<m&&t[i-k]==t[i+k])++k;
p[i]=k;if(i+k-1>r){l=i-k+1;r=i+k-1;}
total+=(k+1)/2;}
cout<<total<<"\\n";`)],
  },
  "segtree-point-max": {
    solution: cpp(`int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;
vector<long long>tr(2*sz,LLONG_MIN);
for(int i=0;i<n;++i)cin>>tr[sz+i];
for(int i=sz-1;i>=1;--i)tr[i]=max(tr[2*i],tr[2*i+1]);
while(q--){int type;cin>>type;
if(type==1){int i;long long v;cin>>i>>v;int p=sz+i-1;tr[p]=v;for(p>>=1;p>=1;p>>=1)tr[p]=max(tr[2*p],tr[2*p+1]);}
else{int l,r;cin>>l>>r;long long best=LLONG_MIN;
for(int a=sz+l-1,b=sz+r;a<b;a>>=1,b>>=1){if(a&1)best=max(best,tr[a++]);if(b&1)best=max(best,tr[--b]);}
cout<<best<<"\\n";}}`),
    // Zero is the neutral element for a sum, not for a maximum; on an all-negative array the tree answers 0.
    wrong: [cpp(`int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;
vector<long long>tr(2*sz,0);
for(int i=0;i<n;++i)cin>>tr[sz+i];
for(int i=sz-1;i>=1;--i)tr[i]=max(tr[2*i],tr[2*i+1]);
while(q--){int type;cin>>type;
if(type==1){int i;long long v;cin>>i>>v;int p=sz+i-1;tr[p]=v;for(p>>=1;p>=1;p>>=1)tr[p]=max(tr[2*p],tr[2*p+1]);}
else{int l,r;cin>>l>>r;long long best=0;
for(int a=sz+l-1,b=sz+r;a<b;a>>=1,b>>=1){if(a&1)best=max(best,tr[a++]);if(b&1)best=max(best,tr[--b]);}
cout<<best<<"\\n";}}`)],
  },
  "segtree-lazy-range-add": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n+1,0);
for(int i=1;i<=n;++i)cin>>a[i];
vector<long long>sum(4*n,0),lz(4*n,0);
function<void(int,int,int)>build=[&](int node,int lo,int hi){
if(lo==hi){sum[node]=a[lo];return;}int mid=(lo+hi)/2;
build(2*node,lo,mid);build(2*node+1,mid+1,hi);sum[node]=sum[2*node]+sum[2*node+1];};
build(1,1,n);
function<void(int,int,int)>push=[&](int node,int lo,int hi){
if(lz[node]==0)return;int mid=(lo+hi)/2;
sum[2*node]+=lz[node]*(mid-lo+1);lz[2*node]+=lz[node];
sum[2*node+1]+=lz[node]*(hi-mid);lz[2*node+1]+=lz[node];lz[node]=0;};
function<void(int,int,int,int,int,long long)>upd=[&](int node,int lo,int hi,int l,int r,long long v){
if(r<lo||hi<l)return;
if(l<=lo&&hi<=r){sum[node]+=v*(hi-lo+1);lz[node]+=v;return;}
push(node,lo,hi);int mid=(lo+hi)/2;
upd(2*node,lo,mid,l,r,v);upd(2*node+1,mid+1,hi,l,r,v);sum[node]=sum[2*node]+sum[2*node+1];};
function<long long(int,int,int,int,int)>qry=[&](int node,int lo,int hi,int l,int r)->long long{
if(r<lo||hi<l)return 0;
if(l<=lo&&hi<=r)return sum[node];
push(node,lo,hi);int mid=(lo+hi)/2;
return qry(2*node,lo,mid,l,r)+qry(2*node+1,mid+1,hi,l,r);};
while(q--){int type;cin>>type;
if(type==1){int l,r;long long v;cin>>l>>r>>v;upd(1,1,n,l,r,v);}
else{int l,r;cin>>l>>r;cout<<qry(1,1,n,l,r)<<"\\n";}}`),
    // The classic lazy slip: adding v to a node's sum instead of v times the length of the node's range.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n+1,0);
for(int i=1;i<=n;++i)cin>>a[i];
vector<long long>sum(4*n,0),lz(4*n,0);
function<void(int,int,int)>build=[&](int node,int lo,int hi){
if(lo==hi){sum[node]=a[lo];return;}int mid=(lo+hi)/2;
build(2*node,lo,mid);build(2*node+1,mid+1,hi);sum[node]=sum[2*node]+sum[2*node+1];};
build(1,1,n);
function<void(int,int,int)>push=[&](int node,int lo,int hi){
if(lz[node]==0)return;
sum[2*node]+=lz[node];lz[2*node]+=lz[node];
sum[2*node+1]+=lz[node];lz[2*node+1]+=lz[node];lz[node]=0;};
function<void(int,int,int,int,int,long long)>upd=[&](int node,int lo,int hi,int l,int r,long long v){
if(r<lo||hi<l)return;
if(l<=lo&&hi<=r){sum[node]+=v;lz[node]+=v;return;}
push(node,lo,hi);int mid=(lo+hi)/2;
upd(2*node,lo,mid,l,r,v);upd(2*node+1,mid+1,hi,l,r,v);sum[node]=sum[2*node]+sum[2*node+1];};
function<long long(int,int,int,int,int)>qry=[&](int node,int lo,int hi,int l,int r)->long long{
if(r<lo||hi<l)return 0;
if(l<=lo&&hi<=r)return sum[node];
push(node,lo,hi);int mid=(lo+hi)/2;
return qry(2*node,lo,mid,l,r)+qry(2*node+1,mid+1,hi,l,r);};
while(q--){int type;cin>>type;
if(type==1){int l,r;long long v;cin>>l>>r>>v;upd(1,1,n,l,r,v);}
else{int l,r;cin>>l>>r;cout<<qry(1,1,n,l,r)<<"\\n";}}`)],
  },
  "sparse-table-rmq": {
    solution: cpp(`int n,q;cin>>n>>q;vector<int>a(n);for(auto&x:a)cin>>x;
int LOG=1;while((1<<LOG)<=n)++LOG;
vector<vector<int>>sp(LOG,vector<int>(n));
sp[0]=a;
for(int k=1;k<LOG;++k)for(int i=0;i+(1<<k)<=n;++i)sp[k][i]=min(sp[k-1][i],sp[k-1][i+(1<<(k-1))]);
vector<int>lg(n+1,0);for(int i=2;i<=n;++i)lg[i]=lg[i/2]+1;
while(q--){int l,r;cin>>l>>r;--l;--r;int k=lg[r-l+1];
cout<<min(sp[k][l],sp[k][r-(1<<k)+1])<<"\\n";}`),
    // A log table built with lg[i] = lg[i/2] + 1 starting from i = 1 rounds the wrong way, and the two blocks then run off the end of the range.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<int>a(n);for(auto&x:a)cin>>x;
int LOG=2;while((1<<LOG)<=n+1)++LOG;
vector<vector<int>>sp(LOG,vector<int>(n));
sp[0]=a;
for(int k=1;k<LOG;++k)for(int i=0;i+(1<<k)<=n;++i)sp[k][i]=min(sp[k-1][i],sp[k-1][i+(1<<(k-1))]);
vector<int>lg(n+2,0);for(int i=1;i<=n;++i)lg[i]=lg[i/2]+1;
while(q--){int l,r;cin>>l>>r;--l;--r;int k=lg[r-l+1];
cout<<min(sp[k][l],sp[k][r-(1<<k)+1])<<"\\n";}`)],
  },
  "trie-max-xor": {
    solution: cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;
const int B=30;vector<array<int,2>>t(1,{-1,-1});
for(int x:a){int cur=0;
for(int b=B-1;b>=0;--b){int d=(x>>b)&1;
if(t[cur][d]<0){t.push_back({-1,-1});t[cur][d]=(int)t.size()-1;}
cur=t[cur][d];}}
int best=0;
for(int x:a){int cur=0,val=0;
for(int b=B-1;b>=0;--b){int d=((x>>b)&1)^1;
if(t[cur][d]>=0){val|=1<<b;cur=t[cur][d];}else cur=t[cur][d^1];}
best=max(best,val);}
cout<<best<<"\\n";`),
    // Pairing the maximum with the minimum is the guess everyone makes first; it is right often enough to survive small tests and wrong as soon as the top bits agree.
    wrong: [cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
cout<<(a.front()^a.back())<<"\\n";`)],
  },
  "scc-count": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1),rg(n+1);
for(int i=0;i<m;++i){int u,v;cin>>u>>v;g[u].push_back(v);rg[v].push_back(u);}
vector<char>seen(n+1,0);vector<int>order;order.reserve(n);
for(int s=1;s<=n;++s){if(seen[s])continue;
vector<pair<int,int>>st;st.push_back({s,0});seen[s]=1;
while(!st.empty()){auto&[u,i]=st.back();
if(i<(int)g[u].size()){int v=g[u][i++];if(!seen[v]){seen[v]=1;st.push_back({v,0});}}
else{order.push_back(u);st.pop_back();}}}
vector<char>done(n+1,0);int comps=0;
for(int idx=n-1;idx>=0;--idx){int s=order[idx];if(done[s])continue;
++comps;vector<int>st{s};done[s]=1;
while(!st.empty()){int u=st.back();st.pop_back();
for(int v:rg[u])if(!done[v]){done[v]=1;st.push_back(v);}}}
cout<<comps<<"\\n";`),
    // Ignoring direction turns the question into plain connectivity, which merges components that only reach each other one way.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);
for(int i=0;i<m;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<char>seen(n+1,0);int comps=0;
for(int s=1;s<=n;++s){if(seen[s])continue;++comps;
vector<int>st{s};seen[s]=1;
while(!st.empty()){int u=st.back();st.pop_back();
for(int v:g[u])if(!seen[v]){seen[v]=1;st.push_back(v);}}}
cout<<comps<<"\\n";`)],
  },
  "bridges-count": {
    solution: cpp(`int n,m;cin>>n>>m;
vector<vector<pair<int,int>>>g(n+1);
for(int i=0;i<m;++i){int u,v;cin>>u>>v;g[u].push_back({v,i});g[v].push_back({u,i});}
vector<int>tin(n+1,-1),low(n+1,0);int timer=0,bridges=0;
for(int s=1;s<=n;++s){if(tin[s]>=0)continue;
vector<array<int,3>>st;st.push_back({s,-1,0});tin[s]=low[s]=timer++;
while(!st.empty()){auto&fr=st.back();int u=fr[0];
if(fr[2]<(int)g[u].size()){auto[v,id]=g[u][fr[2]++];
if(id==fr[1])continue;
if(tin[v]>=0){low[u]=min(low[u],tin[v]);}
else{tin[v]=low[v]=timer++;st.push_back({v,id,0});}}
else{st.pop_back();
if(!st.empty()){int p=st.back()[0];low[p]=min(low[p],low[u]);
if(low[u]>tin[p])++bridges;}}}}
cout<<bridges<<"\\n";`),
    // Refusing to revisit the parent VERTEX rather than the parent EDGE makes a doubled edge invisible, so every doubled edge is reported as a bridge.
    wrong: [cpp(`int n,m;cin>>n>>m;
vector<vector<pair<int,int>>>g(n+1);
for(int i=0;i<m;++i){int u,v;cin>>u>>v;g[u].push_back({v,i});g[v].push_back({u,i});}
vector<int>tin(n+1,-1),low(n+1,0);int timer=0,bridges=0;
for(int s=1;s<=n;++s){if(tin[s]>=0)continue;
vector<array<int,3>>st;st.push_back({s,0,0});tin[s]=low[s]=timer++;
while(!st.empty()){auto&fr=st.back();int u=fr[0];
if(fr[2]<(int)g[u].size()){auto[v,id]=g[u][fr[2]++];
if(v==fr[1])continue;
if(tin[v]>=0){low[u]=min(low[u],tin[v]);}
else{tin[v]=low[v]=timer++;st.push_back({v,u,0});}}
else{st.pop_back();
if(!st.empty()){int p=st.back()[0];low[p]=min(low[p],low[u]);
if(low[u]>tin[p])++bridges;}}}}
cout<<bridges<<"\\n";`)],
  },
  "articulation-count": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);
for(int i=0;i<m;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>tin(n+1,-1),low(n+1,0);vector<char>cut(n+1,0);int timer=0;
for(int s=1;s<=n;++s){if(tin[s]>=0)continue;int rootKids=0;
vector<array<int,3>>st;st.push_back({s,-1,0});tin[s]=low[s]=timer++;
while(!st.empty()){auto&fr=st.back();int u=fr[0];
if(fr[2]<(int)g[u].size()){int v=g[u][fr[2]++];
if(v==fr[1])continue;
if(tin[v]>=0)low[u]=min(low[u],tin[v]);
else{tin[v]=low[v]=timer++;st.push_back({v,u,0});if(u==s)++rootKids;}}
else{st.pop_back();
if(!st.empty()){int p=st.back()[0];low[p]=min(low[p],low[u]);
if(p!=s&&low[u]>=tin[p])cut[p]=1;}}}
if(rootKids>=2)cut[s]=1;}
int total=0;for(int v=1;v<=n;++v)total+=cut[v];
cout<<total<<"\\n";`),
    // Applying the child rule to the root as well: the endpoint of a path has one child whose low value equals the root's discovery time, so it gets flagged.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);
for(int i=0;i<m;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>tin(n+1,-1),low(n+1,0);vector<char>cut(n+1,0);int timer=0;
for(int s=1;s<=n;++s){if(tin[s]>=0)continue;
vector<array<int,3>>st;st.push_back({s,-1,0});tin[s]=low[s]=timer++;
while(!st.empty()){auto&fr=st.back();int u=fr[0];
if(fr[2]<(int)g[u].size()){int v=g[u][fr[2]++];
if(v==fr[1])continue;
if(tin[v]>=0)low[u]=min(low[u],tin[v]);
else{tin[v]=low[v]=timer++;st.push_back({v,u,0});}}
else{st.pop_back();
if(!st.empty()){int p=st.back()[0];low[p]=min(low[p],low[u]);
if(low[u]>=tin[p])cut[p]=1;}}}}
int total=0;for(int v=1;v<=n;++v)total+=cut[v];
cout<<total<<"\\n";`)],
  },
  "zero-one-bfs": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,int>>>g(n+1);
for(int i=0;i<m;++i){int u,v,w;cin>>u>>v>>w;g[u].push_back({v,w});g[v].push_back({u,w});}
const int INF=INT_MAX/2;vector<int>d(n+1,INF);d[1]=0;
deque<int>dq;dq.push_back(1);
while(!dq.empty()){int u=dq.front();dq.pop_front();
for(auto[v,w]:g[u])if(d[u]+w<d[v]){d[v]=d[u]+w;if(w)dq.push_back(v);else dq.push_front(v);}}
cout<<(d[n]>=INF?-1:d[n])<<"\\n";`),
    // A plain BFS finds the path with the fewest edges, which is not the cheapest one once edges are free.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,int>>>g(n+1);
for(int i=0;i<m;++i){int u,v,w;cin>>u>>v>>w;g[u].push_back({v,w});g[v].push_back({u,w});}
const int INF=INT_MAX/2;vector<int>d(n+1,INF);d[1]=0;
queue<int>q;q.push(1);
while(!q.empty()){int u=q.front();q.pop();
for(auto[v,w]:g[u])if(d[v]>=INF){d[v]=d[u]+w;q.push(v);}}
cout<<(d[n]>=INF?-1:d[n])<<"\\n";`)],
  },
  "lca-binary-lifting": {
    solution: cpp(`int n,q;cin>>n>>q;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
int LOG=1;while((1<<LOG)<n)++LOG;++LOG;
vector<vector<int>>up(LOG,vector<int>(n+1,0));vector<int>dep(n+1,0);
{vector<int>st{1};vector<char>seen(n+1,0);seen[1]=1;up[0][1]=1;
while(!st.empty()){int u=st.back();st.pop_back();
for(int v:g[u])if(!seen[v]){seen[v]=1;dep[v]=dep[u]+1;up[0][v]=u;st.push_back(v);}}}
for(int k=1;k<LOG;++k)for(int v=1;v<=n;++v)up[k][v]=up[k-1][up[k-1][v]];
while(q--){int u,v;cin>>u>>v;int a=u,b=v;
if(dep[a]<dep[b])swap(a,b);
int diff=dep[a]-dep[b];
for(int k=0;k<LOG;++k)if(diff>>k&1)a=up[k][a];
if(a!=b){for(int k=LOG-1;k>=0;--k)if(up[k][a]!=up[k][b]){a=up[k][a];b=up[k][b];}
a=up[0][a];}
cout<<dep[u]+dep[v]-2*dep[a]<<"\\n";}`),
    // Lifting the deeper vertex but then forgetting that it may already BE the ancestor: the loop climbs one step too far and returns the parent of the true LCA.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
int LOG=1;while((1<<LOG)<n)++LOG;++LOG;
vector<vector<int>>up(LOG,vector<int>(n+1,0));vector<int>dep(n+1,0);
{vector<int>st{1};vector<char>seen(n+1,0);seen[1]=1;up[0][1]=1;
while(!st.empty()){int u=st.back();st.pop_back();
for(int v:g[u])if(!seen[v]){seen[v]=1;dep[v]=dep[u]+1;up[0][v]=u;st.push_back(v);}}}
for(int k=1;k<LOG;++k)for(int v=1;v<=n;++v)up[k][v]=up[k-1][up[k-1][v]];
while(q--){int u,v;cin>>u>>v;int a=u,b=v;
if(dep[a]<dep[b])swap(a,b);
int diff=dep[a]-dep[b];
for(int k=0;k<LOG;++k)if(diff>>k&1)a=up[k][a];
for(int k=LOG-1;k>=0;--k)if(up[k][a]!=up[k][b]){a=up[k][a];b=up[k][b];}
a=up[0][a];
cout<<dep[u]+dep[v]-2*dep[a]<<"\\n";}`)],
  },
  "euler-tour-subtree-sum": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>val(n+1);
for(int i=1;i<=n;++i)cin>>val[i];
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>tin(n+1,0),tout(n+1,0);int timer=0;
{vector<pair<int,int>>st;st.push_back({1,0});vector<char>seen(n+1,0);seen[1]=1;tin[1]=++timer;
while(!st.empty()){auto&[u,i]=st.back();
if(i<(int)g[u].size()){int v=g[u][i++];if(!seen[v]){seen[v]=1;tin[v]=++timer;st.push_back({v,0});}}
else{tout[u]=timer;st.pop_back();}}}
vector<long long>bit(n+2,0);
auto add=[&](int p,long long d){for(;p<=n;p+=p&-p)bit[p]+=d;};
auto pre=[&](int p){long long s=0;for(;p>0;p-=p&-p)s+=bit[p];return s;};
for(int v=1;v<=n;++v)add(tin[v],val[v]);
while(q--){int type;cin>>type;
if(type==1){int v;long long x;cin>>v>>x;add(tin[v],x-val[v]);val[v]=x;}
else{int v;cin>>v;cout<<pre(tout[v])-pre(tin[v]-1)<<"\\n";}}`),
    // Treating an update as an add rather than a replace: the tree accumulates the new value on top of the old one instead of the difference.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>val(n+1);
for(int i=1;i<=n;++i)cin>>val[i];
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>tin(n+1,0),tout(n+1,0);int timer=0;
{vector<pair<int,int>>st;st.push_back({1,0});vector<char>seen(n+1,0);seen[1]=1;tin[1]=++timer;
while(!st.empty()){auto&[u,i]=st.back();
if(i<(int)g[u].size()){int v=g[u][i++];if(!seen[v]){seen[v]=1;tin[v]=++timer;st.push_back({v,0});}}
else{tout[u]=timer;st.pop_back();}}}
vector<long long>bit(n+2,0);
auto add=[&](int p,long long d){for(;p<=n;p+=p&-p)bit[p]+=d;};
auto pre=[&](int p){long long s=0;for(;p>0;p-=p&-p)s+=bit[p];return s;};
for(int v=1;v<=n;++v)add(tin[v],val[v]);
while(q--){int type;cin>>type;
if(type==1){int v;long long x;cin>>v>>x;add(tin[v],x);val[v]=x;}
else{int v;cin>>v;cout<<pre(tout[v])-pre(tin[v]-1)<<"\\n";}}`)],
  },
  "tree-dp-independent-set": {
    solution: cpp(`int n;cin>>n;vector<long long>w(n+1);
for(int i=1;i<=n;++i)cin>>w[i];
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;order.reserve(n);
{vector<int>st{1};vector<char>seen(n+1,0);seen[1]=1;
while(!st.empty()){int u=st.back();st.pop_back();order.push_back(u);
for(int v:g[u])if(!seen[v]){seen[v]=1;par[v]=u;st.push_back(v);}}}
vector<long long>take(n+1,0),skip(n+1,0);
for(int i=n-1;i>=0;--i){int u=order[i];
take[u]+=w[u];
int p=par[u];if(p){take[p]+=skip[u];skip[p]+=max(take[u],skip[u]);}}
cout<<max(take[1],skip[1])<<"\\n";`),
    // Adding max(take, skip) of a child into the parent's TAKE state as well: the parent then keeps a child it is not allowed to keep.
    wrong: [cpp(`int n;cin>>n;vector<long long>w(n+1);
for(int i=1;i<=n;++i)cin>>w[i];
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;order.reserve(n);
{vector<int>st{1};vector<char>seen(n+1,0);seen[1]=1;
while(!st.empty()){int u=st.back();st.pop_back();order.push_back(u);
for(int v:g[u])if(!seen[v]){seen[v]=1;par[v]=u;st.push_back(v);}}}
vector<long long>take(n+1,0),skip(n+1,0);
for(int i=n-1;i>=0;--i){int u=order[i];
take[u]+=w[u];
int p=par[u];if(p){take[p]+=max(take[u],skip[u]);skip[p]+=max(take[u],skip[u]);}}
cout<<max(take[1],skip[1])<<"\\n";`)],
  },
  "tree-rerooting-distances": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;order.reserve(n);
{vector<int>st{1};vector<char>seen(n+1,0);seen[1]=1;
while(!st.empty()){int u=st.back();st.pop_back();order.push_back(u);
for(int v:g[u])if(!seen[v]){seen[v]=1;par[v]=u;st.push_back(v);}}}
vector<long long>sz(n+1,1),down(n+1,0),ans(n+1,0);
for(int i=n-1;i>=1;--i){int u=order[i],p=par[u];sz[p]+=sz[u];down[p]+=down[u]+sz[u];}
ans[1]=down[1];
for(int i=1;i<n;++i){int u=order[i],p=par[u];ans[u]=ans[p]+n-2*sz[u];}
for(int v=1;v<=n;++v)cout<<ans[v]<<(v<n?" ":"\\n");`),
    // Reporting the rooted answer for every vertex -- correct at the root, wrong everywhere else.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;order.reserve(n);
{vector<int>st{1};vector<char>seen(n+1,0);seen[1]=1;
while(!st.empty()){int u=st.back();st.pop_back();order.push_back(u);
for(int v:g[u])if(!seen[v]){seen[v]=1;par[v]=u;st.push_back(v);}}}
vector<long long>sz(n+1,1),down(n+1,0);
for(int i=n-1;i>=1;--i){int u=order[i],p=par[u];sz[p]+=sz[u];down[p]+=down[u]+sz[u];}
for(int v=1;v<=n;++v)cout<<down[v]<<(v<n?" ":"\\n");`)],
  },
  "tsp-bitmask": {
    solution: cpp(`int n;cin>>n;vector<vector<long long>>c(n,vector<long long>(n));
for(auto&row:c)for(auto&x:row)cin>>x;
if(n==1){cout<<0<<"\\n";return 0;}
const long long INF=(long long)4e18;
vector<vector<long long>>dp(1<<n,vector<long long>(n,INF));
dp[1][0]=0;
for(int mask=1;mask<(1<<n);++mask){if(!(mask&1))continue;
for(int u=0;u<n;++u){if(dp[mask][u]==INF)continue;
for(int v=0;v<n;++v){if(mask>>v&1)continue;
long long nd=dp[mask][u]+c[u][v];int nm=mask|(1<<v);
if(nd<dp[nm][v])dp[nm][v]=nd;}}}
long long best=INF;int full=(1<<n)-1;
for(int u=1;u<n;++u)if(dp[full][u]<INF)best=min(best,dp[full][u]+c[u][0]);
cout<<best<<"\\n";`),
    // The nearest-unvisited-city greedy: plausible, fast, and blind to what the trip home will cost.
    wrong: [cpp(`int n;cin>>n;vector<vector<long long>>c(n,vector<long long>(n));
for(auto&row:c)for(auto&x:row)cin>>x;
if(n==1){cout<<0<<"\\n";return 0;}
vector<char>used(n,0);used[0]=1;int cur=0;long long total=0;
for(int step=1;step<n;++step){int best=-1;
for(int v=0;v<n;++v)if(!used[v]&&(best<0||c[cur][v]<c[cur][best]))best=v;
total+=c[cur][best];used[best]=1;cur=best;}
total+=c[cur][0];
cout<<total<<"\\n";`)],
  },
  "bitmask-assignment": {
    solution: cpp(`int n;cin>>n;vector<vector<long long>>c(n,vector<long long>(n));
for(auto&row:c)for(auto&x:row)cin>>x;
const long long INF=(long long)4e18;
vector<long long>dp(1<<n,INF);dp[0]=0;
for(int mask=0;mask<(1<<n);++mask){if(dp[mask]==INF)continue;
int i=__builtin_popcount(mask);if(i==n)continue;
for(int jj=0;jj<n;++jj){if(mask>>jj&1)continue;
int nm=mask|(1<<jj);long long nd=dp[mask]+c[i][jj];
if(nd<dp[nm])dp[nm]=nd;}}
cout<<dp[(1<<n)-1]<<"\\n";`),
    // Taking the cheapest job in each row independently ignores that a job can only be used once.
    wrong: [cpp(`int n;cin>>n;vector<vector<long long>>c(n,vector<long long>(n));
for(auto&row:c)for(auto&x:row)cin>>x;
long long total=0;
for(int i=0;i<n;++i)total+=*min_element(c[i].begin(),c[i].end());
cout<<total<<"\\n";`)],
  },
  "floyd-all-pairs": {
    solution: cpp(`int n,m,q;cin>>n>>m>>q;
const long long INF=(long long)1e18;
vector<vector<long long>>d(n+1,vector<long long>(n+1,INF));
for(int v=1;v<=n;++v)d[v][v]=0;
for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;d[a][b]=min(d[a][b],w);}
for(int k=1;k<=n;++k)for(int i=1;i<=n;++i){if(d[i][k]==INF)continue;
for(int jj=1;jj<=n;++jj)if(d[k][jj]<INF&&d[i][k]+d[k][jj]<d[i][jj])d[i][jj]=d[i][k]+d[k][jj];}
while(q--){int u,v;cin>>u>>v;cout<<(d[u][v]==INF?-1:d[u][v])<<"\\n";}`),
    // The intermediate vertex k belongs in the outermost loop; with k innermost the relaxations happen in an order that misses longer chains.
    wrong: [cpp(`int n,m,q;cin>>n>>m>>q;
const long long INF=(long long)1e18;
vector<vector<long long>>d(n+1,vector<long long>(n+1,INF));
for(int v=1;v<=n;++v)d[v][v]=0;
for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;d[a][b]=min(d[a][b],w);}
for(int i=1;i<=n;++i)for(int jj=1;jj<=n;++jj)for(int k=1;k<=n;++k)
if(d[i][k]<INF&&d[k][jj]<INF&&d[i][k]+d[k][jj]<d[i][jj])d[i][jj]=d[i][k]+d[k][jj];
while(q--){int u,v;cin>>u>>v;cout<<(d[u][v]==INF?-1:d[u][v])<<"\\n";}`)],
  },
  "bellman-negative-cycle": {
    solution: cpp(`int n,m;cin>>n>>m;
vector<array<long long,3>>e(m);
for(int i=0;i<m;++i){long long a,b,w;cin>>a>>b>>w;e[i]={a,b,w};}
const long long INF=(long long)1e18;
vector<long long>d(n+1,INF);d[1]=0;
for(int it=0;it<n;++it){bool moved=false;
for(auto&[a,b,w]:e){if(d[a]==INF)continue;
if(d[a]+w<d[b]){d[b]=d[a]+w;moved=true;}}
if(!moved){cout<<"NO"<<"\\n";return 0;}
if(it==n-1){cout<<"YES"<<"\\n";return 0;}}
cout<<"NO"<<"\\n";`),
    // Starting every vertex at distance zero finds negative cycles anywhere in the graph, including the ones vertex 1 can never reach.
    wrong: [cpp(`int n,m;cin>>n>>m;
vector<array<long long,3>>e(m);
for(int i=0;i<m;++i){long long a,b,w;cin>>a>>b>>w;e[i]={a,b,w};}
vector<long long>d(n+1,0);
for(int it=0;it<n;++it){bool moved=false;
for(auto&[a,b,w]:e)if(d[a]+w<d[b]){d[b]=d[a]+w;moved=true;}
if(!moved){cout<<"NO"<<"\\n";return 0;}
if(it==n-1){cout<<"YES"<<"\\n";return 0;}}
cout<<"NO"<<"\\n";`)],
  },
  "bipartite-matching-kuhn": {
    solution: cpp(`int n,m,k;cin>>n>>m>>k;vector<vector<int>>g(n+1);
for(int i=0;i<k;++i){int a,b;cin>>a>>b;g[a].push_back(b);}
vector<int>owner(m+1,0);vector<int>stamp(m+1,0);int cur=0;
function<bool(int)>tryKuhn=[&](int u)->bool{
for(int v:g[u]){if(stamp[v]==cur)continue;stamp[v]=cur;
if(owner[v]==0||tryKuhn(owner[v])){owner[v]=u;return true;}}
return false;};
int total=0;
for(int u=1;u<=n;++u){++cur;if(tryKuhn(u))++total;}
cout<<total<<"\\n";`),
    // Plain greedy: take the first free partner and never reconsider. It matches two of the three in the first sample.
    wrong: [cpp(`int n,m,k;cin>>n>>m>>k;vector<vector<int>>g(n+1);
for(int i=0;i<k;++i){int a,b;cin>>a>>b;g[a].push_back(b);}
vector<char>busy(m+1,0);int total=0;
for(int u=1;u<=n;++u)for(int v:g[u])if(!busy[v]){busy[v]=1;++total;break;}
cout<<total<<"\\n";`)],
  },
  "topo-lexicographic": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);vector<int>deg(n+1,0);
for(int i=0;i<m;++i){int u,v;cin>>u>>v;g[u].push_back(v);++deg[v];}
priority_queue<int,vector<int>,greater<int>>pq;
for(int v=1;v<=n;++v)if(deg[v]==0)pq.push(v);
vector<int>out;out.reserve(n);
while(!pq.empty()){int u=pq.top();pq.pop();out.push_back(u);
for(int v:g[u])if(--deg[v]==0)pq.push(v);}
if((int)out.size()<n){cout<<-1<<"\\n";return 0;}
for(int i=0;i<n;++i)cout<<out[i]<<(i+1<n?" ":"\\n");`),
    // A plain FIFO queue gives a valid topological order but not the smallest one.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);vector<int>deg(n+1,0);
for(int i=0;i<m;++i){int u,v;cin>>u>>v;g[u].push_back(v);++deg[v];}
queue<int>pq;
for(int v=1;v<=n;++v)if(deg[v]==0)pq.push(v);
vector<int>out;out.reserve(n);
while(!pq.empty()){int u=pq.front();pq.pop();out.push_back(u);
for(int v:g[u])if(--deg[v]==0)pq.push(v);}
if((int)out.size()<n){cout<<-1<<"\\n";return 0;}
for(int i=0;i<n;++i)cout<<out[i]<<(i+1<n?" ":"\\n");`)],
  },
  "minimax-path": {
    solution: cpp(`int n,m;cin>>n>>m;
vector<array<long long,3>>e(m);
for(int i=0;i<m;++i){long long a,b,w;cin>>a>>b>>w;e[i]={w,a,b};}
sort(e.begin(),e.end());
vector<int>p(n+1);for(int v=1;v<=n;++v)p[v]=v;
function<int(int)>find=[&](int v){while(p[v]!=v){p[v]=p[p[v]];v=p[v];}return v;};
if(n==1){cout<<0<<"\\n";return 0;}
for(auto&[w,a,b]:e){int ra=find(a),rb=find(b);if(ra!=rb)p[ra]=rb;
if(find(1)==find(n)){cout<<w<<"\\n";return 0;}}
cout<<-1<<"\\n";`),
    // Answering with the ordinary shortest path: it minimises the total, which is a different question and picks the other route here.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,long long>>>g(n+1);
for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;g[a].push_back({b,w});g[b].push_back({a,w});}
const long long INF=(long long)1e18;vector<long long>d(n+1,INF);d[1]=0;
priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<>>pq;pq.push({0,1});
while(!pq.empty()){auto[du,u]=pq.top();pq.pop();if(du>d[u])continue;
for(auto[v,w]:g[u])if(du+w<d[v]){d[v]=du+w;pq.push({d[v],v});}}
cout<<(d[n]==INF?-1:d[n])<<"\\n";`)],
  },
  "dijkstra-count-paths": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,long long>>>g(n+1);
for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;g[a].push_back({b,w});g[b].push_back({a,w});}
const long long INF=(long long)4e18,MOD=1000000007;
vector<long long>d(n+1,INF),cnt(n+1,0);d[1]=0;cnt[1]=1;
priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<>>pq;pq.push({0,1});
while(!pq.empty()){auto[du,u]=pq.top();pq.pop();if(du>d[u])continue;
for(auto[v,w]:g[u]){long long nd=du+w;
if(nd<d[v]){d[v]=nd;cnt[v]=cnt[u];pq.push({nd,v});}
else if(nd==d[v])cnt[v]=(cnt[v]+cnt[u])%MOD;}}
cout<<(d[n]==INF?0:cnt[n])<<"\\n";`),
    // Adding the count in both branches instead of replacing it on the strictly-shorter one: a path that is later beaten still leaves its count behind.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,long long>>>g(n+1);
for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;g[a].push_back({b,w});g[b].push_back({a,w});}
const long long INF=(long long)4e18,MOD=1000000007;
vector<long long>d(n+1,INF),cnt(n+1,0);d[1]=0;cnt[1]=1;
priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<>>pq;pq.push({0,1});
while(!pq.empty()){auto[du,u]=pq.top();pq.pop();if(du>d[u])continue;
for(auto[v,w]:g[u]){long long nd=du+w;
if(nd<d[v]){d[v]=nd;pq.push({nd,v});}
if(nd<=d[v])cnt[v]=(cnt[v]+cnt[u])%MOD;}}
cout<<(d[n]==INF?0:cnt[n])<<"\\n";`)],
  },
  "ext-gcd-diophantine": {
    solution: cpp(`long long a,b,c;cin>>a>>b>>c;
function<long long(long long,long long,long long&,long long&)>eg=[&](long long p,long long q,long long&x,long long&y)->long long{
if(q==0){x=1;y=0;return p;}
long long x1,y1;long long g=eg(q,p%q,x1,y1);x=y1;y=x1-(p/q)*y1;return g;};
long long x0,y0;long long g=eg(a,b,x0,y0);
if(c%g!=0){cout<<-1<<"\\n";return 0;}
long long step=b/g;
__int128 xx=(__int128)x0*(c/g);
long long r=(long long)(xx%step);
if(r<0)r+=step;
cout<<r<<"\\n";`),
    // Taking the remainder of a negative product without correcting the sign: C++ gives a negative remainder, and "smallest non-negative" quietly becomes "most negative".
    wrong: [cpp(`long long a,b,c;cin>>a>>b>>c;
function<long long(long long,long long,long long&,long long&)>eg=[&](long long p,long long q,long long&x,long long&y)->long long{
if(q==0){x=1;y=0;return p;}
long long x1,y1;long long g=eg(q,p%q,x1,y1);x=y1;y=x1-(p/q)*y1;return g;};
long long x0,y0;long long g=eg(a,b,x0,y0);
if(c%g!=0){cout<<-1<<"\\n";return 0;}
long long step=b/g;
__int128 xx=(__int128)x0*(c/g);
cout<<(long long)(xx%step)<<"\\n";`)],
  },
  "crt-two-congruences": {
    solution: cpp(`long long r1,m1,r2,m2;cin>>r1>>m1>>r2>>m2;
function<long long(long long,long long,long long&,long long&)>eg=[&](long long p,long long q,long long&x,long long&y)->long long{
if(q==0){x=1;y=0;return p;}
long long x1,y1;long long g=eg(q,p%q,x1,y1);x=y1;y=x1-(p/q)*y1;return g;};
long long p,q;long long g=eg(m1,m2,p,q);
long long diff=r2-r1;
if(diff%g!=0){cout<<-1<<"\\n";return 0;}
long long lcm=m1/g*m2;
__int128 k=(__int128)p*(diff/g)%(m2/g);
__int128 x=(__int128)r1+(__int128)m1*k;
x%=lcm;if(x<0)x+=lcm;
cout<<(long long)x<<"\\n";`),
    // Assuming the moduli are coprime: the divisibility check disappears and an impossible pair gets an answer anyway.
    wrong: [cpp(`long long r1,m1,r2,m2;cin>>r1>>m1>>r2>>m2;
function<long long(long long,long long,long long&,long long&)>eg=[&](long long p,long long q,long long&x,long long&y)->long long{
if(q==0){x=1;y=0;return p;}
long long x1,y1;long long g=eg(q,p%q,x1,y1);x=y1;y=x1-(p/q)*y1;return g;};
long long p,q;eg(m1,m2,p,q);
long long lcm=m1*m2;
__int128 k=(__int128)p*(r2-r1)%m2;
__int128 x=(__int128)r1+(__int128)m1*k;
x%=lcm;if(x<0)x+=lcm;
cout<<(long long)x<<"\\n";`)],
  },
  "euler-phi-sum": {
    solution: cpp(`int n;cin>>n;vector<int>phi(n+1);
for(int i=0;i<=n;++i)phi[i]=i;
for(int p=2;p<=n;++p)if(phi[p]==p)for(int m=p;m<=n;m+=p)phi[m]-=phi[m]/p;
long long total=0;for(int i=1;i<=n;++i)total+=phi[i];
cout<<total<<"\\n";`),
    // A 32-bit accumulator: the sum passes 2^31 well before n reaches 10^6.
    wrong: [cpp(`int n;cin>>n;vector<int>phi(n+1);
for(int i=0;i<=n;++i)phi[i]=i;
for(int p=2;p<=n;++p)if(phi[p]==p)for(int m=p;m<=n;m+=p)phi[m]-=phi[m]/p;
int total=0;for(int i=1;i<=n;++i)total+=phi[i];
cout<<total<<"\\n";`)],
  },
  "miller-rabin-prime": {
    solution: cpp(`int q;cin>>q;
auto mulmod=[](unsigned long long a,unsigned long long b,unsigned long long m){return (unsigned long long)((__uint128_t)a*b%m);};
auto powmod=[&](unsigned long long a,unsigned long long e,unsigned long long m){unsigned long long r=1;a%=m;
while(e){if(e&1)r=mulmod(r,a,m);a=mulmod(a,a,m);e>>=1;}return r;};
auto isPrime=[&](unsigned long long n){
if(n<2)return false;
for(unsigned long long p:{2ULL,3ULL,5ULL,7ULL,11ULL,13ULL,17ULL,19ULL,23ULL,29ULL,31ULL,37ULL}){if(n%p==0)return n==p;}
unsigned long long d=n-1;int s=0;while((d&1)==0){d>>=1;++s;}
for(unsigned long long a:{2ULL,3ULL,5ULL,7ULL,11ULL,13ULL,17ULL,19ULL,23ULL,29ULL,31ULL,37ULL}){
unsigned long long x=powmod(a,d,n);
if(x==1||x==n-1)continue;
bool composite=true;
for(int i=1;i<s;++i){x=mulmod(x,x,n);if(x==n-1){composite=false;break;}}
if(composite)return false;}
return true;};
while(q--){unsigned long long n;cin>>n;cout<<(isPrime(n)?"YES":"NO")<<"\\n";}`),
    // The Fermat test without the square-root step: it declares the Carmichael numbers 561, 1105, 1729 and 2465 prime.
    wrong: [cpp(`int q;cin>>q;
auto mulmod=[](unsigned long long a,unsigned long long b,unsigned long long m){return (unsigned long long)((__uint128_t)a*b%m);};
auto powmod=[&](unsigned long long a,unsigned long long e,unsigned long long m){unsigned long long r=1;a%=m;
while(e){if(e&1)r=mulmod(r,a,m);a=mulmod(a,a,m);e>>=1;}return r;};
auto isPrime=[&](unsigned long long n){
if(n<2)return false;
if(n==2||n==3)return true;
if(n%2==0)return false;
for(unsigned long long a:{2ULL,3ULL})if(powmod(a%n,n-1,n)!=1)return false;
return true;};
while(q--){unsigned long long n;cin>>n;cout<<(isPrime(n)?"YES":"NO")<<"\\n";}`)],
  },
  "count-coprime-pairs": {
    solution: cpp(`int n;cin>>n;const int M=1000001;
vector<int>cnt(M,0);
for(int i=0;i<n;++i){int x;cin>>x;++cnt[x];}
vector<int>mu(M,1);vector<char>composite(M,0);vector<int>primes;
for(int i=2;i<M;++i){if(!composite[i]){primes.push_back(i);mu[i]=-1;}
for(int p:primes){long long v=(long long)p*i;if(v>=M)break;composite[v]=1;
if(i%p==0){mu[v]=0;break;}mu[v]=-mu[i];}}
long long total=0;
for(int d=1;d<M;++d){if(mu[d]==0)continue;
long long c=0;for(int m=d;m<M;m+=d)c+=cnt[m];
total+=(long long)mu[d]*c*(c-1)/2;}
cout<<total<<"\\n";`),
    // Counting pairs whose gcd is not divisible by any single prime -- inclusion without the exclusion, so pairs sharing two primes get subtracted twice.
    wrong: [cpp(`int n;cin>>n;const int M=1000001;
vector<int>cnt(M,0);
for(int i=0;i<n;++i){int x;cin>>x;++cnt[x];}
vector<char>composite(M,0);vector<int>primes;
for(int i=2;i<M;++i){if(!composite[i])primes.push_back(i);
for(int p:primes){long long v=(long long)p*i;if(v>=M)break;composite[v]=1;if(i%p==0)break;}}
long long total=(long long)n*(n-1)/2;
for(int p:primes){long long c=0;for(int m=p;m<M;m+=p)c+=cnt[m];
total-=c*(c-1)/2;}
cout<<total<<"\\n";`)],
  },
  "matrix-power-linear-rec": {
    solution: cpp(`long long k,n;cin>>k>>n;const long long MOD=1000000007;
vector<long long>c(k),f(k);
for(auto&x:c)cin>>x;
for(auto&x:f)cin>>x;
if(n<=k){cout<<f[n-1]<<"\\n";return 0;}
int K=(int)k;
auto mul=[&](const vector<vector<long long>>&A,const vector<vector<long long>>&B){
vector<vector<long long>>C(K,vector<long long>(K,0));
for(int i=0;i<K;++i)for(int t=0;t<K;++t){if(!A[i][t])continue;
for(int jj=0;jj<K;++jj)C[i][jj]=(C[i][jj]+A[i][t]*B[t][jj])%MOD;}
return C;};
vector<vector<long long>>M(K,vector<long long>(K,0)),R(K,vector<long long>(K,0));
for(int jj=0;jj<K;++jj)M[0][jj]=c[jj]%MOD;
for(int i=1;i<K;++i)M[i][i-1]=1;
for(int i=0;i<K;++i)R[i][i]=1;
long long e=n-k;
while(e){if(e&1)R=mul(R,M);M=mul(M,M);e>>=1;}
long long ans=0;
for(int jj=0;jj<K;++jj)ans=(ans+R[0][jj]*f[K-1-jj])%MOD;
cout<<ans<<"\\n";`),
    // Skipping the n <= k shortcut: the exponent n - k goes negative and, being unsigned in the shift loop, runs essentially forever or returns nonsense.
    wrong: [cpp(`long long k,n;cin>>k>>n;const long long MOD=1000000007;
vector<long long>c(k),f(k);
for(auto&x:c)cin>>x;
for(auto&x:f)cin>>x;
int K=(int)k;
auto mul=[&](const vector<vector<long long>>&A,const vector<vector<long long>>&B){
vector<vector<long long>>C(K,vector<long long>(K,0));
for(int i=0;i<K;++i)for(int t=0;t<K;++t){if(!A[i][t])continue;
for(int jj=0;jj<K;++jj)C[i][jj]=(C[i][jj]+A[i][t]*B[t][jj])%MOD;}
return C;};
vector<vector<long long>>M(K,vector<long long>(K,0)),R(K,vector<long long>(K,0));
for(int jj=0;jj<K;++jj)M[0][jj]=c[jj]%MOD;
for(int i=1;i<K;++i)M[i][i-1]=1;
for(int i=0;i<K;++i)R[i][i]=1;
long long e=n-k;
while(e>0){if(e&1)R=mul(R,M);M=mul(M,M);e>>=1;}
long long ans=0;
for(int jj=0;jj<K;++jj)ans=(ans+R[0][jj]*f[K-1-jj])%MOD;
cout<<ans<<"\\n";`)],
  },
  "closest-pair-points": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(auto&[x,y]:p)cin>>x>>y;
sort(p.begin(),p.end());
auto sq=[](long long v){return v*v;};
long long best=(long long)9e18;
set<pair<long long,long long>>strip;
int left=0;
for(int i=0;i<n;++i){
long long d=(long long)ceil(sqrt((long double)best));
while(left<i&&p[i].first-p[left].first>d){strip.erase({p[left].second,p[left].first});++left;}
auto lo=strip.lower_bound({p[i].second-d,LLONG_MIN});
auto hi=strip.upper_bound({p[i].second+d,LLONG_MAX});
for(auto it=lo;it!=hi;++it){
long long cur=sq(p[i].first-it->second)+sq(p[i].second-it->first);
if(cur<best)best=cur;}
strip.insert({p[i].second,p[i].first});}
cout<<best<<"\\n";`),
    // Comparing only neighbours in the x-sorted order: the closest pair is often far apart in that order, as it is on a square's diagonal-free layout.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(auto&[x,y]:p)cin>>x>>y;
sort(p.begin(),p.end());
auto sq=[](long long v){return v*v;};
long long best=(long long)9e18;
for(int i=0;i+1<n;++i){long long cur=sq(p[i].first-p[i+1].first)+sq(p[i].second-p[i+1].second);
if(cur<best)best=cur;}
cout<<best<<"\\n";`)],
  },
  "point-in-convex-polygon": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(auto&[x,y]:p)cin>>x>>y;
auto cross=[](pair<long long,long long>o,pair<long long,long long>a,pair<long long,long long>b){
return (a.first-o.first)*(b.second-o.second)-(a.second-o.second)*(b.first-o.first);};
int q;cin>>q;
while(q--){long long x,y;cin>>x>>y;pair<long long,long long>t{x,y};
if(cross(p[0],p[1],t)<0||cross(p[0],p[n-1],t)>0){cout<<"NO"<<"\\n";continue;}
int lo=1,hi=n-1;
while(hi-lo>1){int mid=(lo+hi)/2;
if(cross(p[0],p[mid],t)>=0)lo=mid;else hi=mid;}
cout<<(cross(p[lo],p[lo+1],t)>=0?"YES":"NO")<<"\\n";}`),
    // Requiring a strictly positive cross product treats every boundary point as outside, so a query landing on a vertex or an edge is rejected.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(auto&[x,y]:p)cin>>x>>y;
auto cross=[](pair<long long,long long>o,pair<long long,long long>a,pair<long long,long long>b){
return (a.first-o.first)*(b.second-o.second)-(a.second-o.second)*(b.first-o.first);};
int q;cin>>q;
while(q--){long long x,y;cin>>x>>y;pair<long long,long long>t{x,y};
bool ok=true;
for(int i=0;i<n;++i)if(cross(p[i],p[(i+1)%n],t)<=0)ok=false;
cout<<(ok?"YES":"NO")<<"\\n";}`)],
  },
  "segment-intersection": {
    solution: cpp(`long long x1,y1,x2,y2,x3,y3,x4,y4;
cin>>x1>>y1>>x2>>y2>>x3>>y3>>x4>>y4;
auto cross=[](long long ax,long long ay,long long bx,long long by,long long cx,long long cy){
long long v=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);return v>0?1:(v<0?-1:0);};
auto onSeg=[](long long ax,long long ay,long long bx,long long by,long long px,long long py){
return min(ax,bx)<=px&&px<=max(ax,bx)&&min(ay,by)<=py&&py<=max(ay,by);};
int d1=cross(x1,y1,x2,y2,x3,y3),d2=cross(x1,y1,x2,y2,x4,y4);
int d3=cross(x3,y3,x4,y4,x1,y1),d4=cross(x3,y3,x4,y4,x2,y2);
bool hit=false;
if(d1*d2<0&&d3*d4<0)hit=true;
if(d1==0&&onSeg(x1,y1,x2,y2,x3,y3))hit=true;
if(d2==0&&onSeg(x1,y1,x2,y2,x4,y4))hit=true;
if(d3==0&&onSeg(x3,y3,x4,y4,x1,y1))hit=true;
if(d4==0&&onSeg(x3,y3,x4,y4,x2,y2))hit=true;
cout<<(hit?"YES":"NO")<<"\\n";`),
    // Only the general straddle test: two collinear segments give all-zero cross products, and the product of zeros is not negative, so a genuine overlap is missed and a disjoint collinear pair is guessed at.
    wrong: [cpp(`long long x1,y1,x2,y2,x3,y3,x4,y4;
cin>>x1>>y1>>x2>>y2>>x3>>y3>>x4>>y4;
auto cross=[](long long ax,long long ay,long long bx,long long by,long long cx,long long cy){
long long v=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);return v>0?1:(v<0?-1:0);};
int d1=cross(x1,y1,x2,y2,x3,y3),d2=cross(x1,y1,x2,y2,x4,y4);
int d3=cross(x3,y3,x4,y4,x1,y1),d4=cross(x3,y3,x4,y4,x2,y2);
cout<<((d1*d2<=0&&d3*d4<=0)?"YES":"NO")<<"\\n";`)],
  },
  "picks-theorem-interior": {
    solution: cpp(`int n;cin>>n;vector<long long>x(n),y(n);
for(int i=0;i<n;++i)cin>>x[i]>>y[i];
long long twiceArea=0,boundary=0;
for(int i=0;i<n;++i){int jj=(i+1)%n;
twiceArea+=x[i]*y[jj]-x[jj]*y[i];
boundary+=__gcd(llabs(x[jj]-x[i]),llabs(y[jj]-y[i]));}
if(twiceArea<0)twiceArea=-twiceArea;
cout<<(twiceArea-boundary+2)/2<<"\\n";`),
    // Counting each edge's boundary points as the number of steps rather than gcd(|dx|,|dy|) -- correct for axis-parallel edges, wrong for any slanted one.
    wrong: [cpp(`int n;cin>>n;vector<long long>x(n),y(n);
for(int i=0;i<n;++i)cin>>x[i]>>y[i];
long long twiceArea=0,boundary=0;
for(int i=0;i<n;++i){int jj=(i+1)%n;
twiceArea+=x[i]*y[jj]-x[jj]*y[i];
boundary+=max(llabs(x[jj]-x[i]),llabs(y[jj]-y[i]));}
if(twiceArea<0)twiceArea=-twiceArea;
cout<<(twiceArea-boundary+2)/2<<"\\n";`)],
  },
  "grundy-subtraction-game": {
    solution: cpp(`int n,k;cin>>n>>k;vector<int>s(k);
for(auto&x:s)cin>>x;
vector<int>a(n);int mx=0;
for(auto&x:a){cin>>x;mx=max(mx,x);}
vector<int>g(mx+1,0);
for(int v=1;v<=mx;++v){vector<char>seen(k+2,0);
for(int t:s)if(t<=v){int gg=g[v-t];if(gg<=k+1)seen[gg]=1;}
int mex=0;while(mex<=k+1&&seen[mex])++mex;
g[v]=mex;}
int x=0;for(int v:a)x^=g[v];
cout<<(x?"First":"Second")<<"\\n";`),
    // Adding the pile Grundy numbers instead of XOR-ing them: a sum of 2 and 2 is non-zero while their XOR is zero, so a lost position is called a win.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<int>s(k);
for(auto&x:s)cin>>x;
vector<int>a(n);int mx=0;
for(auto&x:a){cin>>x;mx=max(mx,x);}
vector<int>g(mx+1,0);
for(int v=1;v<=mx;++v){vector<char>seen(k+2,0);
for(int t:s)if(t<=v){int gg=g[v-t];if(gg<=k+1)seen[gg]=1;}
int mex=0;while(mex<=k+1&&seen[mex])++mex;
g[v]=mex;}
long long x=0;for(int v:a)x+=g[v];
cout<<(x?"First":"Second")<<"\\n";`)],
  },
  "polygon-diameter": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(auto&[x,y]:p)cin>>x>>y;
sort(p.begin(),p.end());
p.erase(unique(p.begin(),p.end()),p.end());
int u=p.size();
auto cross=[](const pair<long long,long long>&o,const pair<long long,long long>&a,const pair<long long,long long>&b){
return (a.first-o.first)*(b.second-o.second)-(a.second-o.second)*(b.first-o.first);};
auto d2=[](const pair<long long,long long>&a,const pair<long long,long long>&b){
long long dx=a.first-b.first,dy=a.second-b.second;return dx*dx+dy*dy;};
if(u==1){cout<<0<<"\\n";return 0;}
vector<pair<long long,long long>>h(2*u);int k=0;
for(int i=0;i<u;++i){while(k>=2&&cross(h[k-2],h[k-1],p[i])<=0)--k;h[k++]=p[i];}
int lower=k+1;
for(int i=u-2;i>=0;--i){while(k>=lower&&cross(h[k-2],h[k-1],p[i])<=0)--k;h[k++]=p[i];}
h.resize(k-1);int m=h.size();
long long best=0;
if(m<=2){for(int i=0;i<m;++i)for(int jj=i+1;jj<m;++jj)best=max(best,d2(h[i],h[jj]));
cout<<best<<"\\n";return 0;}
int jj=1;
for(int i=0;i<m;++i){int ni=(i+1)%m;
while(llabs(cross(h[i],h[ni],h[(jj+1)%m]))>llabs(cross(h[i],h[ni],h[jj])))jj=(jj+1)%m;
best=max(best,max(d2(h[i],h[jj]),d2(h[ni],h[jj])));}
cout<<best<<"\\n";`),
    // Comparing only neighbouring hull vertices: that measures the longest EDGE, not the diameter.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(auto&[x,y]:p)cin>>x>>y;
sort(p.begin(),p.end());
p.erase(unique(p.begin(),p.end()),p.end());
int u=p.size();
auto cross=[](const pair<long long,long long>&o,const pair<long long,long long>&a,const pair<long long,long long>&b){
return (a.first-o.first)*(b.second-o.second)-(a.second-o.second)*(b.first-o.first);};
auto d2=[](const pair<long long,long long>&a,const pair<long long,long long>&b){
long long dx=a.first-b.first,dy=a.second-b.second;return dx*dx+dy*dy;};
if(u==1){cout<<0<<"\\n";return 0;}
vector<pair<long long,long long>>h(2*u);int k=0;
for(int i=0;i<u;++i){while(k>=2&&cross(h[k-2],h[k-1],p[i])<=0)--k;h[k++]=p[i];}
int lower=k+1;
for(int i=u-2;i>=0;--i){while(k>=lower&&cross(h[k-2],h[k-1],p[i])<=0)--k;h[k++]=p[i];}
h.resize(k-1);int m=h.size();
long long best=0;
for(int i=0;i<m;++i)best=max(best,d2(h[i],h[(i+1)%m]));
cout<<best<<"\\n";`)],
  },
  "suffix-array-lrs": {
    solution: cpp(`string s;cin>>s;int n=s.size();
vector<int>sa(n),rk(n),tmp(n);
for(int i=0;i<n;++i){sa[i]=i;rk[i]=s[i];}
for(int len=1;;len<<=1){
auto cmp=[&](int a,int b){if(rk[a]!=rk[b])return rk[a]<rk[b];
int ra=a+len<n?rk[a+len]:-1,rb=b+len<n?rk[b+len]:-1;return ra<rb;};
sort(sa.begin(),sa.end(),cmp);
tmp[sa[0]]=0;
for(int i=1;i<n;++i)tmp[sa[i]]=tmp[sa[i-1]]+(cmp(sa[i-1],sa[i])?1:0);
rk=tmp;
if(rk[sa[n-1]]==n-1)break;
if(len>n)break;}
vector<int>pos(n);for(int i=0;i<n;++i)pos[sa[i]]=i;
int h=0,best=0;
for(int i=0;i<n;++i){if(pos[i]==0){h=0;continue;}
int j=sa[pos[i]-1];
while(i+h<n&&j+h<n&&s[i+h]==s[j+h])++h;
best=max(best,h);
if(h)--h;}
cout<<best<<"\\n";`),
    // Comparing each suffix with the one starting at the next INDEX rather than the next one in sorted order: the neighbours in sorted order are the only pair that can share a long prefix.
    wrong: [cpp(`string s;cin>>s;int n=s.size();int best=0;
for(int i=0;i+1<n;++i){int h=0;
while(i+1+h<n&&s[i+h]==s[i+1+h])++h;
best=max(best,h);}
cout<<best<<"\\n";`)],
  },
  "aho-corasick-count": {
    solution: cpp(`string s;cin>>s;int k;cin>>k;
vector<array<int,26>>nxt(1);nxt[0].fill(-1);
vector<long long>cnt(1,0);
for(int i=0;i<k;++i){string t;cin>>t;int cur=0;
for(char c:t){int d=c-'a';
if(nxt[cur][d]<0){array<int,26>fresh;fresh.fill(-1);nxt.push_back(fresh);cnt.push_back(0);nxt[cur][d]=(int)nxt.size()-1;}
cur=nxt[cur][d];}
++cnt[cur];}
int m=nxt.size();vector<int>fail(m,0);
queue<int>q;
for(int d=0;d<26;++d){if(nxt[0][d]<0)nxt[0][d]=0;else{fail[nxt[0][d]]=0;q.push(nxt[0][d]);}}
while(!q.empty()){int u=q.front();q.pop();
cnt[u]+=cnt[fail[u]];
for(int d=0;d<26;++d){int v=nxt[u][d];
if(v<0)nxt[u][d]=nxt[fail[u]][d];
else{fail[v]=nxt[fail[u]][d];q.push(v);}}}
long long total=0;int cur=0;
for(char c:s){cur=nxt[cur][c-'a'];total+=cnt[cur];}
cout<<total<<"\\n";`),
    // Counting only the pattern ending exactly at the current state, without adding what the failure chain already accumulated: a pattern that is a suffix of another is never seen.
    wrong: [cpp(`string s;cin>>s;int k;cin>>k;
vector<array<int,26>>nxt(1);nxt[0].fill(-1);
vector<long long>cnt(1,0);
for(int i=0;i<k;++i){string t;cin>>t;int cur=0;
for(char c:t){int d=c-'a';
if(nxt[cur][d]<0){array<int,26>fresh;fresh.fill(-1);nxt.push_back(fresh);cnt.push_back(0);nxt[cur][d]=(int)nxt.size()-1;}
cur=nxt[cur][d];}
++cnt[cur];}
int m=nxt.size();vector<int>fail(m,0);
queue<int>q;
for(int d=0;d<26;++d){if(nxt[0][d]<0)nxt[0][d]=0;else{fail[nxt[0][d]]=0;q.push(nxt[0][d]);}}
while(!q.empty()){int u=q.front();q.pop();
for(int d=0;d<26;++d){int v=nxt[u][d];
if(v<0)nxt[u][d]=nxt[fail[u]][d];
else{fail[v]=nxt[fail[u]][d];q.push(v);}}}
long long total=0;int cur=0;
for(char c:s){cur=nxt[cur][c-'a'];total+=cnt[cur];}
cout<<total<<"\\n";`)],
  },
  "subtree-distinct-colors": {
    solution: cpp(`int n;cin>>n;vector<int>col(n+1);
for(int i=1;i<=n;++i)cin>>col[i];
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;order.reserve(n);
{vector<int>st{1};vector<char>seen(n+1,0);seen[1]=1;
while(!st.empty()){int u=st.back();st.pop_back();order.push_back(u);
for(int v:g[u])if(!seen[v]){seen[v]=1;par[v]=u;st.push_back(v);}}}
vector<set<int>*>bag(n+1,nullptr);
vector<int>ans(n+1,0);
for(int i=n-1;i>=0;--i){int u=order[i];
if(!bag[u])bag[u]=new set<int>();
bag[u]->insert(col[u]);
ans[u]=(int)bag[u]->size();
int p=par[u];
if(p){if(!bag[p])bag[p]=new set<int>();
if(bag[p]->size()<bag[u]->size())swap(bag[p],bag[u]);
for(int c:*bag[u])bag[p]->insert(c);
bag[u]->clear();}}
for(int v=1;v<=n;++v)cout<<ans[v]<<(v<n?" ":"\\n");`),
    // Adding up the children's counts and one for the vertex itself: a colour shared by two children gets counted twice.
    wrong: [cpp(`int n;cin>>n;vector<int>col(n+1);
for(int i=1;i<=n;++i)cin>>col[i];
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;order.reserve(n);
{vector<int>st{1};vector<char>seen(n+1,0);seen[1]=1;
while(!st.empty()){int u=st.back();st.pop_back();order.push_back(u);
for(int v:g[u])if(!seen[v]){seen[v]=1;par[v]=u;st.push_back(v);}}}
vector<long long>ans(n+1,0);
for(int i=n-1;i>=0;--i){int u=order[i];++ans[u];
int p=par[u];if(p)ans[p]+=ans[u];}
for(int v=1;v<=n;++v)cout<<ans[v]<<(v<n?" ":"\\n");`)],
  },
  "centroid-paths-within-k": {
    solution: cpp(`int n;long long k;cin>>n>>k;
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
// Centroid decomposition with every buffer allocated once: counting pairs at
// distance <= k through each centroid, minus those inside one child subtree.
vector<char>dead(n+1,0);vector<int>sz(n+1,0),par(n+1,0),ord,stk,all,part,roots{1};
vector<pair<int,int>>st2;long long answer=0;
auto countPairs=[&](vector<int>&d)->long long{sort(d.begin(),d.end());long long total=0;int i=0,j=(int)d.size()-1;
while(i<j){if(d[i]+d[j]<=k){total+=j-i;++i;}else --j;}return total;};
while(!roots.empty()){int root=roots.back();roots.pop_back();
ord.clear();par[root]=0;stk.assign(1,root);
while(!stk.empty()){int u=stk.back();stk.pop_back();ord.push_back(u);for(int v:g[u])if(!dead[v]&&v!=par[u]){par[v]=u;stk.push_back(v);}}
for(int i=(int)ord.size()-1;i>=0;--i){int u=ord[i];sz[u]=1;for(int v:g[u])if(!dead[v]&&v!=par[u])sz[u]+=sz[v];}
int total=(int)ord.size(),c=root;
for(int u:ord){int worst=total-sz[u];for(int v:g[u])if(!dead[v]&&v!=par[u])worst=max(worst,sz[v]);if(2*worst<=total){c=u;break;}}
all.assign(1,0);
for(int v:g[c])if(!dead[v]){part.clear();par[v]=c;st2.assign(1,{v,1});
while(!st2.empty()){auto[u,d]=st2.back();st2.pop_back();part.push_back(d);for(int w:g[u])if(!dead[w]&&w!=par[u]){par[w]=u;st2.push_back({w,d+1});}}
answer-=countPairs(part);all.insert(all.end(),part.begin(),part.end());}
answer+=countPairs(all);dead[c]=1;
for(int v:g[c])if(!dead[v])roots.push_back(v);}
cout<<answer<<'\\n';`),
    // Counting the pairs inside one branch twice instead of subtracting them: without the correction, two vertices in the same subtree of the centroid are measured as if the path went through it.
    wrong: [cpp(`int n;long long k;cin>>n>>k;
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
long long answer=0;
for(int s=1;s<=n;++s){vector<int>d(n+1,-1);d[s]=0;
queue<int>q;q.push(s);
while(!q.empty()){int u=q.front();q.pop();
for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}
for(int v=1;v<=n;++v)if(v!=s&&d[v]<=k)++answer;}
cout<<answer<<"\\n";`)],
  },
  "convex-hull-trick-dp": {
    solution: cpp(`long long n,c;cin>>n>>c;vector<long long>h(n);
for(auto&x:h)cin>>x;
if(n==1){cout<<0<<"\\n";return 0;}
vector<long long>dp(n,0);
vector<long long>ms,bs;int head=0;
auto bad=[&](int a,int b,int d){
return (__int128)(bs[d]-bs[a])*(ms[a]-ms[b])<=(__int128)(bs[b]-bs[a])*(ms[a]-ms[d]);};
auto add=[&](long long m,long long b){
ms.push_back(m);bs.push_back(b);
while((int)ms.size()-head>=3&&bad((int)ms.size()-3,(int)ms.size()-2,(int)ms.size()-1)){
ms.erase(ms.end()-2);bs.erase(bs.end()-2);}};
auto query=[&](long long x){
while((int)ms.size()-head>=2&&ms[head]*x+bs[head]>=ms[head+1]*x+bs[head+1])++head;
return ms[head]*x+bs[head];};
add(-2*h[0],dp[0]+h[0]*h[0]);
for(int i=1;i<n;++i){
dp[i]=query(h[i])+h[i]*h[i]+c;
add(-2*h[i],dp[i]+h[i]*h[i]);}
cout<<dp[n-1]<<"\\n";`),
    // Only ever stepping to the next pillar: correct when c is zero and hopeless once a jump has a fixed price.
    wrong: [cpp(`long long n,c;cin>>n>>c;vector<long long>h(n);
for(auto&x:h)cin>>x;
long long total=0;
for(int i=1;i<n;++i)total+=(h[i]-h[i-1])*(h[i]-h[i-1])+c;
cout<<total<<"\\n";`)],
  },
  "divide-conquer-dp-split": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>pre(n+1,0);
for(int i=1;i<=n;++i){long long x;cin>>x;pre[i]=pre[i-1]+x;}
const long long INF=(long long)4e18;
auto cost=[&](int l,int r){long long s=pre[r]-pre[l-1];return s*s;};
vector<long long>prev(n+1,INF),cur(n+1,INF);
prev[0]=0;
for(int t=1;t<=k;++t){
fill(cur.begin(),cur.end(),INF);
function<void(int,int,int,int)>solve=[&](int lo,int hi,int optLo,int optHi){
if(lo>hi)return;int mid=(lo+hi)/2;
long long best=INF;int bestJ=optLo;
for(int jj=optLo;jj<=min(mid-1,optHi);++jj){
if(prev[jj]==INF)continue;
long long v=prev[jj]+cost(jj+1,mid);
if(v<best){best=v;bestJ=jj;}}
cur[mid]=best;
solve(lo,mid-1,optLo,bestJ);solve(mid+1,hi,bestJ,optHi);};
solve(t,n,t-1,n-1);
prev=cur;}
cout<<prev[n]<<"\\n";`),
    // Cutting the array into parts of equal length: it looks balanced and ignores that the cost depends on the totals, not the counts.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>a(n);
for(auto&x:a)cin>>x;
long long total=0;
for(int t=0;t<k;++t){int l=(long long)n*t/k,r=(long long)n*(t+1)/k;
long long s=0;for(int i=l;i<r;++i)s+=a[i];
total+=s*s;}
cout<<total<<"\\n";`)],
  },
  "slope-trick-nondecreasing": {
    solution: cpp(`int n;cin>>n;priority_queue<long long>pq;long long total=0;
for(int i=0;i<n;++i){long long a;cin>>a;
pq.push(a);
if(pq.top()>a){total+=pq.top()-a;pq.pop();pq.push(a);}}
cout<<total<<"\\n";`),
    // Only ever raising values to the running maximum: never lowering an outlier costs more whenever one tall element sits early in the array.
    wrong: [cpp(`int n;cin>>n;long long total=0,run=LLONG_MIN;
for(int i=0;i<n;++i){long long a;cin>>a;
if(a<run)total+=run-a;else run=a;}
cout<<total<<"\\n";`)],
  },
  "dinic-max-flow": {
    solution: cpp(`int n,m;cin>>n>>m;
struct E{int to;long long cap;};
vector<E>edges;vector<vector<int>>g(n+1);
auto addEdge=[&](int a,int b,long long c){
g[a].push_back(edges.size());edges.push_back({b,c});
g[b].push_back(edges.size());edges.push_back({a,0});};
for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;addEdge(a,b,c);}
if(n==1){cout<<0<<"\\n";return 0;}
vector<int>level(n+1),iter(n+1);
auto bfs=[&](){fill(level.begin(),level.end(),-1);level[1]=0;
queue<int>q;q.push(1);
while(!q.empty()){int u=q.front();q.pop();
for(int id:g[u]){if(edges[id].cap>0&&level[edges[id].to]<0){level[edges[id].to]=level[u]+1;q.push(edges[id].to);}}}
return level[n]>=0;};
function<long long(int,long long)>dfs=[&](int u,long long f)->long long{
if(u==n)return f;
for(int&i=iter[u];i<(int)g[u].size();++i){int id=g[u][i];int v=edges[id].to;
if(edges[id].cap>0&&level[v]==level[u]+1){
long long d=dfs(v,min(f,edges[id].cap));
if(d>0){edges[id].cap-=d;edges[id^1].cap+=d;return d;}}}
return 0;};
long long total=0;
while(bfs()){fill(iter.begin(),iter.end(),0);
long long f;while((f=dfs(1,(long long)4e18))>0)total+=f;}
cout<<total<<"\\n";`),
    // Augmenting without residual reverse edges: the algorithm cannot undo an early path and stops one unit short on the second sample.
    wrong: [cpp(`int n,m;cin>>n>>m;
struct E{int to;long long cap;};
vector<E>edges;vector<vector<int>>g(n+1);
for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;
g[a].push_back(edges.size());edges.push_back({b,c});}
if(n==1){cout<<0<<"\\n";return 0;}
long long total=0;
while(true){vector<int>from(n+1,-1);vector<char>vis(n+1,0);vis[1]=1;
queue<int>q;q.push(1);
while(!q.empty()){int u=q.front();q.pop();
for(int id:g[u])if(edges[id].cap>0&&!vis[edges[id].to]){vis[edges[id].to]=1;from[edges[id].to]=id;q.push(edges[id].to);}}
if(!vis[n])break;
long long f=(long long)4e18;
for(int v=n;v!=1;){int id=from[v];f=min(f,edges[id].cap);
int u=1;for(int w=1;w<=n;++w)for(int e2:g[w])if(e2==id)u=w;
v=u;}
for(int v=n;v!=1;){int id=from[v];edges[id].cap-=f;
int u=1;for(int w=1;w<=n;++w)for(int e2:g[w])if(e2==id)u=w;
v=u;}
total+=f;}
cout<<total<<"\\n";`)],
  },
  "fenwick-kth-element": {
    solution: cpp(`int q;cin>>q;const int M=1<<20;
vector<int>bit(M+1,0);long long size=0;
auto add=[&](int p,int d){for(;p<=M;p+=p&-p)bit[p]+=d;};
while(q--){int type,x;cin>>type>>x;
if(type==1){add(x,1);++size;}
else if(type==2){add(x,-1);--size;}
else{if(x>size){cout<<-1<<"\\n";continue;}
int pos=0,rem=x;
for(int step=M;step>0;step>>=1){
if(pos+step<=M&&bit[pos+step]<rem){pos+=step;rem-=bit[pos];}}
cout<<pos+1<<"\\n";}}`),
    // Descending on "<= rem" instead of "< rem" lands one position past the answer whenever the running count hits k exactly.
    wrong: [cpp(`int q;cin>>q;const int M=1<<20;
vector<int>bit(M+1,0);long long size=0;
auto add=[&](int p,int d){for(;p<=M;p+=p&-p)bit[p]+=d;};
while(q--){int type,x;cin>>type>>x;
if(type==1){add(x,1);++size;}
else if(type==2){add(x,-1);--size;}
else{if(x>size){cout<<-1<<"\\n";continue;}
int pos=0,rem=x;
for(int step=M;step>0;step>>=1){
if(pos+step<=M&&bit[pos+step]<=rem){pos+=step;rem-=bit[pos];}}
cout<<pos+1<<"\\n";}}`)],
  },
  "ntt-polynomial-multiply": {
    solution: cpp(`const long long MOD=998244353,G=3;
auto pw=[&](long long b,long long e){long long r=1;b%=MOD;
while(e){if(e&1)r=r*b%MOD;b=b*b%MOD;e>>=1;}return r;};
function<void(vector<long long>&,bool)>ntt=[&](vector<long long>&a,bool inv){
int n=a.size();
for(int i=1,jj=0;i<n;++i){int bit=n>>1;
for(;jj&bit;bit>>=1)jj^=bit;
jj^=bit;if(i<jj)swap(a[i],a[jj]);}
for(int len=2;len<=n;len<<=1){
long long w=pw(G,(MOD-1)/len);
if(inv)w=pw(w,MOD-2);
for(int i=0;i<n;i+=len){long long cur=1;
for(int jj=0;jj<len/2;++jj){
long long u=a[i+jj],v=a[i+jj+len/2]*cur%MOD;
a[i+jj]=(u+v)%MOD;a[i+jj+len/2]=(u-v%MOD+MOD)%MOD;
cur=cur*w%MOD;}}}
if(inv){long long ninv=pw(n,MOD-2);
for(auto&x:a)x=x*ninv%MOD;}};
int n,m;cin>>n>>m;
vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;
for(auto&x:b)cin>>x;
int need=n+m-1,sz=1;while(sz<need)sz<<=1;
a.resize(sz,0);b.resize(sz,0);
ntt(a,false);ntt(b,false);
for(int i=0;i<sz;++i)a[i]=a[i]*b[i]%MOD;
ntt(a,true);
for(int i=0;i<need;++i)cout<<a[i]<<(i+1<need?" ":"\\n");`),
    // Multiplying the coefficient arrays entry by entry: that is what a transform makes legal in value space, and it is nonsense in coefficient space.
    wrong: [cpp(`const long long MOD=998244353;
int n,m;cin>>n>>m;
vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;
for(auto&x:b)cin>>x;
int need=n+m-1;
vector<long long>c(need,0);
for(int i=0;i<need;++i){long long u=i<n?a[i]:0,v=i<m?b[i]:0;c[i]=u*v%MOD;}
for(int i=0;i<need;++i)cout<<c[i]<<(i+1<need?" ":"\\n");`)],
  },
  "z-function-sum": {
    solution: cpp(`string s;cin>>s;int n=s.size();
vector<int>z(n,0);z[0]=n;
int l=0,r=0;
for(int i=1;i<n;++i){int k=0;
if(i<r)k=min(r-i,z[i-l]);
while(i+k<n&&s[k]==s[i+k])++k;
z[i]=k;
if(i+k>r){l=i;r=i+k;}}
long long total=0;for(int i=0;i<n;++i)total+=z[i];
cout<<total<<"\\n";`),
    // Setting z_1 to 0 instead of |s|: the statement fixes that convention and the sum comes out short by the length of the string.
    wrong: [cpp(`string s;cin>>s;int n=s.size();
vector<int>z(n,0);
int l=0,r=0;
for(int i=1;i<n;++i){int k=0;
if(i<r)k=min(r-i,z[i-l]);
while(i+k<n&&s[k]==s[i+k])++k;
z[i]=k;
if(i+k>r){l=i;r=i+k;}}
long long total=0;for(int i=0;i<n;++i)total+=z[i];
cout<<total<<"\\n";`)],
  },
  "diff-array-range-add": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>d(n+2,0);
while(q--){int l,r;long long v;cin>>l>>r>>v;d[l]+=v;d[r+1]-=v;}
long long run=0;
for(int i=1;i<=n;++i){run+=d[i];cout<<run<<(i<n?" ":"\\n");}`),
    // Recording the addition but never cancelling it: every update runs to the end of the array.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>d(n+2,0);
while(q--){int l,r;long long v;cin>>l>>r>>v;d[l]+=v;}
long long run=0;
for(int i=1;i<=n;++i){run+=d[i];cout<<run<<(i<n?" ":"\\n");}`)],
  },
  "prefix-sum-2d": {
    solution: cpp(`int n,m,q;cin>>n>>m>>q;
vector<vector<long long>>p(n+1,vector<long long>(m+1,0));
for(int i=1;i<=n;++i)for(int jj=1;jj<=m;++jj){long long x;cin>>x;
p[i][jj]=x+p[i-1][jj]+p[i][jj-1]-p[i-1][jj-1];}
while(q--){int r1,c1,r2,c2;cin>>r1>>c1>>r2>>c2;
cout<<p[r2][c2]-p[r1-1][c2]-p[r2][c1-1]+p[r1-1][c1-1]<<"\\n";}`),
    // Subtracting the overlapping corner instead of adding it back: the intersection of the two strips is removed twice.
    wrong: [cpp(`int n,m,q;cin>>n>>m>>q;
vector<vector<long long>>p(n+1,vector<long long>(m+1,0));
for(int i=1;i<=n;++i)for(int jj=1;jj<=m;++jj){long long x;cin>>x;
p[i][jj]=x+p[i-1][jj]+p[i][jj-1]-p[i-1][jj-1];}
while(q--){int r1,c1,r2,c2;cin>>r1>>c1>>r2>>c2;
cout<<p[r2][c2]-p[r1-1][c2]-p[r2][c1-1]-p[r1-1][c1-1]<<"\\n";}`)],
  },
  "sliding-window-min": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
deque<int>dq;vector<long long>out;
for(int i=0;i<n;++i){
while(!dq.empty()&&a[dq.back()]>=a[i])dq.pop_back();
dq.push_back(i);
if(dq.front()<=i-k)dq.pop_front();
if(i>=k-1)out.push_back(a[dq.front()]);}
for(size_t i=0;i<out.size();++i)cout<<out[i]<<(i+1<out.size()?" ":"\\n");`),
    // Never dropping the element that has slid out of the window: an old minimum keeps being reported long after it left.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
deque<int>dq;vector<long long>out;
for(int i=0;i<n;++i){
while(!dq.empty()&&a[dq.back()]>=a[i])dq.pop_back();
dq.push_back(i);
if(i>=k-1)out.push_back(a[dq.front()]);}
for(size_t i=0;i<out.size();++i)cout<<out[i]<<(i+1<out.size()?" ":"\\n");`)],
  },
  "longest-k-distinct": {
    solution: cpp(`int n,k;cin>>n>>k;vector<int>a(n);for(auto&x:a)cin>>x;
unordered_map<int,int>cnt;int left=0,best=0;
for(int r=0;r<n;++r){++cnt[a[r]];
while((int)cnt.size()>k){if(--cnt[a[left]]==0)cnt.erase(a[left]);++left;}
best=max(best,r-left+1);}
cout<<best<<"\\n";`),
    // "At most k" written as a shrink-while-at-least-k loop: the window is squeezed down to k-1 distinct values and every answer comes out one value's worth too short.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<int>a(n);for(auto&x:a)cin>>x;
unordered_map<int,int>cnt;int left=0,best=0;
for(int r=0;r<n;++r){++cnt[a[r]];
while((int)cnt.size()>=k&&left<=r){if(--cnt[a[left]]==0)cnt.erase(a[left]);++left;}
best=max(best,r-left+1);}
cout<<best<<"\\n";`)],
  },
  "max-submatrix-sum": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));
for(auto&row:a)for(auto&x:row)cin>>x;
long long best=LLONG_MIN;
for(int top=0;top<n;++top){vector<long long>col(m,0);
for(int bot=top;bot<n;++bot){
for(int c=0;c<m;++c)col[c]+=a[bot][c];
long long run=LLONG_MIN;
for(int c=0;c<m;++c){run=(run<0?col[c]:run+col[c]);best=max(best,run);}}}
cout<<best<<"\\n";`),
    // Starting the running sum at zero makes the empty rectangle a legal answer, so an all-negative matrix reports 0.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));
for(auto&row:a)for(auto&x:row)cin>>x;
long long best=0;
for(int top=0;top<n;++top){vector<long long>col(m,0);
for(int bot=top;bot<n;++bot){
for(int c=0;c<m;++c)col[c]+=a[bot][c];
long long run=0;
for(int c=0;c<m;++c){run=max(0LL,run+col[c]);best=max(best,run);}}}
cout<<best<<"\\n";`)],
  },
  "multi-source-bfs": {
    solution: cpp(`int n,m;cin>>n>>m;vector<string>g(n);
for(auto&r:g)cin>>r;
vector<vector<int>>d(n,vector<int>(m,-1));
queue<pair<int,int>>q;
for(int i=0;i<n;++i)for(int jj=0;jj<m;++jj)if(g[i][jj]=='1'){d[i][jj]=0;q.push({i,jj});}
int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};
while(!q.empty()){auto[x,y]=q.front();q.pop();
for(int t=0;t<4;++t){int nx=x+dx[t],ny=y+dy[t];
if(nx<0||ny<0||nx>=n||ny>=m||d[nx][ny]>=0)continue;
d[nx][ny]=d[x][y]+1;q.push({nx,ny});}}
for(int i=0;i<n;++i)for(int jj=0;jj<m;++jj)cout<<d[i][jj]<<(jj+1<m?" ":"\\n");`),
    // Seeding the queue with only the first source found: every other source is treated as an ordinary cell.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<string>g(n);
for(auto&r:g)cin>>r;
vector<vector<int>>d(n,vector<int>(m,-1));
queue<pair<int,int>>q;
bool placed=false;
for(int i=0;i<n&&!placed;++i)for(int jj=0;jj<m&&!placed;++jj)if(g[i][jj]=='1'){d[i][jj]=0;q.push({i,jj});placed=true;}
int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};
while(!q.empty()){auto[x,y]=q.front();q.pop();
for(int t=0;t<4;++t){int nx=x+dx[t],ny=y+dy[t];
if(nx<0||ny<0||nx>=n||ny>=m||d[nx][ny]>=0)continue;
d[nx][ny]=d[x][y]+1;q.push({nx,ny});}}
for(int i=0;i<n;++i)for(int jj=0;jj<m;++jj)cout<<d[i][jj]<<(jj+1<m?" ":"\\n");`)],
  },
  "graph-girth": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
const int INF=1e9;int best=INF;
for(int s=1;s<=n;++s){vector<int>d(n+1,-1),par(n+1,-1);
d[s]=0;queue<int>q;q.push(s);
while(!q.empty()){int u=q.front();q.pop();
for(int v:g[u]){
if(d[v]<0){d[v]=d[u]+1;par[v]=u;q.push(v);}
else if(v!=par[u])best=min(best,d[u]+d[v]+1);}}}
cout<<(best==INF?-1:best)<<"\\n";`),
    // Reporting the length of whatever cycle a depth-first walk stumbles on: it is a cycle, just not the shortest one.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>depth(n+1,-1),par(n+1,-1);int best=1e9;
for(int s=1;s<=n;++s){if(depth[s]>=0)continue;
depth[s]=0;vector<int>st{s};
while(!st.empty()){int u=st.back();st.pop_back();
for(int v:g[u]){
if(depth[v]<0){depth[v]=depth[u]+1;par[v]=u;st.push_back(v);}
else if(v!=par[u])best=min(best,abs(depth[u]-depth[v])+1);}}}
cout<<(best==1000000000?-1:best)<<"\\n";`)],
  },
  "tree-kth-ancestor": {
    solution: cpp(`int n,q;cin>>n>>q;
int LOG=1;while((1<<LOG)<=n)++LOG;
vector<vector<int>>up(LOG,vector<int>(n+1,0));
vector<int>dep(n+1,0);
for(int v=2;v<=n;++v){int p;cin>>p;up[0][v]=p;dep[v]=0;}
up[0][1]=0;
for(int v=2;v<=n;++v)dep[v]=dep[up[0][v]]+1;
for(int k=1;k<LOG;++k)for(int v=1;v<=n;++v)up[k][v]=up[k-1][up[k-1][v]];
while(q--){long long v,k;cin>>v>>k;
if(k>dep[v]){cout<<-1<<"\\n";continue;}
int cur=(int)v;
for(int b=0;b<LOG&&cur;++b)if(k>>b&1)cur=up[b][cur];
cout<<cur<<"\\n";}`),
    // Storing the root as its own parent removes the only signal that the walk ran off the top, so an impossible query silently returns the root.
    wrong: [cpp(`int n,q;cin>>n>>q;
int LOG=1;while((1<<LOG)<=n)++LOG;
vector<vector<int>>up(LOG,vector<int>(n+1,1));
vector<int>dep(n+1,0);
for(int v=2;v<=n;++v){int p;cin>>p;up[0][v]=p;}
up[0][1]=1;
for(int v=2;v<=n;++v)dep[v]=dep[up[0][v]]+1;
for(int k=1;k<LOG;++k)for(int v=1;v<=n;++v)up[k][v]=up[k-1][up[k-1][v]];
while(q--){long long v,k;cin>>v>>k;
int cur=(int)v;
for(int b=0;b<LOG;++b)if(k>>b&1)cur=up[b][cur];
cout<<cur<<"\\n";}`)],
  },
  "interval-stabbing": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);
for(auto&[l,r]:v)cin>>l>>r;
sort(v.begin(),v.end(),[](const auto&a,const auto&b){return a.second<b.second;});
long long last=LLONG_MIN;int total=0;
for(auto&[l,r]:v)if(l>last){++total;last=r;}
cout<<total<<"\\n";`),
    // Sorting by left end and stabbing there: the point lands as far left as it can, which covers the fewest later intervals rather than the most.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);
for(auto&[l,r]:v)cin>>l>>r;
sort(v.begin(),v.end());
long long last=LLONG_MIN;int total=0;
for(auto&[l,r]:v)if(l>last||last>r){++total;last=l;}
cout<<total<<"\\n";`)],
  },
  "job-deadline-profit": {
    solution: cpp(`int n;cin>>n;vector<pair<int,long long>>job(n);
for(auto&[d,p]:job)cin>>d>>p;
sort(job.begin(),job.end(),[](const auto&a,const auto&b){return a.second>b.second;});
vector<int>par(n+2);for(int i=0;i<=n+1;++i)par[i]=i;
function<int(int)>find=[&](int v){while(par[v]!=v){par[v]=par[par[v]];v=par[v];}return v;};
long long total=0;
for(auto&[d,p]:job){int slot=find(d);
if(slot>0){total+=p;par[slot]=find(slot-1);}}
cout<<total<<"\\n";`),
    // Sorting by deadline instead of by profit: the earliest slots go to whichever job is due soonest, not to whichever pays most.
    wrong: [cpp(`int n;cin>>n;vector<pair<int,long long>>job(n);
for(auto&[d,p]:job)cin>>d>>p;
sort(job.begin(),job.end());
vector<char>used(n+2,0);long long total=0;
for(auto&[d,p]:job){for(int s=d;s>=1;--s)if(!used[s]){used[s]=1;total+=p;break;}}
cout<<total<<"\\n";`)],
  },
  "largest-concatenation": {
    solution: cpp(`int n;cin>>n;vector<string>v(n);for(auto&s:v)cin>>s;
sort(v.begin(),v.end(),[](const string&a,const string&b){return a+b>b+a;});
if(v[0]=="0"){cout<<0<<"\\n";return 0;}
string out;for(auto&s:v)out+=s;
cout<<out<<"\\n";`),
    // Sorting by numeric value: 30 outranks 3 as a number and yet must follow it in the concatenation.
    wrong: [cpp(`int n;cin>>n;vector<long long>v(n);for(auto&x:v)cin>>x;
sort(v.begin(),v.end(),greater<long long>());
string out;for(auto x:v)out+=to_string(x);
if(out[0]=='0'){cout<<0<<"\\n";return 0;}
cout<<out<<"\\n";`)],
  },
  "ternary-search-lines": {
    solution: cpp(`long long n,L,R;cin>>n>>L>>R;
vector<long long>a(n),b(n);
for(int i=0;i<n;++i)cin>>a[i]>>b[i];
auto F=[&](long long x){long long best=LLONG_MIN;
for(int i=0;i<n;++i)best=max(best,a[i]*x+b[i]);return best;};
long long lo=L,hi=R;
while(hi-lo>2){long long m1=lo+(hi-lo)/3,m2=hi-(hi-lo)/3;
if(F(m1)<=F(m2))hi=m2-1;else lo=m1+1;}
long long best=LLONG_MAX;
for(long long x=lo;x<=hi;++x)best=min(best,F(x));
cout<<best<<"\\n";`),
    // Checking only the two endpoints: for a convex function those are the two WORST places to look.
    wrong: [cpp(`long long n,L,R;cin>>n>>L>>R;
vector<long long>a(n),b(n);
for(int i=0;i<n;++i)cin>>a[i]>>b[i];
auto F=[&](long long x){long long best=LLONG_MIN;
for(int i=0;i<n;++i)best=max(best,a[i]*x+b[i]);return best;};
cout<<min(F(L),F(R))<<"\\n";`)],
  },
  "max-min-spacing": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
auto fits=[&](long long d){int taken=1;long long last=a[0];
for(int i=1;i<n;++i)if(a[i]-last>=d){++taken;last=a[i];}
return taken>=k;};
long long lo=0,hi=a[n-1]-a[0],best=0;
while(lo<=hi){long long mid=lo+(hi-lo)/2;
if(fits(mid)){best=mid;lo=mid+1;}else hi=mid-1;}
cout<<best<<"\\n";`),
    // Spreading the choices evenly by index: the places are not evenly spaced, so equal index steps do not give equal distances.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
long long best=LLONG_MAX;long long prev=a[0];
for(int t=1;t<k;++t){long long idx=(long long)t*(n-1)/(k-1);
best=min(best,a[idx]-prev);prev=a[idx];}
cout<<best<<"\\n";`)],
  },
  "meet-in-middle-subset": {
    solution: cpp(`int n;long long S;cin>>n>>S;vector<long long>a(n);for(auto&x:a)cin>>x;
int h=n/2;
vector<long long>A,B;
for(int mask=0;mask<(1<<h);++mask){long long s=0;
for(int i=0;i<h;++i)if(mask>>i&1)s+=a[i];
if(s<=S)A.push_back(s);}
int rest=n-h;
for(int mask=0;mask<(1<<rest);++mask){long long s=0;
for(int i=0;i<rest;++i)if(mask>>i&1)s+=a[h+i];
if(s<=S)B.push_back(s);}
sort(B.begin(),B.end());
long long best=0;
for(long long x:A){long long room=S-x;
auto it=upper_bound(B.begin(),B.end(),room);
if(it!=B.begin())best=max(best,x+*prev(it));}
cout<<best<<"\\n";`),
    // Filling greedily from the largest item down: it is the obvious approach and it stops one combination short whenever several small items beat one big one.
    wrong: [cpp(`int n;long long S;cin>>n>>S;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.rbegin(),a.rend());
long long best=0;
for(long long x:a)if(best+x<=S)best+=x;
cout<<best<<"\\n";`)],
  },
  "longest-common-substring": {
    solution: cpp(`string s,t;cin>>s>>t;int n=s.size(),m=t.size();
vector<vector<int>>dp(n+1,vector<int>(m+1,0));
int best=0;
for(int i=1;i<=n;++i)for(int jj=1;jj<=m;++jj){
if(s[i-1]==t[jj-1]){dp[i][jj]=dp[i-1][jj-1]+1;best=max(best,dp[i][jj]);}}
cout<<best<<"\\n";`),
    // Computing the longest common SUBSEQUENCE: it carries the match across a mismatch, which a substring is not allowed to do.
    wrong: [cpp(`string s,t;cin>>s>>t;int n=s.size(),m=t.size();
vector<vector<int>>dp(n+1,vector<int>(m+1,0));
for(int i=1;i<=n;++i)for(int jj=1;jj<=m;++jj){
if(s[i-1]==t[jj-1])dp[i][jj]=dp[i-1][jj-1]+1;
else dp[i][jj]=max(dp[i-1][jj],dp[i][jj-1]);}
cout<<dp[n][m]<<"\\n";`)],
  },
  "sorted-squares": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>out(n);int l=0,r=n-1;
for(int i=n-1;i>=0;--i){
long long lv=a[l]*a[l],rv=a[r]*a[r];
if(lv>=rv){out[i]=lv;++l;}else{out[i]=rv;--r;}}
for(int i=0;i<n;++i)cout<<out[i]<<(i+1<n?" ":"\\n");`),
    // Squaring in place and trusting the input order: it was sorted before the squaring, not after.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
for(int i=0;i<n;++i)cout<<a[i]*a[i]<<(i+1<n?" ":"\\n");`)],
  },
  "min-swaps-group-ones": {
    solution: cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;
int k=0;for(int x:a)k+=x;
if(k==0){cout<<0<<"\\n";return 0;}
int ones=0,best=0;
for(int i=0;i<k;++i)ones+=a[i];
best=ones;
for(int i=k;i<n;++i){ones+=a[i]-a[i-k];best=max(best,ones);}
cout<<k-best<<"\\n";`),
    // Counting the zeros lying between the first and last one: that assumes the block must stay where the ones already are, which is not required.
    wrong: [cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;
int first=-1,last=-1,zeros=0;
for(int i=0;i<n;++i)if(a[i]==1){if(first<0)first=i;last=i;}
if(first<0){cout<<0<<"\\n";return 0;}
for(int i=first;i<=last;++i)if(a[i]==0)++zeros;
cout<<zeros<<"\\n";`)],
  },
  "longest-ones-k-flips": {
    solution: cpp(`int n,k;cin>>n>>k;vector<int>a(n);for(auto&x:a)cin>>x;
int left=0,zeros=0,best=0;
for(int r=0;r<n;++r){if(a[r]==0)++zeros;
while(zeros>k){if(a[left]==0)--zeros;++left;}
best=max(best,r-left+1);}
cout<<best<<"\\n";`),
    // "At most k" shrunk with a >= test instead of >: the window is squeezed to k-1 zeros and every answer comes up short.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<int>a(n);for(auto&x:a)cin>>x;
int left=0,zeros=0,best=0;
for(int r=0;r<n;++r){if(a[r]==0)++zeros;
while(zeros>=k&&left<=r){if(a[left]==0)--zeros;++left;}
best=max(best,r-left+1);}
cout<<best<<"\\n";`)],
  },
  "min-window-substring": {
    solution: cpp(`string s,t;cin>>s>>t;
vector<int>need(26,0);for(char c:t)++need[c-'a'];
int missing=t.size();
vector<int>have(26,0);
int left=0,best=INT_MAX;
for(int r=0;r<(int)s.size();++r){int d=s[r]-'a';
if(have[d]<need[d])--missing;
++have[d];
while(missing==0){best=min(best,r-left+1);
int e=s[left]-'a';--have[e];
if(have[e]<need[e])++missing;
++left;}}
cout<<(best==INT_MAX?0:best)<<"\\n";`),
    // Treating t as a set of letters: one 'a' then satisfies a requirement for two.
    wrong: [cpp(`string s,t;cin>>s>>t;
vector<char>need(26,0);int distinct=0;
for(char c:t)if(!need[c-'a']){need[c-'a']=1;++distinct;}
vector<int>have(26,0);int got=0,left=0,best=INT_MAX;
for(int r=0;r<(int)s.size();++r){int d=s[r]-'a';
if(need[d]&&have[d]==0)++got;
++have[d];
while(got==distinct){best=min(best,r-left+1);
int e=s[left]-'a';--have[e];
if(need[e]&&have[e]==0)--got;
++left;}}
cout<<(best==INT_MAX?0:best)<<"\\n";`)],
  },
  "bs-ship-capacity": {
    solution: cpp(`int n,d;cin>>n>>d;vector<long long>w(n);for(auto&x:w)cin>>x;
long long lo=0,hi=0;
for(long long x:w){lo=max(lo,x);hi+=x;}
auto fits=[&](long long cap){int days=1;long long cur=0;
for(long long x:w){if(cur+x>cap){++days;cur=x;}else cur+=x;}
return days<=d;};
while(lo<hi){long long mid=lo+(hi-lo)/2;
if(fits(mid))hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`),
    // Dividing the total weight by the number of days: that would be right if packages could be split, and they cannot.
    wrong: [cpp(`int n,d;cin>>n>>d;vector<long long>w(n);for(auto&x:w)cin>>x;
long long total=0,mx=0;
for(long long x:w){total+=x;mx=max(mx,x);}
cout<<max(mx,(total+d-1)/d)<<"\\n";`)],
  },
  "bs-kth-multiplication-table": {
    solution: cpp(`long long n,m,k;cin>>n>>m>>k;
auto atMost=[&](long long x){long long c=0;
for(long long i=1;i<=n;++i)c+=min(m,x/i);
return c;};
long long lo=1,hi=n*m;
while(lo<hi){long long mid=lo+(hi-lo)/2;
if(atMost(mid)>=k)hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`),
    // Reading the table in row-major order: the rows are each sorted, but the table as a whole is not.
    wrong: [cpp(`long long n,m,k;cin>>n>>m>>k;
long long row=(k-1)/m+1,col=(k-1)%m+1;
cout<<row*col<<"\\n";`)],
  },
  "bs-matrix-search": {
    solution: cpp(`int n,m,q;cin>>n>>m>>q;
vector<vector<int>>a(n,vector<int>(m));
for(auto&row:a)for(auto&x:row)cin>>x;
while(q--){int x;cin>>x;int r=0,c=m-1;bool found=false;
while(r<n&&c>=0){if(a[r][c]==x){found=true;break;}
if(a[r][c]>x)--c;else ++r;}
cout<<(found?"YES":"NO")<<"\\n";}`),
    // Binary searching the matrix as if reading it row by row produced a sorted list: it does not, once the columns are sorted too.
    wrong: [cpp(`int n,m,q;cin>>n>>m>>q;
vector<int>flat;flat.reserve(n*m);
for(int i=0;i<n;++i)for(int jj=0;jj<m;++jj){int x;cin>>x;flat.push_back(x);}
while(q--){int x;cin>>x;
int lo=0,hi=(int)flat.size()-1;bool found=false;
while(lo<=hi){int mid=(lo+hi)/2;
if(flat[mid]==x){found=true;break;}
if(flat[mid]<x)lo=mid+1;else hi=mid-1;}
cout<<(found?"YES":"NO")<<"\\n";}`)],
  },
  "greedy-min-refuel": {
    solution: cpp(`long long d,f;int n;cin>>d>>f>>n;
vector<pair<long long,long long>>st(n);
for(auto&[p,a]:st)cin>>p>>a;
priority_queue<long long>pq;
long long reach=f;int stops=0,i=0;
while(reach<d){
while(i<n&&st[i].first<=reach){pq.push(st[i].second);++i;}
if(pq.empty()){cout<<-1<<"\\n";return 0;}
reach+=pq.top();pq.pop();++stops;}
cout<<stops<<"\\n";`),
    // Stopping at the nearest station within reach: it refuels sooner than necessary and pays for stops the reserve would have made unnecessary.
    wrong: [cpp(`long long d,f;int n;cin>>d>>f>>n;
vector<pair<long long,long long>>st(n);
for(auto&[p,a]:st)cin>>p>>a;
long long reach=f;int stops=0,i=0;
while(reach<d){
if(i<n&&st[i].first<=reach){reach+=st[i].second;++i;++stops;}
else{cout<<-1<<"\\n";return 0;}}
cout<<stops<<"\\n";`)],
  },
  "greedy-task-cooldown": {
    solution: cpp(`int k,n;cin>>k>>n;vector<long long>c(k);
long long total=0,mx=0;
for(auto&x:c){cin>>x;total+=x;mx=max(mx,x);}
long long ties=0;for(long long x:c)if(x==mx)++ties;
long long skeleton=(mx-1)*(n+1)+ties;
cout<<max(total,skeleton)<<"\\n";`),
    // Counting only one task in the final block: several kinds can tie for the maximum and all of them go there.
    wrong: [cpp(`int k,n;cin>>k>>n;vector<long long>c(k);
long long total=0,mx=0;
for(auto&x:c){cin>>x;total+=x;mx=max(mx,x);}
long long skeleton=(mx-1)*(n+1)+1;
cout<<max(total,skeleton)<<"\\n";`)],
  },
  "greedy-boat-pairs": {
    solution: cpp(`int n;long long limit;cin>>n>>limit;
vector<long long>w(n);for(auto&x:w)cin>>x;
sort(w.begin(),w.end());
int l=0,r=n-1,boats=0;
while(l<=r){if(w[l]+w[r]<=limit)++l;
--r;++boats;}
cout<<boats<<"\\n";`),
    // Pairing neighbours in sorted order: two middling weights can exceed the limit while a light-with-heavy pairing would not.
    wrong: [cpp(`int n;long long limit;cin>>n>>limit;
vector<long long>w(n);for(auto&x:w)cin>>x;
sort(w.begin(),w.end());
int boats=0,i=0;
while(i<n){if(i+1<n&&w[i]+w[i+1]<=limit)i+=2;else ++i;
++boats;}
cout<<boats<<"\\n";`)],
  },
  "greedy-lemonade-change": {
    solution: cpp(`int n;cin>>n;long long five=0,ten=0;
for(int i=0;i<n;++i){int b;cin>>b;
if(b==5)++five;
else if(b==10){if(five==0){cout<<"NO"<<"\\n";return 0;}--five;++ten;}
else{if(ten>0&&five>0){--ten;--five;}
else if(five>=3)five-=3;
else{cout<<"NO"<<"\\n";return 0;}}}
cout<<"YES"<<"\\n";`),
    // Paying out three 5s for a 20 whenever possible: it spends the note that a later 10 will need.
    wrong: [cpp(`int n;cin>>n;long long five=0,ten=0;
for(int i=0;i<n;++i){int b;cin>>b;
if(b==5)++five;
else if(b==10){if(five==0){cout<<"NO"<<"\\n";return 0;}--five;++ten;}
else{if(five>=3)five-=3;
else if(ten>0&&five>0){--ten;--five;}
else{cout<<"NO"<<"\\n";return 0;}}}
cout<<"YES"<<"\\n";`)],
  },
  "tree-level-order": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
for(int v=1;v<=n;++v)sort(g[v].begin(),g[v].end());
vector<char>seen(n+1,0);seen[1]=1;
queue<int>q;q.push(1);vector<int>out;out.reserve(n);
while(!q.empty()){int u=q.front();q.pop();out.push_back(u);
for(int v:g[u])if(!seen[v]){seen[v]=1;q.push(v);}}
for(int i=0;i<n;++i)cout<<out[i]<<(i+1<n?" ":"\\n");`),
    // A depth-first walk visits a whole branch before returning, which is exactly the order the statement does not ask for.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
for(int v=1;v<=n;++v)sort(g[v].begin(),g[v].end());
vector<char>seen(n+1,0);seen[1]=1;
vector<int>st{1},out;out.reserve(n);
while(!st.empty()){int u=st.back();st.pop_back();out.push_back(u);
for(int i=(int)g[u].size()-1;i>=0;--i){int v=g[u][i];if(!seen[v]){seen[v]=1;st.push_back(v);}}}
for(int i=0;i<n;++i)cout<<out[i]<<(i+1<n?" ":"\\n");`)],
  },
  "tree-diameter-weighted": {
    solution: cpp(`int n;cin>>n;vector<vector<pair<int,long long>>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;long long w;cin>>a>>b>>w;g[a].push_back({b,w});g[b].push_back({a,w});}
auto walk=[&](int src){vector<long long>d(n+1,-1);d[src]=0;
vector<int>st{src};
while(!st.empty()){int u=st.back();st.pop_back();
for(auto[v,w]:g[u])if(d[v]<0){d[v]=d[u]+w;st.push_back(v);}}
int best=src;
for(int v=1;v<=n;++v)if(d[v]>d[best])best=v;
return make_pair(best,d[best]);};
auto first=walk(1);
auto second=walk(first.first);
cout<<second.second<<"\\n";`),
    // Measuring by number of edges rather than by total weight: the longest chain and the heaviest one need not be the same.
    wrong: [cpp(`int n;cin>>n;vector<vector<pair<int,long long>>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;long long w;cin>>a>>b>>w;g[a].push_back({b,w});g[b].push_back({a,w});}
auto walk=[&](int src){vector<long long>d(n+1,-1);d[src]=0;
vector<int>st{src};
while(!st.empty()){int u=st.back();st.pop_back();
for(auto[v,w]:g[u])if(d[v]<0){d[v]=d[u]+1;st.push_back(v);}}
int best=src;
for(int v=1;v<=n;++v)if(d[v]>d[best])best=v;
return make_pair(best,d[best]);};
auto first=walk(1);
auto second=walk(first.first);
cout<<second.second<<"\\n";`)],
  },
  "sort-h-index": {
    solution: cpp(`int n;cin>>n;vector<long long>c(n);for(auto&x:c)cin>>x;
sort(c.rbegin(),c.rend());
int h=0;
for(int i=0;i<n;++i)if(c[i]>=i+1)h=i+1;
cout<<h<<"\\n";`),
    // Reporting how many papers beat the average number of citations: a different statistic that happens to agree on small examples.
    wrong: [cpp(`int n;cin>>n;vector<long long>c(n);for(auto&x:c)cin>>x;
long long total=0;for(long long x:c)total+=x;
long long avg=total/n;int h=0;
for(long long x:c)if(x>=avg)++h;
cout<<h<<"\\n";`)],
  },
  "sort-relative-ranks": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,int>>v(n);
for(int i=0;i<n;++i){cin>>v[i].first;v[i].second=i;}
sort(v.begin(),v.end(),[](const auto&a,const auto&b){return a.first>b.first;});
vector<int>place(n);
for(int i=0;i<n;++i)place[v[i].second]=i+1;
for(int i=0;i<n;++i)cout<<place[i]<<(i+1<n?" ":"\\n");`),
    // Printing the places in sorted order rather than mapping them back through the stored indices: the answer is right and in the wrong order.
    wrong: [cpp(`int n;cin>>n;vector<long long>v(n);
for(auto&x:v)cin>>x;
sort(v.begin(),v.end(),greater<long long>());
for(int i=0;i<n;++i)cout<<i+1<<(i+1<n?" ":"\\n");`)],
  },
  "str-is-subsequence": {
    solution: cpp(`string s,t;cin>>s>>t;
size_t i=0;
for(size_t jj=0;jj<t.size()&&i<s.size();++jj)if(t[jj]==s[i])++i;
cout<<(i==s.size()?"YES":"NO")<<"\\n";`),
    // Looking for s as a contiguous block: a subsequence is allowed to have gaps.
    wrong: [cpp(`string s,t;cin>>s>>t;
cout<<(t.find(s)!=string::npos?"YES":"NO")<<"\\n";`)],
  },
  "str-roman-to-int": {
    solution: cpp(`string s;cin>>s;
auto val=[](char c){switch(c){case 'I':return 1;case 'V':return 5;case 'X':return 10;
case 'L':return 50;case 'C':return 100;case 'D':return 500;default:return 1000;}};
long long total=0;
for(size_t i=0;i<s.size();++i){
if(i+1<s.size()&&val(s[i])<val(s[i+1]))total-=val(s[i]);
else total+=val(s[i]);}
cout<<total<<"\\n";`),
    // Adding every symbol's value: correct for III and LVIII, and wrong for every numeral that uses the subtractive rule.
    wrong: [cpp(`string s;cin>>s;
auto val=[](char c){switch(c){case 'I':return 1;case 'V':return 5;case 'X':return 10;
case 'L':return 50;case 'C':return 100;case 'D':return 500;default:return 1000;}};
long long total=0;
for(char c:s)total+=val(c);
cout<<total<<"\\n";`)],
  },
  "bs-monotone-cube-root": {
    solution: cpp(`long double a,b,c;cin>>a>>b>>c;
long double lo=-1000,hi=1000;
for(int it=0;it<200;++it){long double mid=(lo+hi)/2;
long double f=mid*mid*mid+a*mid+b;
if(f<c)lo=mid;else hi=mid;}
long double ans=(lo+hi)/2;
if(ans>-5e-7L&&ans<0)ans=0;
cout<<fixed<<setprecision(6)<<(double)ans<<"\\n";`),
    // Stopping after twenty iterations: the interval is still about 0.002 wide, which shows in the sixth decimal and often in the third.
    wrong: [cpp(`long double a,b,c;cin>>a>>b>>c;
long double lo=-1000,hi=1000;
for(int it=0;it<20;++it){long double mid=(lo+hi)/2;
long double f=mid*mid*mid+a*mid+b;
if(f<c)lo=mid;else hi=mid;}
cout<<fixed<<setprecision(6)<<(double)((lo+hi)/2)<<"\\n";`)],
  },
  "three-sum-zero-count": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
long long total=0;
for(int i=0;i<n;++i){int l=i+1,r=n-1;
while(l<r){long long s=a[i]+a[l]+a[r];
if(s<0)++l;else if(s>0)--r;
else{
if(a[l]==a[r]){long long c=r-l+1;total+=c*(c-1)/2;break;}
int cl=1,cr=1;
while(l+cl<r&&a[l+cl]==a[l])++cl;
while(r-cr>l&&a[r-cr]==a[r])++cr;
total+=(long long)cl*cr;l+=cl;r-=cr;}}}
cout<<total<<"\\n";`),
    // Collecting distinct value-triples in a set: four zeros then report one triple instead of four.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
set<array<long long,3>>seen;
for(int i=0;i<n;++i){int l=i+1,r=n-1;
while(l<r){long long s=a[i]+a[l]+a[r];
if(s<0)++l;else if(s>0)--r;
else{array<long long,3>tri;tri[0]=a[i];tri[1]=a[l];tri[2]=a[r];seen.insert(tri);++l;--r;}}}
cout<<seen.size()<<"\\n";`)],
  },
  "tree-path-sum-exists": {
    solution: cpp(`int n;long long S;cin>>n>>S;
vector<long long>val(n+1);
for(int i=1;i<=n;++i)cin>>val[i];
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<pair<int,long long>>st;st.push_back({1,val[1]});
vector<int>par(n+1,0);par[1]=-1;
bool found=false;
while(!st.empty()&&!found){auto[u,acc]=st.back();st.pop_back();
bool leaf=true;
for(int v:g[u])if(v!=par[u]){leaf=false;par[v]=u;st.push_back({v,acc+val[v]});}
if(leaf&&acc==S)found=true;}
cout<<(found?"YES":"NO")<<"\\n";`),
    // Accepting a matching prefix sum anywhere on the way down: the statement asks for a path that ends at a leaf.
    wrong: [cpp(`int n;long long S;cin>>n>>S;
vector<long long>val(n+1);
for(int i=1;i<=n;++i)cin>>val[i];
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<pair<int,long long>>st;st.push_back(make_pair(1,val[1]));
vector<int>par(n+1,0);par[1]=-1;
bool found=false;
while(!st.empty()&&!found){auto[u,acc]=st.back();st.pop_back();
if(acc==S){found=true;break;}
for(int v:g[u])if(v!=par[u]){par[v]=u;st.push_back(make_pair(v,acc+val[v]));}}
cout<<(found?"YES":"NO")<<"\\n";`)],
  },
  "array-alternating-sum": {
    solution: cpp(`int n;cin>>n;long long total=0,sign=1;
for(int i=0;i<n;++i){long long x;cin>>x;total+=sign*x;sign=-sign;}
cout<<total<<"\\n";`),
    // Starting the sign at minus: every term comes out with the wrong sign.
    wrong: [cpp(`int n;cin>>n;long long total=0,sign=-1;
for(int i=0;i<n;++i){long long x;cin>>x;total+=sign*x;sign=-sign;}
cout<<total<<"\\n";`)],
  },
  "string-swap-case": {
    solution: cpp(`string s;cin>>s;
for(char&c:s){if(c>='a'&&c<='z')c=c-'a'+'A';else if(c>='A'&&c<='Z')c=c-'A'+'a';}
cout<<s<<"\\n";`),
    // Flipping bit 5 on every character, digits included: '2' turns into an unrelated symbol.
    wrong: [cpp(`string s;cin>>s;
for(char&c:s)c=c^32;
cout<<s<<"\\n";`)],
  },
  "leap-year-check": {
    solution: cpp(`long long y;cin>>y;
bool leap=(y%400==0)||(y%4==0&&y%100!=0);
cout<<(leap?"YES":"NO")<<"\\n";`),
    // Testing only divisibility by 4: right for three years in four and wrong on every century that is not a multiple of 400.
    wrong: [cpp(`long long y;cin>>y;
cout<<(y%4==0?"YES":"NO")<<"\\n";`)],
  },
  "max-adjacent-difference": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long best=0;
for(int i=0;i+1<n;++i)best=max(best,llabs(a[i]-a[i+1]));
cout<<best<<"\\n";`),
    // Comparing the signed difference: a large drop reads as a very negative number and never wins the maximum.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long best=0;
for(int i=0;i+1<n;++i)best=max(best,a[i]-a[i+1]);
cout<<best<<"\\n";`)],
  },
  "reverse-number-digits": {
    solution: cpp(`long long n;cin>>n;long long r=0;
while(n>0){r=r*10+n%10;n/=10;}
cout<<r<<"\\n";`),
    // Reversing the decimal text and printing it back: the leading zeros of the reversed string survive.
    wrong: [cpp(`string s;cin>>s;
reverse(s.begin(),s.end());
cout<<s<<"\\n";`)],
  },
  "armstrong-number": {
    solution: cpp(`string s;cin>>s;long long n=stoll(s);int k=s.size();
long long total=0;
for(char c:s){long long d=c-'0',p=1;
for(int i=0;i<k;++i){p*=d;if(p>1000000000LL)break;}
total+=p;if(total>1000000000LL)break;}
cout<<(total==n?"YES":"NO")<<"\\n";`),
    // Fixing the exponent at 3: right for the famous three-digit examples and wrong for every other length.
    wrong: [cpp(`string s;cin>>s;long long n=stoll(s);
long long total=0;
for(char c:s){long long d=c-'0';total+=d*d*d;}
cout<<(total==n?"YES":"NO")<<"\\n";`)],
  },
  "sum-multiples-two": {
    solution: cpp(`long long n,a,b;cin>>n>>a>>b;
auto seriesSum=[&](long long d){long long k=n/d;
return (__int128)d*k%((__int128)1<<100)*(k+1)/2;};
auto sumOf=[&](long long d)->__int128{__int128 k=n/d;return (__int128)d*k*(k+1)/2;};
long long g=__gcd(a,b);
__int128 l=(__int128)a/g*b;
__int128 total=sumOf(a)+sumOf(b);
if(l<=(__int128)n)total-=sumOf((long long)l);
string out;__int128 t=total;
if(t==0)out="0";
while(t>0){out+=(char)('0'+(int)(t%10));t/=10;}
reverse(out.begin(),out.end());
cout<<out<<"\\n";`),
    // Adding both series without removing the numbers divisible by both: they are counted twice.
    wrong: [cpp(`long long n,a,b;cin>>n>>a>>b;
auto sumOf=[&](long long d)->__int128{__int128 k=n/d;return (__int128)d*k*(k+1)/2;};
__int128 total=sumOf(a)+sumOf(b);
string out;__int128 t=total;
if(t==0)out="0";
while(t>0){out+=(char)('0'+(int)(t%10));t/=10;}
reverse(out.begin(),out.end());
cout<<out<<"\\n";`)],
  },
  "matrix-identity-check": {
    solution: cpp(`int n;cin>>n;bool ok=true;
for(int i=0;i<n;++i)for(int jj=0;jj<n;++jj){long long x;cin>>x;
long long want=(i==jj)?1:0;
if(x!=want)ok=false;}
cout<<(ok?"YES":"NO")<<"\\n";`),
    // Checking only the diagonal: any junk sitting off it goes unnoticed.
    wrong: [cpp(`int n;cin>>n;bool ok=true;
for(int i=0;i<n;++i)for(int jj=0;jj<n;++jj){long long x;cin>>x;
if(i==jj&&x!=1)ok=false;}
cout<<(ok?"YES":"NO")<<"\\n";`)],
  },
  "gcd-of-array": {
    solution: cpp(`int n;cin>>n;long long g=0;
for(int i=0;i<n;++i){long long x;cin>>x;g=__gcd(g,x);}
cout<<g<<"\\n";`),
    // Reporting the smallest element: it divides itself but not necessarily the others.
    wrong: [cpp(`int n;cin>>n;long long best=-1;
for(int i=0;i<n;++i){long long x;cin>>x;if(best<0||x<best)best=x;}
cout<<best<<"\\n";`)],
  },
  "base-convert-any": {
    solution: cpp(`long long p,q;cin>>p>>q;string s;cin>>s;
long long v=0;
for(char c:s){int d=(c>='0'&&c<='9')?(c-'0'):(c-'A'+10);v=v*p+d;}
if(v==0){cout<<0<<"\\n";return 0;}
string out;
while(v>0){int d=(int)(v%q);out+=(char)(d<10?('0'+d):('A'+d-10));v/=q;}
reverse(out.begin(),out.end());
cout<<out<<"\\n";`),
    // Reading every character as a decimal digit: 'F' becomes a nonsense value instead of 15.
    wrong: [cpp(`long long p,q;cin>>p>>q;string s;cin>>s;
long long v=0;
for(char c:s){int d=c-'0';v=v*p+d;}
if(v==0){cout<<0<<"\\n";return 0;}
string out;
while(v>0){int d=(int)(v%q);out+=(char)(d<10?('0'+d):('A'+d-10));v/=q;}
reverse(out.begin(),out.end());
cout<<out<<"\\n";`)],
  },
  "stack-min-tracking": {
    solution: cpp(`int q;cin>>q;vector<long long>st,mn;
while(q--){int type;cin>>type;
if(type==1){long long x;cin>>x;st.push_back(x);
mn.push_back(mn.empty()?x:min(mn.back(),x));}
else if(type==2){st.pop_back();mn.pop_back();}
else cout<<mn.back()<<"\\n";}`),
    // Keeping the minimum in one variable: a pop can remove it, and there is nothing left to fall back to.
    wrong: [cpp(`int q;cin>>q;vector<long long>st;long long mn=LLONG_MAX;
while(q--){int type;cin>>type;
if(type==1){long long x;cin>>x;st.push_back(x);mn=min(mn,x);}
else if(type==2)st.pop_back();
else cout<<mn<<"\\n";}`)],
  },
  "hash-two-sum-indices": {
    solution: cpp(`int n;long long S;cin>>n>>S;
unordered_map<long long,int>seen;
for(int j=1;j<=n;++j){long long x;cin>>x;
auto it=seen.find(S-x);
if(it!=seen.end()){cout<<it->second<<" "<<j<<"\\n";return 0;}
if(!seen.count(x))seen[x]=j;}
cout<<-1<<"\\n";`),
    // Inserting the element before looking up its partner: when S is twice that element, it matches itself and reports i = j.
    wrong: [cpp(`int n;long long S;cin>>n>>S;
unordered_map<long long,int>seen;
for(int j=1;j<=n;++j){long long x;cin>>x;
if(!seen.count(x))seen[x]=j;
auto it=seen.find(S-x);
if(it!=seen.end()){cout<<it->second<<" "<<j<<"\\n";return 0;}}
cout<<-1<<"\\n";`)],
  },
  "set-union-intersection": {
    solution: cpp(`int n,m;cin>>n>>m;
set<long long>a,b;
for(int i=0;i<n;++i){long long x;cin>>x;a.insert(x);}
for(int i=0;i<m;++i){long long x;cin>>x;b.insert(x);}
long long inter=0;
for(long long x:a)if(b.count(x))++inter;
cout<<(long long)a.size()+(long long)b.size()-inter<<" "<<inter<<"\\n";`),
    // Counting the lists as given: a value repeated inside one list inflates the union.
    wrong: [cpp(`int n,m;cin>>n>>m;
vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;
for(auto&x:b)cin>>x;
set<long long>bs(b.begin(),b.end());
long long inter=0;
for(long long x:a)if(bs.count(x))++inter;
cout<<(long long)n+(long long)m-inter<<" "<<inter<<"\\n";`)],
  },
  "sort-min-abs-difference": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
long long best=LLONG_MAX;
for(int i=0;i+1<n;++i)best=min(best,a[i+1]-a[i]);
cout<<best<<"\\n";`),
    // Taking the smallest and largest values: that is the widest gap, not the narrowest.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
cout<<a[n-1]-a[0]<<"\\n";`)],
  },
  "prefix-equilibrium-index": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long total=0;for(long long x:a)total+=x;
long long left=0;
for(int i=0;i<n;++i){long long right=total-left-a[i];
if(left==right){cout<<i+1<<"\\n";return 0;}
left+=a[i];}
cout<<-1<<"\\n";`),
    // Counting the element itself in one of the sides: the ends then stop working and the balance point shifts.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long total=0;for(long long x:a)total+=x;
long long left=0;
for(int i=0;i<n;++i){left+=a[i];
long long right=total-left;
if(left==right){cout<<i+1<<"\\n";return 0;}}
cout<<-1<<"\\n";`)],
  },
  "str-capitalize-words": {
    solution: cpp(`string s;getline(cin,s);
while(!s.empty()&&(s.back()=='\\r'))s.pop_back();
bool start=true;
for(size_t i=0;i<s.size();++i){char c=s[i];
if(c==' '){start=true;continue;}
if(c>='A'&&c<='Z')c=c-'A'+'a';
if(start&&c>='a'&&c<='z')c=c-'a'+'A';
s[i]=c;start=false;}
cout<<s<<"\\n";`),
    // Capitalising the first letter without lowering the rest: a word already shouted in capitals stays shouted.
    wrong: [cpp(`string s;getline(cin,s);
while(!s.empty()&&(s.back()=='\\r'))s.pop_back();
bool start=true;
for(size_t i=0;i<s.size();++i){char c=s[i];
if(c==' '){start=true;continue;}
if(start&&c>='a'&&c<='z')c=c-'a'+'A';
s[i]=c;start=false;}
cout<<s<<"\\n";`)],
  },
  "nested-loop-iterations": {
    solution: cpp(`long long n;cin>>n;cout<<n*(n+1)/2<<"\\n";`),
    // Answering n squared: that would be right if the inner loop always started at 1.
    wrong: [cpp(`long long n;cin>>n;cout<<n*n<<"\\n";`)],
  },
  "count-words-with-prefix": {
    solution: cpp(`int n;char c;cin>>n>>c;
auto low=[](char ch){return (ch>='A'&&ch<='Z')?(char)(ch-'A'+'a'):ch;};
char target=low(c);int total=0;
for(int i=0;i<n;++i){string w;cin>>w;
if(!w.empty()&&low(w[0])==target)++total;}
cout<<total<<"\\n";`),
    // Comparing the letters as they are: the statement says case is ignored, and half the matches then disappear.
    wrong: [cpp(`int n;char c;cin>>n>>c;int total=0;
for(int i=0;i<n;++i){string w;cin>>w;
if(!w.empty()&&w[0]==c)++total;}
cout<<total<<"\\n";`)],
  },
  "queue-from-two-stacks": {
    solution: cpp(`int q;cin>>q;vector<long long>in,out;
while(q--){int type;cin>>type;
if(type==1){long long x;cin>>x;in.push_back(x);}
else{if(out.empty()){while(!in.empty()){out.push_back(in.back());in.pop_back();}}
cout<<out.back()<<"\\n";out.pop_back();}}`),
    // Using one stack and returning its top: that is last in, first out, which is the opposite of a queue.
    wrong: [cpp(`int q;cin>>q;vector<long long>st;
while(q--){int type;cin>>type;
if(type==1){long long x;cin>>x;st.push_back(x);}
else{cout<<st.back()<<"\\n";st.pop_back();}}`)],
  },
  "array-shift-left-one": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
for(int i=1;i<n;++i)cout<<a[i]<<" ";
cout<<a[0]<<"\\n";`),
    // Shifting in place without keeping a copy of the first element: it is overwritten on the very first step and the second value gets printed twice.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
for(int i=0;i+1<n;++i)a[i]=a[i+1];
for(int i=0;i+1<n;++i)cout<<a[i]<<" ";
cout<<a[0]<<"\\n";`)],
  },
  "digit-product": {
    solution: cpp(`string s;cin>>s;long long p=1;for(char c:s)p*=(c-'0');cout<<p<<"\\n";`),
    // Starting the product at zero, and skipping zero digits instead of letting them win.
    wrong: [cpp(`string s;cin>>s;long long p=0;for(char c:s)p*=(c-'0');cout<<p<<"\\n";`), cpp(`string s;cin>>s;long long p=1;for(char c:s)if(c!='0')p*=(c-'0');cout<<p<<"\\n";`)],
  },
  "count-digits": {
    solution: cpp(`string s;cin>>s;cout<<(long long)s.size()<<"\\n";`),
    // The classic division loop that never runs for zero, and one that stops a digit early.
    wrong: [cpp(`long long n;cin>>n;int c=0;while(n>0){n/=10;++c;}cout<<c<<"\\n";`), cpp(`long long n;cin>>n;int c=0;while(n>9){n/=10;++c;}cout<<c<<"\\n";`)],
  },
  "sum-even-positions": {
    solution: cpp(`int n;cin>>n;long long s=0,x;for(int i=1;i<=n;++i){cin>>x;if(i%2==0)s+=x;}cout<<s<<"\\n";`),
    // Reading the index as 0-based sums the other half; testing the value instead of the position answers a different question.
    wrong: [cpp(`int n;cin>>n;long long s=0,x;for(int i=0;i<n;++i){cin>>x;if(i%2==0)s+=x;}cout<<s<<"\\n";`), cpp(`int n;cin>>n;long long s=0,x;for(int i=1;i<=n;++i){cin>>x;if(x%2==0)s+=x;}cout<<s<<"\\n";`)],
  },
  "nth-triangular": {
    solution: cpp(`long long n;cin>>n;cout<<n*(n+1)/2<<"\\n";`),
    // Computing the product in 32 bits overflows; dividing before multiplying loses the odd half.
    wrong: [cpp(`long long n;cin>>n;int m=(int)n;cout<<(long long)(m*(m+1)/2)<<"\\n";`), cpp(`long long n;cin>>n;cout<<(n/2)*(n+1)<<"\\n";`)],
  },
  "hamming-distance": {
    solution: cpp(`string s,t;cin>>s>>t;long long c=0;for(size_t i=0;i<s.size();++i)if(s[i]!=t[i])++c;cout<<c<<"\\n";`),
    // Counting the matches instead of the mismatches, and stopping one character early.
    wrong: [cpp(`string s,t;cin>>s>>t;long long c=0;for(size_t i=0;i<s.size();++i)if(s[i]==t[i])++c;cout<<c<<"\\n";`), cpp(`string s,t;cin>>s>>t;long long c=0;for(size_t i=0;i+1<s.size();++i)if(s[i]!=t[i])++c;cout<<c<<"\\n";`)],
  },
  "count-multiples-range": {
    solution: cpp(`long long l,r,k;cin>>l>>r>>k;cout<<r/k-(l-1)/k<<"\\n";`),
    // Subtracting l/k instead of (l-1)/k drops a multiple sitting exactly on the left end.
    wrong: [cpp(`long long l,r,k;cin>>l>>r>>k;cout<<r/k-l/k<<"\\n";`), cpp(`long long l,r,k;cin>>l>>r>>k;cout<<(r-l)/k<<"\\n";`)],
  },
  "count-letter-case": {
    solution: cpp(`string s;cin>>s;long long u=0,l=0;for(char c:s){if(c>='A'&&c<='Z')++u;else ++l;}cout<<u<<" "<<l<<"\\n";`),
    // Printing the pair the other way round, and counting only the uppercase half.
    wrong: [cpp(`string s;cin>>s;long long u=0,l=0;for(char c:s){if(c>='A'&&c<='Z')++u;else ++l;}cout<<l<<" "<<u<<"\\n";`), cpp(`string s;cin>>s;long long u=0;for(char c:s)if(c>='A'&&c<='Z')++u;cout<<u<<" "<<(long long)s.size()<<"\\n";`)],
  },
  "is-prime-single": {
    solution: cpp(`long long n;cin>>n;if(n<2){cout<<"NO\\n";return 0;}
for(long long d=2;d*d<=n;++d)if(n%d==0){cout<<"NO\\n";return 0;}
cout<<"YES\\n";`),
    // Forgetting that 1 is not prime, and looping to n/2 in a way that misreports 2 and 3.
    wrong: [cpp(`long long n;cin>>n;for(long long d=2;d*d<=n;++d)if(n%d==0){cout<<"NO\\n";return 0;}
cout<<"YES\\n";`), cpp(`long long n;cin>>n;if(n<2){cout<<"NO\\n";return 0;}
for(long long d=2;d<n;++d)if(n%d==0){cout<<"NO\\n";return 0;}
cout<<"YES\\n";`)],
  },
  "string-first-unique": {
    solution: cpp(`string s;cin>>s;int f[26]={0};for(char c:s)++f[c-'a'];
for(size_t i=0;i<s.size();++i)if(f[s[i]-'a']==1){cout<<i+1<<"\\n";return 0;}
cout<<-1<<"\\n";`),
    // Reporting a 0-based index, and reporting the letter instead of where it stands.
    wrong: [cpp(`string s;cin>>s;int f[26]={0};for(char c:s)++f[c-'a'];
for(size_t i=0;i<s.size();++i)if(f[s[i]-'a']==1){cout<<i<<"\\n";return 0;}
cout<<-1<<"\\n";`), cpp(`string s;cin>>s;int f[26]={0};for(char c:s)++f[c-'a'];
for(size_t i=0;i<s.size();++i)if(f[s[i]-'a']==1){cout<<s[i]<<"\\n";return 0;}
cout<<-1<<"\\n";`)],
  },
  "average-drop-extremes": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long s=0,mn=a[0],mx=a[0];for(long long x:a){s+=x;mn=min(mn,x);mx=max(mx,x);}
cout<<(s-mn-mx)/(n-2)<<"\\n";`),
    // Dividing by n rather than by what is left, and dropping every copy of each extreme.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long s=0,mn=a[0],mx=a[0];for(long long x:a){s+=x;mn=min(mn,x);mx=max(mx,x);}
cout<<(s-mn-mx)/n<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long mn=a[0],mx=a[0];for(long long x:a){mn=min(mn,x);mx=max(mx,x);}
long long s=0,c=0;for(long long x:a)if(x!=mn&&x!=mx){s+=x;++c;}
cout<<(c?s/c:0)<<"\\n";`)],
  },
  "sort-largest-gap": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
long long best=0;for(int i=0;i+1<n;++i)best=max(best,a[i+1]-a[i]);cout<<best<<"\\n";`),
    // Skipping the sort measures neighbours that were never neighbours; taking max minus min measures the whole span instead of a gap.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long best=0;for(int i=0;i+1<n;++i)best=max(best,a[i+1]-a[i]);cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
cout<<a[n-1]-a[0]<<"\\n";`)],
  },
  "count-pairs-divisible-k": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>cnt(k,0);
for(long long i=0;i<n;++i){long long x;cin>>x;++cnt[x%k];}
long long ans=cnt[0]*(cnt[0]-1)/2;
for(long long r=1;r*2<k;++r)ans+=cnt[r]*cnt[k-r];
if(k%2==0)ans+=cnt[k/2]*(cnt[k/2]-1)/2;
cout<<ans<<"\\n";`),
    // Letting the loop run past the midpoint counts every mixed pair twice; forgetting the self-paired buckets loses the rest.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>cnt(k,0);
for(long long i=0;i<n;++i){long long x;cin>>x;++cnt[x%k];}
long long ans=cnt[0]*(cnt[0]-1)/2;
for(long long r=1;r<k;++r)ans+=cnt[r]*cnt[k-r];
cout<<ans<<"\\n";`), cpp(`long long n,k;cin>>n>>k;vector<long long>cnt(k,0);
for(long long i=0;i<n;++i){long long x;cin>>x;++cnt[x%k];}
long long ans=0;
for(long long r=1;r*2<k;++r)ans+=cnt[r]*cnt[k-r];
cout<<ans<<"\\n";`)],
  },
  "dp-min-cost-stairs": {
    solution: cpp(`int n;cin>>n;vector<long long>c(n);for(auto&x:c)cin>>x;
vector<long long>d(n+1,0);
for(int i=2;i<=n;++i)d[i]=min(d[i-1]+c[i-1],d[i-2]+c[i-2]);
cout<<d[n]<<"\\n";`),
    // Charging for the step you leave from at the very end, and a table that starts one index late.
    wrong: [cpp(`int n;cin>>n;vector<long long>c(n);for(auto&x:c)cin>>x;
vector<long long>d(n+1,0);
for(int i=2;i<=n;++i)d[i]=min(d[i-1]+c[i-1],d[i-2]+c[i-2]);
cout<<d[n]+c[n-1]<<"\\n";`), cpp(`int n;cin>>n;vector<long long>c(n);for(auto&x:c)cin>>x;
vector<long long>d(n+1,0);
for(int i=1;i<=n;++i)d[i]=d[i-1]+c[i-1];
cout<<d[n]<<"\\n";`)],
  },
  "longest-alternating-parity": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int best=1,cur=1;
for(int i=1;i<n;++i){if(((a[i]%2)!=0)!=((a[i-1]%2)!=0))++cur;else cur=1;best=max(best,cur);}
cout<<best<<"\\n";`),
    // Counting the breaks rather than the run, and a parity test that misreads negative numbers.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int best=0,cur=0;
for(int i=1;i<n;++i){if(((a[i]%2)!=0)!=((a[i-1]%2)!=0))++cur;else cur=0;best=max(best,cur);}
cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int best=1,cur=1;
for(int i=1;i<n;++i){if(a[i]%2!=a[i-1]%2)++cur;else cur=1;best=max(best,cur);}
cout<<best<<"\\n";`)],
  },
  "min-ops-equalise": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
long long m=a[n/2],s=0;for(long long x:a)s+=llabs(x-m);cout<<s<<"\\n";`),
    // Aiming at the mean rather than the median, and aiming at the midpoint of the range.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long t=0;for(long long x:a)t+=x;long long m=t/n,s=0;
for(long long x:a)s+=llabs(x-m);cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
long long m=(a[0]+a[n-1])/2,s=0;for(long long x:a)s+=llabs(x-m);cout<<s<<"\\n";`)],
  },
  "count-subarrays-odd-sum": {
    solution: cpp(`int n;cin>>n;long long even=1,odd=0,p=0,ans=0,x;
for(int i=0;i<n;++i){cin>>x;p+=x;if(((p%2)+2)%2==1){ans+=even;++odd;}else{ans+=odd;++even;}}
cout<<ans<<"\\n";`),
    // A parity test that misreads a negative prefix, and starting the even bucket empty so every prefix loses its partner.
    wrong: [cpp(`int n;cin>>n;long long even=1,odd=0,p=0,ans=0,x;
for(int i=0;i<n;++i){cin>>x;p+=x;if(p%2==1){ans+=even;++odd;}else{ans+=odd;++even;}}
cout<<ans<<"\\n";`), cpp(`int n;cin>>n;long long even=0,odd=0,p=0,ans=0,x;
for(int i=0;i<n;++i){cin>>x;p+=x;if(((p%2)+2)%2==1){ans+=even;++odd;}else{ans+=odd;++even;}}
cout<<ans<<"\\n";`)],
  },
  "greedy-max-units-boxes": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<pair<long long,long long>>v(n);
for(auto&p:v)cin>>p.second>>p.first;
sort(v.rbegin(),v.rend());
long long ans=0;
for(auto&p:v){long long take=min(k,p.second);ans+=take*p.first;k-=take;if(k==0)break;}
cout<<ans<<"\\n";`),
    // Sorting by how many boxes there are rather than by what they hold, and taking a whole kind even when it overflows the truck.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<pair<long long,long long>>v(n);
for(auto&p:v)cin>>p.first>>p.second;
sort(v.rbegin(),v.rend());
long long ans=0;
for(auto&p:v){long long take=min(k,p.first);ans+=take*p.second;k-=take;if(k==0)break;}
cout<<ans<<"\\n";`), cpp(`long long n,k;cin>>n>>k;vector<pair<long long,long long>>v(n);
for(auto&p:v)cin>>p.second>>p.first;
sort(v.rbegin(),v.rend());
long long ans=0;
for(auto&p:v){if(k<=0)break;ans+=p.second*p.first;k-=p.second;}
cout<<ans<<"\\n";`)],
  },
  "bs-min-days-bouquets": {
    solution: cpp(`long long n,m,k;cin>>n>>m>>k;vector<long long>b(n);for(auto&x:b)cin>>x;
if(m*k>n){cout<<-1<<"\\n";return 0;}
auto ok=[&](long long day){long long made=0,run=0;
 for(long long i=0;i<n;++i){if(b[i]<=day){++run;if(run==k){++made;run=0;}}else run=0;}
 return made>=m;};
long long lo=*min_element(b.begin(),b.end()),hi=*max_element(b.begin(),b.end());
while(lo<hi){long long mid=lo+(hi-lo)/2;if(ok(mid))hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`),
    // A run that is not reset after a bouquet is cut reuses flowers; testing m*k >= n gets the impossible case backwards.
    wrong: [cpp(`long long n,m,k;cin>>n>>m>>k;vector<long long>b(n);for(auto&x:b)cin>>x;
if(m*k>n){cout<<-1<<"\\n";return 0;}
auto ok=[&](long long day){long long made=0,run=0;
 for(long long i=0;i<n;++i){if(b[i]<=day){++run;if(run>=k)++made;}else run=0;}
 return made>=m;};
long long lo=*min_element(b.begin(),b.end()),hi=*max_element(b.begin(),b.end());
while(lo<hi){long long mid=lo+(hi-lo)/2;if(ok(mid))hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`), cpp(`long long n,m,k;cin>>n>>m>>k;vector<long long>b(n);for(auto&x:b)cin>>x;
if(m*k>=n){cout<<-1<<"\\n";return 0;}
auto ok=[&](long long day){long long made=0,run=0;
 for(long long i=0;i<n;++i){if(b[i]<=day){++run;if(run==k){++made;run=0;}}else run=0;}
 return made>=m;};
long long lo=*min_element(b.begin(),b.end()),hi=*max_element(b.begin(),b.end());
while(lo<hi){long long mid=lo+(hi-lo)/2;if(ok(mid))hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`)],
  },
  "stack-remove-adjacent-equal": {
    solution: cpp(`string s;cin>>s;string st;
for(char c:s){if(!st.empty()&&st.back()==c)st.pop_back();else st.push_back(c);}
cout<<(long long)st.size()<<"\\n";`),
    // One pass over the original string never sees the neighbours a removal creates; counting removals instead of survivors answers a different question.
    wrong: [cpp(`string s;cin>>s;string t;
for(size_t i=0;i<s.size();){if(i+1<s.size()&&s[i]==s[i+1])i+=2;else{t.push_back(s[i]);++i;}}
cout<<(long long)t.size()<<"\\n";`), cpp(`string s;cin>>s;string st;long long gone=0;
for(char c:s){if(!st.empty()&&st.back()==c){st.pop_back();gone+=2;}else st.push_back(c);}
cout<<gone<<"\\n";`)],
  },
  "tree-count-depth-k": {
    solution: cpp(`int n,k;cin>>n>>k;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);long long c=0;
while(!q.empty()){int v=q.front();q.pop();if(d[v]==k)++c;
 for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}
cout<<c<<"\\n";`),
    // Counting depth in nodes rather than edges shifts the whole answer by one; counting everything down to k counts the levels above it too.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>d(n+1,-1);queue<int>q;d[1]=1;q.push(1);long long c=0;
while(!q.empty()){int v=q.front();q.pop();if(d[v]==k)++c;
 for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}
cout<<c<<"\\n";`), cpp(`int n,k;cin>>n>>k;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);long long c=0;
while(!q.empty()){int v=q.front();q.pop();if(d[v]<=k)++c;
 for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}
cout<<c<<"\\n";`)],
  },
  "dp-count-lis": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
const long long M=1000000007;
vector<int>len(n,1);vector<long long>cnt(n,1);int best=1;
for(int i=0;i<n;++i){
 for(int j=0;j<i;++j)if(a[j]<a[i]){
  if(len[j]+1>len[i]){len[i]=len[j]+1;cnt[i]=cnt[j];}
  else if(len[j]+1==len[i])cnt[i]=(cnt[i]+cnt[j])%M;}
 best=max(best,len[i]);}
long long ans=0;for(int i=0;i<n;++i)if(len[i]==best)ans=(ans+cnt[i])%M;
cout<<ans<<"\\n";`),
    // Counting every position that reaches the best length instead of summing their counts, and a non-strict comparison that lets equal values extend a run.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
const long long M=1000000007;
vector<int>len(n,1);vector<long long>cnt(n,1);int best=1;
for(int i=0;i<n;++i){
 for(int j=0;j<i;++j)if(a[j]<a[i]){
  if(len[j]+1>len[i]){len[i]=len[j]+1;cnt[i]=cnt[j];}
  else if(len[j]+1==len[i])cnt[i]=(cnt[i]+cnt[j])%M;}
 best=max(best,len[i]);}
long long ans=0;for(int i=0;i<n;++i)if(len[i]==best)ans=(ans+1)%M;
cout<<ans<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
const long long M=1000000007;
vector<int>len(n,1);vector<long long>cnt(n,1);int best=1;
for(int i=0;i<n;++i){
 for(int j=0;j<i;++j)if(a[j]<=a[i]){
  if(len[j]+1>len[i]){len[i]=len[j]+1;cnt[i]=cnt[j];}
  else if(len[j]+1==len[i])cnt[i]=(cnt[i]+cnt[j])%M;}
 best=max(best,len[i]);}
long long ans=0;for(int i=0;i<n;++i)if(len[i]==best)ans=(ans+cnt[i])%M;
cout<<ans<<"\\n";`)],
  },
  "graph-eulerian-path": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);vector<int>deg(n+1,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);++deg[a];++deg[b];}
int odd=0;for(int v=1;v<=n;++v)if(deg[v]%2)++odd;
if(odd!=0&&odd!=2){cout<<"NO\\n";return 0;}
int start=-1;for(int v=1;v<=n;++v)if(deg[v]>0){start=v;break;}
if(start<0){cout<<"YES\\n";return 0;}
vector<char>seen(n+1,0);vector<int>st{start};seen[start]=1;int reached=0;
while(!st.empty()){int v=st.back();st.pop_back();++reached;
 for(int u:g[v])if(!seen[u]){seen[u]=1;st.push_back(u);}}
int withEdges=0;for(int v=1;v<=n;++v)if(deg[v]>0)++withEdges;
cout<<(reached==withEdges?"YES":"NO")<<"\\n";`),
    // Checking the degrees and forgetting connectivity, and demanding that every vertex be reached rather than every vertex that has an edge.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>deg(n+1,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;++deg[a];++deg[b];}
int odd=0;for(int v=1;v<=n;++v)if(deg[v]%2)++odd;
cout<<((odd==0||odd==2)?"YES":"NO")<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);vector<int>deg(n+1,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);++deg[a];++deg[b];}
int odd=0;for(int v=1;v<=n;++v)if(deg[v]%2)++odd;
if(odd!=0&&odd!=2){cout<<"NO\\n";return 0;}
vector<char>seen(n+1,0);vector<int>st{1};seen[1]=1;int reached=0;
while(!st.empty()){int v=st.back();st.pop_back();++reached;
 for(int u:g[v])if(!seen[u]){seen[u]=1;st.push_back(u);}}
cout<<(reached==n?"YES":"NO")<<"\\n";`)],
  },
  "count-trailing-zeros-factorial": {
    solution: cpp(`unsigned long long n;cin>>n;unsigned long long z=0;
for(unsigned long long p=5;p<=n;p*=5){z+=n/p;if(p>n/5)break;}
cout<<z<<"\\n";`),
    // Dividing once counts a 25 as a single five; counting factors of 2 instead answers a different question.
    wrong: [cpp(`unsigned long long n;cin>>n;cout<<n/5<<"\\n";`), cpp(`unsigned long long n;cin>>n;unsigned long long z=0;
for(unsigned long long p=2;p<=n;p*=2){z+=n/p;if(p>n/2)break;}
cout<<z<<"\\n";`)],
  },
  "dp-partition-min-diff": {
    solution: cpp(`int n;cin>>n;vector<int>a(n);int total=0;for(auto&x:a){cin>>x;total+=x;}
vector<char>can(total+1,0);can[0]=1;
for(int x:a)for(int s=total;s>=x;--s)if(can[s-x])can[s]=1;
int best=total;
for(int s=0;s<=total;++s)if(can[s])best=min(best,abs(total-2*s));
cout<<best<<"\\n";`),
    // Walking the subset-sum table forwards reuses an element many times; reading the answer off the parity of the total assumes a perfect split is always reachable.
    wrong: [cpp(`int n;cin>>n;vector<int>a(n);int total=0;for(auto&x:a){cin>>x;total+=x;}
vector<char>can(total+1,0);can[0]=1;
for(int x:a)for(int s=x;s<=total;++s)if(can[s-x])can[s]=1;
int best=total;
for(int s=0;s<=total;++s)if(can[s])best=min(best,abs(total-2*s));
cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<int>a(n);int total=0;for(auto&x:a){cin>>x;total+=x;}
cout<<(total%2)<<"\\n";`)],
  },
  "knapsack-bounded": {
    solution: cpp(`int n,W;cin>>n>>W;vector<long long>dp(W+1,0);
for(int i=0;i<n;++i){long long w,v,c;cin>>w>>v>>c;
 for(long long k=1;c>0;k*=2){long long take=min(k,c);c-=take;
  long long ww=w*take,vv=v*take;
  for(int cap=W;cap>=ww;--cap)dp[cap]=max(dp[cap],dp[cap-ww]+vv);}}
cout<<dp[W]<<"\\n";`),
    // Treating every kind as unlimited ignores the copy count; treating it as a single item throws the rest away.
    wrong: [cpp(`int n,W;cin>>n>>W;vector<long long>dp(W+1,0);
for(int i=0;i<n;++i){long long w,v,c;cin>>w>>v>>c;
 for(int cap=w;cap<=W;++cap)dp[cap]=max(dp[cap],dp[cap-w]+v);}
cout<<dp[W]<<"\\n";`), cpp(`int n,W;cin>>n>>W;vector<long long>dp(W+1,0);
for(int i=0;i<n;++i){long long w,v,c;cin>>w>>v>>c;
 for(int cap=W;cap>=w;--cap)dp[cap]=max(dp[cap],dp[cap-w]+v);}
cout<<dp[W]<<"\\n";`)],
  },
  "graph-count-components-size-k": {
    solution: cpp(`int n,m,k;cin>>n>>m>>k;vector<int>p(n+1),sz(n+1,1);
for(int i=0;i<=n;++i)p[i]=i;
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
for(int i=0;i<m;++i){int a,b;cin>>a>>b;int ra=f(a),rb=f(b);
 if(ra!=rb){p[ra]=rb;sz[rb]+=sz[ra];}}
long long c=0;for(int v=1;v<=n;++v)if(f(v)==v&&sz[v]==k)++c;
cout<<c<<"\\n";`),
    // Counting every vertex whose component has size k multiplies each component by its own size; merging without carrying the sizes leaves them all at one.
    wrong: [cpp(`int n,m,k;cin>>n>>m>>k;vector<int>p(n+1),sz(n+1,1);
for(int i=0;i<=n;++i)p[i]=i;
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
for(int i=0;i<m;++i){int a,b;cin>>a>>b;int ra=f(a),rb=f(b);
 if(ra!=rb){p[ra]=rb;sz[rb]+=sz[ra];}}
long long c=0;for(int v=1;v<=n;++v)if(sz[f(v)]==k)++c;
cout<<c<<"\\n";`), cpp(`int n,m,k;cin>>n>>m>>k;vector<int>p(n+1),sz(n+1,1);
for(int i=0;i<=n;++i)p[i]=i;
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
for(int i=0;i<m;++i){int a,b;cin>>a>>b;int ra=f(a),rb=f(b);
 if(ra!=rb)p[ra]=rb;}
long long c=0;for(int v=1;v<=n;++v)if(f(v)==v&&sz[v]==k)++c;
cout<<c<<"\\n";`)],
  },
  "dp-longest-zigzag": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long up=1,down=1;
for(int i=1;i<n;++i){if(a[i]>a[i-1])up=down+1;else if(a[i]<a[i-1])down=up+1;}
cout<<max(up,down)<<"\\n";`),
    // Letting an equal pair extend the chain breaks the no-zero rule; carrying only one direction forgets that the chain can turn either way.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long up=1,down=1;
for(int i=1;i<n;++i){if(a[i]>=a[i-1])up=down+1;else down=up+1;}
cout<<max(up,down)<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long best=1;
for(int i=1;i<n;++i)if(a[i]!=a[i-1])++best;
cout<<best<<"\\n";`)],
  },
  "count-inversions-pairs-far": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>s=a;sort(s.begin(),s.end());s.erase(unique(s.begin(),s.end()),s.end());
int m=s.size();vector<long long>bit(m+1,0);
auto add=[&](int i){for(++i;i<=m;i+=i&-i)++bit[i];};
auto qry=[&](int i){long long r=0;for(++i;i>0;i-=i&-i)r+=bit[i];return r;};
long long ans=0;
for(int i=0;i<n;++i){int r=lower_bound(s.begin(),s.end(),a[i])-s.begin();
 ans+=i-qry(r);add(r);}
cout<<ans<<"\\n";`),
    // Counting the values less than or equal instead of strictly greater folds the equal ones in; subtracting one rank too few counts each equal pair as an inversion.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>s=a;sort(s.begin(),s.end());s.erase(unique(s.begin(),s.end()),s.end());
int m=s.size();vector<long long>bit(m+1,0);
auto add=[&](int i){for(++i;i<=m;i+=i&-i)++bit[i];};
auto qry=[&](int i){long long r=0;for(++i;i>0;i-=i&-i)r+=bit[i];return r;};
long long ans=0;
for(int i=0;i<n;++i){int r=lower_bound(s.begin(),s.end(),a[i])-s.begin();
 ans+=i-qry(r-1);add(r);}
cout<<ans<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long ans=0;
for(int i=0;i<n;++i)for(int j=0;j<i;++j)if(a[j]>=a[i])++ans;
cout<<ans<<"\\n";`)],
  },
  "greedy-min-rooms-lectures": {
    solution: cpp(`int n;cin>>n;vector<long long>s(n),e(n);
for(int i=0;i<n;++i)cin>>s[i]>>e[i];
sort(s.begin(),s.end());sort(e.begin(),e.end());
int i=0,j=0,cur=0,best=0;
while(i<n){if(s[i]<e[j]){++cur;++i;best=max(best,cur);}else{--cur;++j;}}
cout<<best<<"\\n";`),
    // Treating a touching endpoint as an overlap books a room that is already free; counting the lectures that start before the first ending ignores the ones that finish in between.
    wrong: [cpp(`int n;cin>>n;vector<long long>s(n),e(n);
for(int i=0;i<n;++i)cin>>s[i]>>e[i];
sort(s.begin(),s.end());sort(e.begin(),e.end());
int i=0,j=0,cur=0,best=0;
while(i<n){if(s[i]<=e[j]){++cur;++i;best=max(best,cur);}else{--cur;++j;}}
cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>s(n),e(n);
for(int i=0;i<n;++i)cin>>s[i]>>e[i];
sort(s.begin(),s.end());sort(e.begin(),e.end());
int cnt=0;for(int i=0;i<n;++i)if(s[i]<e[0])++cnt;
cout<<max(cnt,1)<<"\\n";`)],
  },
  "string-count-distinct-rotations": {
    solution: cpp(`string s;cin>>s;int n=s.size();vector<int>pi(n,0);
for(int i=1;i<n;++i){int k=pi[i-1];while(k>0&&s[i]!=s[k])k=pi[k-1];if(s[i]==s[k])++k;pi[i]=k;}
int p=n-pi[n-1];
cout<<((n%p==0)?p:n)<<"\\n";`),
    // Reporting the period without checking that it divides the length, and reporting the length of the whole string every time.
    wrong: [cpp(`string s;cin>>s;int n=s.size();vector<int>pi(n,0);
for(int i=1;i<n;++i){int k=pi[i-1];while(k>0&&s[i]!=s[k])k=pi[k-1];if(s[i]==s[k])++k;pi[i]=k;}
cout<<n-pi[n-1]<<"\\n";`), cpp(`string s;cin>>s;cout<<(long long)s.size()<<"\\n";`)],
  },
  "digit-dp-divisible-sum": {
    solution: cpp(`string s;long long d;cin>>s>>d;int L=s.size();
vector<vector<vector<long long>>>memo(L+1,vector<vector<long long>>(d,vector<long long>(2,-1)));
function<long long(int,int,int)>go=[&](int i,int rem,int tight)->long long{
 if(i==L)return rem==0?1:0;
 long long&m=memo[i][rem][tight];if(m>=0)return m;
 int hi=tight?(s[i]-'0'):9;long long r=0;
 for(int dig=0;dig<=hi;++dig)r+=go(i+1,(rem+dig)%d,(tight&&dig==hi)?1:0);
 return m=r;};
// go() counts 0 as well, since every digit may be zero; the range starts at 1.
long long ans=go(0,0,1)-1;
cout<<ans<<"\\n";`),
    // Leaving the count of 0 in overshoots by exactly one; dropping the tight flag counts numbers past n.
    wrong: [cpp(`string s;long long d;cin>>s>>d;int L=s.size();
vector<vector<vector<long long>>>memo(L+1,vector<vector<long long>>(d,vector<long long>(2,-1)));
function<long long(int,int,int)>go=[&](int i,int rem,int tight)->long long{
 if(i==L)return rem==0?1:0;
 long long&m=memo[i][rem][tight];if(m>=0)return m;
 int hi=tight?(s[i]-'0'):9;long long r=0;
 for(int dig=0;dig<=hi;++dig)r+=go(i+1,(rem+dig)%d,(tight&&dig==hi)?1:0);
 return m=r;};
cout<<go(0,0,1)<<"\\n";`), cpp(`string s;long long d;cin>>s>>d;int L=s.size();
vector<vector<long long>>memo(L+1,vector<long long>(d,-1));
function<long long(int,int)>go=[&](int i,int rem)->long long{
 if(i==L)return rem==0?1:0;
 long long&m=memo[i][rem];if(m>=0)return m;
 long long r=0;for(int dig=0;dig<=9;++dig)r+=go(i+1,(rem+dig)%d);
 return m=r;};
cout<<go(0,0)-1<<"\\n";`)],
  },
  "bitmask-min-cost-cover": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>cost(m);vector<int>mask(m,0);
for(int i=0;i<m;++i){string t;cin>>cost[i]>>t;
 for(int b=0;b<n;++b)if(t[b]=='1')mask[i]|=(1<<b);}
const long long INF=(long long)4e18;
vector<long long>dp(1<<n,INF);dp[0]=0;
for(int s=0;s<(1<<n);++s){if(dp[s]==INF)continue;
 for(int i=0;i<m;++i){int t=s|mask[i];if(dp[s]+cost[i]<dp[t])dp[t]=dp[s]+cost[i];}}
long long r=dp[(1<<n)-1];
cout<<(r>=INF?-1:r)<<"\\n";`),
    // Taking the cheapest course that adds anything is greedy and not optimal; counting courses instead of their cost answers a different question.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>cost(m);vector<int>mask(m,0);
for(int i=0;i<m;++i){string t;cin>>cost[i]>>t;
 for(int b=0;b<n;++b)if(t[b]=='1')mask[i]|=(1<<b);}
int have=0;long long total=0;int full=(1<<n)-1;
while(have!=full){int pick=-1;
 for(int i=0;i<m;++i)if((mask[i]&~have)&&(pick<0||cost[i]<cost[pick]))pick=i;
 if(pick<0){cout<<-1<<"\\n";return 0;}
 have|=mask[pick];total+=cost[pick];}
cout<<total<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<long long>cost(m);vector<int>mask(m,0);
for(int i=0;i<m;++i){string t;cin>>cost[i]>>t;
 for(int b=0;b<n;++b)if(t[b]=='1')mask[i]|=(1<<b);}
const long long INF=(long long)4e18;
vector<long long>dp(1<<n,INF);dp[0]=0;
for(int s=0;s<(1<<n);++s){if(dp[s]==INF)continue;
 for(int i=0;i<m;++i){int t=s|mask[i];if(dp[s]+1<dp[t])dp[t]=dp[s]+1;}}
long long r=dp[(1<<n)-1];
cout<<(r>=INF?-1:r)<<"\\n";`)],
  },
  "sparse-max-queries": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
int LOG=1;while((1<<LOG)<=n)++LOG;
vector<vector<long long>>sp(LOG,vector<long long>(n));
sp[0]=a;
for(int k=1;k<LOG;++k)for(int i=0;i+(1<<k)<=n;++i)
 sp[k][i]=max(sp[k-1][i],sp[k-1][i+(1<<(k-1))]);
while(q--){int l,r;cin>>l>>r;--l;--r;
 int k=0;while((1<<(k+1))<=r-l+1)++k;
 cout<<max(sp[k][l],sp[k][r-(1<<k)+1])<<"\\n";}`),
    // Covering the range with one block instead of two overlapping ones misses everything past its end; seeding the running maximum at zero breaks on negatives.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
int LOG=1;while((1<<LOG)<=n)++LOG;
vector<vector<long long>>sp(LOG,vector<long long>(n));
sp[0]=a;
for(int k=1;k<LOG;++k)for(int i=0;i+(1<<k)<=n;++i)
 sp[k][i]=max(sp[k-1][i],sp[k-1][i+(1<<(k-1))]);
while(q--){int l,r;cin>>l>>r;--l;--r;
 int k=0;while((1<<(k+1))<=r-l+1)++k;
 cout<<sp[k][l]<<"\\n";}`), cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
while(q--){int l,r;cin>>l>>r;--l;--r;long long best=0;
 for(int i=l;i<=r;++i)best=max(best,a[i]);
 cout<<best<<"\\n";}`)],
  },
  "tree-dp-max-matching": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;order.reserve(n);vector<char>seen(n+1,0);
vector<int>st{1};seen[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
// free[v] -- best in v's subtree with v unmatched; used[v] -- with v matched.
vector<long long>fre(n+1,0),usd(n+1,0);
for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];
 long long sum=0,gain=0;
 for(int u:g[v])if(u!=par[v])sum+=max(fre[u],usd[u]);
 for(int u:g[v])if(u!=par[v])gain=max(gain,1+fre[u]-max(fre[u],usd[u]));
 fre[v]=sum;usd[v]=sum+gain;}
cout<<max(fre[1],usd[1])<<"\\n";`),
    // Matching every node to its parent without marking the parent taken lets one parent be used many times; halving the node count ignores the shape entirely.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;vector<char>seen(n+1,0);
vector<int>st{1};seen[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
vector<char>used(n+1,0);long long c=0;
for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];
 if(!used[v]&&par[v]!=0){used[v]=1;++c;}}
cout<<c<<"\\n";`), cpp(`int n;cin>>n;for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;}
cout<<n/2<<"\\n";`)],
  },
  "matrix-power-tribonacci": {
    solution: cpp(`long long n;cin>>n;const long long M=1000000007;
if(n<=2){cout<<1<<"\\n";return 0;}
if(n==3){cout<<2<<"\\n";return 0;}
auto mul=[&](array<long long,9>A,array<long long,9>B){array<long long,9>C{};
 for(int i=0;i<3;++i)for(int k=0;k<3;++k){if(!A[i*3+k])continue;
  for(int j=0;j<3;++j)C[i*3+j]=(C[i*3+j]+A[i*3+k]*B[k*3+j])%M;}
 return C;};
array<long long,9>r{1,0,0,0,1,0,0,0,1},b{1,1,1,1,0,0,0,1,0};
long long e=n-3;
while(e>0){if(e&1)r=mul(r,b);b=mul(b,b);e>>=1;}
// The vector at the base is (T(3), T(2), T(1)) = (2, 1, 1).
cout<<(r[0]*2+r[1]*1+r[2]*1)%M<<"\\n";`),
    // One power too many walks past the term asked for; a linear loop is right but cannot finish at this scale, so it is capped and answers the wrong term.
    wrong: [cpp(`long long n;cin>>n;const long long M=1000000007;
if(n<=2){cout<<1<<"\\n";return 0;}
if(n==3){cout<<2<<"\\n";return 0;}
auto mul=[&](array<long long,9>A,array<long long,9>B){array<long long,9>C{};
 for(int i=0;i<3;++i)for(int k=0;k<3;++k){if(!A[i*3+k])continue;
  for(int j=0;j<3;++j)C[i*3+j]=(C[i*3+j]+A[i*3+k]*B[k*3+j])%M;}
 return C;};
array<long long,9>r{1,0,0,0,1,0,0,0,1},b{1,1,1,1,0,0,0,1,0};
long long e=n-2;
while(e>0){if(e&1)r=mul(r,b);b=mul(b,b);e>>=1;}
cout<<(r[0]*2+r[1]*1+r[2]*1)%M<<"\\n";`), cpp(`long long n;cin>>n;const long long M=1000000007;
if(n<=2){cout<<1<<"\\n";return 0;}
if(n==3){cout<<2<<"\\n";return 0;}
long long a=1,b=1,c=2;
long long steps=min(n-3,(long long)1000000);
for(long long i=0;i<steps;++i){long long d=(a+b+c)%M;a=b;b=c;c=d;}
cout<<c<<"\\n";`)],
  },
  "count-subarrays-k-distinct": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
auto atMost=[&](int lim)->long long{if(lim<=0)return 0;
 unordered_map<long long,int>cnt;long long res=0;int l=0,d=0;
 for(int r=0;r<n;++r){if(++cnt[a[r]]==1)++d;
  while(d>lim){if(--cnt[a[l]]==0)--d;++l;}
  res+=r-l+1;}
 return res;};
cout<<atMost(k)-atMost(k-1)<<"\\n";`),
    // Reporting at-most-k counts every smaller variety too; shrinking the window on the wrong comparison lets it hold k+1 kinds.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
auto atMost=[&](int lim)->long long{if(lim<=0)return 0;
 unordered_map<long long,int>cnt;long long res=0;int l=0,d=0;
 for(int r=0;r<n;++r){if(++cnt[a[r]]==1)++d;
  while(d>lim){if(--cnt[a[l]]==0)--d;++l;}
  res+=r-l+1;}
 return res;};
cout<<atMost(k)<<"\\n";`), cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
auto atMost=[&](int lim)->long long{if(lim<=0)return 0;
 unordered_map<long long,int>cnt;long long res=0;int l=0,d=0;
 for(int r=0;r<n;++r){if(++cnt[a[r]]==1)++d;
  while(d>lim+1){if(--cnt[a[l]]==0)--d;++l;}
  res+=r-l+1;}
 return res;};
cout<<atMost(k)-atMost(k-1)<<"\\n";`)],
  },
  "dsu-offline-connectivity": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>A(m),B(m);
for(int i=0;i<m;++i)cin>>A[i]>>B[i];
vector<int>p(n+1);for(int i=0;i<=n;++i)p[i]=i;
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
vector<long long>ans(m+1);
long long comp=n;
// Backwards: the last state has no edges, and each step re-adds one edge.
ans[m]=comp;
for(int i=m-1;i>=0;--i){int ra=f(A[i]),rb=f(B[i]);
 if(ra!=rb){p[ra]=rb;--comp;}
 ans[i]=comp;}
for(int i=0;i<=m;++i)cout<<ans[i]<<"\\n";`),
    // Walking the removals forwards and simply counting them assumes every edge is a bridge; rebuilding from scratch each time is correct but too slow, so it is capped and stops answering.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>A(m),B(m);
for(int i=0;i<m;++i)cin>>A[i]>>B[i];
vector<int>p(n+1);for(int i=0;i<=n;++i)p[i]=i;
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
long long comp=n;
for(int i=0;i<m;++i){int ra=f(A[i]),rb=f(B[i]);if(ra!=rb){p[ra]=rb;--comp;}}
cout<<comp<<"\\n";
for(int i=0;i<m;++i)cout<<comp+i+1<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<int>A(m),B(m);
for(int i=0;i<m;++i)cin>>A[i]>>B[i];
for(int removed=0;removed<=m;++removed){
 vector<int>p(n+1);for(int i=0;i<=n;++i)p[i]=i;
 function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
 long long comp=n;
 for(int i=removed;i<m;++i){int ra=f(A[i]),rb=f(B[i]);if(ra!=rb){p[ra]=rb;--comp;}}
 cout<<comp+1<<"\\n";}`)],
  },
  "count-paths-dag-mod": {
    solution: cpp(`int n,m;cin>>n>>m;const long long M=1000000007;
vector<vector<int>>g(n+1);vector<int>indeg(n+1,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);++indeg[b];}
vector<long long>ways(n+1,0);ways[1]=1;
queue<int>q;for(int v=1;v<=n;++v)if(!indeg[v])q.push(v);
while(!q.empty()){int v=q.front();q.pop();
 for(int u:g[v]){ways[u]=(ways[u]+ways[v])%M;if(--indeg[u]==0)q.push(u);}}
cout<<ways[n]<<"\\n";`),
    // Seeding every source with one path counts routes that never start at vertex 1; counting edges reaching n is not counting paths.
    wrong: [cpp(`int n,m;cin>>n>>m;const long long M=1000000007;
vector<vector<int>>g(n+1);vector<int>indeg(n+1,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);++indeg[b];}
vector<long long>ways(n+1,0);
queue<int>q;for(int v=1;v<=n;++v)if(!indeg[v]){q.push(v);ways[v]=1;}
while(!q.empty()){int v=q.front();q.pop();
 for(int u:g[v]){ways[u]=(ways[u]+ways[v])%M;if(--indeg[u]==0)q.push(u);}}
cout<<ways[n]<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<int>into(n+1,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;++into[b];}
cout<<into[n]<<"\\n";`)],
  },
  "mo-range-mode-count": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>s=a;sort(s.begin(),s.end());s.erase(unique(s.begin(),s.end()),s.end());
vector<int>id(n);for(int i=0;i<n;++i)id[i]=lower_bound(s.begin(),s.end(),a[i])-s.begin();
while(q--){int l,r;cin>>l>>r;--l;--r;
 vector<int>cnt(s.size(),0);int best=0;
 for(int i=l;i<=r;++i)best=max(best,++cnt[id[i]]);
 cout<<best<<"\\n";}`),
    // Reporting the commonest value rather than how often it appears; counting distinct values answers the opposite question.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>s=a;sort(s.begin(),s.end());s.erase(unique(s.begin(),s.end()),s.end());
vector<int>id(n);for(int i=0;i<n;++i)id[i]=lower_bound(s.begin(),s.end(),a[i])-s.begin();
while(q--){int l,r;cin>>l>>r;--l;--r;
 vector<int>cnt(s.size(),0);int best=0,who=0;
 for(int i=l;i<=r;++i){int c=++cnt[id[i]];if(c>best){best=c;who=id[i];}}
 cout<<s[who]<<"\\n";}`), cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
while(q--){int l,r;cin>>l>>r;--l;--r;
 set<long long>seen;for(int i=l;i<=r;++i)seen.insert(a[i]);
 cout<<(long long)seen.size()<<"\\n";}`)],
  },
  "count-binary-no-k-ones": {
    solution: cpp(`long long n,k;cin>>n>>k;const long long M=1000000007;
// E[t+1] = strings of length t with no run of k ones; E[0] = 1 stands for the
// start of the string. A string of length i ends in a run of j < k ones after
// a zero (or the start), so E[i+1] is the sum of E[i-m .. i], m = min(i, k-1):
// a sliding window over prefix sums instead of the O(n*k) inner loop.
vector<long long>E(n+2,0),P(n+3,0);E[0]=1;E[1]=1;P[1]=1;P[2]=2;
for(long long i=1;i<=n;++i){long long m=min(i,k-1);E[i+1]=((P[i+1]-P[i-m])%M+M)%M;P[i+2]=(P[i+1]+E[i+1])%M;}
cout<<E[n+1]%M<<'\\n';`),
    // Forbidding exactly k ones but allowing longer runs, and the plain Fibonacci recurrence that only happens to be right when k is 2.
    wrong: [cpp(`long long n,k;cin>>n>>k;const long long M=1000000007;
vector<long long>d(n+1,0);d[0]=1;
for(long long i=1;i<=n;++i){long long v=d[i-1];
 for(long long j=1;j<=k&&j<=i;++j){if(j==k)continue;
  if(i-j-1>=0)v=(v+d[i-j-1])%M; else if(i-j==0)v=(v+1)%M;}
 d[i]=v;}
cout<<(d[n]+1)%M<<"\\n";`), cpp(`long long n,k;cin>>n>>k;const long long M=1000000007;
long long a=1,b=2;
if(n==1){cout<<2%M<<"\\n";return 0;}
for(long long i=2;i<=n;++i){long long c=(a+b)%M;a=b;b=c;}
cout<<b<<"\\n";`)],
  },
  "sum-range-formula": {
    solution: cpp(`long long l,r;cin>>l>>r;long long n=r-l+1;
long long s=(l+r)%2==0?((l+r)/2)*n:(l+r)*(n/2);
cout<<s<<"\\n";`),
    // Assuming the range starts at 1, and a formula that loses the odd half to integer division.
    wrong: [cpp(`long long l,r;cin>>l>>r;cout<<r*(r+1)/2<<"\\n";`), cpp(`long long l,r;cin>>l>>r;long long n=r-l+1;cout<<((l+r)/2)*n<<"\\n";`)],
  },
  "string-remove-vowels": {
    solution: cpp(`string s;cin>>s;string t;
for(char c:s)if(c!='a'&&c!='e'&&c!='i'&&c!='o'&&c!='u')t.push_back(c);
cout<<(t.empty()?string("-"):t)<<"\\n";`),
    // Treating y as a vowel removes a letter that should stay; printing an empty line leaves the all-vowel case with no visible answer.
    wrong: [cpp(`string s;cin>>s;string t;
for(char c:s)if(c!='a'&&c!='e'&&c!='i'&&c!='o'&&c!='u'&&c!='y')t.push_back(c);
cout<<(t.empty()?string("-"):t)<<"\\n";`), cpp(`string s;cin>>s;string t;
for(char c:s)if(c!='a'&&c!='e'&&c!='i'&&c!='o'&&c!='u')t.push_back(c);
cout<<t<<"\\n";`)],
  },
  "geo-point-on-segment": {
    solution: cpp(`long long ax,ay,bx,by,px,py;cin>>ax>>ay>>bx>>by>>px>>py;
long long cr=(bx-ax)*(py-ay)-(by-ay)*(px-ax);
bool on=(cr==0)&&px>=min(ax,bx)&&px<=max(ax,bx)&&py>=min(ay,by)&&py<=max(ay,by);
cout<<(on?"YES":"NO")<<"\\n";`),
    // Testing only that the point is on the infinite line accepts points past the ends; testing only the bounding box accepts points off the line.
    wrong: [cpp(`long long ax,ay,bx,by,px,py;cin>>ax>>ay>>bx>>by>>px>>py;
long long cr=(bx-ax)*(py-ay)-(by-ay)*(px-ax);
cout<<((cr==0)?"YES":"NO")<<"\\n";`), cpp(`long long ax,ay,bx,by,px,py;cin>>ax>>ay>>bx>>by>>px>>py;
bool on=px>=min(ax,bx)&&px<=max(ax,bx)&&py>=min(ay,by)&&py<=max(ay,by);
cout<<(on?"YES":"NO")<<"\\n";`)],
  },
  "prefix-count-less-than": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
while(q--){long long x;cin>>x;
 cout<<(lower_bound(a.begin(),a.end(),x)-a.begin())<<"\\n";}`),
    // upper_bound counts the elements equal to x as well; searching an unsorted array gives whatever the binary search stumbles into.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
while(q--){long long x;cin>>x;
 cout<<(upper_bound(a.begin(),a.end(),x)-a.begin())<<"\\n";}`), cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
while(q--){long long x;cin>>x;
 cout<<(lower_bound(a.begin(),a.end(),x)-a.begin())<<"\\n";}`)],
  },
  "str-longest-repeating-replace": {
    solution: cpp(`string s;long long k;cin>>s>>k;
vector<int>cnt(26,0);int best=0,l=0,most=0;
for(int r=0;r<(int)s.size();++r){
 most=max(most,++cnt[s[r]-'A']);
 while((r-l+1)-most>k){--cnt[s[l]-'A'];++l;}
 best=max(best,r-l+1);}
cout<<best<<"\\n";`),
    // Shrinking on a non-strict comparison lets one replacement too many through; counting only the runs already equal ignores k entirely.
    wrong: [cpp(`string s;long long k;cin>>s>>k;
vector<int>cnt(26,0);int best=0,l=0,most=0;
for(int r=0;r<(int)s.size();++r){
 most=max(most,++cnt[s[r]-'A']);
 while((r-l+1)-most>k+1){--cnt[s[l]-'A'];++l;}
 best=max(best,r-l+1);}
cout<<best<<"\\n";`), cpp(`string s;long long k;cin>>s>>k;
int best=1,cur=1;
for(size_t i=1;i<s.size();++i){if(s[i]==s[i-1])++cur;else cur=1;best=max(best,cur);}
cout<<best<<"\\n";`)],
  },
  "bs-min-max-pages": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
if(k>n){cout<<-1<<"\\n";return 0;}
auto need=[&](long long cap){long long parts=1,cur=0;
 for(long long x:a){if(cur+x>cap){++parts;cur=x;}else cur+=x;}
 return parts;};
long long lo=*max_element(a.begin(),a.end()),hi=accumulate(a.begin(),a.end(),0LL);
while(lo<hi){long long mid=lo+(hi-lo)/2;if(need(mid)<=k)hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`),
    // Starting the search below the largest single book allows a cap no split can meet; testing k > n the other way round rejects a case that is fine.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
if(k>n){cout<<-1<<"\\n";return 0;}
auto need=[&](long long cap){long long parts=1,cur=0;
 for(long long x:a){if(cur+x>cap){++parts;cur=x;}else cur+=x;}
 return parts;};
long long lo=0,hi=accumulate(a.begin(),a.end(),0LL);
while(lo<hi){long long mid=lo+(hi-lo)/2;if(need(mid)<=k)hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`), cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
if(k>=n){cout<<-1<<"\\n";return 0;}
auto need=[&](long long cap){long long parts=1,cur=0;
 for(long long x:a){if(cur+x>cap){++parts;cur=x;}else cur+=x;}
 return parts;};
long long lo=*max_element(a.begin(),a.end()),hi=accumulate(a.begin(),a.end(),0LL);
while(lo<hi){long long mid=lo+(hi-lo)/2;if(need(mid)<=k)hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`)],
  },
  "grid-count-rectangles-ones": {
    solution: cpp(`int r,c,q;cin>>r>>c>>q;vector<string>g(r);for(auto&s:g)cin>>s;
vector<vector<long long>>ps(r+1,vector<long long>(c+1,0));
for(int i=0;i<r;++i)for(int j=0;j<c;++j)
 ps[i+1][j+1]=ps[i][j+1]+ps[i+1][j]-ps[i][j]+(g[i][j]=='1');
while(q--){int r1,c1,r2,c2;cin>>r1>>c1>>r2>>c2;
 long long s=ps[r2][c2]-ps[r1-1][c2]-ps[r2][c1-1]+ps[r1-1][c1-1];
 long long area=(long long)(r2-r1+1)*(c2-c1+1);
 cout<<(s==area?"YES":"NO")<<"\\n";}`),
    // Forgetting to add back the doubly-subtracted corner gives a sum that is too small; comparing against a non-zero count answers whether any one is present.
    wrong: [cpp(`int r,c,q;cin>>r>>c>>q;vector<string>g(r);for(auto&s:g)cin>>s;
vector<vector<long long>>ps(r+1,vector<long long>(c+1,0));
for(int i=0;i<r;++i)for(int j=0;j<c;++j)
 ps[i+1][j+1]=ps[i][j+1]+ps[i+1][j]-ps[i][j]+(g[i][j]=='1');
while(q--){int r1,c1,r2,c2;cin>>r1>>c1>>r2>>c2;
 long long s=ps[r2][c2]-ps[r1-1][c2]-ps[r2][c1-1];
 long long area=(long long)(r2-r1+1)*(c2-c1+1);
 cout<<(s==area?"YES":"NO")<<"\\n";}`), cpp(`int r,c,q;cin>>r>>c>>q;vector<string>g(r);for(auto&s:g)cin>>s;
vector<vector<long long>>ps(r+1,vector<long long>(c+1,0));
for(int i=0;i<r;++i)for(int j=0;j<c;++j)
 ps[i+1][j+1]=ps[i][j+1]+ps[i+1][j]-ps[i][j]+(g[i][j]=='1');
while(q--){int r1,c1,r2,c2;cin>>r1>>c1>>r2>>c2;
 long long s=ps[r2][c2]-ps[r1-1][c2]-ps[r2][c1-1]+ps[r1-1][c1-1];
 cout<<(s>0?"YES":"NO")<<"\\n";}`)],
  },
  "greedy-min-arrows-balloons": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);
for(auto&p:v)cin>>p.second>>p.first;
sort(v.begin(),v.end());
long long arrows=0,last=0;bool first=true;
for(auto&p:v){if(first||p.second>last){++arrows;last=p.first;first=false;}}
cout<<arrows<<"\\n";`),
    // Sorting by the left end shoots too early and splits groups that one arrow covers; treating a touching endpoint as a miss buys an arrow that was not needed.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);
for(auto&p:v)cin>>p.first>>p.second;
sort(v.begin(),v.end());
long long arrows=0,last=0;bool first=true;
for(auto&p:v){if(first||p.first>last){++arrows;last=p.second;first=false;}}
cout<<arrows<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);
for(auto&p:v)cin>>p.second>>p.first;
sort(v.begin(),v.end());
long long arrows=0,last=0;bool first=true;
for(auto&p:v){if(first||p.second>=last){++arrows;last=p.first;first=false;}}
cout<<arrows<<"\\n";`)],
  },
  "tree-sum-distances-root": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<long long>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);long long total=0;
while(!q.empty()){int v=q.front();q.pop();total+=d[v];
 for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}
cout<<total<<"\\n";`),
    // Counting depth in nodes rather than edges adds one for every node; reporting the deepest distance answers the height instead of the total.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<long long>d(n+1,-1);queue<int>q;d[1]=1;q.push(1);long long total=0;
while(!q.empty()){int v=q.front();q.pop();total+=d[v];
 for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}
cout<<total<<"\\n";`), cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<long long>d(n+1,-1);queue<int>q;d[1]=0;q.push(1);long long best=0;
while(!q.empty()){int v=q.front();q.pop();best=max(best,d[v]);
 for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push(u);}}
cout<<best<<"\\n";`)],
  },
  "count-good-substrings-mod": {
    solution: cpp(`string s;cin>>s;vector<long long>cnt(1024,0);
cnt[0]=1;int mask=0;long long ans=0;
for(char c:s){mask^=(1<<(c-'a'));ans+=cnt[mask];++cnt[mask];}
cout<<ans<<"\\n";`),
    // Leaving the empty prefix out of the table loses every substring that starts at the first character; counting the masks instead of the pairs answers something else.
    wrong: [cpp(`string s;cin>>s;vector<long long>cnt(1024,0);
int mask=0;long long ans=0;
for(char c:s){mask^=(1<<(c-'a'));ans+=cnt[mask];++cnt[mask];}
cout<<ans<<"\\n";`), cpp(`string s;cin>>s;vector<long long>cnt(1024,0);
cnt[0]=1;int mask=0;
for(char c:s){mask^=(1<<(c-'a'));++cnt[mask];}
long long ans=0;for(long long v:cnt)if(v>0)++ans;
cout<<ans<<"\\n";`)],
  },
  "count-even-digits": {
    solution: cpp(`string s;cin>>s;long long c=0;
for(char ch:s)if((ch-'0')%2==0)++c;
cout<<c<<"\\n";`),
    // Treating 0 as odd loses a digit; counting the odd ones answers the opposite question.
    wrong: [cpp(`string s;cin>>s;long long c=0;
for(char ch:s){int d=ch-'0';if(d!=0&&d%2==0)++c;}
cout<<c<<"\\n";`), cpp(`string s;cin>>s;long long c=0;
for(char ch:s)if((ch-'0')%2==1)++c;
cout<<c<<"\\n";`)],
  },
  "array-max-index": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int best=0;
for(int i=1;i<n;++i)if(a[i]>a[best])best=i;
cout<<best+1<<"\\n";`),
    // Comparing with >= moves to the rightmost of the tied positions; starting the maximum at 0 fails on an all-negative array.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int best=0;
for(int i=1;i<n;++i)if(a[i]>=a[best])best=i;
cout<<best+1<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long mx=0;int best=0;
for(int i=0;i<n;++i)if(a[i]>mx){mx=a[i];best=i;}
cout<<best+1<<"\\n";`)],
  },
  "array-all-equal": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
bool same=true;
for(int i=1;i<n;++i)if(a[i]!=a[0]){same=false;break;}
cout<<(same?"YES":"NO")<<"\\n";`),
    // Comparing only the first and last elements misses a difference in the middle; comparing only the first pair misses everything after it.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
cout<<((a[0]==a[n-1])?"YES":"NO")<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
bool same=(n<2)||(a[0]==a[1]);
cout<<(same?"YES":"NO")<<"\\n";`)],
  },
  "digital-root-repeat": {
    solution: cpp(`string s;cin>>s;long long v=0;
for(char c:s)v+=c-'0';
while(v>9){long long t=0;while(v){t+=v%10;v/=10;}v=t;}
cout<<v<<"\\n";`),
    // Summing the digits only once stops short on a large number; the mod-9 shortcut gives 0 instead of 9 for a multiple of nine.
    wrong: [cpp(`string s;cin>>s;long long v=0;
for(char c:s)v+=c-'0';
cout<<v<<"\\n";`), cpp(`string s;cin>>s;long long v=0;
for(char c:s)v+=c-'0';
cout<<(v%9)<<"\\n";`)],
  },
  "geo-triangle-type": {
    solution: cpp(`long long a,b,c;cin>>a>>b>>c;
if(a+b<=c||a+c<=b||b+c<=a){cout<<"NONE\\n";return 0;}
if(a==b&&b==c)cout<<"EQUILATERAL\\n";
else if(a==b||b==c||a==c)cout<<"ISOSCELES\\n";
else cout<<"SCALENE\\n";`),
    // A non-strict inequality accepts the degenerate case where the sides lie flat; classifying before checking reports a type for something that is not a triangle.
    wrong: [cpp(`long long a,b,c;cin>>a>>b>>c;
if(a+b<c||a+c<b||b+c<a){cout<<"NONE\\n";return 0;}
if(a==b&&b==c)cout<<"EQUILATERAL\\n";
else if(a==b||b==c||a==c)cout<<"ISOSCELES\\n";
else cout<<"SCALENE\\n";`), cpp(`long long a,b,c;cin>>a>>b>>c;
if(a==b&&b==c){cout<<"EQUILATERAL\\n";return 0;}
if(a==b||b==c||a==c){cout<<"ISOSCELES\\n";return 0;}
if(a+b<=c||a+c<=b||b+c<=a){cout<<"NONE\\n";return 0;}
cout<<"SCALENE\\n";`)],
  },
  "count-pairs-sum-even": {
    solution: cpp(`int n;cin>>n;long long ev=0,od=0,x;
for(int i=0;i<n;++i){cin>>x;if(((x%2)+2)%2==0)++ev;else ++od;}
cout<<(ev*(ev-1)/2+od*(od-1)/2)<<"\\n";`),
    // Testing x % 2 == 1 misses negative odd numbers, whose remainder is -1; counting only the even group forgets that two odds also sum to an even number.
    wrong: [cpp(`int n;cin>>n;long long ev=0,od=0,x;
for(int i=0;i<n;++i){cin>>x;if(x%2==1)++od;else ++ev;}
cout<<(ev*(ev-1)/2+od*(od-1)/2)<<"\\n";`), cpp(`int n;cin>>n;long long ev=0,x;
for(int i=0;i<n;++i){cin>>x;if(((x%2)+2)%2==0)++ev;}
cout<<(ev*(ev-1)/2)<<"\\n";`)],
  },
  "min-moves-level-up": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long mx=*max_element(a.begin(),a.end()),total=0;
for(long long x:a)total+=mx-x;
cout<<total<<"\\n";`),
    // Levelling to the minimum answers a question nobody asked; an int accumulator overflows once the differences pile up.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long mn=*min_element(a.begin(),a.end()),total=0;
for(long long x:a)total+=x-mn;
cout<<total<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long mx=*max_element(a.begin(),a.end());int total=0;
for(long long x:a)total+=(int)(mx-x);
cout<<total<<"\\n";`)],
  },
  "sort-parity-then-value": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
auto even=[](long long v){return ((v%2)+2)%2==0;};
stable_sort(a.begin(),a.end(),[&](long long x,long long y){
 if(even(x)!=even(y))return even(x);
 return x<y;});
for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`),
    // Deciding oddness with v % 2 == 1 calls every negative odd number even, because -3 % 2 is -1; sorting by value alone ignores the grouping entirely.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
auto even=[](long long v){return v%2!=1;};
stable_sort(a.begin(),a.end(),[&](long long x,long long y){
 if(even(x)!=even(y))return even(x);
 return x<y;});
for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`)],
  },
  "geo-manhattan-farthest": {
    solution: cpp(`int n;cin>>n;
const long long INF=(long long)4e18;
long long mxs=-INF,mns=INF,mxd=-INF,mnd=INF;
for(int i=0;i<n;++i){long long x,y;cin>>x>>y;
 mxs=max(mxs,x+y);mns=min(mns,x+y);
 mxd=max(mxd,x-y);mnd=min(mnd,x-y);}
long long ans=max(mxs-mns,mxd-mnd);
cout<<(n<2?0:ans)<<"\\n";`),
    // Taking only the spread of x + y misses the pairs whose distance shows up in x - y; the Euclidean formula answers a different distance.
    wrong: [cpp(`int n;cin>>n;
const long long INF=(long long)4e18;
long long mxs=-INF,mns=INF;
for(int i=0;i<n;++i){long long x,y;cin>>x>>y;
 mxs=max(mxs,x+y);mns=min(mns,x+y);}
cout<<(n<2?0:(mxs-mns))<<"\\n";`), cpp(`int n;cin>>n;vector<long long>xs(n),ys(n);
for(int i=0;i<n;++i)cin>>xs[i]>>ys[i];
long long best=0;
for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){
 long long dx=xs[i]-xs[j],dy=ys[i]-ys[j];
 best=max(best,dx*dx+dy*dy);}
cout<<best<<"\\n";`)],
  },
  "str-count-words-length-k": {
    solution: cpp(`long long k;cin>>k;string w;long long c=0;
while(cin>>w)if((long long)w.size()==k)++c;
cout<<c<<"\\n";`),
    // Counting words at least k long, and counting words at most k long — both answer a question with an inequality where the task asks for equality.
    wrong: [cpp(`long long k;cin>>k;string w;long long c=0;
while(cin>>w)if((long long)w.size()>=k)++c;
cout<<c<<"\\n";`), cpp(`long long k;cin>>k;string w;long long c=0;
while(cin>>w)if((long long)w.size()<=k)++c;
cout<<c<<"\\n";`)],
  },
  "greedy-max-profit-one-trade": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long best=0,lo=(long long)4e18;
for(int i=0;i<n;++i){if(i>0&&a[i]-lo>best)best=a[i]-lo;if(a[i]<lo)lo=a[i];}
cout<<best<<"\\n";`),
    // The difference between the global maximum and minimum ignores which came first; forcing a trade to happen reports a loss on a market that only falls, where the right answer is to stay out.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long mx=*max_element(a.begin(),a.end()),mn=*min_element(a.begin(),a.end());
cout<<max(0LL,mx-mn)<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long best=(long long)-4e18,lo=a[0];
for(int i=1;i<n;++i){if(a[i]-lo>best)best=a[i]-lo;if(a[i]<lo)lo=a[i];}
cout<<best<<"\\n";`)],
  },
  "two-pointers-min-subarray-atleast": {
    solution: cpp(`long long n,S;cin>>n>>S;vector<long long>a(n);for(auto&x:a)cin>>x;
long long sum=0,best=n+1,l=0;
for(long long r=0;r<n;++r){sum+=a[r];
 while(sum-a[l]>=S){sum-=a[l];++l;}
 if(sum>=S)best=min(best,r-l+1);}
cout<<(best==n+1?0:best)<<"\\n";`),
    // A strict comparison rejects a window that lands exactly on S; reporting n + 1 when nothing qualifies prints a length that does not exist.
    wrong: [cpp(`long long n,S;cin>>n>>S;vector<long long>a(n);for(auto&x:a)cin>>x;
long long sum=0,best=n+1,l=0;
for(long long r=0;r<n;++r){sum+=a[r];
 while(sum-a[l]>S){sum-=a[l];++l;}
 if(sum>S)best=min(best,r-l+1);}
cout<<(best==n+1?0:best)<<"\\n";`), cpp(`long long n,S;cin>>n>>S;vector<long long>a(n);for(auto&x:a)cin>>x;
long long sum=0,best=n+1,l=0;
for(long long r=0;r<n;++r){sum+=a[r];
 while(sum-a[l]>=S){sum-=a[l];++l;}
 if(sum>=S)best=min(best,r-l+1);}
cout<<best<<"\\n";`)],
  },
  "count-pairs-diff-k": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());long long c=0;
for(long long i=0;i<n;++i){
 auto lo=lower_bound(a.begin()+i+1,a.end(),a[i]+k);
 auto hi=upper_bound(a.begin()+i+1,a.end(),a[i]+k);
 c+=hi-lo;}
cout<<c<<"\\n";`),
    // Counting distinct values rather than positions loses every repeat; searching the whole array instead of the part after i counts each pair twice when k is 0.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());a.erase(unique(a.begin(),a.end()),a.end());
long long c=0;
for(size_t i=0;i<a.size();++i)
 if(binary_search(a.begin()+i+1,a.end(),a[i]+k))++c;
cout<<c<<"\\n";`), cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());long long c=0;
for(long long i=0;i<n;++i){
 auto lo=lower_bound(a.begin(),a.end(),a[i]+k);
 auto hi=upper_bound(a.begin(),a.end(),a[i]+k);
 c+=hi-lo;}
cout<<c/2<<"\\n";`)],
  },
  "bt-count-subsets-sum-exact": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;
for(long long m=0;m<(1LL<<n);++m){long long s=0;
 for(long long b=0;b<n;++b)if(m>>b&1)s+=a[b];
 if(s==k)++c;}
cout<<c<<"\\n";`),
    // Skipping the empty mask loses the only subset that sums to zero; counting sums at most k answers a different question.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;
for(long long m=1;m<(1LL<<n);++m){long long s=0;
 for(long long b=0;b<n;++b)if(m>>b&1)s+=a[b];
 if(s==k)++c;}
cout<<c<<"\\n";`), cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;
for(long long m=0;m<(1LL<<n);++m){long long s=0;
 for(long long b=0;b<n;++b)if(m>>b&1)s+=a[b];
 if(s<=k)++c;}
cout<<c<<"\\n";`)],
  },
  "tree-count-even-subtrees": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;vector<char>seen(n+1,0);vector<long long>sz(n+1,1);
vector<int>st{1};seen[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
for(int i=(int)order.size()-1;i>=1;--i){int v=order[i];sz[par[v]]+=sz[v];}
long long c=0;for(int v=1;v<=n;++v)if(sz[v]%2==0)++c;
cout<<c<<"\\n";`),
    // Leaving the root out of the count drops the whole tree from consideration; counting odd subtrees answers the opposite question.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;vector<char>seen(n+1,0);vector<long long>sz(n+1,1);
vector<int>st{1};seen[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
for(int i=(int)order.size()-1;i>=1;--i){int v=order[i];sz[par[v]]+=sz[v];}
long long c=0;for(int v=2;v<=n;++v)if(sz[v]%2==0)++c;
cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;vector<char>seen(n+1,0);vector<long long>sz(n+1,1);
vector<int>st{1};seen[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
for(int i=(int)order.size()-1;i>=1;--i){int v=order[i];sz[par[v]]+=sz[v];}
long long c=0;for(int v=1;v<=n;++v)if(sz[v]%2==1)++c;
cout<<c<<"\\n";`)],
  },
  "bt-gray-code-nth": {
    solution: cpp(`long long n,k;cin>>n>>k;
cout<<(k^(k>>1))<<"\\n";`),
    // Shifting the other way builds a different sequence; returning k itself is the identity ordering, in which consecutive entries differ in more than one bit.
    wrong: [cpp(`long long n,k;cin>>n>>k;
cout<<(k^(k<<1))<<"\\n";`), cpp(`long long n,k;cin>>n>>k;
cout<<k<<"\\n";`)],
  },
  "bs-max-square-side-ones": {
    solution: cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;
vector<vector<int>>dp(r,vector<int>(c,0));int best=0;
for(int i=0;i<r;++i)for(int j=0;j<c;++j){
 if(g[i][j]!='1')continue;
 dp[i][j]=(i==0||j==0)?1:1+min(dp[i-1][j],min(dp[i][j-1],dp[i-1][j-1]));
 best=max(best,dp[i][j]);}
cout<<best<<"\\n";`),
    // Taking the minimum of only the two neighbours above and to the left allows a square with a hole at its corner; counting the longest run of ones in a row measures a rectangle, not a square.
    wrong: [cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;
vector<vector<int>>dp(r,vector<int>(c,0));int best=0;
for(int i=0;i<r;++i)for(int j=0;j<c;++j){
 if(g[i][j]!='1')continue;
 dp[i][j]=(i==0||j==0)?1:1+min(dp[i-1][j],dp[i][j-1]);
 best=max(best,dp[i][j]);}
cout<<best<<"\\n";`), cpp(`int r,c;cin>>r>>c;vector<string>g(r);for(auto&s:g)cin>>s;
int best=0;
for(int i=0;i<r;++i){int run=0;
 for(int j=0;j<c;++j){if(g[i][j]=='1')++run;else run=0;best=max(best,run);}}
cout<<best<<"\\n";`)],
  },
  "dp-min-deletions-palindrome": {
    solution: cpp(`string s;cin>>s;int n=s.size();
vector<vector<int>>dp(n,vector<int>(n,0));
for(int i=n-1;i>=0;--i){dp[i][i]=1;
 for(int j=i+1;j<n;++j)
  dp[i][j]=(s[i]==s[j])?dp[i+1][j-1]+2:max(dp[i+1][j],dp[i][j-1]);}
cout<<(n-dp[0][n-1])<<"\\n";`),
    // Reporting the palindrome's length answers what is kept rather than what is removed; using the longest palindromic substring instead of subsequence deletes more than necessary.
    wrong: [cpp(`string s;cin>>s;int n=s.size();
vector<vector<int>>dp(n,vector<int>(n,0));
for(int i=n-1;i>=0;--i){dp[i][i]=1;
 for(int j=i+1;j<n;++j)
  dp[i][j]=(s[i]==s[j])?dp[i+1][j-1]+2:max(dp[i+1][j],dp[i][j-1]);}
cout<<dp[0][n-1]<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();int best=0;
for(int i=0;i<n;++i)for(int j=i;j<n;++j){
 bool pal=true;
 for(int a=i,b=j;a<b;++a,--b)if(s[a]!=s[b]){pal=false;break;}
 if(pal)best=max(best,j-i+1);}
cout<<(n-best)<<"\\n";`)],
  },
  "dp-min-palindrome-cuts": {
    solution: cpp(`string s;cin>>s;int n=s.size();
vector<vector<char>>pal(n,vector<char>(n,0));
for(int i=n-1;i>=0;--i)for(int j=i;j<n;++j)
 pal[i][j]=(s[i]==s[j])&&(j-i<2||pal[i+1][j-1]);
vector<int>dp(n+1,n);dp[0]=0;
for(int j=1;j<=n;++j)for(int i=1;i<=j;++i)
 if(pal[i-1][j-1])dp[j]=min(dp[j],dp[i-1]+1);
cout<<(dp[n]-1)<<"\\n";`),
    // Reporting the number of pieces instead of the cuts is off by one everywhere; a greedy that takes the longest palindrome it can see from the left is not optimal.
    wrong: [cpp(`string s;cin>>s;int n=s.size();
vector<vector<char>>pal(n,vector<char>(n,0));
for(int i=n-1;i>=0;--i)for(int j=i;j<n;++j)
 pal[i][j]=(s[i]==s[j])&&(j-i<2||pal[i+1][j-1]);
vector<int>dp(n+1,n);dp[0]=0;
for(int j=1;j<=n;++j)for(int i=1;i<=j;++i)
 if(pal[i-1][j-1])dp[j]=min(dp[j],dp[i-1]+1);
cout<<dp[n]<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();
auto isPal=[&](int i,int j){while(i<j){if(s[i]!=s[j])return false;++i;--j;}return true;};
int cuts=0,i=0;
while(i<n){int best=i;
 for(int j=n-1;j>=i;--j)if(isPal(i,j)){best=j;break;}
 i=best+1;if(i<n)++cuts;}
cout<<cuts<<"\\n";`)],
  },
  "graph-count-triangles": {
    solution: cpp(`int n,m;cin>>n>>m;
vector<vector<char>>adj(n+1,vector<char>(n+1,0));
for(int i=0;i<m;++i){int a,b;cin>>a>>b;adj[a][b]=1;adj[b][a]=1;}
long long c=0;
for(int i=1;i<=n;++i)for(int j=i+1;j<=n;++j){if(!adj[i][j])continue;
 for(int k=j+1;k<=n;++k)if(adj[i][k]&&adj[j][k])++c;}
cout<<c<<"\\n";`),
    // Letting the three indices range freely counts each triangle once per ordering; counting closed walks of length three over the whole matrix counts every direction as well.
    wrong: [cpp(`int n,m;cin>>n>>m;
vector<vector<char>>adj(n+1,vector<char>(n+1,0));
for(int i=0;i<m;++i){int a,b;cin>>a>>b;adj[a][b]=1;adj[b][a]=1;}
long long c=0;
for(int i=1;i<=n;++i)for(int j=1;j<=n;++j){if(i==j||!adj[i][j])continue;
 for(int k=j+1;k<=n;++k)if(k!=i&&adj[i][k]&&adj[j][k])++c;}
cout<<c<<"\\n";`), cpp(`int n,m;cin>>n>>m;
vector<vector<char>>adj(n+1,vector<char>(n+1,0));
for(int i=0;i<m;++i){int a,b;cin>>a>>b;adj[a][b]=1;adj[b][a]=1;}
long long c=0;
for(int i=1;i<=n;++i)for(int j=1;j<=n;++j)for(int k=1;k<=n;++k)
 if(adj[i][j]&&adj[j][k]&&adj[i][k])++c;
cout<<c<<"\\n";`)],
  },
  "graph-count-connected-pairs": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>p(n+1);iota(p.begin(),p.end(),0);
vector<long long>sz(n+1,1);
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
for(int i=0;i<m;++i){int a,b;cin>>a>>b;int ra=f(a),rb=f(b);
 if(ra!=rb){p[ra]=rb;sz[rb]+=sz[ra];}}
long long ans=0;
for(int v=1;v<=n;++v)if(f(v)==v)ans+=sz[v]*(sz[v]-1)/2;
cout<<ans<<"\\n";`),
    // Counting the edges answers how many pairs are directly joined rather than how many reach each other; summing the sizes without pairing them counts vertices, not pairs.
    wrong: [cpp(`int n,m;cin>>n>>m;long long c=0;
for(int i=0;i<m;++i){int a,b;cin>>a>>b;++c;}
cout<<c<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<int>p(n+1);iota(p.begin(),p.end(),0);
vector<long long>sz(n+1,1);
function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};
for(int i=0;i<m;++i){int a,b;cin>>a>>b;int ra=f(a),rb=f(b);
 if(ra!=rb){p[ra]=rb;sz[rb]+=sz[ra];}}
long long ans=0;
for(int v=1;v<=n;++v)if(f(v)==v&&sz[v]>1)ans+=sz[v];
cout<<ans<<"\\n";`)],
  },
  "dp-knapsack-count-ways": {
    solution: cpp(`long long n,W;cin>>n>>W;const long long M=1000000007;
vector<long long>dp(W+1,0);dp[0]=1;
for(long long i=0;i<n;++i){long long w;cin>>w;
 for(long long c=W;c>=w;--c)dp[c]=(dp[c]+dp[c-w])%M;}
cout<<dp[W]<<"\\n";`),
    // Walking the capacity upwards lets one item be taken many times, which counts multisets instead of sets; starting the table at zero forgets that the empty set is one way to weigh nothing.
    wrong: [cpp(`long long n,W;cin>>n>>W;const long long M=1000000007;
vector<long long>dp(W+1,0);dp[0]=1;
for(long long i=0;i<n;++i){long long w;cin>>w;
 for(long long c=w;c<=W;++c)dp[c]=(dp[c]+dp[c-w])%M;}
cout<<dp[W]<<"\\n";`), cpp(`long long n,W;cin>>n>>W;const long long M=1000000007;
vector<long long>dp(W+1,0);
for(long long i=0;i<n;++i){long long w;cin>>w;
 if(w<=W)dp[w]=(dp[w]+1)%M;
 for(long long c=W;c>=w;--c)dp[c]=(dp[c]+dp[c-w])%M;}
cout<<dp[W]<<"\\n";`)],
  },
  "dp-longest-arith-subseq": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
if(n<3){cout<<n<<"\\n";return 0;}
vector<map<long long,int>>dp(n);int best=2;
for(int j=0;j<n;++j)for(int i=0;i<j;++i){
 long long d=a[j]-a[i];int len=2;
 auto it=dp[i].find(d);if(it!=dp[i].end())len=it->second+1;
 auto&cur=dp[j][d];if(len>cur)cur=len;
 best=max(best,len);}
cout<<best<<"\\n";`),
    // Requiring the elements to be adjacent measures a run rather than a subsequence; never reading the chain that already ends at i means every progression restarts at length two.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
if(n<3){cout<<n<<"\\n";return 0;}
int best=2,cur=2;
for(int i=2;i<n;++i){
 if(a[i]-a[i-1]==a[i-1]-a[i-2])++cur;else cur=2;
 best=max(best,cur);}
cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
if(n<3){cout<<n<<"\\n";return 0;}
vector<map<long long,int>>dp(n);int best=2;
for(int j=0;j<n;++j)for(int i=0;i<j;++i){
 long long d=a[j]-a[i];int len=2;
 auto&cur=dp[j][d];if(len>cur)cur=len;
 best=max(best,len);}
cout<<best<<"\\n";`)],
  },
  "math-count-lattice-in-circle": {
    solution: cpp(`long long r;cin>>r;long long total=0;
for(long long x=-r;x<=r;++x){
 long long rem=r*r-x*x;
 long long y=(long long)sqrtl((long double)rem);
 while(y*y>rem)--y;
 while((y+1)*(y+1)<=rem)++y;
 total+=2*y+1;}
cout<<total<<"\\n";`),
    // Counting only the points strictly inside drops the whole boundary, which the statement includes; counting one side of the y axis halves the answer.
    wrong: [cpp(`long long r;cin>>r;long long total=0;
for(long long x=-r;x<=r;++x){
 long long rem=r*r-x*x-1;
 if(rem<0)continue;
 long long y=(long long)sqrtl((long double)rem);
 while(y*y>rem)--y;
 while((y+1)*(y+1)<=rem)++y;
 total+=2*y+1;}
cout<<total<<"\\n";`), cpp(`long long r;cin>>r;long long total=0;
for(long long x=0;x<=r;++x){
 long long rem=r*r-x*x;
 long long y=(long long)sqrtl((long double)rem);
 while(y*y>rem)--y;
 while((y+1)*(y+1)<=rem)++y;
 total+=2*y+1;}
cout<<total<<"\\n";`)],
  },
  "tree-count-centroids": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;vector<char>seen(n+1,0);vector<long long>sz(n+1,1);
vector<int>st{1};seen[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
for(int i=(int)order.size()-1;i>=1;--i){int v=order[i];sz[par[v]]+=sz[v];}
long long c=0;
for(int v=1;v<=n;++v){long long big=n-sz[v];
 for(int u:g[v])if(u!=par[v])big=max(big,sz[u]);
 if(big<=n/2)++c;}
cout<<c<<"\\n";`),
    // Forgetting the component above the node judges only what hangs below it; a strict comparison rejects the node that lands exactly on half.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;vector<char>seen(n+1,0);vector<long long>sz(n+1,1);
vector<int>st{1};seen[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
for(int i=(int)order.size()-1;i>=1;--i){int v=order[i];sz[par[v]]+=sz[v];}
long long c=0;
for(int v=1;v<=n;++v){long long big=0;
 for(int u:g[v])if(u!=par[v])big=max(big,sz[u]);
 if(big<=n/2)++c;}
cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;vector<char>seen(n+1,0);vector<long long>sz(n+1,1);
vector<int>st{1};seen[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
for(int i=(int)order.size()-1;i>=1;--i){int v=order[i];sz[par[v]]+=sz[v];}
long long c=0;
for(int v=1;v<=n;++v){long long big=n-sz[v];
 for(int u:g[v])if(u!=par[v])big=max(big,sz[u]);
 if(big<n/2)++c;}
cout<<c<<"\\n";`)],
  },
  "dp-lcs-three-strings": {
    solution: cpp(`string a,b,c;cin>>a>>b>>c;
int n=a.size(),m=b.size(),k=c.size();
vector<vector<vector<int>>>dp(n+1,vector<vector<int>>(m+1,vector<int>(k+1,0)));
for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)for(int l=1;l<=k;++l){
 if(a[i-1]==b[j-1]&&b[j-1]==c[l-1])dp[i][j][l]=dp[i-1][j-1][l-1]+1;
 else dp[i][j][l]=max(dp[i-1][j][l],max(dp[i][j-1][l],dp[i][j][l-1]));}
cout<<dp[n][m][k]<<"\\n";`),
    // Taking the longest common subsequence of the first two and then matching it against the third is not the same problem; comparing only two of the three strings ignores one of them entirely.
    wrong: [cpp(`string a,b,c;cin>>a>>b>>c;
auto lcs=[](const string&x,const string&y){
 int n=x.size(),m=y.size();
 vector<vector<int>>dp(n+1,vector<int>(m+1,0));
 for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)
  dp[i][j]=(x[i-1]==y[j-1])?dp[i-1][j-1]+1:max(dp[i-1][j],dp[i][j-1]);
 string r;int i=n,j=m;
 while(i>0&&j>0){if(x[i-1]==y[j-1]){r.push_back(x[i-1]);--i;--j;}
  else if(dp[i-1][j]>=dp[i][j-1])--i;else --j;}
 reverse(r.begin(),r.end());return r;};
string ab=lcs(a,b);
int n=ab.size(),m=c.size();
vector<vector<int>>dp(n+1,vector<int>(m+1,0));
for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)
 dp[i][j]=(ab[i-1]==c[j-1])?dp[i-1][j-1]+1:max(dp[i-1][j],dp[i][j-1]);
cout<<dp[n][m]<<"\\n";`), cpp(`string a,b,c;cin>>a>>b>>c;
int n=a.size(),m=b.size();
vector<vector<int>>dp(n+1,vector<int>(m+1,0));
for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)
 dp[i][j]=(a[i-1]==b[j-1])?dp[i-1][j-1]+1:max(dp[i-1][j],dp[i][j-1]);
cout<<dp[n][m]<<"\\n";`)],
  },
  "geo-convex-hull-area2": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(auto&q:p)cin>>q.first>>q.second;
sort(p.begin(),p.end());p.erase(unique(p.begin(),p.end()),p.end());
int m=p.size();
if(m<3){cout<<0<<"\\n";return 0;}
auto cr=[](const pair<long long,long long>&O,const pair<long long,long long>&A,const pair<long long,long long>&B){
 return (A.first-O.first)*(B.second-O.second)-(A.second-O.second)*(B.first-O.first);};
vector<pair<long long,long long>>h(2*m);int k=0;
for(int i=0;i<m;++i){while(k>=2&&cr(h[k-2],h[k-1],p[i])<=0)--k;h[k++]=p[i];}
int lower=k+1;
for(int i=m-2;i>=0;--i){while(k>=lower&&cr(h[k-2],h[k-1],p[i])<=0)--k;h[k++]=p[i];}
h.resize(k-1);
long long area=0;int hn=h.size();
for(int i=0;i<hn;++i){int j=(i+1)%hn;
 area+=h[i].first*h[j].second-h[j].first*h[i].second;}
cout<<llabs(area)<<"\\n";`),
    // Running the shoelace formula over the points in their input order measures a self-crossing polygon rather than the hull; halving the doubled area throws away the half that made it an integer.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(auto&q:p)cin>>q.first>>q.second;
long long area=0;
for(int i=0;i<n;++i){int j=(i+1)%n;
 area+=p[i].first*p[j].second-p[j].first*p[i].second;}
cout<<llabs(area)<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(auto&q:p)cin>>q.first>>q.second;
sort(p.begin(),p.end());p.erase(unique(p.begin(),p.end()),p.end());
int m=p.size();
if(m<3){cout<<0<<"\\n";return 0;}
auto cr=[](const pair<long long,long long>&O,const pair<long long,long long>&A,const pair<long long,long long>&B){
 return (A.first-O.first)*(B.second-O.second)-(A.second-O.second)*(B.first-O.first);};
vector<pair<long long,long long>>h(2*m);int k=0;
for(int i=0;i<m;++i){while(k>=2&&cr(h[k-2],h[k-1],p[i])<=0)--k;h[k++]=p[i];}
int lower=k+1;
for(int i=m-2;i>=0;--i){while(k>=lower&&cr(h[k-2],h[k-1],p[i])<=0)--k;h[k++]=p[i];}
h.resize(k-1);
long long area=0;int hn=h.size();
for(int i=0;i<hn;++i){int j=(i+1)%hn;
 area+=h[i].first*h[j].second-h[j].first*h[i].second;}
cout<<(llabs(area)/2)<<"\\n";`)],
  },
  "bt-count-hamiltonian-paths": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>adj(n,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;adj[a]|=1<<b;adj[b]|=1<<a;}
vector<vector<long long>>dp(1<<n,vector<long long>(n,0));
for(int v=0;v<n;++v)dp[1<<v][v]=1;
for(int mask=1;mask<(1<<n);++mask)for(int v=0;v<n;++v){
 if(!dp[mask][v])continue;
 for(int u=0;u<n;++u){if(mask>>u&1)continue;
  if(!(adj[v]>>u&1))continue;
  dp[mask|(1<<u)][u]+=dp[mask][v];}}
long long total=0;
for(int v=0;v<n;++v)total+=dp[(1<<n)-1][v];
cout<<total<<"\\n";`),
    // Halving the total assumes every path has a distinct reverse, which is false for a single vertex; fixing the start at vertex 1 counts only the paths that begin there.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>adj(n,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;adj[a]|=1<<b;adj[b]|=1<<a;}
vector<vector<long long>>dp(1<<n,vector<long long>(n,0));
for(int v=0;v<n;++v)dp[1<<v][v]=1;
for(int mask=1;mask<(1<<n);++mask)for(int v=0;v<n;++v){
 if(!dp[mask][v])continue;
 for(int u=0;u<n;++u){if(mask>>u&1)continue;
  if(!(adj[v]>>u&1))continue;
  dp[mask|(1<<u)][u]+=dp[mask][v];}}
long long total=0;
for(int v=0;v<n;++v)total+=dp[(1<<n)-1][v];
cout<<(total/2)<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<int>adj(n,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;adj[a]|=1<<b;adj[b]|=1<<a;}
vector<vector<long long>>dp(1<<n,vector<long long>(n,0));
dp[1][0]=1;
for(int mask=1;mask<(1<<n);++mask)for(int v=0;v<n;++v){
 if(!dp[mask][v])continue;
 for(int u=0;u<n;++u){if(mask>>u&1)continue;
  if(!(adj[v]>>u&1))continue;
  dp[mask|(1<<u)][u]+=dp[mask][v];}}
long long total=0;
for(int v=0;v<n;++v)total+=dp[(1<<n)-1][v];
cout<<total<<"\\n";`)],
  },
  "string-smallest-rotation": {
    solution: cpp(`string s;cin>>s;int n=s.size();
string t=s+s;int i=0,j=1;
while(i<n&&j<n){int k=0;
 while(k<n&&t[i+k]==t[j+k])++k;
 if(k>=n)break;
 if(t[i+k]>t[j+k]){int ni=i+k+1;i=max(ni,j+1);j=i+1;}
 else {int nj=j+k+1;j=max(nj,i+1);}}
cout<<(min(i,j)+1)<<"\\n";`),
    // Comparing only the first character of each rotation stops at the first tie; building every rotation as a string is correct but quadratic, and here it is wrong in a different way — it keeps the last of the equal ones rather than the first.
    wrong: [cpp(`string s;cin>>s;int n=s.size();
int best=0;
for(int i=1;i<n;++i)if(s[i]<s[best])best=i;
cout<<(best+1)<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();
string t=s+s;int best=0;string bs=t.substr(0,n);
for(int i=1;i<n;++i){string cur=t.substr(i,n);
 if(cur<=bs){bs=cur;best=i;}}
cout<<(best+1)<<"\\n";`)],
  },
  "sqrt-decomp-range-sum": {
    solution: cpp(`long long n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
long long B=max(1LL,(long long)sqrtl((long double)n));
long long nb=(n+B-1)/B;vector<long long>bs(nb,0);
for(long long i=0;i<n;++i)bs[i/B]+=a[i];
while(q--){long long t;cin>>t;
 if(t==1){long long i,x;cin>>i>>x;--i;bs[i/B]+=x-a[i];a[i]=x;}
 else{long long l,r;cin>>l>>r;--l;--r;long long s=0;
  while(l<=r&&l%B!=0){s+=a[l];++l;}
  while(l+B-1<=r){s+=bs[l/B];l+=B;}
  while(l<=r){s+=a[l];++l;}
  cout<<s<<"\\n";}}`),
    // Adding the new value to the block instead of the difference lets the block sum drift away from the array; walking whole blocks without checking that the block ends inside the range overshoots the right edge.
    wrong: [cpp(`long long n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
long long B=max(1LL,(long long)sqrtl((long double)n));
long long nb=(n+B-1)/B;vector<long long>bs(nb,0);
for(long long i=0;i<n;++i)bs[i/B]+=a[i];
while(q--){long long t;cin>>t;
 if(t==1){long long i,x;cin>>i>>x;--i;bs[i/B]+=x;a[i]=x;}
 else{long long l,r;cin>>l>>r;--l;--r;long long s=0;
  while(l<=r&&l%B!=0){s+=a[l];++l;}
  while(l+B-1<=r){s+=bs[l/B];l+=B;}
  while(l<=r){s+=a[l];++l;}
  cout<<s<<"\\n";}}`), cpp(`long long n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
long long B=max(1LL,(long long)sqrtl((long double)n));
long long nb=(n+B-1)/B;vector<long long>bs(nb,0);
for(long long i=0;i<n;++i)bs[i/B]+=a[i];
while(q--){long long t;cin>>t;
 if(t==1){long long i,x;cin>>i>>x;--i;bs[i/B]+=x-a[i];a[i]=x;}
 else{long long l,r;cin>>l>>r;--l;--r;long long s=0;
  while(l<=r&&l%B!=0){s+=a[l];++l;}
  while(l<=r){s+=bs[l/B];l+=B;}
  cout<<s<<"\\n";}}`)],
  },
  "array-sum-abs-steps": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long total=0;
for(int i=1;i<n;++i)total+=llabs(a[i]-a[i-1]);
cout<<total<<"\\n";`),
    // Dropping the absolute value lets the descents cancel the climbs and collapses to the difference between the ends; the distance from the first element to the last ignores the route.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long total=0;
for(int i=1;i<n;++i)total+=a[i]-a[i-1];
cout<<total<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
cout<<llabs(a[n-1]-a[0])<<"\\n";`)],
  },
  "is-perfect-square": {
    solution: cpp(`long long n;cin>>n;
long long k=(long long)sqrtl((long double)n);
while(k>0&&k*k>n)--k;
while((k+1)*(k+1)<=n)++k;
cout<<((k*k==n)?"YES":"NO")<<"\\n";`),
    // The last digit of a square is never 2, 3, 7 or 8, but ruling those out is only half a test — it says yes to everything else; treating 0 as a special case that is not a square contradicts the statement.
    wrong: [cpp(`long long n;cin>>n;long long d=n%10;
bool maybe=(d!=2&&d!=3&&d!=7&&d!=8);
cout<<(maybe?"YES":"NO")<<"\\n";`), cpp(`long long n;cin>>n;
if(n==0){cout<<"NO\\n";return 0;}
long long k=(long long)sqrtl((long double)n);
while(k>0&&k*k>n)--k;
while((k+1)*(k+1)<=n)++k;
cout<<((k*k==n)?"YES":"NO")<<"\\n";`)],
  },
  "str-count-adjacent-equal": {
    solution: cpp(`string s;cin>>s;long long c=0;
for(size_t i=1;i<s.size();++i)if(s[i]==s[i-1])++c;
cout<<c<<"\\n";`),
    // Counting the runs of equal letters rather than the pairs inside them reports one for a run of three; skipping past a match avoids the overlap the statement allows.
    wrong: [cpp(`string s;cin>>s;long long c=0;
for(size_t i=1;i<s.size();++i)if(s[i]==s[i-1]&&(i<2||s[i-1]!=s[i-2]))++c;
cout<<c<<"\\n";`), cpp(`string s;cin>>s;long long c=0;
for(size_t i=1;i<s.size();++i)if(s[i]==s[i-1]){++c;++i;}
cout<<c<<"\\n";`)],
  },
  "sort-by-digit-sum": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
auto ds=[](long long v){long long s=0;while(v){s+=v%10;v/=10;}return s;};
stable_sort(a.begin(),a.end(),[&](long long x,long long y){
 long long dx=ds(x),dy=ds(y);
 if(dx!=dy)return dx<dy;
 return x<y;});
for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`),
    // Leaving the tie unbroken keeps whatever order the input happened to have; sorting by value alone ignores the digit sums entirely.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
auto ds=[](long long v){long long s=0;while(v){s+=v%10;v/=10;}return s;};
stable_sort(a.begin(),a.end(),[&](long long x,long long y){return ds(x)<ds(y);});
for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`)],
  },
  "two-pointers-count-common": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;
long long c=0;int i=0,j=0;
while(i<n&&j<m){
 if(a[i]<b[j])++i;
 else if(a[i]>b[j])++j;
 else{++c;long long v=a[i];
  while(i<n&&a[i]==v)++i;
  while(j<m&&b[j]==v)++j;}}
cout<<c<<"\\n";`),
    // Advancing one step at a time on a match counts a shared value once per repeated copy; comparing the arrays position by position only finds values that happen to line up.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;
long long c=0;int i=0,j=0;
while(i<n&&j<m){
 if(a[i]<b[j])++i;
 else if(a[i]>b[j])++j;
 else{++c;++i;++j;}}
cout<<c<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;
long long c=0;
for(int i=0;i<min(n,m);++i)if(a[i]==b[i])++c;
cout<<c<<"\\n";`)],
  },
  "bt-ways-climb-k-steps": {
    solution: cpp(`long long n,k;cin>>n>>k;const long long M=1000000007;
vector<long long>dp(n+1,0);dp[0]=1;
for(long long i=1;i<=n;++i)
 for(long long s=1;s<=k&&s<=i;++s)dp[i]=(dp[i]+dp[i-s])%M;
cout<<dp[n]<<"\\n";`),
    // Starting the table at zero instead of one leaves every count at zero; allowing a move of size zero adds an infinite loop's worth of ways, here showing up as the count for k+1 sizes.
    wrong: [cpp(`long long n,k;cin>>n>>k;const long long M=1000000007;
vector<long long>dp(n+1,0);dp[1]=1;
for(long long i=2;i<=n;++i)
 for(long long s=1;s<=k&&s<=i;++s)dp[i]=(dp[i]+dp[i-s])%M;
cout<<dp[n]<<"\\n";`), cpp(`long long n,k;cin>>n>>k;const long long M=1000000007;
vector<long long>dp(n+1,0);dp[0]=1;
for(long long i=1;i<=n;++i)
 for(long long s=1;s<=k+1&&s<=i;++s)dp[i]=(dp[i]+dp[i-s])%M;
cout<<dp[n]<<"\\n";`)],
  },
  "geo-two-rect-union-area": {
    solution: cpp(`long long ax1,ay1,ax2,ay2,bx1,by1,bx2,by2;
cin>>ax1>>ay1>>ax2>>ay2>>bx1>>by1>>bx2>>by2;
long long area=(ax2-ax1)*(ay2-ay1)+(bx2-bx1)*(by2-by1);
long long ox=max(0LL,min(ax2,bx2)-max(ax1,bx1));
long long oy=max(0LL,min(ay2,by2)-max(ay1,by1));
cout<<(area-ox*oy)<<"\\n";`),
    // Adding the two areas counts the overlap twice; letting a negative overlap through subtracts an area that does not exist when the rectangles are apart.
    wrong: [cpp(`long long ax1,ay1,ax2,ay2,bx1,by1,bx2,by2;
cin>>ax1>>ay1>>ax2>>ay2>>bx1>>by1>>bx2>>by2;
cout<<((ax2-ax1)*(ay2-ay1)+(bx2-bx1)*(by2-by1))<<"\\n";`), cpp(`long long ax1,ay1,ax2,ay2,bx1,by1,bx2,by2;
cin>>ax1>>ay1>>ax2>>ay2>>bx1>>by1>>bx2>>by2;
long long area=(ax2-ax1)*(ay2-ay1)+(bx2-bx1)*(by2-by1);
long long ox=min(ax2,bx2)-max(ax1,bx1);
long long oy=min(ay2,by2)-max(ay1,by1);
cout<<(area-ox*oy)<<"\\n";`)],
  },
  "greedy-min-groups-within-k": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
long long groups=0,start=0;
for(long long i=0;i<n;++i){
 if(i==0||a[i]-a[start]>k){++groups;start=i;}}
cout<<groups<<"\\n";`),
    // Comparing against the previous element rather than the start of the group lets a group drift arbitrarily wide; a strict comparison starts a new group at a spread that was still allowed.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
long long groups=0;
for(long long i=0;i<n;++i){
 if(i==0||a[i]-a[i-1]>k)++groups;}
cout<<groups<<"\\n";`), cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
long long groups=0,start=0;
for(long long i=0;i<n;++i){
 if(i==0||a[i]-a[start]>=k){++groups;start=i;}}
cout<<groups<<"\\n";`)],
  },
  "bs-min-speed-finish": {
    solution: cpp(`long long n,H;cin>>n>>H;vector<long long>a(n);for(auto&x:a)cin>>x;
auto hours=[&](long long v){long long h=0;for(long long x:a)h+=(x+v-1)/v;return h;};
long long lo=1,hi=*max_element(a.begin(),a.end());
while(lo<hi){long long mid=lo+(hi-lo)/2;
 if(hours(mid)<=H)hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`),
    // Dividing without rounding up pretends a part-used hour is free; searching from zero admits a speed of zero, which finishes nothing.
    wrong: [cpp(`long long n,H;cin>>n>>H;vector<long long>a(n);for(auto&x:a)cin>>x;
auto hours=[&](long long v){long long h=0;for(long long x:a)h+=x/v;return h;};
long long lo=1,hi=*max_element(a.begin(),a.end());
while(lo<hi){long long mid=lo+(hi-lo)/2;
 if(hours(mid)<=H)hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`), cpp(`long long n,H;cin>>n>>H;vector<long long>a(n);for(auto&x:a)cin>>x;
auto hours=[&](long long v){long long h=0;for(long long x:a)h+=(x+v-1)/v;return h;};
long long lo=1,hi=accumulate(a.begin(),a.end(),0LL);
while(lo<hi){long long mid=lo+(hi-lo)/2;
 if(hours(mid)<H)hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`)],
  },
  "tree-max-path-sum-any": {
    solution: cpp(`int n;cin>>n;vector<long long>val(n+1);
for(int i=1;i<=n;++i)cin>>val[i];
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;vector<char>seen(n+1,0);
vector<int>st{1};seen[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
vector<long long>down(n+1,0);
const long long NEG=(long long)-4e18;long long best=NEG;
for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];
 long long b1=0,b2=0;
 for(int u:g[v])if(u!=par[v]){long long d=max(0LL,down[u]);
  if(d>b1){b2=b1;b1=d;}else if(d>b2)b2=d;}
 down[v]=val[v]+b1;
 best=max(best,val[v]+b1+b2);}
cout<<best<<"\\n";`),
    // Taking only the best single branch measures a path that ends at the node instead of passing through it; clamping the node's own value at zero loses the all-negative case, where the answer is a single node.
    wrong: [cpp(`int n;cin>>n;vector<long long>val(n+1);
for(int i=1;i<=n;++i)cin>>val[i];
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;vector<char>seen(n+1,0);
vector<int>st{1};seen[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
vector<long long>down(n+1,0);
const long long NEG=(long long)-4e18;long long best=NEG;
for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];
 long long b1=0;
 for(int u:g[v])if(u!=par[v])b1=max(b1,max(0LL,down[u]));
 down[v]=val[v]+b1;
 best=max(best,down[v]);}
cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>val(n+1);
for(int i=1;i<=n;++i)cin>>val[i];
vector<vector<int>>g(n+1);
for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n+1,0),order;vector<char>seen(n+1,0);
vector<int>st{1};seen[1]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
vector<long long>down(n+1,0);long long best=0;
for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];
 long long b1=0,b2=0;
 for(int u:g[v])if(u!=par[v]){long long d=max(0LL,down[u]);
  if(d>b1){b2=b1;b1=d;}else if(d>b2)b2=d;}
 down[v]=max(0LL,val[v]+b1);
 best=max(best,val[v]+b1+b2);}
cout<<best<<"\\n";`)],
  },
  "array-swap-ends": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
swap(a[0],a[n-1]);
for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`),
    // Reversing the whole array moves every element, not just the ends; assigning one end to the other without a temporary loses the value being overwritten.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
reverse(a.begin(),a.end());
for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
a[0]=a[n-1];a[n-1]=a[0];
for(int i=0;i<n;++i)cout<<a[i]<<(i+1<n?" ":"\\n");`)],
  },
  "sum-of-cubes-mod": {
    solution: cpp(`long long n;cin>>n;const long long M=1000000007;
long long a=n%M,b=(n+1)%M;
long long inv2=(M+1)/2;
long long t=a%M*(b%M)%M*inv2%M;
cout<<(t*t%M)<<"\\n";`),
    // The formula gives the square of the sum of the first n numbers, not that sum itself; halving after the squaring divides by two rather than by four.
    wrong: [cpp(`long long n;cin>>n;const long long M=1000000007;
long long inv2=(M+1)/2;
long long t=(n%M)*((n+1)%M)%M*inv2%M;
cout<<t<<"\\n";`), cpp(`long long n;cin>>n;const long long M=1000000007;
long long inv2=(M+1)/2;
long long t=(n%M)*((n+1)%M)%M;
cout<<(t*t%M*inv2%M)<<"\\n";`)],
  },
  "str-can-form-palindrome": {
    solution: cpp(`string s;cin>>s;vector<int>cnt(26,0);
for(char c:s)++cnt[c-'a'];
int odd=0;for(int v:cnt)if(v%2)++odd;
cout<<((odd<=1)?"YES":"NO")<<"\\n";`),
    // Demanding that every count be even rejects an odd-length palindrome, which is allowed one letter in the middle; testing whether the string is already a palindrome answers a different question.
    wrong: [cpp(`string s;cin>>s;vector<int>cnt(26,0);
for(char c:s)++cnt[c-'a'];
int odd=0;for(int v:cnt)if(v%2)++odd;
cout<<((odd==0)?"YES":"NO")<<"\\n";`), cpp(`string s;cin>>s;string r=s;reverse(r.begin(),r.end());
cout<<((s==r)?"YES":"NO")<<"\\n";`)],
  },
  "sort-wiggle-check": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
if(n<2){cout<<"YES\\n";return 0;}
bool up=true,down=true;
for(int i=1;i<n;++i){
 bool rise=a[i]>a[i-1],fall=a[i]<a[i-1];
 if(i%2==1){if(!rise)up=false;if(!fall)down=false;}
 else{if(!fall)up=false;if(!rise)down=false;}}
cout<<((up||down)?"YES":"NO")<<"\\n";`),
    // Checking only the pattern that starts by rising rejects a zigzag that starts by falling; a non-strict comparison lets two equal neighbours pass.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
if(n<2){cout<<"YES\\n";return 0;}
bool ok=true;
for(int i=1;i<n;++i){
 if(i%2==1&&!(a[i]>a[i-1]))ok=false;
 if(i%2==0&&!(a[i]<a[i-1]))ok=false;}
cout<<(ok?"YES":"NO")<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
if(n<2){cout<<"YES\\n";return 0;}
bool up=true,down=true;
for(int i=1;i<n;++i){
 bool rise=a[i]>=a[i-1],fall=a[i]<=a[i-1];
 if(i%2==1){if(!rise)up=false;if(!fall)down=false;}
 else{if(!fall)up=false;if(!rise)down=false;}}
cout<<((up||down)?"YES":"NO")<<"\\n";`)],
  },
  "array-is-rotated-sorted": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int drops=0;
for(int i=1;i<n;++i)if(a[i]<a[i-1])++drops;
if(drops==0){cout<<"YES\\n";return 0;}
cout<<((drops==1&&a[n-1]<=a[0])?"YES":"NO")<<"\\n";`),
    // Counting the drops without checking that the wrap closes accepts an array whose end is larger than its start; sorting a copy and comparing tests whether it is sorted, not whether it is rotated.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int drops=0;
for(int i=1;i<n;++i)if(a[i]<a[i-1])++drops;
cout<<((drops<=1)?"YES":"NO")<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>b=a;sort(b.begin(),b.end());
cout<<((a==b)?"YES":"NO")<<"\\n";`)],
  },
  "two-pointers-three-sum-closest": {
    solution: cpp(`long long n,t;cin>>n>>t;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
const long long INF=(long long)4e18;long long best=INF,bd=INF;
for(long long i=0;i+2<n;++i){long long l=i+1,r=n-1;
 while(l<r){long long s=a[i]+a[l]+a[r];long long d=llabs(s-t);
  if(d<bd||(d==bd&&s<best)){bd=d;best=s;}
  if(s<t)++l;else if(s>t)--r;else{l=r;}}}
cout<<best<<"\\n";`),
    // Ignoring the tie rule keeps whichever equally close sum was met first; moving both pointers on every step skips over pairs the sweep was meant to consider.
    wrong: [cpp(`long long n,t;cin>>n>>t;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
const long long INF=(long long)4e18;long long best=INF,bd=INF;
for(long long i=0;i+2<n;++i){long long l=i+1,r=n-1;
 while(l<r){long long s=a[i]+a[l]+a[r];long long d=llabs(s-t);
  if(d<bd){bd=d;best=s;}
  if(s<t)++l;else if(s>t)--r;else{l=r;}}}
cout<<best<<"\\n";`), cpp(`long long n,t;cin>>n>>t;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
const long long INF=(long long)4e18;long long best=INF,bd=INF;
for(long long i=0;i+2<n;++i){long long l=i+1,r=n-1;
 while(l<r){long long s=a[i]+a[l]+a[r];long long d=llabs(s-t);
  if(d<bd||(d==bd&&s<best)){bd=d;best=s;}
  ++l;--r;}}
cout<<best<<"\\n";`)],
  },
  "bs-median-two-sorted": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;
vector<long long>c;c.reserve(n+m);
merge(a.begin(),a.end(),b.begin(),b.end(),back_inserter(c));
cout<<c[(c.size()-1)/2]<<"\\n";`),
    // Taking the upper of the two middles contradicts the rule the statement sets; averaging them is the usual definition of a median but not the one asked for here.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;
vector<long long>c;c.reserve(n+m);
merge(a.begin(),a.end(),b.begin(),b.end(),back_inserter(c));
cout<<c[c.size()/2]<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;
vector<long long>c;c.reserve(n+m);
merge(a.begin(),a.end(),b.begin(),b.end(),back_inserter(c));
long long k=c.size();
if(k%2)cout<<c[k/2]<<"\\n";
else cout<<((c[k/2-1]+c[k/2])/2)<<"\\n";`)],
  },
  "geo-point-in-polygon": {
    solution: cpp(`int n;cin>>n;vector<long long>x(n),y(n);
for(int i=0;i<n;++i)cin>>x[i]>>y[i];
long long px,py;cin>>px>>py;
for(int i=0;i<n;++i){int j=(i+1)%n;
 long long cr=(x[j]-x[i])*(py-y[i])-(y[j]-y[i])*(px-x[i]);
 if(cr==0&&px>=min(x[i],x[j])&&px<=max(x[i],x[j])
   &&py>=min(y[i],y[j])&&py<=max(y[i],y[j])){cout<<"ON\\n";return 0;}}
bool in=false;
for(int i=0;i<n;++i){int j=(i+1)%n;
 if((y[i]>py)!=(y[j]>py)){
  long double t=(long double)(py-y[i])/(long double)(y[j]-y[i]);
  long double cx=(long double)x[i]+t*(long double)(x[j]-x[i]);
  if((long double)px<cx)in=!in;}}
cout<<(in?"IN":"OUT")<<"\\n";`),
    // Skipping the boundary test reports a point on an edge as inside or outside depending on which way the ray happens to fall; comparing against the bounding box answers whether the point is near the polygon, not in it.
    wrong: [cpp(`int n;cin>>n;vector<long long>x(n),y(n);
for(int i=0;i<n;++i)cin>>x[i]>>y[i];
long long px,py;cin>>px>>py;
bool in=false;
for(int i=0;i<n;++i){int j=(i+1)%n;
 if((y[i]>py)!=(y[j]>py)){
  long double t=(long double)(py-y[i])/(long double)(y[j]-y[i]);
  long double cx=(long double)x[i]+t*(long double)(x[j]-x[i]);
  if((long double)px<cx)in=!in;}}
cout<<(in?"IN":"OUT")<<"\\n";`), cpp(`int n;cin>>n;vector<long long>x(n),y(n);
for(int i=0;i<n;++i)cin>>x[i]>>y[i];
long long px,py;cin>>px>>py;
long long x1=*min_element(x.begin(),x.end()),x2=*max_element(x.begin(),x.end());
long long y1=*min_element(y.begin(),y.end()),y2=*max_element(y.begin(),y.end());
if(px==x1||px==x2||py==y1||py==y2){cout<<"ON\\n";return 0;}
cout<<((px>x1&&px<x2&&py>y1&&py<y2)?"IN":"OUT")<<"\\n";`)],
  },
  "stack-largest-rectangle-hist": {
    solution: cpp(`int n;cin>>n;vector<long long>h(n);for(auto&x:h)cin>>x;
vector<int>st;long long best=0;
for(int i=0;i<=n;++i){
 long long cur=(i==n)?-1:h[i];
 while(!st.empty()&&h[st.back()]>=cur){
  long long ht=h[st.back()];st.pop_back();
  long long left=st.empty()?-1:st.back();
  best=max(best,ht*(long long)(i-left-1));}
 st.push_back(i);}
cout<<best<<"\\n";`),
    // The tallest single bar is only the widest rectangle when every run of bars is worse; the shortest bar times the whole width considers just the one rectangle that spans everything.
    wrong: [cpp(`int n;cin>>n;vector<long long>h(n);for(auto&x:h)cin>>x;
long long best=0;
for(int i=0;i<n;++i)best=max(best,h[i]);
cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>h(n);for(auto&x:h)cin>>x;
long long mn=*min_element(h.begin(),h.end());
cout<<(mn*(long long)n)<<"\\n";`)],
  },
  "bt-count-graph-colorings": {
    solution: cpp(`int n,m,k;cin>>n>>m>>k;
vector<int>adj(n,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;adj[a]|=1<<b;adj[b]|=1<<a;}
vector<int>col(n,-1);long long total=0;
function<void(int)>go=[&](int v){
 if(v==n){++total;return;}
 for(int c=0;c<k;++c){
  bool ok=true;
  for(int u=0;u<v;++u)if((adj[v]>>u&1)&&col[u]==c){ok=false;break;}
  if(!ok)continue;
  col[v]=c;go(v+1);col[v]=-1;}};
go(0);
cout<<total<<"\\n";`),
    // Checking only the vertex coloured immediately before misses a clash with anything earlier; dividing by the number of colour orderings treats two colourings that differ only by a swap as one, which the statement says are different.
    wrong: [cpp(`int n,m,k;cin>>n>>m>>k;
vector<int>adj(n,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;adj[a]|=1<<b;adj[b]|=1<<a;}
vector<int>col(n,-1);long long total=0;
function<void(int)>go=[&](int v){
 if(v==n){++total;return;}
 for(int c=0;c<k;++c){
  if(v>0&&(adj[v]>>(v-1)&1)&&col[v-1]==c)continue;
  col[v]=c;go(v+1);col[v]=-1;}};
go(0);
cout<<total<<"\\n";`), cpp(`int n,m,k;cin>>n>>m>>k;
vector<int>adj(n,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;adj[a]|=1<<b;adj[b]|=1<<a;}
vector<int>col(n,-1);long long total=0;
function<void(int)>go=[&](int v){
 if(v==n){++total;return;}
 for(int c=0;c<k;++c){
  bool ok=true;
  for(int u=0;u<v;++u)if((adj[v]>>u&1)&&col[u]==c){ok=false;break;}
  if(!ok)continue;
  col[v]=c;go(v+1);col[v]=-1;}};
go(0);
long long f=1;for(int i=2;i<=k;++i)f*=i;
cout<<(total/f)<<"\\n";`)],
  },
  "array-count-in-range": {
    solution: cpp(`long long n,L,R;cin>>n>>L>>R;long long c=0;
for(long long i=0;i<n;++i){long long x;cin>>x;if(x>=L&&x<=R)++c;}
cout<<c<<"\\n";`),
    // Comparing strictly against both bounds drops the elements that sit exactly on them; checking only the lower bound counts everything above the range as well.
    wrong: [cpp(`long long n,L,R;cin>>n>>L>>R;long long c=0;
for(long long i=0;i<n;++i){long long x;cin>>x;if(x>L&&x<R)++c;}
cout<<c<<"\\n";`), cpp(`long long n,L,R;cin>>n>>L>>R;long long c=0;
for(long long i=0;i<n;++i){long long x;cin>>x;if(x>=L)++c;}
cout<<c<<"\\n";`)],
  },
  "math-nearest-multiple": {
    solution: cpp(`long long n,k;cin>>n>>k;
long long q=n/k;
if(n%k!=0&&n<0)--q;
long long lo=q*k,hi=lo+k;
cout<<(((n-lo)<(hi-n))?lo:hi)<<"\\n";`),
    // Integer division rounds towards zero, so on a negative n the lower candidate it produces is really the upper one; breaking the tie towards the smaller multiple inverts the rule the statement gives.
    wrong: [cpp(`long long n,k;cin>>n>>k;
long long lo=n/k*k,hi=lo+k;
cout<<(((n-lo)<(hi-n))?lo:hi)<<"\\n";`), cpp(`long long n,k;cin>>n>>k;
long long q=n/k;
if(n%k!=0&&n<0)--q;
long long lo=q*k,hi=lo+k;
cout<<(((n-lo)<=(hi-n))?lo:hi)<<"\\n";`)],
  },
  "str-compare-versions": {
    solution: cpp(`auto parse=[](const string&s){vector<long long>v;long long cur=0;bool any=false;
 for(char c:s){if(c=='.'){v.push_back(cur);cur=0;any=false;}
  else{cur=cur*10+(c-'0');any=true;}}
 (void)any;v.push_back(cur);return v;};
string a,b;cin>>a>>b;
vector<long long>x=parse(a),y=parse(b);
size_t m=max(x.size(),y.size());
x.resize(m,0);y.resize(m,0);
for(size_t i=0;i<m;++i){
 if(x[i]<y[i]){cout<<"<\\n";return 0;}
 if(x[i]>y[i]){cout<<">\\n";return 0;}}
cout<<"=\\n";`),
    // Comparing the two lines as plain text orders the parts by their digits rather than their values; stopping at the shorter version never looks at the parts only the longer one has.
    wrong: [cpp(`string a,b;cin>>a>>b;
if(a<b)cout<<"<\\n";
else if(a>b)cout<<">\\n";
else cout<<"=\\n";`), cpp(`auto parse=[](const string&s){vector<long long>v;long long cur=0;
 for(char c:s){if(c=='.'){v.push_back(cur);cur=0;}
  else cur=cur*10+(c-'0');}
 v.push_back(cur);return v;};
string a,b;cin>>a>>b;
vector<long long>x=parse(a),y=parse(b);
size_t m=min(x.size(),y.size());
for(size_t i=0;i<m;++i){
 if(x[i]<y[i]){cout<<"<\\n";return 0;}
 if(x[i]>y[i]){cout<<">\\n";return 0;}}
cout<<"=\\n";`)],
  },
  "sort-min-swaps": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<int>idx(n);for(int i=0;i<n;++i)idx[i]=i;
sort(idx.begin(),idx.end(),[&](int p,int q){return a[p]<a[q];});
vector<char>seen(n,0);long long swaps=0;
for(int i=0;i<n;++i){
 if(seen[i]||idx[i]==i)continue;
 int len=0,j=i;
 while(!seen[j]){seen[j]=1;j=idx[j];++len;}
 swaps+=len-1;}
cout<<swaps<<"\\n";`),
    // Counting inversions measures how many neighbour exchanges are needed, which is a different and much larger number; counting the positions holding the wrong value overcounts, since one swap can fix two of them at once.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long inv=0;
for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)if(a[i]>a[j])++inv;
cout<<inv<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>b=a;sort(b.begin(),b.end());
long long c=0;
for(int i=0;i<n;++i)if(a[i]!=b[i])++c;
cout<<c<<"\\n";`)],
  },
  "graph-longest-path-dag": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<int>indeg(n,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);++indeg[b];}
vector<int>order;order.reserve(n);vector<int>st;
for(int v=0;v<n;++v)if(indeg[v]==0)st.push_back(v);
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(--indeg[u]==0)st.push_back(u);}
vector<long long>dp(n,0);long long best=0;
for(int v:order)for(int u:g[v]){
 if(dp[v]+1>dp[u])dp[u]=dp[v]+1;
 if(dp[u]>best)best=dp[u];}
cout<<best<<"\\n";`),
    // Reporting the number of vertices on the path is one more than the number of edges it crosses; measuring only from vertex 1 misses a longer path that starts somewhere vertex 1 cannot reach.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<int>indeg(n,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);++indeg[b];}
vector<int>order;order.reserve(n);vector<int>st;
for(int v=0;v<n;++v)if(indeg[v]==0)st.push_back(v);
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(--indeg[u]==0)st.push_back(u);}
vector<long long>dp(n,1);long long best=1;
for(int v:order)for(int u:g[v]){
 if(dp[v]+1>dp[u])dp[u]=dp[v]+1;
 if(dp[u]>best)best=dp[u];}
cout<<best<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<int>indeg(n,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);++indeg[b];}
vector<int>order;order.reserve(n);vector<int>st;
for(int v=0;v<n;++v)if(indeg[v]==0)st.push_back(v);
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(--indeg[u]==0)st.push_back(u);}
const long long NEG=-1000000000;
vector<long long>dp(n,NEG);dp[0]=0;long long best=0;
for(int v:order){
 if(dp[v]<0)continue;
 for(int u:g[v]){
  if(dp[v]+1>dp[u])dp[u]=dp[v]+1;
  if(dp[u]>best)best=dp[u];}}
cout<<best<<"\\n";`)],
  },
  "two-pointers-shortest-unsorted": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>b=a;sort(b.begin(),b.end());
int l=0,r=n-1;
while(l<n&&a[l]==b[l])++l;
if(l==n){cout<<"0\\n";return 0;}
while(r>l&&a[r]==b[r])--r;
cout<<(r-l+1)<<"\\n";`),
    // Marking the stretch by the first and last place where a neighbour drops covers the inversions but not the elements in front of them that the stretch must swallow; sorting the whole array whenever it is out of order is valid but never the shortest such stretch.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int first=-1,last=-1;
for(int i=0;i+1<n;++i)if(a[i]>a[i+1]){if(first<0)first=i;last=i+1;}
if(first<0){cout<<"0\\n";return 0;}
cout<<(last-first+1)<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
bool sorted=true;
for(int i=0;i+1<n;++i)if(a[i]>a[i+1])sorted=false;
cout<<(sorted?0:n)<<"\\n";`)],
  },
  "dp-count-decodings": {
    solution: cpp(`string s;cin>>s;const long long M=1000000007;int n=(int)s.size();
vector<long long>dp(n+1,0);dp[0]=1;
for(int i=1;i<=n;++i){
 if(s[i-1]!='0')dp[i]=dp[i-1];
 if(i>=2&&s[i-2]!='0'){
  int v=(s[i-2]-'0')*10+(s[i-1]-'0');
  if(v>=10&&v<=26)dp[i]=(dp[i]+dp[i-2])%M;}}
cout<<dp[n]<<"\\n";`),
    // Letting a single digit always stand for a letter turns a lone 0 into one; accepting any two-digit value up to 26 without checking its first digit reads 06 as the sixth letter.
    wrong: [cpp(`string s;cin>>s;const long long M=1000000007;int n=(int)s.size();
vector<long long>dp(n+1,0);dp[0]=1;
for(int i=1;i<=n;++i){
 dp[i]=dp[i-1];
 if(i>=2&&s[i-2]!='0'){
  int v=(s[i-2]-'0')*10+(s[i-1]-'0');
  if(v>=10&&v<=26)dp[i]=(dp[i]+dp[i-2])%M;}}
cout<<dp[n]<<"\\n";`), cpp(`string s;cin>>s;const long long M=1000000007;int n=(int)s.size();
vector<long long>dp(n+1,0);dp[0]=1;
for(int i=1;i<=n;++i){
 if(s[i-1]!='0')dp[i]=dp[i-1];
 if(i>=2){
  int v=(s[i-2]-'0')*10+(s[i-1]-'0');
  if(v<=26)dp[i]=(dp[i]+dp[i-2])%M;}}
cout<<dp[n]<<"\\n";`)],
  },
  "bs-min-time-produce": {
    solution: cpp(`long long n,m;cin>>n>>m;vector<long long>t(m);for(auto&x:t)cin>>x;
long long mn=*min_element(t.begin(),t.end());
long long lo=0,hi=mn*n;
auto ok=[&](long long T){long long made=0;
 for(long long x:t){made+=T/x;if(made>=n)return true;}
 return made>=n;};
while(lo<hi){long long mid=lo+(hi-lo)/2;
 if(ok(mid))hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`),
    // Demanding strictly more than n items overshoots the order by one; dividing the order by the combined rate ignores that each machine's output only steps up at whole multiples of its own time.
    wrong: [cpp(`long long n,m;cin>>n>>m;vector<long long>t(m);for(auto&x:t)cin>>x;
long long mn=*min_element(t.begin(),t.end());
long long lo=0,hi=mn*n+mn;
auto ok=[&](long long T){long long made=0;
 for(long long x:t){made+=T/x;if(made>n)return true;}
 return made>n;};
while(lo<hi){long long mid=lo+(hi-lo)/2;
 if(ok(mid))hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`), cpp(`long long n,m;cin>>n>>m;vector<long long>t(m);for(auto&x:t)cin>>x;
long double rate=0;
for(long long x:t)rate+=1.0L/(long double)x;
long double need=(long double)n/rate;
long long ans=(long long)ceill(need-1e-9L);
cout<<ans<<"\\n";`)],
  },
  "geo-max-points-line": {
    solution: cpp(`int n;cin>>n;vector<long long>x(n),y(n);
for(int i=0;i<n;++i)cin>>x[i]>>y[i];
int best=1;
for(int i=0;i<n;++i){
 map<pair<long long,long long>,int>dir;
 for(int j=0;j<n;++j){
  if(i==j)continue;
  long long dx=x[j]-x[i],dy=y[j]-y[i];
  long long g=std::gcd(llabs(dx),llabs(dy));
  if(g)  {dx/=g;dy/=g;}
  if(dx<0||(dx==0&&dy<0)){dx=-dx;dy=-dy;}
  best=max(best,1+(++dir[make_pair(dx,dy)]));}}
cout<<best<<"\\n";`),
    // Reducing a direction by integer division of the rise by the run collapses unrelated slopes onto the same key; skipping the pairs that share an x coordinate never counts a vertical line at all.
    wrong: [cpp(`int n;cin>>n;vector<long long>x(n),y(n);
for(int i=0;i<n;++i)cin>>x[i]>>y[i];
int best=1;
for(int i=0;i<n;++i){
 map<long long,int>dir;int vert=0;
 for(int j=0;j<n;++j){
  if(i==j)continue;
  long long dx=x[j]-x[i],dy=y[j]-y[i];
  if(dx==0){best=max(best,1+(++vert));continue;}
  best=max(best,1+(++dir[dy/dx]));}}
cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>x(n),y(n);
for(int i=0;i<n;++i)cin>>x[i]>>y[i];
int best=1;
for(int i=0;i<n;++i){
 map<pair<long long,long long>,int>dir;
 for(int j=0;j<n;++j){
  if(i==j)continue;
  long long dx=x[j]-x[i],dy=y[j]-y[i];
  if(dx==0)continue;
  long long g=std::gcd(llabs(dx),llabs(dy));
  if(g)  {dx/=g;dy/=g;}
  if(dx<0){dx=-dx;dy=-dy;}
  best=max(best,1+(++dir[make_pair(dx,dy)]));}}
cout<<best<<"\\n";`)],
  },
  "dp-bitmask-count-matchings": {
    solution: cpp(`int n;cin>>n;const long long M=1000000007;
vector<int>row(n,0);
for(int i=0;i<n;++i)for(int j=0;j<n;++j){int v;cin>>v;if(v)row[i]|=1<<j;}
vector<long long>dp(1<<n,0);dp[0]=1;
for(int mask=0;mask<(1<<n);++mask){
 if(dp[mask]==0)continue;
 int i=__builtin_popcount(mask);
 if(i==n)continue;
 for(int j=0;j<n;++j){
  if((mask>>j)&1)continue;
  if(!((row[i]>>j)&1))continue;
  int nm=mask|(1<<j);
  dp[nm]=(dp[nm]+dp[mask])%M;}}
cout<<dp[(1<<n)-1]<<"\\n";`),
    // Multiplying each worker's number of choices lets two workers take the same task; adding up every state counts the partial assignments alongside the complete ones.
    wrong: [cpp(`int n;cin>>n;const long long M=1000000007;
vector<int>row(n,0);
for(int i=0;i<n;++i)for(int j=0;j<n;++j){int v;cin>>v;if(v)row[i]|=1<<j;}
long long ans=1;
for(int i=0;i<n;++i)ans=ans*(long long)__builtin_popcount(row[i])%M;
cout<<ans<<"\\n";`), cpp(`int n;cin>>n;const long long M=1000000007;
vector<int>row(n,0);
for(int i=0;i<n;++i)for(int j=0;j<n;++j){int v;cin>>v;if(v)row[i]|=1<<j;}
vector<long long>dp(1<<n,0);dp[0]=1;
for(int mask=0;mask<(1<<n);++mask){
 if(dp[mask]==0)continue;
 int i=__builtin_popcount(mask);
 if(i==n)continue;
 for(int j=0;j<n;++j){
  if((mask>>j)&1)continue;
  if(!((row[i]>>j)&1))continue;
  int nm=mask|(1<<j);
  dp[nm]=(dp[nm]+dp[mask])%M;}}
long long ans=0;
for(int mask=0;mask<(1<<n);++mask)ans=(ans+dp[mask])%M;
cout<<ans<<"\\n";`)],
  },
  "num-digit-spread": {
    solution: cpp(`string s;cin>>s;int mx=0,mn=9;
for(char c:s){int d=c-'0';if(d>mx)mx=d;if(d<mn)mn=d;}
cout<<(mx-mn)<<"\\n";`),
    // Starting the smallest digit at zero pins it there whatever the number holds, so the answer becomes the largest digit alone; the first and the last digit say nothing about the digits between them.
    wrong: [cpp(`string s;cin>>s;int mx=0,mn=0;
for(char c:s){int d=c-'0';if(d>mx)mx=d;}
cout<<(mx-mn)<<"\\n";`), cpp(`string s;cin>>s;
int a=s.front()-'0',b=s.back()-'0';
cout<<((a>b)?(a-b):(b-a))<<"\\n";`)],
  },
  "grid-count-border-cells": {
    solution: cpp(`int n,m;cin>>n>>m;long long c=0;
for(int i=0;i<n;++i)for(int j=0;j<m;++j){int v;cin>>v;
 if(v&&(i==0||i==n-1||j==0||j==m-1))++c;}
cout<<c<<"\\n";`),
    // Adding the four sides up separately counts each corner twice, and counts a single row twice over; the whole table minus its interior is right only when the interior is a real rectangle.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
long long c=0;
for(int j=0;j<m;++j){c+=a[0][j];c+=a[n-1][j];}
for(int i=0;i<n;++i){c+=a[i][0];c+=a[i][m-1];}
cout<<c<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
long long all=0,inner=0;
for(int i=0;i<n;++i)for(int j=0;j<m;++j)all+=a[i][j];
for(int i=1;i+1<n;++i)for(int j=1;j+1<m;++j)inner+=a[i][j];
cout<<(all-inner-1)<<"\\n";`)],
  },
  "str-count-same-end-substrings": {
    solution: cpp(`string s;cin>>s;vector<long long>cnt(26,0);
for(char c:s)++cnt[c-'a'];
long long t=0;
for(int i=0;i<26;++i)t+=cnt[i]*(cnt[i]+1)/2;
cout<<t<<"\\n";`),
    // Counting the single letters plus the equal neighbours misses every pair of matching letters standing further apart; the pair count alone leaves out the one-letter substrings the statement asks to include.
    wrong: [cpp(`string s;cin>>s;long long t=(long long)s.size();
for(size_t i=0;i+1<s.size();++i)if(s[i]==s[i+1])++t;
cout<<t<<"\\n";`), cpp(`string s;cin>>s;vector<long long>cnt(26,0);
for(char c:s)++cnt[c-'a'];
long long t=0;
for(int i=0;i<26;++i)t+=cnt[i]*(cnt[i]-1)/2;
cout<<t<<"\\n";`)],
  },
  "greedy-min-increments-strict-increase": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long prev=a[0],steps=0;
for(int i=1;i<n;++i){
 long long need=prev+1;
 if(a[i]<need){steps+=need-a[i];prev=need;}
 else prev=a[i];}
cout<<steps<<"\\n";`),
    // Allowing an element to merely match the one before it leaves equal neighbours the statement forbids; measuring each shortfall against the original neighbour rather than its raised value understates every step after the first.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long prev=a[0],steps=0;
for(int i=1;i<n;++i){
 if(a[i]<prev){steps+=prev-a[i];}
 else prev=a[i];}
cout<<steps<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long steps=0;
for(int i=1;i<n;++i)if(a[i]<=a[i-1])steps+=a[i-1]-a[i]+1;
cout<<steps<<"\\n";`)],
  },
  "prefix-longest-balanced-zero-one": {
    solution: cpp(`string s;cin>>s;int n=(int)s.size();
map<long long,int>first;first[0]=-1;
long long bal=0;int best=0;
for(int i=0;i<n;++i){
 bal+=(s[i]=='1')?1:-1;
 auto it=first.find(bal);
 if(it==first.end())first[bal]=i;
 else best=max(best,i-it->second);}
cout<<best<<"\\n";`),
    // Remembering the latest place a prefix sum appeared measures the distance to the nearest repeat rather than the farthest; leaving out the empty prefix loses every balanced stretch that starts at the very beginning.
    wrong: [cpp(`string s;cin>>s;int n=(int)s.size();
map<long long,int>last;last[0]=-1;
long long bal=0;int best=0;
for(int i=0;i<n;++i){
 bal+=(s[i]=='1')?1:-1;
 auto it=last.find(bal);
 if(it!=last.end())best=max(best,i-it->second);
 last[bal]=i;}
cout<<best<<"\\n";`), cpp(`string s;cin>>s;int n=(int)s.size();
map<long long,int>first;
long long bal=0;int best=0;
for(int i=0;i<n;++i){
 bal+=(s[i]=='1')?1:-1;
 auto it=first.find(bal);
 if(it==first.end())first[bal]=i;
 else best=max(best,i-it->second);}
cout<<best<<"\\n";`)],
  },
  "stack-longest-valid-parens": {
    solution: cpp(`string s;cin>>s;int n=(int)s.size();
vector<int>st;st.push_back(-1);int best=0;
for(int i=0;i<n;++i){
 if(s[i]=='('){st.push_back(i);continue;}
 st.pop_back();
 if(st.empty())st.push_back(i);
 else best=max(best,i-st.back());}
cout<<best<<"\\n";`),
    // Pairing every opening bracket with every closing one ignores the order they arrive in, so it counts brackets that could never match; a single left-to-right balance never recovers the tail of a run that an unmatched opening bracket left hanging.
    wrong: [cpp(`string s;cin>>s;long long o=0,c=0;
for(char ch:s){if(ch=='(')++o;else ++c;}
cout<<(2*min(o,c))<<"\\n";`), cpp(`string s;cin>>s;long long o=0,c=0,best=0;
for(char ch:s){
 if(ch=='(')++o;else ++c;
 if(o==c)best=max(best,2*c);
 else if(c>o){o=0;c=0;}}
cout<<best<<"\\n";`)],
  },
  "greedy-min-deletions-unique-freq": {
    solution: cpp(`string s;cin>>s;vector<long long>cnt(26,0);
for(char c:s)++cnt[c-'a'];
vector<long long>f;
for(int i=0;i<26;++i)if(cnt[i]>0)f.push_back(cnt[i]);
sort(f.rbegin(),f.rend());
long long allow=(long long)4e18,del=0;
for(long long v:f){
 long long cur=min(v,allow);
 if(cur<0)cur=0;
 del+=v-cur;
 allow=cur-1;}
cout<<del<<"\\n";`),
    // Letting the allowance run below zero charges for deletions that were already made once the letter is gone; counting how many frequencies repeat says how many letters must change, not how many characters that costs.
    wrong: [cpp(`string s;cin>>s;vector<long long>cnt(26,0);
for(char c:s)++cnt[c-'a'];
vector<long long>f;
for(int i=0;i<26;++i)if(cnt[i]>0)f.push_back(cnt[i]);
sort(f.rbegin(),f.rend());
long long allow=(long long)4e18,del=0;
for(long long v:f){
 long long cur=min(v,allow);
 del+=v-cur;
 allow=cur-1;}
cout<<del<<"\\n";`), cpp(`string s;cin>>s;vector<long long>cnt(26,0);
for(char c:s)++cnt[c-'a'];
vector<long long>f;
for(int i=0;i<26;++i)if(cnt[i]>0)f.push_back(cnt[i]);
sort(f.begin(),f.end());
long long del=0;
for(size_t i=1;i<f.size();++i)if(f[i]==f[i-1])++del;
cout<<del<<"\\n";`)],
  },
  "dp-max-sum-no-two-adjacent-circle": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
if(n==1){cout<<a[0]<<"\\n";return 0;}
auto line=[&](int from,int to){long long take=0,skip=0;
 for(int i=from;i<=to;++i){long long nt=skip+a[i];long long ns=max(skip,take);
  take=nt;skip=ns;}
 return max(take,skip);};
cout<<max(line(0,n-2),line(1,n-1))<<"\\n";`),
    // Solving the row and ignoring the wrap lets the first and the last number be taken together, which the ring forbids; comparing the even positions against the odd ones misses every choice that leaves a gap of two.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long take=0,skip=0;
for(int i=0;i<n;++i){long long nt=skip+a[i];long long ns=max(skip,take);
 take=nt;skip=ns;}
cout<<max(take,skip)<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
if(n==1){cout<<a[0]<<"\\n";return 0;}
long long ev=0,od=0;
for(int i=0;i<n;++i){if(i%2==0)ev+=a[i];else od+=a[i];}
if(n%2==1)ev-=a[0];
cout<<max(ev,od)<<"\\n";`)],
  },
  "tree-remove-edges-even-components": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n);
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n,-1),order;order.reserve(n);
vector<int>st{0};vector<char>seen(n,0);seen[0]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
vector<long long>sz(n,1);
for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];
 if(par[v]>=0)sz[par[v]]+=sz[v];}
long long c=0;
for(int v=1;v<n;++v)if(sz[v]%2==0)++c;
cout<<c<<"\\n";`),
    // Counting the root's own subtree alongside the rest adds a cut that has no edge above it to make; counting the odd subtrees instead answers how many edges must be kept, which is the complement of what was asked.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n);
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n,-1),order;order.reserve(n);
vector<int>st{0};vector<char>seen(n,0);seen[0]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
vector<long long>sz(n,1);
for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];
 if(par[v]>=0)sz[par[v]]+=sz[v];}
long long c=0;
for(int v=0;v<n;++v)if(sz[v]%2==0)++c;
cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<vector<int>>g(n);
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n,-1),order;order.reserve(n);
vector<int>st{0};vector<char>seen(n,0);seen[0]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
vector<long long>sz(n,1);
for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];
 if(par[v]>=0)sz[par[v]]+=sz[v];}
long long c=0;
for(int v=1;v<n;++v)if(sz[v]%2==1)++c;
cout<<c<<"\\n";`)],
  },
  "tree-reroot-max-distance": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n);
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n,-1),order;order.reserve(n);
vector<int>st{0};vector<char>seen(n,0);seen[0]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
vector<int>down(n,0);
for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];
 for(int u:g[v]){
  if(u==par[v])continue;
  if(down[u]+1>down[v])down[v]=down[u]+1;}}
vector<int>up(n,0);
for(int v:order){
 int b1=-1,b2=-1;
 for(int u:g[v]){
  if(u==par[v])continue;
  int d=down[u]+1;
  if(d>b1){b2=b1;b1=d;}
  else if(d>b2)b2=d;}
 for(int u:g[v]){
  if(u==par[v])continue;
  int other=((down[u]+1)==b1)?b2:b1;
  if(other<0)other=0;
  up[u]=max(up[v],other)+1;}}
for(int v=0;v<n;++v)cout<<max(down[v],up[v])<<(v+1<n?' ':'\\n');`),
    // Passing the parent's own downward depth to a child feeds the child's branch straight back to it, so a vertex is told the longest arm runs through itself; the diameter is the largest of these answers but not the answer for every vertex.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n);
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);g[b].push_back(a);}
vector<int>par(n,-1),order;order.reserve(n);
vector<int>st{0};vector<char>seen(n,0);seen[0]=1;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(!seen[u]){seen[u]=1;par[u]=v;st.push_back(u);}}
vector<int>down(n,0);
for(int i=(int)order.size()-1;i>=0;--i){int v=order[i];
 for(int u:g[v]){
  if(u==par[v])continue;
  if(down[u]+1>down[v])down[v]=down[u]+1;}}
vector<int>up(n,0);
for(int v:order)
 for(int u:g[v]){
  if(u==par[v])continue;
  up[u]=max(up[v],down[v])+1;}
for(int v=0;v<n;++v)cout<<max(down[v],up[v])<<(v+1<n?' ':'\\n');`), cpp(`int n;cin>>n;vector<vector<int>>g(n);
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);g[b].push_back(a);}
auto bfs=[&](int s){vector<int>d(n,-1);d[s]=0;vector<int>q{s};
 for(size_t i=0;i<q.size();++i){int v=q[i];
  for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;q.push_back(u);}}
 return d;};
vector<int>d0=bfs(0);
int a=0;for(int v=0;v<n;++v)if(d0[v]>d0[a])a=v;
vector<int>da=bfs(a);
int b=0;for(int v=0;v<n;++v)if(da[v]>da[b])b=v;
int diam=da[b];
for(int v=0;v<n;++v)cout<<diam<<(v+1<n?' ':'\\n');`)],
  },
  "time-minutes-between": {
    solution: cpp(`long long h1,m1,h2,m2;cin>>h1>>m1>>h2>>m2;
long long a=h1*60+m1,b=h2*60+m2;
long long d=b-a;
if(d<0)d+=24*60;
cout<<d<<"\\n";`),
    // Taking the absolute difference measures the shorter way round the clock rather than the time that actually passes; wrapping whenever the second time is not larger turns equal times into a whole day.
    wrong: [cpp(`long long h1,m1,h2,m2;cin>>h1>>m1>>h2>>m2;
long long a=h1*60+m1,b=h2*60+m2;
cout<<llabs(b-a)<<"\\n";`), cpp(`long long h1,m1,h2,m2;cin>>h1>>m1>>h2>>m2;
long long a=h1*60+m1,b=h2*60+m2;
long long d=b-a;
if(d<=0)d+=24*60;
cout<<d<<"\\n";`)],
  },
  "array-count-peaks": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;
for(int i=1;i+1<n;++i)if(a[i]>a[i-1]&&a[i]>a[i+1])++c;
cout<<c<<"\\n";`),
    // Comparing a peak against its neighbours without insisting on a strict rise lets a plateau count as one; counting the ends as peaks whenever they beat their single neighbour contradicts the rule the statement sets.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;
for(int i=1;i+1<n;++i)if(a[i]>=a[i-1]&&a[i]>=a[i+1])++c;
cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;
for(int i=0;i<n;++i){
 bool L=(i==0)||a[i]>a[i-1];
 bool R=(i+1==n)||a[i]>a[i+1];
 if(L&&R)++c;}
cout<<c<<"\\n";`)],
  },
  "math-count-carries": {
    solution: cpp(`long long a,b;cin>>a>>b;long long c=0,carry=0;
while(a>0||b>0){
 long long d=a%10+b%10+carry;
 if(d>=10){++c;carry=1;}else carry=0;
 a/=10;b/=10;}
cout<<c<<"\\n";`),
    // Adding the two digits without the carry arriving from the position before misses every carry that only a chain produces; comparing the length of the sum against the longer operand notices at most the one carry that spills off the end.
    wrong: [cpp(`long long a,b;cin>>a>>b;long long c=0;
while(a>0||b>0){
 if(a%10+b%10>=10)++c;
 a/=10;b/=10;}
cout<<c<<"\\n";`), cpp(`long long a,b;cin>>a>>b;
auto len=[](long long v){long long n=0;do{++n;v/=10;}while(v>0);return n;};
cout<<(len(a+b)-max(len(a),len(b)))<<"\\n";`)],
  },
  "str-min-chars-to-anagram": {
    solution: cpp(`string a,b;cin>>a>>b;vector<long long>ca(26,0),cb(26,0);
for(char c:a)++ca[c-'a'];
for(char c:b)++cb[c-'a'];
long long t=0;
for(int i=0;i<26;++i)t+=llabs(ca[i]-cb[i]);
cout<<t<<"\\n";`),
    // The difference of the two lengths only accounts for the surplus on one side, not for letters each string has that the other lacks; counting a letter once when the two counts disagree ignores how far apart they are.
    wrong: [cpp(`string a,b;cin>>a>>b;
cout<<llabs((long long)a.size()-(long long)b.size())<<"\\n";`), cpp(`string a,b;cin>>a>>b;vector<long long>ca(26,0),cb(26,0);
for(char c:a)++ca[c-'a'];
for(char c:b)++cb[c-'a'];
long long t=0;
for(int i=0;i<26;++i)if(ca[i]!=cb[i])++t;
cout<<t<<"\\n";`)],
  },
  "sort-min-pair-diff-sum": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
long long s=0;
for(int i=0;i+1<n;i+=2)s+=a[i+1]-a[i];
cout<<s<<"\\n";`),
    // Pairing the smallest with the largest spreads every pair as wide as it can go, which maximises the total instead of minimising it; pairing the numbers in the order they arrive ignores that sorting is what brings the partners close together.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
long long s=0;
for(int i=0;i<n/2;++i)s+=a[n-1-i]-a[i];
cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long s=0;
for(int i=0;i+1<n;i+=2)s+=llabs(a[i+1]-a[i]);
cout<<s<<"\\n";`)],
  },
  "bs-kth-missing-positive": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long lo=0,hi=n;
while(lo<hi){long long mid=lo+(hi-lo)/2;
 if(a[mid]-(mid+1)<k)lo=mid+1;else hi=mid;}
cout<<(lo+k)<<"\\n";`),
    // Adding k to the length assumes the array occupies the first n places, which stops being true as soon as a number is missing inside it; counting the values that come before the answer and then subtracting one lands on the number just below it.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
cout<<(n+k)<<"\\n";`), cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long lo=0,hi=n;
while(lo<hi){long long mid=lo+(hi-lo)/2;
 if(a[mid]-(mid+1)<k)lo=mid+1;else hi=mid;}
cout<<(lo+k-1)<<"\\n";`)],
  },
  "grid-count-enclosed-zero-regions": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
vector<vector<char>>seen(n,vector<char>(m,0));
int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};
long long c=0;
for(int i=0;i<n;++i)for(int j=0;j<m;++j){
 if(a[i][j]||seen[i][j])continue;
 bool edge=false;
 vector<pair<int,int>>st;st.push_back(make_pair(i,j));seen[i][j]=1;
 while(!st.empty()){pair<int,int>p=st.back();st.pop_back();
  int x=p.first,y=p.second;
  if(x==0||y==0||x==n-1||y==m-1)edge=true;
  for(int d=0;d<4;++d){int nx=x+dx[d],ny=y+dy[d];
   if(nx<0||ny<0||nx>=n||ny>=m)continue;
   if(a[nx][ny]||seen[nx][ny])continue;
   seen[nx][ny]=1;st.push_back(make_pair(nx,ny));}}
 if(!edge)++c;}
cout<<c<<"\\n";`),
    // Counting every region of zeros ignores the condition that it must be fenced in; joining cells diagonally as well merges regions the statement keeps apart.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
vector<vector<char>>seen(n,vector<char>(m,0));
int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};
long long c=0;
for(int i=0;i<n;++i)for(int j=0;j<m;++j){
 if(a[i][j]||seen[i][j])continue;
 ++c;
 vector<pair<int,int>>st;st.push_back(make_pair(i,j));seen[i][j]=1;
 while(!st.empty()){pair<int,int>p=st.back();st.pop_back();
  int x=p.first,y=p.second;
  for(int d=0;d<4;++d){int nx=x+dx[d],ny=y+dy[d];
   if(nx<0||ny<0||nx>=n||ny>=m)continue;
   if(a[nx][ny]||seen[nx][ny])continue;
   seen[nx][ny]=1;st.push_back(make_pair(nx,ny));}}}
cout<<c<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
vector<vector<char>>seen(n,vector<char>(m,0));
int dx[8]={1,-1,0,0,1,1,-1,-1},dy[8]={0,0,1,-1,1,-1,1,-1};
long long c=0;
for(int i=0;i<n;++i)for(int j=0;j<m;++j){
 if(a[i][j]||seen[i][j])continue;
 bool edge=false;
 vector<pair<int,int>>st;st.push_back(make_pair(i,j));seen[i][j]=1;
 while(!st.empty()){pair<int,int>p=st.back();st.pop_back();
  int x=p.first,y=p.second;
  if(x==0||y==0||x==n-1||y==m-1)edge=true;
  for(int d=0;d<8;++d){int nx=x+dx[d],ny=y+dy[d];
   if(nx<0||ny<0||nx>=n||ny>=m)continue;
   if(a[nx][ny]||seen[nx][ny])continue;
   seen[nx][ny]=1;st.push_back(make_pair(nx,ny));}}
 if(!edge)++c;}
cout<<c<<"\\n";`)],
  },
  "graph-shortest-path-one-free-edge": {
    solution: cpp(`int n,m;cin>>n>>m;
vector<vector<pair<int,long long>>>g(n);
for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;--a;--b;
 g[a].push_back(make_pair(b,w));g[b].push_back(make_pair(a,w));}
const long long INF=(long long)4e18;
vector<array<long long,2>>d(n);
for(int i=0;i<n;++i){d[i][0]=INF;d[i][1]=INF;}
priority_queue<tuple<long long,int,int>,vector<tuple<long long,int,int>>,greater<tuple<long long,int,int>>>pq;
d[0][0]=0;pq.push(make_tuple(0LL,0,0));
while(!pq.empty()){
 long long cd;int v,used;
 tie(cd,v,used)=pq.top();pq.pop();
 if(cd>d[v][used])continue;
 for(size_t i=0;i<g[v].size();++i){
  int u=g[v][i].first;long long w=g[v][i].second;
  if(cd+w<d[u][used]){d[u][used]=cd+w;pq.push(make_tuple(d[u][used],u,used));}
  if(used==0&&cd<d[u][1]){d[u][1]=cd;pq.push(make_tuple(d[u][1],u,1));}}}
long long best=min(d[n-1][0],d[n-1][1]);
cout<<((best>=INF)?-1:best)<<"\\n";`),
    // Running an ordinary shortest path and then subtracting the heaviest edge on the graph discounts an edge the route may never use; dropping the most expensive edge of the plain cheapest route ignores that a different, pricier route can gain far more from the discount.
    wrong: [cpp(`int n,m;cin>>n>>m;
vector<vector<pair<int,long long>>>g(n);
long long heaviest=0;
for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;--a;--b;
 g[a].push_back(make_pair(b,w));g[b].push_back(make_pair(a,w));
 heaviest=max(heaviest,w);}
const long long INF=(long long)4e18;
vector<long long>d(n,INF);d[0]=0;
priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;
pq.push(make_pair(0LL,0));
while(!pq.empty()){
 pair<long long,int>t=pq.top();pq.pop();
 if(t.first>d[t.second])continue;
 for(size_t i=0;i<g[t.second].size();++i){
  int u=g[t.second][i].first;long long w=g[t.second][i].second;
  if(t.first+w<d[u]){d[u]=t.first+w;pq.push(make_pair(d[u],u));}}}
if(d[n-1]>=INF){cout<<"-1\\n";return 0;}
cout<<max(0LL,d[n-1]-heaviest)<<"\\n";`), cpp(`int n,m;cin>>n>>m;
vector<vector<pair<int,long long>>>g(n);
for(int i=0;i<m;++i){int a,b;long long w;cin>>a>>b>>w;--a;--b;
 g[a].push_back(make_pair(b,w));g[b].push_back(make_pair(a,w));}
const long long INF=(long long)4e18;
vector<long long>d(n,INF),mx(n,0);d[0]=0;
priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;
pq.push(make_pair(0LL,0));
while(!pq.empty()){
 pair<long long,int>t=pq.top();pq.pop();
 if(t.first>d[t.second])continue;
 for(size_t i=0;i<g[t.second].size();++i){
  int u=g[t.second][i].first;long long w=g[t.second][i].second;
  if(t.first+w<d[u]){d[u]=t.first+w;mx[u]=max(mx[t.second],w);pq.push(make_pair(d[u],u));}}}
if(d[n-1]>=INF){cout<<"-1\\n";return 0;}
cout<<(d[n-1]-mx[n-1])<<"\\n";`)],
  },
  "math-count-square-free": {
    solution: cpp(`long long n;cin>>n;
long long L=1;while((L+1)*(L+1)<=n)++L;
vector<int>mu(L+1,1),pr(L+1,0);
vector<int>primes;
for(long long i=2;i<=L;++i){
 if(!pr[i]){primes.push_back((int)i);mu[i]=-1;}
 for(size_t j=0;j<primes.size()&&i*primes[j]<=L;++j){
  long long v=i*primes[j];pr[v]=1;
  if(i%primes[j]==0){mu[v]=0;break;}
  mu[v]=-mu[i];}}
long long ans=0;
for(long long d=1;d<=L;++d)if(mu[d])ans+=(long long)mu[d]*(n/(d*d));
cout<<ans<<"\\n";`),
    // Subtracting the multiples of each prime square one prime at a time removes a number divisible by two different squares twice over; ruling out only the multiples of four leaves every number divisible by nine or twenty-five still standing.
    wrong: [cpp(`long long n;cin>>n;
long long L=1;while((L+1)*(L+1)<=n)++L;
vector<char>comp(L+1,0);
long long ans=n;
for(long long p=2;p<=L;++p){
 if(comp[p])continue;
 for(long long q=p*p;q<=L;q+=p)comp[q]=1;
 ans-=n/(p*p);}
cout<<ans<<"\\n";`), cpp(`long long n;cin>>n;
cout<<(n-n/4)<<"\\n";`)],
  },
  "segtree-range-assign-sum": {
    solution: cpp(`int n,q;cin>>n>>q;
vector<long long>sum(4*n,0),lz(4*n,-1);
function<void(int,int,int)>apply2=[&](int node,int l,int r){
 if(lz[node]<0)return;
 sum[node]=lz[node]*(long long)(r-l+1);
 if(l<r){lz[2*node]=lz[node];lz[2*node+1]=lz[node];}
 lz[node]=-1;};
function<void(int,int,int,int,int,long long)>upd=[&](int node,int l,int r,int a,int b,long long x){
 apply2(node,l,r);
 if(b<l||r<a)return;
 if(a<=l&&r<=b){lz[node]=x;apply2(node,l,r);return;}
 int mid=(l+r)/2;
 upd(2*node,l,mid,a,b,x);
 upd(2*node+1,mid+1,r,a,b,x);
 sum[node]=sum[2*node]+sum[2*node+1];};
function<long long(int,int,int,int,int)>qry=[&](int node,int l,int r,int a,int b){
 apply2(node,l,r);
 if(b<l||r<a)return 0LL;
 if(a<=l&&r<=b)return sum[node];
 int mid=(l+r)/2;
 return qry(2*node,l,mid,a,b)+qry(2*node+1,mid+1,r,a,b);};
string out;
for(int i=0;i<q;++i){int t;cin>>t;
 if(t==1){int l,r;long long x;cin>>l>>r>>x;upd(1,1,n,l,r,x);}
 else{int l,r;cin>>l>>r;out+=to_string(qry(1,1,n,l,r));out+="\\n";}}
cout<<out;`),
    // Treating the pending value as an amount to add instead of a value to assign leaves the old contents underneath every later range; pushing the pending value down without clearing it makes the same assignment land again on a range that was overwritten since.
    wrong: [cpp(`int n,q;cin>>n>>q;
vector<long long>sum(4*n,0),lz(4*n,0);
function<void(int,int,int)>apply2=[&](int node,int l,int r){
 if(lz[node]==0)return;
 sum[node]+=lz[node]*(long long)(r-l+1);
 if(l<r){lz[2*node]+=lz[node];lz[2*node+1]+=lz[node];}
 lz[node]=0;};
function<void(int,int,int,int,int,long long)>upd=[&](int node,int l,int r,int a,int b,long long x){
 apply2(node,l,r);
 if(b<l||r<a)return;
 if(a<=l&&r<=b){lz[node]=x;apply2(node,l,r);return;}
 int mid=(l+r)/2;
 upd(2*node,l,mid,a,b,x);
 upd(2*node+1,mid+1,r,a,b,x);
 sum[node]=sum[2*node]+sum[2*node+1];};
function<long long(int,int,int,int,int)>qry=[&](int node,int l,int r,int a,int b){
 apply2(node,l,r);
 if(b<l||r<a)return 0LL;
 if(a<=l&&r<=b)return sum[node];
 int mid=(l+r)/2;
 return qry(2*node,l,mid,a,b)+qry(2*node+1,mid+1,r,a,b);};
string out;
for(int i=0;i<q;++i){int t;cin>>t;
 if(t==1){int l,r;long long x;cin>>l>>r>>x;upd(1,1,n,l,r,x);}
 else{int l,r;cin>>l>>r;out+=to_string(qry(1,1,n,l,r));out+="\\n";}}
cout<<out;`), cpp(`int n,q;cin>>n>>q;
vector<long long>sum(4*n,0),lz(4*n,-1);
function<void(int,int,int)>apply2=[&](int node,int l,int r){
 if(lz[node]<0)return;
 sum[node]=lz[node]*(long long)(r-l+1);
 if(l<r){lz[2*node]=lz[node];lz[2*node+1]=lz[node];}};
function<void(int,int,int,int,int,long long)>upd=[&](int node,int l,int r,int a,int b,long long x){
 apply2(node,l,r);
 if(b<l||r<a)return;
 if(a<=l&&r<=b){lz[node]=x;apply2(node,l,r);return;}
 int mid=(l+r)/2;
 upd(2*node,l,mid,a,b,x);
 upd(2*node+1,mid+1,r,a,b,x);
 sum[node]=sum[2*node]+sum[2*node+1];};
function<long long(int,int,int,int,int)>qry=[&](int node,int l,int r,int a,int b){
 apply2(node,l,r);
 if(b<l||r<a)return 0LL;
 if(a<=l&&r<=b)return sum[node];
 int mid=(l+r)/2;
 return qry(2*node,l,mid,a,b)+qry(2*node+1,mid+1,r,a,b);};
string out;
for(int i=0;i<q;++i){int t;cin>>t;
 if(t==1){int l,r;long long x;cin>>l>>r>>x;upd(1,1,n,l,r,x);}
 else{int l,r;cin>>l>>r;out+=to_string(qry(1,1,n,l,r));out+="\\n";}}
cout<<out;`)],
  },
  "array-min-max-product": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long mn=a[0],mx=a[0];
for(long long x:a){if(x<mn)mn=x;if(x>mx)mx=x;}
cout<<(mn*mx)<<"\\n";`),
    // The first and the last element are not the smallest and the largest unless the array happens to be sorted; picking the extremes by size regardless of sign confuses the most negative number with the largest one.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
cout<<(a[0]*a[n-1])<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long mn=a[0],mx=a[0];
for(long long x:a){if(llabs(x)<llabs(mn))mn=x;if(llabs(x)>llabs(mx))mx=x;}
cout<<(mn*mx)<<"\\n";`)],
  },
  "math-sum-divisors": {
    solution: cpp(`long long n;cin>>n;long long s=0;
for(long long d=1;d*d<=n;++d){
 if(n%d)continue;
 s+=d;
 if(d!=n/d)s+=n/d;}
cout<<s<<"\\n";`),
    // Adding both a divisor and its partner without checking whether they coincide counts the middle divisor of a perfect square twice; adding only the divisors below the square root leaves out every large one.
    wrong: [cpp(`long long n;cin>>n;long long s=0;
for(long long d=1;d*d<=n;++d){
 if(n%d)continue;
 s+=d;s+=n/d;}
cout<<s<<"\\n";`), cpp(`long long n;cin>>n;long long s=0;
for(long long d=1;d*d<=n;++d)if(n%d==0)s+=d;
cout<<s<<"\\n";`)],
  },
  "math-base-digit-sum": {
    solution: cpp(`long long n,b;cin>>n>>b;long long s=0;
while(n>0){s+=n%b;n/=b;}
cout<<s<<"\\n";`),
    // Peeling digits with tens rather than the given base answers the question for base ten whatever b says; stopping while the number is merely above the base drops its leading digit.
    wrong: [cpp(`long long n,b;cin>>n>>b;long long s=0;
while(n>0){s+=n%10;n/=10;}
cout<<s<<"\\n";`), cpp(`long long n,b;cin>>n>>b;long long s=0;
while(n>b){s+=n%b;n/=b;}
cout<<s<<"\\n";`)],
  },
  "two-pointers-pairs-sum-range": {
    solution: cpp(`long long n,L,R;cin>>n>>L>>R;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
auto atMost=[&](long long lim){long long c=0;int i=0,j=(int)n-1;
 while(i<j){
  if(a[i]+a[j]<=lim){c+=j-i;++i;}
  else --j;}
 return c;};
cout<<(atMost(R)-atMost(L-1))<<"\\n";`),
    // Counting each pair from both ends doubles every answer, since the statement treats a pair as unordered; requiring the sum to be strictly inside the bounds drops the pairs that land exactly on them.
    wrong: [cpp(`long long n,L,R;cin>>n>>L>>R;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
auto atMost=[&](long long lim){long long c=0;int i=0,j=(int)n-1;
 while(i<j){
  if(a[i]+a[j]<=lim){c+=j-i;++i;}
  else --j;}
 return c;};
cout<<(2*(atMost(R)-atMost(L-1)))<<"\\n";`), cpp(`long long n,L,R;cin>>n>>L>>R;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
auto atMost=[&](long long lim){long long c=0;int i=0,j=(int)n-1;
 while(i<j){
  if(a[i]+a[j]<=lim){c+=j-i;++i;}
  else --j;}
 return c;};
cout<<(atMost(R-1)-atMost(L))<<"\\n";`)],
  },
  "greedy-min-swaps-balance-brackets": {
    solution: cpp(`string s;cin>>s;long long bal=0,worst=0;
for(char c:s){
 bal+=(c=='[')?1:-1;
 if(-bal>worst)worst=-bal;}
cout<<((worst+1)/2)<<"\\n";`),
    // The deepest shortfall is how many closings stand unmatched, but one swap repairs two of them at once, so reporting it directly doubles the answer; counting the positions where the balance is negative measures how long the shortfall lasts rather than how deep it goes.
    wrong: [cpp(`string s;cin>>s;long long bal=0,worst=0;
for(char c:s){
 bal+=(c=='[')?1:-1;
 if(-bal>worst)worst=-bal;}
cout<<worst<<"\\n";`), cpp(`string s;cin>>s;long long bal=0,c=0;
for(char ch:s){
 bal+=(ch=='[')?1:-1;
 if(bal<0)++c;}
cout<<c<<"\\n";`)],
  },
  "dp-count-dice-sums": {
    solution: cpp(`long long n,f,s;cin>>n>>f>>s;const unsigned M=1000000007u;
// The same prefix-sum DP, with both buffers allocated once, 32-bit cells, a
// conditional subtraction in place of each modulo, and each round limited to
// the sums it can reach: the judge compiles without -O2, and at n = f = 500,
// s = 10^5 the plain version needed most of the time limit.
if(s<n||s>n*f){cout<<0<<'\\n';return 0;}
vector<unsigned>dp(s+1,0),pre(s+2,0);dp[0]=1;
for(long long i=0;i<n;++i){long long top=min(s,i*f);
 pre[0]=0;for(long long v=0;v<=top;++v){unsigned x=pre[v]+dp[v];pre[v+1]=x>=M?x-M:x;}
 long long ntop=min(s,(i+1)*f);
 for(long long v=ntop;v>=0;--v){long long lo=max(0LL,v-f),hi=min(v-1,top);
  if(hi<lo){dp[v]=0;continue;}unsigned a=pre[hi+1],b=pre[lo];dp[v]=a>=b?a-b:a+M-b;}}
cout<<dp[s]<<'\\n';`),
    // Letting a die show zero adds outcomes no die can produce; treating the top face as out of reach shrinks every die to f − 1 faces.
    wrong: [cpp(`long long n,f,s;cin>>n>>f>>s;const long long M=1000000007;
vector<long long>dp(s+1,0);dp[0]=1;
for(long long i=0;i<n;++i){
 vector<long long>pre(s+2,0);
 for(long long v=0;v<=s;++v)pre[v+1]=(pre[v]+dp[v])%M;
 vector<long long>nd(s+1,0);
 for(long long v=0;v<=s;++v){
  long long lo=max(0LL,v-f),hi=v;
  nd[v]=((pre[hi+1]-pre[lo])%M+M)%M;}
 dp=nd;}
cout<<dp[s]<<"\\n";`), cpp(`long long n,f,s;cin>>n>>f>>s;const long long M=1000000007;
vector<long long>dp(s+1,0);dp[0]=1;
for(long long i=0;i<n;++i){
 vector<long long>pre(s+2,0);
 for(long long v=0;v<=s;++v)pre[v+1]=(pre[v]+dp[v])%M;
 vector<long long>nd(s+1,0);
 for(long long v=1;v<=s;++v){
  long long lo=max(0LL,v-f+1),hi=v-1;
  if(lo>hi)continue;
  nd[v]=((pre[hi+1]-pre[lo])%M+M)%M;}
 dp=nd;}
cout<<dp[s]<<"\\n";`)],
  },
  "str-min-append-palindrome": {
    solution: cpp(`string s;cin>>s;int n=(int)s.size();
string r=s;reverse(r.begin(),r.end());
string t=r+"#"+s;
int m=(int)t.size();
vector<int>f(m,0);
for(int i=1;i<m;++i){int j=f[i-1];
 while(j>0&&t[i]!=t[j])j=f[j-1];
 if(t[i]==t[j])++j;
 f[i]=j;}
cout<<(n-f[m-1])<<"\\n";`),
    // Matching the string against its own reverse the other way round finds the longest palindromic prefix, which is what you would need in order to add letters at the front; falling back on the whole length whenever the string is not already a palindrome ignores every palindromic tail it does have.
    wrong: [cpp(`string s;cin>>s;int n=(int)s.size();
string r=s;reverse(r.begin(),r.end());
string t=s+"#"+r;
int m=(int)t.size();
vector<int>f(m,0);
for(int i=1;i<m;++i){int j=f[i-1];
 while(j>0&&t[i]!=t[j])j=f[j-1];
 if(t[i]==t[j])++j;
 f[i]=j;}
cout<<(n-f[m-1])<<"\\n";`), cpp(`string s;cin>>s;int n=(int)s.size();
string r=s;reverse(r.begin(),r.end());
cout<<((s==r)?0:(n-1))<<"\\n";`)],
  },
  "heap-kth-smallest-pair-sum": {
    solution: cpp(`long long n,m,k;cin>>n>>m>>k;
vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;
priority_queue<tuple<long long,int,int>,vector<tuple<long long,int,int>>,greater<tuple<long long,int,int>>>pq;
set<pair<int,int>>seen;
pq.push(make_tuple(a[0]+b[0],0,0));
seen.insert(make_pair(0,0));
long long ans=0;
for(long long step=0;step<k;++step){
 long long s;int i,j;
 tie(s,i,j)=pq.top();pq.pop();
 ans=s;
 if(i+1<n&&!seen.count(make_pair(i+1,j))){
  seen.insert(make_pair(i+1,j));
  pq.push(make_tuple(a[i+1]+b[j],i+1,j));}
 if(j+1<m&&!seen.count(make_pair(i,j+1))){
  seen.insert(make_pair(i,j+1));
  pq.push(make_tuple(a[i]+b[j+1],i,j+1));}}
cout<<ans<<"\\n";`),
    // Looking only at the sums that pair one array's first element with the other's misses every sum built from two middling entries; stopping the heap one pop early reports the sum before the one asked for.
    wrong: [cpp(`long long n,m,k;cin>>n>>m>>k;
vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;
vector<long long>v;
for(long long i=0;i<n;++i)v.push_back(a[i]+b[0]);
for(long long j=0;j<m;++j)v.push_back(a[0]+b[j]);
sort(v.begin(),v.end());
cout<<v[k-1]<<"\\n";`), cpp(`long long n,m,k;cin>>n>>m>>k;
vector<long long>a(n),b(m);
for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;
priority_queue<tuple<long long,int,int>,vector<tuple<long long,int,int>>,greater<tuple<long long,int,int>>>pq;
set<pair<int,int>>seen;
pq.push(make_tuple(a[0]+b[0],0,0));
seen.insert(make_pair(0,0));
long long ans=0;
for(long long step=0;step+1<k;++step){
 long long s;int i,j;
 tie(s,i,j)=pq.top();pq.pop();
 ans=s;
 if(i+1<n&&!seen.count(make_pair(i+1,j))){
  seen.insert(make_pair(i+1,j));
  pq.push(make_tuple(a[i+1]+b[j],i+1,j));}
 if(j+1<m&&!seen.count(make_pair(i,j+1))){
  seen.insert(make_pair(i,j+1));
  pq.push(make_tuple(a[i]+b[j+1],i,j+1));}}
cout<<ans<<"\\n";`)],
  },
  "graph-functional-longest-cycle": {
    solution: cpp(`int n;cin>>n;vector<int>f(n);
for(int i=0;i<n;++i){cin>>f[i];--f[i];}
vector<int>state(n,0),ord(n,0);
long long best=0;
for(int s=0;s<n;++s){
 if(state[s])continue;
 int v=s,step=0;
 vector<int>path;
 while(state[v]==0){state[v]=1;ord[v]=step++;path.push_back(v);v=f[v];}
 if(state[v]==1){long long len=step-ord[v];if(len>best)best=len;}
 for(int u:path)state[u]=2;}
cout<<best<<"\\n";`),
    // Reporting how many cycles the graph holds answers a different question than how long the longest one is; walking forward from each vertex until a repeat counts the tail leading into the cycle along with the cycle itself.
    wrong: [cpp(`int n;cin>>n;vector<int>f(n);
for(int i=0;i<n;++i){cin>>f[i];--f[i];}
vector<int>state(n,0),ord(n,0);
long long cycles=0;
for(int s=0;s<n;++s){
 if(state[s])continue;
 int v=s,step=0;
 vector<int>path;
 while(state[v]==0){state[v]=1;ord[v]=step++;path.push_back(v);v=f[v];}
 if(state[v]==1)++cycles;
 for(int u:path)state[u]=2;}
cout<<cycles<<"\\n";`), cpp(`int n;cin>>n;vector<int>f(n);
for(int i=0;i<n;++i){cin>>f[i];--f[i];}
long long best=0;
for(int s=0;s<n;++s){
 vector<char>seen(n,0);
 int v=s;long long len=0;
 while(!seen[v]){seen[v]=1;++len;v=f[v];}
 if(len>best)best=len;}
cout<<best<<"\\n";`)],
  },
  "adv-kth-smallest-subarray-sum": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long lo=0,hi=0;
for(long long x:a)hi+=x;
auto cnt=[&](long long lim){long long c=0,cur=0;long long l=0;
 for(long long r=0;r<n;++r){
  cur+=a[r];
  while(cur>lim){cur-=a[l];++l;}
  c+=r-l+1;}
 return c;};
while(lo<hi){long long mid=lo+(hi-lo)/2;
 if(cnt(mid)>=k)hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`),
    // Counting the stretches that stay strictly below a candidate shifts the search one value past the answer; looking only at the stretches that begin at the very first element leaves out almost all of them.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long lo=0,hi=0;
for(long long x:a)hi+=x;
auto cnt=[&](long long lim){long long c=0,cur=0;long long l=0;
 for(long long r=0;r<n;++r){
  cur+=a[r];
  while(cur>=lim&&l<=r){cur-=a[l];++l;}
  c+=r-l+1;}
 return c;};
while(lo<hi){long long mid=lo+(hi-lo)/2;
 if(cnt(mid)>=k)hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`), cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>v;long long cur=0;
for(long long r=0;r<n;++r){cur+=a[r];v.push_back(cur);}
sort(v.begin(),v.end());
cout<<v[min((long long)v.size(),k)-1]<<"\\n";`)],
  },
  "array-sum-of-even-values": {
    solution: cpp(`int n;cin>>n;long long s=0;
for(int i=0;i<n;++i){long long x;cin>>x;if(x%2==0)s+=x;}
cout<<s<<"\\n";`),
    // Testing the remainder against one misses every negative even number, whose remainder in C++ is negative rather than one; adding the positions instead of the values answers a different question.
    wrong: [cpp(`int n;cin>>n;long long s=0;
for(int i=0;i<n;++i){long long x;cin>>x;if(x%2!=1)s+=x;}
cout<<s<<"\\n";`), cpp(`int n;cin>>n;long long s=0;
for(int i=0;i<n;++i){long long x;cin>>x;if(i%2==0)s+=x;}
cout<<s<<"\\n";`)],
  },
  "str-longest-word-in-line": {
    solution: cpp(`string w;size_t best=0;
while(cin>>w)if(w.size()>best)best=w.size();
cout<<best<<"\\n";`),
    // Measuring the whole line counts the spaces along with the letters; keeping the last word that was at least as long as the best so far still reports a length, but reading only the first word never looks past it.
    wrong: [cpp(`string line;getline(cin,line);
cout<<line.size()<<"\\n";`), cpp(`string w;cin>>w;
cout<<w.size()<<"\\n";`)],
  },
  "greedy-min-coins-cancel-debts": {
    solution: cpp(`int n;cin>>n;long long s=0;
for(int i=0;i<n;++i){long long x;cin>>x;if(x>0)s+=x;}
cout<<s<<"\\n";`),
    // Adding the magnitudes of every account counts each som twice, once where it leaves and once where it lands; the largest single account says nothing about the accounts beside it.
    wrong: [cpp(`int n;cin>>n;long long s=0;
for(int i=0;i<n;++i){long long x;cin>>x;s+=llabs(x);}
cout<<s<<"\\n";`), cpp(`int n;cin>>n;long long best=0;
for(int i=0;i<n;++i){long long x;cin>>x;if(x>best)best=x;}
cout<<best<<"\\n";`)],
  },
  "matrix-rotate-90-clockwise": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
for(int j=0;j<m;++j){
 for(int i=n-1;i>=0;--i)cout<<a[i][j]<<((i>0)?' ':'\\n');}`),
    // Reading each column from the top down turns the matrix the other way, anticlockwise; transposing alone swaps the axes but never reverses anything.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
for(int j=m-1;j>=0;--j){
 for(int i=0;i<n;++i)cout<<a[i][j]<<((i+1<n)?' ':'\\n');}`), cpp(`int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
for(int j=0;j<m;++j){
 for(int i=0;i<n;++i)cout<<a[i][j]<<((i+1<n)?' ':'\\n');}`)],
  },
  "sort-count-increasing-triples": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long total=0;
for(int j=0;j<n;++j){
 long long lo=0,hi=0;
 for(int i=0;i<j;++i)if(a[i]<a[j])++lo;
 for(int k=j+1;k<n;++k)if(a[k]>a[j])++hi;
 total+=lo*hi;}
cout<<total<<"\\n";`),
    // Allowing equal values on either side of the middle element admits triples the strict comparison rules out; counting only the triples made of three positions in a row ignores every triple that leaves a gap.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long total=0;
for(int j=0;j<n;++j){
 long long lo=0,hi=0;
 for(int i=0;i<j;++i)if(a[i]<=a[j])++lo;
 for(int k=j+1;k<n;++k)if(a[k]>=a[j])++hi;
 total+=lo*hi;}
cout<<total<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long total=0;
for(int i=0;i+2<n;++i)if(a[i]<a[i+1]&&a[i+1]<a[i+2])++total;
cout<<total<<"\\n";`)],
  },
  "dp-max-sum-k-non-adjacent-pairs": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
const long long NEG=(long long)-4e18;
vector<array<long long,4>>dp(n+1);
for(int i=0;i<=n;++i)for(int t=0;t<4;++t)dp[i][t]=NEG;
dp[0][0]=0;dp[1][0]=0;dp[1][1]=a[0];
for(int i=2;i<=n;++i){
 dp[i][0]=0;
 for(int t=1;t<4;++t){
  long long best2=dp[i-1][t];
  if(dp[i-2][t-1]!=NEG){
   long long v=dp[i-2][t-1]+a[i-1];
   if(v>best2)best2=v;}
  dp[i][t]=best2;}}
cout<<dp[n][3]<<"\\n";`),
    // Taking the three largest values ignores that two of them may stand side by side; picking one element and then the best pair outside it greedily fixes the first choice before the other two are known.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>b=a;sort(b.rbegin(),b.rend());
cout<<(b[0]+b[1]+b[2])<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long best=(long long)-4e18;
for(int i=0;i+4<n;++i)best=max(best,a[i]+a[i+2]+a[i+4]);
cout<<best<<"\\n";`)],
  },
  "bit-count-pairs-xor-zero-prefix": {
    solution: cpp(`int n;cin>>n;map<long long,long long>cnt;
cnt[0]=1;long long pre=0,ans=0;
for(int i=0;i<n;++i){long long x;cin>>x;pre^=x;
 ans+=cnt[pre];++cnt[pre];}
cout<<ans<<"\\n";`),
    // Leaving out the empty prefix loses every stretch that starts at the first element; counting only the elements that are zero themselves ignores the longer stretches that cancel out.
    wrong: [cpp(`int n;cin>>n;map<long long,long long>cnt;
long long pre=0,ans=0;
for(int i=0;i<n;++i){long long x;cin>>x;pre^=x;
 ans+=cnt[pre];++cnt[pre];}
cout<<ans<<"\\n";`), cpp(`int n;cin>>n;long long ans=0;
for(int i=0;i<n;++i){long long x;cin>>x;if(x==0)++ans;}
cout<<ans<<"\\n";`)],
  },
  "dp-max-subarray-one-deletion": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
const long long NEG=(long long)-4e18;
long long keep=a[0],drop=NEG,best=a[0];
for(int i=1;i<n;++i){
 long long nd=max(keep,(drop==NEG)?NEG:drop+a[i]);
 long long nk=max(a[i],keep+a[i]);
 keep=nk;drop=nd;
 best=max(best,keep);
 if(drop!=NEG)best=max(best,drop);}
cout<<best<<"\\n";`),
    // Never dropping anything is the plain largest-stretch problem and misses the gain a single bad element's removal brings; adding the current element on top of a state that already means it was dropped counts it after deleting it.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long cur=a[0],best=a[0];
for(int i=1;i<n;++i){cur=max(a[i],cur+a[i]);best=max(best,cur);}
cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
const long long NEG=(long long)-4e18;
long long keep=a[0],drop=NEG,best=a[0];
for(int i=1;i<n;++i){
 long long nd=max(keep,(drop==NEG)?NEG:drop)+a[i];
 long long nk=max(a[i],keep+a[i]);
 keep=nk;drop=nd;
 best=max(best,keep);
 best=max(best,drop);}
cout<<best<<"\\n";`)],
  },
  "tree-count-vertices-at-even-depth": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n);
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);g[b].push_back(a);}
vector<int>col(n,-1);col[0]=0;
vector<int>st{0};long long c0=1,c1=0;
while(!st.empty()){int v=st.back();st.pop_back();
 for(int u:g[v]){
  if(col[u]>=0)continue;
  col[u]=1-col[v];
  if(col[u])++c1;else ++c0;
  st.push_back(u);}}
cout<<max(c0,c1)<<"\\n";`),
    // Splitting the vertices by their index parity has nothing to do with the tree's own shape; rounding the vertex count up assumes the two colours always come out as even as possible, which a star never does.
    wrong: [cpp(`int n;cin>>n;
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;}
long long c0=(n+1)/2,c1=n/2;
cout<<max(c0,c1)<<"\\n";`), cpp(`int n;cin>>n;vector<vector<int>>g(n);
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);g[b].push_back(a);}
long long leaves=0;
for(int v=0;v<n;++v)if(g[v].size()<=1)++leaves;
cout<<max(leaves,(long long)n-leaves)<<"\\n";`)],
  },
  "adv-offline-range-distinct-count": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n+1);
for(int i=1;i<=n;++i)cin>>a[i];
vector<vector<pair<int,int>>>byR(n+1);
for(int i=0;i<q;++i){int l,r;cin>>l>>r;byR[r].push_back(make_pair(l,i));}
vector<long long>bit(n+2,0);
auto add=[&](int i,long long v){for(;i<=n;i+=i&(-i))bit[i]+=v;};
auto sum=[&](int i){long long s=0;for(;i>0;i-=i&(-i))s+=bit[i];return s;};
map<long long,int>last;
vector<long long>ans(q,0);
for(int r=1;r<=n;++r){
 map<long long,int>::iterator it=last.find(a[r]);
 if(it!=last.end())add(it->second,-1);
 add(r,1);last[a[r]]=r;
 for(size_t t=0;t<byR[r].size();++t){
  int l=byR[r][t].first,id=byR[r][t].second;
  ans[id]=sum(r)-sum(l-1);}}
string out;
for(int i=0;i<q;++i){out+=to_string(ans[i]);out+="\\n";}
cout<<out;`),
    // Marking a repeated value at its new position without clearing the old one counts it once for every time it appears; answering the queries in the order they were sorted rather than the order they arrived prints the right numbers against the wrong questions.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n+1);
for(int i=1;i<=n;++i)cin>>a[i];
vector<vector<pair<int,int>>>byR(n+1);
for(int i=0;i<q;++i){int l,r;cin>>l>>r;byR[r].push_back(make_pair(l,i));}
vector<long long>bit(n+2,0);
auto add=[&](int i,long long v){for(;i<=n;i+=i&(-i))bit[i]+=v;};
auto sum=[&](int i){long long s=0;for(;i>0;i-=i&(-i))s+=bit[i];return s;};
map<long long,int>last;
vector<long long>ans(q,0);
for(int r=1;r<=n;++r){
 add(r,1);last[a[r]]=r;
 for(size_t t=0;t<byR[r].size();++t){
  int l=byR[r][t].first,id=byR[r][t].second;
  ans[id]=sum(r)-sum(l-1);}}
string out;
for(int i=0;i<q;++i){out+=to_string(ans[i]);out+="\\n";}
cout<<out;`), cpp(`int n,q;cin>>n>>q;vector<long long>a(n+1);
for(int i=1;i<=n;++i)cin>>a[i];
vector<vector<pair<int,int>>>byR(n+1);
for(int i=0;i<q;++i){int l,r;cin>>l>>r;byR[r].push_back(make_pair(l,i));}
vector<long long>bit(n+2,0);
auto add=[&](int i,long long v){for(;i<=n;i+=i&(-i))bit[i]+=v;};
auto sum=[&](int i){long long s=0;for(;i>0;i-=i&(-i))s+=bit[i];return s;};
map<long long,int>last;
string out;
for(int r=1;r<=n;++r){
 map<long long,int>::iterator it=last.find(a[r]);
 if(it!=last.end())add(it->second,-1);
 add(r,1);last[a[r]]=r;
 for(size_t t=0;t<byR[r].size();++t){
  int l=byR[r][t].first;
  out+=to_string(sum(r)-sum(l-1));out+="\\n";}}
cout<<out;`)],
  },
  "num-count-digit-occurrences": {
    solution: cpp(`string s;int d;cin>>s>>d;
long long c=0;
for(char ch:s)if(ch-'0'==d)++c;
cout<<c<<"\\n";`),
    // Peeling digits off with a loop that stops while the number is positive never looks at the single digit of zero; comparing the digit against the character rather than its value never matches.
    wrong: [cpp(`long long n;int d;cin>>n>>d;
long long c=0;
while(n>0){if(n%10==d)++c;n/=10;}
cout<<c<<"\\n";`), cpp(`string s;int d;cin>>s>>d;
long long c=0;
for(char ch:s)if(ch==d)++c;
cout<<c<<"\\n";`)],
  },
  "date-day-of-year": {
    solution: cpp(`int y,m,d;cin>>y>>m>>d;
bool leap=(y%4==0&&y%100!=0)||(y%400==0);
int len[12]={31,28,31,30,31,30,31,31,30,31,30,31};
if(leap)len[1]=29;
long long t=d;
for(int i=0;i+1<m;++i)t+=len[i];
cout<<t<<"\\n";`),
    // Treating every year divisible by four as a leap year adds a day to 1900, which the hundred-year rule excludes; adding the length of the current month as well overshoots by a whole month.
    wrong: [cpp(`int y,m,d;cin>>y>>m>>d;
bool leap=(y%4==0);
int len[12]={31,28,31,30,31,30,31,31,30,31,30,31};
if(leap)len[1]=29;
long long t=d;
for(int i=0;i+1<m;++i)t+=len[i];
cout<<t<<"\\n";`), cpp(`int y,m,d;cin>>y>>m>>d;
bool leap=(y%4==0&&y%100!=0)||(y%400==0);
int len[12]={31,28,31,30,31,30,31,31,30,31,30,31};
if(leap)len[1]=29;
long long t=d;
for(int i=0;i<m;++i)t+=len[i];
cout<<t<<"\\n";`)],
  },
  "str-shortest-repeating-unit": {
    solution: cpp(`string s;cin>>s;int n=(int)s.size();
for(int k=1;k<=n;++k){
 if(n%k)continue;
 bool ok=true;
 for(int i=k;i<n&&ok;++i)if(s[i]!=s[i-k])ok=false;
 if(ok){cout<<k<<"\\n";return 0;}}
cout<<n<<"\\n";`),
    // Checking only the first repeat of the block leaves the rest of the string unverified; searching from the longest block downwards reports the longest repeating unit rather than the shortest.
    wrong: [cpp(`string s;cin>>s;int n=(int)s.size();
for(int k=1;k<=n;++k){
 if(n%k)continue;
 bool ok=true;
 for(int i=0;i<k&&ok;++i)if(s[i]!=s[i+k>=n?i:i+k])ok=false;
 if(ok){cout<<k<<"\\n";return 0;}}
cout<<n<<"\\n";`), cpp(`string s;cin>>s;int n=(int)s.size();
int best=n;
for(int k=1;k<=n;++k){
 if(n%k)continue;
 bool ok=true;
 for(int i=k;i<n&&ok;++i)if(s[i]!=s[i-k])ok=false;
 if(ok)best=k;}
cout<<best<<"\\n";`)],
  },
  "greedy-max-items-within-budget": {
    solution: cpp(`long long n,b;cin>>n>>b;vector<long long>p(n);for(auto&x:p)cin>>x;
sort(p.begin(),p.end());
long long c=0,spent=0;
for(long long x:p){
 if(spent+x>b)break;
 spent+=x;++c;}
cout<<c<<"\\n";`),
    // Buying in the order the prices arrive can be stopped by one expensive item while cheaper ones still wait behind it; refusing a purchase that spends the budget exactly rejects a perfectly affordable item.
    wrong: [cpp(`long long n,b;cin>>n>>b;vector<long long>p(n);for(auto&x:p)cin>>x;
long long c=0,spent=0;
for(long long x:p){
 if(spent+x>b)break;
 spent+=x;++c;}
cout<<c<<"\\n";`), cpp(`long long n,b;cin>>n>>b;vector<long long>p(n);for(auto&x:p)cin>>x;
sort(p.begin(),p.end());
long long c=0,spent=0;
for(long long x:p){
 if(spent+x>=b)break;
 spent+=x;++c;}
cout<<c<<"\\n";`)],
  },
  "stack-score-of-brackets": {
    solution: cpp(`string s;cin>>s;vector<long long>st;st.push_back(0);
for(char c:s){
 if(c=='('){st.push_back(0);continue;}
 long long v=st.back();st.pop_back();
 st.back()+=(v==0)?1:2*v;}
cout<<st.back()<<"\\n";`),
    // Counting the pairs and doubling by the depth once at the end mixes the levels of independent sequences together; doubling every closing bracket regardless of what it encloses turns an empty pair into a zero.
    wrong: [cpp(`string s;cin>>s;long long depth=0,best=0,pairs=0;
for(size_t i=0;i<s.size();++i){
 if(s[i]=='(')++depth;
 else{
  if(i>0&&s[i-1]=='('){++pairs;best=max(best,depth);}
  --depth;}}
long long p=1;
for(long long i=1;i<best;++i)p*=2;
cout<<(pairs*p)<<"\\n";`), cpp(`string s;cin>>s;vector<long long>st;st.push_back(0);
for(char c:s){
 if(c=='('){st.push_back(0);continue;}
 long long v=st.back();st.pop_back();
 st.back()+=2*v;}
cout<<st.back()<<"\\n";`)],
  },
  "bs-min-max-adjacent-after-inserts": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
double lo=0,hi=0;
for(long long i=1;i<n;++i)hi=max(hi,(double)(a[i]-a[i-1]));
for(int it=0;it<100;++it){
 double mid=(lo+hi)/2;
 if(mid<=0){lo=mid;continue;}
 long long need=0;
 for(long long i=1;i<n;++i){
  double g=(double)(a[i]-a[i-1]);
  need+=(long long)ceil(g/mid)-1;
  if(need>k)break;}
 if(need<=k)hi=mid;else lo=mid;}
printf("%.6f\\n",hi);`),
    // Spreading the new markers evenly over the whole road ignores that a gap can only be split where markers already stand; putting every new marker into the single widest gap never touches the second widest, which then decides the answer.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
double total=(double)(a[n-1]-a[0]);
printf("%.6f\\n",total/(double)(n-1+k));`), cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
double widest=0;
for(long long i=1;i<n;++i)widest=max(widest,(double)(a[i]-a[i-1]));
printf("%.6f\\n",widest/(double)(k+1));`)],
  },
  "graph-topo-count-fixed-order": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<int>indeg(n,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);++indeg[b];}
vector<int>ready;
for(int v=0;v<n;++v)if(indeg[v]==0)ready.push_back(v);
int done=0;bool uniq=true;
while(!ready.empty()){
 if(ready.size()>1)uniq=false;
 int v=ready.back();ready.pop_back();++done;
 for(int u:g[v])if(--indeg[u]==0)ready.push_back(u);}
cout<<((uniq&&done==n)?"YES":"NO")<<"\\n";`),
    // Counting the vertices with no incoming edge only at the start misses a later step where two become ready at once; requiring one fewer edge than vertices is necessary for a unique order but says nothing about how those edges are arranged.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>indeg(n,0);
for(int i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;++indeg[b];}
int zero=0;
for(int v=0;v<n;++v)if(indeg[v]==0)++zero;
cout<<((zero==1)?"YES":"NO")<<"\\n";`), cpp(`int n,m;cin>>n>>m;
for(int i=0;i<m;++i){int a,b;cin>>a>>b;}
cout<<((m>=n-1)?"YES":"NO")<<"\\n";`)],
  },
  "matrix-power-count-walks": {
    solution: cpp(`long long n,k;cin>>n>>k;const long long M=1000000007;
vector<vector<long long>>A(n,vector<long long>(n,0));
for(long long i=0;i<n;++i)for(long long j=0;j<n;++j)cin>>A[i][j];
auto mul=[&](const vector<vector<long long>>&X,const vector<vector<long long>>&Y){
 vector<vector<long long>>Z(n,vector<long long>(n,0));
 for(long long i=0;i<n;++i)for(long long t=0;t<n;++t){
  if(!X[i][t])continue;
  for(long long j=0;j<n;++j)Z[i][j]=(Z[i][j]+X[i][t]*Y[t][j])%M;}
 return Z;};
vector<vector<long long>>R(n,vector<long long>(n,0));
for(long long i=0;i<n;++i)R[i][i]=1;
long long e=k;
while(e>0){
 if(e&1)R=mul(R,A);
 A=mul(A,A);e>>=1;}
cout<<R[0][n-1]<<"\\n";`),
    // Stepping the vector forward k times cannot finish when k reaches its limit, and capping the number of steps answers a shorter walk instead; leaving the identity out of the power turns a walk of length zero into an impossible one.
    wrong: [cpp(`long long n,k;cin>>n>>k;const long long M=1000000007;
vector<vector<long long>>A(n,vector<long long>(n,0));
for(long long i=0;i<n;++i)for(long long j=0;j<n;++j)cin>>A[i][j];
vector<long long>cur(n,0);cur[0]=1;
long long steps=min(k,(long long)1000);
for(long long s=0;s<steps;++s){
 vector<long long>nx(n,0);
 for(long long i=0;i<n;++i){
  if(!cur[i])continue;
  for(long long j=0;j<n;++j)if(A[i][j])nx[j]=(nx[j]+cur[i])%M;}
 cur=nx;}
cout<<cur[n-1]<<"\\n";`), cpp(`long long n,k;cin>>n>>k;const long long M=1000000007;
vector<vector<long long>>A(n,vector<long long>(n,0));
for(long long i=0;i<n;++i)for(long long j=0;j<n;++j)cin>>A[i][j];
auto mul=[&](const vector<vector<long long>>&X,const vector<vector<long long>>&Y){
 vector<vector<long long>>Z(n,vector<long long>(n,0));
 for(long long i=0;i<n;++i)for(long long t=0;t<n;++t){
  if(!X[i][t])continue;
  for(long long j=0;j<n;++j)Z[i][j]=(Z[i][j]+X[i][t]*Y[t][j])%M;}
 return Z;};
vector<vector<long long>>R=A;
long long e=k;
while(e>1){
 R=mul(R,A);--e;
 if(e>60)e=60;}
cout<<R[0][n-1]<<"\\n";`)],
  },
  "tree-max-edge-on-path-queries": {
    solution: cpp(`int n,q;cin>>n>>q;
vector<vector<pair<int,long long>>>g(n);
for(int i=0;i+1<n;++i){int a,b;long long w;cin>>a>>b>>w;--a;--b;
 g[a].push_back(make_pair(b,w));g[b].push_back(make_pair(a,w));}
int LOG=1;while((1<<LOG)<n)++LOG;++LOG;
vector<vector<int>>up(LOG,vector<int>(n,0));
vector<vector<long long>>mx(LOG,vector<long long>(n,0));
vector<int>dep(n,0),order;order.reserve(n);
vector<char>seen(n,0);vector<int>st{0};seen[0]=1;up[0][0]=0;
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(size_t i=0;i<g[v].size();++i){int u=g[v][i].first;long long w=g[v][i].second;
  if(seen[u])continue;
  seen[u]=1;dep[u]=dep[v]+1;up[0][u]=v;mx[0][u]=w;st.push_back(u);}}
for(int j=1;j<LOG;++j)for(int v=0;v<n;++v){
 up[j][v]=up[j-1][up[j-1][v]];
 mx[j][v]=max(mx[j-1][v],mx[j-1][up[j-1][v]]);}
string out;
for(int t=0;t<q;++t){int u,v;cin>>u>>v;--u;--v;
 long long best=0;
 if(dep[u]<dep[v])swap(u,v);
 int diff=dep[u]-dep[v];
 for(int j=0;j<LOG;++j)if((diff>>j)&1){best=max(best,mx[j][u]);u=up[j][u];}
 if(u!=v){
  for(int j=LOG-1;j>=0;--j)if(up[j][u]!=up[j][v]){
   best=max(best,mx[j][u]);best=max(best,mx[j][v]);
   u=up[j][u];v=up[j][v];}
  best=max(best,mx[0][u]);best=max(best,mx[0][v]);}
 out+=to_string(best);out+="\\n";}
cout<<out;`),
    // Stopping the climb once the two vertices sit at the same depth skips the stretch above that point, which is where the heaviest edge often is; forgetting the last edge into the meeting vertex leaves one edge of the path unmeasured.
    wrong: [cpp(`int n,q;cin>>n>>q;
vector<vector<pair<int,long long>>>g(n);
for(int i=0;i+1<n;++i){int a,b;long long w;cin>>a>>b>>w;--a;--b;
 g[a].push_back(make_pair(b,w));g[b].push_back(make_pair(a,w));}
int LOG=1;while((1<<LOG)<n)++LOG;++LOG;
vector<vector<int>>up(LOG,vector<int>(n,0));
vector<vector<long long>>mx(LOG,vector<long long>(n,0));
vector<int>dep(n,0);
vector<char>seen(n,0);vector<int>st{0};seen[0]=1;up[0][0]=0;
while(!st.empty()){int v=st.back();st.pop_back();
 for(size_t i=0;i<g[v].size();++i){int u=g[v][i].first;long long w=g[v][i].second;
  if(seen[u])continue;
  seen[u]=1;dep[u]=dep[v]+1;up[0][u]=v;mx[0][u]=w;st.push_back(u);}}
for(int j=1;j<LOG;++j)for(int v=0;v<n;++v){
 up[j][v]=up[j-1][up[j-1][v]];
 mx[j][v]=max(mx[j-1][v],mx[j-1][up[j-1][v]]);}
string out;
for(int t=0;t<q;++t){int u,v;cin>>u>>v;--u;--v;
 long long best=0;
 if(dep[u]<dep[v])swap(u,v);
 int diff=dep[u]-dep[v];
 for(int j=0;j<LOG;++j)if((diff>>j)&1){best=max(best,mx[j][u]);u=up[j][u];}
 out+=to_string(best);out+="\\n";}
cout<<out;`), cpp(`int n,q;cin>>n>>q;
vector<vector<pair<int,long long>>>g(n);
for(int i=0;i+1<n;++i){int a,b;long long w;cin>>a>>b>>w;--a;--b;
 g[a].push_back(make_pair(b,w));g[b].push_back(make_pair(a,w));}
int LOG=1;while((1<<LOG)<n)++LOG;++LOG;
vector<vector<int>>up(LOG,vector<int>(n,0));
vector<vector<long long>>mx(LOG,vector<long long>(n,0));
vector<int>dep(n,0);
vector<char>seen(n,0);vector<int>st{0};seen[0]=1;up[0][0]=0;
while(!st.empty()){int v=st.back();st.pop_back();
 for(size_t i=0;i<g[v].size();++i){int u=g[v][i].first;long long w=g[v][i].second;
  if(seen[u])continue;
  seen[u]=1;dep[u]=dep[v]+1;up[0][u]=v;mx[0][u]=w;st.push_back(u);}}
for(int j=1;j<LOG;++j)for(int v=0;v<n;++v){
 up[j][v]=up[j-1][up[j-1][v]];
 mx[j][v]=max(mx[j-1][v],mx[j-1][up[j-1][v]]);}
string out;
for(int t=0;t<q;++t){int u,v;cin>>u>>v;--u;--v;
 long long best=0;
 if(dep[u]<dep[v])swap(u,v);
 int diff=dep[u]-dep[v];
 for(int j=0;j<LOG;++j)if((diff>>j)&1){best=max(best,mx[j][u]);u=up[j][u];}
 if(u!=v){
  for(int j=LOG-1;j>=0;--j)if(up[j][u]!=up[j][v]){
   best=max(best,mx[j][u]);best=max(best,mx[j][v]);
   u=up[j][u];v=up[j][v];}}
 out+=to_string(best);out+="\\n";}
cout<<out;`)],
  },
  "adv-count-subarrays-bounded-max": {
    solution: cpp(`long long n,L,R;cin>>n>>L>>R;vector<long long>a(n);for(auto&x:a)cin>>x;
auto atMost=[&](long long lim){long long total=0,run=0;
 for(long long i=0;i<n;++i){
  if(a[i]<=lim)++run;else run=0;
  total+=run;}
 return total;};
cout<<(atMost(R)-atMost(L-1))<<"\\n";`),
    // Counting the stretches whose maximum stays at most R without removing those that never reach L includes every stretch made only of small values; comparing against L rather than the value just below it drops the stretches whose maximum is exactly L.
    wrong: [cpp(`long long n,L,R;cin>>n>>L>>R;vector<long long>a(n);for(auto&x:a)cin>>x;
auto atMost=[&](long long lim){long long total=0,run=0;
 for(long long i=0;i<n;++i){
  if(a[i]<=lim)++run;else run=0;
  total+=run;}
 return total;};
cout<<atMost(R)<<"\\n";`), cpp(`long long n,L,R;cin>>n>>L>>R;vector<long long>a(n);for(auto&x:a)cin>>x;
auto atMost=[&](long long lim){long long total=0,run=0;
 for(long long i=0;i<n;++i){
  if(a[i]<=lim)++run;else run=0;
  total+=run;}
 return total;};
cout<<(atMost(R)-atMost(L))<<"\\n";`)],
  },
  "array-longest-increasing-prefix": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int k=1;
while(k<n&&a[k]>a[k-1])++k;
cout<<k<<"\\n";`),
    // Allowing equal neighbours to continue the opening contradicts the strict rise the statement asks for; measuring the longest rising run anywhere ignores that the stretch has to start at the first element.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int k=1;
while(k<n&&a[k]>=a[k-1])++k;
cout<<k<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int best=1,cur=1;
for(int i=1;i<n;++i){
 if(a[i]>a[i-1])++cur;else cur=1;
 if(cur>best)best=cur;}
cout<<best<<"\\n";`)],
  },
  "math-arith-progression-sum": {
    solution: cpp(`long long a,d,n;cin>>a>>d>>n;
cout<<(n*a+d*n*(n-1)/2)<<"\\n";`),
    // The last term is a + (n − 1)d rather than a + nd, so stepping one too far inflates the sum; leaving out the halving counts every step twice over.
    wrong: [cpp(`long long a,d,n;cin>>a>>d>>n;
long long last=a+d*n;
cout<<(n*(a+last)/2)<<"\\n";`), cpp(`long long a,d,n;cin>>a>>d>>n;
cout<<(n*a+d*n*(n-1))<<"\\n";`)],
  },
  "dp-min-steps-to-one": {
    solution: cpp(`int n;cin>>n;vector<int>dp(n+1,0);
for(int v=2;v<=n;++v){
 int best=dp[v-1]+1;
 if(v%2==0&&dp[v/2]+1<best)best=dp[v/2]+1;
 if(v%3==0&&dp[v/3]+1<best)best=dp[v/3]+1;
 dp[v]=best;}
cout<<dp[n]<<"\\n";`),
    // Dividing by three whenever it fits, and otherwise by two, fixes each choice before the rest of the path is known; counting only the decrements ignores the two divisions entirely.
    wrong: [cpp(`long long n;cin>>n;long long c=0;
while(n>1){
 if(n%3==0)n/=3;
 else if(n%2==0)n/=2;
 else --n;
 ++c;}
cout<<c<<"\\n";`), cpp(`long long n;cin>>n;long long c=0;
while(n>1){--n;++c;}
cout<<c<<"\\n";`)],
  },
  "str-min-deletions-sorted": {
    solution: cpp(`string s;cin>>s;int n=(int)s.size();
vector<int>best(26,0);
for(char c:s){int d=c-'a';
 int cur=0;
 for(int j=0;j<=d;++j)cur=max(cur,best[j]);
 best[d]=max(best[d],cur+1);}
int keep=0;
for(int j=0;j<26;++j)keep=max(keep,best[j]);
cout<<(n-keep)<<"\\n";`),
    // Counting the places where a letter falls below its neighbour measures how often the order breaks, not how few letters must go to repair it; demanding a strict rise throws away the repeated letters the statement is happy to keep.
    wrong: [cpp(`string s;cin>>s;long long c=0;
for(size_t i=1;i<s.size();++i)if(s[i]<s[i-1])++c;
cout<<c<<"\\n";`), cpp(`string s;cin>>s;int n=(int)s.size();
vector<int>best(26,0);
for(char c:s){int d=c-'a';
 int cur=0;
 for(int j=0;j<d;++j)cur=max(cur,best[j]);
 best[d]=max(best[d],cur+1);}
int keep=0;
for(int j=0;j<26;++j)keep=max(keep,best[j]);
cout<<(n-keep)<<"\\n";`)],
  },
  "grid-count-saddle-points": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
vector<long long>rmin(n),cmax(m);
for(int i=0;i<n;++i){rmin[i]=a[i][0];for(int j=1;j<m;++j)rmin[i]=min(rmin[i],a[i][j]);}
for(int j=0;j<m;++j){cmax[j]=a[0][j];for(int i=1;i<n;++i)cmax[j]=max(cmax[j],a[i][j]);}
long long c=0;
for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]==rmin[i]&&a[i][j]==cmax[j])++c;
cout<<c<<"\\n";`),
    // Swapping the two roles looks for the largest in the row and the smallest in the column, which is a different kind of cell; insisting that the cell beat every other entry strictly rejects the ties the statement admits.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
vector<long long>rmax(n),cmin(m);
for(int i=0;i<n;++i){rmax[i]=a[i][0];for(int j=1;j<m;++j)rmax[i]=max(rmax[i],a[i][j]);}
for(int j=0;j<m;++j){cmin[j]=a[0][j];for(int i=1;i<n;++i)cmin[j]=min(cmin[j],a[i][j]);}
long long c=0;
for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]==rmax[i]&&a[i][j]==cmin[j])++c;
cout<<c<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
long long c=0;
for(int i=0;i<n;++i)for(int j=0;j<m;++j){
 bool ok=true;
 for(int t=0;t<m;++t)if(t!=j&&a[i][t]<=a[i][j])ok=false;
 for(int t=0;t<n;++t)if(t!=i&&a[t][j]>=a[i][j])ok=false;
 if(ok)++c;}
cout<<c<<"\\n";`)],
  },
  "greedy-max-sum-k-negations": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
for(long long i=0;i<n&&k>0;++i){
 if(a[i]>=0)break;
 a[i]=-a[i];--k;}
long long sum=0,mn=(long long)4e18;
for(long long x:a){sum+=x;if(x<mn)mn=x;}
if(k%2==1)sum-=2*mn;
cout<<sum<<"\\n";`),
    // Stopping once the negatives are gone leaves the unused flips unspent, but the statement demands exactly k of them and an odd leftover must cost the smallest value twice; adding up the magnitudes assumes every number can be made positive however few flips there are.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
for(long long i=0;i<n&&k>0;++i){
 if(a[i]>=0)break;
 a[i]=-a[i];--k;}
long long sum=0;
for(long long x:a)sum+=x;
cout<<sum<<"\\n";`), cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
long long sum=0;
for(long long x:a)sum+=llabs(x);
cout<<sum<<"\\n";`)],
  },
  "dp-max-profit-two-trades": {
    solution: cpp(`int n;cin>>n;vector<long long>p(n);for(auto&x:p)cin>>x;
const long long NEG=(long long)-4e18;
long long buy1=NEG,sell1=0,buy2=NEG,sell2=0;
for(long long x:p){
 buy1=max(buy1,-x);
 sell1=max(sell1,buy1+x);
 buy2=max(buy2,sell1-x);
 sell2=max(sell2,buy2+x);}
cout<<sell2<<"\\n";`),
    // Taking the single best trade leaves the second one on the table whenever two separate rises beat one; adding up every rise in the prices allows as many trades as there are up days, which is more than two.
    wrong: [cpp(`int n;cin>>n;vector<long long>p(n);for(auto&x:p)cin>>x;
long long mn=(long long)4e18,best=0;
for(long long x:p){mn=min(mn,x);best=max(best,x-mn);}
cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>p(n);for(auto&x:p)cin>>x;
long long best=0;
for(int i=1;i<n;++i)if(p[i]>p[i-1])best+=p[i]-p[i-1];
cout<<best<<"\\n";`)],
  },
  "graph-cheapest-path-k-stops": {
    solution: cpp(`long long n,m,k;cin>>n>>m>>k;
vector<array<long long,3>>e(m);
for(long long i=0;i<m;++i){cin>>e[i][0]>>e[i][1]>>e[i][2];--e[i][0];--e[i][1];}
const long long INF=(long long)4e18;
vector<long long>d(n,INF);d[0]=0;
for(long long round=0;round<=k;++round){
 vector<long long>nd=d;
 for(long long i=0;i<m;++i){
  long long a=e[i][0],b=e[i][1],w=e[i][2];
  if(d[a]>=INF)continue;
  if(d[a]+w<nd[b])nd[b]=d[a]+w;}
 d=nd;}
cout<<((d[n-1]>=INF)?-1:d[n-1])<<"\\n";`),
    // Relaxing the edges in place lets one round chain several flights together, so the hop limit stops being enforced; an ordinary shortest path ignores the limit altogether.
    wrong: [cpp(`long long n,m,k;cin>>n>>m>>k;
vector<array<long long,3>>e(m);
for(long long i=0;i<m;++i){cin>>e[i][0]>>e[i][1]>>e[i][2];--e[i][0];--e[i][1];}
const long long INF=(long long)4e18;
vector<long long>d(n,INF);d[0]=0;
for(long long round=0;round<=k;++round){
 for(long long i=0;i<m;++i){
  long long a=e[i][0],b=e[i][1],w=e[i][2];
  if(d[a]>=INF)continue;
  if(d[a]+w<d[b])d[b]=d[a]+w;}}
cout<<((d[n-1]>=INF)?-1:d[n-1])<<"\\n";`), cpp(`long long n,m,k;cin>>n>>m>>k;
vector<vector<pair<long long,long long>>>g(n);
for(long long i=0;i<m;++i){long long a,b,w;cin>>a>>b>>w;--a;--b;g[a].push_back(make_pair(b,w));}
const long long INF=(long long)4e18;
vector<long long>d(n,INF);d[0]=0;
priority_queue<pair<long long,long long>,vector<pair<long long,long long>>,greater<pair<long long,long long>>>pq;
pq.push(make_pair(0LL,0LL));
while(!pq.empty()){
 pair<long long,long long>t=pq.top();pq.pop();
 if(t.first>d[t.second])continue;
 for(size_t i=0;i<g[t.second].size();++i){
  long long u=g[t.second][i].first,w=g[t.second][i].second;
  if(t.first+w<d[u]){d[u]=t.first+w;pq.push(make_pair(d[u],u));}}}
cout<<((d[n-1]>=INF)?-1:d[n-1])<<"\\n";`)],
  },
  "dsu-earliest-all-connected": {
    solution: cpp(`int n,m;cin>>n>>m;
vector<array<long long,3>>e(m);
for(int i=0;i<m;++i)cin>>e[i][1]>>e[i][2]>>e[i][0];
sort(e.begin(),e.end());
vector<int>p(n);for(int i=0;i<n;++i)p[i]=i;
function<int(int)>find=[&](int v){while(p[v]!=v){p[v]=p[p[v]];v=p[v];}return v;};
long long comps=n;
if(comps==1){cout<<"0\\n";return 0;}
for(int i=0;i<m;++i){
 int a=find((int)e[i][1]-1),b=find((int)e[i][2]-1);
 if(a==b)continue;
 p[a]=b;--comps;
 if(comps==1){cout<<e[i][0]<<"\\n";return 0;}}
cout<<"-1\\n";`),
    // The latest edge time is only the answer when that very edge is the one that finishes the job, and a redundant edge arriving later pushes it past the truth; adding up the times of the edges that mattered answers a spanning-tree question instead of a moment in time.
    wrong: [cpp(`int n,m;cin>>n>>m;
vector<array<long long,3>>e(m);
for(int i=0;i<m;++i)cin>>e[i][1]>>e[i][2]>>e[i][0];
sort(e.begin(),e.end());
vector<int>p(n);for(int i=0;i<n;++i)p[i]=i;
function<int(int)>find=[&](int v){while(p[v]!=v){p[v]=p[p[v]];v=p[v];}return v;};
long long comps=n;
if(comps==1){cout<<"0\\n";return 0;}
for(int i=0;i<m;++i){
 int a=find((int)e[i][1]-1),b=find((int)e[i][2]-1);
 if(a!=b){p[a]=b;--comps;}}
if(comps>1){cout<<"-1\\n";return 0;}
cout<<e[m-1][0]<<"\\n";`), cpp(`int n,m;cin>>n>>m;
vector<array<long long,3>>e(m);
for(int i=0;i<m;++i)cin>>e[i][1]>>e[i][2]>>e[i][0];
sort(e.begin(),e.end());
vector<int>p(n);for(int i=0;i<n;++i)p[i]=i;
function<int(int)>find=[&](int v){while(p[v]!=v){p[v]=p[p[v]];v=p[v];}return v;};
long long comps=n,total=0;
if(comps==1){cout<<"0\\n";return 0;}
for(int i=0;i<m;++i){
 int a=find((int)e[i][1]-1),b=find((int)e[i][2]-1);
 if(a==b)continue;
 p[a]=b;--comps;total+=e[i][0];}
cout<<((comps==1)?total:-1)<<"\\n";`)],
  },
  "adv-count-distinct-subsequences": {
    solution: cpp(`string s;cin>>s;const long long M=1000000007;
vector<long long>last(26,-1);
long long total=1;
vector<long long>pre;pre.push_back(1);
for(size_t i=0;i<s.size();++i){
 int c=s[i]-'a';
 long long nv=total*2%M;
 if(last[c]>=0)nv=((nv-pre[last[c]])%M+M)%M;
 last[c]=(long long)i;
 total=nv;pre.push_back(total);}
cout<<((total-1)%M+M)%M<<"\\n";`),
    // Doubling at every letter without removing what the previous copy of that letter already produced counts the repeats again; leaving the empty subsequence in the total reports one more than the statement asks for.
    wrong: [cpp(`string s;cin>>s;const long long M=1000000007;
long long total=1;
for(size_t i=0;i<s.size();++i)total=total*2%M;
cout<<((total-1)%M+M)%M<<"\\n";`), cpp(`string s;cin>>s;const long long M=1000000007;
vector<long long>last(26,-1);
long long total=1;
vector<long long>pre;pre.push_back(1);
for(size_t i=0;i<s.size();++i){
 int c=s[i]-'a';
 long long nv=total*2%M;
 if(last[c]>=0)nv=((nv-pre[last[c]])%M+M)%M;
 last[c]=(long long)i;
 total=nv;pre.push_back(total);}
cout<<total<<"\\n";`)],
  },
  "array-count-sign-changes": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;
for(int i=1;i<n;++i)if((a[i]>0)!=(a[i-1]>0))++c;
cout<<c<<"\\n";`),
    // Counting the negative elements says how many there are, not how often the sign turns over; counting only the drops from positive to negative leaves out every crossing in the other direction.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;
for(int i=0;i<n;++i)if(a[i]<0)++c;
cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;
for(int i=1;i<n;++i)if(a[i-1]>0&&a[i]<0)++c;
cout<<c<<"\\n";`)],
  },
  "sort-second-smallest-distinct": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
a.erase(unique(a.begin(),a.end()),a.end());
if(a.size()<2){cout<<"NONE\\n";return 0;}
cout<<a[1]<<"\\n";`),
    // Taking the element at position two of the sorted array without removing the repeats returns the smallest value again whenever it occurs twice; comparing the array's own length against two ignores that the repeats were the problem.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
if(n<2){cout<<"NONE\\n";return 0;}
cout<<a[1]<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
if(n<2){cout<<"NONE\\n";return 0;}
a.erase(unique(a.begin(),a.end()),a.end());
if(a.size()<2){cout<<a[0]<<"\\n";return 0;}
cout<<a[1]<<"\\n";`)],
  },
  "math-count-primes-in-range": {
    solution: cpp(`long long L,R;cin>>L>>R;
vector<char>comp(R+1,0);
if(R>=0)comp[0]=1;
if(R>=1)comp[1]=1;
for(long long i=2;i*i<=R;++i){
 if(comp[i])continue;
 for(long long j=i*i;j<=R;j+=i)comp[j]=1;}
long long c=0;
for(long long v=L;v<=R;++v)if(!comp[v])++c;
cout<<c<<"\\n";`),
    // Leaving 1 unmarked lets it slip into the count as a prime; starting the crossing-out at twice the prime rather than its square is still correct, but starting it at the prime itself strikes the prime out too.
    wrong: [cpp(`long long L,R;cin>>L>>R;
vector<char>comp(R+1,0);
if(R>=0)comp[0]=1;
for(long long i=2;i*i<=R;++i){
 if(comp[i])continue;
 for(long long j=i*i;j<=R;j+=i)comp[j]=1;}
long long c=0;
for(long long v=L;v<=R;++v)if(!comp[v])++c;
cout<<c<<"\\n";`), cpp(`long long L,R;cin>>L>>R;
vector<char>comp(R+1,0);
if(R>=0)comp[0]=1;
if(R>=1)comp[1]=1;
for(long long i=2;i*i<=R;++i){
 if(comp[i])continue;
 for(long long j=i;j<=R;j+=i)comp[j]=1;}
long long c=0;
for(long long v=L;v<=R;++v)if(!comp[v])++c;
cout<<c<<"\\n";`)],
  },
  "str-longest-word-chain-prefix": {
    solution: cpp(`int n;cin>>n;vector<string>w(n);for(auto&x:w)cin>>x;
string p;cin>>p;
string best="";bool found=false;
for(const string&s:w){
 if(s.size()<p.size())continue;
 if(s.compare(0,p.size(),p)!=0)continue;
 if(!found||s<best){best=s;found=true;}}
cout<<(found?best:"NONE")<<"\\n";`),
    // Looking for the prefix anywhere inside the word accepts one where it starts in the middle; taking the first match in input order rather than the alphabetically smallest depends on how the words happen to be listed.
    wrong: [cpp(`int n;cin>>n;vector<string>w(n);for(auto&x:w)cin>>x;
string p;cin>>p;
string best="";bool found=false;
for(const string&s:w){
 if(s.find(p)==string::npos)continue;
 if(!found||s<best){best=s;found=true;}}
cout<<(found?best:"NONE")<<"\\n";`), cpp(`int n;cin>>n;vector<string>w(n);for(auto&x:w)cin>>x;
string p;cin>>p;
for(const string&s:w){
 if(s.size()<p.size())continue;
 if(s.compare(0,p.size(),p)!=0)continue;
 cout<<s<<"\\n";return 0;}
cout<<"NONE\\n";`)],
  },
  "two-pointers-longest-sum-at-most": {
    solution: cpp(`long long n,s;cin>>n>>s;vector<long long>a(n);for(auto&x:a)cin>>x;
long long l=0,cur=0,best=0;
for(long long r=0;r<n;++r){
 cur+=a[r];
 while(cur>s){cur-=a[l];++l;}
 if(r-l+1>best)best=r-l+1;}
cout<<best<<"\\n";`),
    // Shrinking while the sum merely reaches s rejects a stretch that fills the bound exactly; restarting the window at the offending element throws away the tail of it that was still usable.
    wrong: [cpp(`long long n,s;cin>>n>>s;vector<long long>a(n);for(auto&x:a)cin>>x;
long long l=0,cur=0,best=0;
for(long long r=0;r<n;++r){
 cur+=a[r];
 while(cur>=s&&l<=r){cur-=a[l];++l;}
 if(r-l+1>best)best=r-l+1;}
cout<<best<<"\\n";`), cpp(`long long n,s;cin>>n>>s;vector<long long>a(n);for(auto&x:a)cin>>x;
long long cur=0,len=0,best=0;
for(long long r=0;r<n;++r){
 if(cur+a[r]>s){cur=a[r];len=1;}
 else{cur+=a[r];++len;}
 if(cur>s){cur=0;len=0;}
 if(len>best)best=len;}
cout<<best<<"\\n";`)],
  },
  "dp-count-tilings-2xn": {
    solution: cpp(`long long n;cin>>n;const long long M=1000000007;
long long a=1,b=1;
for(long long i=2;i<=n;++i){long long c=(a+b)%M;a=b;b=c;}
cout<<b<<"\\n";`),
    // Counting the tilings as two to the power of the width treats every column as independent, which the flat tiles are not; starting the recurrence one step along shifts every answer to the next term of the sequence.
    wrong: [cpp(`long long n;cin>>n;const long long M=1000000007;
long long r=1;
for(long long i=0;i<n;++i)r=r*2%M;
cout<<r<<"\\n";`), cpp(`long long n;cin>>n;const long long M=1000000007;
long long a=1,b=2;
for(long long i=2;i<=n;++i){long long c=(a+b)%M;a=b;b=c;}
cout<<b<<"\\n";`)],
  },
  "grid-shortest-with-one-wall-break": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
vector<vector<array<int,2>>>d(n,vector<array<int,2>>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j){d[i][j][0]=-1;d[i][j][1]=-1;}
deque<array<int,3>>q;
int startBroke=a[0][0];
d[0][0][startBroke]=0;q.push_back({0,0,startBroke});
int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};
while(!q.empty()){
 array<int,3>c=q.front();q.pop_front();
 int x=c[0],y=c[1],b=c[2];
 for(int t=0;t<4;++t){
  int nx=x+dx[t],ny=y+dy[t];
  if(nx<0||ny<0||nx>=n||ny>=m)continue;
  int nb=b+a[nx][ny];
  if(nb>1)continue;
  if(d[nx][ny][nb]>=0)continue;
  d[nx][ny][nb]=d[x][y][b]+1;
  q.push_back({nx,ny,nb});}}
int best=-1;
for(int b=0;b<2;++b){
 if(d[n-1][m-1][b]<0)continue;
 if(best<0||d[n-1][m-1][b]<best)best=d[n-1][m-1][b];}
cout<<best<<"\\n";`),
    // Walking the maze without the wall budget refuses every route that needs the one break the statement grants; treating the walls as ordinary cells lets the route pass through as many of them as it likes.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
vector<vector<int>>d(n,vector<int>(m,-1));
if(a[0][0]){cout<<"-1\\n";return 0;}
deque<pair<int,int>>q;d[0][0]=0;q.push_back(make_pair(0,0));
int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};
while(!q.empty()){
 pair<int,int>c=q.front();q.pop_front();
 for(int t=0;t<4;++t){
  int nx=c.first+dx[t],ny=c.second+dy[t];
  if(nx<0||ny<0||nx>=n||ny>=m)continue;
  if(a[nx][ny])continue;
  if(d[nx][ny]>=0)continue;
  d[nx][ny]=d[c.first][c.second]+1;q.push_back(make_pair(nx,ny));}}
cout<<d[n-1][m-1]<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));
for(int i=0;i<n;++i)for(int j=0;j<m;++j)cin>>a[i][j];
cout<<((n-1)+(m-1))<<"\\n";`)],
  },
  "segtree-range-min-queries": {
    solution: cpp(`int n,q;cin>>n>>q;
int sz=1;while(sz<n)sz*=2;
const long long INF=(long long)4e18;
vector<long long>t(2*sz,INF);
for(int i=0;i<n;++i)cin>>t[sz+i];
for(int i=sz-1;i>=1;--i)t[i]=min(t[2*i],t[2*i+1]);
string out;
for(int k=0;k<q;++k){int type;cin>>type;
 if(type==1){int i;long long x;cin>>i>>x;--i;
  int p=sz+i;t[p]=x;
  for(p/=2;p>=1;p/=2)t[p]=min(t[2*p],t[2*p+1]);}
 else{int l,r;cin>>l>>r;--l;--r;
  long long res=INF;
  int a=sz+l,b=sz+r+1;
  while(a<b){
   if(a&1)res=min(res,t[a++]);
   if(b&1)res=min(res,t[--b]);
   a/=2;b/=2;}
  out+=to_string(res);out+="\\n";}}
cout<<out;`),
    // Writing the new value into the leaf without carrying the change up the tree leaves every range above it answering with the old one; treating the right end as exclusive drops the last element of every range.
    wrong: [cpp(`int n,q;cin>>n>>q;
int sz=1;while(sz<n)sz*=2;
const long long INF=(long long)4e18;
vector<long long>t(2*sz,INF);
for(int i=0;i<n;++i)cin>>t[sz+i];
for(int i=sz-1;i>=1;--i)t[i]=min(t[2*i],t[2*i+1]);
string out;
for(int k=0;k<q;++k){int type;cin>>type;
 if(type==1){int i;long long x;cin>>i>>x;--i;t[sz+i]=x;}
 else{int l,r;cin>>l>>r;--l;--r;
  long long res=INF;
  int a=sz+l,b=sz+r+1;
  while(a<b){
   if(a&1)res=min(res,t[a++]);
   if(b&1)res=min(res,t[--b]);
   a/=2;b/=2;}
  out+=to_string(res);out+="\\n";}}
cout<<out;`), cpp(`int n,q;cin>>n>>q;
int sz=1;while(sz<n)sz*=2;
const long long INF=(long long)4e18;
vector<long long>t(2*sz,INF);
for(int i=0;i<n;++i)cin>>t[sz+i];
for(int i=sz-1;i>=1;--i)t[i]=min(t[2*i],t[2*i+1]);
string out;
for(int k=0;k<q;++k){int type;cin>>type;
 if(type==1){int i;long long x;cin>>i>>x;--i;
  int p=sz+i;t[p]=x;
  for(p/=2;p>=1;p/=2)t[p]=min(t[2*p],t[2*p+1]);}
 else{int l,r;cin>>l>>r;--l;--r;
  long long res=INF;
  int a=sz+l,b=sz+r;
  while(a<b){
   if(a&1)res=min(res,t[a++]);
   if(b&1)res=min(res,t[--b]);
   a/=2;b/=2;}
  if(res>=INF)res=t[sz+l];
  out+=to_string(res);out+="\\n";}}
cout<<out;`)],
  },
  "adv-min-cost-assign-two-groups": {
    solution: cpp(`long long n;cin>>n;long long m=2*n;
vector<long long>a(m),b(m);
long long total=0;
for(long long i=0;i<m;++i){cin>>a[i]>>b[i];total+=a[i];}
vector<long long>gain(m);
for(long long i=0;i<m;++i)gain[i]=b[i]-a[i];
sort(gain.begin(),gain.end());
for(long long i=0;i<n;++i)total+=gain[i];
cout<<total<<"\\n";`),
    // Choosing the cheaper city for each candidate on its own ignores that each city must take exactly half of them; sorting by the second city's price rather than by what switching saves compares the wrong quantity.
    wrong: [cpp(`long long n;cin>>n;long long m=2*n;
long long total=0;
for(long long i=0;i<m;++i){long long x,y;cin>>x>>y;total+=min(x,y);}
cout<<total<<"\\n";`), cpp(`long long n;cin>>n;long long m=2*n;
vector<pair<long long,long long>>v(m);
for(long long i=0;i<m;++i)cin>>v[i].second>>v[i].first;
sort(v.begin(),v.end());
long long total=0;
for(long long i=0;i<m;++i)total+=(i<n)?v[i].first:v[i].second;
cout<<total<<"\\n";`)],
  },
  "adv-longest-repeated-substring-hash": {
    solution: cpp(`string s;cin>>s;long long n=(long long)s.size();
const unsigned long long B=131;
vector<unsigned long long>h(n+1,0),pw(n+1,1);
for(long long i=0;i<n;++i){
 h[i+1]=h[i]*B+(unsigned long long)(s[i]-'a'+1);
 pw[i+1]=pw[i]*B;}
auto sub=[&](long long l,long long len){return h[l+len]-h[l]*pw[len];};
auto ok=[&](long long len){
 if(len==0)return true;
 unordered_set<unsigned long long>seen;
 seen.reserve((size_t)(n*2));
 for(long long l=0;l+len<=n;++l){
  unsigned long long v=sub(l,len);
  if(seen.count(v))return true;
  seen.insert(v);}
 return false;};
long long lo=0,hi=n-1;
while(lo<hi){long long mid=lo+(hi-lo+1)/2;
 if(ok(mid))lo=mid;else hi=mid-1;}
cout<<lo<<"\\n";`),
    // Requiring the two occurrences to stand apart rejects the overlapping pair the statement allows; comparing only the neighbouring stretches of each length misses a repeat that sits far away.
    wrong: [cpp(`string s;cin>>s;long long n=(long long)s.size();
const unsigned long long B=131;
vector<unsigned long long>h(n+1,0),pw(n+1,1);
for(long long i=0;i<n;++i){
 h[i+1]=h[i]*B+(unsigned long long)(s[i]-'a'+1);
 pw[i+1]=pw[i]*B;}
auto sub=[&](long long l,long long len){return h[l+len]-h[l]*pw[len];};
auto ok=[&](long long len){
 if(len==0)return true;
 map<unsigned long long,long long>first;
 for(long long l=0;l+len<=n;++l){
  unsigned long long v=sub(l,len);
  map<unsigned long long,long long>::iterator it=first.find(v);
  if(it!=first.end()){if(l-it->second>=len)return true;}
  else first[v]=l;}
 return false;};
long long lo=0,hi=n-1;
while(lo<hi){long long mid=lo+(hi-lo+1)/2;
 if(ok(mid))lo=mid;else hi=mid-1;}
cout<<lo<<"\\n";`), cpp(`string s;cin>>s;long long n=(long long)s.size();
long long best=0;
for(long long len=1;len<n;++len){
 bool found=false;
 for(long long l=0;l+2*len<=n;++l)
  if(s.compare(l,len,s,l+len,len)==0){found=true;break;}
 if(found)best=len;}
cout<<best<<"\\n";`)],
  },
  "num-round-to-nearest-ten": {
    solution: cpp(`long long n;cin>>n;
long long r=n%10;
cout<<((r<5)?(n-r):(n-r+10))<<"\\n";`),
    // Rounding a last digit of exactly 5 downwards contradicts the rule the statement gives; dividing and multiplying by ten always rounds towards zero and never up.
    wrong: [cpp(`long long n;cin>>n;
long long r=n%10;
cout<<((r<=5)?(n-r):(n-r+10))<<"\\n";`), cpp(`long long n;cin>>n;
cout<<(n/10*10)<<"\\n";`)],
  },
  "array-count-distinct-pairs-equal": {
    solution: cpp(`int n;cin>>n;map<long long,long long>cnt;
for(int i=0;i<n;++i){long long x;cin>>x;++cnt[x];}
long long t=0;
for(map<long long,long long>::iterator it=cnt.begin();it!=cnt.end();++it)
 t+=it->second*(it->second-1)/2;
cout<<t<<"\\n";`),
    // Counting each value's occurrences squared counts a position paired with itself and every pair twice over; counting only the equal neighbours misses the pairs standing apart.
    wrong: [cpp(`int n;cin>>n;map<long long,long long>cnt;
for(int i=0;i<n;++i){long long x;cin>>x;++cnt[x];}
long long t=0;
for(map<long long,long long>::iterator it=cnt.begin();it!=cnt.end();++it)
 t+=it->second*it->second/2;
cout<<t<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long t=0;
for(int i=1;i<n;++i)if(a[i]==a[i-1])++t;
cout<<t<<"\\n";`)],
  },
  "str-int-to-roman": {
    solution: cpp(`int n;cin>>n;
int val[13]={1000,900,500,400,100,90,50,40,10,9,5,4,1};
string sym[13]={"M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"};
string r;
for(int i=0;i<13;++i)
 while(n>=val[i]){r+=sym[i];n-=val[i];}
cout<<r<<"\\n";`),
    // Leaving the subtractive forms out of the table writes four as IIII and nine hundred as DCCCC; stopping after one use of each value cannot write a number that needs the same symbol twice.
    wrong: [cpp(`int n;cin>>n;
int val[7]={1000,500,100,50,10,5,1};
string sym[7]={"M","D","C","L","X","V","I"};
string r;
for(int i=0;i<7;++i)
 while(n>=val[i]){r+=sym[i];n-=val[i];}
cout<<r<<"\\n";`), cpp(`int n;cin>>n;
int val[13]={1000,900,500,400,100,90,50,40,10,9,5,4,1};
string sym[13]={"M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"};
string r;
for(int i=0;i<13;++i)
 if(n>=val[i]){r+=sym[i];n-=val[i];}
cout<<r<<"\\n";`)],
  },
  "greedy-min-platforms-meetings": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,int>>ev;ev.reserve(2*n);
for(int i=0;i<n;++i){long long s,e;cin>>s>>e;
 ev.push_back(make_pair(e,0));
 ev.push_back(make_pair(s,1));}
sort(ev.begin(),ev.end());
long long cur=0,best=0;
for(size_t i=0;i<ev.size();++i){
 if(ev[i].second==1){++cur;if(cur>best)best=cur;}
 else --cur;}
cout<<best<<"\\n";`),
    // Putting the starts ahead of the ends at the same moment treats a handover as an overlap and asks for a room that is already free; the number of meetings is an upper bound rather than the answer.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,int>>ev;ev.reserve(2*n);
for(int i=0;i<n;++i){long long s,e;cin>>s>>e;
 ev.push_back(make_pair(s,0));
 ev.push_back(make_pair(e,1));}
sort(ev.begin(),ev.end());
long long cur=0,best=0;
for(size_t i=0;i<ev.size();++i){
 if(ev[i].second==0){++cur;if(cur>best)best=cur;}
 else --cur;}
cout<<best<<"\\n";`), cpp(`int n;cin>>n;
for(int i=0;i<n;++i){long long s,e;cin>>s>>e;}
cout<<n<<"\\n";`)],
  },
  "bit-subset-xor-basis-size": {
    solution: cpp(`int n;cin>>n;const long long M=1000000007;
vector<unsigned long long>basis;
for(int i=0;i<n;++i){unsigned long long x;cin>>x;
 for(size_t j=0;j<basis.size();++j)x=min(x,x^basis[j]);
 if(x){basis.push_back(x);sort(basis.rbegin(),basis.rend());}}
long long r=1;
for(size_t i=0;i<basis.size();++i)r=r*2%M;
cout<<r<<"\\n";`),
    // Raising two to the number of elements assumes every subset reaches a different value, which repeats and dependencies break; counting the distinct input values still confuses a dependent element with an independent one.
    wrong: [cpp(`int n;cin>>n;const long long M=1000000007;
for(int i=0;i<n;++i){unsigned long long x;cin>>x;}
long long r=1;
for(int i=0;i<n;++i)r=r*2%M;
cout<<r<<"\\n";`), cpp(`int n;cin>>n;const long long M=1000000007;
set<unsigned long long>s;
for(int i=0;i<n;++i){unsigned long long x;cin>>x;if(x)s.insert(x);}
long long r=1;
for(size_t i=0;i<s.size();++i)r=r*2%M;
cout<<r<<"\\n";`)],
  },
  "dp-longest-chain-of-pairs": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(int i=0;i<n;++i)cin>>p[i].second>>p[i].first;
sort(p.begin(),p.end());
long long c=0,last=(long long)-4e18;
for(int i=0;i<n;++i){
 if(p[i].second>last){++c;last=p[i].first;}}
cout<<c<<"\\n";`),
    // Sorting by where each pair begins rather than where it ends lets a long pair be taken first and block everything behind it; allowing the next pair to start exactly where the last one ended ignores that the rise must be strict.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(int i=0;i<n;++i)cin>>p[i].first>>p[i].second;
sort(p.begin(),p.end());
long long c=0,last=(long long)-4e18;
for(int i=0;i<n;++i){
 if(p[i].first>last){++c;last=p[i].second;}}
cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);
for(int i=0;i<n;++i)cin>>p[i].second>>p[i].first;
sort(p.begin(),p.end());
long long c=0,last=(long long)-4e18;
for(int i=0;i<n;++i){
 if(p[i].second>=last){++c;last=p[i].first;}}
cout<<c<<"\\n";`)],
  },
  "graph-count-paths-fixed-length-dag": {
    solution: cpp(`long long n,m,k;cin>>n>>m>>k;const long long M=1000000007;
vector<vector<int>>g(n);vector<int>indeg(n,0);
for(long long i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);++indeg[b];}
vector<int>order;order.reserve((size_t)n);vector<int>st;
for(int v=0;v<n;++v)if(indeg[v]==0)st.push_back(v);
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(--indeg[u]==0)st.push_back(u);}
vector<vector<long long>>dp((size_t)n,vector<long long>((size_t)k+1,0));
for(int v=0;v<n;++v)dp[v][0]=1;
for(size_t i=0;i<order.size();++i){int v=order[i];
 for(long long len=0;len<k;++len){
  if(!dp[v][len])continue;
  for(int u:g[v])dp[u][len+1]=(dp[u][len+1]+dp[v][len])%M;}}
long long total=0;
for(int v=0;v<n;++v)total=(total+dp[v][k])%M;
cout<<total<<"\\n";`),
    // Counting only the paths that start at the first vertex ignores that a path may begin anywhere; adding up every length rather than the one asked for counts the shorter paths as well.
    wrong: [cpp(`long long n,m,k;cin>>n>>m>>k;const long long M=1000000007;
vector<vector<int>>g(n);vector<int>indeg(n,0);
for(long long i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);++indeg[b];}
vector<int>order;order.reserve((size_t)n);vector<int>st;
for(int v=0;v<n;++v)if(indeg[v]==0)st.push_back(v);
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(--indeg[u]==0)st.push_back(u);}
vector<vector<long long>>dp((size_t)n,vector<long long>((size_t)k+1,0));
dp[0][0]=1;
for(size_t i=0;i<order.size();++i){int v=order[i];
 for(long long len=0;len<k;++len){
  if(!dp[v][len])continue;
  for(int u:g[v])dp[u][len+1]=(dp[u][len+1]+dp[v][len])%M;}}
long long total=0;
for(int v=0;v<n;++v)total=(total+dp[v][k])%M;
cout<<total<<"\\n";`), cpp(`long long n,m,k;cin>>n>>m>>k;const long long M=1000000007;
vector<vector<int>>g(n);vector<int>indeg(n,0);
for(long long i=0;i<m;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);++indeg[b];}
vector<int>order;order.reserve((size_t)n);vector<int>st;
for(int v=0;v<n;++v)if(indeg[v]==0)st.push_back(v);
while(!st.empty()){int v=st.back();st.pop_back();order.push_back(v);
 for(int u:g[v])if(--indeg[u]==0)st.push_back(u);}
vector<vector<long long>>dp((size_t)n,vector<long long>((size_t)k+1,0));
for(int v=0;v<n;++v)dp[v][0]=1;
for(size_t i=0;i<order.size();++i){int v=order[i];
 for(long long len=0;len<k;++len){
  if(!dp[v][len])continue;
  for(int u:g[v])dp[u][len+1]=(dp[u][len+1]+dp[v][len])%M;}}
long long total=0;
for(int v=0;v<n;++v)for(long long len=0;len<=k;++len)total=(total+dp[v][len])%M;
cout<<total<<"\\n";`)],
  },
  "dp-weighted-interval-schedule": {
    solution: cpp(`int n;cin>>n;vector<array<long long,3>>j(n);
for(int i=0;i<n;++i)cin>>j[i][1]>>j[i][0]>>j[i][2];
sort(j.begin(),j.end());
vector<long long>ends(n);
for(int i=0;i<n;++i)ends[i]=j[i][0];
vector<long long>dp(n+1,0);
for(int i=0;i<n;++i){
 long long start=j[i][1];
 int idx=(int)(upper_bound(ends.begin(),ends.begin()+i,start)-ends.begin());
 dp[i+1]=max(dp[i],dp[idx]+j[i][2]);}
cout<<dp[n]<<"\\n";`),
    // Taking the jobs by falling pay and skipping whatever clashes fixes each choice before the rest is known; counting as many jobs as will fit ignores that a single long job can pay more than several short ones.
    wrong: [cpp(`int n;cin>>n;vector<array<long long,3>>j(n);
for(int i=0;i<n;++i)cin>>j[i][1]>>j[i][2]>>j[i][0];
sort(j.rbegin(),j.rend());
vector<pair<long long,long long>>taken;
long long total=0;
for(int i=0;i<n;++i){
 long long s=j[i][1],e=j[i][2];
 bool ok=true;
 for(size_t t=0;t<taken.size();++t)
  if(s<taken[t].second&&taken[t].first<e)ok=false;
 if(!ok)continue;
 taken.push_back(make_pair(s,e));total+=j[i][0];}
cout<<total<<"\\n";`), cpp(`int n;cin>>n;vector<array<long long,3>>j(n);
for(int i=0;i<n;++i)cin>>j[i][1]>>j[i][0]>>j[i][2];
sort(j.begin(),j.end());
long long total=0,last=(long long)-4e18;
for(int i=0;i<n;++i){
 if(j[i][1]>=last){total+=j[i][2];last=j[i][0];}}
cout<<total<<"\\n";`)],
  },
  "adv-bitmask-min-cover-sets": {
    solution: cpp(`int n,m;cin>>n>>m;
vector<int>book(n,0);
for(int i=0;i<n;++i){int c;cin>>c;
 for(int t=0;t<c;++t){int x;cin>>x;book[i]|=1<<(x-1);}}
int full=(1<<m)-1;
const int INF=1000000000;
vector<int>dp(1<<m,INF);dp[0]=0;
for(int mask=0;mask<=full;++mask){
 if(dp[mask]>=INF)continue;
 for(int i=0;i<n;++i){
  int nm=mask|book[i];
  if(dp[mask]+1<dp[nm])dp[nm]=dp[mask]+1;}}
cout<<((dp[full]>=INF)?-1:dp[full])<<"\\n";`),
    // Repeatedly grabbing the book that adds the most uncovered topics is the classic greedy for this problem and is not always optimal; counting the books that cover anything new at all ignores that one book can replace several.
    wrong: [cpp(`int n,m;cin>>n>>m;
vector<int>book(n,0);
for(int i=0;i<n;++i){int c;cin>>c;
 for(int t=0;t<c;++t){int x;cin>>x;book[i]|=1<<(x-1);}}
int full=(1<<m)-1,mask=0,c=0;
while(mask!=full){
 int best=-1,gain=0;
 for(int i=0;i<n;++i){
  int g=__builtin_popcount(book[i]&~mask);
  if(g>gain){gain=g;best=i;}}
 if(best<0){cout<<"-1\\n";return 0;}
 mask|=book[best];++c;}
cout<<c<<"\\n";`), cpp(`int n,m;cin>>n>>m;
vector<int>book(n,0);
for(int i=0;i<n;++i){int c;cin>>c;
 for(int t=0;t<c;++t){int x;cin>>x;book[i]|=1<<(x-1);}}
int full=(1<<m)-1,mask=0,c=0;
for(int i=0;i<n;++i){
 if((book[i]&~mask)==0)continue;
 mask|=book[i];++c;}
cout<<((mask==full)?c:-1)<<"\\n";`)],
  },
  "adv-count-subarrays-sum-divisible": {
    solution: cpp(`long long n,k;cin>>n>>k;
vector<long long>cnt(k,0);
cnt[0]=1;long long pre=0,ans=0;
for(long long i=0;i<n;++i){long long x;cin>>x;
 pre=((pre+x)%k+k)%k;
 ans+=cnt[pre];++cnt[pre];}
cout<<ans<<"\\n";`),
    // Counting the elements that divide by k on their own misses every longer stretch that only adds up to a multiple; leaving out the empty prefix loses every stretch that starts at the first element.
    wrong: [cpp(`long long n,k;cin>>n>>k;
long long ans=0;
for(long long i=0;i<n;++i){long long x;cin>>x;
 if(((x%k)+k)%k==0)++ans;}
cout<<ans<<"\\n";`), cpp(`long long n,k;cin>>n>>k;
vector<long long>cnt(k,0);
long long pre=0,ans=0;
for(long long i=0;i<n;++i){long long x;cin>>x;
 pre=((pre+x)%k+k)%k;
 ans+=cnt[pre];++cnt[pre];}
cout<<ans<<"\\n";`)],
  },
  "array-running-max-differences": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long best=a[0],c=1;
for(int i=1;i<n;++i)if(a[i]>best){best=a[i];++c;}
cout<<c<<"\\n";`),
    // Comparing each element only with the one just before it calls a small rise a record even when a larger value already stood earlier; allowing an equal value to count contradicts the strict rise the statement asks for.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=1;
for(int i=1;i<n;++i)if(a[i]>a[i-1])++c;
cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long best=a[0],c=1;
for(int i=1;i<n;++i)if(a[i]>=best){best=a[i];++c;}
cout<<c<<"\\n";`)],
  },
  "math-count-trailing-zeros-power": {
    solution: cpp(`long long n;cin>>n;long long c=0;
while(n%2==0){n/=2;++c;}
cout<<c<<"\\n";`),
    // Counting the zeros in the whole binary writing counts the ones sitting between the digits as well; halving while the number merely stays above one keeps going past the last even step.
    wrong: [cpp(`long long n;cin>>n;long long c=0;
while(n>0){if(n%2==0)++c;n/=2;}
cout<<c<<"\\n";`), cpp(`long long n;cin>>n;long long c=0;
while(n>1){n/=2;++c;}
cout<<c<<"\\n";`)],
  },
  "str-most-frequent-word": {
    solution: cpp(`int n;cin>>n;map<string,long long>cnt;
for(int i=0;i<n;++i){string w;cin>>w;++cnt[w];}
string best;long long bc=-1;
for(map<string,long long>::iterator it=cnt.begin();it!=cnt.end();++it){
 if(it->second>bc){bc=it->second;best=it->first;}}
cout<<best<<"\\n";`),
    // Replacing the best word whenever a count merely ties keeps the last one seen instead of the alphabetically smaller; taking the first word to reach the highest count in input order depends on how the words happen to be listed.
    wrong: [cpp(`int n;cin>>n;map<string,long long>cnt;
for(int i=0;i<n;++i){string w;cin>>w;++cnt[w];}
string best;long long bc=-1;
for(map<string,long long>::iterator it=cnt.begin();it!=cnt.end();++it){
 if(it->second>=bc){bc=it->second;best=it->first;}}
cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<string>w(n);map<string,long long>cnt;
for(int i=0;i<n;++i){cin>>w[i];++cnt[w[i]];}
string best=w[0];long long bc=cnt[w[0]];
for(int i=1;i<n;++i)if(cnt[w[i]]>bc){bc=cnt[w[i]];best=w[i];}
cout<<best<<"\\n";`)],
  },
  "greedy-min-refills-to-reach": {
    solution: cpp(`long long n,d,k;cin>>n>>d>>k;
vector<long long>x(n);for(auto&v:x)cin>>v;
long long pos=0,stops=0;long long i=0;
while(pos+k<d){
 long long best=-1;
 while(i<n&&x[i]<=pos+k){best=x[i];++i;}
 if(best<0||best<=pos){cout<<"-1\\n";return 0;}
 pos=best;++stops;}
cout<<stops<<"\\n";`),
    // Filling up at the first station within range wastes the reach that a farther one would have given; counting how many stations lie on the road says nothing about how many of them must be used.
    wrong: [cpp(`long long n,d,k;cin>>n>>d>>k;
vector<long long>x(n);for(auto&v:x)cin>>v;
long long pos=0,stops=0;long long i=0;
while(pos+k<d){
 if(i>=n||x[i]>pos+k||x[i]<=pos){cout<<"-1\\n";return 0;}
 pos=x[i];++i;++stops;}
cout<<stops<<"\\n";`), cpp(`long long n,d,k;cin>>n>>d>>k;
vector<long long>x(n);for(auto&v:x)cin>>v;
if(k>=d){cout<<"0\\n";return 0;}
cout<<n<<"\\n";`)],
  },
  "two-pointers-count-triangles": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
long long total=0;
for(int k=n-1;k>=2;--k){
 int i=0,j=k-1;
 while(i<j){
  if(a[i]+a[j]>a[k]){total+=j-i;--j;}
  else ++i;}}
cout<<total<<"\\n";`),
    // Allowing the two smaller sides to merely equal the largest admits the flat triple the statement rules out; counting only the triples of neighbouring positions in the sorted array ignores every other combination.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
long long total=0;
for(int k=n-1;k>=2;--k){
 int i=0,j=k-1;
 while(i<j){
  if(a[i]+a[j]>=a[k]){total+=j-i;--j;}
  else ++i;}}
cout<<total<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
long long total=0;
for(int i=0;i+2<n;++i)if(a[i]+a[i+1]>a[i+2])++total;
cout<<total<<"\\n";`)],
  },
  "tree-count-leaves-per-depth-max": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n);
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);g[b].push_back(a);}
vector<int>dep(n,0);vector<char>seen(n,0);
vector<int>q;q.push_back(0);seen[0]=1;
for(size_t i=0;i<q.size();++i){int v=q[i];
 for(int u:g[v])if(!seen[u]){seen[u]=1;dep[u]=dep[v]+1;q.push_back(u);}}
vector<long long>cnt(n,0);
for(int v=0;v<n;++v)++cnt[dep[v]];
long long best=0;
for(int d=0;d<n;++d)if(cnt[d]>best)best=cnt[d];
cout<<best<<"\\n";`),
    // Reporting how many levels the tree has answers a different question than how crowded the busiest one is; counting the neighbours of the root is only the size of level 1 and misses every level below it.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n);
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);g[b].push_back(a);}
vector<int>dep(n,0);vector<char>seen(n,0);
vector<int>q;q.push_back(0);seen[0]=1;
for(size_t i=0;i<q.size();++i){int v=q[i];
 for(int u:g[v])if(!seen[u]){seen[u]=1;dep[u]=dep[v]+1;q.push_back(u);}}
int mx=0;
for(int v=0;v<n;++v)mx=max(mx,dep[v]);
cout<<(mx+1)<<"\\n";`), cpp(`int n;cin>>n;vector<vector<int>>g(n);
for(int i=0;i+1<n;++i){int a,b;cin>>a>>b;--a;--b;g[a].push_back(b);g[b].push_back(a);}
cout<<(long long)g[0].size()<<"\\n";`)],
  },
  "adv-min-adjacent-swaps-to-sort": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>s=a;sort(s.begin(),s.end());
s.erase(unique(s.begin(),s.end()),s.end());
int m=(int)s.size();
vector<long long>bit(m+2,0);
auto add=[&](int i){for(;i<=m;i+=i&(-i))++bit[i];};
auto sum=[&](int i){long long t=0;for(;i>0;i-=i&(-i))t+=bit[i];return t;};
long long inv=0,done=0;
for(int i=0;i<n;++i){
 int r=(int)(lower_bound(s.begin(),s.end(),a[i])-s.begin())+1;
 inv+=done-sum(r);
 add(r);++done;}
cout<<inv<<"\\n";`),
    // Counting the places where a value drops below its neighbour measures how often the order breaks, not how many swaps repair it; counting the pairs that are merely out of order without insisting on a strict drop charges for equal values that never need swapping.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
long long c=0;
for(int i=1;i<n;++i)if(a[i]<a[i-1])++c;
cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<long long>s=a;sort(s.begin(),s.end());
s.erase(unique(s.begin(),s.end()),s.end());
int m=(int)s.size();
vector<long long>bit(m+2,0);
auto add=[&](int i){for(;i<=m;i+=i&(-i))++bit[i];};
auto sum=[&](int i){long long t=0;for(;i>0;i-=i&(-i))t+=bit[i];return t;};
long long inv=0,done=0;
for(int i=0;i<n;++i){
 int r=(int)(lower_bound(s.begin(),s.end(),a[i])-s.begin())+1;
 inv+=done-sum(r-1);
 add(r);++done;}
cout<<inv<<"\\n";`)],
  },
  "adv-digit-dp-count-no-repeat": {
    solution: cpp(`auto count=[](long long N){
 if(N<=0)return 0LL;
 string s=to_string(N);int L=(int)s.size();
 vector<vector<array<long long,2>>>memo(L+1,vector<array<long long,2>>(11));
 vector<vector<array<char,2>>>vis(L+1,vector<array<char,2>>(11));
 for(int i=0;i<=L;++i)for(int p=0;p<11;++p){vis[i][p][0]=0;vis[i][p][1]=0;}
 function<long long(int,int,int,int)>go=[&](int pos,int prev,int tight,int started)->long long{
  if(pos==L)return started?1LL:0LL;
  if(!tight&&vis[pos][prev][started])return memo[pos][prev][started];
  int hi=tight?(s[pos]-'0'):9;
  long long total=0;
  for(int d=0;d<=hi;++d){
   int ns=started||(d>0);
   if(started&&d==prev)continue;
   int np=ns?d:10;
   total+=go(pos+1,np,(tight&&d==hi)?1:0,ns);}
  if(!tight){vis[pos][prev][started]=1;memo[pos][prev][started]=total;}
  return total;};
 return go(0,10,1,0);};
long long L,R;cin>>L>>R;
cout<<(count(R)-count(L-1))<<"\\n";`),
    // Counting up to R without removing the values below L answers a range that starts at one; subtracting the count up to L rather than up to the value below it drops the lower bound itself when it qualifies.
    wrong: [cpp(`auto count=[](long long N){
 if(N<=0)return 0LL;
 string s=to_string(N);int L=(int)s.size();
 vector<vector<array<long long,2>>>memo(L+1,vector<array<long long,2>>(11));
 vector<vector<array<char,2>>>vis(L+1,vector<array<char,2>>(11));
 for(int i=0;i<=L;++i)for(int p=0;p<11;++p){vis[i][p][0]=0;vis[i][p][1]=0;}
 function<long long(int,int,int,int)>go=[&](int pos,int prev,int tight,int started)->long long{
  if(pos==L)return started?1LL:0LL;
  if(!tight&&vis[pos][prev][started])return memo[pos][prev][started];
  int hi=tight?(s[pos]-'0'):9;
  long long total=0;
  for(int d=0;d<=hi;++d){
   int ns=started||(d>0);
   if(started&&d==prev)continue;
   int np=ns?d:10;
   total+=go(pos+1,np,(tight&&d==hi)?1:0,ns);}
  if(!tight){vis[pos][prev][started]=1;memo[pos][prev][started]=total;}
  return total;};
 return go(0,10,1,0);};
long long L,R;cin>>L>>R;
cout<<count(R)<<"\\n";`), cpp(`auto count=[](long long N){
 if(N<=0)return 0LL;
 string s=to_string(N);int L=(int)s.size();
 vector<vector<array<long long,2>>>memo(L+1,vector<array<long long,2>>(11));
 vector<vector<array<char,2>>>vis(L+1,vector<array<char,2>>(11));
 for(int i=0;i<=L;++i)for(int p=0;p<11;++p){vis[i][p][0]=0;vis[i][p][1]=0;}
 function<long long(int,int,int,int)>go=[&](int pos,int prev,int tight,int started)->long long{
  if(pos==L)return started?1LL:0LL;
  if(!tight&&vis[pos][prev][started])return memo[pos][prev][started];
  int hi=tight?(s[pos]-'0'):9;
  long long total=0;
  for(int d=0;d<=hi;++d){
   int ns=started||(d>0);
   if(started&&d==prev)continue;
   int np=ns?d:10;
   total+=go(pos+1,np,(tight&&d==hi)?1:0,ns);}
  if(!tight){vis[pos][prev][started]=1;memo[pos][prev][started]=total;}
  return total;};
 return go(0,10,1,0);};
long long L,R;cin>>L>>R;
cout<<(count(R)-count(L))<<"\\n";`)],
  },
  "array-count-above-average": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);long long s=0;for(auto&x:a){cin>>x;s+=x;}
long long c=0;for(auto x:a)if(x*n>s)++c;
cout<<c<<"\\n";`),
    // Dividing the sum by n in integers truncates toward zero, which moves the mean of a negative array upward; counting elements equal to the mean breaks the strict comparison.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);long long s=0;for(auto&x:a){cin>>x;s+=x;}
long long m=s/n,c=0;for(auto x:a)if(x>m)++c;
cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);long long s=0;for(auto&x:a){cin>>x;s+=x;}
long long c=0;for(auto x:a)if(x*n>=s)++c;
cout<<c<<"\\n";`)],
  },
  "matrix-max-line-sum": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>r(n,0),c(m,0);
for(int i=0;i<n;++i)for(int j=0;j<m;++j){long long x;cin>>x;r[i]+=x;c[j]+=x;}
long long best=r[0];for(auto x:r)best=max(best,x);for(auto x:c)best=max(best,x);
cout<<best<<"\\n";`),
    // Looking only at the rows misses a heavier column; starting the running maximum at zero answers 0 for a table whose every sum is negative.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>r(n,0);
for(int i=0;i<n;++i)for(int j=0;j<m;++j){long long x;cin>>x;r[i]+=x;}
long long best=r[0];for(auto x:r)best=max(best,x);
cout<<best<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<long long>r(n,0),c(m,0);
for(int i=0;i<n;++i)for(int j=0;j<m;++j){long long x;cin>>x;r[i]+=x;c[j]+=x;}
long long best=0;for(auto x:r)best=max(best,x);for(auto x:c)best=max(best,x);
cout<<best<<"\\n";`)],
  },
  "geo-quadrant-counts": {
    solution: cpp(`int n;cin>>n;long long q[4]={0,0,0,0};
for(int i=0;i<n;++i){long long x,y;cin>>x>>y;
 if(x>0&&y>0)++q[0];else if(x<0&&y>0)++q[1];else if(x<0&&y<0)++q[2];else if(x>0&&y<0)++q[3];}
cout<<q[0]<<" "<<q[1]<<" "<<q[2]<<" "<<q[3]<<"\\n";`),
    // Treating zero as positive drops the points on the axes into quadrants they do not belong to; numbering the quadrants clockwise swaps II and IV.
    wrong: [cpp(`int n;cin>>n;long long q[4]={0,0,0,0};
for(int i=0;i<n;++i){long long x,y;cin>>x>>y;
 if(x>=0&&y>=0)++q[0];else if(x<0&&y>=0)++q[1];else if(x<0&&y<0)++q[2];else ++q[3];}
cout<<q[0]<<" "<<q[1]<<" "<<q[2]<<" "<<q[3]<<"\\n";`), cpp(`int n;cin>>n;long long q[4]={0,0,0,0};
for(int i=0;i<n;++i){long long x,y;cin>>x>>y;
 if(x>0&&y>0)++q[0];else if(x>0&&y<0)++q[1];else if(x<0&&y<0)++q[2];else if(x<0&&y>0)++q[3];}
cout<<q[0]<<" "<<q[1]<<" "<<q[2]<<" "<<q[3]<<"\\n";`)],
  },
  "sort-min-total-waiting": {
    solution: cpp(`int n;cin>>n;vector<long long>t(n);for(auto&x:t)cin>>x;
sort(t.begin(),t.end());
long long before=0,total=0;for(auto x:t){total+=before;before+=x;}
cout<<total<<"\\n";`),
    // Serving in the given order ignores that the order is ours to choose; adding each customer's own service time sums completion times rather than waits.
    wrong: [cpp(`int n;cin>>n;vector<long long>t(n);for(auto&x:t)cin>>x;
long long before=0,total=0;for(auto x:t){total+=before;before+=x;}
cout<<total<<"\\n";`), cpp(`int n;cin>>n;vector<long long>t(n);for(auto&x:t)cin>>x;
sort(t.begin(),t.end());
long long before=0,total=0;for(auto x:t){before+=x;total+=before;}
cout<<total<<"\\n";`)],
  },
  "bs-count-in-range-queries": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
while(q--){long long l,r;cin>>l>>r;
 cout<<(upper_bound(a.begin(),a.end(),r)-lower_bound(a.begin(),a.end(),l))<<"\\n";}`),
    // Ending the count at lower_bound of r leaves out the elements equal to r; searching an array that was never sorted gives positions that mean nothing.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
sort(a.begin(),a.end());
while(q--){long long l,r;cin>>l>>r;
 cout<<(lower_bound(a.begin(),a.end(),r)-lower_bound(a.begin(),a.end(),l))<<"\\n";}`), cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
while(q--){long long l,r;cin>>l>>r;
 cout<<(upper_bound(a.begin(),a.end(),r)-lower_bound(a.begin(),a.end(),l))<<"\\n";}`)],
  },
  "tree-deepest-level-sum": {
    solution: cpp(`int n;cin>>n;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];
vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>d(n+1,-1);d[1]=0;queue<int>bfs;bfs.push(1);int deep=0;
while(!bfs.empty()){int u=bfs.front();bfs.pop();deep=max(deep,d[u]);for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;bfs.push(v);}}
long long s=0;for(int i=1;i<=n;++i)if(d[i]==deep)s+=val[i];
cout<<s<<"\\n";`),
    // Summing every leaf counts shallow leaves too; reading each edge as parent then child loses the vertices whose edge was written the other way round.
    wrong: [cpp(`int n;cin>>n;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];
vector<int>deg(n+1,0);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;++deg[u];++deg[v];}
long long s=0;if(n==1)s=val[1];else for(int i=2;i<=n;++i)if(deg[i]==1)s+=val[i];
cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];
vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);}
vector<int>d(n+1,-1);d[1]=0;queue<int>bfs;bfs.push(1);int deep=0;
while(!bfs.empty()){int u=bfs.front();bfs.pop();deep=max(deep,d[u]);for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;bfs.push(v);}}
long long s=0;for(int i=1;i<=n;++i)if(d[i]==deep)s+=val[i];
cout<<s<<"\\n";`)],
  },
  "bt-split-digits-bounded": {
    solution: cpp(`string s;long long K;cin>>s>>K;int n=s.size();
function<long long(int)>go=[&](int i)->long long{
 if(i==n)return 1;
 long long ways=0,v=0;
 for(int j=i;j<n;++j){
  if(j>i&&s[i]=='0')break;
  v=v*10+(s[j]-'0');
  if(v>K)break;
  ways+=go(j+1);}
 return ways;};
cout<<go(0)<<"\\n";`),
    // Letting a piece start with zero accepts 05 and 00; forbidding every piece that starts with zero also throws away the single 0 the statement allows.
    wrong: [cpp(`string s;long long K;cin>>s>>K;int n=s.size();
function<long long(int)>go=[&](int i)->long long{
 if(i==n)return 1;
 long long ways=0,v=0;
 for(int j=i;j<n;++j){
  v=v*10+(s[j]-'0');
  if(v>K)break;
  ways+=go(j+1);}
 return ways;};
cout<<go(0)<<"\\n";`), cpp(`string s;long long K;cin>>s>>K;int n=s.size();
function<long long(int)>go=[&](int i)->long long{
 if(i==n)return 1;
 if(s[i]=='0')return 0;
 long long ways=0,v=0;
 for(int j=i;j<n;++j){
  v=v*10+(s[j]-'0');
  if(v>K)break;
  ways+=go(j+1);}
 return ways;};
cout<<go(0)<<"\\n";`)],
  },
  "geo-count-axis-right-triangles": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);map<long long,long long>cx,cy;
for(auto&q:p){cin>>q.first>>q.second;++cx[q.first];++cy[q.second];}
long long total=0;for(auto&q:p)total+=(cx[q.first]-1)*(cy[q.second]-1);
cout<<total<<"\\n";`),
    // Multiplying the full column and row counts lets the corner pair with itself; halving the total treats each triangle as found twice when every one is found exactly once, at its right angle.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);map<long long,long long>cx,cy;
for(auto&q:p){cin>>q.first>>q.second;++cx[q.first];++cy[q.second];}
long long total=0;for(auto&q:p)total+=cx[q.first]*cy[q.second];
cout<<total<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);map<long long,long long>cx,cy;
for(auto&q:p){cin>>q.first>>q.second;++cx[q.first];++cy[q.second];}
long long total=0;for(auto&q:p)total+=(cx[q.first]-1)*(cy[q.second]-1);
cout<<total/2<<"\\n";`)],
  },
  "two-pointers-longest-spread-at-most-k": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
deque<int>mx,mn;int l=0,best=0;
for(int r=0;r<n;++r){
 while(!mx.empty()&&a[mx.back()]<=a[r])mx.pop_back();mx.push_back(r);
 while(!mn.empty()&&a[mn.back()]>=a[r])mn.pop_back();mn.push_back(r);
 while(a[mx.front()]-a[mn.front()]>k){++l;if(mx.front()<l)mx.pop_front();if(mn.front()<l)mn.pop_front();}
 best=max(best,r-l+1);}
cout<<best<<"\\n";`),
    // Checking only neighbouring pairs lets small steps add up to a spread far wider than k; a strict comparison rejects parts whose spread is exactly k.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
int best=1,cur=1;
for(int i=1;i<n;++i){if(llabs(a[i]-a[i-1])<=k)++cur;else cur=1;best=max(best,cur);}
cout<<best<<"\\n";`), cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
deque<int>mx,mn;int l=0,best=0;
for(int r=0;r<n;++r){
 while(!mx.empty()&&a[mx.back()]<=a[r])mx.pop_back();mx.push_back(r);
 while(!mn.empty()&&a[mn.back()]>=a[r])mn.pop_back();mn.push_back(r);
 while(a[mx.front()]-a[mn.front()]>=k&&l<r){++l;if(mx.front()<l)mx.pop_front();if(mn.front()<l)mn.pop_front();}
 best=max(best,r-l+1);}
cout<<best<<"\\n";`)],
  },
  "graph-min-edges-strongly-connected": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1),rg(n+1);vector<pair<int,int>>e(m);
for(auto&[u,v]:e){cin>>u>>v;g[u].push_back(v);rg[v].push_back(u);}
vector<int>order;vector<char>seen(n+1,0);
for(int s=1;s<=n;++s){if(seen[s])continue;
 vector<pair<int,int>>st;st.push_back(make_pair(s,0));seen[s]=1;
 while(!st.empty()){auto&[u,i]=st.back();
  if(i<(int)g[u].size()){int v=g[u][i++];if(!seen[v]){seen[v]=1;st.push_back(make_pair(v,0));}}
  else{order.push_back(u);st.pop_back();}}}
vector<int>comp(n+1,-1);int c=0;
for(int k=n-1;k>=0;--k){int s=order[k];if(comp[s]>=0)continue;
 vector<int>st;st.push_back(s);comp[s]=c;
 while(!st.empty()){int u=st.back();st.pop_back();for(int v:rg[u])if(comp[v]<0){comp[v]=c;st.push_back(v);}}
 ++c;}
if(c==1){cout<<0<<"\\n";return 0;}
vector<char>in(c,0),out(c,0);
for(auto&[u,v]:e)if(comp[u]!=comp[v]){out[comp[u]]=1;in[comp[v]]=1;}
int src=0,snk=0;for(int i=0;i<c;++i){if(!in[i])++src;if(!out[i])++snk;}
cout<<max(src,snk)<<"\\n";`),
    // Without the special case a network that is already one component reports one road instead of none; taking the smaller of the source and sink counts leaves some component with no way in or no way out.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1),rg(n+1);vector<pair<int,int>>e(m);
for(auto&[u,v]:e){cin>>u>>v;g[u].push_back(v);rg[v].push_back(u);}
vector<int>order;vector<char>seen(n+1,0);
for(int s=1;s<=n;++s){if(seen[s])continue;
 vector<pair<int,int>>st;st.push_back(make_pair(s,0));seen[s]=1;
 while(!st.empty()){auto&[u,i]=st.back();
  if(i<(int)g[u].size()){int v=g[u][i++];if(!seen[v]){seen[v]=1;st.push_back(make_pair(v,0));}}
  else{order.push_back(u);st.pop_back();}}}
vector<int>comp(n+1,-1);int c=0;
for(int k=n-1;k>=0;--k){int s=order[k];if(comp[s]>=0)continue;
 vector<int>st;st.push_back(s);comp[s]=c;
 while(!st.empty()){int u=st.back();st.pop_back();for(int v:rg[u])if(comp[v]<0){comp[v]=c;st.push_back(v);}}
 ++c;}
vector<char>in(c,0),out(c,0);
for(auto&[u,v]:e)if(comp[u]!=comp[v]){out[comp[u]]=1;in[comp[v]]=1;}
int src=0,snk=0;for(int i=0;i<c;++i){if(!in[i])++src;if(!out[i])++snk;}
cout<<max(src,snk)<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1),rg(n+1);vector<pair<int,int>>e(m);
for(auto&[u,v]:e){cin>>u>>v;g[u].push_back(v);rg[v].push_back(u);}
vector<int>order;vector<char>seen(n+1,0);
for(int s=1;s<=n;++s){if(seen[s])continue;
 vector<pair<int,int>>st;st.push_back(make_pair(s,0));seen[s]=1;
 while(!st.empty()){auto&[u,i]=st.back();
  if(i<(int)g[u].size()){int v=g[u][i++];if(!seen[v]){seen[v]=1;st.push_back(make_pair(v,0));}}
  else{order.push_back(u);st.pop_back();}}}
vector<int>comp(n+1,-1);int c=0;
for(int k=n-1;k>=0;--k){int s=order[k];if(comp[s]>=0)continue;
 vector<int>st;st.push_back(s);comp[s]=c;
 while(!st.empty()){int u=st.back();st.pop_back();for(int v:rg[u])if(comp[v]<0){comp[v]=c;st.push_back(v);}}
 ++c;}
if(c==1){cout<<0<<"\\n";return 0;}
vector<char>in(c,0),out(c,0);
for(auto&[u,v]:e)if(comp[u]!=comp[v]){out[comp[u]]=1;in[comp[v]]=1;}
int src=0,snk=0;for(int i=0;i<c;++i){if(!in[i])++src;if(!out[i])++snk;}
cout<<min(src,snk)<<"\\n";`)],
  },
  "str-alternating-case-check": {
    solution: cpp(`string s;cin>>s;bool ok=true;
for(size_t i=1;i<s.size();++i)if((bool)isupper((unsigned char)s[i])==(bool)isupper((unsigned char)s[i-1]))ok=false;
cout<<(ok?"YES":"NO")<<"\\n";`),
    // Insisting that the word open with a capital rejects alternating words that start in lowercase; checking the pairs two letters apart skips the pair between them.
    wrong: [cpp(`string s;cin>>s;bool ok=true;
for(size_t i=0;i<s.size();++i)if((bool)isupper((unsigned char)s[i])!=(i%2==0))ok=false;
cout<<(ok?"YES":"NO")<<"\\n";`), cpp(`string s;cin>>s;bool ok=true;
for(size_t i=1;i<s.size();i+=2)if((bool)isupper((unsigned char)s[i])==(bool)isupper((unsigned char)s[i-1]))ok=false;
cout<<(ok?"YES":"NO")<<"\\n";`)],
  },
  "math-count-digit-sum-divisible": {
    solution: cpp(`long long n,k;cin>>n>>k;long long c=0;
for(long long x=1;x<=n;++x){long long t=x,s=0;while(t){s+=t%10;t/=10;}if(s%k==0)++c;}
cout<<c<<"\\n";`),
    // Starting the loop at 0 counts zero, whose digit sum 0 divides by everything; testing the number instead of its digit sum answers a different question.
    wrong: [cpp(`long long n,k;cin>>n>>k;long long c=0;
for(long long x=0;x<=n;++x){long long t=x,s=0;while(t){s+=t%10;t/=10;}if(s%k==0)++c;}
cout<<c<<"\\n";`), cpp(`long long n,k;cin>>n>>k;long long c=0;
for(long long x=1;x<=n;++x)if(x%k==0)++c;
cout<<c<<"\\n";`)],
  },
  "greedy-max-content-children": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>g(n),s(m);for(auto&x:g)cin>>x;for(auto&x:s)cin>>x;
sort(g.begin(),g.end());sort(s.begin(),s.end());
int i=0,j=0;while(i<n&&j<m){if(s[j]>=g[i])++i;++j;}
cout<<i<<"\\n";`),
    // Sorting the children but not the biscuits walks the biscuits in an arbitrary order and passes over ones that would have fitted; demanding a strictly larger biscuit rejects the one that is exactly enough.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>g(n),s(m);for(auto&x:g)cin>>x;for(auto&x:s)cin>>x;
sort(g.begin(),g.end());
int i=0,j=0;while(i<n&&j<m){if(s[j]>=g[i])++i;++j;}
cout<<i<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<long long>g(n),s(m);for(auto&x:g)cin>>x;for(auto&x:s)cin>>x;
sort(g.begin(),g.end());sort(s.begin(),s.end());
int i=0,j=0;while(i<n&&j<m){if(s[j]>g[i])++i;++j;}
cout<<i<<"\\n";`)],
  },
  "stack-previous-smaller-index": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];
vector<int>st,res(n+1,0);
for(int i=1;i<=n;++i){while(!st.empty()&&a[st.back()]>=a[i])st.pop_back();res[i]=st.empty()?0:st.back();st.push_back(i);}
for(int i=1;i<=n;++i)cout<<res[i]<<(i==n?"\\n":" ");`),
    // Popping only strictly larger elements leaves equal ones on the stack and reports them as smaller; looking at the single element just before i misses a smaller one further back.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];
vector<int>st,res(n+1,0);
for(int i=1;i<=n;++i){while(!st.empty()&&a[st.back()]>a[i])st.pop_back();res[i]=st.empty()?0:st.back();st.push_back(i);}
for(int i=1;i<=n;++i)cout<<res[i]<<(i==n?"\\n":" ");`), cpp(`int n;cin>>n;vector<long long>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];
vector<int>res(n+1,0);
for(int i=2;i<=n;++i)res[i]=(a[i-1]<a[i])?i-1:0;
for(int i=1;i<=n;++i)cout<<res[i]<<(i==n?"\\n":" ");`)],
  },
  "grid-knight-shortest": {
    solution: cpp(`int n,m;cin>>n>>m;vector<string>b(n);for(auto&r:b)cin>>r;
int sr=0,sc=0,tr=0,tc=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j){if(b[i][j]=='S'){sr=i;sc=j;}if(b[i][j]=='T'){tr=i;tc=j;}}
int dr[8]={1,1,-1,-1,2,2,-2,-2},dc[8]={2,-2,2,-2,1,-1,1,-1};
vector<vector<int>>d(n,vector<int>(m,-1));d[sr][sc]=0;queue<pair<int,int>>q;q.push(make_pair(sr,sc));
while(!q.empty()){auto [r,c]=q.front();q.pop();
 for(int k=0;k<8;++k){int nr=r+dr[k],nc=c+dc[k];
  if(nr<0||nr>=n||nc<0||nc>=m||b[nr][nc]=='#'||d[nr][nc]>=0)continue;
  d[nr][nc]=d[r][c]+1;q.push(make_pair(nr,nc));}}
cout<<d[tr][tc]<<"\\n";`),
    // Forgetting the blocked squares lets the knight land on them; keeping only the moves that go down or right throws away the routes that have to double back.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<string>b(n);for(auto&r:b)cin>>r;
int sr=0,sc=0,tr=0,tc=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j){if(b[i][j]=='S'){sr=i;sc=j;}if(b[i][j]=='T'){tr=i;tc=j;}}
int dr[8]={1,1,-1,-1,2,2,-2,-2},dc[8]={2,-2,2,-2,1,-1,1,-1};
vector<vector<int>>d(n,vector<int>(m,-1));d[sr][sc]=0;queue<pair<int,int>>q;q.push(make_pair(sr,sc));
while(!q.empty()){auto [r,c]=q.front();q.pop();
 for(int k=0;k<8;++k){int nr=r+dr[k],nc=c+dc[k];
  if(nr<0||nr>=n||nc<0||nc>=m||d[nr][nc]>=0)continue;
  d[nr][nc]=d[r][c]+1;q.push(make_pair(nr,nc));}}
cout<<d[tr][tc]<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<string>b(n);for(auto&r:b)cin>>r;
int sr=0,sc=0,tr=0,tc=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j){if(b[i][j]=='S'){sr=i;sc=j;}if(b[i][j]=='T'){tr=i;tc=j;}}
int dr[4]={1,1,2,2},dc[4]={2,-2,1,-1};
vector<vector<int>>d(n,vector<int>(m,-1));d[sr][sc]=0;queue<pair<int,int>>q;q.push(make_pair(sr,sc));
while(!q.empty()){auto [r,c]=q.front();q.pop();
 for(int k=0;k<4;++k){int nr=r+dr[k],nc=c+dc[k];
  if(nr<0||nr>=n||nc<0||nc>=m||b[nr][nc]=='#'||d[nr][nc]>=0)continue;
  d[nr][nc]=d[r][c]+1;q.push(make_pair(nr,nc));}}
cout<<d[tr][tc]<<"\\n";`)],
  },
  "bt-brackets-with-fixed": {
    solution: cpp(`string s;cin>>s;int n=s.size();
function<long long(int,int)>go=[&](int i,int bal)->long long{
 if(bal<0||bal>n-i)return 0;
 if(i==n)return bal==0?1:0;
 long long r=0;
 if(s[i]!=')')r+=go(i+1,bal+1);
 if(s[i]!='(')r+=go(i+1,bal-1);
 return r;};
cout<<go(0,0)<<"\\n";`),
    // Checking only that the counts balance at the end accepts strings such as )( whose prefix goes negative; checking only the prefixes accepts strings left with brackets still open.
    wrong: [cpp(`string s;cin>>s;int n=s.size();
function<long long(int,int)>go=[&](int i,int bal)->long long{
 if(i==n)return bal==0?1:0;
 long long r=0;
 if(s[i]!=')')r+=go(i+1,bal+1);
 if(s[i]!='(')r+=go(i+1,bal-1);
 return r;};
cout<<go(0,0)<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();
function<long long(int,int)>go=[&](int i,int bal)->long long{
 if(bal<0)return 0;
 if(i==n)return 1;
 long long r=0;
 if(s[i]!=')')r+=go(i+1,bal+1);
 if(s[i]!='(')r+=go(i+1,bal-1);
 return r;};
cout<<go(0,0)<<"\\n";`)],
  },
  "dp-count-subseq-occurrences": {
    solution: cpp(`string s,t;cin>>s>>t;const long long M=1000000007LL;int m=t.size();
vector<long long>dp(m+1,0);dp[0]=1;
for(char c:s)for(int j=m;j>=1;--j)if(t[j-1]==c)dp[j]=(dp[j]+dp[j-1])%M;
cout<<dp[m]<<"\\n";`),
    // Walking j upward lets one character of s fill two positions of t in the same pass; counting only contiguous matches answers how often t appears as a substring.
    wrong: [cpp(`string s,t;cin>>s>>t;const long long M=1000000007LL;int m=t.size();
vector<long long>dp(m+1,0);dp[0]=1;
for(char c:s)for(int j=1;j<=m;++j)if(t[j-1]==c)dp[j]=(dp[j]+dp[j-1])%M;
cout<<dp[m]<<"\\n";`), cpp(`string s,t;cin>>s>>t;long long c=0;
for(size_t i=0;i+t.size()<=s.size();++i)if(s.compare(i,t.size(),t)==0)++c;
cout<<c<<"\\n";`)],
  },
  "bs-kth-smallest-pair-distance": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
auto atMost=[&](long long d){long long c=0;int l=0;for(int r=0;r<n;++r){while(a[r]-a[l]>d)++l;c+=r-l;}return c;};
long long lo=0,hi=a[n-1]-a[0];
while(lo<hi){long long mid=(lo+hi)/2;if(atMost(mid)>=k)hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`),
    // Counting the pairs strictly closer than d moves every boundary by one and lands one step above the answer; ranking only the gaps between neighbours in sorted order forgets the pairs that are further apart.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
auto below=[&](long long d){long long c=0;int l=0;for(int r=0;r<n;++r){while(a[r]-a[l]>=d&&l<r)++l;c+=r-l;}return c;};
long long lo=0,hi=a[n-1]-a[0];
while(lo<hi){long long mid=(lo+hi)/2;if(below(mid)>=k)hi=mid;else lo=mid+1;}
cout<<lo<<"\\n";`), cpp(`long long n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
vector<long long>g;for(int i=1;i<n;++i)g.push_back(a[i]-a[i-1]);sort(g.begin(),g.end());
cout<<g[min<long long>(k,g.size())-1]<<"\\n";`)],
  },
  "dp-merge-adjacent-min-cost": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n),p(n+1,0);for(int i=0;i<n;++i){cin>>a[i];p[i+1]=p[i]+a[i];}
vector<vector<long long>>dp(n,vector<long long>(n,0));
for(int len=2;len<=n;++len)for(int l=0;l+len-1<n;++l){int r=l+len-1;long long best=LLONG_MAX;
 for(int m=l;m<r;++m)best=min(best,dp[l][m]+dp[m+1][r]);dp[l][r]=best+p[r+1]-p[l];}
cout<<dp[0][n-1]<<"\\n";`),
    // Always merging the cheapest neighbouring pair is a local choice that the row punishes later; merging the two smallest piles anywhere ignores the rule that only neighbours may join.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long total=0;
while(a.size()>1){size_t b=0;for(size_t i=1;i+1<a.size();++i)if(a[i]+a[i+1]<a[b]+a[b+1])b=i;
 long long s=a[b]+a[b+1];total+=s;a[b]=s;a.erase(a.begin()+b+1);}
cout<<total<<"\\n";`), cpp(`int n;cin>>n;priority_queue<long long,vector<long long>,greater<long long>>h;for(int i=0;i<n;++i){long long x;cin>>x;h.push(x);}
long long total=0;while(h.size()>1){long long x=h.top();h.pop();long long y=h.top();h.pop();total+=x+y;h.push(x+y);}
cout<<total<<"\\n";`)],
  },
  "adv-count-pairs-xor-at-most": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<array<int,2>>ch(1,{0,0});vector<long long>cnt(1,0);
long long total=0;
for(auto x:a){
 int node=0;
 for(int b=29;b>=0&&node>=0;--b){int xb=(x>>b)&1,kb=(k>>b)&1;
  if(kb){int same=ch[node][xb];if(same)total+=cnt[same];node=ch[node][xb^1]?ch[node][xb^1]:-1;}
  else{node=ch[node][xb]?ch[node][xb]:-1;}}
 if(node>=0)total+=cnt[node];
 int cur=0;
 for(int b=29;b>=0;--b){int xb=(x>>b)&1;if(!ch[cur][xb]){ch[cur][xb]=ch.size();ch.push_back({0,0});cnt.push_back(0);}cur=ch[cur][xb];++cnt[cur];}
}
cout<<total<<"\\n";`),
    // Dropping the walk's final node counts the pairs whose XOR is strictly below k; inserting each number before querying it pairs every number with itself.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<array<int,2>>ch(1,{0,0});vector<long long>cnt(1,0);
long long total=0;
for(auto x:a){
 int node=0;
 for(int b=29;b>=0&&node>=0;--b){int xb=(x>>b)&1,kb=(k>>b)&1;
  if(kb){int same=ch[node][xb];if(same)total+=cnt[same];node=ch[node][xb^1]?ch[node][xb^1]:-1;}
  else{node=ch[node][xb]?ch[node][xb]:-1;}}
 int cur=0;
 for(int b=29;b>=0;--b){int xb=(x>>b)&1;if(!ch[cur][xb]){ch[cur][xb]=ch.size();ch.push_back({0,0});cnt.push_back(0);}cur=ch[cur][xb];++cnt[cur];}
}
cout<<total<<"\\n";`), cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;
vector<array<int,2>>ch(1,{0,0});vector<long long>cnt(1,0);
long long total=0;
for(auto x:a){
 int cur=0;
 for(int b=29;b>=0;--b){int xb=(x>>b)&1;if(!ch[cur][xb]){ch[cur][xb]=ch.size();ch.push_back({0,0});cnt.push_back(0);}cur=ch[cur][xb];++cnt[cur];}
 int node=0;
 for(int b=29;b>=0&&node>=0;--b){int xb=(x>>b)&1,kb=(k>>b)&1;
  if(kb){int same=ch[node][xb];if(same)total+=cnt[same];node=ch[node][xb^1]?ch[node][xb^1]:-1;}
  else{node=ch[node][xb]?ch[node][xb]:-1;}}
 if(node>=0)total+=cnt[node];
}
cout<<total<<"\\n";`)],
  },
  "math-flagstones-cover": {
    solution: cpp(`long long n,m,a;cin>>n>>m>>a;
cout<<((n+a-1)/a)*((m+a-1)/a)<<"\\n";`),
    // Dividing the area by a flagstone's area forgets that a flagstone cut off by an edge still counts whole; int arithmetic overflows at the largest square.
    wrong: [cpp(`long long n,m,a;cin>>n>>m>>a;
cout<<(n*m+a*a-1)/(a*a)<<"\\n";`), cpp(`int n,m,a;cin>>n>>m>>a;
cout<<((n+a-1)/a)*((m+a-1)/a)<<"\\n";`)],
  },
  "ring-road-errands": {
    solution: cpp(`long long n;int m;cin>>n>>m;long long cur=1,t=0;
for(int i=0;i<m;++i){long long a;cin>>a;t+=(a>=cur)?a-cur:n-cur+a;cur=a;}
cout<<t<<"\\n";`),
    // Taking (a − cur) mod n in C++ leaves negative steps negative; going a whole lap when the next errand is at the current house adds n minutes that are never walked.
    wrong: [cpp(`long long n;int m;cin>>n>>m;long long cur=1,t=0;
for(int i=0;i<m;++i){long long a;cin>>a;t+=(a-cur)%n;cur=a;}
cout<<t<<"\\n";`), cpp(`long long n;int m;cin>>n>>m;long long cur=1,t=0;
for(int i=0;i<m;++i){long long a;cin>>a;t+=(a>cur)?a-cur:n-cur+a;cur=a;}
cout<<t<<"\\n";`)],
  },
  "stairs-moves-multiple": {
    solution: cpp(`int t;cin>>t;while(t--){long long n,m;cin>>n>>m;long long lo=(n+1)/2;long long k=(lo+m-1)/m*m;
cout<<(k<=n?k:-1)<<"\\n";}`),
    // Starting from n/2 rounded down lets an odd n be climbed in too few moves; never printing -1 claims a number of moves that overshoots the staircase.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n,m;cin>>n>>m;long long lo=n/2;if(lo==0)lo=1;long long k=(lo+m-1)/m*m;
cout<<(k<=n?k:-1)<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n,m;cin>>n>>m;long long lo=(n+1)/2;long long k=(lo+m-1)/m*m;
cout<<k<<"\\n";}`)],
  },
  "str-traffic-light-wait": {
    solution: cpp(`int t;cin>>t;while(t--){int n;char c;string s;cin>>n>>c>>s;string d=s+s;int nxt=INT_MAX,best=0;
for(int i=2*n-1;i>=0;--i){if(d[i]=='g')nxt=i;if(i<n&&d[i]==c)best=max(best,nxt-i);}
cout<<best<<"\\n";}`),
    // Looking only forward to the end of the string misses the green that comes after the cycle wraps; taking the shortest wait answers a different question.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;char c;string s;cin>>n>>c>>s;int nxt=-1,best=0;
for(int i=n-1;i>=0;--i){if(s[i]=='g')nxt=i;if(s[i]==c&&nxt>=0)best=max(best,nxt-i);}
cout<<best<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;char c;string s;cin>>n>>c>>s;string d=s+s;int nxt=INT_MAX,best=INT_MAX;
for(int i=2*n-1;i>=0;--i){if(d[i]=='g')nxt=i;if(i<n&&d[i]==c)best=min(best,nxt-i);}
cout<<best<<"\\n";}`)],
  },
  "greedy-mice-and-cat": {
    solution: cpp(`int t;cin>>t;while(t--){long long n;int k;cin>>n>>k;vector<long long>d(k);for(auto&x:d){cin>>x;x=n-x;}
sort(d.begin(),d.end());long long s=0;int c=0;for(auto x:d){if(s+x<n){s+=x;++c;}else break;}
cout<<c<<"\\n";}`),
    // Letting the total reach n exactly saves a mouse the cat has already caught; moving the mice farthest from the hole first spends the time on the hardest ones.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n;int k;cin>>n>>k;vector<long long>d(k);for(auto&x:d){cin>>x;x=n-x;}
sort(d.begin(),d.end());long long s=0;int c=0;for(auto x:d){if(s+x<=n){s+=x;++c;}else break;}
cout<<c<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n;int k;cin>>n>>k;vector<long long>d(k);for(auto&x:d){cin>>x;x=n-x;}
sort(d.rbegin(),d.rend());long long s=0;int c=0;for(auto x:d){if(s+x<n){s+=x;++c;}else break;}
cout<<c<<"\\n";}`)],
  },
  "str-stripe-min-repaint": {
    solution: cpp(`int t;cin>>t;while(t--){int n,k;string s;cin>>n>>k>>s;int w=0,best;
for(int i=0;i<k;++i)w+=s[i]=='W';best=w;
for(int i=k;i<n;++i){w+=s[i]=='W';w-=s[i-k]=='W';best=min(best,w);}
cout<<best<<"\\n";}`),
    // Stopping the window one step early never looks at the last k cells; counting from the longest black run assumes the best stripe must contain it.
    wrong: [cpp(`int t;cin>>t;while(t--){int n,k;string s;cin>>n>>k>>s;int w=0,best;
for(int i=0;i<k;++i)w+=s[i]=='W';best=w;
for(int i=k;i<n-1;++i){w+=s[i]=='W';w-=s[i-k]=='W';best=min(best,w);}
cout<<best<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n,k;string s;cin>>n>>k>>s;int run=0,longest=0;
for(char c:s){run=(c=='B')?run+1:0;longest=max(longest,run);}
cout<<max(0,k-longest)<<"\\n";}`)],
  },
  "str-split-max-distinct": {
    solution: cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;vector<int>suf(n+1,0);int seen[26]={0},d=0;
for(int i=n-1;i>=0;--i){if(!seen[s[i]-'a']++)++d;suf[i]=d;}
int pre[26]={0},p=0,best=0;
for(int i=0;i+1<n;++i){if(!pre[s[i]-'a']++)++p;best=max(best,p+suf[i+1]);}
cout<<best<<"\\n";}`),
    // Skipping the last cut never tries a one-letter right part; cutting only in the middle gives one split of many.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;vector<int>suf(n+1,0);int seen[26]={0},d=0;
for(int i=n-1;i>=0;--i){if(!seen[s[i]-'a']++)++d;suf[i]=d;}
int pre[26]={0},p=0,best=0;
for(int i=0;i+2<n;++i){if(!pre[s[i]-'a']++)++p;best=max(best,p+suf[i+1]);}
if(n==2)best=2;cout<<best<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;int h=n/2;set<char>a(s.begin(),s.begin()+h),b(s.begin()+h,s.end());
cout<<a.size()+b.size()<<"\\n";}`)],
  },
  "split-pile-reach-m": {
    solution: cpp(`int t;cin>>t;while(t--){long long n,m;cin>>n>>m;bool ok=false;
long long p3=1;for(int i=0;!ok&&n%p3==0;++i,p3*=3){long long v=n/p3;
 for(int j=0;j<=i;++j,v*=2)if(v==m){ok=true;break;}}
cout<<(ok?"YES":"NO")<<"\\n";}`),
    // Following only the larger part loses every pile that needs a third first; demanding at least one split misses the case where the pile already has m stones.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n,m;cin>>n>>m;bool ok=false;
while(true){if(n==m){ok=true;break;}if(n<m||n%3)break;n=n/3*2;}
cout<<(ok?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;function<bool(long long,long long)>can=[&](long long n,long long m)->bool{
 if(n<m||n%3)return false;long long a=n/3,b=n/3*2;if(a==m||b==m)return true;return can(a,m)||can(b,m);};
while(t--){long long n,m;cin>>n>>m;cout<<(can(n,m)?"YES":"NO")<<"\\n";}`)],
  },
  "ski-cold-segments": {
    solution: cpp(`int t;cin>>t;while(t--){int n,k;long long q;cin>>n>>k>>q;long long ans=0,run=0;
for(int i=0;i<n;++i){long long a;cin>>a;run=(a<=q)?run+1:0;if(run>=k)ans+=run-k+1;}
cout<<ans<<"\\n";}`),
    // Counting only holidays of exactly k days misses the longer ones; a strict comparison with q throws away the days that are exactly q degrees.
    wrong: [cpp(`int t;cin>>t;while(t--){int n,k;long long q;cin>>n>>k>>q;long long ans=0,run=0;
for(int i=0;i<n;++i){long long a;cin>>a;run=(a<=q)?run+1:0;if(run>=k)ans++;}
cout<<ans<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n,k;long long q;cin>>n>>k>>q;long long ans=0,run=0;
for(int i=0;i<n;++i){long long a;cin>>a;run=(a<q)?run+1:0;if(run>=k)ans+=run-k+1;}
cout<<ans<<"\\n";}`)],
  },
  "greedy-block-deletion-score": {
    solution: cpp(`int t;cin>>t;while(t--){int n,a,b;string s;cin>>n>>a>>b>>s;int blocks=1;for(int i=1;i<n;++i)if(s[i]!=s[i-1])++blocks;
int ops=(b>=0)?n:blocks/2+1;cout<<n*a+ops*b<<"\\n";}`),
    // Deleting every block separately uses more operations than needed when b is negative; a single operation is impossible once the string holds both characters.
    wrong: [cpp(`int t;cin>>t;while(t--){int n,a,b;string s;cin>>n>>a>>b>>s;int blocks=1;for(int i=1;i<n;++i)if(s[i]!=s[i-1])++blocks;
int ops=(b>=0)?n:blocks;cout<<n*a+ops*b<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n,a,b;string s;cin>>n>>a>>b>>s;
int ops=(b>=0)?n:1;cout<<n*a+ops*b<<"\\n";}`)],
  },
  "sort-two-odd-classes-medians": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(2*n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
cout<<a[n]-a[n-1]<<"\\n";}`),
    // Comparing the smallest grade with the middle measures the spread, not two medians; splitting the sorted list into halves takes the halves' medians, which are not the best pair.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(2*n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
cout<<a[n]-a[0]<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(2*n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
cout<<a[n+(n-1)/2]-a[(n-1)/2]<<"\\n";}`)],
  },
  "grid-bishop-max-sum": {
    solution: cpp(`int t;cin>>t;while(t--){int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;
vector<long long>d1(n+m,0),d2(n+m,0);for(int i=0;i<n;++i)for(int j=0;j<m;++j){d1[i-j+m]+=a[i][j];d2[i+j]+=a[i][j];}
long long best=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)best=max(best,d1[i-j+m]+d2[i+j]-a[i][j]);
cout<<best<<"\\n";}`),
    // Adding the two diagonal sums counts the bishop's own cell twice; using only one diagonal direction misses half of what it attacks.
    wrong: [cpp(`int t;cin>>t;while(t--){int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;
vector<long long>d1(n+m,0),d2(n+m,0);for(int i=0;i<n;++i)for(int j=0;j<m;++j){d1[i-j+m]+=a[i][j];d2[i+j]+=a[i][j];}
long long best=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)best=max(best,d1[i-j+m]+d2[i+j]);
cout<<best<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;
vector<long long>d1(n+m,0);for(int i=0;i<n;++i)for(int j=0;j<m;++j)d1[i-j+m]+=a[i][j];
long long best=0;for(auto x:d1)best=max(best,x);cout<<best<<"\\n";}`)],
  },
  "math-coin-piles-empty": {
    solution: cpp(`int t;cin>>t;while(t--){long long a,b;cin>>a>>b;bool ok=(a+b)%3==0&&2*min(a,b)>=max(a,b);cout<<(ok?"YES":"NO")<<"\\n";}`),
    // Checking only that the total is a multiple of three lets one pile run dry while the other still has coins; checking only the balance forgets that every move takes three.
    wrong: [cpp(`int t;cin>>t;while(t--){long long a,b;cin>>a>>b;cout<<((a+b)%3==0?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long a,b;cin>>a>>b;cout<<(2*min(a,b)>=max(a,b)?"YES":"NO")<<"\\n";}`)],
  },
  "greedy-taxi-groups": {
    solution: cpp(`int n;cin>>n;long long c[5]={0};for(int i=0;i<n;++i){int s;cin>>s;c[s]++;}
long long taxis=c[4]+c[3];long long ones=max(0LL,c[1]-c[3]);
taxis+=c[2]/2;if(c[2]%2){taxis++;ones=max(0LL,ones-2);}
taxis+=(ones+3)/4;cout<<taxis<<"\\n";`),
    // Dividing the number of children by four splits groups between taxis; not putting single children beside the groups of three wastes a seat in every one of those taxis.
    wrong: [cpp(`int n;cin>>n;long long sum=0;for(int i=0;i<n;++i){int s;cin>>s;sum+=s;}cout<<(sum+3)/4<<"\\n";`), cpp(`int n;cin>>n;long long c[5]={0};for(int i=0;i<n;++i){int s;cin>>s;c[s]++;}
long long taxis=c[4]+c[3];long long ones=c[1];
taxis+=c[2]/2;if(c[2]%2){taxis++;ones=max(0LL,ones-2);}
taxis+=(ones+3)/4;cout<<taxis<<"\\n";`)],
  },
  "suffix-distinct-queries": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>a(n);for(auto&x:a)cin>>x;vector<int>suf(n+1,0);vector<char>seen(100001,0);
for(int i=n-1;i>=0;--i){suf[i]=suf[i+1]+(seen[a[i]]?0:1);seen[a[i]]=1;}
while(m--){int l;cin>>l;cout<<suf[l-1]<<"\\n";}`),
    // Counting the beginning of the array up to l answers the mirror question; starting one place late leaves out a_l itself.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>a(n);for(auto&x:a)cin>>x;vector<int>pre(n+1,0);vector<char>seen(100001,0);
for(int i=0;i<n;++i){pre[i+1]=pre[i]+(seen[a[i]]?0:1);seen[a[i]]=1;}
while(m--){int l;cin>>l;cout<<pre[l]<<"\\n";}`), cpp(`int n,m;cin>>n>>m;vector<int>a(n);for(auto&x:a)cin>>x;vector<int>suf(n+2,0);vector<char>seen(100001,0);
for(int i=n-1;i>=0;--i){suf[i]=suf[i+1]+(seen[a[i]]?0:1);seen[a[i]]=1;}
while(m--){int l;cin>>l;cout<<suf[l]<<"\\n";}`)],
  },
  "str-equal-neighbours-queries": {
    solution: cpp(`string s;cin>>s;int n=s.size();vector<int>p(n+1,0);for(int i=1;i<n;++i)p[i+1]=p[i]+(s[i]==s[i-1]);
int m;cin>>m;while(m--){int l,r;cin>>l>>r;cout<<p[r]-p[l]<<"\\n";}`),
    // Counting up to r instead of r − 1 adds the pair that sticks out of the piece; counting pairs by their right end shifts the window one place.
    wrong: [cpp(`string s;cin>>s;int n=s.size();
int m;cin>>m;while(m--){int l,r;cin>>l>>r;int c=0;for(int i=l;i<=r&&i<n;++i)c+=s[i-1]==s[i];cout<<c<<"\\n";}`), cpp(`string s;cin>>s;int n=s.size();
int m;cin>>m;while(m--){int l,r;cin>>l>>r;int c=0;for(int i=l;i<=r;++i)if(i>=2)c+=s[i-1]==s[i-2];cout<<c<<"\\n";}`)],
  },
  "math-shovels-and-swords": {
    solution: cpp(`int t;cin>>t;while(t--){long long a,b;cin>>a>>b;cout<<min({a,b,(a+b)/3})<<"\\n";}`),
    // Dividing all the materials by three forgets that every tool needs at least one of each; making as many shovels as possible first leaves diamonds that no longer have sticks to go with them.
    wrong: [cpp(`int t;cin>>t;while(t--){long long a,b;cin>>a>>b;cout<<(a+b)/3<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long a,b;cin>>a>>b;long long s=min(a/2,b);a-=2*s;b-=s;long long w=min(a,b/2);cout<<s+w<<"\\n";}`)],
  },
  "dp-long-jumps-score": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n),f(n+1,0);for(auto&x:a)cin>>x;long long best=0;
for(int i=n-1;i>=0;--i){long long j=i+a[i];f[i]=a[i]+(j<n?f[j]:0);best=max(best,f[i]);}
cout<<best<<"\\n";}`),
    // Always starting at the first position ignores that the start is ours to choose; taking the single largest number forgets that a start can jump more than once.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long s=0;
for(long long i=0;i<n;i+=a[i])s+=a[i];cout<<s<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;long long best=0;for(int i=0;i<n;++i){long long x;cin>>x;best=max(best,x);}cout<<best<<"\\n";}`)],
  },
  "math-sum-of-two-cubes": {
    solution: cpp(`int t;cin>>t;while(t--){long long x;cin>>x;bool ok=false;
for(long long a=1;a*a*a<x&&!ok;++a){long long r=x-a*a*a;long long b=llround(cbrt((double)r));
 for(long long c=max(1LL,b-1);c<=b+1;++c)if(c*c*c==r)ok=true;}
cout<<(ok?"YES":"NO")<<"\\n";}`),
    // Requiring two different numbers rejects 2 = 1 + 1; allowing b = 0 accepts every perfect cube.
    wrong: [cpp(`int t;cin>>t;while(t--){long long x;cin>>x;bool ok=false;
for(long long a=1;a*a*a<x&&!ok;++a){long long r=x-a*a*a;long long b=llround(cbrt((double)r));
 for(long long c=max(1LL,b-1);c<=b+1;++c)if(c*c*c==r&&c!=a)ok=true;}
cout<<(ok?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long x;cin>>x;bool ok=false;
for(long long a=1;a*a*a<=x&&!ok;++a){long long r=x-a*a*a;long long b=llround(cbrt((double)r));
 for(long long c=max(0LL,b-1);c<=b+1;++c)if(c*c*c==r)ok=true;}
cout<<(ok?"YES":"NO")<<"\\n";}`)],
  },
  "greedy-halve-to-permutation": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.rbegin(),a.rend());vector<char>used(n+1,0);bool ok=true;
for(auto v:a){while(v>n||(v>0&&used[v]))v/=2;if(v==0){ok=false;break;}used[v]=1;}
cout<<(ok?"YES":"NO")<<"\\n";}`),
    // Halving only while a value is above n gives up on a duplicate that one more halving would have placed; letting a value fall to zero and still counting it accepts arrays that never become a permutation.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.rbegin(),a.rend());vector<char>used(n+1,0);bool ok=true;
for(auto v:a){while(v>n)v/=2;if(v==0||used[v]){ok=false;break;}used[v]=1;}
cout<<(ok?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.rbegin(),a.rend());vector<char>used(n+1,0);
for(auto v:a){while(v>n||(v>0&&used[v]))v/=2;used[v]=1;}
cout<<"YES"<<"\\n";}`)],
  },
  "str-merge-two-digits-max": {
    solution: cpp(`int t;cin>>t;while(t--){string s;cin>>s;int n=s.size(),pos=-1;
for(int i=n-2;i>=0;--i)if((s[i]-'0')+(s[i+1]-'0')>=10){pos=i;break;}
if(pos<0)pos=0;int v=(s[pos]-'0')+(s[pos+1]-'0');
cout<<s.substr(0,pos)<<v<<s.substr(pos+2)<<"\\n";}`),
    // Merging the leftmost pair whose sum has two digits changes a more significant place than necessary; merging the rightmost pair when no sum reaches ten shortens the number at its least useful end.
    wrong: [cpp(`int t;cin>>t;while(t--){string s;cin>>s;int n=s.size(),pos=-1;
for(int i=0;i+1<n;++i)if((s[i]-'0')+(s[i+1]-'0')>=10){pos=i;break;}
if(pos<0)pos=0;int v=(s[pos]-'0')+(s[pos+1]-'0');
cout<<s.substr(0,pos)<<v<<s.substr(pos+2)<<"\\n";}`), cpp(`int t;cin>>t;while(t--){string s;cin>>s;int n=s.size(),pos=-1;
for(int i=n-2;i>=0;--i)if((s[i]-'0')+(s[i+1]-'0')>=10){pos=i;break;}
if(pos<0)pos=n-2;int v=(s[pos]-'0')+(s[pos+1]-'0');
cout<<s.substr(0,pos)<<v<<s.substr(pos+2)<<"\\n";}`)],
  },
  "str-who-took-the-painting": {
    solution: cpp(`int t;cin>>t;while(t--){string s;cin>>s;int n=s.size();int last1=0,first0=n-1;
for(int i=0;i<n;++i)if(s[i]=='1')last1=i;for(int i=n-1;i>=0;--i)if(s[i]=='0')first0=i;
cout<<first0-last1+1<<"\\n";}`),
    // Counting only the friends who answered ? leaves out the thief who lied with a 0 or a 1; clearing friends only up to the first 1 forgets that a later 1 proves the painting was still there.
    wrong: [cpp(`int t;cin>>t;while(t--){string s;cin>>s;cout<<count(s.begin(),s.end(),'?')<<"\\n";}`), cpp(`int t;cin>>t;while(t--){string s;cin>>s;int n=s.size();int first1=0,first0=n-1;
for(int i=n-1;i>=0;--i)if(s[i]=='1')first1=i;for(int i=n-1;i>=0;--i)if(s[i]=='0')first0=i;
cout<<first0-first1+1<<"\\n";}`)],
  },
  "bs-eat-candies-queries": {
    solution: cpp(`int t;cin>>t;while(t--){int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.rbegin(),a.rend());
for(int i=1;i<n;++i)a[i]+=a[i-1];
while(q--){long long x;cin>>x;auto it=lower_bound(a.begin(),a.end(),x);cout<<(it==a.end()?-1:(long long)(it-a.begin())+1)<<"\\n";}}`),
    // Searching for the first total that is strictly larger eats one candy too many when a total lands exactly on x; adding the candies from the least sweet means more of them are needed.
    wrong: [cpp(`int t;cin>>t;while(t--){int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.rbegin(),a.rend());
for(int i=1;i<n;++i)a[i]+=a[i-1];
while(q--){long long x;cin>>x;auto it=upper_bound(a.begin(),a.end(),x);cout<<(it==a.end()?-1:(long long)(it-a.begin())+1)<<"\\n";}}`), cpp(`int t;cin>>t;while(t--){int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
for(int i=1;i<n;++i)a[i]+=a[i-1];
while(q--){long long x;cin>>x;auto it=lower_bound(a.begin(),a.end(),x);cout<<(it==a.end()?-1:(long long)(it-a.begin())+1)<<"\\n";}}`)],
  },
  "str-glued-from-two": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<string>s(n);for(auto&x:s)cin>>x;unordered_set<string>have(s.begin(),s.end());string out(n,'0');
for(int i=0;i<n;++i)for(size_t c=1;c<s[i].size();++c)if(have.count(s[i].substr(0,c))&&have.count(s[i].substr(c))){out[i]='1';break;}
cout<<out<<"\\n";}`),
    // Demanding two different words rejects abab = ab + ab; trying only the cut in the middle misses abc = ab + c.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<string>s(n);for(auto&x:s)cin>>x;unordered_set<string>have(s.begin(),s.end());string out(n,'0');
for(int i=0;i<n;++i)for(size_t c=1;c<s[i].size();++c){string a=s[i].substr(0,c),b=s[i].substr(c);if(a!=b&&have.count(a)&&have.count(b)){out[i]='1';break;}}
cout<<out<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<string>s(n);for(auto&x:s)cin>>x;unordered_set<string>have(s.begin(),s.end());string out(n,'0');
for(int i=0;i<n;++i){size_t c=s[i].size()/2;if(c>0&&have.count(s[i].substr(0,c))&&have.count(s[i].substr(c)))out[i]='1';}
cout<<out<<"\\n";}`)],
  },
  "math-coprime-max-index-sum": {
    solution: cpp(`static int g[1001][1001];for(int x=1;x<=1000;++x)for(int y=1;y<=1000;++y)g[x][y]=__gcd(x,y);
int t;cin>>t;while(t--){int n;cin>>n;vector<int>last(1001,0);for(int i=1;i<=n;++i){int a;cin>>a;last[a]=i;}
vector<int>vals;for(int v=1;v<=1000;++v)if(last[v])vals.push_back(v);int best=-1;
for(int x:vals)for(int y:vals)if(g[x][y]==1)best=max(best,last[x]+last[y]);
cout<<best<<"\\n";}`),
    // Requiring two different positions misses a 1 paired with itself; remembering the first position of each value instead of the last throws away the larger indices.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>last(1001,0);for(int i=1;i<=n;++i){int a;cin>>a;last[a]=i;}int best=-1;
for(int x=1;x<=1000;++x)if(last[x])for(int y=1;y<=1000;++y)if(last[y]&&last[x]!=last[y]&&__gcd(x,y)==1)best=max(best,last[x]+last[y]);
cout<<best<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>first(1001,0);for(int i=1;i<=n;++i){int a;cin>>a;if(!first[a])first[a]=i;}int best=-1;
for(int x=1;x<=1000;++x)if(first[x])for(int y=1;y<=1000;++y)if(first[y]&&__gcd(x,y)==1)best=max(best,first[x]+first[y]);
cout<<best<<"\\n";}`)],
  },
  "sort-remove-mins-or-max": {
    solution: cpp(`int t;cin>>t;while(t--){int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());vector<long long>p(n+1,0);for(int i=0;i<n;++i)p[i+1]=p[i]+a[i];
long long best=0;for(int i=0;i<=k;++i)best=max(best,p[n-(k-i)]-p[2*i]);
cout<<best<<"\\n";}`),
    // Always deleting the two smallest can throw away more than one large element would; always deleting the largest is the mirror mistake.
    wrong: [cpp(`int t;cin>>t;while(t--){int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long s=0;for(int i=2*k;i<n;++i)s+=a[i];cout<<s<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long s=0;for(int i=0;i<n-k;++i)s+=a[i];cout<<s<<"\\n";}`)],
  },
  "bs-aquarium-height": {
    solution: cpp(`int t;cin>>t;while(t--){int n;long long x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;
long long lo=1,hi=3000000001LL;while(hi-lo>1){long long h=(lo+hi)/2;long long need=0;for(auto v:a){if(v<h)need+=h-v;if(need>x)break;}if(need<=x)lo=h;else hi=h;}
cout<<lo<<"\\n";}`),
    // Capping the search at 10^9 can never reach a wall higher than that; letting tall columns count as negative water lends water that does not exist.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;long long x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;
long long lo=1,hi=1000000001LL;while(hi-lo>1){long long h=(lo+hi)/2;long long need=0;for(auto v:a){if(v<h)need+=h-v;if(need>x)break;}if(need<=x)lo=h;else hi=h;}
cout<<lo<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;long long x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;
long long lo=1,hi=3000000001LL;while(hi-lo>1){long long h=(lo+hi)/2;long long need=0;for(auto v:a)need+=h-v;if(need<=x)lo=h;else hi=h;}
cout<<lo<<"\\n";}`)],
  },
  "greedy-binary-inversions-flip": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;vector<long long>zr(n+1,0);for(int i=n-1;i>=0;--i)zr[i]=zr[i+1]+(a[i]==0);
long long inv=0,ones=0,gain=0;for(int i=0;i<n;++i){if(a[i]==1)inv+=zr[i+1];
 long long z=zr[i+1];gain=max(gain,a[i]==0?z-ones:ones-z);if(a[i]==1)++ones;}
cout<<inv+gain<<"\\n";}`),
    // Insisting on one flip makes things worse when every flip loses inversions; trying only to turn 0s into 1s ignores the array that has no 0 at all.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;vector<long long>zr(n+1,0);for(int i=n-1;i>=0;--i)zr[i]=zr[i+1]+(a[i]==0);
long long inv=0,ones=0,gain=LLONG_MIN;for(int i=0;i<n;++i){if(a[i]==1)inv+=zr[i+1];
 long long z=zr[i+1];gain=max(gain,a[i]==0?z-ones:ones-z);if(a[i]==1)++ones;}
cout<<inv+gain<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;vector<long long>zr(n+1,0);for(int i=n-1;i>=0;--i)zr[i]=zr[i+1]+(a[i]==0);
long long inv=0,ones=0,gain=0;for(int i=0;i<n;++i){if(a[i]==1)inv+=zr[i+1];
 long long z=zr[i+1];if(a[i]==0)gain=max(gain,z-ones);if(a[i]==1)++ones;}
cout<<inv+gain<<"\\n";}`)],
  },
  "math-kth-not-divisible": {
    solution: cpp(`int t;cin>>t;while(t--){long long n,k;cin>>n>>k;cout<<k+(k-1)/(n-1)<<"\\n";}`),
    // Adding k/(n − 1) skips one number too many whenever k is a multiple of n − 1; a search capped at 10^9 cannot return the larger answers.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n,k;cin>>n>>k;cout<<k+k/(n-1)<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n,k;cin>>n>>k;long long lo=0,hi=1000000000;while(hi-lo>1){long long m=(lo+hi)/2;if(m-m/n>=k)hi=m;else lo=m;}cout<<hi<<"\\n";}`)],
  },
  "greedy-alternating-signs-max-sum": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long s=0;
for(int i=0;i<n;){int j=i;long long m=a[i];while(j<n&&(a[j]>0)==(a[i]>0)){m=max(m,a[j]);++j;}s+=m;i=j;}
cout<<s<<"\\n";}`),
    // Taking the first element of every block of equal signs keeps the length but not the best values; adding all the positive numbers drops the length requirement.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long s=0;
for(int i=0;i<n;){int j=i;while(j<n&&(a[j]>0)==(a[i]>0))++j;s+=a[i];i=j;}
cout<<s<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long s=0,mx=LLONG_MIN;bool pos=false;
for(auto x:a){if(x>0){s+=x;pos=true;}mx=max(mx,x);}cout<<(pos?s:mx)<<"\\n";}`)],
  },
  "two-pointers-erase-prefix-good": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;int i=n-1;
while(i>0&&a[i-1]>=a[i])--i;while(i>0&&a[i-1]<=a[i])--i;
cout<<i<<"\\n";}`),
    // Walking back only over the falling end stops before the rising part that can stay; strict comparisons stop at the first pair of equal values.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;int i=n-1;
while(i>0&&a[i-1]>=a[i])--i;
cout<<i<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;int i=n-1;
while(i>0&&a[i-1]>a[i])--i;while(i>0&&a[i-1]<a[i])--i;
cout<<i<<"\\n";}`)],
  },
  "math-and-not-less-than-xor": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;long long c[32]={0};for(int i=0;i<n;++i){long long a;cin>>a;c[63-__builtin_clzll(a)]++;}
long long s=0;for(int b=0;b<32;++b)s+=c[b]*(c[b]-1)/2;cout<<s<<"\\n";}`),
    // Counting only pairs of equal values misses 4 and 7; counting ordered pairs counts each pair twice.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;map<long long,long long>c;for(int i=0;i<n;++i){long long a;cin>>a;c[a]++;}
long long s=0;for(auto&p:c)s+=p.second*(p.second-1)/2;cout<<s<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;long long c[32]={0};for(int i=0;i<n;++i){long long a;cin>>a;c[63-__builtin_clzll(a)]++;}
long long s=0;for(int b=0;b<32;++b)s+=c[b]*(c[b]-1);cout<<s<<"\\n";}`)],
  },
  "greedy-even-odd-game": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.rbegin(),a.rend());long long d=0;
for(int i=0;i<n;++i){if(i%2==0&&a[i]%2==0)d+=a[i];if(i%2==1&&a[i]%2==1)d-=a[i];}
cout<<(d>0?"Alice":d<0?"Bob":"Tie")<<"\\n";}`),
    // Each player chasing only their own parity lets the other keep a large number; taking the elements in the order given forgets that a move may pick any element.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;multiset<long long>ev,od;for(int i=0;i<n;++i){long long x;cin>>x;(x%2?od:ev).insert(x);}long long A=0,B=0;
for(int i=0;i<n;++i){if(i%2==0){if(!ev.empty()){A+=*ev.rbegin();ev.erase(prev(ev.end()));}else od.erase(prev(od.end()));}
 else{if(!od.empty()){B+=*od.rbegin();od.erase(prev(od.end()));}else ev.erase(prev(ev.end()));}}
cout<<(A>B?"Alice":A<B?"Bob":"Tie")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long d=0;
for(int i=0;i<n;++i){if(i%2==0&&a[i]%2==0)d+=a[i];if(i%2==1&&a[i]%2==1)d-=a[i];}
cout<<(d>0?"Alice":d<0?"Bob":"Tie")<<"\\n";}`)],
  },
  "hash-same-differences": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>v(n);for(int i=0;i<n;++i){long long a;cin>>a;v[i]=a-i;}sort(v.begin(),v.end());long long s=0;
for(int i=0,j;i<n;i=j){j=i;while(j<n&&v[j]==v[i])++j;long long c=j-i;s+=c*(c-1)/2;}cout<<s<<"\\n";}`),
    // Grouping by a_i + i finds pairs whose values fall as the positions rise; counting each pair in both orders doubles the answer.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;map<long long,long long>c;long long s=0;for(int i=1;i<=n;++i){long long a;cin>>a;s+=c[a+i]++;}cout<<s<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;map<long long,long long>c;long long s=0;for(int i=1;i<=n;++i){long long a;cin>>a;s+=2*c[a-i]++;}cout<<s<<"\\n";}`)],
  },
  "math-product-equals-index-sum": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];long long s=0;
for(long long i=1;i<=n;++i)for(long long j=a[i]-i;j<=n;j+=a[i])if(j>i&&a[i]*a[j]==i+j)++s;
cout<<s<<"\\n";}`),
    // Letting i equal j counts a single element whose square is twice its position; trying only j = a_i − i misses the partners further along by multiples of a_i.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];long long s=0;
for(long long i=1;i<=n;++i)for(long long j=a[i]-i;j<=n;j+=a[i])if(j>=i&&a[i]*a[j]==i+j)++s;
cout<<s<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];long long s=0;
for(long long i=1;i<=n;++i){long long j=a[i]-i;if(j>i&&j<=n&&a[i]*a[j]==i+j)++s;}
cout<<s<<"\\n";}`)],
  },
  "bs-stairs-leg-length": {
    solution: cpp(`int t;cin>>t;while(t--){int n,q;cin>>n>>q;vector<long long>mx(n),ps(n);for(int i=0;i<n;++i){long long a;cin>>a;mx[i]=max(i?mx[i-1]:0,a);ps[i]=(i?ps[i-1]:0)+a;}
while(q--){long long k;cin>>k;int p=upper_bound(mx.begin(),mx.end(),k)-mx.begin();cout<<(p?ps[p-1]:0)<<"\\n";}}`),
    // Adding every step that is low enough, wherever it stands, climbs past a step the person could not get over; comparing the steps with k strictly refuses a step exactly k high.
    wrong: [cpp(`int t;cin>>t;while(t--){int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;
while(q--){long long k;cin>>k;long long s=0;for(auto x:a)if(x<=k)s+=x;cout<<s<<"\\n";}}`), cpp(`int t;cin>>t;while(t--){int n,q;cin>>n>>q;vector<long long>mx(n),ps(n);for(int i=0;i<n;++i){long long a;cin>>a;mx[i]=max(i?mx[i-1]:0,a);ps[i]=(i?ps[i-1]:0)+a;}
while(q--){long long k;cin>>k;int p=lower_bound(mx.begin(),mx.end(),k)-mx.begin();cout<<(p?ps[p-1]:0)<<"\\n";}}`)],
  },
  "tree-apples-leaf-pairs": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>order,par(n+1,0);order.reserve(n);order.push_back(1);par[1]=-1;for(size_t k=0;k<order.size();++k){int u=order[k];for(int v:g[u])if(v!=par[u]){par[v]=u;order.push_back(v);}}
vector<long long>lv(n+1,0);for(int k=n-1;k>=0;--k){int u=order[k];if(lv[u]==0)lv[u]=1;if(par[u]>0)lv[par[u]]+=lv[u];}
int q;cin>>q;while(q--){int x,y;cin>>x>>y;cout<<lv[x]*lv[y]<<"\\n";}}`),
    // Counting every vertex of the subtree instead of its leaves counts places where an apple cannot stop; calling a vertex of degree one a leaf makes a root with one child a leaf too.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>order,par(n+1,0);order.push_back(1);par[1]=-1;for(size_t k=0;k<order.size();++k){int u=order[k];for(int v:g[u])if(v!=par[u]){par[v]=u;order.push_back(v);}}
vector<long long>sz(n+1,1);for(int k=n-1;k>0;--k){int u=order[k];sz[par[u]]+=sz[u];}
int q;cin>>q;while(q--){int x,y;cin>>x>>y;cout<<sz[x]*sz[y]<<"\\n";}}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>order,par(n+1,0);order.push_back(1);par[1]=-1;for(size_t k=0;k<order.size();++k){int u=order[k];for(int v:g[u])if(v!=par[u]){par[v]=u;order.push_back(v);}}
vector<long long>lv(n+1,0);for(int k=n-1;k>=0;--k){int u=order[k];if(g[u].size()==1)lv[u]+=1;if(par[u]>0)lv[par[u]]+=lv[u];}
int q;cin>>q;while(q--){int x,y;cin>>x>>y;cout<<lv[x]*lv[y]<<"\\n";}}`)],
  },
  "bs-which-pile-label": {
    solution: cpp(`int n;cin>>n;vector<long long>p(n);for(int i=0;i<n;++i){cin>>p[i];if(i)p[i]+=p[i-1];}
int m;cin>>m;while(m--){long long q;cin>>q;cout<<(lower_bound(p.begin(),p.end(),q)-p.begin())+1<<"\\n";}`),
    // Searching for the first total strictly greater than the number sends the last worm of a pile to the next pile; searching the totals before each pile shifts every answer by one.
    wrong: [cpp(`int n;cin>>n;vector<long long>p(n);for(int i=0;i<n;++i){cin>>p[i];if(i)p[i]+=p[i-1];}
int m;cin>>m;while(m--){long long q;cin>>q;cout<<(upper_bound(p.begin(),p.end(),q)-p.begin())+1<<"\\n";}`), cpp(`int n;cin>>n;vector<long long>p(n+1,0);for(int i=0;i<n;++i){long long a;cin>>a;p[i+1]=p[i]+a;}
int m;cin>>m;while(m--){long long q;cin>>q;cout<<(lower_bound(p.begin(),p.end(),q)-p.begin())+1<<"\\n";}`)],
  },
  "sort-lanterns-min-radius": {
    solution: cpp(`int n;long long l;cin>>n>>l;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
long long X=max(2*a[0],2*(l-a[n-1]));for(int i=1;i<n;++i)X=max(X,a[i]-a[i-1]);
cout<<X/2<<"."<<(X%2?5:0)<<"\\n";`),
    // Looking only at the gaps between lanterns leaves the ends of the street dark; halving the distance to an end treats the street as if it went on past it.
    wrong: [cpp(`int n;long long l;cin>>n>>l;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
long long X=0;for(int i=1;i<n;++i)X=max(X,a[i]-a[i-1]);
cout<<X/2<<"."<<(X%2?5:0)<<"\\n";`), cpp(`int n;long long l;cin>>n>>l;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
long long X=max(a[0],l-a[n-1]);for(int i=1;i<n;++i)X=max(X,a[i]-a[i-1]);
cout<<X/2<<"."<<(X%2?5:0)<<"\\n";`)],
  },
  "str-remove-two-adjacent-distinct": {
    solution: cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;int c=n-1;for(int i=0;i+2<n;++i)if(s[i]==s[i+2])--c;cout<<c<<"\\n";}`),
    // Comparing each letter with its neighbour instead of the letter two places on misses why two deletions give the same string; assuming every deletion gives a new string counts the same string several times.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;int c=n-1;for(int i=0;i+1<n;++i)if(s[i]==s[i+1])--c;cout<<c<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;cout<<n-1<<"\\n";}`)],
  },
  "str-flip-balanced-prefix": {
    solution: cpp(`int t;cin>>t;while(t--){int n;string a,b;cin>>n>>a>>b;vector<int>bal(n,0);int z=0,o=0;for(int i=0;i<n;++i){(a[i]=='0'?z:o)++;bal[i]=(z==o);}
bool ok=true;int f=0;for(int i=n-1;i>=0;--i){char c=a[i];if(f)c=c=='0'?'1':'0';if(c!=b[i]){if(!bal[i]){ok=false;break;}f^=1;}}
cout<<(ok?"YES":"NO")<<"\\n";}`),
    // Ignoring the balance rule lets any prefix be inverted; comparing a with b without remembering the inversions already made treats each position as untouched.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;string a,b;cin>>n>>a>>b;cout<<"YES"<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;string a,b;cin>>n>>a>>b;vector<int>bal(n,0);int z=0,o=0;for(int i=0;i<n;++i){(a[i]=='0'?z:o)++;bal[i]=(z==o);}
bool ok=true;for(int i=n-1;i>=0;--i){if(a[i]!=b[i]&&!bal[i]){ok=false;break;}}
cout<<(ok?"YES":"NO")<<"\\n";}`)],
  },
  "greedy-consecutive-doll-sets": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;map<long long,long long>c;for(int i=0;i<n;++i){long long a;cin>>a;c[a]++;}
long long s=0;for(auto&[v,k]:c){auto it=c.find(v-1);long long prev=it==c.end()?0:it->second;s+=max(0LL,k-prev);}
cout<<s<<"\\n";}`),
    // Counting runs of consecutive sizes ignores that equal dolls need different sets; taking the largest multiplicity forgets that a gap in the sizes starts new sets.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;set<long long>c;for(int i=0;i<n;++i){long long a;cin>>a;c.insert(a);}
long long s=0;for(auto v:c)if(!c.count(v-1))++s;cout<<s<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;map<long long,long long>c;long long m=0;for(int i=0;i<n;++i){long long a;cin>>a;m=max(m,++c[a]);}cout<<m<<"\\n";}`)],
  },
  "tree-max-root-depths": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>a(n),d(n);for(auto&x:a)cin>>x;
function<void(int,int,int)>go=[&](int l,int r,int dep){if(l>r)return;int m=l;for(int i=l;i<=r;++i)if(a[i]>a[m])m=i;d[m]=dep;go(l,m-1,dep+1);go(m+1,r,dep+1);};
go(0,n-1,0);for(int i=0;i<n;++i)cout<<d[i]<<(i+1<n?' ':'\\n');}`),
    // Building the tree around the smallest element instead of the largest gives a different tree; numbering depths from 1 puts every vertex one level too deep.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>a(n),d(n);for(auto&x:a)cin>>x;
function<void(int,int,int)>go=[&](int l,int r,int dep){if(l>r)return;int m=l;for(int i=l;i<=r;++i)if(a[i]<a[m])m=i;d[m]=dep;go(l,m-1,dep+1);go(m+1,r,dep+1);};
go(0,n-1,0);for(int i=0;i<n;++i)cout<<d[i]<<(i+1<n?' ':'\\n');}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>a(n),d(n);for(auto&x:a)cin>>x;
function<void(int,int,int)>go=[&](int l,int r,int dep){if(l>r)return;int m=l;for(int i=l;i<=r;++i)if(a[i]>a[m])m=i;d[m]=dep;go(l,m-1,dep+1);go(m+1,r,dep+1);};
go(0,n-1,1);for(int i=0;i<n;++i)cout<<d[i]<<(i+1<n?' ':'\\n');}`)],
  },
  "math-sum-of-digit-sums": {
    solution: cpp(`static long long p[200001];for(int x=1;x<=200000;++x){int s=0,y=x;while(y){s+=y%10;y/=10;}p[x]=p[x-1]+s;}
int t;cin>>t;while(t--){int n;cin>>n;cout<<p[n]<<"\\n";}`),
    // Stopping the prefix one short leaves n itself out; replacing each number by its digital root shrinks the sums of numbers like 99.
    wrong: [cpp(`static long long p[200001];for(int x=1;x<=200000;++x){int s=0,y=x;while(y){s+=y%10;y/=10;}p[x]=p[x-1]+s;}
int t;cin>>t;while(t--){int n;cin>>n;cout<<p[n-1]<<"\\n";}`), cpp(`static long long p[200001];for(int x=1;x<=200000;++x){p[x]=p[x-1]+1+(x-1)%9;}
int t;cin>>t;while(t--){int n;cin>>n;cout<<p[n]<<"\\n";}`)],
  },
  "sort-reverse-one-segment": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>b=a;sort(b.begin(),b.end());
int l=0;while(l<n&&a[l]==b[l])++l;if(l==n){cout<<"YES\\n1 1\\n";return 0;}
int r=n-1;while(a[r]==b[r])--r;reverse(a.begin()+l,a.begin()+r+1);
if(a==b)cout<<"YES\\n"<<l+1<<" "<<r+1<<"\\n";else cout<<"NO\\n";`),
    // Refusing an array that is already sorted forgets that a one-element segment may be reversed; reversing the first falling run without checking the rest accepts arrays that stay unsorted.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>b=a;sort(b.begin(),b.end());
int l=0;while(l<n&&a[l]==b[l])++l;if(l==n){cout<<"NO\\n";return 0;}
int r=n-1;while(a[r]==b[r])--r;reverse(a.begin()+l,a.begin()+r+1);
if(a==b)cout<<"YES\\n"<<l+1<<" "<<r+1<<"\\n";else cout<<"NO\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
int l=0;while(l+1<n&&a[l]<a[l+1])++l;if(l+1>=n){cout<<"YES\\n1 1\\n";return 0;}
int r=l;while(r+1<n&&a[r]>a[r+1])++r;cout<<"YES\\n"<<l+1<<" "<<r+1<<"\\n";`)],
  },
  "dp-ribbon-max-pieces": {
    solution: cpp(`int n,a,b,c;cin>>n>>a>>b>>c;vector<int>d(n+1,-1);d[0]=0;
for(int i=1;i<=n;++i)for(int x:{a,b,c})if(i>=x&&d[i-x]>=0)d[i]=max(d[i],d[i-x]+1);
cout<<d[n]<<"\\n";`),
    // Treating a length that cannot be cut as zero pieces lets the ribbon be cut with something left over; forgetting the third length loses every cutting that needs it.
    wrong: [cpp(`int n,a,b,c;cin>>n>>a>>b>>c;vector<int>d(n+1,0);
for(int i=1;i<=n;++i)for(int x:{a,b,c})if(i>=x)d[i]=max(d[i],d[i-x]+1);
cout<<d[n]<<"\\n";`), cpp(`int n,a,b,c;cin>>n>>a>>b>>c;vector<int>d(n+1,-1);d[0]=0;
for(int i=1;i<=n;++i)for(int x:{a,b})if(i>=x&&d[i-x]>=0)d[i]=max(d[i],d[i-x]+1);
cout<<d[n]<<"\\n";`)],
  },
  "str-make-power-of-two": {
    solution: cpp(`vector<string>pw;for(int e=0;e<=62;++e)pw.push_back(to_string(1LL<<e));
int t;cin>>t;while(t--){string s;cin>>s;int best=INT_MAX;
for(auto&p:pw){size_t k=0;for(char c:s)if(k<p.size()&&c==p[k])++k;best=min(best,(int)(s.size()-k+p.size()-k));}
cout<<best<<"\\n";}`),
    // Stopping at 2^30 never considers the larger powers some numbers are one digit away from; insisting that a whole power appear inside n ignores that digits can be added at the end.
    wrong: [cpp(`vector<string>pw;for(int e=0;e<=30;++e)pw.push_back(to_string(1LL<<e));
int t;cin>>t;while(t--){string s;cin>>s;int best=INT_MAX;
for(auto&p:pw){size_t k=0;for(char c:s)if(k<p.size()&&c==p[k])++k;best=min(best,(int)(s.size()-k+p.size()-k));}
cout<<best<<"\\n";}`), cpp(`vector<string>pw;for(int e=0;e<=62;++e)pw.push_back(to_string(1LL<<e));
int t;cin>>t;while(t--){string s;cin>>s;int best=s.size()+1;
for(auto&p:pw){size_t k=0;for(char c:s)if(k<p.size()&&c==p[k])++k;if(k==p.size())best=min(best,(int)(s.size()-k));}
cout<<best<<"\\n";}`)],
  },
  "math-number-spiral-cell": {
    solution: cpp(`int t;cin>>t;while(t--){long long y,x;cin>>y>>x;long long z=max(y,x),v;
if(z%2==0)v=(x==z)?(z-1)*(z-1)+y:z*z-x+1;else v=(y==z)?(z-1)*(z-1)+x:z*z-y+1;
cout<<v<<"\\n";}`),
    // Swapping the odd and even layers walks every layer the wrong way round; int arithmetic overflows long before row 10^9.
    wrong: [cpp(`int t;cin>>t;while(t--){long long y,x;cin>>y>>x;long long z=max(y,x),v;
if(z%2==1)v=(x==z)?(z-1)*(z-1)+y:z*z-x+1;else v=(y==z)?(z-1)*(z-1)+x:z*z-y+1;
cout<<v<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int y,x;cin>>y>>x;int z=max(y,x),v;
if(z%2==0)v=(x==z)?(z-1)*(z-1)+y:z*z-x+1;else v=(y==z)?(z-1)*(z-1)+x:z*z-y+1;
cout<<v<<"\\n";}`)],
  },
  "tree-bipartite-extra-edges": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>col(n+1,-1);col[1]=0;vector<int>st={1};long long c0=0,c1=0;
while(!st.empty()){int u=st.back();st.pop_back();(col[u]?c1:c0)++;for(int v:g[u])if(col[v]<0){col[v]=col[u]^1;st.push_back(v);}}
cout<<c0*c1-(n-1)<<"\\n";`),
    // Counting every edge the two groups allow forgets that the tree's own edges are already there; counting every missing edge of the whole graph breaks the two groups.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>col(n+1,-1);col[1]=0;vector<int>st={1};long long c0=0,c1=0;
while(!st.empty()){int u=st.back();st.pop_back();(col[u]?c1:c0)++;for(int v:g[u])if(col[v]<0){col[v]=col[u]^1;st.push_back(v);}}
cout<<c0*c1<<"\\n";`), cpp(`long long n;cin>>n;cout<<n*(n-1)/2-(n-1)<<"\\n";`)],
  },
  "two-pointers-divisible-heights-window": {
    solution: cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;vector<long long>a(n),h(n);for(auto&x:a)cin>>x;for(auto&x:h)cin>>x;
int best=0,l=0;long long s=0;for(int r=0;r<n;++r){if(r>0&&h[r-1]%h[r]!=0){l=r;s=0;}s+=a[r];while(s>k){s-=a[l];++l;}best=max(best,r-l+1);}
cout<<best<<"\\n";}`),
    // Ignoring the heights treats every row of trees as one long stretch; testing whether the next height divides by the current one checks the condition backwards.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;vector<long long>a(n),h(n);for(auto&x:a)cin>>x;for(auto&x:h)cin>>x;
int best=0,l=0;long long s=0;for(int r=0;r<n;++r){s+=a[r];while(s>k){s-=a[l];++l;}best=max(best,r-l+1);}
cout<<best<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;vector<long long>a(n),h(n);for(auto&x:a)cin>>x;for(auto&x:h)cin>>x;
int best=0,l=0;long long s=0;for(int r=0;r<n;++r){if(r>0&&h[r]%h[r-1]!=0){l=r;s=0;}s+=a[r];while(s>k){s-=a[l];++l;}best=max(best,r-l+1);}
cout<<best<<"\\n";}`)],
  },
  "greedy-remove-unequal-pairs": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;map<long long,int>c;int mx=0;for(int i=0;i<n;++i){long long a;cin>>a;mx=max(mx,++c[a]);}
cout<<max(n%2,2*mx-n)<<"\\n";}`),
    // Looking only at how far the commonest value outnumbers the rest forgets that an odd count always leaves one; looking only at the parity forgets that equal values cannot cancel each other.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;map<long long,int>c;int mx=0;for(int i=0;i<n;++i){long long a;cin>>a;mx=max(mx,++c[a]);}
cout<<max(0,2*mx-n)<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;for(int i=0;i<n;++i){long long a;cin>>a;}cout<<n%2<<"\\n";}`)],
  },
  "math-sum-of-repunits": {
    solution: cpp(`int t;cin>>t;while(t--){long long x;cin>>x;bool ok=false;for(int b=0;b<=10&&111LL*b<=x;++b)if((x-111LL*b)%11==0)ok=true;cout<<(ok?"YES":"NO")<<"\\n";}`),
    // Checking only multiples of 11 or of 111 alone misses mixtures like 144; trying fewer than eleven copies of 111 misses the numbers that need ten of them.
    wrong: [cpp(`int t;cin>>t;while(t--){long long x;cin>>x;cout<<((x%11==0||x%111==0)?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long x;cin>>x;bool ok=false;for(int b=0;b<=9&&111LL*b<=x;++b)if((x-111LL*b)%11==0)ok=true;cout<<(ok?"YES":"NO")<<"\\n";}`)],
  },
  "ds-lr-product-remainders": {
    solution: cpp(`int t;cin>>t;while(t--){int n;long long m;cin>>n>>m;vector<long long>a(n);for(auto&x:a)cin>>x;string s;cin>>s;
vector<int>ord;int l=0,r=n-1;for(char c:s){if(c=='L')ord.push_back(l++);else ord.push_back(r--);}
vector<long long>ans(n);long long p=1%m;for(int i=n-1;i>=0;--i){p=p*(a[ord[i]]%m)%m;ans[i]=p;}
for(int i=0;i<n;++i)cout<<ans[i]<<(i+1<n?' ':'\\n');}`),
    // Dividing the running product by the removed element is not allowed modulo m — the remainder has already lost what it would need; printing after each removal instead of before shifts every answer by one command.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;long long m;cin>>n>>m;vector<long long>a(n);for(auto&x:a)cin>>x;string s;cin>>s;
long long p=1%m;for(auto x:a)p=p*(x%m)%m;int l=0,r=n-1;
for(int i=0;i<n;++i){cout<<p<<(i+1<n?' ':'\\n');long long x=(s[i]=='L')?a[l++]:a[r--];p=(p/x)%m;}}`), cpp(`int t;cin>>t;while(t--){int n;long long m;cin>>n>>m;vector<long long>a(n);for(auto&x:a)cin>>x;string s;cin>>s;
vector<int>ord;int l=0,r=n-1;for(char c:s){if(c=='L')ord.push_back(l++);else ord.push_back(r--);}
vector<long long>ans(n);long long p=1%m;for(int i=n-1;i>=0;--i){ans[i]=p;p=p*(a[ord[i]]%m)%m;}
for(int i=0;i<n;++i)cout<<ans[i]<<(i+1<n?' ':'\\n');}`)],
  },
  "sort-allowed-adjacent-swaps": {
    solution: cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;string s;cin>>s;int mx=0;bool ok=true;
for(int i=0;i<n-1;++i){mx=max(mx,a[i]);if(s[i]=='0'&&mx!=i+1)ok=false;}
cout<<(ok?"YES":"NO")<<"\\n";`),
    // Comparing only the two elements on either side of a forbidden swap misses a large value stranded further left; a single bubbling pass is one swap per pair, not as many as wanted.
    wrong: [cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;string s;cin>>s;bool ok=true;
for(int i=0;i<n-1;++i)if(s[i]=='0'&&a[i]>a[i+1])ok=false;
cout<<(ok?"YES":"NO")<<"\\n";`), cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;string s;cin>>s;
for(int i=0;i<n-1;++i)if(s[i]=='1'&&a[i]>a[i+1])swap(a[i],a[i+1]);
cout<<(is_sorted(a.begin(),a.end())?"YES":"NO")<<"\\n";`)],
  },
  "ds-operations-applied-by-queries": {
    solution: cpp(`int n,m,k;cin>>n>>m>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<int>l(m),r(m);vector<long long>d(m);for(int i=0;i<m;++i)cin>>l[i]>>r[i]>>d[i];
vector<long long>cnt(m+1,0);for(int i=0;i<k;++i){int x,y;cin>>x>>y;cnt[x-1]++;cnt[y]--;}
vector<long long>add(n+1,0);long long c=0;for(int i=0;i<m;++i){c+=cnt[i];add[l[i]-1]+=c*d[i];add[r[i]]-=c*d[i];}
long long s=0;for(int i=0;i<n;++i){s+=add[i];cout<<a[i]+s<<(i+1<n?' ':'\\n');}`),
    // Performing an operation once however many queries cover it loses the repeats; closing each range at r instead of r + 1 leaves out its last element.
    wrong: [cpp(`int n,m,k;cin>>n>>m>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<int>l(m),r(m);vector<long long>d(m);for(int i=0;i<m;++i)cin>>l[i]>>r[i]>>d[i];
vector<long long>cnt(m+1,0);for(int i=0;i<k;++i){int x,y;cin>>x>>y;cnt[x-1]++;cnt[y]--;}
vector<long long>add(n+1,0);long long c=0;for(int i=0;i<m;++i){c+=cnt[i];if(c>0){add[l[i]-1]+=d[i];add[r[i]]-=d[i];}}
long long s=0;for(int i=0;i<n;++i){s+=add[i];cout<<a[i]+s<<(i+1<n?' ':'\\n');}`), cpp(`int n,m,k;cin>>n>>m>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<int>l(m),r(m);vector<long long>d(m);for(int i=0;i<m;++i)cin>>l[i]>>r[i]>>d[i];
vector<long long>cnt(m+1,0);for(int i=0;i<k;++i){int x,y;cin>>x>>y;cnt[x-1]++;cnt[y]--;}
vector<long long>add(n+1,0);long long c=0;for(int i=0;i<m;++i){c+=cnt[i];add[l[i]-1]+=c*d[i];add[r[i]-1]-=c*d[i];}
long long s=0;for(int i=0;i<n;++i){s+=add[i];cout<<a[i]+s<<(i+1<n?' ':'\\n');}`)],
  },
  "dp-flip-one-segment-max-ones": {
    solution: cpp(`int n;cin>>n;int ones=0;long long best=LLONG_MIN,cur=0;for(int i=0;i<n;++i){int a;cin>>a;ones+=a;int v=a?-1:1;cur=max((long long)v,cur+v);best=max(best,cur);}
cout<<ones+best<<"\\n";`),
    // Allowing an empty segment keeps every 1 in an array of ones; inverting a single element never gains more than one.
    wrong: [cpp(`int n;cin>>n;int ones=0;long long best=0,cur=0;for(int i=0;i<n;++i){int a;cin>>a;ones+=a;int v=a?-1:1;cur=max(0LL,cur+v);best=max(best,cur);}
cout<<ones+best<<"\\n";`), cpp(`int n;cin>>n;int ones=0;bool zero=false;for(int i=0;i<n;++i){int a;cin>>a;ones+=a;if(!a)zero=true;}
cout<<(zero?ones+1:ones-1)<<"\\n";`)],
  },
  "ds-concert-tickets-multiset": {
    solution: cpp(`int n,m;cin>>n>>m;multiset<long long>s;for(int i=0;i<n;++i){long long h;cin>>h;s.insert(h);}
while(m--){long long t;cin>>t;auto it=s.upper_bound(t);if(it==s.begin())cout<<-1<<"\\n";else{--it;cout<<*it<<"\\n";s.erase(it);}}`),
    // Never removing a sold ticket sells it again to later customers; handing out the cheapest affordable ticket is not what customers do here.
    wrong: [cpp(`int n,m;cin>>n>>m;multiset<long long>s;for(int i=0;i<n;++i){long long h;cin>>h;s.insert(h);}
while(m--){long long t;cin>>t;auto it=s.upper_bound(t);if(it==s.begin())cout<<-1<<"\\n";else{--it;cout<<*it<<"\\n";}}`), cpp(`int n,m;cin>>n>>m;multiset<long long>s;for(int i=0;i<n;++i){long long h;cin>>h;s.insert(h);}
while(m--){long long t;cin>>t;if(s.empty()||*s.begin()>t)cout<<-1<<"\\n";else{cout<<*s.begin()<<"\\n";s.erase(s.begin());}}`)],
  },
  "greedy-cube-towers": {
    solution: cpp(`int n;cin>>n;multiset<long long>tops;for(int i=0;i<n;++i){long long k;cin>>k;auto it=tops.upper_bound(k);if(it!=tops.end())tops.erase(it);tops.insert(k);}
cout<<tops.size()<<"\\n";`),
    // Letting a cube go on an equal one stacks what the rules keep apart; putting a cube on the largest top instead of the smallest that fits wastes a tall tower on a small cube.
    wrong: [cpp(`int n;cin>>n;multiset<long long>tops;for(int i=0;i<n;++i){long long k;cin>>k;auto it=tops.lower_bound(k);if(it!=tops.end())tops.erase(it);tops.insert(k);}
cout<<tops.size()<<"\\n";`), cpp(`int n;cin>>n;multiset<long long>tops;for(int i=0;i<n;++i){long long k;cin>>k;if(!tops.empty()&&*tops.rbegin()>k)tops.erase(prev(tops.end()));tops.insert(k);}
cout<<tops.size()<<"\\n";`)],
  },
  "math-two-knights-boards": {
    solution: cpp(`long long n;cin>>n;for(long long k=1;k<=n;++k){long long s=k*k;cout<<s*(s-1)/2-4*(k-1)*(k-2)<<"\\n";}`),
    // Counting each attacking pair once per two-by-three rectangle but forgetting the rectangle lies both ways halves the pairs to subtract; counting ordered placements doubles everything.
    wrong: [cpp(`long long n;cin>>n;for(long long k=1;k<=n;++k){long long s=k*k;cout<<s*(s-1)/2-2*(k-1)*(k-2)<<"\\n";}`), cpp(`long long n;cin>>n;for(long long k=1;k<=n;++k){long long s=k*k;cout<<s*(s-1)-8*(k-1)*(k-2)<<"\\n";}`)],
  },
  "greedy-merge-into-equal-parts": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long total=accumulate(a.begin(),a.end(),0LL);int best=n-1;long long pre=0;
for(int i=0;i<n;++i){pre+=a[i];if(total%pre)continue;long long cur=0;int parts=0;bool ok=true;for(int j=0;j<n;++j){cur+=a[j];if(cur==pre){++parts;cur=0;}else if(cur>pre){ok=false;break;}}
 if(ok&&cur==0)best=min(best,n-parts);}
cout<<best<<"\\n";}`),
    // Hoping the elements are equal already, and otherwise merging everything, misses the splits into several equal parts; accepting a split whose last part comes up short merges too little.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;bool same=true;for(auto x:a)if(x!=a[0])same=false;cout<<(same?0:n-1)<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int best=n-1;long long pre=0;
for(int i=0;i<n;++i){pre+=a[i];long long cur=0;int parts=0;bool ok=true;for(int j=0;j<n;++j){cur+=a[j];if(cur==pre){++parts;cur=0;}else if(cur>pre){ok=false;break;}}
 if(ok)best=min(best,n-parts);}
cout<<best<<"\\n";}`)],
  },
  "math-two-disjoint-couples": {
    solution: cpp(`int t;cin>>t;while(t--){int a,b,k;cin>>a>>b>>k;vector<int>x(k),y(k);vector<long long>dx(a+1,0),dy(b+1,0);for(auto&v:x){cin>>v;dx[v]++;}for(auto&v:y){cin>>v;dy[v]++;}
long long s=0;for(int i=0;i<k;++i)s+=k-dx[x[i]]-dy[y[i]]+1;cout<<s/2<<"\\n";}`),
    // Subtracting only the couples that share the boy still counts the ones that share the girl; forgetting to halve counts every choice in both orders.
    wrong: [cpp(`int t;cin>>t;while(t--){int a,b,k;cin>>a>>b>>k;vector<int>x(k),y(k);vector<long long>dx(a+1,0);for(auto&v:x){cin>>v;dx[v]++;}for(auto&v:y)cin>>v;
long long s=0;for(int i=0;i<k;++i)s+=k-dx[x[i]];cout<<s/2<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int a,b,k;cin>>a>>b>>k;vector<int>x(k),y(k);vector<long long>dx(a+1,0),dy(b+1,0);for(auto&v:x){cin>>v;dx[v]++;}for(auto&v:y){cin>>v;dy[v]++;}
long long s=0;for(int i=0;i<k;++i)s+=k-dx[x[i]]-dy[y[i]]+1;cout<<s<<"\\n";}`)],
  },
  "greedy-gather-sheep": {
    solution: cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;vector<long long>q;for(int i=0;i<n;++i)if(s[i]=='*')q.push_back(i-(long long)q.size());
long long ans=0;if(!q.empty()){long long med=q[q.size()/2];for(auto v:q)ans+=llabs(v-med);}cout<<ans<<"\\n";}`),
    // Pulling every sheep towards the leftmost one ignores that the middle sheep should stay put; measuring distances to the middle sheep's position forgets the others need room beside it.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;vector<long long>q;for(int i=0;i<n;++i)if(s[i]=='*')q.push_back(i-(long long)q.size());
long long ans=0;for(auto v:q)ans+=v-q[0];cout<<ans<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;vector<long long>p;for(int i=0;i<n;++i)if(s[i]=='*')p.push_back(i);
long long ans=0;if(!p.empty()){long long med=p[p.size()/2];for(auto v:p)ans+=llabs(v-med);}cout<<ans<<"\\n";}`)],
  },
  "hash-triples-differ-in-one": {
    solution: cpp(`const long long B=1000001;
auto pairsOf=[](vector<long long>&v){sort(v.begin(),v.end());long long s=0;for(size_t i=0,j;i<v.size();i=j){j=i;while(j<v.size()&&v[j]==v[i])++j;long long c=j-i;s+=c*(c-1)/2;}return s;};
int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int m=n-2;
vector<long long>p(m),q(m),r(m);vector<pair<long long,long long>>f(m);
for(int j=0;j<m;++j){long long x=a[j],y=a[j+1],z=a[j+2];p[j]=y*B+z;q[j]=x*B+z;r[j]=x*B+y;f[j]=make_pair(x*B+y,z);}
sort(f.begin(),f.end());long long full=0;for(int i=0,j;i<m;i=j){j=i;while(j<m&&f[j]==f[i])++j;long long c=j-i;full+=c*(c-1)/2;}
cout<<pairsOf(p)+pairsOf(q)+pairsOf(r)-3*full<<"\\n";}`),
    // Counting triples that agree in two places without removing the ones that agree in all three counts equal triples as beautiful; comparing only neighbouring triples misses the pairs that are far apart.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;
map<pair<long long,long long>,long long>A,B,C;long long s=0;
for(int j=0;j+2<n;++j){long long x=a[j],y=a[j+1],z=a[j+2];auto k1=make_pair(y,z),k2=make_pair(x,z),k3=make_pair(x,y);
 s+=A[k1]+B[k2]+C[k3];A[k1]++;B[k2]++;C[k3]++;}
cout<<s<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long s=0;
for(int j=0;j+3<n;++j){int d=(a[j]!=a[j+1])+(a[j+1]!=a[j+2])+(a[j+2]!=a[j+3]);if(d==1)++s;}
cout<<s<<"\\n";}`)],
  },
  "math-zero-remainder-moves": {
    solution: cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;map<long long,long long>c;for(int i=0;i<n;++i){long long a;cin>>a;long long r=a%k;if(r)c[k-r]++;}
long long ans=0;for(auto&p:c)ans=max(ans,p.first+(p.second-1)*k+1);cout<<ans<<"\\n";}`),
    // Ignoring elements that need the same remainder lets them share one value of x; stopping at the last addition forgets that the move itself increases x once more.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;long long ans=0;for(int i=0;i<n;++i){long long a;cin>>a;long long r=a%k;if(r)ans=max(ans,k-r+1);}cout<<ans<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;map<long long,long long>c;for(int i=0;i<n;++i){long long a;cin>>a;long long r=a%k;if(r)c[k-r]++;}
long long ans=0;for(auto&p:c)ans=max(ans,p.first+(p.second-1)*k);cout<<ans<<"\\n";}`)],
  },
  "sort-possible-champions": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<pair<long long,int>>a(n);for(int i=0;i<n;++i){cin>>a[i].first;a[i].second=i+1;}sort(a.begin(),a.end());
long long pre=0;int cut=0;for(int i=0;i<n;++i){if(i>0&&pre<a[i].first)cut=i;pre+=a[i].first;}
vector<int>w;for(int i=cut;i<n;++i)w.push_back(a[i].second);sort(w.begin(),w.end());
cout<<w.size()<<"\\n";for(size_t i=0;i<w.size();++i)cout<<w[i]<<(i+1<w.size()?' ':'\\n');}`),
    // Naming only the richest players forgets that a smaller player can grow by beating others first; treating a tie as a loss rules out players who can win a tie by luck.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long mx=*max_element(a.begin(),a.end());vector<int>w;for(int i=0;i<n;++i)if(a[i]==mx)w.push_back(i+1);
cout<<w.size()<<"\\n";for(size_t i=0;i<w.size();++i)cout<<w[i]<<(i+1<w.size()?' ':'\\n');}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<pair<long long,int>>a(n);for(int i=0;i<n;++i){cin>>a[i].first;a[i].second=i+1;}sort(a.begin(),a.end());
long long pre=0;int cut=0;for(int i=0;i<n;++i){if(i>0&&pre<=a[i].first)cut=i;pre+=a[i].first;}
vector<int>w;for(int i=cut;i<n;++i)w.push_back(a[i].second);sort(w.begin(),w.end());
cout<<w.size()<<"\\n";for(size_t i=0;i<w.size();++i)cout<<w[i]<<(i+1<w.size()?' ':'\\n');}`)],
  },
  "bs-three-carvers-min-wait": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
auto fits=[&](long long d){int used=0;int i=0;while(i<n){++used;long long lim=a[i]+2*d;while(i<n&&a[i]<=lim)++i;}return used<=3;};
long long lo=-1,hi=1000000000;while(hi-lo>1){long long m=(lo+hi)/2;if(fits(m))hi=m;else lo=m;}
cout<<hi<<"\\n";}`),
    // Letting a carver serve a stretch of length 2d + 1 rounds the wait down where it must round up; planning for two carvers instead of three wastes one of them.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
auto fits=[&](long long d){int used=0;int i=0;while(i<n){++used;long long lim=a[i]+2*d+1;while(i<n&&a[i]<=lim)++i;}return used<=3;};
long long lo=-1,hi=1000000000;while(hi-lo>1){long long m=(lo+hi)/2;if(fits(m))hi=m;else lo=m;}
cout<<hi<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());
auto fits=[&](long long d){int used=0;int i=0;while(i<n){++used;long long lim=a[i]+2*d;while(i<n&&a[i]<=lim)++i;}return used<=2;};
long long lo=-1,hi=1000000000;while(hi-lo>1){long long m=(lo+hi)/2;if(fits(m))hi=m;else lo=m;}
cout<<hi<<"\\n";}`)],
  },
  "sort-reorder-for-query-sums": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>c(n+1,0);
for(int i=0;i<q;++i){int l,r;cin>>l>>r;c[l-1]++;c[r]--;}for(int i=1;i<n;++i)c[i]+=c[i-1];c.pop_back();
sort(a.begin(),a.end());sort(c.begin(),c.end());long long s=0;for(int i=0;i<n;++i)s+=a[i]*c[i];cout<<s<<"\\n";`),
    // Keeping the array in its given order answers the queries without using the freedom to rearrange; putting the largest values where the fewest queries look does the opposite of what is wanted.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>c(n+1,0);
for(int i=0;i<q;++i){int l,r;cin>>l>>r;c[l-1]++;c[r]--;}for(int i=1;i<n;++i)c[i]+=c[i-1];
long long s=0;for(int i=0;i<n;++i)s+=a[i]*c[i];cout<<s<<"\\n";`), cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>c(n+1,0);
for(int i=0;i<q;++i){int l,r;cin>>l>>r;c[l-1]++;c[r]--;}for(int i=1;i<n;++i)c[i]+=c[i-1];c.pop_back();
sort(a.begin(),a.end());sort(c.rbegin(),c.rend());long long s=0;for(int i=0;i<n;++i)s+=a[i]*c[i];cout<<s<<"\\n";`)],
  },
  "dp-take-value-delete-neighbours": {
    solution: cpp(`int n;cin>>n;const int V=100001;vector<long long>c(V+1,0);for(int i=0;i<n;++i){int a;cin>>a;c[a]+=a;}
vector<long long>f(V+1,0);f[1]=c[1];for(int v=2;v<=V;++v)f[v]=max(f[v-1],f[v-2]+c[v]);cout<<f[V]<<"\\n";`),
    // Scoring each value once however often it appears throws away the copies; treating the next distinct value as a neighbour even across a gap rules out 1 and 3 together.
    wrong: [cpp(`int n;cin>>n;const int V=100001;vector<long long>c(V+1,0);for(int i=0;i<n;++i){int a;cin>>a;c[a]=a;}
vector<long long>f(V+1,0);f[1]=c[1];for(int v=2;v<=V;++v)f[v]=max(f[v-1],f[v-2]+c[v]);cout<<f[V]<<"\\n";`), cpp(`int n;cin>>n;map<long long,long long>c;for(int i=0;i<n;++i){long long a;cin>>a;c[a]+=a;}vector<long long>v;for(auto&p:c)v.push_back(p.second);
long long p2=0,p1=0;for(auto x:v){long long cur=max(p1,p2+x);p2=p1;p1=cur;}cout<<p1<<"\\n";`)],
  },
  "ds-two-disjoint-windows": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>p(n+1,0);for(int i=0;i<n;++i){long long x;cin>>x;p[i+1]=p[i]+x;}int m=n-k+1;vector<long long>w(m);for(int i=0;i<m;++i)w[i]=p[i+k]-p[i];
long long best=-1;int ba=0,bb=0,bi=0;for(int b=k;b<m;++b){if(w[b-k]>w[bi])bi=b-k;long long s=w[bi]+w[b];if(s>best){best=s;ba=bi;bb=b;}}
cout<<ba+1<<" "<<bb+1<<"\\n";`),
    // Breaking ties towards the latest window prints a different pair from the one asked for; taking the single best window first and fitting the second around it can miss a better pair.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>p(n+1,0);for(int i=0;i<n;++i){long long x;cin>>x;p[i+1]=p[i]+x;}int m=n-k+1;vector<long long>w(m);for(int i=0;i<m;++i)w[i]=p[i+k]-p[i];
long long best=-1;int ba=0,bb=0,bi=0;for(int b=k;b<m;++b){if(w[b-k]>=w[bi])bi=b-k;long long s=w[bi]+w[b];if(s>=best){best=s;ba=bi;bb=b;}}
cout<<ba+1<<" "<<bb+1<<"\\n";`), cpp(`int n,k;cin>>n>>k;vector<long long>p(n+1,0);for(int i=0;i<n;++i){long long x;cin>>x;p[i+1]=p[i]+x;}int m=n-k+1;vector<long long>w(m);for(int i=0;i<m;++i)w[i]=p[i+k]-p[i];
int f=0;for(int i=0;i<m;++i)if(w[i]>w[f])f=i;int g=-1;for(int i=0;i<m;++i)if(i+k<=f||i>=f+k)if(g<0||w[i]>w[g])g=i;
int a=min(f,g),b=max(f,g);cout<<a+1<<" "<<b+1<<"\\n";`)],
  },
  "two-pointers-friends-money-gap": {
    solution: cpp(`int n;long long d;cin>>n>>d;vector<pair<long long,long long>>f(n);for(auto&x:f)cin>>x.first>>x.second;sort(f.begin(),f.end());
long long best=0,s=0;int l=0;for(int r=0;r<n;++r){s+=f[r].second;while(f[r].first-f[l].first>=d){s-=f[l].second;++l;}best=max(best,s);}cout<<best<<"\\n";`),
    // Allowing a difference of exactly d invites a friend who would feel poor; sliding the window over unsorted friends compares the wrong pairs.
    wrong: [cpp(`int n;long long d;cin>>n>>d;vector<pair<long long,long long>>f(n);for(auto&x:f)cin>>x.first>>x.second;sort(f.begin(),f.end());
long long best=0,s=0;int l=0;for(int r=0;r<n;++r){s+=f[r].second;while(f[r].first-f[l].first>d){s-=f[l].second;++l;}best=max(best,s);}cout<<best<<"\\n";`), cpp(`int n;long long d;cin>>n>>d;vector<pair<long long,long long>>f(n);for(auto&x:f)cin>>x.first>>x.second;
long long best=0,s=0;int l=0;for(int r=0;r<n;++r){s+=f[r].second;while(l<r&&llabs(f[r].first-f[l].first)>=d){s-=f[l].second;++l;}best=max(best,s);}cout<<best<<"\\n";`)],
  },
  "tree-leaves-few-cats-in-a-row": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>c(n+1);for(int i=1;i<=n;++i)cin>>c[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>run(n+1,0),par(n+1,0);vector<int>st={1};run[1]=c[1];par[1]=-1;int ans=0;
while(!st.empty()){int u=st.back();st.pop_back();if(run[u]>m)continue;bool kid=false;for(int v:g[u])if(v!=par[u]){kid=true;par[v]=u;run[v]=c[v]?run[u]+1:0;st.push_back(v);}if(!kid&&u!=1)++ans;}
cout<<ans<<"\\n";`),
    // Counting all the cats on the path instead of those in a row turns away paths whose cats are spread out; counting every reachable vertex counts places that are not restaurants.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>c(n+1);for(int i=1;i<=n;++i)cin>>c[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>run(n+1,0),par(n+1,0);vector<int>st={1};run[1]=c[1];par[1]=-1;int ans=0;
while(!st.empty()){int u=st.back();st.pop_back();if(run[u]>m)continue;bool kid=false;for(int v:g[u])if(v!=par[u]){kid=true;par[v]=u;run[v]=run[u]+c[v];st.push_back(v);}if(!kid&&u!=1)++ans;}
cout<<ans<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<int>c(n+1);for(int i=1;i<=n;++i)cin>>c[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>run(n+1,0),par(n+1,0);vector<int>st={1};run[1]=c[1];par[1]=-1;int ans=0;
while(!st.empty()){int u=st.back();st.pop_back();if(run[u]>m)continue;if(u!=1)++ans;for(int v:g[u])if(v!=par[u]){par[v]=u;run[v]=c[v]?run[u]+1:0;st.push_back(v);}}
cout<<ans<<"\\n";`)],
  },
  "greedy-double-or-minus-one": {
    solution: cpp(`int t;cin>>t;while(t--){long long n,m;cin>>n>>m;long long c=0;while(m>n){if(m%2)++m;else m/=2;++c;}cout<<c+(n-m)<<"\\n";}`),
    // Doubling until the target is passed and then stepping down overshoots by far too much; going backwards and subtracting one from an odd target walks away from the start instead of towards it.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n,m;cin>>n>>m;long long c=0;while(n<m){n*=2;++c;}cout<<c+(n-m)<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n,m;cin>>n>>m;long long c=0;while(m>n){if(m%2)--m;else m/=2;++c;}cout<<c+(n-m)<<"\\n";}`)],
  },
  "greedy-smallest-unmakeable-sum": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long reach=0;
for(auto x:a){if(x>reach+1)break;reach+=x;}cout<<reach+1<<"\\n";`),
    // Stopping at a coin larger than the current reach instead of reach + 1 refuses a coin that extends the run exactly; walking the coins unsorted stops at the first large coin even if small ones come later.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long reach=0;
for(auto x:a){if(x>reach)break;reach+=x;}cout<<reach+1<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long reach=0;
for(auto x:a){if(x>reach+1)break;reach+=x;}cout<<reach+1<<"\\n";`)],
  },
  "dp-increasing-run-one-change": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;if(n<=2){cout<<n<<"\\n";return 0;}
vector<int>L(n,1),R(n,1);for(int i=1;i<n;++i)if(a[i]>a[i-1])L[i]=L[i-1]+1;for(int i=n-2;i>=0;--i)if(a[i]<a[i+1])R[i]=R[i+1]+1;
int best=0;for(int i=0;i<n;++i){if(i>0)best=max(best,L[i-1]+1);if(i+1<n)best=max(best,R[i+1]+1);if(i>0&&i+1<n&&a[i+1]-a[i-1]>=2)best=max(best,L[i-1]+1+R[i+1]);}
cout<<min(best,n)<<"\\n";`),
    // Joining the runs on either side when the neighbours differ by just one forgets that the changed value needs room strictly between them; only ever joining two runs misses a run extended by a single changed element at its end.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;if(n<=2){cout<<n<<"\\n";return 0;}
vector<int>L(n,1),R(n,1);for(int i=1;i<n;++i)if(a[i]>a[i-1])L[i]=L[i-1]+1;for(int i=n-2;i>=0;--i)if(a[i]<a[i+1])R[i]=R[i+1]+1;
int best=0;for(int i=0;i<n;++i){if(i>0)best=max(best,L[i-1]+1);if(i+1<n)best=max(best,R[i+1]+1);if(i>0&&i+1<n&&a[i+1]-a[i-1]>=1)best=max(best,L[i-1]+1+R[i+1]);}
cout<<min(best,n)<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;if(n<=2){cout<<n<<"\\n";return 0;}
vector<int>L(n,1),R(n,1);for(int i=1;i<n;++i)if(a[i]>a[i-1])L[i]=L[i-1]+1;for(int i=n-2;i>=0;--i)if(a[i]<a[i+1])R[i]=R[i+1]+1;
int best=*max_element(L.begin(),L.end());for(int i=1;i+1<n;++i)if(a[i+1]-a[i-1]>=2)best=max(best,L[i-1]+1+R[i+1]);
cout<<min(best,n)<<"\\n";`)],
  },
  "bs-burgers-with-budget": {
    solution: cpp(`string s;cin>>s;long long nb,ns,nc,pb,ps,pc,r;cin>>nb>>ns>>nc>>pb>>ps>>pc>>r;long long cb=count(s.begin(),s.end(),'B'),cs=count(s.begin(),s.end(),'S'),cc=count(s.begin(),s.end(),'C');
auto cost=[&](long long x){return max(0LL,x*cb-nb)*pb+max(0LL,x*cs-ns)*ps+max(0LL,x*cc-nc)*pc;};
long long lo=0,hi=2000000000001LL;while(hi-lo>1){long long m=(lo+hi)/2;if(cost(m)<=r)lo=m;else hi=m;}cout<<lo<<"\\n";`),
    // Capping the search at 10^9 cannot return the larger answers a huge budget allows; ignoring the stock in the kitchen pays for ingredients that are already there.
    wrong: [cpp(`string s;cin>>s;long long nb,ns,nc,pb,ps,pc,r;cin>>nb>>ns>>nc>>pb>>ps>>pc>>r;long long cb=count(s.begin(),s.end(),'B'),cs=count(s.begin(),s.end(),'S'),cc=count(s.begin(),s.end(),'C');
auto cost=[&](long long x){return max(0LL,x*cb-nb)*pb+max(0LL,x*cs-ns)*ps+max(0LL,x*cc-nc)*pc;};
long long lo=0,hi=1000000001LL;while(hi-lo>1){long long m=(lo+hi)/2;if(cost(m)<=r)lo=m;else hi=m;}cout<<lo<<"\\n";`), cpp(`string s;cin>>s;long long nb,ns,nc,pb,ps,pc,r;cin>>nb>>ns>>nc>>pb>>ps>>pc>>r;long long cb=count(s.begin(),s.end(),'B'),cs=count(s.begin(),s.end(),'S'),cc=count(s.begin(),s.end(),'C');
auto cost=[&](long long x){return x*cb*pb+x*cs*ps+x*cc*pc;};
long long lo=0,hi=2000000000001LL;while(hi-lo>1){long long m=(lo+hi)/2;if(cost(m)<=r)lo=m;else hi=m;}cout<<lo<<"\\n";`)],
  },
  "hash-digit-sum-equals-length": {
    solution: cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;unordered_map<long long,long long>c;c.reserve(2*n+2);long long p=0,ans=0;c[0]=1;
for(char ch:s){p+=ch-'0'-1;ans+=c[p]++;}cout<<ans<<"\\n";}`),
    // Forgetting the empty prefix misses every good segment that starts at the first character; counting segments whose sum stays within the length counts far too many.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;unordered_map<long long,long long>c;long long p=0,ans=0;
for(char ch:s){p+=ch-'0'-1;ans+=c[p]++;}cout<<ans<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;long long ans=0;for(int i=0;i<n;++i){long long sum=0;for(int j=i;j<n&&j<i+2;++j){sum+=s[j]-'0';if(sum<=j-i+1)++ans;}}cout<<ans<<"\\n";}`)],
  },
  "dp-fill-array-adjacent-diff": {
    solution: cpp(`const int M=1000000007;int n,m;cin>>n>>m;vector<int>x(n);for(auto&v:x)cin>>v;vector<int>d(m+2,0),e(m+2,0);
for(int v=1;v<=m;++v)d[v]=(x[0]==0||x[0]==v);
for(int i=1;i<n;++i){for(int v=1;v<=m;++v){if(x[i]&&x[i]!=v){e[v]=0;continue;}int s=d[v-1]+d[v];if(s>=M)s-=M;s+=d[v+1];if(s>=M)s-=M;e[v]=s;}swap(d,e);}
long long s=0;for(int v=1;v<=m;++v)s+=d[v];cout<<s%M<<"\\n";`),
    // Letting an erased first element be only 1 drops every array that starts higher; ignoring the known values beyond the first counts arrays that disagree with them.
    wrong: [cpp(`const long long M=1000000007;int n,m;cin>>n>>m;vector<int>x(n);for(auto&v:x)cin>>v;vector<long long>d(m+2,0);
for(int v=1;v<=m;++v)d[v]=(x[0]==0?v==1:x[0]==v);
for(int i=1;i<n;++i){vector<long long>e(m+2,0);for(int v=1;v<=m;++v){if(x[i]&&x[i]!=v)continue;e[v]=(d[v-1]+d[v]+d[v+1])%M;}d=e;}
long long s=0;for(int v=1;v<=m;++v)s=(s+d[v])%M;cout<<s<<"\\n";`), cpp(`const long long M=1000000007;int n,m;cin>>n>>m;vector<int>x(n);for(auto&v:x)cin>>v;vector<long long>d(m+2,0);
for(int v=1;v<=m;++v)d[v]=(x[0]==0||x[0]==v);
for(int i=1;i<n;++i){vector<long long>e(m+2,0);for(int v=1;v<=m;++v)e[v]=(d[v-1]+d[v]+d[v+1])%M;d=e;}
long long s=0;for(int v=1;v<=m;++v)s=(s+d[v])%M;cout<<s<<"\\n";`)],
  },
  "math-largest-pair-gcd": {
    solution: cpp(`int n;cin>>n;const int V=1000000;vector<int>c(V+1,0);for(int i=0;i<n;++i){int a;cin>>a;c[a]++;}
for(int g=V;g>=1;--g){int k=0;for(int x=g;x<=V&&k<2;x+=g)k+=c[x];if(k>=2){cout<<g<<"\\n";break;}}`),
    // Comparing neighbours after sorting misses pairs that are far apart in value; letting a single element count as a pair returns the largest element.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long b=0;for(int i=1;i<n;++i)b=max(b,__gcd(a[i],a[i-1]));cout<<b<<"\\n";`), cpp(`int n;cin>>n;const int V=1000000;vector<int>c(V+1,0);for(int i=0;i<n;++i){int a;cin>>a;c[a]++;}
for(int g=V;g>=1;--g){int k=0;for(int x=g;x<=V&&k<1;x+=g)k+=c[x];if(k>=1){cout<<g<<"\\n";break;}}`)],
  },
  "greedy-set-or-decrease": {
    solution: cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());vector<long long>p(n+1,0);for(int i=0;i<n;++i)p[i+1]=p[i]+a[i];
long long best=LLONG_MAX;for(int y=0;y<n;++y){long long need=p[n-y]+(long long)y*a[0]-k;long long x=need<=0?0:(need+y)/(y+1);best=min(best,x+y);}
cout<<best<<"\\n";}`),
    // Only ever decreasing never uses the cheap way to bring a large element down; rounding the needed decrease down leaves the sum just above k.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;long long s=0;for(int i=0;i<n;++i){long long x;cin>>x;s+=x;}cout<<max(0LL,s-k)<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());vector<long long>p(n+1,0);for(int i=0;i<n;++i)p[i+1]=p[i]+a[i];
long long best=LLONG_MAX;for(int y=0;y<n;++y){long long need=p[n-y]+(long long)y*a[0]-k;long long x=need<=0?0:need/(y+1);best=min(best,x+y);}
cout<<best<<"\\n";}`)],
  },
  "prefix-three-equal-sum-parts": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n),p(n+1,0);for(int i=0;i<n;++i){cin>>a[i];p[i+1]=p[i]+a[i];}long long S=p[n];
if(S%3){cout<<0<<"\\n";return 0;}long long T=S/3,cnt=0,ans=0;
for(int j=2;j<=n-1;++j){if(p[j-1]==T)++cnt;if(p[j]==2*T)ans+=cnt;}cout<<ans<<"\\n";`),
    // Letting the middle part be empty counts cuts that leave only two parts; dividing a total that is not a multiple of three rounds it and finds parts that do not exist.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n),p(n+1,0);for(int i=0;i<n;++i){cin>>a[i];p[i+1]=p[i]+a[i];}long long S=p[n];
if(S%3){cout<<0<<"\\n";return 0;}long long T=S/3,cnt=0,ans=0;
for(int j=1;j<=n-1;++j){if(p[j]==T)++cnt;if(p[j]==2*T)ans+=cnt;}cout<<ans<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n),p(n+1,0);for(int i=0;i<n;++i){cin>>a[i];p[i+1]=p[i]+a[i];}long long S=p[n];
long long T=S/3,cnt=0,ans=0;
for(int j=2;j<=n-1;++j){if(p[j-1]==T)++cnt;if(p[j]==2*T)ans+=cnt;}cout<<ans<<"\\n";`)],
  },
  "ds-lights-longest-dark-gap": {
    solution: cpp(`long long x;int n;cin>>x>>n;set<long long>s={0,x};multiset<long long>g={x};
for(int i=0;i<n;++i){long long p;cin>>p;auto it=s.upper_bound(p);long long r=*it,l=*prev(it);g.erase(g.find(r-l));g.insert(p-l);g.insert(r-p);s.insert(p);cout<<*g.rbegin()<<(i+1<n?' ':'\\n');}`),
    // Keeping the longest piece seen so far without removing the piece a new light splits never lets the answer fall; counting points instead of lengths makes every piece one longer.
    wrong: [cpp(`long long x;int n;cin>>x>>n;set<long long>s={0,x};long long best=x;
for(int i=0;i<n;++i){long long p;cin>>p;auto it=s.upper_bound(p);long long r=*it,l=*prev(it);best=max({best,p-l,r-p});s.insert(p);cout<<best<<(i+1<n?' ':'\\n');}`), cpp(`long long x;int n;cin>>x>>n;set<long long>s={0,x};multiset<long long>g={x};
for(int i=0;i<n;++i){long long p;cin>>p;auto it=s.upper_bound(p);long long r=*it,l=*prev(it);g.erase(g.find(r-l));g.insert(p-l);g.insert(r-p);s.insert(p);cout<<*g.rbegin()+1<<(i+1<n?' ':'\\n');}`)],
  },
  "graph-odd-sum-labellings": {
    solution: cpp(`const long long M=998244353;int t;cin>>t;vector<long long>pw(300002,1);for(int i=1;i<=300001;++i)pw[i]=pw[i-1]*2%M;
while(t--){int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>col(n+1,-1);long long ans=1;for(int s=1;s<=n&&ans;++s){if(col[s]>=0)continue;col[s]=0;int c[2]={0,0};vector<int>st={s};bool ok=true;
 while(!st.empty()){int u=st.back();st.pop_back();c[col[u]]++;for(int v:g[u]){if(col[v]<0){col[v]=col[u]^1;st.push_back(v);}else if(col[v]==col[u])ok=false;}}
 ans=ok?ans*((pw[c[0]]+pw[c[1]])%M)%M:0;}
cout<<ans<<"\\n";}`),
    // Treating the whole graph as one two-colouring multiplies the components' choices wrongly; skipping the vertices without edges drops their factor of three.
    wrong: [cpp(`const long long M=998244353;int t;cin>>t;vector<long long>pw(300002,1);for(int i=1;i<=300001;++i)pw[i]=pw[i-1]*2%M;
while(t--){int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>col(n+1,-1);int c[2]={0,0};bool ok=true;for(int s=1;s<=n;++s){if(col[s]>=0)continue;col[s]=0;vector<int>st={s};
 while(!st.empty()){int u=st.back();st.pop_back();c[col[u]]++;for(int v:g[u]){if(col[v]<0){col[v]=col[u]^1;st.push_back(v);}else if(col[v]==col[u])ok=false;}}}
cout<<(ok?(pw[c[0]]+pw[c[1]])%M:0)<<"\\n";}`), cpp(`const long long M=998244353;int t;cin>>t;vector<long long>pw(300002,1);for(int i=1;i<=300001;++i)pw[i]=pw[i-1]*2%M;
while(t--){int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>col(n+1,-1);long long ans=1;for(int s=1;s<=n&&ans;++s){if(col[s]>=0||g[s].empty())continue;col[s]=0;int c[2]={0,0};vector<int>st={s};bool ok=true;
 while(!st.empty()){int u=st.back();st.pop_back();c[col[u]]++;for(int v:g[u]){if(col[v]<0){col[v]=col[u]^1;st.push_back(v);}else if(col[v]==col[u])ok=false;}}
 ans=ok?ans*((pw[c[0]]+pw[c[1]])%M)%M:0;}
cout<<ans<<"\\n";}`)],
  },
  "math-digit-of-the-long-string": {
    solution: cpp(`int q;cin>>q;while(q--){long long k;cin>>k;long long d=1,cnt=9,start=1;
while(k>(__int128)d*cnt){k-=d*cnt;++d;cnt*=10;start*=10;}
long long num=start+(k-1)/d;string s=to_string(num);cout<<s[(k-1)%d]<<"\\n";}`),
    // Counting the numbers of each length instead of their digits skips the block boundaries in the wrong places; indexing the digit inside the number from 1 instead of 0 reads the next digit.
    wrong: [cpp(`int q;cin>>q;while(q--){long long k;cin>>k;long long d=1,cnt=9,start=1;
while(k>cnt){k-=cnt;++d;cnt*=10;start*=10;}
long long num=start+(k-1)/d;string s=to_string(num);cout<<s[(k-1)%d]<<"\\n";}`), cpp(`int q;cin>>q;while(q--){long long k;cin>>k;long long d=1,cnt=9,start=1;
while(k>(__int128)d*cnt){k-=d*cnt;++d;cnt*=10;start*=10;}
long long num=start+(k-1)/d;string s=to_string(num)+"0";cout<<s[k%d]<<"\\n";}`)],
  },
  "str-longest-removable-keep-subseq": {
    solution: cpp(`string s,t;cin>>s>>t;int n=s.size(),m=t.size();vector<int>pre(m),suf(m);
for(int i=0,j=0;i<n&&j<m;++i)if(s[i]==t[j])pre[j++]=i;for(int i=n-1,j=m-1;i>=0&&j>=0;--i)if(s[i]==t[j])suf[j--]=i;
int best=max(suf[0],n-1-pre[m-1]);for(int i=0;i+1<m;++i)best=max(best,suf[i+1]-pre[i]-1);cout<<best<<"\\n";`),
    // Trying only to cut off a beginning or an end misses the gap in the middle; matching both halves as early as possible leaves the gap between them too short.
    wrong: [cpp(`string s,t;cin>>s>>t;int n=s.size(),m=t.size();vector<int>pre(m),suf(m);
for(int i=0,j=0;i<n&&j<m;++i)if(s[i]==t[j])pre[j++]=i;for(int i=n-1,j=m-1;i>=0&&j>=0;--i)if(s[i]==t[j])suf[j--]=i;
cout<<max(suf[0],n-1-pre[m-1])<<"\\n";`), cpp(`string s,t;cin>>s>>t;int n=s.size(),m=t.size();vector<int>pre(m);
for(int i=0,j=0;i<n&&j<m;++i)if(s[i]==t[j])pre[j++]=i;
int best=max(pre[0],n-1-pre[m-1]);for(int i=0;i+1<m;++i)best=max(best,pre[i+1]-pre[i]-1);cout<<best<<"\\n";`)],
  },
  "greedy-k-viewers-movies": {
    solution: cpp(`int n,k;cin>>n>>k;vector<pair<long long,long long>>f(n);for(auto&x:f)cin>>x.first>>x.second;sort(f.begin(),f.end(),[](auto&a,auto&b){return a.second<b.second;});
multiset<long long>ends;int c=0;for(auto&[a,b]:f){auto it=ends.upper_bound(a);if(it!=ends.begin()){--it;ends.erase(it);ends.insert(b);++c;}else if((int)ends.size()<k){ends.insert(b);++c;}}
cout<<c<<"\\n";`),
    // Refusing a film that starts exactly when a person's last film ends throws away a free fit; handing a film to the person who has been free the longest wastes the person who finished just in time.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<pair<long long,long long>>f(n);for(auto&x:f)cin>>x.first>>x.second;sort(f.begin(),f.end(),[](auto&a,auto&b){return a.second<b.second;});
multiset<long long>ends;int c=0;for(auto&[a,b]:f){auto it=ends.lower_bound(a);if(it!=ends.begin()){--it;ends.erase(it);ends.insert(b);++c;}else if((int)ends.size()<k){ends.insert(b);++c;}}
cout<<c<<"\\n";`), cpp(`int n,k;cin>>n>>k;vector<pair<long long,long long>>f(n);for(auto&x:f)cin>>x.first>>x.second;sort(f.begin(),f.end(),[](auto&a,auto&b){return a.second<b.second;});
multiset<long long>ends;int c=0;for(auto&[a,b]:f){if(!ends.empty()&&*ends.begin()<=a){ends.erase(ends.begin());ends.insert(b);++c;}else if((int)ends.size()<k){ends.insert(b);++c;}}
cout<<c<<"\\n";`)],
  },
  "ds-max-sum-length-in-range": {
    solution: cpp(`int n,a,b;cin>>n>>a>>b;vector<long long>p(n+1,0);for(int i=0;i<n;++i){long long x;cin>>x;p[i+1]=p[i]+x;}
deque<int>d;long long best=LLONG_MIN;for(int r=a;r<=n;++r){int add=r-a;while(!d.empty()&&p[d.back()]>=p[add])d.pop_back();d.push_back(add);while(d.front()<r-b)d.pop_front();best=max(best,p[r]-p[d.front()]);}
cout<<best<<"\\n";`),
    // Dropping the lower bound on the length lets a short segment win; starting the best sum at 0 reports an empty segment when every allowed segment is negative.
    wrong: [cpp(`int n,a,b;cin>>n>>a>>b;vector<long long>p(n+1,0);for(int i=0;i<n;++i){long long x;cin>>x;p[i+1]=p[i]+x;}
deque<int>d;long long best=LLONG_MIN;for(int r=1;r<=n;++r){int add=r-1;while(!d.empty()&&p[d.back()]>=p[add])d.pop_back();d.push_back(add);while(d.front()<r-b)d.pop_front();best=max(best,p[r]-p[d.front()]);}
cout<<best<<"\\n";`), cpp(`int n,a,b;cin>>n>>a>>b;vector<long long>p(n+1,0);for(int i=0;i<n;++i){long long x;cin>>x;p[i+1]=p[i]+x;}
deque<int>d;long long best=0;for(int r=a;r<=n;++r){int add=r-a;while(!d.empty()&&p[d.back()]>=p[add])d.pop_back();d.push_back(add);while(d.front()<r-b)d.pop_front();best=max(best,p[r]-p[d.front()]);}
cout<<best<<"\\n";`)],
  },
  "tree-best-white-minus-black": {
    solution: cpp(`int n;cin>>n;vector<int>c(n+1);for(int i=1;i<=n;++i)cin>>c[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>order={1},par(n+1,0);par[1]=-1;for(size_t k=0;k<order.size();++k){int u=order[k];for(int v:g[u])if(v!=par[u]){par[v]=u;order.push_back(v);}}
vector<long long>dn(n+1),up(n+1);for(int k=n-1;k>=0;--k){int u=order[k];dn[u]+=c[u]?1:-1;if(par[u]>0)dn[par[u]]+=max(0LL,dn[u]);}
up[1]=dn[1];for(int k=1;k<n;++k){int u=order[k];up[u]=dn[u]+max(0LL,up[par[u]]-max(0LL,dn[u]));}
for(int i=1;i<=n;++i)cout<<up[i]<<(i<n?' ':'\\n');`),
    // Looking only below each vertex never lets a part grow towards the root; passing a parent's whole answer down counts the child's own subtree twice.
    wrong: [cpp(`int n;cin>>n;vector<int>c(n+1);for(int i=1;i<=n;++i)cin>>c[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>order={1},par(n+1,0);par[1]=-1;for(size_t k=0;k<order.size();++k){int u=order[k];for(int v:g[u])if(v!=par[u]){par[v]=u;order.push_back(v);}}
vector<long long>dn(n+1);for(int k=n-1;k>=0;--k){int u=order[k];dn[u]+=c[u]?1:-1;if(par[u]>0)dn[par[u]]+=max(0LL,dn[u]);}
for(int i=1;i<=n;++i)cout<<dn[i]<<(i<n?' ':'\\n');`), cpp(`int n;cin>>n;vector<int>c(n+1);for(int i=1;i<=n;++i)cin>>c[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>order={1},par(n+1,0);par[1]=-1;for(size_t k=0;k<order.size();++k){int u=order[k];for(int v:g[u])if(v!=par[u]){par[v]=u;order.push_back(v);}}
vector<long long>dn(n+1),up(n+1);for(int k=n-1;k>=0;--k){int u=order[k];dn[u]+=c[u]?1:-1;if(par[u]>0)dn[par[u]]+=max(0LL,dn[u]);}
up[1]=dn[1];for(int k=1;k<n;++k){int u=order[k];up[u]=dn[u]+max(0LL,up[par[u]]);}
for(int i=1;i<=n;++i)cout<<up[i]<<(i<n?' ':'\\n');`)],
  },
  "dp-knapsack-heavy-bag": {
    solution: cpp(`int n;long long W;cin>>n>>W;vector<long long>w(n),v(n);for(int i=0;i<n;++i)cin>>w[i]>>v[i];int V=100000;const long long INF=LLONG_MAX/4;vector<long long>d(V+1,INF);d[0]=0;
for(int i=0;i<n;++i)for(int x=V;x>=v[i];--x)if(d[x-v[i]]+w[i]<d[x])d[x]=d[x-v[i]]+w[i];
int best=0;for(int x=0;x<=V;++x)if(d[x]<=W)best=x;cout<<best<<"\\n";`),
    // Letting an item be taken again lets the bag hold two copies of one item; filling the bag by value per weight leaves room a better mix would have used.
    wrong: [cpp(`int n;long long W;cin>>n>>W;vector<long long>w(n),v(n);for(int i=0;i<n;++i)cin>>w[i]>>v[i];int V=100000;const long long INF=LLONG_MAX/4;vector<long long>d(V+1,INF);d[0]=0;
for(int i=0;i<n;++i)for(int x=v[i];x<=V;++x)if(d[x-v[i]]+w[i]<d[x])d[x]=d[x-v[i]]+w[i];
int best=0;for(int x=0;x<=V;++x)if(d[x]<=W)best=x;cout<<best<<"\\n";`), cpp(`int n;long long W;cin>>n>>W;vector<pair<double,int>>o;vector<long long>w(n),v(n);for(int i=0;i<n;++i){cin>>w[i]>>v[i];o.push_back(make_pair(-(double)v[i]/w[i],i));}sort(o.begin(),o.end());
long long s=0,val=0;for(auto&p:o){int i=p.second;if(s+w[i]<=W){s+=w[i];val+=v[i];}}cout<<val<<"\\n";`)],
  },
  "graph-kth-teleport": {
    solution: cpp(`int n,q;cin>>n>>q;const int L=30;static int up[L][200001];for(int i=1;i<=n;++i)cin>>up[0][i];
for(int j=1;j<L;++j){int*u=up[j],*w=up[j-1];for(int i=1;i<=n;++i)u[i]=w[w[i]];}
while(q--){int x;long long k;cin>>x>>k;for(int j=0;j<L;++j)if(k>>j&1)x=up[j][x];cout<<x<<"\\n";}`),
    // Keeping only twenty levels of jumps loses the high bits of k; stopping one jump short answers for k − 1.
    wrong: [cpp(`int n,q;cin>>n>>q;const int L=20;vector<vector<int>>up(L,vector<int>(n+1));for(int i=1;i<=n;++i)cin>>up[0][i];
for(int j=1;j<L;++j)for(int i=1;i<=n;++i)up[j][i]=up[j-1][up[j-1][i]];
while(q--){int x;long long k;cin>>x>>k;for(int j=0;j<L;++j)if(k>>j&1)x=up[j][x];cout<<x<<"\\n";}`), cpp(`int n,q;cin>>n>>q;const int L=30;vector<vector<int>>up(L,vector<int>(n+1));for(int i=1;i<=n;++i)cin>>up[0][i];
for(int j=1;j<L;++j)for(int i=1;i<=n;++i)up[j][i]=up[j-1][up[j-1][i]];
while(q--){int x;long long k;cin>>x>>k;if(k>0)--k;for(int j=0;j<L;++j)if(k>>j&1)x=up[j][x];cout<<x<<"\\n";}`)],
  },
  "ds-hotel-first-with-room": {
    solution: cpp(`int n,m;cin>>n>>m;int sz=1;while(sz<n)sz<<=1;vector<long long>t(2*sz,0);for(int i=0;i<n;++i)cin>>t[sz+i];for(int i=sz-1;i>0;--i)t[i]=max(t[2*i],t[2*i+1]);
for(int j=0;j<m;++j){long long r;cin>>r;int ans=0;if(t[1]>=r){int v=1;while(v<sz)v=t[2*v]>=r?2*v:2*v+1;ans=v-sz+1;t[v]-=r;for(v>>=1;v;v>>=1)t[v]=max(t[2*v],t[2*v+1]);}cout<<ans<<(j+1<m?' ':'\\n');}`),
    // Sending each group to the hotel with the most rooms ignores the order along the street; not reducing the rooms lets one hotel take every group.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>h(n);for(auto&x:h)cin>>x;for(int j=0;j<m;++j){long long r;cin>>r;int b=0;for(int i=1;i<n;++i)if(h[i]>h[b])b=i;int ans=0;if(h[b]>=r){h[b]-=r;ans=b+1;}cout<<ans<<(j+1<m?' ':'\\n');}`), cpp(`int n,m;cin>>n>>m;vector<long long>h(n);for(auto&x:h)cin>>x;for(int j=0;j<m;++j){long long r;cin>>r;int ans=0;for(int i=0;i<n;++i)if(h[i]>=r){ans=i+1;break;}cout<<ans<<(j+1<m?' ':'\\n');}`)],
  },
  "dp-candies-with-caps": {
    solution: cpp(`const int M=1000000007;int n,K;cin>>n>>K;vector<int>d(K+1,0),p(K+2,0);d[0]=1;
for(int i=0;i<n;++i){int a;cin>>a;p[0]=0;for(int x=0;x<=K;++x){int s=p[x]+d[x];if(s>=M)s-=M;p[x+1]=s;}for(int x=0;x<=K;++x){int lo=x-a>0?x-a:0;int s=p[x+1]-p[lo];if(s<0)s+=M;d[x]=s;}}
cout<<d[K]<<"\\n";`),
    // Letting a child take a_i + 1 candies breaks the cap by one; stopping one short of a_i forbids giving a child exactly their cap.
    wrong: [cpp(`const long long M=1000000007;int n,K;cin>>n>>K;vector<long long>d(K+1,0);d[0]=1;
for(int i=0;i<n;++i){int a;cin>>a;vector<long long>p(K+2,0);for(int x=0;x<=K;++x)p[x+1]=(p[x]+d[x])%M;for(int x=0;x<=K;++x)d[x]=(p[x+1]-p[max(0,x-a-1)]+M)%M;}
cout<<d[K]<<"\\n";`), cpp(`const long long M=1000000007;int n,K;cin>>n>>K;vector<long long>d(K+1,0);d[0]=1;
for(int i=0;i<n;++i){int a;cin>>a;vector<long long>p(K+2,0);for(int x=0;x<=K;++x)p[x+1]=(p[x]+d[x])%M;for(int x=0;x<=K;++x)d[x]=(p[x+1]-p[max(0,x-a+1)]+M)%M;}
cout<<d[K]<<"\\n";`)],
  },
  "math-sum-of-all-divisor-sums": {
    solution: cpp(`const long long M=1000000007;long long n;cin>>n;long long ans=0;
auto S=[&](long long a,long long b){__int128 s=(__int128)(a+b)*(b-a+1)/2;return (long long)(s%M);};
for(long long l=1;l<=n;){long long q=n/l,r=n/q;ans=(ans+(q%M)*S(l,r))%M;l=r+1;}cout<<ans<<"\\n";`),
    // Multiplying before reducing overflows 64 bits for the largest n; adding up n / d alone counts the divisors instead of summing them.
    wrong: [cpp(`const long long M=1000000007;long long n;cin>>n;long long ans=0;
auto S=[&](long long a,long long b){long long s=(a+b)*(b-a+1)/2;return s%M;};
for(long long l=1;l<=n;){long long q=n/l,r=n/q;ans=(ans+(q%M)*S(l,r))%M;l=r+1;}cout<<ans<<"\\n";`), cpp(`const long long M=1000000007;long long n;cin>>n;long long ans=0;
for(long long l=1;l<=n;){long long q=n/l,r=n/q;ans=(ans+(q%M)*((r-l+1)%M))%M;l=r+1;}cout<<ans<<"\\n";`)],
  },
  "ds-salary-range-with-updates": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>p(n);for(auto&x:p)cin>>x;vector<char>tp(q);vector<long long>A(q),Bv(q);vector<long long>vals(p.begin(),p.end());
for(int i=0;i<q;++i){cin>>tp[i]>>A[i]>>Bv[i];if(tp[i]=='!')vals.push_back(Bv[i]);}
sort(vals.begin(),vals.end());vals.erase(unique(vals.begin(),vals.end()),vals.end());int V=vals.size();vector<int>f(V+1,0);
auto add=[&](long long v,int d){int i=lower_bound(vals.begin(),vals.end(),v)-vals.begin()+1;for(;i<=V;i+=i&-i)f[i]+=d;};
auto sum=[&](int i){int s=0;for(;i>0;i-=i&-i)s+=f[i];return s;};
for(auto x:p)add(x,1);
for(int i=0;i<q;++i){if(tp[i]=='!'){add(p[A[i]-1],-1);p[A[i]-1]=Bv[i];add(Bv[i],1);}else{int hi=upper_bound(vals.begin(),vals.end(),Bv[i])-vals.begin();int lo=lower_bound(vals.begin(),vals.end(),A[i])-vals.begin();cout<<sum(hi)-sum(lo)<<"\\n";}}`),
    // Adding the new salary without taking away the old one counts a person twice; leaving out salaries equal to b ignores the closed upper end.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>p(n);for(auto&x:p)cin>>x;multiset<long long>s(p.begin(),p.end());
for(int i=0;i<q;++i){char c;long long a,b;cin>>c>>a>>b;if(c=='!'){p[a-1]=b;s.insert(b);}else{cout<<distance(s.lower_bound(a),s.upper_bound(b))<<"\\n";}}`), cpp(`int n,q;cin>>n>>q;vector<long long>p(n);for(auto&x:p)cin>>x;multiset<long long>s(p.begin(),p.end());
for(int i=0;i<q;++i){char c;long long a,b;cin>>c>>a>>b;if(c=='!'){s.erase(s.find(p[a-1]));p[a-1]=b;s.insert(b);}else{cout<<distance(s.lower_bound(a),s.lower_bound(b))<<"\\n";}}`)],
  },
  "dp-increasing-heights-max-beauty": {
    solution: cpp(`int n;cin>>n;vector<int>h(n);for(auto&x:h)cin>>x;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>f(n+1,0);long long best=0;
for(int i=0;i<n;++i){long long m=0;for(int j=h[i]-1;j>0;j-=j&-j)m=max(m,f[j]);long long v=m+a[i];best=max(best,v);for(int j=h[i];j<=n;j+=j&-j)f[j]=max(f[j],v);}
cout<<best<<"\\n";`),
    // Keeping the sum in an int overflows once three flowers of 10^9 stand in order; taking the best earlier flower regardless of height lets the heights go down.
    wrong: [cpp(`int n;cin>>n;vector<int>h(n);for(auto&x:h)cin>>x;vector<int>a(n);for(auto&x:a)cin>>x;vector<int>f(n+1,0);int best=0;
for(int i=0;i<n;++i){int m=0;for(int j=h[i]-1;j>0;j-=j&-j)m=max(m,f[j]);int v=m+a[i];best=max(best,v);for(int j=h[i];j<=n;j+=j&-j)f[j]=max(f[j],v);}
cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<int>h(n);for(auto&x:h)cin>>x;vector<long long>a(n);for(auto&x:a)cin>>x;long long s=0;for(auto x:a)s+=x;cout<<s<<"\\n";`)],
  },
  "graph-longest-path-or-infinite": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>A(m),Bv(m);vector<long long>X(m);vector<vector<int>>g(n+1),rg(n+1);for(int i=0;i<m;++i){cin>>A[i]>>Bv[i]>>X[i];g[A[i]].push_back(Bv[i]);rg[Bv[i]].push_back(A[i]);}
auto reach=[&](int s,vector<vector<int>>&G){vector<char>v(n+1,0);vector<int>st={s};v[s]=1;while(!st.empty()){int u=st.back();st.pop_back();for(int w:G[u])if(!v[w]){v[w]=1;st.push_back(w);}}return v;};
vector<char>f=reach(1,g),b=reach(n,rg);vector<int>E;for(int i=0;i<m;++i)if(f[A[i]]&&b[A[i]]&&f[Bv[i]]&&b[Bv[i]])E.push_back(i);
const long long NEG=LLONG_MIN/4;vector<long long>d(n+1,NEG);d[1]=0;
for(int it=0;it<n-1;++it){bool ch=false;for(int i:E)if(d[A[i]]>NEG&&d[A[i]]+X[i]>d[Bv[i]]){d[Bv[i]]=d[A[i]]+X[i];ch=true;}if(!ch)break;}
bool inf=false;for(int i:E)if(d[A[i]]>NEG&&d[A[i]]+X[i]>d[Bv[i]])inf=true;
cout<<(inf?-1:d[n])<<"\\n";`),
    // Calling every profitable loop infinite forgets that the loop must lead on to room n; stopping after n − 1 rounds never notices a loop at all.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<array<long long,3>>e(m);for(auto&x:e)cin>>x[0]>>x[1]>>x[2];const long long NEG=LLONG_MIN/4;vector<long long>d(n+1,NEG);d[1]=0;
for(int it=0;it<n-1;++it)for(auto&x:e)if(d[x[0]]>NEG&&d[x[0]]+x[2]>d[x[1]])d[x[1]]=d[x[0]]+x[2];
bool inf=false;for(auto&x:e)if(d[x[0]]>NEG&&d[x[0]]+x[2]>d[x[1]])inf=true;cout<<(inf?-1:d[n])<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<array<long long,3>>e(m);for(auto&x:e)cin>>x[0]>>x[1]>>x[2];const long long NEG=LLONG_MIN/4;vector<long long>d(n+1,NEG);d[1]=0;
for(int it=0;it<n-1;++it)for(auto&x:e)if(d[x[0]]>NEG&&d[x[0]]+x[2]>d[x[1]])d[x[1]]=d[x[0]]+x[2];
cout<<d[n]<<"\\n";`)],
  },
  "dp-two-wide-towers": {
    solution: cpp(`const long long M=1000000007;const int N=1000000;vector<long long>a(N+1),b(N+1);a[1]=b[1]=1;
for(int i=1;i<N;++i){a[i+1]=(4*a[i]+b[i])%M;b[i+1]=(a[i]+2*b[i])%M;}
int t;cin>>t;while(t--){int n;cin>>n;cout<<(a[n]+b[n])%M<<"\\n";}`),
    // Letting a wide block only stop rather than also grow upwards undercounts the towers whose top block spans both columns; letting a split row only start new blocks forgets the ways each column can continue.
    wrong: [cpp(`const long long M=1000000007;const int N=1000000;vector<long long>a(N+1),b(N+1);a[1]=b[1]=1;
for(int i=1;i<N;++i){a[i+1]=(4*a[i]+b[i])%M;b[i+1]=(a[i]+b[i])%M;}
int t;cin>>t;while(t--){int n;cin>>n;cout<<(a[n]+b[n])%M<<"\\n";}`), cpp(`const long long M=1000000007;const int N=1000000;vector<long long>a(N+1),b(N+1);a[1]=b[1]=1;
for(int i=1;i<N;++i){a[i+1]=(2*a[i]+b[i])%M;b[i+1]=(a[i]+2*b[i])%M;}
int t;cin>>t;while(t--){int n;cin>>n;cout<<(a[n]+b[n])%M<<"\\n";}`)],
  },
  "ds-max-prefix-sum-with-updates": {
    solution: cpp(`int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<long long>S(2*sz,0),B(2*sz,0);
auto pull=[&](int v){S[v]=S[2*v]+S[2*v+1];B[v]=max(B[2*v],S[2*v]+B[2*v+1]);};
for(int i=0;i<n;++i){long long x;cin>>x;S[sz+i]=x;B[sz+i]=max(0LL,x);}for(int v=sz-1;v>0;--v)pull(v);
while(q--){int tp;cin>>tp;if(tp==1){int k;long long u;cin>>k>>u;int v=sz+k-1;S[v]=u;B[v]=max(0LL,u);for(v>>=1;v;v>>=1)pull(v);}
 else{int a,b;cin>>a>>b;long long ls=0,lb=0;vector<int>right;int l=a-1+sz,r=b-1+sz+1;
  while(l<r){if(l&1){lb=max(lb,ls+B[l]);ls+=S[l];++l;}if(r&1){--r;right.push_back(r);}l>>=1;r>>=1;}
  for(int i=(int)right.size()-1;i>=0;--i){int v=right[i];lb=max(lb,ls+B[v]);ls+=S[v];}cout<<lb<<"\\n";}}`),
    // Leaving out the empty prefix reports a negative number for a segment that starts with a loss; never applying the updates answers from the original array.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int tp;cin>>tp;if(tp==1){int k;long long u;cin>>k>>u;a[k-1]=u;}else{int l,r;cin>>l>>r;long long s=0,b=LLONG_MIN;for(int i=l-1;i<r;++i){s+=a[i];b=max(b,s);}cout<<b<<"\\n";}}`), cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int tp;cin>>tp;if(tp==1){int k;long long u;cin>>k>>u;}else{int l,r;cin>>l>>r;long long s=0,b=0;for(int i=l-1;i<r;++i){s+=a[i];b=max(b,s);}cout<<b<<"\\n";}}`)],
  },
  "dp-permutations-by-signs": {
    solution: cpp(`const int M=1000000007;int n;string s;cin>>n>>s;vector<int>d(n+2,0),nd(n+2,0),p(n+2,0);d[1]=1;
for(int i=1;i<n;++i){p[0]=0;for(int j=1;j<=i;++j){int v=p[j-1]+d[j];if(v>=M)v-=M;p[j]=v;}bool lt=s[i-1]=='<';
 for(int j=1;j<=i+1;++j){int v=lt?p[j-1]:p[i]-p[j-1];if(v<0)v+=M;nd[j]=v;}swap(d,nd);}
long long ans=0;for(int j=1;j<=n;++j)ans+=d[j];cout<<ans%M<<"\\n";`),
    // Shifting the prefix range by one place counts the new element as equal to the old one; dropping the last sign counts permutations that ignore the final comparison.
    wrong: [cpp(`const long long M=1000000007;int n;string s;cin>>n>>s;vector<long long>d(n+1,0),nd(n+1);d[1]=1;
for(int i=1;i<n;++i){vector<long long>p(i+2,0);for(int j=1;j<=i;++j)p[j]=(p[j-1]+d[j])%M;
 for(int j=1;j<=i+1;++j)nd[j]=(s[i-1]=='<')?p[min(j,i)]:(p[i]-p[j-1]+M)%M;for(int j=1;j<=i+1;++j)d[j]=nd[j];}
long long ans=0;for(int j=1;j<=n;++j)ans=(ans+d[j])%M;cout<<ans<<"\\n";`), cpp(`const long long M=1000000007;int n;string s;cin>>n>>s;n--;vector<long long>d(n+1,0),nd(n+1);d[1]=1;
for(int i=1;i<n;++i){vector<long long>p(i+2,0);for(int j=1;j<=i;++j)p[j]=(p[j-1]+d[j])%M;
 for(int j=1;j<=i+1;++j)nd[j]=(s[i-1]=='<')?p[j-1]:(p[i]-p[j-1]+M)%M;for(int j=1;j<=i+1;++j)d[j]=nd[j];}
long long ans=0;for(int j=1;j<=n;++j)ans=(ans+d[j])%M;cout<<ans<<"\\n";`)],
  },
  "str-palindrome-queries-updates": {
    solution: cpp(`int n,q;cin>>n>>q;string s;cin>>s;const long long M1=1000000007,M2=998244353,B1=131,B2=137;vector<long long>p1(n+1,1),p2(n+1,1);for(int i=1;i<=n;++i){p1[i]=p1[i-1]*B1%M1;p2[i]=p2[i-1]*B2%M2;}
vector<long long>f1(n+1,0),f2(n+1,0),r1(n+1,0),r2(n+1,0);
auto add=[&](vector<long long>&f,int i,long long v,long long M){for(++i;i<=n;i+=i&-i)f[i]=(f[i]+v)%M;};
auto sum=[&](vector<long long>&f,int i,long long M){long long s2=0;for(;i>0;i-=i&-i)s2+=f[i];return s2%M;};
auto put=[&](int i,int c,int sg){long long a=(c*p1[i]%M1*sg+M1)%M1,b=(c*p2[i]%M2*sg+M2)%M2,ra=(c*p1[n-1-i]%M1*sg+M1)%M1,rb=(c*p2[n-1-i]%M2*sg+M2)%M2;add(f1,i,a,M1);add(f2,i,b,M2);add(r1,i,ra,M1);add(r2,i,rb,M2);};
for(int i=0;i<n;++i)put(i,s[i],1);
while(q--){int tp;cin>>tp;if(tp==1){int k;char x;cin>>k>>x;--k;put(k,s[k],-1);s[k]=x;put(k,x,1);}
 else{int a,b;cin>>a>>b;--a;--b;long long h1=(sum(f1,b+1,M1)-sum(f1,a,M1)+M1)%M1,g1=(sum(r1,b+1,M1)-sum(r1,a,M1)+M1)%M1;long long h2=(sum(f2,b+1,M2)-sum(f2,a,M2)+M2)%M2,g2=(sum(r2,b+1,M2)-sum(r2,a,M2)+M2)%M2;
  bool ok=h1*p1[n-1-b]%M1==g1*p1[a]%M1&&h2*p2[n-1-b]%M2==g2*p2[a]%M2;cout<<(ok?"YES":"NO")<<"\\n";}}`),
    // Checking only the first and last letters accepts pieces like abca; never applying the letter changes answers about the old string.
    wrong: [cpp(`int n,q;cin>>n>>q;string s;cin>>s;while(q--){int tp;cin>>tp;if(tp==1){int k;char x;cin>>k>>x;s[k-1]=x;}else{int a,b;cin>>a>>b;cout<<(s[a-1]==s[b-1]?"YES":"NO")<<"\\n";}}`), cpp(`int n,q;cin>>n>>q;string s;cin>>s;while(q--){int tp;cin>>tp;if(tp==1){int k;char x;cin>>k>>x;}else{int a,b;cin>>a>>b;bool ok=true;for(int i=a-1,j=b-1;i<j;++i,--j)if(s[i]!=s[j])ok=false;cout<<(ok?"YES":"NO")<<"\\n";}}`)],
  },
  "tree-connected-sets-through-vertex": {
    solution: cpp(`int n;long long M;cin>>n>>M;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>order={1},par(n+1,0);par[1]=-1;for(size_t k=0;k<order.size();++k){int u=order[k];for(int v:g[u])if(v!=par[u]){par[v]=u;order.push_back(v);}}
vector<long long>dn(n+1,1),up(n+1,1);for(int k=n-1;k>0;--k){int u=order[k];dn[par[u]]=dn[par[u]]*((dn[u]+1)%M)%M;}
for(int k=0;k<n;++k){int u=order[k];vector<int>ch;for(int v:g[u])if(v!=par[u])ch.push_back(v);int c=ch.size();vector<long long>pre(c+1,1),suf(c+1,1);
 for(int i=0;i<c;++i)pre[i+1]=pre[i]*((dn[ch[i]]+1)%M)%M;for(int i=c-1;i>=0;--i)suf[i]=suf[i+1]*((dn[ch[i]]+1)%M)%M;
 for(int i=0;i<c;++i){long long without=pre[i]*suf[i+1]%M*up[u]%M;up[ch[i]]=(without+1)%M;}}
for(int v=1;v<=n;++v)cout<<dn[v]%M*up[v]%M<<"\\n";`),
    // Counting only the sets that lie below each vertex ignores everything on the parent's side; forgetting that the parent's side may also be left out entirely (the + 1) forces the parent to be black.
    wrong: [cpp(`int n;long long M;cin>>n>>M;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>order={1},par(n+1,0);par[1]=-1;for(size_t k=0;k<order.size();++k){int u=order[k];for(int v:g[u])if(v!=par[u]){par[v]=u;order.push_back(v);}}
vector<long long>dn(n+1,1);for(int k=n-1;k>0;--k){int u=order[k];dn[par[u]]=dn[par[u]]*((dn[u]+1)%M)%M;}
for(int v=1;v<=n;++v)cout<<dn[v]%M<<"\\n";`), cpp(`int n;long long M;cin>>n>>M;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>order={1},par(n+1,0);par[1]=-1;for(size_t k=0;k<order.size();++k){int u=order[k];for(int v:g[u])if(v!=par[u]){par[v]=u;order.push_back(v);}}
vector<long long>dn(n+1,1),up(n+1,1);for(int k=n-1;k>0;--k){int u=order[k];dn[par[u]]=dn[par[u]]*((dn[u]+1)%M)%M;}
for(int k=0;k<n;++k){int u=order[k];vector<int>ch;for(int v:g[u])if(v!=par[u])ch.push_back(v);int c=ch.size();vector<long long>pre(c+1,1),suf(c+1,1);
 for(int i=0;i<c;++i)pre[i+1]=pre[i]*((dn[ch[i]]+1)%M)%M;for(int i=c-1;i>=0;--i)suf[i]=suf[i+1]*((dn[ch[i]]+1)%M)%M;
 for(int i=0;i<c;++i){long long without=pre[i]*suf[i+1]%M*up[u]%M;up[ch[i]]=without%M;}}
for(int v=1;v<=n;++v)cout<<dn[v]%M*up[v]%M<<"\\n";`)],
  },
  "sort-bubble-swaps-and-passes": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long sw=0,ps=0;
for(;;){bool any=false;for(int i=0;i+1<n;++i)if(a[i]>a[i+1]){swap(a[i],a[i+1]);++sw;any=true;}if(!any)break;++ps;}
cout<<sw<<" "<<ps<<"\\n";`),
    // Counting the last, empty pass reports one pass too many; counting pairs with a_i ≥ a_j as out of order swaps equal elements that bubble sort leaves alone.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long sw=0,ps=0;
for(;;){bool any=false;for(int i=0;i+1<n;++i)if(a[i]>a[i+1]){swap(a[i],a[i+1]);++sw;any=true;}++ps;if(!any)break;}
cout<<sw<<" "<<ps<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long inv=0,mx=0;
for(int j=0;j<n;++j){long long c=0;for(int i=0;i<j;++i)if(a[i]>=a[j])++c;inv+=c;mx=max(mx,c);}cout<<inv<<" "<<mx<<"\\n";`)],
  },
  "math-bezout-smallest-x": {
    solution: cpp(`int t;cin>>t;while(t--){long long a,b;cin>>a>>b;long long x0=1,y0=0,x1=0,y1=1,r0=a,r1=b;
while(r1){long long q=r0/r1,w;w=r0-q*r1;r0=r1;r1=w;w=x0-q*x1;x0=x1;x1=w;w=y0-q*y1;y0=y1;y1=w;}
long long g=r0,m=b/g;long long x=((x0%m)+m)%m;long long y=(g-a*x)/b;cout<<g<<" "<<x<<" "<<y<<"\\n";}`),
    // Printing the coefficients exactly as the extended algorithm leaves them gives a negative x half the time; shifting x by b instead of b / g can leave it at b / g or above when g > 1.
    wrong: [cpp(`int t;cin>>t;while(t--){long long a,b;cin>>a>>b;long long x0=1,y0=0,x1=0,y1=1,r0=a,r1=b;
while(r1){long long q=r0/r1,w;w=r0-q*r1;r0=r1;r1=w;w=x0-q*x1;x0=x1;x1=w;w=y0-q*y1;y0=y1;y1=w;}
cout<<r0<<" "<<x0<<" "<<y0<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long a,b;cin>>a>>b;long long x0=1,y0=0,x1=0,y1=1,r0=a,r1=b;
while(r1){long long q=r0/r1,w;w=r0-q*r1;r0=r1;r1=w;w=x0-q*x1;x0=x1;x1=w;w=y0-q*y1;y0=y1;y1=w;}
long long g=r0;long long x=((x0%b)+b)%b;long long y=(g-a*x)/b;cout<<g<<" "<<x<<" "<<y<<"\\n";}`)],
  },
  "bs-parallel-first-day-watered": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>p(n+1);for(int i=1;i<=n;++i)cin>>p[i];vector<long long>X(m+1);vector<vector<int>>st(n+2),en(n+2);
for(int j=1;j<=m;++j){int l,r;cin>>l>>r>>X[j];st[l].push_back(j);en[r+1].push_back(j);}
int sz=1;while(sz<m)sz<<=1;vector<long long>T(2*sz,0);
auto upd=[&](int j,long long v){int i=sz+j-1;T[i]+=v;for(i>>=1;i;i>>=1)T[i]=T[2*i]+T[2*i+1];};
for(int i=1;i<=n;++i){for(int j:en[i])upd(j,-X[j]);for(int j:st[i])upd(j,X[j]);
 long long ans=-1;if(T[1]>=p[i]){long long need=p[i];int v=1;while(v<sz){if(T[2*v]>=need)v=2*v;else{need-=T[2*v];v=2*v+1;}}ans=v-sz+1;}
 cout<<ans<<(i==n?"\\n":" ");}`),
    // Waiting for strictly more than p_i litres answers a day late when a bed gets exactly what it needs; treating r_j as excluded stops each day's watering one bed short.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>p(n+1);for(int i=1;i<=n;++i)cin>>p[i];vector<long long>X(m+1);vector<vector<int>>st(n+2),en(n+2);
for(int j=1;j<=m;++j){int l,r;cin>>l>>r>>X[j];st[l].push_back(j);en[r+1].push_back(j);}
int sz=1;while(sz<m)sz<<=1;vector<long long>T(2*sz,0);
auto upd=[&](int j,long long v){int i=sz+j-1;T[i]+=v;for(i>>=1;i;i>>=1)T[i]=T[2*i]+T[2*i+1];};
for(int i=1;i<=n;++i){for(int j:en[i])upd(j,-X[j]);for(int j:st[i])upd(j,X[j]);
 long long ans=-1;if(T[1]>p[i]){long long need=p[i];int v=1;while(v<sz){if(T[2*v]>need)v=2*v;else{need-=T[2*v];v=2*v+1;}}ans=v-sz+1;}
 cout<<ans<<(i==n?"\\n":" ");}`), cpp(`int n,m;cin>>n>>m;vector<long long>p(n+1);for(int i=1;i<=n;++i)cin>>p[i];vector<long long>X(m+1);vector<vector<int>>st(n+2),en(n+2);
for(int j=1;j<=m;++j){int l,r;cin>>l>>r>>X[j];st[l].push_back(j);en[r].push_back(j);}
int sz=1;while(sz<m)sz<<=1;vector<long long>T(2*sz,0);
auto upd=[&](int j,long long v){int i=sz+j-1;T[i]+=v;for(i>>=1;i;i>>=1)T[i]=T[2*i]+T[2*i+1];};
for(int i=1;i<=n;++i){for(int j:en[i])upd(j,-X[j]);for(int j:st[i])upd(j,X[j]);
 long long ans=-1;if(T[1]>=p[i]){long long need=p[i];int v=1;while(v<sz){if(T[2*v]>=need)v=2*v;else{need-=T[2*v];v=2*v+1;}}ans=v-sz+1;}
 cout<<ans<<(i==n?"\\n":" ");}`)],
  },
  "math-brackets-complete-prefix": {
    solution: cpp(`const long long M=1000000007;int n;string s;cin>>n>>s;int bal=0;for(char c:s){bal+=c=='('?1:-1;if(bal<0){cout<<0<<"\\n";return 0;}}
int k=n-(int)s.size();if(bal>k||(k-bal)%2){cout<<0<<"\\n";return 0;}
vector<long long>f(k+1),inv(k+1);f[0]=1;for(int i=1;i<=k;++i)f[i]=f[i-1]*i%M;
auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};
inv[k]=pw(f[k],M-2);for(int i=k;i>0;--i)inv[i-1]=inv[i]*i%M;
auto C=[&](int a,int b)->long long{if(b<0||b>a)return 0;return f[a]*inv[b]%M*inv[a-b]%M;};
int u=(k-bal)/2;cout<<((C(k,u)-C(k,u-1))%M+M)%M<<"\\n";`),
    // Checking only the final balance of s misses a prefix that dips below zero in the middle; counting every arrangement of the remaining brackets forgets the reflection that removes the ones that dip below zero later.
    wrong: [cpp(`const long long M=1000000007;int n;string s;cin>>n>>s;int bal=0;for(char c:s)bal+=c=='('?1:-1;
int k=n-(int)s.size();if(bal<0||bal>k||(k-bal)%2){cout<<0<<"\\n";return 0;}
vector<long long>f(k+1),inv(k+1);f[0]=1;for(int i=1;i<=k;++i)f[i]=f[i-1]*i%M;
auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};
inv[k]=pw(f[k],M-2);for(int i=k;i>0;--i)inv[i-1]=inv[i]*i%M;
auto C=[&](int a,int b)->long long{if(b<0||b>a)return 0;return f[a]*inv[b]%M*inv[a-b]%M;};
int u=(k-bal)/2;cout<<((C(k,u)-C(k,u-1))%M+M)%M<<"\\n";`), cpp(`const long long M=1000000007;int n;string s;cin>>n>>s;int bal=0;for(char c:s){bal+=c=='('?1:-1;if(bal<0){cout<<0<<"\\n";return 0;}}
int k=n-(int)s.size();if(bal>k||(k-bal)%2){cout<<0<<"\\n";return 0;}
vector<long long>f(k+1),inv(k+1);f[0]=1;for(int i=1;i<=k;++i)f[i]=f[i-1]*i%M;
auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};
inv[k]=pw(f[k],M-2);for(int i=k;i>0;--i)inv[i-1]=inv[i]*i%M;
int u=(k-bal)/2;cout<<f[k]*inv[u]%M*inv[k-u]%M<<"\\n";`)],
  },
  "adv-persistent-kth-smallest": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>v(a);sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());int V=v.size();
static int Lc[4000005],Rc[4000005],C[4000005];int cnt=1;vector<int>root(n+1,0);
auto ins=[&](auto&&self,int prev,int lo,int hi,int pos)->int{int cur=cnt++;Lc[cur]=Lc[prev];Rc[cur]=Rc[prev];C[cur]=C[prev]+1;
 if(lo<hi){int mid=(lo+hi)/2;if(pos<=mid){int c=self(self,Lc[prev],lo,mid,pos);Lc[cur]=c;}else{int c=self(self,Rc[prev],mid+1,hi,pos);Rc[cur]=c;}}return cur;};
for(int i=0;i<n;++i){int pos=lower_bound(v.begin(),v.end(),a[i])-v.begin();root[i+1]=ins(ins,root[i],0,V-1,pos);}
while(q--){int l,r,k;cin>>l>>r>>k;int u=root[r],w=root[l-1],lo=0,hi=V-1;
 while(lo<hi){int mid=(lo+hi)/2;int c=C[Lc[u]]-C[Lc[w]];if(k<=c){u=Lc[u];w=Lc[w];hi=mid;}else{k-=c;u=Rc[u];w=Rc[w];lo=mid+1;}}
 cout<<v[lo]<<"\\n";}`),
    // Subtracting the version after a_l instead of the one before it leaves a_l out of its own range; walking right when the left half holds enough answers the k-th largest.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>v(a);sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());int V=v.size();
int cap=n*20+5;vector<int>Lc(cap,0),Rc(cap,0),C(cap,0);int cnt=1;vector<int>root(n+1,0);
auto ins=[&](auto&&self,int prev,int lo,int hi,int pos)->int{int cur=cnt++;Lc[cur]=Lc[prev];Rc[cur]=Rc[prev];C[cur]=C[prev]+1;
 if(lo<hi){int mid=(lo+hi)/2;if(pos<=mid){int c=self(self,Lc[prev],lo,mid,pos);Lc[cur]=c;}else{int c=self(self,Rc[prev],mid+1,hi,pos);Rc[cur]=c;}}return cur;};
for(int i=0;i<n;++i){int pos=lower_bound(v.begin(),v.end(),a[i])-v.begin();root[i+1]=ins(ins,root[i],0,V-1,pos);}
while(q--){int l,r,k;cin>>l>>r>>k;int u=root[r],w=root[l],lo=0,hi=V-1;
 while(lo<hi){int mid=(lo+hi)/2;int c=C[Lc[u]]-C[Lc[w]];if(k<=c){u=Lc[u];w=Lc[w];hi=mid;}else{k-=c;u=Rc[u];w=Rc[w];lo=mid+1;}}
 cout<<v[lo]<<"\\n";}`), cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int l,r,k;cin>>l>>r>>k;vector<long long>b(a.begin()+l-1,a.begin()+r);sort(b.rbegin(),b.rend());cout<<b[k-1]<<"\\n";}`)],
  },
  "str-eertree-distinct-palindromes": {
    solution: cpp(`string s;cin>>s;int n=s.size();vector<array<int,26>>nx(n+3);vector<int>len(n+3,0),lk(n+3,0);
len[1]=-1;lk[1]=1;len[2]=0;lk[2]=1;int sz=3,last=2;
for(int i=0;i<n;++i){int c=s[i]-'a';int cur=last;while(true){int L=len[cur];if(i-1-L>=0&&s[i-1-L]==s[i])break;cur=lk[cur];}
 if(nx[cur][c]){last=nx[cur][c];continue;}
 int w=sz++;len[w]=len[cur]+2;if(len[w]==1)lk[w]=2;else{int p=lk[cur];while(true){int L=len[p];if(i-1-L>=0&&s[i-1-L]==s[i])break;p=lk[p];}lk[w]=nx[p][c];}
 nx[cur][c]=w;last=w;}
cout<<sz-3<<"\\n";`),
    // Counting every palindromic occurrence counts a repeated palindrome once per place; keeping only the odd-length palindromes misses aa, abba and the rest of the even ones.
    wrong: [cpp(`string s;cin>>s;int n=s.size();long long c=0;for(int m=0;m<n;++m){for(int l=m,r=m;l>=0&&r<n&&s[l]==s[r];--l,++r)++c;for(int l=m,r=m+1;l>=0&&r<n&&s[l]==s[r];--l,++r)++c;}cout<<c<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();vector<array<int,26>>nx(n+3);vector<int>len(n+3,0),lk(n+3,0);
len[1]=-1;lk[1]=1;len[2]=0;lk[2]=1;int sz=3,last=2;
for(int i=0;i<n;++i){int c=s[i]-'a';int cur=last;while(true){int L=len[cur];if(i-1-L>=0&&s[i-1-L]==s[i])break;cur=lk[cur];}
 if(nx[cur][c]){last=nx[cur][c];continue;}
 int w=sz++;len[w]=len[cur]+2;if(len[w]==1)lk[w]=2;else{int p=lk[cur];while(true){int L=len[p];if(i-1-L>=0&&s[i-1-L]==s[i])break;p=lk[p];}lk[w]=nx[p][c];}
 nx[cur][c]=w;last=w;}
int odd=0;for(int v=3;v<sz;++v)if(len[v]%2)++odd;cout<<odd<<"\\n";`)],
  },
  "adv-treap-reverse-and-move": {
    solution: cpp(`int n,m;cin>>n>>m;string s;cin>>s;static int L[100005],R[100005],S[100005];static unsigned P[100005];static char F[100005];
mt19937 rng(12345);for(int i=1;i<=n;++i){P[i]=rng();S[i]=1;}
auto split=[&](auto&&self,int t,int k,int&a,int&b)->void{if(!t){a=b=0;return;}
 if(F[t]){int x=L[t];L[t]=R[t];R[t]=x;F[L[t]]^=1;F[R[t]]^=1;F[t]=0;}
 if(S[L[t]]<k){int x,y;self(self,R[t],k-S[L[t]]-1,x,y);R[t]=x;a=t;b=y;}else{int x,y;self(self,L[t],k,x,y);L[t]=y;a=x;b=t;}S[t]=1+S[L[t]]+S[R[t]];};
auto merge=[&](auto&&self,int a,int b)->int{if(!a)return b;if(!b)return a;
 if(P[a]>P[b]){if(F[a]){int x=L[a];L[a]=R[a];R[a]=x;F[L[a]]^=1;F[R[a]]^=1;F[a]=0;}int c=self(self,R[a],b);R[a]=c;S[a]=1+S[L[a]]+S[R[a]];return a;}
 if(F[b]){int x=L[b];L[b]=R[b];R[b]=x;F[L[b]]^=1;F[R[b]]^=1;F[b]=0;}int c=self(self,a,L[b]);L[b]=c;S[b]=1+S[L[b]]+S[R[b]];return b;};
int root=0;for(int i=1;i<=n;++i)root=merge(merge,root,i);
while(m--){int t,l,r;cin>>t>>l>>r;int a,b,c,d;split(split,root,l-1,a,b);split(split,b,r-l+1,c,d);
 if(t==1){F[c]^=1;root=merge(merge,merge(merge,a,c),d);}else root=merge(merge,merge(merge,a,d),c);}
string out;out.reserve(n);vector<int>stk;int cur=root;
while(cur||!stk.empty()){while(cur){if(F[cur]){int x=L[cur];L[cur]=R[cur];R[cur]=x;F[L[cur]]^=1;F[R[cur]]^=1;F[cur]=0;}stk.push_back(cur);cur=L[cur];}cur=stk.back();stk.pop_back();out+=s[cur-1];cur=R[cur];}
cout<<out<<"\\n";`),
    // Putting the cut piece at the front instead of the end reads "move" the wrong way round; cutting one letter too few reverses or moves l to r − 1.
    wrong: [cpp(`int n,m;cin>>n>>m;string s;cin>>s;while(m--){int t,l,r;cin>>t>>l>>r;if(t==1)reverse(s.begin()+l-1,s.begin()+r);else{string p=s.substr(l-1,r-l+1);s.erase(l-1,r-l+1);s=p+s;}}cout<<s<<"\\n";`), cpp(`int n,m;cin>>n>>m;string s;cin>>s;while(m--){int t,l,r;cin>>t>>l>>r;if(t==1)reverse(s.begin()+l-1,s.begin()+r-1);else{string p=s.substr(l-1,r-l);s.erase(l-1,r-l);s+=p;}}cout<<s<<"\\n";`)],
  },
  "tree-virtual-sum-pair-distances": {
    solution: cpp(`int n,q;cin>>n>>q;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
const int LG=18;static int up[18][200005],dep[200005],tin[200005],tout[200005],it[200005],vp[200005];static char vis[200005],mk[200005];static long long cnt[200005];
int timer=0;vector<int>st={1};vis[1]=1;up[0][1]=1;tin[1]=timer++;
while(!st.empty()){int u=st.back();if(it[u]<(int)g[u].size()){int w=g[u][it[u]++];if(!vis[w]){vis[w]=1;up[0][w]=u;dep[w]=dep[u]+1;tin[w]=timer++;st.push_back(w);}}else{tout[u]=timer;st.pop_back();}}
for(int j=1;j<LG;++j)for(int v=1;v<=n;++v)up[j][v]=up[j-1][up[j-1][v]];
auto anc=[&](int a,int b){return tin[a]<=tin[b]&&tout[b]<=tout[a];};
auto lca=[&](int a,int b){if(anc(a,b))return a;if(anc(b,a))return b;for(int j=LG-1;j>=0;--j)if(!anc(up[j][a],b))a=up[j][a];return up[0][a];};
auto byTin=[&](int a,int b){return tin[a]<tin[b];};
while(q--){int k;cin>>k;vector<int>vs(k);for(auto&x:vs){cin>>x;mk[x]=1;}sort(vs.begin(),vs.end(),byTin);
 vector<int>all(vs);for(int i=0;i+1<k;++i)all.push_back(lca(vs[i],vs[i+1]));sort(all.begin(),all.end(),byTin);all.erase(unique(all.begin(),all.end()),all.end());
 vector<int>stk;for(int v:all){while(!stk.empty()&&!anc(stk.back(),v))stk.pop_back();vp[v]=stk.empty()?0:stk.back();stk.push_back(v);cnt[v]=mk[v];}
 long long ans=0;for(int i=(int)all.size()-1;i>=0;--i){int v=all[i];if(vp[v]){ans+=cnt[v]*(k-cnt[v])*(long long)(dep[v]-dep[vp[v]]);cnt[vp[v]]+=cnt[v];}}
 for(int v:all){mk[v]=0;cnt[v]=0;}cout<<ans<<"\\n";}`),
    // Summing the distances between neighbours in DFS order and halving gives the size of the connecting subtree, not the pairwise total; counting ordered pairs doubles every answer.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
const int LG=18;vector<vector<int>>up(LG,vector<int>(n+1,1));vector<int>dep(n+1,0),tin(n+1,0),tout(n+1,0),it(n+1,0);vector<char>vis(n+1,0);
int timer=0;vector<int>st={1};vis[1]=1;tin[1]=timer++;
while(!st.empty()){int u=st.back();if(it[u]<(int)g[u].size()){int w=g[u][it[u]++];if(!vis[w]){vis[w]=1;up[0][w]=u;dep[w]=dep[u]+1;tin[w]=timer++;st.push_back(w);}}else{tout[u]=timer;st.pop_back();}}
for(int j=1;j<LG;++j)for(int v=1;v<=n;++v)up[j][v]=up[j-1][up[j-1][v]];
auto anc=[&](int a,int b){return tin[a]<=tin[b]&&tout[b]<=tout[a];};
auto lca=[&](int a,int b){if(anc(a,b))return a;if(anc(b,a))return b;for(int j=LG-1;j>=0;--j)if(!anc(up[j][a],b))a=up[j][a];return up[0][a];};
while(q--){int k;cin>>k;vector<int>vs(k);for(auto&x:vs)cin>>x;sort(vs.begin(),vs.end(),[&](int a,int b){return tin[a]<tin[b];});
 long long s=0;for(int i=0;i<k;++i){int a=vs[i],b=vs[(i+1)%k];s+=dep[a]+dep[b]-2*dep[lca(a,b)];}cout<<s/2<<"\\n";}`), cpp(`int n,q;cin>>n>>q;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}
while(q--){int k;cin>>k;vector<int>vs(k);for(auto&x:vs)cin>>x;long long s=0;for(int i=0;i<k;++i){vector<int>d(n+1,-1);queue<int>Q;Q.push(vs[i]);d[vs[i]]=0;while(!Q.empty()){int u=Q.front();Q.pop();for(int w:g[u])if(d[w]<0){d[w]=d[u]+1;Q.push(w);}}for(int j=0;j<k;++j)s+=d[vs[j]];}cout<<s<<"\\n";}`)],
  },
  "tree-isomorphism-unrooted": {
    solution: cpp(`int t;cin>>t;map<vector<int>,int>ids;
auto readTree=[&](int n){vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}return g;};
auto centers=[&](vector<vector<int>>&g,int n){vector<int>deg(n+1,0),leaves;for(int v=1;v<=n;++v){deg[v]=g[v].size();if(deg[v]<=1)leaves.push_back(v);}
 int rem=n;while(rem>2){vector<int>nl;for(int v:leaves){--rem;for(int w:g[v])if(--deg[w]==1)nl.push_back(w);}leaves=nl;}return leaves;};
auto look=[&](vector<int>&k){auto f=ids.find(k);if(f!=ids.end())return f->second;int v=ids.size();ids.emplace(k,v);return v;};
auto canon=[&](vector<vector<int>>&g,int n,vector<int>&c){int r=c[0];vector<int>order,par(n+1,0);order.reserve(n);order.push_back(r);
 for(size_t i=0;i<order.size();++i){int u=order[i];for(int w:g[u])if(w!=par[u]){par[w]=u;order.push_back(w);}}
 vector<int>id(n+1,0);vector<vector<int>>kids(n+1);
 for(int i=n-1;i>=0;--i){int u=order[i];vector<int>&k=kids[u];sort(k.begin(),k.end());id[u]=look(k);if(par[u])kids[par[u]].push_back(id[u]);}
 if(c.size()==1)return make_pair(id[r],-1);
 vector<int>k=kids[r];k.erase(lower_bound(k.begin(),k.end(),id[c[1]]));int a=look(k),b=id[c[1]];return make_pair(min(a,b),max(a,b));};
while(t--){int n;cin>>n;auto g1=readTree(n);auto g2=readTree(n);auto c1=centers(g1,n),c2=centers(g2,n);
 bool ok=c1.size()==c2.size()&&canon(g1,n,c1)==canon(g2,n,c2);
 cout<<(ok?"YES":"NO")<<"\\n";}`),
    // Comparing sorted degree lists calls two different spiders the same; rooting both trees at vertex 1 compares the trees as they happen to be numbered.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>d1(n+1,0),d2(n+1,0);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;d1[a]++;d1[b]++;}for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;d2[a]++;d2[b]++;}
 sort(d1.begin(),d1.end());sort(d2.begin(),d2.end());cout<<(d1==d2?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;map<vector<int>,int>ids;
auto readTree=[&](int n){vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}return g;};
auto rootId=[&](vector<vector<int>>&g,int n,int r){vector<int>order,par(n+1,0);order.push_back(r);
 for(size_t i=0;i<order.size();++i){int u=order[i];for(int w:g[u])if(w!=par[u]){par[w]=u;order.push_back(w);}}
 vector<int>id(n+1,0);vector<vector<int>>kids(n+1);
 for(int i=n-1;i>=0;--i){int u=order[i];vector<int>&k=kids[u];sort(k.begin(),k.end());auto f=ids.find(k);int v;if(f==ids.end()){v=ids.size();ids.emplace(k,v);}else v=f->second;id[u]=v;if(par[u])kids[par[u]].push_back(v);}
 return id[r];};
while(t--){int n;cin>>n;auto g1=readTree(n);auto g2=readTree(n);cout<<(rootId(g1,n,1)==rootId(g2,n,1)?"YES":"NO")<<"\\n";}`)],
  },
  "greedy-weighted-completion-order": {
    solution: cpp(`int n;cin>>n;vector<long long>t(n),w(n);for(int i=0;i<n;++i)cin>>t[i]>>w[i];vector<int>id(n);iota(id.begin(),id.end(),0);
sort(id.begin(),id.end(),[&](int i,int j){return t[i]*w[j]<t[j]*w[i];});
long long T=0,ans=0;for(int i:id){T+=t[i];ans+=w[i]*T;}cout<<ans<<"\\n";`),
    // Shortest order first ignores the weights and heaviest first ignores the durations; comparing t_i / w_i with integer division treats 5/3 and 4/3 as equal and keeps the input order.
    wrong: [cpp(`int n;cin>>n;vector<long long>t(n),w(n);for(int i=0;i<n;++i)cin>>t[i]>>w[i];vector<int>id(n);iota(id.begin(),id.end(),0);
sort(id.begin(),id.end(),[&](int i,int j){return t[i]<t[j];});
long long T=0,ans=0;for(int i:id){T+=t[i];ans+=w[i]*T;}cout<<ans<<"\\n";`), cpp(`int n;cin>>n;vector<long long>t(n),w(n);for(int i=0;i<n;++i)cin>>t[i]>>w[i];vector<int>id(n);iota(id.begin(),id.end(),0);
sort(id.begin(),id.end(),[&](int i,int j){return w[i]>w[j];});
long long T=0,ans=0;for(int i:id){T+=t[i];ans+=w[i]*T;}cout<<ans<<"\\n";`), cpp(`int n;cin>>n;vector<long long>t(n),w(n);for(int i=0;i<n;++i)cin>>t[i]>>w[i];vector<int>id(n);iota(id.begin(),id.end(),0);
stable_sort(id.begin(),id.end(),[&](int i,int j){return t[i]/w[i]<t[j]/w[j];});
long long T=0,ans=0;for(int i:id){T+=t[i];ans+=w[i]*T;}cout<<ans<<"\\n";`)],
  },
  "math-divisible-by-exactly-m": {
    solution: cpp(`long long N;int k,m;cin>>N>>k>>m;vector<long long>a(k);for(auto&x:a)cin>>x;
int F=1<<k;vector<long long>L(F);L[0]=1;vector<__int128>g(k+1,0);g[0]=N;
for(int S=1;S<F;++S){int b=__builtin_ctz(S);long long p=L[S&(S-1)],v;
 if(p>N)v=N+1;else{long long q=p/__gcd(p,a[b]);__int128 t=(__int128)q*a[b];v=t>N?N+1:(long long)t;}
 L[S]=v;if(v<=N)g[__builtin_popcount(S)]+=N/v;}
vector<vector<long long>>C(k+1,vector<long long>(k+1,0));for(int i=0;i<=k;++i){C[i][0]=1;for(int j=1;j<=i;++j)C[i][j]=C[i-1][j-1]+C[i-1][j];}
__int128 ans=0;for(int s=m;s<=k;++s){__int128 t=(__int128)C[s][m]*g[s];if((s-m)%2)ans-=t;else ans+=t;}
cout<<(long long)ans<<"\\n";`),
    // Dropping the binomial factor C(|S|, m) counts the numbers with more than m divisors the wrong number of times; taking the lcm as a plain product is wrong as soon as two a_i share a factor; and an lcm that overflows a 64-bit integer wraps to a small or negative number instead of being treated as larger than N.
    wrong: [cpp(`long long N;int k,m;cin>>N>>k>>m;vector<long long>a(k);for(auto&x:a)cin>>x;
int F=1<<k;vector<long long>L(F);L[0]=1;vector<__int128>g(k+1,0);g[0]=N;
for(int S=1;S<F;++S){int b=__builtin_ctz(S);long long p=L[S&(S-1)],v;
 if(p>N)v=N+1;else{long long q=p/__gcd(p,a[b]);__int128 t=(__int128)q*a[b];v=t>N?N+1:(long long)t;}
 L[S]=v;if(v<=N)g[__builtin_popcount(S)]+=N/v;}
__int128 ans=0;for(int s=m;s<=k;++s){if((s-m)%2)ans-=g[s];else ans+=g[s];}
cout<<(long long)ans<<"\\n";`), cpp(`long long N;int k,m;cin>>N>>k>>m;vector<long long>a(k);for(auto&x:a)cin>>x;
int F=1<<k;vector<long long>L(F);L[0]=1;vector<__int128>g(k+1,0);g[0]=N;
for(int S=1;S<F;++S){int b=__builtin_ctz(S);long long p=L[S&(S-1)],v;
 if(p>N)v=N+1;else{__int128 t=(__int128)p*a[b];v=t>N?N+1:(long long)t;}
 L[S]=v;if(v<=N)g[__builtin_popcount(S)]+=N/v;}
vector<vector<long long>>C(k+1,vector<long long>(k+1,0));for(int i=0;i<=k;++i){C[i][0]=1;for(int j=1;j<=i;++j)C[i][j]=C[i-1][j-1]+C[i-1][j];}
__int128 ans=0;for(int s=m;s<=k;++s){__int128 t=(__int128)C[s][m]*g[s];if((s-m)%2)ans-=t;else ans+=t;}
cout<<(long long)ans<<"\\n";`), cpp(`long long N;int k,m;cin>>N>>k>>m;vector<long long>a(k);for(auto&x:a)cin>>x;
int F=1<<k;vector<long long>L(F);L[0]=1;vector<__int128>g(k+1,0);g[0]=N;
for(int S=1;S<F;++S){int b=__builtin_ctz(S);long long p=L[S&(S-1)],v;
 if(p>N)v=N+1;else{long long q=p/__gcd(p,a[b]);v=q*a[b];if(v>N)v=N+1;}
 L[S]=v;if(v<=N)g[__builtin_popcount(S)]+=N/v;}
vector<vector<long long>>C(k+1,vector<long long>(k+1,0));for(int i=0;i<=k;++i){C[i][0]=1;for(int j=1;j<=i;++j)C[i][j]=C[i-1][j-1]+C[i-1][j];}
__int128 ans=0;for(int s=m;s<=k;++s){__int128 t=(__int128)C[s][m]*g[s];if((s-m)%2)ans-=t;else ans+=t;}
cout<<(long long)ans<<"\\n";`)],
  },
  "geo-disk-most-points": {
    solution: cpp(`int n;long long R;cin>>n>>R;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];
const double TW=2*acos(-1.0),EPS=1e-11;int best=1;vector<pair<double,int>>ev;ev.reserve(2*n);
for(int i=0;i<n;++i){ev.clear();int cur=1;
 for(int j=0;j<n;++j){if(j==i)continue;long long dx=x[j]-x[i],dy=y[j]-y[i],d2=dx*dx+dy*dy;if(d2>4*R*R)continue;
  double b=atan2((double)dy,(double)dx),h=atan2(sqrt((double)(4*R*R-d2)),sqrt((double)d2));
  double s=b-h-EPS;while(s<0)s+=TW;while(s>=TW)s-=TW;double e=s+2*h+2*EPS;
  if(e>=TW){++cur;ev.push_back(make_pair(e-TW,1));ev.push_back(make_pair(s,0));}
  else{ev.push_back(make_pair(s,0));ev.push_back(make_pair(e,1));}}
 sort(ev.begin(),ev.end());best=max(best,cur);
 for(auto&p:ev){if(p.second==0){++cur;best=max(best,cur);}else --cur;}}
cout<<best<<"\\n";`),
    // Only trying centres at the given points misses disks whose best position lies between them; treating the boundary as outside (an open disk) loses the points that lie exactly on the circle, which here is where the optimum always has two of them.
    wrong: [cpp(`int n;long long R;cin>>n>>R;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];int best=0;
for(int i=0;i<n;++i){int c=0;for(int j=0;j<n;++j){long long dx=x[j]-x[i],dy=y[j]-y[i];if(dx*dx+dy*dy<=R*R)++c;}best=max(best,c);}cout<<best<<"\\n";`), cpp(`int n;long long R;cin>>n>>R;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];
const double TW=2*acos(-1.0),EPS=-1e-9;int best=1;vector<pair<double,int>>ev;ev.reserve(2*n);
for(int i=0;i<n;++i){ev.clear();int cur=1;
 for(int j=0;j<n;++j){if(j==i)continue;long long dx=x[j]-x[i],dy=y[j]-y[i],d2=dx*dx+dy*dy;if(d2>=4*R*R)continue;
  double b=atan2((double)dy,(double)dx),h=atan2(sqrt((double)(4*R*R-d2)),sqrt((double)d2));
  double s=b-h-EPS;while(s<0)s+=TW;while(s>=TW)s-=TW;double e=s+2*h+2*EPS;
  if(e>=TW){++cur;ev.push_back(make_pair(e-TW,1));ev.push_back(make_pair(s,0));}
  else{ev.push_back(make_pair(s,0));ev.push_back(make_pair(e,1));}}
 sort(ev.begin(),ev.end());best=max(best,cur);
 for(auto&p:ev){if(p.second==0){++cur;best=max(best,cur);}else --cur;}}
cout<<best<<"\\n";`)],
  },
  "adv-ntt-count-triangles": {
    solution: cpp(`const long long MOD=998244353;
auto pw=[&](long long b,long long e){long long r=1;b%=MOD;while(e){if(e&1)r=r*b%MOD;b=b*b%MOD;e>>=1;}return r;};
auto ntt=[&](vector<long long>&a,bool inv){int n=a.size();for(int i=1,j=0;i<n;++i){int bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j)swap(a[i],a[j]);}
 for(int len=2;len<=n;len<<=1){long long w=pw(3,(MOD-1)/len);if(inv)w=pw(w,MOD-2);for(int i=0;i<n;i+=len){long long wn=1;for(int k=0;k<len/2;++k){long long u=a[i+k],v=a[i+k+len/2]*wn%MOD;a[i+k]=u+v<MOD?u+v:u+v-MOD;a[i+k+len/2]=u-v>=0?u-v:u-v+MOD;wn=wn*w%MOD;}}}
 if(inv){long long ni=pw(n,MOD-2);for(auto&x:a)x=x*ni%MOD;}};
int n;cin>>n;vector<int>a(n);int mx=0;for(auto&v:a){cin>>v;mx=max(mx,v);}
int sz=1;while(sz<2*mx+1)sz<<=1;vector<long long>f(max(sz,mx+1),0);for(int v:a)f[v]=1;f.resize(sz);
ntt(f,false);for(auto&x:f)x=x*x%MOD;ntt(f,true);
vector<char>has(mx+1,0);for(int v:a)has[v]=1;
long long ans=0,Q=0,below=0;
for(int c=1;c<=mx;++c){long long P=c<sz?f[c]:0;if(c%2==0&&has[c/2])P-=1;P/=2;Q+=P;if(has[c]){ans+=below*(below-1)/2-Q;++below;}}
cout<<ans<<"\\n";`),
    // Counting a pair whose sum equals the longest stick lets degenerate triangles in; a transform of length just above the largest length, rather than twice it, wraps the large pair sums onto small ones.
    wrong: [cpp(`const long long MOD=998244353;
auto pw=[&](long long b,long long e){long long r=1;b%=MOD;while(e){if(e&1)r=r*b%MOD;b=b*b%MOD;e>>=1;}return r;};
auto ntt=[&](vector<long long>&a,bool inv){int n=a.size();for(int i=1,j=0;i<n;++i){int bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j)swap(a[i],a[j]);}
 for(int len=2;len<=n;len<<=1){long long w=pw(3,(MOD-1)/len);if(inv)w=pw(w,MOD-2);for(int i=0;i<n;i+=len){long long wn=1;for(int k=0;k<len/2;++k){long long u=a[i+k],v=a[i+k+len/2]*wn%MOD;a[i+k]=u+v<MOD?u+v:u+v-MOD;a[i+k+len/2]=u-v>=0?u-v:u-v+MOD;wn=wn*w%MOD;}}}
 if(inv){long long ni=pw(n,MOD-2);for(auto&x:a)x=x*ni%MOD;}};
int n;cin>>n;vector<int>a(n);int mx=0;for(auto&v:a){cin>>v;mx=max(mx,v);}
int sz=1;while(sz<2*mx+1)sz<<=1;vector<long long>f(max(sz,mx+1),0);for(int v:a)f[v]=1;f.resize(sz);
ntt(f,false);for(auto&x:f)x=x*x%MOD;ntt(f,true);
vector<char>has(mx+1,0);for(int v:a)has[v]=1;
long long ans=0,Q=0,below=0;
for(int c=1;c<=mx;++c){long long P=c<sz?f[c]:0;if(c%2==0&&has[c/2])P-=1;P/=2;if(has[c]){ans+=below*(below-1)/2-Q;++below;}Q+=P;}
cout<<ans<<"\\n";`), cpp(`const long long MOD=998244353;
auto pw=[&](long long b,long long e){long long r=1;b%=MOD;while(e){if(e&1)r=r*b%MOD;b=b*b%MOD;e>>=1;}return r;};
auto ntt=[&](vector<long long>&a,bool inv){int n=a.size();for(int i=1,j=0;i<n;++i){int bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j)swap(a[i],a[j]);}
 for(int len=2;len<=n;len<<=1){long long w=pw(3,(MOD-1)/len);if(inv)w=pw(w,MOD-2);for(int i=0;i<n;i+=len){long long wn=1;for(int k=0;k<len/2;++k){long long u=a[i+k],v=a[i+k+len/2]*wn%MOD;a[i+k]=u+v<MOD?u+v:u+v-MOD;a[i+k+len/2]=u-v>=0?u-v:u-v+MOD;wn=wn*w%MOD;}}}
 if(inv){long long ni=pw(n,MOD-2);for(auto&x:a)x=x*ni%MOD;}};
int n;cin>>n;vector<int>a(n);int mx=0;for(auto&v:a){cin>>v;mx=max(mx,v);}
int sz=1;while(sz<mx+1)sz<<=1;vector<long long>f(max(sz,mx+1),0);for(int v:a)f[v]=1;f.resize(sz);
ntt(f,false);for(auto&x:f)x=x*x%MOD;ntt(f,true);
vector<char>has(mx+1,0);for(int v:a)has[v]=1;
long long ans=0,Q=0,below=0;
for(int c=1;c<=mx;++c){long long P=c<sz?f[c]:0;if(c%2==0&&has[c/2])P-=1;P/=2;Q+=P;if(has[c]){ans+=below*(below-1)/2-Q;++below;}}
cout<<ans<<"\\n";`)],
  },
  "geo-union-of-rectangles-area": {
    solution: cpp(`int n;cin>>n;vector<array<long long,4>>r(n);vector<long long>ys;ys.reserve(2*n);
for(auto&a:r){cin>>a[0]>>a[1]>>a[2]>>a[3];ys.push_back(a[1]);ys.push_back(a[3]);}
sort(ys.begin(),ys.end());ys.erase(unique(ys.begin(),ys.end()),ys.end());int m=ys.size()-1;
vector<array<long long,4>>ev;ev.reserve(2*n);
for(auto&a:r){long long lo=lower_bound(ys.begin(),ys.end(),a[1])-ys.begin(),hi=lower_bound(ys.begin(),ys.end(),a[3])-ys.begin();ev.push_back({a[0],1,lo,hi});ev.push_back({a[2],-1,lo,hi});}
sort(ev.begin(),ev.end());
static int cnt[800005];static long long len[800005];
auto upd=[&](auto&&self,int v,int l,int rr,int ql,int qr,int d)->void{if(qr<=l||rr<=ql)return;
 if(ql<=l&&rr<=qr)cnt[v]+=d;else{int mid=(l+rr)/2;self(self,2*v,l,mid,ql,qr,d);self(self,2*v+1,mid,rr,ql,qr,d);}
 if(cnt[v]>0)len[v]=ys[rr]-ys[l];else if(rr-l==1)len[v]=0;else len[v]=len[2*v]+len[2*v+1];};
long long ans=0,px=ev[0][0];
for(auto&e:ev){ans+=len[1]*(e[0]-px);px=e[0];upd(upd,1,0,m,(int)e[2],(int)e[3],(int)e[1]);}
cout<<ans<<"\\n";`),
    // Adding up the rectangles' areas counts every overlap more than once; keeping the area in an int overflows once the plane is mostly covered.
    wrong: [cpp(`int n;cin>>n;long long s=0;for(int i=0;i<n;++i){long long a,b,c,d;cin>>a>>b>>c>>d;s+=(c-a)*(d-b);}cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<array<long long,4>>r(n);vector<long long>ys;
for(auto&a:r){cin>>a[0]>>a[1]>>a[2]>>a[3];ys.push_back(a[1]);ys.push_back(a[3]);}
sort(ys.begin(),ys.end());ys.erase(unique(ys.begin(),ys.end()),ys.end());int m=ys.size()-1;
vector<array<long long,4>>ev;
for(auto&a:r){long long lo=lower_bound(ys.begin(),ys.end(),a[1])-ys.begin(),hi=lower_bound(ys.begin(),ys.end(),a[3])-ys.begin();ev.push_back({a[0],1,lo,hi});ev.push_back({a[2],-1,lo,hi});}
sort(ev.begin(),ev.end());
static int cnt[800005];static long long len[800005];
auto upd=[&](auto&&self,int v,int l,int rr,int ql,int qr,int d)->void{if(qr<=l||rr<=ql)return;
 if(ql<=l&&rr<=qr)cnt[v]+=d;else{int mid=(l+rr)/2;self(self,2*v,l,mid,ql,qr,d);self(self,2*v+1,mid,rr,ql,qr,d);}
 if(cnt[v]>0)len[v]=ys[rr]-ys[l];else if(rr-l==1)len[v]=0;else len[v]=len[2*v]+len[2*v+1];};
int ans=0;long long px=ev[0][0];
for(auto&e:ev){ans+=len[1]*(e[0]-px);px=e[0];upd(upd,1,0,m,(int)e[2],(int)e[3],(int)e[1]);}
cout<<ans<<"\\n";`)],
  },
  "fnd-chessboard-same-colour": {
    solution: cpp(`int t;cin>>t;while(t--){string a,b;cin>>a>>b;int x=(a[0]-'a'+a[1]-'1')%2,y=(b[0]-'a'+b[1]-'1')%2;cout<<(x==y?"YES":"NO")<<"\\n";}`),
    // Comparing only the columns, or only the rows, treats a whole column as one colour; a chessboard alternates in both directions.
    wrong: [cpp(`int t;cin>>t;while(t--){string a,b;cin>>a>>b;cout<<((a[0]-b[0])%2==0?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){string a,b;cin>>a>>b;cout<<((a[1]-b[1])%2==0?"YES":"NO")<<"\\n";}`)],
  },
  "sort-closest-k-for-a-team": {
    solution: cpp(`int k,m;cin>>k>>m;vector<long long>a(m);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long best=LLONG_MAX;for(int i=0;i+k<=m;++i)best=min(best,a[i+k-1]-a[i]);cout<<best<<"\\n";`),
    // Taking the k smallest ratings is one team, not the most even one; the best window can sit anywhere in the sorted order.
    wrong: [cpp(`int k,m;cin>>k>>m;vector<long long>a(m);for(auto&x:a)cin>>x;sort(a.begin(),a.end());cout<<a[k-1]-a[0]<<"\\n";`), cpp(`int k,m;cin>>k>>m;vector<long long>a(m);for(auto&x:a)cin>>x;long long best=LLONG_MAX;for(int i=0;i+k<=m;++i){long long lo=*min_element(a.begin()+i,a.begin()+i+k),hi=*max_element(a.begin()+i,a.begin()+i+k);best=min(best,hi-lo);}cout<<best<<"\\n";`)],
  },
  "str-abbreviate-long-words": {
    solution: cpp(`int n;cin>>n;while(n--){string w;cin>>w;if(w.size()>10)cout<<w[0]<<w.size()-2<<w.back()<<"\\n";else cout<<w<<"\\n";}`),
    // Abbreviating a word of exactly ten letters breaks the rule's boundary, and counting all the letters instead of the ones in between is off by two.
    wrong: [cpp(`int n;cin>>n;while(n--){string w;cin>>w;if(w.size()>=10)cout<<w[0]<<w.size()-2<<w.back()<<"\\n";else cout<<w<<"\\n";}`), cpp(`int n;cin>>n;while(n--){string w;cin>>w;if(w.size()>10)cout<<w[0]<<w.size()<<w.back()<<"\\n";else cout<<w<<"\\n";}`)],
  },
  "str-pangram-check": {
    solution: cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;bool seen[26]={};for(char c:s)seen[tolower(c)-'a']=true;bool ok=true;for(bool b:seen)ok=ok&&b;cout<<(ok?"YES":"NO")<<"\\n";}`),
    // Counting only lowercase letters misses an alphabet written in capitals; the statement says case does not matter.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;bool seen[26]={};for(char c:s)if(c>='a'&&c<='z')seen[c-'a']=true;bool ok=true;for(bool b:seen)ok=ok&&b;cout<<(ok?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;cout<<(n>=26?"YES":"NO")<<"\\n";}`)],
  },
  "fnd-snake-fill-grid": {
    solution: cpp(`int n,m;cin>>n>>m;for(int i=0;i<n;++i){for(int j=0;j<m;++j){int c=(i%2==0)?j:m-1-j;cout<<(long long)i*m+c+1<<(j+1<m?' ':'\\n');}}`),
    // Filling every row left to right forgets the turn at the end of each row; reversing the odd-numbered rows instead of the even ones starts the snake on the wrong side.
    wrong: [cpp(`int n,m;cin>>n>>m;for(int i=0;i<n;++i){for(int j=0;j<m;++j)cout<<(long long)i*m+j+1<<(j+1<m?' ':'\\n');}`), cpp(`int n,m;cin>>n>>m;for(int i=0;i<n;++i){for(int j=0;j<m;++j){int c=(i%2==1)?j:m-1-j;cout<<(long long)i*m+c+1<<(j+1<m?' ':'\\n');}}`)],
  },
  "fnd-clock-hands-angle": {
    solution: cpp(`int t;cin>>t;while(t--){string s;cin>>s;int h=stoi(s.substr(0,2))%12,m=stoi(s.substr(3,2));int a=abs(60*h+m-12*m);a=min(a,720-a);cout<<a/2;if(a%2)cout<<".5";cout<<"\\n";}`),
    // Leaving the hour at 13–23 instead of reducing it modulo 12 throws the hour hand past a full turn; ignoring the hour hand's drift within the hour treats it as stuck on the hour mark.
    wrong: [cpp(`int t;cin>>t;while(t--){string s;cin>>s;int h=stoi(s.substr(0,2)),m=stoi(s.substr(3,2));int a=abs(60*h+m-12*m);a=min(a,720-a);cout<<a/2;if(a%2)cout<<".5";cout<<"\\n";}`), cpp(`int t;cin>>t;while(t--){string s;cin>>s;int h=stoi(s.substr(0,2))%12,m=stoi(s.substr(3,2));int a=abs(60*h-12*m);a=min(a,720-a);cout<<a/2;if(a%2)cout<<".5";cout<<"\\n";}`)],
  },
  "fnd-days-between-dates": {
    solution: cpp(`auto civil=[](long long y,long long m,long long d)->long long{y-=m<=2;long long era=(y>=0?y:y-399)/400;long long yoe=y-era*400;long long doy=(153*(m+(m>2?-3:9))+2)/5+d-1;long long doe=yoe*365+yoe/4-yoe/100+doy;return era*146097+doe-719468;};
auto parse=[&](const string&s)->long long{return civil(stoll(s.substr(0,4)),stoll(s.substr(5,2)),stoll(s.substr(8,2)));};int t;cin>>t;while(t--){string a,b;cin>>a>>b;cout<<llabs(parse(a)-parse(b))<<"\\n";}`),
    // Treating every fourth year as a leap year counts February 29 in 1900 and 2100, which the Gregorian calendar skips.
    wrong: [cpp(`auto days=[](long long y,long long m,long long d)->long long{long long n=0;for(long long Y=1;Y<y;++Y)n+=(Y%4==0)?366:365;int dim[12]={31,28,31,30,31,30,31,31,30,31,30,31};if(y%4==0)dim[1]=29;for(int i=0;i<m-1;++i)n+=dim[i];return n+d;};
int t;cin>>t;while(t--){string a,b;cin>>a>>b;long long x=days(stoll(a.substr(0,4)),stoll(a.substr(5,2)),stoll(a.substr(8,2))),y=days(stoll(b.substr(0,4)),stoll(b.substr(5,2)),stoll(b.substr(8,2)));cout<<llabs(x-y)<<"\\n";}`)],
  },
  "fnd-weekday-of-a-date": {
    solution: cpp(`auto civil=[](long long y,long long m,long long d)->long long{y-=m<=2;long long era=(y>=0?y:y-399)/400;long long yoe=y-era*400;long long doy=(153*(m+(m>2?-3:9))+2)/5+d-1;long long doe=yoe*365+yoe/4-yoe/100+doy;return era*146097+doe-719468;};
auto parse=[&](const string&s)->long long{return civil(stoll(s.substr(0,4)),stoll(s.substr(5,2)),stoll(s.substr(8,2)));};int t;cin>>t;while(t--){string s;cin>>s;long long z=parse(s);cout<<(((z%7)+7+3)%7)+1<<"\\n";}`),
    // Counting every fourth year as a leap year shifts every date before 1900 or after 2100 by the skipped February 29ths.
    wrong: [cpp(`auto days=[](long long y,long long m,long long d)->long long{long long n=0;for(long long Y=1;Y<y;++Y)n+=(Y%4==0)?366:365;int dim[12]={31,28,31,30,31,30,31,31,30,31,30,31};if(y%4==0)dim[1]=29;for(int i=0;i<m-1;++i)n+=dim[i];return n+d;};
long long base=days(1970,1,1);int t;cin>>t;while(t--){string s;cin>>s;long long z=days(stoll(s.substr(0,4)),stoll(s.substr(5,2)),stoll(s.substr(8,2)))-base;cout<<(((z%7)+7+3)%7)+1<<"\\n";}`)],
  },
  "sort-one-swap-to-sorted": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;auto b=a;sort(b.begin(),b.end());int d=0;for(int i=0;i<n;++i)d+=a[i]!=b[i];cout<<(d==0||d==2?"YES":"NO")<<"\\n";}`),
    // Counting the places where the order drops looks local, but one swap of two far-apart elements can fix two drops — and two neighbouring swaps leave two drops that one swap cannot.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int d=0;for(int i=0;i+1<n;++i)d+=a[i]>a[i+1];cout<<(d<=1?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int d=0;for(int i=0;i+1<n;++i)d+=a[i]>a[i+1];cout<<(d<=2?"YES":"NO")<<"\\n";}`)],
  },
  "str-alternating-binary-flips": {
    solution: cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;int a=0,b=0;for(int i=0;i<n;++i){char e='0'+(i%2);a+=s[i]!=e;b+=s[i]==e;}cout<<min(a,b)<<"\\n";}`),
    // Counting the equal neighbouring pairs undercounts a run like 0110: one bad pair, but the fix ripples and needs two flips; and every equal pair inside a long run does not need its own flip either.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;int c=0;for(int i=0;i+1<n;++i)c+=s[i]==s[i+1];cout<<c<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;int a=0;for(int i=0;i<n;++i)a+=s[i]!=('0'+(i%2));cout<<a<<"\\n";}`)],
  },
  "str-reverse-only-vowels": {
    solution: cpp(`int n;string s;cin>>n>>s;auto v=[](char c){c=tolower(c);return c=='a'||c=='e'||c=='i'||c=='o'||c=='u';};int i=0,j=n-1;while(i<j){while(i<j&&!v(s[i]))i++;while(i<j&&!v(s[j]))j--;if(i<j){swap(s[i],s[j]);i++;j--;}}cout<<s<<"\\n";`),
    // Recognising only the lowercase vowels leaves the capital ones in place; reversing the whole string moves the consonants too.
    wrong: [cpp(`int n;string s;cin>>n>>s;auto v=[](char c){return c=='a'||c=='e'||c=='i'||c=='o'||c=='u';};int i=0,j=n-1;while(i<j){while(i<j&&!v(s[i]))i++;while(i<j&&!v(s[j]))j--;if(i<j){swap(s[i],s[j]);i++;j--;}}cout<<s<<"\\n";`), cpp(`int n;string s;cin>>n>>s;reverse(s.begin(),s.end());cout<<s<<"\\n";`)],
  },
  "tp-taking-cards-from-the-ends": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long s[2]={0,0};int i=0,j=n-1,p=0;while(i<=j){if(a[i]>a[j])s[p]+=a[i++];else s[p]+=a[j--];p^=1;}cout<<s[0]<<" "<<s[1]<<"\\n";`),
    // Always taking the left card ignores the rule; summing into 32-bit integers overflows once a few cards near 10^9 are added.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long s[2]={0,0};for(int i=0;i<n;++i)s[i%2]+=a[i];cout<<s[0]<<" "<<s[1]<<"\\n";`), cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;int s[2]={0,0};int i=0,j=n-1,p=0;while(i<=j){if(a[i]>a[j])s[p]+=a[i++];else s[p]+=a[j--];p^=1;}cout<<s[0]<<" "<<s[1]<<"\\n";`)],
  },
  "math-lucky-tickets-count": {
    solution: cpp(`int n;cin>>n;int c=0;while(n--){string s;cin>>s;c+=(s[0]+s[1]+s[2])==(s[3]+s[4]+s[5]);}cout<<c<<"\\n";`),
    // Comparing the digits in odd and even positions is a different rule; so is comparing the first and last digits alone.
    wrong: [cpp(`int n;cin>>n;int c=0;while(n--){string s;cin>>s;c+=(s[0]+s[2]+s[4])==(s[1]+s[3]+s[5]);}cout<<c<<"\\n";`), cpp(`int n;cin>>n;int c=0;while(n--){string s;cin>>s;c+=(s[0]+s[1])==(s[4]+s[5]);}cout<<c<<"\\n";`)],
  },
  "math-odds-then-evens": {
    solution: cpp(`int t;cin>>t;while(t--){long long n,k;cin>>n>>k;long long odd=(n+1)/2;if(k<=odd)cout<<2*k-1<<"\\n";else cout<<2*(k-odd)<<"\\n";}`),
    // Counting the odd numbers as n / 2 misses the last one whenever n is odd.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n,k;cin>>n>>k;long long odd=n/2;if(k<=odd)cout<<2*k-1<<"\\n";else cout<<2*(k-odd)<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n,k;cin>>n>>k;long long odd=(n+1)/2;if(k<odd)cout<<2*k-1<<"\\n";else cout<<2*(k-odd)<<"\\n";}`)],
  },
  "geo-rectangle-fourth-corner": {
    solution: cpp(`int t;cin>>t;while(t--){long long x1,y1,x2,y2,x3,y3;cin>>x1>>y1>>x2>>y2>>x3>>y3;long long x=x1==x2?x3:(x1==x3?x2:x1),y=y1==y2?y3:(y1==y3?y2:y1);cout<<x<<" "<<y<<"\\n";}`),
    // Taking x1 + x2 − x3 only works when the third point is the corner opposite the missing one; the points come in any order.
    wrong: [cpp(`int t;cin>>t;while(t--){long long x1,y1,x2,y2,x3,y3;cin>>x1>>y1>>x2>>y2>>x3>>y3;cout<<x1+x2-x3<<" "<<y1+y2-y3<<"\\n";}`)],
  },
  "greedy-every-kth-item-free": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>p(n);long long s=0;for(auto&x:p){cin>>x;s+=x;}sort(p.rbegin(),p.rend());for(int i=k-1;i<n;i+=k)s-=p[i];cout<<s<<"\\n";`),
    // Grouping the items from the cheapest end puts the three cheapest together, so only a tiny price is waived; the free items should be as expensive as possible.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>p(n);long long s=0;for(auto&x:p){cin>>x;s+=x;}sort(p.begin(),p.end());for(int i=0;i+k<=n;i+=k)s-=p[i];cout<<s<<"\\n";`)],
  },
  "ds-first-unique-in-a-stream": {
    solution: cpp(`int n;string s;cin>>n>>s;int c[26]={};queue<char>q;string out;for(char ch:s){c[ch-'a']++;q.push(ch);while(!q.empty()&&c[q.front()-'a']>1)q.pop();out+=q.empty()?'#':q.front();}cout<<out<<"\\n";`),
    // Keeping only the newest letter that is still unrepeated answers the wrong end of the queue; never dropping letters that have repeated keeps naming a letter that is no longer unique.
    wrong: [cpp(`int n;string s;cin>>n>>s;int c[26]={};string out;char last='#';for(char ch:s){c[ch-'a']++;if(c[ch-'a']==1)last=ch;else if(last==ch)last='#';out+=last;}cout<<out<<"\\n";`), cpp(`int n;string s;cin>>n>>s;int c[26]={};char first='#';string out;for(char ch:s){c[ch-'a']++;if(first=='#'&&c[ch-'a']==1)first=ch;out+=first;}cout<<out<<"\\n";`)],
  },
  "fnd-matrix-multiplication": {
    solution: cpp(`int n,m,p;cin>>n>>m>>p;vector<vector<long long>>A(n,vector<long long>(m)),B(m,vector<long long>(p));for(auto&r:A)for(auto&x:r)cin>>x;for(auto&r:B)for(auto&x:r)cin>>x;
for(int i=0;i<n;++i){for(int j=0;j<p;++j){long long s=0;for(int k=0;k<m;++k)s+=A[i][k]*B[k][j];cout<<s<<(j+1<p?' ':'\\n');}}`),
    // Multiplying in 32-bit integers overflows as soon as two entries near 10^5 meet; reading B by row instead of by column computes A · Bᵀ, which only happens to match for symmetric matrices.
    wrong: [cpp(`int n,m,p;cin>>n>>m>>p;vector<vector<int>>A(n,vector<int>(m)),B(m,vector<int>(p));for(auto&r:A)for(auto&x:r)cin>>x;for(auto&r:B)for(auto&x:r)cin>>x;
for(int i=0;i<n;++i){for(int j=0;j<p;++j){int s=0;for(int k=0;k<m;++k)s+=A[i][k]*B[k][j];cout<<s<<(j+1<p?' ':'\\n');}}`)],
  },
  "tp-palindrome-after-one-deletion": {
    solution: cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;auto pal=[&](int i,int j){while(i<j){if(s[i]!=s[j])return false;i++;j--;}return true;};int i=0,j=n-1;while(i<j&&s[i]==s[j]){i++;j--;}bool ok=i>=j||pal(i+1,j)||pal(i,j-1);cout<<(ok?"YES":"NO")<<"\\n";}`),
    // At the first mismatch both deletions must be tried; trying only the left one misses strings like "axbccba" where the stray letter is on the right.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;auto pal=[&](int i,int j){while(i<j){if(s[i]!=s[j])return false;i++;j--;}return true;};int i=0,j=n-1;while(i<j&&s[i]==s[j]){i++;j--;}bool ok=i>=j||pal(i+1,j);cout<<(ok?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;string s;cin>>n>>s;int bad=0;for(int i=0,j=n-1;i<j;++i,--j)bad+=s[i]!=s[j];cout<<(bad<=1?"YES":"NO")<<"\\n";}`)],
  },
  "tp-most-even-team": {
    solution: cpp(`int n;long long d;cin>>n>>d;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());int best=0;for(int l=0,r=0;r<n;++r){while(a[r]-a[l]>d)l++;best=max(best,r-l+1);}cout<<best<<"\\n";`),
    // Chaining students whose neighbouring skills differ by at most d lets the spread grow beyond d along the chain: 1, 2, 3, 4, 5 with d = 2 is not one team.
    wrong: [cpp(`int n;long long d;cin>>n>>d;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());int best=1,cur=1;for(int i=1;i<n;++i){if(a[i]-a[i-1]<=d)cur++;else cur=1;best=max(best,cur);}cout<<best<<"\\n";`), cpp(`int n;long long d;cin>>n>>d;vector<long long>a(n);for(auto&x:a)cin>>x;int best=0;for(int l=0,r=0;r<n;++r){while(l<r&&a[r]-a[l]>d)l++;best=max(best,r-l+1);}cout<<best<<"\\n";`)],
  },
  "sort-smallest-sum-of-products": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;sort(a.begin(),a.end());sort(b.rbegin(),b.rend());long long s=0;for(int i=0;i<n;++i)s+=a[i]*b[i];cout<<s<<"\\n";`),
    // Sorting both arrays the same way pairs large with large and gives the largest sum, not the smallest.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;sort(a.begin(),a.end());sort(b.begin(),b.end());long long s=0;for(int i=0;i<n;++i)s+=a[i]*b[i];cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;long long s=0;for(int i=0;i<n;++i)s+=a[i]*b[i];cout<<s<<"\\n";`)],
  },
  "sort-dance-partners": {
    solution: cpp(`int n,m;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;cin>>m;vector<long long>b(m);for(auto&x:b)cin>>x;sort(a.begin(),a.end());sort(b.begin(),b.end());int i=0,j=0,c=0;while(i<n&&j<m){if(llabs(a[i]-b[j])<=1){c++;i++;j++;}else if(a[i]<b[j])i++;else j++;}cout<<c<<"\\n";`),
    // Only equal skills form a pair in the first near miss; the second matches each boy to any suitable girl in input order, letting an early boy take the girl a later one needed.
    wrong: [cpp(`int n,m;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;cin>>m;vector<long long>b(m);for(auto&x:b)cin>>x;sort(a.begin(),a.end());sort(b.begin(),b.end());int i=0,j=0,c=0;while(i<n&&j<m){if(a[i]==b[j]){c++;i++;j++;}else if(a[i]<b[j])i++;else j++;}cout<<c<<"\\n";`), cpp(`int n,m;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;cin>>m;vector<long long>b(m);for(auto&x:b)cin>>x;vector<bool>used(m,false);int c=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(!used[j]&&llabs(a[i]-b[j])<=1){used[j]=true;c++;break;}cout<<c<<"\\n";`)],
  },
  "str-isomorphic-strings": {
    solution: cpp(`int t;cin>>t;while(t--){string s,u;cin>>s>>u;int f[26],g[26];fill(f,f+26,-1);fill(g,g+26,-1);bool ok=true;for(size_t i=0;i<s.size()&&ok;++i){int a=s[i]-'a',b=u[i]-'a';if(f[a]<0&&g[b]<0){f[a]=b;g[b]=a;}else if(f[a]!=b||g[b]!=a)ok=false;}cout<<(ok?"YES":"NO")<<"\\n";}`),
    // Checking only that each letter of s always maps to the same letter misses two different letters landing on one; the map has to work in both directions.
    wrong: [cpp(`int t;cin>>t;while(t--){string s,u;cin>>s>>u;int f[26];fill(f,f+26,-1);bool ok=true;for(size_t i=0;i<s.size()&&ok;++i){int a=s[i]-'a',b=u[i]-'a';if(f[a]<0)f[a]=b;else if(f[a]!=b)ok=false;}cout<<(ok?"YES":"NO")<<"\\n";}`)],
  },
  "tp-chocolate-from-both-ends": {
    solution: cpp(`int n;cin>>n;vector<long long>t(n);for(auto&x:t)cin>>x;long long a=0,b=0;int i=0,j=n-1;while(i<=j){if(a<=b)a+=t[i++];else b+=t[j--];}cout<<i<<" "<<n-i<<"\\n";`),
    // Comparing with a strict "less than" hands every tie to Vali, against the rule that a bar both reach at once goes to Ali.
    wrong: [cpp(`int n;cin>>n;vector<long long>t(n);for(auto&x:t)cin>>x;long long a=0,b=0;int i=0,j=n-1;while(i<=j){if(a<b)a+=t[i++];else b+=t[j--];}cout<<i<<" "<<n-i<<"\\n";`)],
  },
  "tp-candy-eating-rounds": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int i=0,j=n-1,moves=0;long long A=0,B=0,prev=0;bool ali=true;while(i<=j){long long cur=0;if(ali){while(i<=j&&cur<=prev)cur+=a[i++];A+=cur;}else{while(i<=j&&cur<=prev)cur+=a[j--];B+=cur;}prev=cur;moves++;ali=!ali;}cout<<moves<<" "<<A<<" "<<B<<"\\n";}`),
    // Stopping once the move's weight merely equals the opponent's breaks the "strictly greater" rule and shortens every move that ties.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int i=0,j=n-1,moves=0;long long A=0,B=0,prev=0;bool ali=true;while(i<=j){long long cur=0;if(ali){while(i<=j&&cur<prev)cur+=a[i++];if(cur==0&&i<=j)cur+=a[i++];A+=cur;}else{while(i<=j&&cur<prev)cur+=a[j--];if(cur==0&&i<=j)cur+=a[j--];B+=cur;}prev=cur;moves++;ali=!ali;}cout<<moves<<" "<<A<<" "<<B<<"\\n";}`)],
  },
  "sort-increments-to-make-unique": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long need=0,cur=LLONG_MIN;for(long long x:a){long long v=max(x,cur+1);need+=v-x;cur=v;}cout<<need<<"\\n";`),
    // Counting only how many values repeat ignores that a raised value can collide again with the next ones; raising a duplicate by exactly one is not always enough.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long c=0;for(int i=1;i<n;++i)c+=a[i]==a[i-1];cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long need=0;for(int i=1;i<n;++i)if(a[i]<=a[i-1]){need+=1;a[i]=a[i-1]+1;}cout<<need<<"\\n";`)],
  },
  "str-zigzag-rows": {
    solution: cpp(`int n,r;string s;cin>>n>>r>>s;if(r==1){cout<<s<<"\\n";return 0;}int cyc=2*r-2;string out;for(int row=0;row<r;++row)for(int i=row;i<n;i+=cyc){out+=s[i];int j=i+cyc-2*row;if(row>0&&row<r-1&&j<n)out+=s[j];}cout<<out<<"\\n";`),
    // A zigzag over r rows repeats every 2r − 2 letters; using 2r − 1 counts the turning letter twice and drifts the whole pattern.
    wrong: [cpp(`int n,r;string s;cin>>n>>r>>s;if(r==1){cout<<s<<"\\n";return 0;}int cyc=2*r-1;string out;for(int row=0;row<r;++row)for(int i=row;i<n;i+=cyc){out+=s[i];int j=i+cyc-2*row;if(row>0&&row<r-1&&j<n)out+=s[j];}cout<<out<<"\\n";`), cpp(`int n,r;string s;cin>>n>>r>>s;string out;for(int row=0;row<r;++row)for(int i=row;i<n;i+=r)out+=s[i];cout<<out<<"\\n";`)],
  },
  "str-fewest-deletions-a-before-b": {
    solution: cpp(`int n;string s;cin>>n>>s;long long del=0,b=0;for(char c:s){if(c=='b')b++;else del=min(del+1,b);}cout<<del<<"\\n";`),
    // Deleting all of the rarer letter is one valid result but rarely the best; the cut between the "a" part and the "b" part can sit anywhere.
    wrong: [cpp(`int n;string s;cin>>n>>s;long long a=count(s.begin(),s.end(),'a');cout<<min(a,(long long)n-a)<<"\\n";`), cpp(`int n;string s;cin>>n>>s;long long c=0;for(int i=0;i+1<n;++i)c+=s[i]=='b'&&s[i+1]=='a';cout<<c<<"\\n";`)],
  },
  "tp-longest-mountain": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int best=0,i=1;while(i<n){while(i<n&&a[i]<=a[i-1])i++;int up=0;while(i<n&&a[i]>a[i-1]){up++;i++;}int down=0;while(i<n&&a[i]<a[i-1]){down++;i++;}if(up>0&&down>0)best=max(best,up+down+1);}cout<<best<<"\\n";`),
    // Allowing equal neighbours on either slope treats a plateau as part of a mountain, which the statement forbids.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int best=0,i=1;while(i<n){while(i<n&&a[i]<a[i-1])i++;int up=0;while(i<n&&a[i]>=a[i-1]){up++;i++;}int down=0;while(i<n&&a[i]<=a[i-1]){down++;i++;}if(up>0&&down>0)best=max(best,up+down+1);}cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int best=0,i=1;while(i<n){while(i<n&&a[i]<=a[i-1])i++;int up=0;while(i<n&&a[i]>a[i-1]){up++;i++;}int down=0;while(i<n&&a[i]<a[i-1]){down++;i++;}if(up>0)best=max(best,up+down+1);}cout<<best<<"\\n";`)],
  },
  "sort-car-fleets": {
    solution: cpp(`int n;long long T;cin>>n>>T;vector<pair<long long,long long>>c(n);for(auto&x:c)cin>>x.first>>x.second;sort(c.rbegin(),c.rend());int fleets=0;long long tn=-1,td=1;for(auto&x:c){long long num=T-x.first,den=x.second;if(tn<0||(__int128)num*td>(__int128)tn*den){fleets++;tn=num;td=den;}}cout<<fleets<<"\\n";`),
    // Sorting from the back of the road compares each car with one it can never be blocked by; comparing arrival times in floating point also merges cars whose times differ only in the last digits.
    wrong: [cpp(`int n;long long T;cin>>n>>T;vector<pair<long long,long long>>c(n);for(auto&x:c)cin>>x.first>>x.second;sort(c.begin(),c.end());int fleets=0;long long tn=-1,td=1;for(auto&x:c){long long num=T-x.first,den=x.second;if(tn<0||(__int128)num*td>(__int128)tn*den){fleets++;tn=num;td=den;}}cout<<fleets<<"\\n";`), cpp(`int n;long long T;cin>>n>>T;vector<pair<long long,long long>>c(n);for(auto&x:c)cin>>x.first>>x.second;sort(c.rbegin(),c.rend());int fleets=0;float best=-1;for(auto&x:c){float t=(float)(T-x.first)/(float)x.second;if(t>best){fleets++;best=t;}}cout<<fleets<<"\\n";`)],
  },
  "math-divisible-by-a-or-b": {
    solution: cpp(`int t;cin>>t;while(t--){long long n,a,b;cin>>n>>a>>b;long long g=__gcd(a,b);__int128 l=(__int128)(a/g)*b;long long both=l>n?0:(long long)(n/(long long)l);cout<<n/a+n/b-both<<"\\n";}`),
    // Subtracting n / (a·b) counts the overlap only for coprime a and b; the numbers divisible by both are the multiples of their least common multiple. Multiplying a·b in 64 bits also overflows for large inputs.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n,a,b;cin>>n>>a>>b;__int128 p=(__int128)a*b;long long both=p>n?0:(long long)(n/(long long)p);cout<<n/a+n/b-both<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n,a,b;cin>>n>>a>>b;cout<<n/a+n/b<<"\\n";}`)],
  },
  "math-perfect-squares-in-range": {
    solution: cpp(`auto isq=[](long long x)->long long{long long s=sqrtl((long double)x);while(s*s>x)s--;while((s+1)*(s+1)<=x)s++;return s;};int t;cin>>t;while(t--){long long l,r;cin>>l>>r;cout<<isq(r)-isq(l-1)<<"\\n";}`),
    // Subtracting the root of l instead of l − 1 drops l itself when l is a square; an uncorrected floating-point root can land one off near 10^18.
    wrong: [cpp(`auto isq=[](long long x)->long long{long long s=sqrtl((long double)x);while(s*s>x)s--;while((s+1)*(s+1)<=x)s++;return s;};int t;cin>>t;while(t--){long long l,r;cin>>l>>r;cout<<isq(r)-isq(l)<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long l,r;cin>>l>>r;long long a=(long long)sqrt((double)r),b=(long long)sqrt((double)(l-1));cout<<a-b<<"\\n";}`)],
  },
  "geo-smallest-covering-square": {
    solution: cpp(`int n;cin>>n;long long x0=LLONG_MAX,x1=LLONG_MIN,y0=LLONG_MAX,y1=LLONG_MIN;for(int i=0;i<n;++i){long long x,y;cin>>x>>y;x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y);}long long s=max(x1-x0,y1-y0);cout<<s*s<<"\\n";`),
    // Multiplying the two spans gives the smallest rectangle, not a square; computing the side in 32-bit integers overflows once it passes about 46 340.
    wrong: [cpp(`int n;cin>>n;long long x0=LLONG_MAX,x1=LLONG_MIN,y0=LLONG_MAX,y1=LLONG_MIN;for(int i=0;i<n;++i){long long x,y;cin>>x>>y;x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y);}cout<<(x1-x0)*(y1-y0)<<"\\n";`), cpp(`int n;cin>>n;int x0=INT_MAX,x1=INT_MIN,y0=INT_MAX,y1=INT_MIN;for(int i=0;i<n;++i){int x,y;cin>>x>>y;x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y);}int s=max(x1-x0,y1-y0);cout<<(long long)(s*s)<<"\\n";`)],
  },
  "geo-point-and-triangle": {
    solution: cpp(`int t;cin>>t;while(t--){long long ax,ay,bx,by,cx,cy,px,py;cin>>ax>>ay>>bx>>by>>cx>>cy>>px>>py;auto cr=[](long long x1,long long y1,long long x2,long long y2,long long x3,long long y3){long long v=(x2-x1)*(y3-y1)-(y2-y1)*(x3-x1);return (v>0)-(v<0);};
int d1=cr(ax,ay,bx,by,px,py),d2=cr(bx,by,cx,cy,px,py),d3=cr(cx,cy,ax,ay,px,py);bool neg=d1<0||d2<0||d3<0,pos=d1>0||d2>0||d3>0;if(neg&&pos)cout<<"OUTSIDE\\n";else if(d1==0||d2==0||d3==0)cout<<"BORDER\\n";else cout<<"INSIDE\\n";}`),
    // A zero cross product means "on the line through the side", which is the border only if the other two signs agree; treating any zero as the border calls points beyond a vertex on the extended side border too.
    wrong: [cpp(`int t;cin>>t;while(t--){long long ax,ay,bx,by,cx,cy,px,py;cin>>ax>>ay>>bx>>by>>cx>>cy>>px>>py;auto cr=[](long long x1,long long y1,long long x2,long long y2,long long x3,long long y3){long long v=(x2-x1)*(y3-y1)-(y2-y1)*(x3-x1);return (v>0)-(v<0);};
int d1=cr(ax,ay,bx,by,px,py),d2=cr(bx,by,cx,cy,px,py),d3=cr(cx,cy,ax,ay,px,py);if(d1==0||d2==0||d3==0)cout<<"BORDER\\n";else if((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))cout<<"OUTSIDE\\n";else cout<<"INSIDE\\n";}`), cpp(`int t;cin>>t;while(t--){long long ax,ay,bx,by,cx,cy,px,py;cin>>ax>>ay>>bx>>by>>cx>>cy>>px>>py;auto cr=[](long long x1,long long y1,long long x2,long long y2,long long x3,long long y3){long long v=(x2-x1)*(y3-y1)-(y2-y1)*(x3-x1);return (v>0)-(v<0);};
int d1=cr(ax,ay,bx,by,px,py),d2=cr(bx,by,cx,cy,px,py),d3=cr(cx,cy,ax,ay,px,py);bool in=(d1>=0&&d2>=0&&d3>=0);if(!in)cout<<"OUTSIDE\\n";else if(d1==0||d2==0||d3==0)cout<<"BORDER\\n";else cout<<"INSIDE\\n";}`)],
  },
  "str-count-ip-addresses": {
    solution: cpp(`int t;cin>>t;while(t--){string s;cin>>s;int n=s.size();auto ok=[&](int i,int len){if(len<1||len>3||i+len>n)return false;if(len>1&&s[i]=='0')return false;return stoi(s.substr(i,len))<=255;};int c=0;for(int a=1;a<=3;++a)for(int b=1;b<=3;++b)for(int d=1;d<=3;++d){int e=n-a-b-d;if(ok(0,a)&&ok(a,b)&&ok(a+b,d)&&ok(a+b+d,e))c++;}cout<<c<<"\\n";}`),
    // Allowing a part to start with zero admits "01" and "00"; forgetting the 255 ceiling admits "256".
    wrong: [cpp(`int t;cin>>t;while(t--){string s;cin>>s;int n=s.size();auto ok=[&](int i,int len){if(len<1||len>3||i+len>n)return false;return stoi(s.substr(i,len))<=255;};int c=0;for(int a=1;a<=3;++a)for(int b=1;b<=3;++b)for(int d=1;d<=3;++d){int e=n-a-b-d;if(ok(0,a)&&ok(a,b)&&ok(a+b,d)&&ok(a+b+d,e))c++;}cout<<c<<"\\n";}`), cpp(`int t;cin>>t;while(t--){string s;cin>>s;int n=s.size();auto ok=[&](int i,int len){if(len<1||len>3||i+len>n)return false;if(len>1&&s[i]=='0')return false;return true;};int c=0;for(int a=1;a<=3;++a)for(int b=1;b<=3;++b)for(int d=1;d<=3;++d){int e=n-a-b-d;if(ok(0,a)&&ok(a,b)&&ok(a+b,d)&&ok(a+b+d,e))c++;}cout<<c<<"\\n";}`)],
  },
  "str-decode-nested-repeats": {
    solution: cpp(`string s;cin>>s;vector<string>st(1);vector<int>cnt;int k=0;for(char c:s){if(isdigit(c))k=k*10+(c-'0');else if(c=='['){cnt.push_back(k);k=0;st.push_back("");}else if(c==']'){string top=st.back();st.pop_back();int m=cnt.back();cnt.pop_back();string rep;rep.reserve(top.size()*m);for(int i=0;i<m;++i)rep+=top;st.back()+=rep;}else st.back()+=c;}cout<<st.back()<<"\\n";`),
    // Reading only the last digit of a count turns 12[x] into two copies; a count has as many digits as it has.
    wrong: [cpp(`string s;cin>>s;vector<string>st(1);vector<int>cnt;int k=0;for(char c:s){if(isdigit(c))k=c-'0';else if(c=='['){cnt.push_back(k);k=0;st.push_back("");}else if(c==']'){string top=st.back();st.pop_back();int m=cnt.back();cnt.pop_back();string rep;for(int i=0;i<m;++i)rep+=top;st.back()+=rep;}else st.back()+=c;}cout<<st.back()<<"\\n";`)],
  },
  "math-sum-of-floor-quotients": {
    solution: cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long k=sqrtl((long double)n);while(k*k>n)k--;while((k+1)*(k+1)<=n)k++;long long s=0;for(long long i=1;i<=k;++i)s+=n/i;cout<<2*s-k*k<<"\\n";}`),
    // Doubling the sum over i ≤ √n counts the k × k corner twice; it has to be subtracted once.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long k=sqrtl((long double)n);while(k*k>n)k--;while((k+1)*(k+1)<=n)k++;long long s=0;for(long long i=1;i<=k;++i)s+=n/i;cout<<2*s<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long k=sqrtl((long double)n);long long s=0;for(long long i=1;i<=k;++i)s+=n/i;cout<<2*s-(k+1)*(k+1)<<"\\n";}`)],
  },
  "math-divisors-of-a-factorial": {
    solution: cpp(`int n;cin>>n;const long long MOD=1000000007;vector<bool>comp(n+1,false);long long ans=1;for(long long p=2;p<=n;++p){if(comp[p])continue;for(long long q=p*p;q<=n;q+=p)comp[q]=true;long long e=0;for(long long q=p;q<=n;q*=p)e+=n/q;ans=ans*((e+1)%MOD)%MOD;}cout<<ans<<"\\n";`),
    // Counting only n / p for each prime forgets the extra factors of p in multiples of p², p³, …; skipping the modulo lets the product overflow.
    wrong: [cpp(`int n;cin>>n;const long long MOD=1000000007;vector<bool>comp(n+1,false);long long ans=1;for(long long p=2;p<=n;++p){if(comp[p])continue;for(long long q=p*p;q<=n;q+=p)comp[q]=true;long long e=n/p;ans=ans*((e+1)%MOD)%MOD;}cout<<ans<<"\\n";`), cpp(`int n;cin>>n;vector<bool>comp(n+1,false);unsigned long long ans=1;for(long long p=2;p<=n;++p){if(comp[p])continue;for(long long q=p*p;q<=n;q+=p)comp[q]=true;long long e=0;for(long long q=p;q<=n;q*=p)e+=n/q;ans*=(e+1);}cout<<ans%1000000007ULL<<"\\n";`)],
  },
  "geo-most-points-on-a-line": {
    solution: cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];if(n<=2){cout<<n<<"\\n";return 0;}int best=2;for(int i=0;i<n;++i){vector<pair<long long,long long>>d;d.reserve(n);for(int j=0;j<n;++j){if(j==i)continue;long long dx=x[j]-x[i],dy=y[j]-y[i],g=__gcd(llabs(dx),llabs(dy));dx/=g;dy/=g;if(dx<0||(dx==0&&dy<0)){dx=-dx;dy=-dy;}d.push_back(make_pair(dx,dy));}sort(d.begin(),d.end());int run=1;for(size_t k=1;k<=d.size();++k){if(k<d.size()&&d[k]==d[k-1])run++;else{best=max(best,run+1);run=1;}}}cout<<best<<"\\n";`),
    // Not reducing a direction by the gcd makes (1, 1) and (2, 2) count as different lines; comparing slopes as doubles merges directions that differ only past the 16th digit.
    wrong: [cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];if(n<=2){cout<<n<<"\\n";return 0;}int best=2;for(int i=0;i<n;++i){vector<pair<long long,long long>>d;for(int j=0;j<n;++j){if(j==i)continue;long long dx=x[j]-x[i],dy=y[j]-y[i];if(dx<0||(dx==0&&dy<0)){dx=-dx;dy=-dy;}d.push_back(make_pair(dx,dy));}sort(d.begin(),d.end());int run=1;for(size_t k=1;k<=d.size();++k){if(k<d.size()&&d[k]==d[k-1])run++;else{best=max(best,run+1);run=1;}}}cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];if(n<=2){cout<<n<<"\\n";return 0;}int best=2;for(int i=0;i<n;++i){vector<double>d;for(int j=0;j<n;++j){if(j==i)continue;double dx=x[j]-x[i],dy=y[j]-y[i];d.push_back(dx==0?1e300:dy/dx);}sort(d.begin(),d.end());int run=1;for(size_t k=1;k<=d.size();++k){if(k<d.size()&&d[k]==d[k-1])run++;else{best=max(best,run+1);run=1;}}}cout<<best<<"\\n";`)],
  },
  "sort-smallest-maximum-lateness": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);for(auto&x:v)cin>>x.second>>x.first;sort(v.begin(),v.end());long long t=0,best=0;for(auto&x:v){t+=x.second;best=max(best,t-x.first);}cout<<best<<"\\n";`),
    // Doing the shortest orders first minimises the average finishing time, not the worst lateness; an urgent long order then waits behind easy ones.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);for(auto&x:v)cin>>x.first>>x.second;sort(v.begin(),v.end());long long t=0,best=0;for(auto&x:v){t+=x.first;best=max(best,t-x.second);}cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,long long>>v(n);for(auto&x:v)cin>>x.first>>x.second;long long t=0,best=0;for(auto&x:v){t+=x.first;best=max(best,t-x.second);}cout<<best<<"\\n";`)],
  },
  "greedy-can-reach-the-end": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long far=0;bool ok=true;for(int i=0;i<n;++i){if(i>far){ok=false;break;}far=max(far,i+a[i]);}cout<<(ok?"YES":"NO")<<"\\n";}`),
    // Giving up at the first zero ignores jumping over it from an earlier cell; always jumping the full a_i misses landing short on a better cell.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;bool ok=true;for(int i=0;i+1<n;++i)if(a[i]==0)ok=false;cout<<(ok?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long i=0;while(i<n-1&&a[i]>0)i+=a[i];cout<<(i>=n-1?"YES":"NO")<<"\\n";}`)],
  },
  "bs-closest-value-queries": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());while(q--){long long x;cin>>x;auto it=lower_bound(a.begin(),a.end(),x);long long best;if(it==a.end())best=a.back();else if(it==a.begin())best=*it;else{long long hi=*it,lo=*prev(it);best=(x-lo<=hi-x)?lo:hi;}cout<<best<<"\\n";}`),
    // Breaking a tie towards the larger value contradicts the rule; taking only the first value not below x ignores a closer one just under it.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());while(q--){long long x;cin>>x;auto it=lower_bound(a.begin(),a.end(),x);long long best;if(it==a.end())best=a.back();else if(it==a.begin())best=*it;else{long long hi=*it,lo=*prev(it);best=(x-lo<hi-x)?lo:hi;}cout<<best<<"\\n";}`), cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());while(q--){long long x;cin>>x;auto it=lower_bound(a.begin(),a.end(),x);cout<<(it==a.end()?a.back():*it)<<"\\n";}`)],
  },
  "fnd-game-of-life-steps": {
    solution: cpp(`int n,m,k;cin>>n>>m>>k;vector<string>g(n);for(auto&r:g)cin>>r;while(k--){vector<string>h=g;for(int i=0;i<n;++i)for(int j=0;j<m;++j){int c=0;for(int di=-1;di<=1;++di)for(int dj=-1;dj<=1;++dj){if(!di&&!dj)continue;int a=i+di,b=j+dj;if(a>=0&&a<n&&b>=0&&b<m&&g[a][b]=='#')c++;}h[i][j]=(g[i][j]=='#')?((c==2||c==3)?'#':'.'):(c==3?'#':'.');}g=h;}for(auto&r:g)cout<<r<<"\\n";`),
    // Updating the field in place lets a cell see its neighbours' new states mid-step; counting only the four side neighbours ignores the corners.
    wrong: [cpp(`int n,m,k;cin>>n>>m>>k;vector<string>g(n);for(auto&r:g)cin>>r;while(k--){for(int i=0;i<n;++i)for(int j=0;j<m;++j){int c=0;for(int di=-1;di<=1;++di)for(int dj=-1;dj<=1;++dj){if(!di&&!dj)continue;int a=i+di,b=j+dj;if(a>=0&&a<n&&b>=0&&b<m&&g[a][b]=='#')c++;}g[i][j]=(g[i][j]=='#')?((c==2||c==3)?'#':'.'):(c==3?'#':'.');}}for(auto&r:g)cout<<r<<"\\n";`), cpp(`int n,m,k;cin>>n>>m>>k;vector<string>g(n);for(auto&r:g)cin>>r;int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};while(k--){vector<string>h=g;for(int i=0;i<n;++i)for(int j=0;j<m;++j){int c=0;for(int d=0;d<4;++d){int a=i+dx[d],b=j+dy[d];if(a>=0&&a<n&&b>=0&&b<m&&g[a][b]=='#')c++;}h[i][j]=(g[i][j]=='#')?((c==2||c==3)?'#':'.'):(c==3?'#':'.');}g=h;}for(auto&r:g)cout<<r<<"\\n";`)],
  },
  "math-last-digit-huge-power": {
    solution: cpp(`int t;cin>>t;while(t--){long long a;string b;cin>>a>>b;int d=a%10;if(b=="0"){cout<<1<<"\\n";continue;}int m=0;for(char c:b)m=(m*10+(c-'0'))%4;int e=m==0?4:m;int r=1;for(int i=0;i<e;++i)r=r*d%10;cout<<r<<"\\n";}`),
    // Using b mod 4 directly as the exponent turns every multiple of 4 into the zeroth power and prints 1, where the cycle actually ends on its fourth step.
    wrong: [cpp(`int t;cin>>t;while(t--){long long a;string b;cin>>a>>b;int d=a%10;int m=0;for(char c:b)m=(m*10+(c-'0'))%4;int r=1;for(int i=0;i<m;++i)r=r*d%10;cout<<r<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long a;string b;cin>>a>>b;int d=a%10;int e=b.back()-'0';int r=1;for(int i=0;i<e;++i)r=r*d%10;cout<<r<<"\\n";}`)],
  },
  "bs-aggressive-cows": {
    solution: cpp(`int n,c;cin>>n>>c;vector<long long>x(n);for(auto&v:x)cin>>v;sort(x.begin(),x.end());auto can=[&](long long d){int cnt=1;long long last=x[0];for(int i=1;i<n;++i)if(x[i]-last>=d){cnt++;last=x[i];}return cnt>=c;};long long lo=0,hi=x[n-1]-x[0];while(lo<hi){long long mid=lo+(hi-lo+1)/2;if(can(mid))lo=mid;else hi=mid-1;}cout<<lo<<"\\n";`),
    // Spacing the cows evenly by (max − min) / (c − 1) assumes a stall at every point; placing the first cow anywhere but the leftmost stall wastes room.
    wrong: [cpp(`int n,c;cin>>n>>c;vector<long long>x(n);for(auto&v:x)cin>>v;sort(x.begin(),x.end());cout<<(x[n-1]-x[0])/(c-1)<<"\\n";`), cpp(`int n,c;cin>>n>>c;vector<long long>x(n);for(auto&v:x)cin>>v;sort(x.begin(),x.end());auto can=[&](long long d){int cnt=1;long long last=x[1%n];for(int i=2;i<n;++i)if(x[i]-last>=d){cnt++;last=x[i];}return cnt>=c;};long long lo=0,hi=x[n-1]-x[0];while(lo<hi){long long mid=lo+(hi-lo+1)/2;if(can(mid))lo=mid;else hi=mid-1;}cout<<lo<<"\\n";`)],
  },
  "bs-machines-production-time": {
    solution: cpp(`int n;long long t;cin>>n>>t;vector<long long>k(n);for(auto&x:k)cin>>x;long long lo=1,hi=*min_element(k.begin(),k.end())*t;while(lo<hi){long long mid=lo+(hi-lo)/2;long long made=0;for(long long x:k){made+=mid/x;if(made>=t)break;}if(made>=t)hi=mid;else lo=mid+1;}cout<<lo<<"\\n";`),
    // Searching only up to t seconds assumes the fastest machine takes one second; without stopping the count at t, the running total can overflow on huge times.
    wrong: [cpp(`int n;long long t;cin>>n>>t;vector<long long>k(n);for(auto&x:k)cin>>x;long long lo=1,hi=t;while(lo<hi){long long mid=lo+(hi-lo)/2;long long made=0;for(long long x:k){made+=mid/x;if(made>=t)break;}if(made>=t)hi=mid;else lo=mid+1;}cout<<lo<<"\\n";`), cpp(`int n;long long t;cin>>n>>t;vector<long long>k(n);for(auto&x:k)cin>>x;long long best=*min_element(k.begin(),k.end());cout<<best*((t+n-1)/n)<<"\\n";`)],
  },
  "greedy-circular-fuel-start": {
    solution: cpp(`int n;cin>>n;vector<long long>g(n),c(n);for(auto&x:g)cin>>x;for(auto&x:c)cin>>x;long long tot=0,tank=0;int start=0;for(int i=0;i<n;++i){tot+=g[i]-c[i];tank+=g[i]-c[i];if(tank<0){start=i+1;tank=0;}}cout<<(tot<0?-1:start+1)<<"\\n";`),
    // Resetting the start when the tank merely reaches zero skips stations that work with an empty tank and returns a later one.
    wrong: [cpp(`int n;cin>>n;vector<long long>g(n),c(n);for(auto&x:g)cin>>x;for(auto&x:c)cin>>x;long long tot=0,tank=0;int start=0;for(int i=0;i<n;++i){tot+=g[i]-c[i];tank+=g[i]-c[i];if(tank<=0){start=i+1;tank=0;}}cout<<(tot<0?-1:(start%n)+1)<<"\\n";`), cpp(`int n;cin>>n;vector<long long>g(n),c(n);for(auto&x:g)cin>>x;for(auto&x:c)cin>>x;int best=0;for(int i=1;i<n;++i)if(g[i]-c[i]>g[best]-c[best])best=i;long long tot=0;for(int i=0;i<n;++i)tot+=g[i]-c[i];cout<<(tot<0?-1:best+1)<<"\\n";`)],
  },
  "ds-lru-cache-misses": {
    solution: cpp(`int n,k;cin>>n>>k;list<long long>order;unordered_map<long long,list<long long>::iterator>pos;pos.reserve(2*n);long long miss=0;for(int i=0;i<n;++i){long long p;cin>>p;auto it=pos.find(p);if(it!=pos.end()){order.erase(it->second);}else{miss++;if((int)order.size()==k){pos.erase(order.back());order.pop_back();}}order.push_front(p);pos[p]=order.begin();}cout<<miss<<"\\n";`),
    // Evicting the page that entered first (FIFO) instead of the one used least recently treats a frequently requested page as old.
    wrong: [cpp(`int n,k;cin>>n>>k;deque<long long>q;set<long long>in;long long miss=0;for(int i=0;i<n;++i){long long p;cin>>p;if(in.count(p))continue;miss++;if((int)q.size()==k){in.erase(q.front());q.pop_front();}q.push_back(p);in.insert(p);}cout<<miss<<"\\n";`)],
  },
  "tp-subarrays-product-below-k": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;long long cnt=0,prod=1;int l=0;for(int r=0;r<n;++r){prod*=a[r];while(l<=r&&prod>=k)prod/=a[l++];cnt+=r-l+1;}cout<<cnt<<"\\n";`),
    // Counting products up to and including k breaks the strict inequality; counting only the windows that end where the left pointer moves misses most of them.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;long long cnt=0,prod=1;int l=0;for(int r=0;r<n;++r){prod*=a[r];while(l<=r&&prod>k)prod/=a[l++];cnt+=r-l+1;}cout<<cnt<<"\\n";`), cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;long long cnt=0;for(int i=0;i<n;++i)cnt+=a[i]<k;cout<<cnt<<"\\n";`)],
  },
  "greedy-partition-into-labels": {
    solution: cpp(`int n;string s;cin>>n>>s;int last[26];for(int i=0;i<n;++i)last[s[i]-'a']=i;vector<int>parts;int start=0,end=0;for(int i=0;i<n;++i){end=max(end,last[s[i]-'a']);if(i==end){parts.push_back(i-start+1);start=i+1;}}cout<<parts.size()<<"\\n";for(size_t i=0;i<parts.size();++i)cout<<parts[i]<<(i+1<parts.size()?' ':'\\n');`),
    // Cutting as soon as the current letter has no later copy forgets the letters met earlier in the same part whose last copy is still ahead.
    wrong: [cpp(`int n;string s;cin>>n>>s;int last[26];for(int i=0;i<n;++i)last[s[i]-'a']=i;vector<int>parts;int start=0;for(int i=0;i<n;++i){if(last[s[i]-'a']==i){parts.push_back(i-start+1);start=i+1;}}if(start<n)parts.push_back(n-start);cout<<parts.size()<<"\\n";for(size_t i=0;i<parts.size();++i)cout<<parts[i]<<(i+1<parts.size()?' ':'\\n');`)],
  },
  "pb-tram-max-passengers": {
    solution: cpp(`int n;cin>>n;long long cur=0,best=0;for(int i=0;i<n;++i){long long a,b;cin>>a>>b;cur-=a;cur+=b;best=max(best,cur);}cout<<best<<"\\n";`),
    // Letting people on before the others get off overstates the load; the largest single boarding ignores who is already inside.
    wrong: [cpp(`int n;cin>>n;long long cur=0,best=0;for(int i=0;i<n;++i){long long a,b;cin>>a>>b;cur+=b;best=max(best,cur);cur-=a;}cout<<best<<"\\n";`), cpp(`int n;cin>>n;long long best=0;for(int i=0;i<n;++i){long long a,b;cin>>a>>b;best=max(best,b);}cout<<best<<"\\n";`)],
  },
  "pb-add-seconds-to-clock": {
    solution: cpp(`int t;cin>>t;while(t--){string s;long long k;cin>>s>>k;long long x=stoll(s.substr(0,2))*3600+stoll(s.substr(3,2))*60+stoll(s.substr(6,2));x=(x+k%86400)%86400;cout<<setfill('0')<<setw(2)<<x/3600<<":"<<setw(2)<<x/60%60<<":"<<setw(2)<<x%60<<"\\n";}`),
    // Dropping the leading zeros prints 8:5:9; forgetting to wrap at midnight prints hours past 23; reading k into an int breaks on huge k.
    wrong: [cpp(`int t;cin>>t;while(t--){string s;long long k;cin>>s>>k;long long x=stoll(s.substr(0,2))*3600+stoll(s.substr(3,2))*60+stoll(s.substr(6,2));x=(x+k%86400)%86400;cout<<x/3600<<":"<<x/60%60<<":"<<x%60<<"\\n";}`), cpp(`int t;cin>>t;while(t--){string s;long long k;cin>>s>>k;long long x=stoll(s.substr(0,2))*3600+stoll(s.substr(3,2))*60+stoll(s.substr(6,2))+k%86400;cout<<setfill('0')<<setw(2)<<x/3600<<":"<<setw(2)<<x/60%60<<":"<<setw(2)<<x%60<<"\\n";}`), cpp(`int t;cin>>t;while(t--){string s;long long k0;cin>>s>>k0;int k=(int)k0;long long x=stoll(s.substr(0,2))*3600+stoll(s.substr(3,2))*60+stoll(s.substr(6,2));x=((x+k%86400)%86400+86400)%86400;cout<<setfill('0')<<setw(2)<<x/3600<<":"<<setw(2)<<x/60%60<<":"<<setw(2)<<x%60<<"\\n";}`)],
  },
  "pb-elevator-total-time": {
    solution: cpp(`int n;cin>>n;long long cur=0,tot=0;for(int i=0;i<n;++i){long long f;cin>>f;if(f>cur)tot+=(f-cur)*6;else tot+=(cur-f)*4;tot+=5;cur=f;}cout<<tot<<"\\n";`),
    // An int total overflows on tall buildings; charging 6 seconds per floor both ways ignores the faster descent; skipping the stop on the same floor contradicts the rules.
    wrong: [cpp(`int n;cin>>n;int cur=0,tot=0;for(int i=0;i<n;++i){int f;cin>>f;if(f>cur)tot+=(f-cur)*6;else tot+=(cur-f)*4;tot+=5;cur=f;}cout<<tot<<"\\n";`), cpp(`int n;cin>>n;long long cur=0,tot=0;for(int i=0;i<n;++i){long long f;cin>>f;tot+=llabs(f-cur)*6+5;cur=f;}cout<<tot<<"\\n";`), cpp(`int n;cin>>n;long long cur=0,tot=0;for(int i=0;i<n;++i){long long f;cin>>f;if(f==cur)continue;if(f>cur)tot+=(f-cur)*6;else tot+=(cur-f)*4;tot+=5;cur=f;}cout<<tot<<"\\n";`)],
  },
  "pb-deposit-years-to-target": {
    solution: cpp(`int t;cin>>t;while(t--){long long x,p,y;cin>>x>>p>>y;long long b=x,yrs=0;while(b<y){b+=b/100*p+(b%100)*p/100;yrs++;}cout<<yrs<<"\\n";}`),
    // Multiplying b by p first overflows a 64-bit integer near 10^18; stopping only once the deposit passes y strictly counts one year too many when it lands on y exactly.
    wrong: [cpp(`int t;cin>>t;while(t--){long long x,p,y;cin>>x>>p>>y;long long b=x,yrs=0;while(b<y){b+=b*p/100;yrs++;}cout<<yrs<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long x,p,y;cin>>x>>p>>y;long long b=x,yrs=0;while(b<=y){b+=b/100*p+(b%100)*p/100;yrs++;}cout<<yrs<<"\\n";}`)],
  },
  "pb-next-distinct-digit-number": {
    solution: cpp(`int t;cin>>t;while(t--){long long y;cin>>y;for(long long v=y+1;;++v){string s=to_string(v);bool ok=true;int seen[10]={0};for(char c:s)if(seen[c-'0']++)ok=false;if(ok){cout<<v<<"\\n";break;}}}`),
    // Starting the search at y itself returns y when it is already beautiful; checking only neighbouring digits accepts 121.
    wrong: [cpp(`int t;cin>>t;while(t--){long long y;cin>>y;for(long long v=y;;++v){string s=to_string(v);bool ok=true;int seen[10]={0};for(char c:s)if(seen[c-'0']++)ok=false;if(ok){cout<<v<<"\\n";break;}}}`), cpp(`int t;cin>>t;while(t--){long long y;cin>>y;for(long long v=y+1;;++v){string s=to_string(v);bool ok=true;for(size_t i=1;i<s.size();++i)if(s[i]==s[i-1])ok=false;if(ok){cout<<v<<"\\n";break;}}}`)],
  },
  "math-frog-alternating-jumps": {
    solution: cpp(`int t;cin>>t;while(t--){long long a,b,k;cin>>a>>b>>k;cout<<(a-b)*(k/2)+(k%2)*a<<"\\n";}`),
    // Computing in int overflows when a, b and k are all near 10^9; counting (k + 1) / 2 left jumps hands the last right jump to the wrong side.
    wrong: [cpp(`int t;cin>>t;while(t--){int a,b,k;cin>>a>>b>>k;cout<<(a-b)*(k/2)+(k%2)*a<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long a,b,k;cin>>a>>b>>k;cout<<a*(k/2)-b*((k+1)/2)<<"\\n";}`)],
  },
  "pb-record-breaking-days": {
    solution: cpp(`int n;cin>>n;vector<long long>v(n);for(auto&x:v)cin>>x;long long mx=-1;int cnt=0;for(int i=0;i<n;++i){if(v[i]>mx&&(i==n-1||v[i]>v[i+1]))cnt++;mx=max(mx,v[i]);}cout<<cnt<<"\\n";`),
    // Comparing with ≥ lets a tie with an earlier day count as a record; forgetting the last day's exemption reads past the end and drops it.
    wrong: [cpp(`int n;cin>>n;vector<long long>v(n);for(auto&x:v)cin>>x;long long mx=-1;int cnt=0;for(int i=0;i<n;++i){if(v[i]>=mx&&(i==n-1||v[i]>v[i+1]))cnt++;mx=max(mx,v[i]);}cout<<cnt<<"\\n";`), cpp(`int n;cin>>n;vector<long long>v(n);for(auto&x:v)cin>>x;long long mx=-1;int cnt=0;for(int i=0;i+1<n;++i){if(v[i]>mx&&v[i]>v[i+1])cnt++;mx=max(mx,v[i]);}cout<<cnt<<"\\n";`)],
  },
  "pb-number-pyramid": {
    solution: cpp(`int n;cin>>n;for(int i=1;i<=n;++i){cout<<string(n-i,' ');for(int d=1;d<=i;++d)cout<<d;for(int d=i-1;d>=1;--d)cout<<d;cout<<"\\n";}`),
    // Leaving out the leading spaces prints a left-aligned staircase; counting only upwards prints half of every line.
    wrong: [cpp(`int n;cin>>n;for(int i=1;i<=n;++i){for(int d=1;d<=i;++d)cout<<d;for(int d=i-1;d>=1;--d)cout<<d;cout<<"\\n";}`), cpp(`int n;cin>>n;for(int i=1;i<=n;++i){cout<<string(n-i,' ');for(int d=1;d<=i;++d)cout<<d;cout<<"\\n";}`)],
  },
  "pb-sum-between-min-and-max": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int p=0,q=0;for(int i=0;i<n;++i){if(a[i]<a[p])p=i;if(a[i]>=a[q])q=i;}int l=min(p,q),r=max(p,q);long long s=0;for(int i=l+1;i<r;++i)s+=a[i];cout<<s<<"\\n";`),
    // Taking the first maximum instead of the last moves the right end; an int sum overflows on values near 10^9.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int p=0,q=0;for(int i=0;i<n;++i){if(a[i]<a[p])p=i;if(a[i]>a[q])q=i;}int l=min(p,q),r=max(p,q);long long s=0;for(int i=l+1;i<r;++i)s+=a[i];cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;int p=0,q=0;for(int i=0;i<n;++i){if(a[i]<a[p])p=i;if(a[i]>=a[q])q=i;}int l=min(p,q),r=max(p,q);int s=0;for(int i=l+1;i<r;++i)s+=a[i];cout<<s<<"\\n";`)],
  },
  "fnd-matrix-symmetry-kind": {
    solution: cpp(`int n;cin>>n;vector<vector<long long>>a(n,vector<long long>(n));for(auto&r:a)for(auto&x:r)cin>>x;bool m=true,t=true;for(int i=0;i<n;++i)for(int j=0;j<n;++j){if(a[i][j]!=a[j][i])m=false;if(a[i][j]!=a[n-1-j][n-1-i])t=false;}cout<<(m&&t?"BOTH":m?"MAIN":t?"ANTI":"NONE")<<"\\n";`),
    // Mirroring through the centre, a[n+1−i][n+1−j], tests a half turn instead of the anti-diagonal.
    wrong: [cpp(`int n;cin>>n;vector<vector<long long>>a(n,vector<long long>(n));for(auto&r:a)for(auto&x:r)cin>>x;bool m=true,t=true;for(int i=0;i<n;++i)for(int j=0;j<n;++j){if(a[i][j]!=a[j][i])m=false;if(a[i][j]!=a[n-1-i][n-1-j])t=false;}cout<<(m&&t?"BOTH":m?"MAIN":t?"ANTI":"NONE")<<"\\n";`)],
  },
  "str-keep-first-occurrences": {
    solution: cpp(`string s;cin>>s;bool seen[256]={false};string r;for(char c:s){unsigned char u=c;if(!seen[u]){seen[u]=true;r+=c;}}cout<<r<<"\\n";`),
    // Keeping the last occurrence instead of the first reorders the survivors; folding case merges a and A.
    wrong: [cpp(`string s;cin>>s;bool seen[256]={false};string r;for(int i=(int)s.size()-1;i>=0;--i){unsigned char u=s[i];if(!seen[u]){seen[u]=true;r+=s[i];}}reverse(r.begin(),r.end());cout<<r<<"\\n";`), cpp(`string s;cin>>s;bool seen[256]={false};string r;for(char c:s){unsigned char u=tolower(c);if(!seen[u]){seen[u]=true;r+=c;}}cout<<r<<"\\n";`)],
  },
  "fnd-print-month-calendar": {
    solution: cpp(`int d,w;cin>>d>>w;int cell=w-1;string row;for(int i=0;i<w-1;++i){row+=(i?" ":"");row+="  ";}for(int day=1;day<=d;++day){string c=(day<10?" ":"")+to_string(day);if(cell%7==0){row=c;}else{row+=" "+c;}cell++;if(cell%7==0){cout<<row<<"\\n";row.clear();}}if(!row.empty()){while(!row.empty()&&row.back()==' ')row.pop_back();cout<<row<<"\\n";}`),
    // Reading w as counted from 0 shifts every day one column right; printing numbers without padding breaks the columns.
    wrong: [cpp(`int d,w;cin>>d>>w;w++;if(w>7)w=1;int cell=w-1;string row;for(int i=0;i<w-1;++i){row+=(i?" ":"");row+="  ";}for(int day=1;day<=d;++day){string c=(day<10?" ":"")+to_string(day);if(cell%7==0){row=c;}else{row+=" "+c;}cell++;if(cell%7==0){cout<<row<<"\\n";row.clear();}}if(!row.empty())cout<<row<<"\\n";`), cpp(`int d,w;cin>>d>>w;int cell=w-1;string row;for(int i=0;i<w-1;++i){row+=(i?" ":"");row+=" ";}for(int day=1;day<=d;++day){string c=to_string(day);if(cell%7==0){row=c;}else{row+=" "+c;}cell++;if(cell%7==0){cout<<row<<"\\n";row.clear();}}if(!row.empty())cout<<row<<"\\n";`)],
  },
  "str-most-common-bigram": {
    solution: cpp(`string s;cin>>s;static int c[26][26];for(size_t i=0;i+1<s.size();++i)c[s[i]-'a'][s[i+1]-'a']++;int bi=0,bj=0;for(int i=0;i<26;++i)for(int j=0;j<26;++j)if(c[i][j]>c[bi][bj])bi=i,bj=j;cout<<char('a'+bi)<<char('a'+bj)<<" "<<c[bi][bj]<<"\\n";`),
    // Counting occurrences without overlaps undercounts runs like aaa; breaking ties by first appearance ignores the alphabetical rule.
    wrong: [cpp(`string s;cin>>s;string best;int bc=-1;for(char a='a';a<='z';++a)for(char b='a';b<='z';++b){string t{a,b};int k=0;size_t p=s.find(t);while(p!=string::npos){k++;p=s.find(t,p+2);}if(k>bc){bc=k;best=t;}}cout<<best<<" "<<bc<<"\\n";`), cpp(`string s;cin>>s;map<string,int>c;vector<string>order;for(size_t i=0;i+1<s.size();++i){string t=s.substr(i,2);if(!c.count(t))order.push_back(t);c[t]++;}string best=order[0];for(auto&t:order)if(c[t]>c[best])best=t;cout<<best<<" "<<c[best]<<"\\n";`)],
  },
  "geo-point-side-of-line": {
    solution: cpp(`int t;cin>>t;while(t--){long long x1,y1,x2,y2,x3,y3;cin>>x1>>y1>>x2>>y2>>x3>>y3;long long c=(x2-x1)*(y3-y1)-(y2-y1)*(x3-x1);cout<<(c>0?"LEFT":c<0?"RIGHT":"TOUCH")<<"\\n";}`),
    // Swapping the factors of the cross product swaps left and right; computing it in int overflows on large coordinates.
    wrong: [cpp(`int t;cin>>t;while(t--){long long x1,y1,x2,y2,x3,y3;cin>>x1>>y1>>x2>>y2>>x3>>y3;long long c=(x3-x1)*(y2-y1)-(y3-y1)*(x2-x1);cout<<(c>0?"LEFT":c<0?"RIGHT":"TOUCH")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int x1,y1,x2,y2,x3,y3;cin>>x1>>y1>>x2>>y2>>x3>>y3;int c=(x2-x1)*(y3-y1)-(y2-y1)*(x3-x1);cout<<(c>0?"LEFT":c<0?"RIGHT":"TOUCH")<<"\\n";}`)],
  },
  "greedy-take-more-than-half": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);long long tot=0;for(auto&x:a){cin>>x;tot+=x;}sort(a.rbegin(),a.rend());long long s=0;int k=0;while(s*2<=tot){s+=a[k++];}cout<<k<<"\\n";`),
    // Stopping at an equal split breaks the strict rule; summing in int overflows on two hundred thousand large coins.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);long long tot=0;for(auto&x:a){cin>>x;tot+=x;}sort(a.rbegin(),a.rend());long long s=0;int k=0;while(s*2<tot){s+=a[k++];}cout<<k<<"\\n";`), cpp(`int n;cin>>n;vector<int>a(n);int tot=0;for(auto&x:a){cin>>x;tot+=x;}sort(a.rbegin(),a.rend());int s=0;int k=0;while(k<n&&s*2<=tot){s+=a[k++];}cout<<k<<"\\n";`)],
  },
  "sort-puzzles-min-spread": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>f(m);for(auto&x:f)cin>>x;sort(f.begin(),f.end());long long best=LLONG_MAX;for(int i=0;i+n-1<m;++i)best=min(best,f[i+n-1]-f[i]);cout<<best<<"\\n";`),
    // Taking the n smallest puzzles ignores a tighter group higher up; a window of n + 1 puzzles measures the wrong group.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>f(m);for(auto&x:f)cin>>x;sort(f.begin(),f.end());cout<<f[n-1]-f[0]<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<long long>f(m);for(auto&x:f)cin>>x;sort(f.begin(),f.end());long long best=LLONG_MAX;for(int i=0;i+n<m;++i)best=min(best,f[i+n]-f[i]);if(best==LLONG_MAX)best=f[m-1]-f[0];cout<<best<<"\\n";`)],
  },
  "bt-lucky-numbers-up-to-n": {
    solution: cpp(`vector<long long>all{4,7};for(size_t i=0;i<all.size();++i)if(all[i]<100000000000000000LL){long long v=all[i];all.push_back(v*10+4);all.push_back(v*10+7);}sort(all.begin(),all.end());int t;cin>>t;while(t--){long long n;cin>>n;cout<<(upper_bound(all.begin(),all.end(),n)-all.begin())<<"\\n";}`),
    // Counting every lucky number with at most as many digits as n overcounts whenever n itself is not 77…7.
    wrong: [cpp(`int t;cin>>t;while(t--){string s;cin>>s;long long cnt=0;for(size_t L=1;L<=s.size();++L)cnt+=1LL<<L;cout<<cnt<<"\\n";}`), cpp(`int t;cin>>t;while(t--){unsigned long long n;cin>>n;long long cnt=0;vector<unsigned long long>st;st.push_back(4);st.push_back(7);while(!st.empty()){unsigned long long v=st.back();st.pop_back();if(v>=n)continue;cnt++;if(v<=n/10){st.push_back(v*10+4);st.push_back(v*10+7);}}cout<<cnt<<"\\n";}`)],
  },
  "greedy-largest-multiple-of-30": {
    solution: cpp(`string s;cin>>s;int sum=0;bool z=false;for(char c:s){sum+=c-'0';if(c=='0')z=true;}if(!z||sum%3){cout<<-1<<"\\n";}else{sort(s.rbegin(),s.rend());cout<<s<<"\\n";}`),
    // Checking only for a zero forgets that 30 also needs the digit sum divisible by 3; checking only the digit sum forgets the zero.
    wrong: [cpp(`string s;cin>>s;bool z=false;for(char c:s)if(c=='0')z=true;if(!z){cout<<-1<<"\\n";}else{sort(s.rbegin(),s.rend());cout<<s<<"\\n";}`), cpp(`string s;cin>>s;int sum=0;for(char c:s)sum+=c-'0';if(sum%3){cout<<-1<<"\\n";}else{sort(s.rbegin(),s.rend());cout<<s<<"\\n";}`)],
  },
  "fnd-cube-pyramid-height": {
    solution: cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long lo=0,hi=2000000;while(lo<hi){long long m=(lo+hi+1)/2;if(m*(m+1)*(m+2)/6<=n)lo=m;else hi=m-1;}cout<<lo<<"\\n";}`),
    // A level of i cubes rather than 1 + … + i builds a much taller staircase; looking for the first height that reaches n answers one level too high when n falls between.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long lo=0,hi=2000000000;while(lo<hi){long long m=(lo+hi+1)/2;if(m*(m+1)/2<=n)lo=m;else hi=m-1;}cout<<lo<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long lo=1,hi=2000000;while(lo<hi){long long m=(lo+hi)/2;if(m*(m+1)*(m+2)/6>=n)hi=m;else lo=m+1;}cout<<lo<<"\\n";}`)],
  },
  "ds-browser-back-forward": {
    solution: cpp(`int q;cin>>q;vector<string>back,fwd;string cur="home";while(q--){string c;cin>>c;if(c=="VISIT"){string s;cin>>s;back.push_back(cur);cur=s;fwd.clear();}else if(c=="BACK"){if(!back.empty()){fwd.push_back(cur);cur=back.back();back.pop_back();}}else{if(!fwd.empty()){back.push_back(cur);cur=fwd.back();fwd.pop_back();}}cout<<cur<<"\\n";}`),
    // Keeping the forward history after a VISIT lets FORWARD jump to a page that is no longer ahead.
    wrong: [cpp(`int q;cin>>q;vector<string>back,fwd;string cur="home";while(q--){string c;cin>>c;if(c=="VISIT"){string s;cin>>s;back.push_back(cur);cur=s;}else if(c=="BACK"){if(!back.empty()){fwd.push_back(cur);cur=back.back();back.pop_back();}}else{if(!fwd.empty()){back.push_back(cur);cur=fwd.back();fwd.pop_back();}}cout<<cur<<"\\n";}`)],
  },
  "str-question-marks-palindrome": {
    solution: cpp(`string s;cin>>s;int n=s.size();bool ok=true;for(int i=0,j=n-1;i<=j;++i,--j){if(s[i]=='?'&&s[j]=='?')s[i]=s[j]='a';else if(s[i]=='?')s[i]=s[j];else if(s[j]=='?')s[j]=s[i];else if(s[i]!=s[j])ok=false;}cout<<(ok?s:string("-1"))<<"\\n";`),
    // Turning every ? into a without looking at its mirror breaks palindromes that were possible; filling the marks but never checking the fixed pairs prints a string that is not a palindrome.
    wrong: [cpp(`string s;cin>>s;for(char&c:s)if(c=='?')c='a';string r=s;reverse(r.begin(),r.end());cout<<(r==s?s:string("-1"))<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();for(int i=0,j=n-1;i<=j;++i,--j){if(s[i]=='?'&&s[j]=='?')s[i]=s[j]='a';else if(s[i]=='?')s[i]=s[j];else if(s[j]=='?')s[j]=s[i];}cout<<s<<"\\n";`)],
  },
  "tp-closest-from-two-sorted": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;sort(a.begin(),a.end());sort(b.begin(),b.end());long long best=LLONG_MAX;int i=0,j=0;while(i<n&&j<m){best=min(best,llabs(a[i]-b[j]));if(a[i]<b[j])i++;else j++;}cout<<best<<"\\n";`),
    // Looking only at the first value not below each a_i misses a closer one just under it; comparing only equal positions after sorting misses pairs further apart in the lists.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;sort(b.begin(),b.end());long long best=LLONG_MAX;for(auto x:a){auto it=lower_bound(b.begin(),b.end(),x);if(it!=b.end())best=min(best,*it-x);}if(best==LLONG_MAX)best=llabs(a[0]-b.back());cout<<best<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;sort(a.begin(),a.end());sort(b.begin(),b.end());long long best=LLONG_MAX;for(int i=0;i<min(n,m);++i)best=min(best,llabs(a[i]-b[i]));cout<<best<<"\\n";`)],
  },
  "dp-triangle-max-path": {
    solution: cpp(`int n;cin>>n;vector<vector<long long>>a(n);for(int i=0;i<n;++i){a[i].resize(i+1);for(auto&x:a[i])cin>>x;}for(int i=n-2;i>=0;--i)for(int j=0;j<=i;++j)a[i][j]+=max(a[i+1][j],a[i+1][j+1]);cout<<a[0][0]<<"\\n";`),
    // Always stepping to the larger of the two numbers below walks past a large value hidden behind a small one; adding each row's maximum ignores that the path must stay connected.
    wrong: [cpp(`int n;cin>>n;vector<vector<long long>>a(n);for(int i=0;i<n;++i){a[i].resize(i+1);for(auto&x:a[i])cin>>x;}long long s=a[0][0];int j=0;for(int i=1;i<n;++i){if(a[i][j+1]>a[i][j])j++;s+=a[i][j];}cout<<s<<"\\n";`), cpp(`int n;cin>>n;long long s=0;for(int i=0;i<n;++i){long long mx=LLONG_MIN;for(int j=0;j<=i;++j){long long x;cin>>x;mx=max(mx,x);}s+=mx;}cout<<s<<"\\n";`)],
  },
  "graph-town-judge": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>in(n+1,0),out(n+1,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;out[a]++;in[b]++;}int ans=-1;for(int v=1;v<=n;++v)if(in[v]==n-1&&out[v]==0)ans=v;cout<<ans<<"\\n";`),
    // Looking only at who is trusted by everybody misses that the judge must trust nobody; giving up when there are no facts forgets the town of one.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>in(n+1,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;in[b]++;}int ans=-1;for(int v=1;v<=n;++v)if(in[v]==n-1)ans=v;cout<<ans<<"\\n";`), cpp(`int n,m;cin>>n>>m;if(m==0){cout<<-1<<"\\n";return 0;}vector<int>in(n+1,0),out(n+1,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;out[a]++;in[b]++;}int ans=-1;for(int v=1;v<=n;++v)if(in[v]==n-1&&out[v]==0)ans=v;cout<<ans<<"\\n";`)],
  },
  "str-smallest-after-one-removal": {
    solution: cpp(`string s;cin>>s;int n=s.size();int k=n-1;for(int i=0;i+1<n;++i)if(s[i]>s[i+1]){k=i;break;}s.erase(k,1);cout<<s<<"\\n";`),
    // Deleting the largest letter is wrong when a smaller letter earlier already stands above its neighbour; deleting the first letter when nothing descends keeps the larger tail.
    wrong: [cpp(`string s;cin>>s;int k=max_element(s.begin(),s.end())-s.begin();s.erase(k,1);cout<<s<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();int k=0;for(int i=0;i+1<n;++i)if(s[i]>s[i+1]){k=i;break;}s.erase(k,1);cout<<s<<"\\n";`)],
  },
  "sort-nested-boxes-visible": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());int best=1,run=1;for(int i=1;i<n;++i){run=(a[i]==a[i-1])?run+1:1;best=max(best,run);}cout<<best<<"\\n";`),
    // Counting distinct sizes counts chains of one box each; the answer is set by how many boxes share the most common size.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());cout<<(unique(a.begin(),a.end())-a.begin())<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int c=0;for(auto x:a)if(x==a[0])c++;cout<<c<<"\\n";`)],
  },
  "sort-min-max-pair-sum": {
    solution: cpp(`int n;cin>>n;vector<long long>a(2*n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long best=0;for(int i=0;i<n;++i)best=max(best,a[i]+a[2*n-1-i]);cout<<best<<"\\n";`),
    // Pairing neighbours after sorting puts the two largest together; checking only the smallest with the largest ignores the pairs in between.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(2*n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long best=0;for(int i=0;i<n;++i)best=max(best,a[2*i]+a[2*i+1]);cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(2*n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());cout<<a[0]+a[2*n-1]<<"\\n";`)],
  },
  "greedy-stock-many-trades": {
    solution: cpp(`int n;cin>>n;vector<long long>p(n);for(auto&x:p)cin>>x;long long s=0;for(int i=1;i<n;++i)if(p[i]>p[i-1])s+=p[i]-p[i-1];cout<<s<<"\\n";`),
    // One purchase and one sale catch only the best single rise; an int sum overflows when the price swings by 10^9 several times.
    wrong: [cpp(`int n;cin>>n;vector<long long>p(n);for(auto&x:p)cin>>x;long long best=0,mn=p[0];for(int i=1;i<n;++i){best=max(best,p[i]-mn);mn=min(mn,p[i]);}cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<int>p(n);for(auto&x:p)cin>>x;int s=0;for(int i=1;i<n;++i)if(p[i]>p[i-1])s+=p[i]-p[i-1];cout<<s<<"\\n";`)],
  },
  "sort-custom-alphabet-order": {
    solution: cpp(`string al;cin>>al;int rk[26];for(int i=0;i<26;++i)rk[al[i]-'a']=i;int n;cin>>n;vector<string>w(n);for(auto&s:w)cin>>s;sort(w.begin(),w.end(),[&](const string&x,const string&y){size_t k=0;while(k<x.size()&&k<y.size()&&x[k]==y[k])k++;if(k==x.size()||k==y.size())return x.size()<y.size();return rk[x[k]-'a']<rk[y[k]-'a'];});for(auto&s:w)cout<<s<<"\\n";`),
    // Sorting with the ordinary alphabet ignores the planet's order; ranking a prefix after the longer word reverses the dictionary rule.
    wrong: [cpp(`string al;cin>>al;int n;cin>>n;vector<string>w(n);for(auto&s:w)cin>>s;sort(w.begin(),w.end());for(auto&s:w)cout<<s<<"\\n";`), cpp(`string al;cin>>al;int rk[26];for(int i=0;i<26;++i)rk[al[i]-'a']=i;int n;cin>>n;vector<string>w(n);for(auto&s:w)cin>>s;sort(w.begin(),w.end(),[&](const string&x,const string&y){size_t k=0;while(k<x.size()&&k<y.size()&&x[k]==y[k])k++;if(k==x.size()||k==y.size())return x.size()>y.size();return rk[x[k]-'a']<rk[y[k]-'a'];});for(auto&s:w)cout<<s<<"\\n";`)],
  },
  "greedy-bulbs-flip-suffix": {
    solution: cpp(`int n;string s;cin>>n>>s;char prev='1';int k=0;for(char c:s){if(c!=prev)k++;prev=c;}cout<<k<<"\\n";`),
    // Counting the bulbs that are off ignores that one flip turns a whole tail; counting blocks of 0s forgets that each flip also turns the 1s after it off.
    wrong: [cpp(`int n;string s;cin>>n>>s;cout<<count(s.begin(),s.end(),'0')<<"\\n";`), cpp(`int n;string s;cin>>n>>s;int k=0;for(int i=0;i<n;++i)if(s[i]=='0'&&(i==0||s[i-1]=='1'))k++;cout<<k<<"\\n";`)],
  },
  "fnd-sudoku-validity-check": {
    solution: cpp(`int t;cin>>t;while(t--){vector<string>g(9);for(auto&r:g)cin>>r;bool ok=true;for(int i=0;i<9;++i){int rs[10]={0},cs[10]={0},bs[10]={0};for(int j=0;j<9;++j){int a=g[i][j]-'0',b=g[j][i]-'0',c=g[i/3*3+j/3][i%3*3+j%3]-'0';if(a&&rs[a]++)ok=false;if(b&&cs[b]++)ok=false;if(c&&bs[c]++)ok=false;}}cout<<(ok?"YES":"NO")<<"\\n";}`),
    // Skipping the 3 × 3 blocks lets two equal digits share a block from different rows and columns; counting zeros as digits rejects any field with two empty cells in a line.
    wrong: [cpp(`int t;cin>>t;while(t--){vector<string>g(9);for(auto&r:g)cin>>r;bool ok=true;for(int i=0;i<9;++i){int rs[10]={0},cs[10]={0};for(int j=0;j<9;++j){int a=g[i][j]-'0',b=g[j][i]-'0';if(a&&rs[a]++)ok=false;if(b&&cs[b]++)ok=false;}}cout<<(ok?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){vector<string>g(9);for(auto&r:g)cin>>r;bool ok=true;for(int i=0;i<9;++i){int rs[10]={0},cs[10]={0},bs[10]={0};for(int j=0;j<9;++j){int a=g[i][j]-'0',b=g[j][i]-'0',c=g[i/3*3+j/3][i%3*3+j%3]-'0';if(rs[a]++)ok=false;if(cs[b]++)ok=false;if(bs[c]++)ok=false;}}cout<<(ok?"YES":"NO")<<"\\n";}`)],
  },
  "str-substrings-from-a-to-b": {
    solution: cpp(`string s,a,b;cin>>s>>a>>b;int n=s.size();auto occ=[&](const string&p){string t=p+"#"+s;int m=t.size();vector<int>pi(m,0);for(int i=1;i<m;++i){int k=pi[i-1];while(k&&t[i]!=t[k])k=pi[k-1];if(t[i]==t[k])k++;pi[i]=k;}vector<char>at(n,0);for(int i=p.size()+1;i<m;++i)if(pi[i]==(int)p.size())at[i-2*p.size()]=1;return at;};auto A=occ(a),B=occ(b);int lb=b.size();vector<long long>endsFrom(n+2,0);for(int e=n-1;e>=0;--e){int st=e-lb+1;endsFrom[e]=endsFrom[e+1]+(st>=0&&B[st]?1:0);}int L=max(a.size(),b.size());long long ans=0;for(int i=0;i<n;++i)if(A[i]){int e=i+L-1;if(e<n)ans+=endsFrom[e];}cout<<ans<<"\\n";`),
    // Letting a substring end anywhere after its start counts pieces shorter than b; demanding that b start after a ends forbids the overlaps the statement allows.
    wrong: [cpp(`string s,a,b;cin>>s>>a>>b;int n=s.size();long long ans=0;vector<long long>endsFrom(n+2,0);int lb=b.size();for(int e=n-1;e>=0;--e){int st=e-lb+1;endsFrom[e]=endsFrom[e+1]+(st>=0&&s.compare(st,lb,b)==0?1:0);}for(int i=0;i<n;++i)if(s.compare(i,a.size(),a)==0)ans+=endsFrom[i];cout<<ans<<"\\n";`), cpp(`string s,a,b;cin>>s>>a>>b;int n=s.size();long long ans=0;vector<long long>endsFrom(n+2,0);int lb=b.size();for(int e=n-1;e>=0;--e){int st=e-lb+1;endsFrom[e]=endsFrom[e+1]+(st>=0&&s.compare(st,lb,b)==0?1:0);}for(int i=0;i<n;++i)if(s.compare(i,a.size(),a)==0){int e=i+a.size()+lb-1;if(e<n)ans+=endsFrom[e];}cout<<ans<<"\\n";`)],
  },
  "geo-best-meeting-point-grid": {
    solution: cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];sort(x.begin(),x.end());sort(y.begin(),y.end());long long mx=x[n/2],my=y[n/2],s=0;for(int i=0;i<n;++i)s+=llabs(x[i]-mx)+llabs(y[i]-my);cout<<s<<"\\n";`),
    // Meeting at the average point is pulled away by a far friend; meeting at the friend whose x is the median uses the wrong y.
    wrong: [cpp(`int n;cin>>n;vector<long long>x(n),y(n);long long sx=0,sy=0;for(int i=0;i<n;++i){cin>>x[i]>>y[i];sx+=x[i];sy+=y[i];}long long mx=llround((double)sx/n),my=llround((double)sy/n),s=0;for(int i=0;i<n;++i)s+=llabs(x[i]-mx)+llabs(y[i]-my);cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end());long long mx=p[n/2].first,my=p[n/2].second,s=0;for(auto&q:p)s+=llabs(q.first-mx)+llabs(q.second-my);cout<<s<<"\\n";`)],
  },
  "ds-window-distinct-counts": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>v=a;sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());vector<int>c(n);for(int i=0;i<n;++i)c[i]=lower_bound(v.begin(),v.end(),a[i])-v.begin();vector<int>cnt(v.size(),0);int d=0;string out;for(int i=0;i<n;++i){if(cnt[c[i]]++==0)d++;if(i>=k&&--cnt[c[i-k]]==0)d--;if(i>=k-1){out+=to_string(d);out+=(i==n-1?'\\n':' ');}}cout<<out;`),
    // Never removing a value whose count drops to zero keeps counting values that left the window; sliding by k + 1 elements describes the wrong windows.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;map<long long,int>cnt;string out;for(int i=0;i<n;++i){cnt[a[i]]++;if(i>=k)cnt[a[i-k]]--;if(i>=k-1){out+=to_string(cnt.size());out+=(i==n-1?'\\n':' ');}}cout<<out;`), cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;map<long long,int>cnt;string out;for(int i=0;i<n;++i){cnt[a[i]]++;if(i>k){if(--cnt[a[i-k-1]]==0)cnt.erase(a[i-k-1]);}if(i>=k-1){out+=to_string(cnt.size());out+=(i==n-1?'\\n':' ');}}cout<<out;`)],
  },
  "greedy-two-city-scheduling": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(2*n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end(),[](const pair<long long,long long>&x,const pair<long long,long long>&y){return x.first-x.second<y.first-y.second;});long long s=0;for(int i=0;i<2*n;++i)s+=(i<n?p[i].first:p[i].second);cout<<s<<"\\n";`),
    // Sending the n cheapest flights to A ignores what those people would cost in B; sorting by the B price alone has the same blind spot.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(2*n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end());long long s=0;for(int i=0;i<2*n;++i)s+=(i<n?p[i].first:p[i].second);cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,long long>>p(2*n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end(),[](const pair<long long,long long>&x,const pair<long long,long long>&y){return x.second>y.second;});long long s=0;for(int i=0;i<2*n;++i)s+=(i<n?p[i].first:p[i].second);cout<<s<<"\\n";`)],
  },
  "math-binary-one-zero-in-range": {
    solution: cpp(`int t;cin>>t;while(t--){long long l,r;cin>>l>>r;long long c=0;for(int L=2;L<=60;++L){long long full=(1LL<<L)-1;for(int p=0;p<=L-2;++p){long long v=full-(1LL<<p);if(v>=l&&v<=r)c++;}}cout<<c<<"\\n";}`),
    // Letting the zero sit in the leading position counts numbers with no zero at all; stopping at 59 bits misses the numbers between 2^59 and 10^18.
    wrong: [cpp(`int t;cin>>t;while(t--){long long l,r;cin>>l>>r;long long c=0;for(int L=2;L<=60;++L){long long full=(1LL<<L)-1;for(int p=0;p<=L-1;++p){long long v=full-(1LL<<p);if(v>=l&&v<=r)c++;}}cout<<c<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long l,r;cin>>l>>r;long long c=0;for(int L=2;L<=59;++L){long long full=(1LL<<L)-1;for(int p=0;p<=L-2;++p){long long v=full-(1LL<<p);if(v>=l&&v<=r)c++;}}cout<<c<<"\\n";}`)],
  },
  "math-equal-by-doubling-tripling": {
    solution: cpp(`int n;cin>>n;long long base=-1;bool ok=true;for(int i=0;i<n;++i){long long x;cin>>x;while(x%2==0)x/=2;while(x%3==0)x/=3;if(base<0)base=x;else if(x!=base)ok=false;}cout<<(ok?"YES":"NO")<<"\\n";`),
    // Removing only the factors of 2 forgets the tripling; removing only the factors of 3 forgets the doubling.
    wrong: [cpp(`int n;cin>>n;long long base=-1;bool ok=true;for(int i=0;i<n;++i){long long x;cin>>x;while(x%2==0)x/=2;if(base<0)base=x;else if(x!=base)ok=false;}cout<<(ok?"YES":"NO")<<"\\n";`), cpp(`int n;cin>>n;long long base=-1;bool ok=true;for(int i=0;i<n;++i){long long x;cin>>x;while(x%3==0)x/=3;if(base<0)base=x;else if(x!=base)ok=false;}cout<<(ok?"YES":"NO")<<"\\n";`)],
  },
  "math-digits-in-factorial": {
    solution: cpp(`static long double pre[1000001];pre[0]=0;for(int i=1;i<=1000000;++i)pre[i]=pre[i-1]+log10l((long double)i);int t;cin>>t;while(t--){int n;cin>>n;cout<<(long long)floorl(pre[n]+1e-12L)+1<<"\\n";}`),
    // Single-precision floats lose the fraction of a five-million-digit logarithm; Stirling's formula without its square-root term is off by several digits.
    wrong: [cpp(`static float pre[1000001];pre[0]=0;for(int i=1;i<=1000000;++i)pre[i]=pre[i-1]+log10f((float)i);int t;cin>>t;while(t--){int n;cin>>n;cout<<(long long)floorf(pre[n])+1<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;if(n<2){cout<<1<<"\\n";continue;}long double x=n*log10l(n/expl(1.0L));cout<<(long long)floorl(x)+1<<"\\n";}`)],
  },
  "bs-cutting-wood-max-height": {
    solution: cpp(`int n;long long m;cin>>n>>m;vector<long long>h(n);for(auto&x:h)cin>>x;long long lo=0,hi=*max_element(h.begin(),h.end());while(lo<hi){long long mid=(lo+hi+1)/2;long long s=0;for(auto x:h)if(x>mid)s+=x-mid;if(s>=m)lo=mid;else hi=mid-1;}cout<<lo<<"\\n";`),
    // Collecting the wood in an int overflows once the trees add up past 2^31; a search that settles on the first failing height answers one metre too high.
    wrong: [cpp(`int n;long long m;cin>>n>>m;vector<long long>h(n);for(auto&x:h)cin>>x;long long lo=0,hi=*max_element(h.begin(),h.end());while(lo<hi){long long mid=(lo+hi+1)/2;int s=0;for(auto x:h)if(x>mid)s+=x-mid;if(s>=m)lo=mid;else hi=mid-1;}cout<<lo<<"\\n";`), cpp(`int n;long long m;cin>>n>>m;vector<long long>h(n);for(auto&x:h)cin>>x;long long lo=0,hi=*max_element(h.begin(),h.end());while(lo<hi){long long mid=(lo+hi)/2;long long s=0;for(auto x:h)if(x>mid)s+=x-mid;if(s>=m)lo=mid+1;else hi=mid;}cout<<lo<<"\\n";`)],
  },
  "dp-frog-k-jumps": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>h(n);for(auto&x:h)cin>>x;vector<long long>d(n,LLONG_MAX);d[0]=0;for(int i=1;i<n;++i)for(int j=max(0,i-k);j<i;++j)d[i]=min(d[i],d[j]+llabs(h[i]-h[j]));cout<<d[n-1]<<"\\n";`),
    // Jumping each time to the cheapest stone in reach ignores where that leaves the frog; allowing only jumps of one or two stones ignores k.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>h(n);for(auto&x:h)cin>>x;int i=0;long long s=0;while(i<n-1){int best=i+1;for(int j=i+1;j<=min(n-1,i+k);++j)if(llabs(h[j]-h[i])<llabs(h[best]-h[i]))best=j;s+=llabs(h[best]-h[i]);i=best;}cout<<s<<"\\n";`), cpp(`int n,k;cin>>n>>k;vector<long long>h(n);for(auto&x:h)cin>>x;vector<long long>d(n,LLONG_MAX);d[0]=0;for(int i=1;i<n;++i)for(int j=max(0,i-2);j<i;++j)d[i]=min(d[i],d[j]+llabs(h[i]-h[j]));cout<<d[n-1]<<"\\n";`)],
  },
  "ds-top-k-frequent": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());vector<pair<int,long long>>v;for(int i=0;i<n;){int j=i;while(j<n&&a[j]==a[i])j++;v.push_back(make_pair(-(j-i),a[i]));i=j;}sort(v.begin(),v.end());for(int i=0;i<k;++i)cout<<v[i].second<<(i+1==k?"\\n":" ");`),
    // Breaking ties by the first appearance in the array ignores the rule that the smaller value goes first; breaking them towards the larger value reverses it.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;map<long long,int>c;vector<long long>ord;for(auto x:a){if(!c.count(x))ord.push_back(x);c[x]++;}stable_sort(ord.begin(),ord.end(),[&](long long x,long long y){return c[x]>c[y];});for(int i=0;i<k;++i)cout<<ord[i]<<(i+1==k?"\\n":" ");`), cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;map<long long,int>c;for(auto x:a)c[x]++;vector<pair<int,long long>>v;for(auto&q:c)v.push_back(make_pair(q.second,q.first));sort(v.rbegin(),v.rend());for(int i=0;i<k;++i)cout<<v[i].second<<(i+1==k?"\\n":" ");`)],
  },
  "geo-segment-lattice-points": {
    solution: cpp(`int t;cin>>t;while(t--){long long x1,y1,x2,y2;cin>>x1>>y1>>x2>>y2;cout<<__gcd(llabs(x2-x1),llabs(y2-y1))+1<<"\\n";}`),
    // Taking the gcd of signed differences can return a negative number; forgetting the + 1 leaves out one endpoint.
    wrong: [cpp(`int t;cin>>t;while(t--){long long x1,y1,x2,y2;cin>>x1>>y1>>x2>>y2;cout<<__gcd(x2-x1,y2-y1)+1<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long x1,y1,x2,y2;cin>>x1>>y1>>x2>>y2;long long g=__gcd(llabs(x2-x1),llabs(y2-y1));cout<<max(g,1LL)<<"\\n";}`)],
  },
  "tp-sum-of-two-squares-ways": {
    solution: cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long a=0,b=sqrtl((long double)n);while(b*b>n)b--;while((b+1)*(b+1)<=n)b++;long long c=0;while(a<=b){long long s=a*a+b*b;if(s==n){c++;a++;b--;}else if(s<n)a++;else b--;}cout<<c<<"\\n";}`),
    // Counting (a, b) and (b, a) separately doubles most answers; starting a at 1 drops every perfect square written with a zero.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long c=0;for(long long a=0;a*a<=n;++a){long long r=n-a*a;long long b=sqrtl((long double)r);while(b*b>r)b--;while((b+1)*(b+1)<=r)b++;if(b*b==r)c++;}cout<<c<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long a=1,b=sqrtl((long double)n);while(b*b>n)b--;while((b+1)*(b+1)<=n)b++;long long c=0;while(a<=b){long long s=a*a+b*b;if(s==n){c++;a++;b--;}else if(s<n)a++;else b--;}cout<<c<<"\\n";}`)],
  },
  "geo-length-covered-twice": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,int>>e;for(int i=0;i<n;++i){long long l,r;cin>>l>>r;e.push_back(make_pair(l,1));e.push_back(make_pair(r,-1));}sort(e.begin(),e.end());long long ans=0;int c=0;for(size_t i=0;i<e.size();++i){if(i>0&&c>=2)ans+=e[i].first-e[i-1].first;c+=e[i].second;}cout<<ans<<"\\n";`),
    // Adding up the overlap of every pair counts a stretch covered three times three times over; counting every stretch covered at least once measures the union instead.
    wrong: [cpp(`int n;cin>>n;vector<long long>l(n),r(n);for(int i=0;i<n;++i)cin>>l[i]>>r[i];long long ans=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)ans+=max(0LL,min(r[i],r[j])-max(l[i],l[j]));cout<<ans<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,int>>e;for(int i=0;i<n;++i){long long l,r;cin>>l>>r;e.push_back(make_pair(l,1));e.push_back(make_pair(r,-1));}sort(e.begin(),e.end());long long ans=0;int c=0;for(size_t i=0;i<e.size();++i){if(i>0&&c>=1)ans+=e[i].first-e[i-1].first;c+=e[i].second;}cout<<ans<<"\\n";`)],
  },
  "bs-max-median-with-k-increments": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());int m=n/2;long long lo=a[m],hi=a[m]+k;while(lo<hi){long long mid=lo+(hi-lo+1)/2;long long cost=0;for(int i=m;i<n&&cost<=k;++i)if(a[i]<mid)cost+=mid-a[i];if(cost<=k)lo=mid;else hi=mid-1;}cout<<lo<<"\\n";`),
    // Pouring every operation into the middle element forgets that the elements above it must be raised too once it passes them.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());cout<<a[n/2]+k<<"\\n";`), cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());int m=n/2;long long lo=a[m],hi=a[m]+k;while(lo<hi){long long mid=lo+(hi-lo+1)/2;long long cost=0;for(int i=0;i<=m;++i)if(a[i]<mid)cost+=mid-a[i];if(cost<=k)lo=mid;else hi=mid-1;}cout<<lo<<"\\n";`)],
  },
  "tree-count-record-vertices": {
    solution: cpp(`int n;cin>>n;vector<long long>w(n+1);for(int i=1;i<=n;++i)cin>>w[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<long long>best(n+1);vector<int>par(n+1,0),st;st.push_back(1);par[1]=-1;best[1]=w[1];int cnt=1;while(!st.empty()){int v=st.back();st.pop_back();for(int u:g[v])if(u!=par[v]){par[u]=v;if(w[u]>best[v])cnt++;best[u]=max(best[v],w[u]);st.push_back(u);}}cout<<cnt<<"\\n";`),
    // Comparing a vertex only with its parent ignores larger numbers further up; letting a tie count as a record breaks the strict rule.
    wrong: [cpp(`int n;cin>>n;vector<long long>w(n+1);for(int i=1;i<=n;++i)cin>>w[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),st;st.push_back(1);par[1]=-1;int cnt=1;while(!st.empty()){int v=st.back();st.pop_back();for(int u:g[v])if(u!=par[v]){par[u]=v;if(w[u]>w[v])cnt++;st.push_back(u);}}cout<<cnt<<"\\n";`), cpp(`int n;cin>>n;vector<long long>w(n+1);for(int i=1;i<=n;++i)cin>>w[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<long long>best(n+1);vector<int>par(n+1,0),st;st.push_back(1);par[1]=-1;best[1]=w[1];int cnt=1;while(!st.empty()){int v=st.back();st.pop_back();for(int u:g[v])if(u!=par[v]){par[u]=v;if(w[u]>=best[v])cnt++;best[u]=max(best[v],w[u]);st.push_back(u);}}cout<<cnt<<"\\n";`)],
  },
  "bt-magic-square-completions": {
    solution: cpp(`vector<array<int,9>>magic;array<int,9>p;for(int i=0;i<9;++i)p[i]=i+1;do{bool ok=true;for(int r=0;r<3;++r)if(p[r*3]+p[r*3+1]+p[r*3+2]!=15)ok=false;for(int c=0;c<3;++c)if(p[c]+p[c+3]+p[c+6]!=15)ok=false;if(p[0]+p[4]+p[8]!=15||p[2]+p[4]+p[6]!=15)ok=false;if(ok)magic.push_back(p);}while(next_permutation(p.begin(),p.end()));int t;cin>>t;while(t--){int g[9];for(auto&x:g)cin>>x;int c=0;for(auto&m:magic){bool ok=true;for(int i=0;i<9;++i)if(g[i]&&g[i]!=m[i])ok=false;if(ok)c++;}cout<<c<<"\\n";}`),
    // Forgetting the diagonals counts every table whose rows and columns balance — 72 of them instead of 8; checking only one diagonal still lets some through.
    wrong: [cpp(`vector<array<int,9>>magic;array<int,9>p;for(int i=0;i<9;++i)p[i]=i+1;do{bool ok=true;for(int r=0;r<3;++r)if(p[r*3]+p[r*3+1]+p[r*3+2]!=15)ok=false;for(int c=0;c<3;++c)if(p[c]+p[c+3]+p[c+6]!=15)ok=false;if(ok)magic.push_back(p);}while(next_permutation(p.begin(),p.end()));int t;cin>>t;while(t--){int g[9];for(auto&x:g)cin>>x;int c=0;for(auto&m:magic){bool ok=true;for(int i=0;i<9;++i)if(g[i]&&g[i]!=m[i])ok=false;if(ok)c++;}cout<<c<<"\\n";}`), cpp(`vector<array<int,9>>magic;array<int,9>p;for(int i=0;i<9;++i)p[i]=i+1;do{bool ok=true;for(int r=0;r<3;++r)if(p[r*3]+p[r*3+1]+p[r*3+2]!=15)ok=false;for(int c=0;c<3;++c)if(p[c]+p[c+3]+p[c+6]!=15)ok=false;if(p[0]+p[4]+p[8]!=15)ok=false;if(ok)magic.push_back(p);}while(next_permutation(p.begin(),p.end()));int t;cin>>t;while(t--){int g[9];for(auto&x:g)cin>>x;int c=0;for(auto&m:magic){bool ok=true;for(int i=0;i<9;++i)if(g[i]&&g[i]!=m[i])ok=false;if(ok)c++;}cout<<c<<"\\n";}`)],
  },
  "str-anagram-windows-count": {
    solution: cpp(`string s,p;cin>>s>>p;int n=s.size(),m=p.size();if(m>n){cout<<0<<"\\n";return 0;}int d[26]={0};for(char c:p)d[c-'a']--;int bad=0;for(int i=0;i<26;++i)if(d[i])bad++;auto add=[&](int c,int v){if(d[c]==0)bad++;d[c]+=v;if(d[c]==0)bad--;};long long ans=0;for(int i=0;i<n;++i){add(s[i]-'a',1);if(i>=m)add(s[i-m]-'a',-1);if(i>=m-1&&bad==0)ans++;}cout<<ans<<"\\n";`),
    // Comparing only the sums of the letters accepts ad for bc; comparing only which letters appear ignores how many times.
    wrong: [cpp(`string s,p;cin>>s>>p;int n=s.size(),m=p.size();if(m>n){cout<<0<<"\\n";return 0;}long long ps=0,ws=0;for(char c:p)ps+=c;long long ans=0;for(int i=0;i<n;++i){ws+=s[i];if(i>=m)ws-=s[i-m];if(i>=m-1&&ws==ps)ans++;}cout<<ans<<"\\n";`), cpp(`string s,p;cin>>s>>p;int n=s.size(),m=p.size();if(m>n){cout<<0<<"\\n";return 0;}int want=0;for(char c:p)want|=1<<(c-'a');int cnt[26]={0};long long ans=0;for(int i=0;i<n;++i){cnt[s[i]-'a']++;if(i>=m)cnt[s[i-m]-'a']--;if(i>=m-1){int have=0;for(int c=0;c<26;++c)if(cnt[c])have|=1<<c;if(have==want)ans++;}}cout<<ans<<"\\n";`)],
  },
  "dp-rod-cutting": {
    solution: cpp(`int n;cin>>n;vector<long long>p(n+1);for(int i=1;i<=n;++i)cin>>p[i];vector<long long>d(n+1,0);for(int i=1;i<=n;++i)for(int j=1;j<=i;++j)d[i]=max(d[i],d[i-j]+p[j]);cout<<d[n]<<"\\n";`),
    // Filling the rod greedily with the best price per unit length leaves a remainder that sells badly; storing the money in int overflows past 2^31.
    wrong: [cpp(`int n;cin>>n;vector<long long>p(n+1);for(int i=1;i<=n;++i)cin>>p[i];long long s=0;int left=n;while(left>0){int b=1;for(int j=1;j<=left;++j)if(p[j]*b>p[b]*j)b=j;s+=p[b];left-=b;}cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<int>p(n+1);for(int i=1;i<=n;++i)cin>>p[i];vector<int>d(n+1,0);for(int i=1;i<=n;++i)for(int j=1;j<=i;++j)d[i]=max(d[i],d[i-j]+p[j]);cout<<d[n]<<"\\n";`)],
  },
  "ds-next-greater-circular": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>res(n,-1);vector<int>st;for(int i=0;i<2*n;++i){int j=i%n;while(!st.empty()&&a[st.back()]<a[j]){res[st.back()]=a[j];st.pop_back();}if(i<n)st.push_back(j);}for(int i=0;i<n;++i)cout<<res[i]<<(i+1==n?"\\n":" ");`),
    // Searching only to the right end forgets the circle; popping on equal values treats a tie as greater.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>res(n,-1);vector<int>st;for(int i=0;i<n;++i){while(!st.empty()&&a[st.back()]<a[i]){res[st.back()]=a[i];st.pop_back();}st.push_back(i);}for(int i=0;i<n;++i)cout<<res[i]<<(i+1==n?"\\n":" ");`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>res(n,-1);vector<int>st;for(int i=0;i<2*n;++i){int j=i%n;while(!st.empty()&&a[st.back()]<=a[j]&&st.back()!=j){res[st.back()]=a[j];st.pop_back();}if(i<n)st.push_back(j);}for(int i=0;i<n;++i)cout<<res[i]<<(i+1==n?"\\n":" ");`)],
  },
  "tp-shortest-window-all-values": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>v=a;sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());int d=v.size();vector<int>c(n);for(int i=0;i<n;++i)c[i]=lower_bound(v.begin(),v.end(),a[i])-v.begin();vector<int>cnt(d,0);int have=0,best=n,l=0;for(int r=0;r<n;++r){if(cnt[c[r]]++==0)have++;while(have==d){best=min(best,r-l+1);if(--cnt[c[l]]==0)have--;l++;}}cout<<best<<"\\n";`),
    // The number of distinct values is only a lower bound; taking the block from the first element until every value has appeared never tries to start later.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;set<long long>s(a.begin(),a.end());cout<<s.size()<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;set<long long>all(a.begin(),a.end()),s;int r=0;while(s.size()<all.size())s.insert(a[r++]);cout<<r<<"\\n";`)],
  },
  "graph-snakes-ladders-min-throws": {
    solution: cpp(`int N,s;cin>>N>>s;vector<int>go(N+1);for(int i=1;i<=N;++i)go[i]=i;for(int i=0;i<s;++i){int a,b;cin>>a>>b;go[a]=b;}vector<int>d(N+1,-1);queue<int>q;d[1]=0;q.push(1);while(!q.empty()){int x=q.front();q.pop();for(int k=1;k<=6&&x+k<=N;++k){int y=go[x+k];if(d[y]<0){d[y]=d[x]+1;q.push(y);}}}cout<<d[N]<<"\\n";`),
    // Always rolling a 6 unless a ladder is in reach walks into snakes and past shortcuts; treating snakes and ladders as optional lets the player step over a forced snake.
    wrong: [cpp(`int N,s;cin>>N>>s;vector<int>go(N+1);for(int i=1;i<=N;++i)go[i]=i;for(int i=0;i<s;++i){int a,b;cin>>a>>b;go[a]=b;}int x=1,c=0;while(x!=N&&c<=N){int bx=-1;for(int k=1;k<=6&&x+k<=N;++k)if(go[x+k]>bx)bx=go[x+k];if(bx<0)break;x=bx;c++;}cout<<(x==N?c:-1)<<"\\n";`), cpp(`int N,s;cin>>N>>s;vector<int>go(N+1);for(int i=1;i<=N;++i)go[i]=i;for(int i=0;i<s;++i){int a,b;cin>>a>>b;go[a]=b;}vector<int>d(N+1,-1);queue<int>q;d[1]=0;q.push(1);while(!q.empty()){int x=q.front();q.pop();for(int k=1;k<=6&&x+k<=N;++k){int y1=x+k,y2=go[x+k];for(int y:{y1,y2}){if(d[y]<0){d[y]=d[x]+1;q.push(y);}}}}cout<<d[N]<<"\\n";`)],
  },
  "bt-kth-permutation": {
    solution: cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;k--;vector<long long>f(n+1,1);for(int i=1;i<=n;++i)f[i]=f[i-1]*i;vector<int>left;for(int i=1;i<=n;++i)left.push_back(i);for(int i=n;i>=1;--i){long long q=k/f[i-1];k%=f[i-1];cout<<left[q]<<(i==1?"\\n":" ");left.erase(left.begin()+q);}}`),
    // Using k as if the list started from 0 shifts every answer by one place; choosing from the largest remaining number first builds the list in reverse order.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;vector<long long>f(n+1,1);for(int i=1;i<=n;++i)f[i]=f[i-1]*i;k%=f[n];vector<int>left;for(int i=1;i<=n;++i)left.push_back(i);for(int i=n;i>=1;--i){long long q=k/f[i-1];k%=f[i-1];cout<<left[q]<<(i==1?"\\n":" ");left.erase(left.begin()+q);}}`), cpp(`int t;cin>>t;while(t--){int n;long long k;cin>>n>>k;k--;vector<long long>f(n+1,1);for(int i=1;i<=n;++i)f[i]=f[i-1]*i;vector<int>left;for(int i=n;i>=1;--i)left.push_back(i);for(int i=n;i>=1;--i){long long q=k/f[i-1];k%=f[i-1];cout<<left[q]<<(i==1?"\\n":" ");left.erase(left.begin()+q);}}`)],
  },
  "geo-polygon-is-convex": {
    solution: cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];bool pos=false,neg=false;for(int i=0;i<n;++i){int j=(i+1)%n,k=(i+2)%n;__int128 c=(__int128)(x[j]-x[i])*(y[k]-y[j])-(__int128)(y[j]-y[i])*(x[k]-x[j]);if(c>0)pos=true;if(c<0)neg=true;}cout<<(pos&&neg?"NO":"YES")<<"\\n";`),
    // Expecting every turn to be a left turn rejects convex polygons listed clockwise; computing the cross product in int overflows on large coordinates.
    wrong: [cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];bool ok=true;for(int i=0;i<n;++i){int j=(i+1)%n,k=(i+2)%n;long long c=(x[j]-x[i])*(y[k]-y[j])-(y[j]-y[i])*(x[k]-x[j]);if(c<0)ok=false;}cout<<(ok?"YES":"NO")<<"\\n";`), cpp(`int n;cin>>n;vector<int>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];bool pos=false,neg=false;for(int i=0;i<n;++i){int j=(i+1)%n,k=(i+2)%n;int c=(x[j]-x[i])*(y[k]-y[j])-(y[j]-y[i])*(x[k]-x[j]);if(c>0)pos=true;if(c<0)neg=true;}cout<<(pos&&neg?"NO":"YES")<<"\\n";`)],
  },
  "dp-max-sum-increasing-subseq": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n),d(n);for(auto&x:a)cin>>x;long long best=0;for(int i=0;i<n;++i){d[i]=a[i];for(int j=0;j<i;++j)if(a[j]<a[i])d[i]=max(d[i],d[j]+a[i]);best=max(best,d[i]);}cout<<best<<"\\n";`),
    // Taking the sum of a longest increasing subsequence chases length instead of weight; allowing equal neighbours builds sequences that are not strictly increasing.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n),L(n,1),S(n);for(auto&x:a)cin>>x;for(int i=0;i<n;++i){S[i]=a[i];for(int j=0;j<i;++j)if(a[j]<a[i]&&(L[j]+1>L[i]||(L[j]+1==L[i]&&S[j]+a[i]>S[i]))){L[i]=L[j]+1;S[i]=S[j]+a[i];}}int bi=0;for(int i=0;i<n;++i)if(L[i]>L[bi]||(L[i]==L[bi]&&S[i]>S[bi]))bi=i;cout<<S[bi]<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n),d(n);for(auto&x:a)cin>>x;long long best=0;for(int i=0;i<n;++i){d[i]=a[i];for(int j=0;j<i;++j)if(a[j]<=a[i])d[i]=max(d[i],d[j]+a[i]);best=max(best,d[i]);}cout<<best<<"\\n";`)],
  },
  "dp-unbounded-knapsack": {
    solution: cpp(`int n,W;cin>>n>>W;vector<int>w(n);vector<long long>v(n);for(int i=0;i<n;++i)cin>>w[i]>>v[i];vector<long long>d(W+1,0);for(int c=1;c<=W;++c){d[c]=d[c-1];for(int i=0;i<n;++i)if(w[i]<=c)d[c]=max(d[c],d[c-w[i]]+v[i]);}cout<<d[W]<<"\\n";`),
    // Allowing each kind only once solves the 0/1 knapsack instead; filling by the best value per unit weight leaves capacity that a cheaper item would have used.
    wrong: [cpp(`int n,W;cin>>n>>W;vector<int>w(n);vector<long long>v(n);for(int i=0;i<n;++i)cin>>w[i]>>v[i];vector<long long>d(W+1,0);for(int i=0;i<n;++i)for(int c=W;c>=w[i];--c)d[c]=max(d[c],d[c-w[i]]+v[i]);cout<<d[W]<<"\\n";`), cpp(`int n,W;cin>>n>>W;vector<int>w(n);vector<long long>v(n);for(int i=0;i<n;++i)cin>>w[i]>>v[i];vector<int>id(n);iota(id.begin(),id.end(),0);sort(id.begin(),id.end(),[&](int a,int b){return (__int128)v[a]*w[b]>(__int128)v[b]*w[a];});long long s=0;int left=W;for(int i:id){long long k=left/w[i];s+=k*v[i];left-=k*w[i];}cout<<s<<"\\n";`)],
  },
  "graph-redundant-edge": {
    solution: cpp(`int n;cin>>n;vector<int>p(n+1);iota(p.begin(),p.end(),0);function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};int ans=-1;for(int i=1;i<=n;++i){int a,b;cin>>a>>b;int x=f(a),y=f(b);if(x==y)ans=i;else p[x]=y;}cout<<ans<<"\\n";`),
    // Answering with the last road built forgets that it may be a bridge; picking the first road whose both ends were seen before mistakes a road into the tree for one that closes the cycle.
    wrong: [cpp(`int n;cin>>n;cout<<n<<"\\n";`), cpp(`int n;cin>>n;vector<bool>seen(n+1,false);int ans=-1;for(int i=1;i<=n;++i){int a,b;cin>>a>>b;if(seen[a]&&seen[b]&&ans<0)ans=i;seen[a]=seen[b]=true;}cout<<ans<<"\\n";`)],
  },
  "tp-triples-sum-below": {
    solution: cpp(`int n;long long x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;sort(a.begin(),a.end());long long c=0;for(int i=0;i<n;++i){int j=i+1,k=n-1;while(j<k){if(a[i]+a[j]+a[k]<x){c+=k-j;j++;}else k--;}}cout<<c<<"\\n";`),
    // Counting sums equal to x as well breaks the strict rule; keeping the count in int overflows when billions of triples qualify.
    wrong: [cpp(`int n;long long x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;sort(a.begin(),a.end());long long c=0;for(int i=0;i<n;++i){int j=i+1,k=n-1;while(j<k){if(a[i]+a[j]+a[k]<=x){c+=k-j;j++;}else k--;}}cout<<c<<"\\n";`), cpp(`int n;long long x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;sort(a.begin(),a.end());int c=0;for(int i=0;i<n;++i){int j=i+1,k=n-1;while(j<k){if(a[i]+a[j]+a[k]<x){c+=k-j;j++;}else k--;}}cout<<c<<"\\n";`)],
  },
  "graph-grid-min-cost-path": {
    solution: cpp(`int n,m;cin>>n>>m;vector<string>g(n);for(auto&r:g)cin>>r;vector<long long>d(n*m,LLONG_MAX);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;d[0]=g[0][0]-'0';pq.push(make_pair(d[0],0));int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};while(!pq.empty()){auto [c,v]=pq.top();pq.pop();if(c>d[v])continue;int x=v/m,y=v%m;for(int k=0;k<4;++k){int a=x+dx[k],b=y+dy[k];if(a<0||a>=n||b<0||b>=m)continue;int u=a*m+b;long long nc=c+(g[a][b]-'0');if(nc<d[u]){d[u]=nc;pq.push(make_pair(nc,u));}}}cout<<d[n*m-1]<<"\\n";`),
    // Moving only right and down misses walks that go back up or left around expensive cells; leaving out the starting cell undercounts every walk.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<string>g(n);for(auto&r:g)cin>>r;vector<vector<long long>>d(n,vector<long long>(m,LLONG_MAX/2));for(int i=0;i<n;++i)for(int j=0;j<m;++j){long long c=g[i][j]-'0';if(!i&&!j)d[i][j]=c;else{long long b=LLONG_MAX/2;if(i)b=min(b,d[i-1][j]);if(j)b=min(b,d[i][j-1]);d[i][j]=b+c;}}cout<<d[n-1][m-1]<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<string>g(n);for(auto&r:g)cin>>r;vector<long long>d(n*m,LLONG_MAX);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;d[0]=0;pq.push(make_pair(d[0],0));int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};while(!pq.empty()){auto [c,v]=pq.top();pq.pop();if(c>d[v])continue;int x=v/m,y=v%m;for(int k=0;k<4;++k){int a=x+dx[k],b=y+dy[k];if(a<0||a>=n||b<0||b>=m)continue;int u=a*m+b;long long nc=c+(g[a][b]-'0');if(nc<d[u]){d[u]=nc;pq.push(make_pair(nc,u));}}}cout<<d[n*m-1]<<"\\n";`)],
  },
  "tree-path-xor-queries": {
    solution: cpp(`int n,q;cin>>n>>q;vector<vector<pair<int,int>>>g(n+1);for(int i=0;i<n-1;++i){int a,b,w;cin>>a>>b>>w;g[a].push_back(make_pair(b,w));g[b].push_back(make_pair(a,w));}vector<int>px(n+1,0);vector<bool>vis(n+1,false);vector<int>st{1};vis[1]=true;while(!st.empty()){int v=st.back();st.pop_back();for(auto [u,w]:g[v])if(!vis[u]){vis[u]=true;px[u]=px[v]^w;st.push_back(u);}}string out;while(q--){int u,v;cin>>u>>v;out+=to_string(px[u]^px[v]);out+='\\n';}cout<<out;`),
    // Treating every edge as written parent first builds the prefix XOR along the wrong direction whenever an edge is listed child first.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<int>par(n+1,0),pw(n+1,0);vector<vector<int>>ch(n+1);for(int i=0;i<n-1;++i){int a,b,w;cin>>a>>b>>w;par[b]=a;pw[b]=w;ch[a].push_back(b);}vector<int>px(n+1,0);vector<int>st{1};while(!st.empty()){int v=st.back();st.pop_back();for(int u:ch[v]){px[u]=px[v]^pw[u];st.push_back(u);}}string out;while(q--){int u,v;cin>>u>>v;out+=to_string(px[u]^px[v]);out+='\\n';}cout<<out;`)],
  },
  "bt-make-24": {
    solution: cpp(`typedef pair<long long,long long> F;auto norm=[](F a){if(a.second<0){a.first=-a.first;a.second=-a.second;}long long g=__gcd(llabs(a.first),a.second);if(g==0)g=1;return F(a.first/g,a.second/g);};function<bool(vector<F>)>go=[&](vector<F> v)->bool{if(v.size()==1)return v[0].first==24*v[0].second;for(size_t i=0;i<v.size();++i)for(size_t j=0;j<v.size();++j){if(i==j)continue;vector<F>rest;for(size_t k=0;k<v.size();++k)if(k!=i&&k!=j)rest.push_back(v[k]);F a=v[i],b=v[j];vector<F>c;c.push_back(norm(F(a.first*b.second+b.first*a.second,a.second*b.second)));c.push_back(norm(F(a.first*b.second-b.first*a.second,a.second*b.second)));c.push_back(norm(F(a.first*b.first,a.second*b.second)));if(b.first!=0)c.push_back(norm(F(a.first*b.second,a.second*b.first)));for(auto&x:c){rest.push_back(x);if(go(rest))return true;rest.pop_back();}}return false;};int t;cin>>t;while(t--){vector<F>v;for(int i=0;i<4;++i){long long x;cin>>x;v.push_back(F(x,1));}cout<<(go(v)?"YES":"NO")<<"\\n";}`),
    // Integer division loses the fractions that 3 3 8 8 needs; combining the numbers only from left to right never tries (a ∘ b) ∘ (c ∘ d).
    wrong: [cpp(`function<bool(vector<long long>)>go=[&](vector<long long> v)->bool{if(v.size()==1)return v[0]==24;for(size_t i=0;i<v.size();++i)for(size_t j=0;j<v.size();++j){if(i==j)continue;vector<long long>rest;for(size_t k=0;k<v.size();++k)if(k!=i&&k!=j)rest.push_back(v[k]);long long a=v[i],b=v[j];vector<long long>c{a+b,a-b,a*b};if(b!=0&&a%b==0)c.push_back(a/b);for(auto x:c){rest.push_back(x);if(go(rest))return true;rest.pop_back();}}return false;};int t;cin>>t;while(t--){vector<long long>v(4);for(auto&x:v)cin>>x;cout<<(go(v)?"YES":"NO")<<"\\n";}`), cpp(`typedef pair<long long,long long> F;auto norm=[](F a){if(a.second<0){a.first=-a.first;a.second=-a.second;}long long g=__gcd(llabs(a.first),a.second);if(g==0)g=1;return F(a.first/g,a.second/g);};auto ops=[&](F a,F b){vector<F>c;c.push_back(norm(F(a.first*b.second+b.first*a.second,a.second*b.second)));c.push_back(norm(F(a.first*b.second-b.first*a.second,a.second*b.second)));c.push_back(norm(F(b.first*a.second-a.first*b.second,a.second*b.second)));c.push_back(norm(F(a.first*b.first,a.second*b.second)));if(b.first)c.push_back(norm(F(a.first*b.second,a.second*b.first)));if(a.first)c.push_back(norm(F(b.first*a.second,b.second*a.first)));return c;};int t;cin>>t;while(t--){vector<long long>v(4);for(auto&x:v)cin>>x;sort(v.begin(),v.end());bool ok=false;do{for(F x:ops(F(v[0],1),F(v[1],1)))for(F y:ops(x,F(v[2],1)))for(F z:ops(y,F(v[3],1)))if(z.first==24*z.second)ok=true;}while(next_permutation(v.begin(),v.end()));cout<<(ok?"YES":"NO")<<"\\n";}`)],
  },
  "dp-count-partitions": {
    solution: cpp(`const long long M=1000000007;int N=5000;vector<long long>d(N+1,0);d[0]=1;for(int k=1;k<=N;++k)for(int s=k;s<=N;++s){d[s]+=d[s-k];if(d[s]>=M)d[s]-=M;}int t;cin>>t;while(t--){int n;cin>>n;cout<<d[n]<<"\\n";}`),
    // Swapping the two loops counts ordered sums, so 3 + 1 and 1 + 3 count twice; skipping the remainder overflows long before n = 5000.
    wrong: [cpp(`const long long M=1000000007;int N=5000;vector<long long>d(N+1,0);d[0]=1;for(int s=1;s<=N;++s)for(int k=1;k<=s;++k){d[s]+=d[s-k];if(d[s]>=M)d[s]-=M;}int t;cin>>t;while(t--){int n;cin>>n;cout<<d[n]<<"\\n";}`), cpp(`int N=5000;vector<long long>d(N+1,0);d[0]=1;for(int k=1;k<=N;++k)for(int s=k;s<=N;++s)d[s]+=d[s-k];int t;cin>>t;while(t--){int n;cin>>n;cout<<d[n]%1000000007<<"\\n";}`)],
  },
  "dp-money-sums": {
    solution: cpp(`int n;cin>>n;vector<int>x(n);int S=0;for(auto&v:x){cin>>v;S+=v;}vector<char>can(S+1,0);can[0]=1;for(int v:x)for(int s=S;s>=v;--s)if(can[s-v])can[s]=1;vector<int>res;for(int s=1;s<=S;++s)if(can[s])res.push_back(s);cout<<res.size()<<"\\n";for(size_t i=0;i<res.size();++i)cout<<res[i]<<(i+1==res.size()?"\\n":" ");`),
    // Running the inner loop upwards lets a coin be used again and again; listing the empty sum 0 counts a payment of nothing.
    wrong: [cpp(`int n;cin>>n;vector<int>x(n);int S=0;for(auto&v:x){cin>>v;S+=v;}vector<char>can(S+1,0);can[0]=1;for(int v:x)for(int s=v;s<=S;++s)if(can[s-v])can[s]=1;vector<int>res;for(int s=1;s<=S;++s)if(can[s])res.push_back(s);cout<<res.size()<<"\\n";for(size_t i=0;i<res.size();++i)cout<<res[i]<<(i+1==res.size()?"\\n":" ");`), cpp(`int n;cin>>n;vector<int>x(n);int S=0;for(auto&v:x){cin>>v;S+=v;}vector<char>can(S+1,0);can[0]=1;for(int v:x)for(int s=S;s>=v;--s)if(can[s-v])can[s]=1;vector<int>res;for(int s=0;s<=S;++s)if(can[s])res.push_back(s);cout<<res.size()<<"\\n";for(size_t i=0;i<res.size();++i)cout<<res[i]<<(i+1==res.size()?"\\n":" ");`)],
  },
  "str-distinct-substrings-length-k": {
    solution: cpp(`string s;int k;cin>>s>>k;int n=s.size();const unsigned long long MOD=(1ULL<<61)-1,B=911382323;auto mul=[&](unsigned long long a,unsigned long long b){__uint128_t c=(__uint128_t)a*b;unsigned long long lo=(unsigned long long)(c&MOD),hi=(unsigned long long)(c>>61);unsigned long long r=lo+hi;if(r>=MOD)r-=MOD;return r;};unsigned long long pk=1;for(int i=0;i<k;++i)pk=mul(pk,B);unsigned long long h=0;vector<unsigned long long>hs;for(int i=0;i<n;++i){h=mul(h,B)+(unsigned long long)(s[i]-'a'+1);if(h>=MOD)h-=MOD;if(i>=k){unsigned long long sub=mul(pk,(unsigned long long)(s[i-k]-'a'+1));h=(h+MOD-sub)%MOD;}if(i>=k-1)hs.push_back(h);}sort(hs.begin(),hs.end());cout<<(unique(hs.begin(),hs.end())-hs.begin())<<"\\n";`),
    // Counting every window ignores repeats; stopping one window early forgets the substring that ends at the last letter.
    wrong: [cpp(`string s;int k;cin>>s>>k;cout<<s.size()-k+1<<"\\n";`), cpp(`string s;int k;cin>>s>>k;set<string>st;for(int i=0;i+k<(int)s.size();++i)st.insert(s.substr(i,k));if(st.empty())st.insert(s);cout<<st.size()<<"\\n";`)],
  },
  "tree-centres-min-height": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}auto bfs=[&](int s,vector<int>&d,vector<int>&par){d.assign(n+1,-1);par.assign(n+1,0);vector<int>q{s};d[s]=0;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(d[u]<0){d[u]=d[q[i]]+1;par[u]=q[i];q.push_back(u);}return q.back();};vector<int>d,par;int a=bfs(1,d,par);int b=bfs(a,d,par);int D=d[b];vector<int>path;for(int v=b;v!=a;v=par[v])path.push_back(v);path.push_back(a);vector<int>res;res.push_back(path[D/2]);if(D%2)res.push_back(path[D/2+1]);sort(res.begin(),res.end());for(size_t i=0;i<res.size();++i)cout<<res[i]<<(i+1==res.size()?"\\n":" ");`),
    // The centroid balances subtree sizes, not distances, so on a broom it lands at the bushy end; printing only one middle vertex loses the second centre of an odd-length diameter.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1},sz(n+1,1);par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}for(int i=n-1;i>0;--i)sz[par[q[i]]]+=sz[q[i]];vector<int>res;for(int v=1;v<=n;++v){int mx=n-sz[v];for(int u:g[v])if(u!=par[v])mx=max(mx,sz[u]);if(mx*2<=n)res.push_back(v);}for(size_t i=0;i<res.size();++i)cout<<res[i]<<(i+1==res.size()?"\\n":" ");`), cpp(`int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}auto bfs=[&](int s,vector<int>&d,vector<int>&par){d.assign(n+1,-1);par.assign(n+1,0);vector<int>q{s};d[s]=0;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(d[u]<0){d[u]=d[q[i]]+1;par[u]=q[i];q.push_back(u);}return q.back();};vector<int>d,par;int a=bfs(1,d,par);int b=bfs(a,d,par);int D=d[b];vector<int>path;for(int v=b;v!=a;v=par[v])path.push_back(v);path.push_back(a);cout<<path[D/2]<<"\\n";`)],
  },
  "geo-count-axis-squares": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);set<pair<long long,long long>>s;for(auto&q:p){cin>>q.first>>q.second;s.insert(q);}map<long long,vector<long long>>byY;for(auto&q:p)byY[q.second].push_back(q.first);long long c=0;for(auto&kv:byY){auto&xs=kv.second;sort(xs.begin(),xs.end());for(size_t i=0;i<xs.size();++i)for(size_t j=i+1;j<xs.size();++j){long long d=xs[j]-xs[i];if(s.count(make_pair(xs[i],kv.first+d))&&s.count(make_pair(xs[j],kv.first+d)))c++;}}cout<<c<<"\\n";`),
    // Treating every pair of points as a diagonal also counts tilted squares; checking a side both above and below the pair counts every square twice.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);set<pair<long long,long long>>s;for(auto&q:p){cin>>q.first>>q.second;s.insert(q);}long long c=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){long long sx=p[i].first+p[j].first,sy=p[i].second+p[j].second,dx=p[j].first-p[i].first,dy=p[j].second-p[i].second;if((sx-dy)%2||(sy+dx)%2)continue;if(s.count(make_pair((sx-dy)/2,(sy+dx)/2))&&s.count(make_pair((sx+dy)/2,(sy-dx)/2)))c++;}cout<<c/2<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);set<pair<long long,long long>>s;for(auto&q:p){cin>>q.first>>q.second;s.insert(q);}map<long long,vector<long long>>byY;for(auto&q:p)byY[q.second].push_back(q.first);long long c=0;for(auto&kv:byY){auto&xs=kv.second;sort(xs.begin(),xs.end());for(size_t i=0;i<xs.size();++i)for(size_t j=i+1;j<xs.size();++j){long long d=xs[j]-xs[i];if(s.count(make_pair(xs[i],kv.first+d))&&s.count(make_pair(xs[j],kv.first+d)))c++;if(s.count(make_pair(xs[i],kv.first-d))&&s.count(make_pair(xs[j],kv.first-d)))c++;}}cout<<c<<"\\n";`)],
  },
  "graph-word-ladder": {
    solution: cpp(`int n;cin>>n;vector<string>w(n);for(auto&x:w)cin>>x;string s,t;cin>>s>>t;int L=w[0].size();unordered_map<string,vector<int>>bucket;bucket.reserve(n*L*2);for(int i=0;i<n;++i)for(int p=0;p<L;++p){string k=w[i];k[p]='*';bucket[k].push_back(i);}int si=find(w.begin(),w.end(),s)-w.begin(),ti=find(w.begin(),w.end(),t)-w.begin();vector<int>d(n,-1);vector<int>q{si};d[si]=0;for(size_t i=0;i<q.size();++i){int v=q[i];for(int p=0;p<L;++p){string k=w[v];k[p]='*';auto&b=bucket[k];for(int u:b)if(d[u]<0){d[u]=d[v]+1;q.push_back(u);}b.clear();}}cout<<d[ti]<<"\\n";`),
    // Counting the words on the ladder instead of the steps between them answers one too many.
    wrong: [cpp(`int n;cin>>n;vector<string>w(n);for(auto&x:w)cin>>x;string s,t;cin>>s>>t;int L=w[0].size();unordered_map<string,vector<int>>bucket;for(int i=0;i<n;++i)for(int p=0;p<L;++p){string k=w[i];k[p]='*';bucket[k].push_back(i);}int si=find(w.begin(),w.end(),s)-w.begin(),ti=find(w.begin(),w.end(),t)-w.begin();vector<int>d(n,-1);vector<int>q{si};d[si]=1;for(size_t i=0;i<q.size();++i){int v=q[i];for(int p=0;p<L;++p){string k=w[v];k[p]='*';auto&b=bucket[k];for(int u:b)if(d[u]<0){d[u]=d[v]+1;q.push_back(u);}b.clear();}}cout<<d[ti]<<"\\n";`)],
  },
  "graph-water-jugs": {
    solution: cpp(`int a,b,c;cin>>a>>b>>c;vector<vector<int>>d(a+1,vector<int>(b+1,-1));vector<pair<int,int>>q;q.push_back(make_pair(0,0));d[0][0]=0;int ans=-1;for(size_t i=0;i<q.size();++i){int x=q[i].first,y=q[i].second;if(x==c||y==c){ans=d[x][y];break;}int px=min(x,b-y),py=min(y,a-x);pair<int,int>nx[6]={make_pair(a,y),make_pair(x,b),make_pair(0,y),make_pair(x,0),make_pair(x-px,y+px),make_pair(x+py,y-py)};for(auto&p:nx)if(d[p.first][p.second]<0){d[p.first][p.second]=d[x][y]+1;q.push_back(p);}}cout<<ans<<"\\n";`),
    // Always pouring from the first jug into the second follows one fixed routine and misses shorter ones that pour the other way.
    wrong: [cpp(`int a,b,c;cin>>a>>b>>c;vector<vector<int>>d(a+1,vector<int>(b+1,-1));vector<pair<int,int>>q;q.push_back(make_pair(0,0));d[0][0]=0;int ans=-1;for(size_t i=0;i<q.size();++i){int x=q[i].first,y=q[i].second;if(x==c||y==c){ans=d[x][y];break;}int px=min(x,b-y);pair<int,int>nx[5]={make_pair(a,y),make_pair(x,b),make_pair(0,y),make_pair(x,0),make_pair(x-px,y+px)};for(auto&p:nx)if(d[p.first][p.second]<0){d[p.first][p.second]=d[x][y]+1;q.push_back(p);}}cout<<ans<<"\\n";`)],
  },
  "math-stars-and-bars": {
    solution: cpp(`const long long M=1000000007;int N=2000001;vector<long long>f(N),inv(N);f[0]=1;for(int i=1;i<N;++i)f[i]=f[i-1]*i%M;auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};inv[N-1]=pw(f[N-1],M-2);for(int i=N-1;i>0;--i)inv[i-1]=inv[i]*i%M;int t;cin>>t;string out;while(t--){long long n,k;cin>>n>>k;out+=to_string(f[n+k-1]*inv[k-1]%M*inv[n]%M);out+='\\n';}cout<<out;`),
    // C(n − 1, k − 1) counts sharings where every child gets at least one apple; C(n + k, k) adds a phantom extra child.
    wrong: [cpp(`const long long M=1000000007;int N=2000001;vector<long long>f(N),inv(N);f[0]=1;for(int i=1;i<N;++i)f[i]=f[i-1]*i%M;auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};inv[N-1]=pw(f[N-1],M-2);for(int i=N-1;i>0;--i)inv[i-1]=inv[i]*i%M;int t;cin>>t;while(t--){long long n,k;cin>>n>>k;if(n<k){cout<<0<<"\\n";continue;}cout<<f[n-1]*inv[k-1]%M*inv[n-k]%M<<"\\n";}`), cpp(`const long long M=1000000007;int N=2000002;vector<long long>f(N),inv(N);f[0]=1;for(int i=1;i<N;++i)f[i]=f[i-1]*i%M;auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};inv[N-1]=pw(f[N-1],M-2);for(int i=N-1;i>0;--i)inv[i-1]=inv[i]*i%M;int t;cin>>t;while(t--){long long n,k;cin>>n>>k;cout<<f[n+k]*inv[k]%M*inv[n]%M<<"\\n";}`)],
  },
  "ds-count-smaller-after-self": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>v=a;sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());int m=v.size();vector<int>bit(m+1,0);vector<int>res(n);for(int i=n-1;i>=0;--i){int p=lower_bound(v.begin(),v.end(),a[i])-v.begin();int s=0;for(int k=p;k>0;k-=k&-k)s+=bit[k];res[i]=s;for(int k=p+1;k<=m;k+=k&-k)bit[k]++;}string out;for(int i=0;i<n;++i){out+=to_string(res[i]);out+=(i+1==n?'\\n':' ');}cout<<out;`),
    // Counting equal values as smaller breaks the strict rule; counting to the left instead of the right answers a mirrored question.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>v=a;sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());int m=v.size();vector<int>bit(m+1,0);vector<int>res(n);for(int i=n-1;i>=0;--i){int p=lower_bound(v.begin(),v.end(),a[i])-v.begin()+1;int s=0;for(int k=p;k>0;k-=k&-k)s+=bit[k];res[i]=s;for(int k=p;k<=m;k+=k&-k)bit[k]++;}string out;for(int i=0;i<n;++i){out+=to_string(res[i]);out+=(i+1==n?'\\n':' ');}cout<<out;`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>v=a;sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());int m=v.size();vector<int>bit(m+1,0);vector<int>res(n);for(int i=0;i<n;++i){int p=lower_bound(v.begin(),v.end(),a[i])-v.begin();int s=0;for(int k=p;k>0;k-=k&-k)s+=bit[k];res[i]=s;for(int k=p+1;k<=m;k+=k&-k)bit[k]++;}string out;for(int i=0;i<n;++i){out+=to_string(res[i]);out+=(i+1==n?'\\n':' ');}cout<<out;`)],
  },
  "ds-josephus-order-large": {
    solution: cpp(`int n;long long k;cin>>n>>k;int LOG=1;while((1<<LOG)<=n)LOG++;vector<int>bit(n+1,0);for(int i=1;i<=n;++i){bit[i]++;int j=i+(i&-i);if(j<=n)bit[j]+=bit[i];}int pos=0;string out;for(int rem=n;rem>=1;--rem){pos=(int)((pos+k-1)%rem);int want=pos+1,idx=0;for(int b=LOG;b>=0;--b){int nx=idx+(1<<b);if(nx<=n&&bit[nx]<want){idx=nx;want-=bit[nx];}}int who=idx+1;for(int j=who;j<=n;j+=j&-j)bit[j]--;out+=to_string(who);out+=(rem==1?'\\n':' ');}cout<<out;`),
    // Starting each new count at the removed person's place instead of the next one shifts everyone; reducing k only by the starting size of the circle forgets that it shrinks.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<int>v(n);iota(v.begin(),v.end(),1);int pos=0;string out;for(int rem=n;rem>=1;--rem){pos=(int)((pos+k)%rem);if(pos==0)pos=rem;pos--;out+=to_string(v[pos]);out+=(rem==1?'\\n':' ');v.erase(v.begin()+pos);if(rem>1)pos=(pos-1+rem-1)%(rem-1);}cout<<out;`), cpp(`int n;long long k;cin>>n>>k;vector<int>v(n);iota(v.begin(),v.end(),1);long long kk=k%n;if(kk==0)kk=n;int pos=0;string out;for(int rem=n;rem>=1;--rem){pos=(int)((pos+kk-1)%rem);out+=to_string(v[pos]);out+=(rem==1?'\\n':' ');v.erase(v.begin()+pos);}cout<<out;`)],
  },
  "dp-wildcard-matching": {
    solution: cpp(`string s,p;cin>>s>>p;int n=s.size(),m=p.size();vector<vector<char>>d(n+1,vector<char>(m+1,0));d[0][0]=1;for(int j=1;j<=m;++j)if(p[j-1]=='*')d[0][j]=d[0][j-1];for(int i=1;i<=n;++i)for(int j=1;j<=m;++j){if(p[j-1]=='*')d[i][j]=d[i][j-1]||d[i-1][j];else if(p[j-1]=='?'||p[j-1]==s[i-1])d[i][j]=d[i-1][j-1];}cout<<(d[n][m]?"YES":"NO")<<"\\n";`),
    // Letting each star swallow as little as possible and never revisiting it fails when a later letter needs the star to take more; requiring a star to match at least one letter rejects empty matches.
    wrong: [cpp(`string s,p;cin>>s>>p;size_t i=0,j=0;bool ok=true;while(i<s.size()&&ok){if(j<p.size()&&(p[j]=='?'||p[j]==s[i])){i++;j++;}else if(j<p.size()&&p[j]=='*'){j++;}else ok=false;}while(j<p.size()&&p[j]=='*')j++;cout<<(ok&&i==s.size()&&j==p.size()?"YES":"NO")<<"\\n";`), cpp(`string s,p;cin>>s>>p;int n=s.size(),m=p.size();vector<vector<char>>d(n+1,vector<char>(m+1,0));d[0][0]=1;for(int i=1;i<=n;++i)for(int j=1;j<=m;++j){if(p[j-1]=='*')d[i][j]=d[i-1][j-1]||d[i-1][j];else if(p[j-1]=='?'||p[j-1]==s[i-1])d[i][j]=d[i-1][j-1];}cout<<(d[n][m]?"YES":"NO")<<"\\n";`)],
  },
  "tree-sum-all-pair-distances": {
    solution: cpp(`int n;cin>>n;vector<vector<pair<int,int>>>g(n+1);for(int i=0;i<n-1;++i){int a,b,w;cin>>a>>b>>w;g[a].push_back(make_pair(b,w));g[b].push_back(make_pair(a,w));}vector<int>par(n+1,0),pw(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(auto [u,w]:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];pw[u]=w;q.push_back(u);}vector<long long>sz(n+1,1);long long ans=0;for(int i=n-1;i>0;--i){int v=q[i];ans+=sz[v]*(n-sz[v])*pw[v];sz[par[v]]+=sz[v];}cout<<ans<<"\\n";`),
    // Counting how many paths cross each edge but forgetting its length measures the tree as if every edge were 1; counting ordered pairs doubles the answer.
    wrong: [cpp(`int n;cin>>n;vector<vector<pair<int,int>>>g(n+1);for(int i=0;i<n-1;++i){int a,b,w;cin>>a>>b>>w;g[a].push_back(make_pair(b,w));g[b].push_back(make_pair(a,w));}vector<int>par(n+1,0),pw(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(auto [u,w]:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];pw[u]=w;q.push_back(u);}vector<long long>sz(n+1,1);long long ans=0;for(int i=n-1;i>0;--i){int v=q[i];ans+=sz[v]*(n-sz[v]);sz[par[v]]+=sz[v];}cout<<ans<<"\\n";`), cpp(`int n;cin>>n;vector<vector<pair<int,int>>>g(n+1);for(int i=0;i<n-1;++i){int a,b,w;cin>>a>>b>>w;g[a].push_back(make_pair(b,w));g[b].push_back(make_pair(a,w));}vector<int>par(n+1,0),pw(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(auto [u,w]:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];pw[u]=w;q.push_back(u);}vector<long long>sz(n+1,1);long long ans=0;for(int i=n-1;i>0;--i){int v=q[i];ans+=2*sz[v]*(n-sz[v])*pw[v];sz[par[v]]+=sz[v];}cout<<ans<<"\\n";`)],
  },
  "math-divisible-by-any-prime": {
    solution: cpp(`int t;cin>>t;while(t--){long long n;int k;cin>>n>>k;vector<long long>p(k);for(auto&x:p)cin>>x;sort(p.begin(),p.end());long long ans=0;auto go=[&](auto&self,int from,long long prod,long long sign)->void{for(int i=from;i<k;++i){if(prod>n/p[i])break;long long q=prod*p[i];ans+=sign*(n/q);self(self,i+1,q,-sign);}};go(go,0,1,1);cout<<ans<<"\\n";}`),
    // Multiplying the primes without checking against n overflows and divides n by garbage; adding every term ignores the alternating signs.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n;int k;cin>>n>>k;vector<long long>p(k);for(auto&x:p)cin>>x;long long ans=0;for(int m=1;m<(1<<k);++m){long long prod=1;int c=0;for(int i=0;i<k;++i)if(m>>i&1){prod*=p[i];c++;}if(prod>0)ans+=(c%2?1:-1)*(n/prod);}cout<<ans<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n;int k;cin>>n>>k;vector<long long>p(k);for(auto&x:p)cin>>x;long long ans=0;function<void(int,long long,int)>go=[&](int i,long long prod,int cnt){if(i==k){if(cnt)ans+=n/prod;return;}go(i+1,prod,cnt);if(prod<=n/p[i])go(i+1,prod*p[i],cnt+1);};go(0,1,0);cout<<ans<<"\\n";}`)],
  },
  "math-permutations-k-fixed-points": {
    solution: cpp(`const long long M=1000000007;int N=1000001;vector<long long>D(N),f(N),inv(N);D[0]=1;D[1]=0;for(int i=2;i<N;++i)D[i]=(long long)(i-1)*((D[i-1]+D[i-2])%M)%M;f[0]=1;for(int i=1;i<N;++i)f[i]=f[i-1]*i%M;auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};inv[N-1]=pw(f[N-1],M-2);for(int i=N-1;i>0;--i)inv[i-1]=inv[i]*i%M;int t;cin>>t;string out;while(t--){int n,k;cin>>n>>k;long long c=f[n]*inv[k]%M*inv[n-k]%M;out+=to_string(c*D[n-k]%M);out+='\\n';}cout<<out;`),
    // Forgetting to choose which k numbers stay in place counts only one choice of them; starting the derangements with D(0) = 0 breaks every case where all numbers stay put.
    wrong: [cpp(`const long long M=1000000007;int N=1000001;vector<long long>D(N);D[0]=1;D[1]=0;for(int i=2;i<N;++i)D[i]=(long long)(i-1)*((D[i-1]+D[i-2])%M)%M;int t;cin>>t;while(t--){int n,k;cin>>n>>k;cout<<D[n-k]<<"\\n";}`), cpp(`const long long M=1000000007;int N=1000001;vector<long long>D(N),f(N),inv(N);D[0]=0;D[1]=0;D[2]=1;for(int i=3;i<N;++i)D[i]=(long long)(i-1)*((D[i-1]+D[i-2])%M)%M;f[0]=1;for(int i=1;i<N;++i)f[i]=f[i-1]*i%M;auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};inv[N-1]=pw(f[N-1],M-2);for(int i=N-1;i>0;--i)inv[i-1]=inv[i]*i%M;int t;cin>>t;while(t--){int n,k;cin>>n>>k;long long c=f[n]*inv[k]%M*inv[n-k]%M;cout<<c*D[n-k]%M<<"\\n";}`)],
  },
  "dp-removal-game-ends": {
    solution: cpp(`int n;cin>>n;vector<long long>x(n);for(auto&v:x)cin>>v;vector<long long>pre(n+1,0);for(int i=0;i<n;++i)pre[i+1]=pre[i]+x[i];vector<long long>d(n);for(int i=n-1;i>=0;--i){d[i]=x[i];for(int j=i+1;j<n;++j)d[j]=max(x[i]-d[j],x[j]-d[j-1]);}long long diff=d[n-1];cout<<(pre[n]+diff)/2<<"\\n";`),
    // Always taking the larger end hands the opponent the big number behind it; printing the score difference instead of the score answers a different question.
    wrong: [cpp(`int n;cin>>n;deque<long long>q;for(int i=0;i<n;++i){long long v;cin>>v;q.push_back(v);}long long s[2]={0,0};int who=0;while(!q.empty()){if(q.front()>=q.back()){s[who]+=q.front();q.pop_front();}else{s[who]+=q.back();q.pop_back();}who^=1;}cout<<s[0]<<"\\n";`), cpp(`int n;cin>>n;vector<long long>x(n);for(auto&v:x)cin>>v;vector<long long>d(n);for(int i=n-1;i>=0;--i){d[i]=x[i];for(int j=i+1;j<n;++j)d[j]=max(x[i]-d[j],x[j]-d[j-1]);}cout<<d[n-1]<<"\\n";`)],
  },
  "greedy-two-machine-johnson": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>j(n);for(auto&x:j)cin>>x.first>>x.second;vector<pair<long long,long long>>f,s;for(auto&x:j)(x.first<=x.second?f:s).push_back(x);sort(f.begin(),f.end());sort(s.begin(),s.end(),[](const pair<long long,long long>&x,const pair<long long,long long>&y){return x.second>y.second;});long long ta=0,tb=0;for(auto*v:{&f,&s})for(auto&x:*v){ta+=x.first;tb=max(tb,ta)+x.second;}cout<<tb<<"\\n";`),
    // Ordering by the A time alone ignores what each order does to B; putting the longest B times first ignores how long B waits for A at the start.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>j(n);for(auto&x:j)cin>>x.first>>x.second;sort(j.begin(),j.end());long long ta=0,tb=0;for(auto&x:j){ta+=x.first;tb=max(tb,ta)+x.second;}cout<<tb<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,long long>>j(n);for(auto&x:j)cin>>x.first>>x.second;sort(j.begin(),j.end(),[](const pair<long long,long long>&x,const pair<long long,long long>&y){return x.second>y.second;});long long ta=0,tb=0;for(auto&x:j){ta+=x.first;tb=max(tb,ta)+x.second;}cout<<tb<<"\\n";`)],
  },
  "dp-egg-drop-min-trials": {
    solution: cpp(`int t;cin>>t;while(t--){long long n;int k;cin>>n>>k;auto enough=[&](long long m){__int128 s=0,c=1;for(int i=1;i<=k&&i<=m;++i){c=c*(m-i+1)/i;s+=c;if(s>=n)return true;}return s>=n;};long long lo=1,hi=n;while(lo<hi){long long mid=lo+(hi-lo)/2;if(enough(mid))hi=mid;else lo=mid+1;}cout<<lo<<"\\n";}`),
    // Binary search over the floors needs about log₂ n trials only when eggs are unlimited; counting the empty set of breaks as a floor makes every answer cover one floor too many.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n;int k;cin>>n>>k;long long m=0;while(m<62&&((1LL<<m)-1)<n)m++;cout<<m<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n;int k;cin>>n>>k;auto enough=[&](long long m){__int128 s=1,c=1;for(int i=1;i<=k&&i<=m;++i){c=c*(m-i+1)/i;s+=c;if(s>=n)return true;}return s>=n;};long long lo=1,hi=n;while(lo<hi){long long mid=lo+(hi-lo)/2;if(enough(mid))hi=mid;else lo=mid+1;}cout<<lo<<"\\n";}`)],
  },
  "geo-count-nondegenerate-triangles": {
    solution: cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];long long N=n;long long total=N*(N-1)*(N-2)/6;long long col=0;vector<pair<long long,long long>>d;d.reserve(n);auto cr=[](const pair<long long,long long>&a,const pair<long long,long long>&b){return a.first*b.second-a.second*b.first;};for(int i=0;i<n;++i){d.clear();for(int j=0;j<n;++j){if(j==i)continue;long long dx=x[j]-x[i],dy=y[j]-y[i];if(dx<0||(dx==0&&dy<0)){dx=-dx;dy=-dy;}d.push_back(make_pair(dx,dy));}sort(d.begin(),d.end(),[&](const pair<long long,long long>&a,const pair<long long,long long>&b){return cr(a,b)>0;});for(size_t a=0;a<d.size();){size_t b=a;while(b<d.size()&&cr(d[a],d[b])==0)b++;long long c=b-a;col+=c*(c-1)/2;a=b;}}cout<<total-col/3<<"\\n";`),
    // Keeping the sign of each direction misses the triples where the chosen point sits between the other two; forgetting that each collinear triple is met once from each of its points subtracts it three times.
    wrong: [cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];long long N=n;long long total=N*(N-1)*(N-2)/6;long long col=0;vector<pair<long long,long long>>d;for(int i=0;i<n;++i){d.clear();for(int j=0;j<n;++j){if(j==i)continue;long long dx=x[j]-x[i],dy=y[j]-y[i];long long g=__gcd(llabs(dx),llabs(dy));d.push_back(make_pair(dx/g,dy/g));}sort(d.begin(),d.end());for(size_t a=0;a<d.size();){size_t b=a;while(b<d.size()&&d[b]==d[a])b++;long long c=b-a;col+=c*(c-1)/2;a=b;}}cout<<total-col<<"\\n";`), cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];long long N=n;long long total=N*(N-1)*(N-2)/6;long long col=0;vector<pair<long long,long long>>d;for(int i=0;i<n;++i){d.clear();for(int j=0;j<n;++j){if(j==i)continue;long long dx=x[j]-x[i],dy=y[j]-y[i];long long g=__gcd(llabs(dx),llabs(dy));dx/=g;dy/=g;if(dx<0||(dx==0&&dy<0)){dx=-dx;dy=-dy;}d.push_back(make_pair(dx,dy));}sort(d.begin(),d.end());for(size_t a=0;a<d.size();){size_t b=a;while(b<d.size()&&d[b]==d[a])b++;long long c=b-a;col+=c*(c-1)/2;a=b;}}cout<<max(0LL,total-col)<<"\\n";`)],
  },
  "math-tower-of-powers-mod": {
    solution: cpp(`const long long M=1000000007;auto pw=[](long long b,long long e,long long m){long long r=1%m;b%=m;while(e){if(e&1)r=(__int128)r*b%m;b=(__int128)b*b%m;e>>=1;}return r;};int t;cin>>t;string out;while(t--){long long a,b,c;cin>>a>>b>>c;long long res;bool expZero=(b==0&&c>0);if(expZero)res=1;else if(a%M==0)res=0;else res=pw(a,pw(b,c,M-1),M);out+=to_string(res);out+='\\n';}cout<<out;`),
    // Reducing the exponent modulo 10^9 + 7 instead of 10^9 + 6 breaks Fermat's theorem; a power routine that returns 0 for a zero base gets 0^0 wrong.
    wrong: [cpp(`const long long M=1000000007;auto pw=[](long long b,long long e,long long m){long long r=1%m;b%=m;while(e){if(e&1)r=(__int128)r*b%m;b=(__int128)b*b%m;e>>=1;}return r;};int t;cin>>t;while(t--){long long a,b,c;cin>>a>>b>>c;long long res;bool expZero=(b==0&&c>0);if(expZero)res=1;else if(a%M==0)res=0;else res=pw(a,pw(b,c,M),M);cout<<res<<"\\n";}`), cpp(`const long long M=1000000007;auto pw=[](long long b,long long e,long long m){if(b%m==0)return 0LL;long long r=1%m;b%=m;while(e){if(e&1)r=(__int128)r*b%m;b=(__int128)b*b%m;e>>=1;}return r;};int t;cin>>t;while(t--){long long a,b,c;cin>>a>>b>>c;long long res;if(a%M==0)res=(b==0&&c>0)?1:0;else res=pw(a,pw(b,c,M-1),M);cout<<res<<"\\n";}`)],
  },
  "dp-rectangle-cutting-squares": {
    solution: cpp(`int a,b;cin>>a>>b;vector<vector<int>>d(a+1,vector<int>(b+1,0));for(int i=1;i<=a;++i)for(int j=1;j<=b;++j){if(i==j){d[i][j]=0;continue;}int best=INT_MAX;for(int k=1;k<i;++k)best=min(best,d[k][j]+d[i-k][j]+1);for(int k=1;k<j;++k)best=min(best,d[i][k]+d[i][j-k]+1);d[i][j]=best;}cout<<d[a][b]<<"\\n";`),
    // Always cutting off the largest square is Euclid's algorithm, and it is not optimal for shapes such as 6 × 5; cutting only across the longer side misses plans that split the shorter one.
    wrong: [cpp(`long long a,b;cin>>a>>b;long long c=0;while(a!=b){if(a>b)swap(a,b);b-=a;c++;}cout<<c<<"\\n";`), cpp(`int a,b;cin>>a>>b;vector<vector<int>>d(a+1,vector<int>(b+1,0));for(int i=1;i<=a;++i)for(int j=1;j<=b;++j){if(i==j){d[i][j]=0;continue;}int best=INT_MAX;if(i>j){for(int k=1;k<i;++k)best=min(best,d[k][j]+d[i-k][j]+1);}else{for(int k=1;k<j;++k)best=min(best,d[i][k]+d[i][j-k]+1);}d[i][j]=best;}cout<<d[a][b]<<"\\n";`)],
  },
  "bt-sudoku-solver": {
    solution: cpp(`int t;cin>>t;while(t--){int g[81];for(int r=0;r<9;++r){string s;cin>>s;for(int c=0;c<9;++c)g[r*9+c]=s[c]-'0';}int R[9]={0},C[9]={0},B[9]={0};for(int i=0;i<81;++i)if(g[i]){int m=1<<g[i];R[i/9]|=m;C[i%9]|=m;B[i/27*3+i%9/3]|=m;}function<bool()>go=[&]()->bool{int best=-1,bc=10,bm=0;for(int i=0;i<81;++i)if(!g[i]){int m=~(R[i/9]|C[i%9]|B[i/27*3+i%9/3])&0x3FE;int c=__builtin_popcount(m);if(c<bc){bc=c;best=i;bm=m;if(c<=1)break;}}if(best<0)return true;if(bc==0)return false;for(int v=1;v<=9;++v)if(bm>>v&1){int m=1<<v,i=best;g[i]=v;R[i/9]|=m;C[i%9]|=m;B[i/27*3+i%9/3]|=m;if(go())return true;g[i]=0;R[i/9]^=m;C[i%9]^=m;B[i/27*3+i%9/3]^=m;}return false;};go();for(int r=0;r<9;++r){for(int c=0;c<9;++c)cout<<g[r*9+c];cout<<"\\n";}}`),
    // Filling only the cells that have a single candidate gets stuck on puzzles that need a guess; forgetting the 3 × 3 blocks accepts fillings that are not sudokus.
    wrong: [cpp(`int t;cin>>t;while(t--){int g[81];for(int r=0;r<9;++r){string s;cin>>s;for(int c=0;c<9;++c)g[r*9+c]=s[c]-'0';}bool ch=true;while(ch){ch=false;for(int i=0;i<81;++i)if(!g[i]){int m=0x3FE;for(int k=0;k<9;++k){m&=~(1<<g[i/9*9+k]);m&=~(1<<g[k*9+i%9]);}int br=i/27*3,bc=i%9/3*3;for(int a=0;a<3;++a)for(int b=0;b<3;++b)m&=~(1<<g[(br+a)*9+bc+b]);if(__builtin_popcount(m)==1){g[i]=__builtin_ctz(m);ch=true;}}}for(int r=0;r<9;++r){for(int c=0;c<9;++c)cout<<g[r*9+c];cout<<"\\n";}}`), cpp(`int t;cin>>t;while(t--){int g[81];for(int r=0;r<9;++r){string s;cin>>s;for(int c=0;c<9;++c)g[r*9+c]=s[c]-'0';}int R[9]={0},C[9]={0};for(int i=0;i<81;++i)if(g[i]){int m=1<<g[i];R[i/9]|=m;C[i%9]|=m;}function<bool(int)>go=[&](int i)->bool{if(i==81)return true;if(g[i])return go(i+1);int m=~(R[i/9]|C[i%9])&0x3FE;for(int v=1;v<=9;++v)if(m>>v&1){int b=1<<v;g[i]=v;R[i/9]|=b;C[i%9]|=b;if(go(i+1))return true;g[i]=0;R[i/9]^=b;C[i%9]^=b;}return false;};go(0);for(int r=0;r<9;++r){for(int c=0;c<9;++c)cout<<g[r*9+c];cout<<"\\n";}}`)],
  },
  "graph-bellman-with-minus-inf": {
    solution: cpp(`int n,m;cin>>n>>m;vector<array<long long,3>>e(m);for(auto&x:e)cin>>x[0]>>x[1]>>x[2];const long long INF=LLONG_MAX/4;vector<long long>d(n+1,INF);d[1]=0;for(int it=0;it<n-1;++it){bool ch=false;for(auto&x:e)if(d[x[0]]<INF&&d[x[0]]+x[2]<d[x[1]]){d[x[1]]=d[x[0]]+x[2];ch=true;}if(!ch)break;}vector<bool>neg(n+1,false);vector<int>q;for(auto&x:e)if(d[x[0]]<INF&&d[x[0]]+x[2]<d[x[1]]&&!neg[x[1]]){neg[x[1]]=true;q.push_back(x[1]);}vector<vector<int>>g(n+1);for(auto&x:e)g[x[0]].push_back(x[1]);for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(!neg[u]){neg[u]=true;q.push_back(u);}for(int v=1;v<=n;++v){if(neg[v])cout<<"-INF\\n";else if(d[v]>=INF)cout<<"INF\\n";else cout<<d[v]<<"\\n";}`),
    // Marking only the vertices that still relax after n − 1 rounds forgets everything reachable from them; relaxing from vertices still at infinity lets an unreachable negative cycle leak into the answer.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<array<long long,3>>e(m);for(auto&x:e)cin>>x[0]>>x[1]>>x[2];const long long INF=LLONG_MAX/4;vector<long long>d(n+1,INF);d[1]=0;for(int it=0;it<n-1;++it)for(auto&x:e)if(d[x[0]]<INF&&d[x[0]]+x[2]<d[x[1]])d[x[1]]=d[x[0]]+x[2];vector<bool>neg(n+1,false);for(auto&x:e)if(d[x[0]]<INF&&d[x[0]]+x[2]<d[x[1]])neg[x[1]]=true;for(int v=1;v<=n;++v){if(neg[v])cout<<"-INF\\n";else if(d[v]>=INF)cout<<"INF\\n";else cout<<d[v]<<"\\n";}`), cpp(`int n,m;cin>>n>>m;vector<array<long long,3>>e(m);for(auto&x:e)cin>>x[0]>>x[1]>>x[2];const long long INF=LLONG_MAX/4;vector<long long>d(n+1,INF);d[1]=0;for(int it=0;it<n-1;++it)for(auto&x:e)if(d[x[0]]+x[2]<d[x[1]])d[x[1]]=d[x[0]]+x[2];vector<bool>neg(n+1,false);vector<int>q;for(auto&x:e)if(d[x[0]]+x[2]<d[x[1]]&&!neg[x[1]]){neg[x[1]]=true;q.push_back(x[1]);}vector<vector<int>>g(n+1);for(auto&x:e)g[x[0]].push_back(x[1]);for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(!neg[u]){neg[u]=true;q.push_back(u);}for(int v=1;v<=n;++v){if(neg[v])cout<<"-INF\\n";else if(d[v]>=INF/2)cout<<"INF\\n";else cout<<d[v]<<"\\n";}`)],
  },
  "tree-count-independent-sets": {
    solution: cpp(`const long long M=1000000007;int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<long long>in(n+1,1),out(n+1,1);for(int i=n-1;i>=0;--i){int v=q[i];if(par[v]>0){int p=par[v];in[p]=in[p]*out[v]%M;out[p]=out[p]*((in[v]+out[v])%M)%M;}}cout<<(in[1]+out[1])%M<<"\\n";`),
    // Leaving out the empty set answers one less; letting a chosen vertex keep chosen children counts every subset, 2^n.
    wrong: [cpp(`const long long M=1000000007;int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<long long>in(n+1,1),out(n+1,1);for(int i=n-1;i>=0;--i){int v=q[i];if(par[v]>0){int p=par[v];in[p]=in[p]*out[v]%M;out[p]=out[p]*((in[v]+out[v])%M)%M;}}cout<<(in[1]+out[1]-1+M)%M<<"\\n";`), cpp(`const long long M=1000000007;int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<long long>in(n+1,1),out(n+1,1);for(int i=n-1;i>=0;--i){int v=q[i];if(par[v]>0){int p=par[v];in[p]=in[p]*((in[v]+out[v])%M)%M;out[p]=out[p]*((in[v]+out[v])%M)%M;}}cout<<(in[1]+out[1])%M<<"\\n";`)],
  },
  "tree-best-root-weighted-depth": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n+1);long long tot=0;for(int i=1;i<=n;++i){cin>>a[i];tot+=a[i];}vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int x,y;cin>>x>>y;g[x].push_back(y);g[y].push_back(x);}vector<int>par(n+1,0),q{1},dep(n+1,0);par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];dep[u]=dep[q[i]]+1;q.push_back(u);}vector<long long>sub(n+1,0);long long S=0;for(int v=1;v<=n;++v)S+=dep[v]*a[v];for(int i=n-1;i>=0;--i){int v=q[i];sub[v]+=a[v];if(par[v]>0)sub[par[v]]+=sub[v];}vector<long long>val(n+1,0);val[1]=S;long long best=S;for(size_t i=1;i<q.size();++i){int v=q[i];val[v]=val[par[v]]+tot-2*sub[v];best=max(best,val[v]);}cout<<best<<"\\n";`),
    // Only trying vertex 1 as the root misses better roots at the far ends; moving the root with the sign of the update flipped walks towards smaller values.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int x,y;cin>>x>>y;g[x].push_back(y);g[y].push_back(x);}vector<int>par(n+1,0),q{1},dep(n+1,0);par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];dep[u]=dep[q[i]]+1;q.push_back(u);}long long S=0;for(int v=1;v<=n;++v)S+=dep[v]*a[v];cout<<S<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n+1);long long tot=0;for(int i=1;i<=n;++i){cin>>a[i];tot+=a[i];}vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int x,y;cin>>x>>y;g[x].push_back(y);g[y].push_back(x);}vector<int>par(n+1,0),q{1},dep(n+1,0);par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];dep[u]=dep[q[i]]+1;q.push_back(u);}vector<long long>sub(n+1,0);long long S=0;for(int v=1;v<=n;++v)S+=dep[v]*a[v];for(int i=n-1;i>=0;--i){int v=q[i];sub[v]+=a[v];if(par[v]>0)sub[par[v]]+=sub[v];}vector<long long>val(n+1,0);val[1]=S;long long best=S;for(size_t i=1;i<q.size();++i){int v=q[i];val[v]=val[par[v]]-tot+2*sub[v];best=max(best,val[v]);}cout<<best<<"\\n";`)],
  },
  "ds-fenwick-2d-forest": {
    solution: cpp(`int n,q;cin>>n>>q;vector<string>g(n);for(auto&r:g)cin>>r;vector<vector<int>>bit(n+1,vector<int>(n+1,0));auto add=[&](int y,int x,int v){for(int i=y;i<=n;i+=i&-i)for(int j=x;j<=n;j+=j&-j)bit[i][j]+=v;};auto sum=[&](int y,int x){int s=0;for(int i=y;i>0;i-=i&-i)for(int j=x;j>0;j-=j&-j)s+=bit[i][j];return s;};vector<vector<int>>pre(n+1,vector<int>(n+1,0));for(int i=1;i<=n;++i)for(int j=1;j<=n;++j)pre[i][j]=(g[i-1][j-1]=='*')+pre[i-1][j]+pre[i][j-1]-pre[i-1][j-1];for(int i=1;i<=n;++i)for(int j=1;j<=n;++j){int lo_i=i-(i&-i),lo_j=j-(j&-j);bit[i][j]=pre[i][j]-pre[lo_i][j]-pre[i][lo_j]+pre[lo_i][lo_j];}string out;while(q--){int t;cin>>t;if(t==1){int y,x;cin>>y>>x;if(g[y-1][x-1]=='*'){g[y-1][x-1]='.';add(y,x,-1);}else{g[y-1][x-1]='*';add(y,x,1);}}else{int y1,x1,y2,x2;cin>>y1>>x1>>y2>>x2;out+=to_string(sum(y2,x2)-sum(y1-1,x2)-sum(y2,x1-1)+sum(y1-1,x1-1));out+='\\n';}}cout<<out;`),
    // Prefix sums built once never see the trees planted or cut later; subtracting the strip at y1 instead of y1 − 1 drops the rectangle's first row.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<string>g(n);for(auto&r:g)cin>>r;vector<vector<int>>pre(n+1,vector<int>(n+1,0));for(int i=1;i<=n;++i)for(int j=1;j<=n;++j)pre[i][j]=(g[i-1][j-1]=='*')+pre[i-1][j]+pre[i][j-1]-pre[i-1][j-1];while(q--){int t;cin>>t;if(t==1){int y,x;cin>>y>>x;}else{int y1,x1,y2,x2;cin>>y1>>x1>>y2>>x2;cout<<pre[y2][x2]-pre[y1-1][x2]-pre[y2][x1-1]+pre[y1-1][x1-1]<<"\\n";}}`), cpp(`int n,q;cin>>n>>q;vector<string>g(n);for(auto&r:g)cin>>r;vector<vector<int>>bit(n+1,vector<int>(n+1,0));auto add=[&](int y,int x,int v){for(int i=y;i<=n;i+=i&-i)for(int j=x;j<=n;j+=j&-j)bit[i][j]+=v;};auto sum=[&](int y,int x){int s=0;for(int i=y;i>0;i-=i&-i)for(int j=x;j>0;j-=j&-j)s+=bit[i][j];return s;};for(int i=1;i<=n;++i)for(int j=1;j<=n;++j)if(g[i-1][j-1]=='*')add(i,j,1);while(q--){int t;cin>>t;if(t==1){int y,x;cin>>y>>x;if(g[y-1][x-1]=='*'){g[y-1][x-1]='.';add(y,x,-1);}else{g[y-1][x-1]='*';add(y,x,1);}}else{int y1,x1,y2,x2;cin>>y1>>x1>>y2>>x2;cout<<sum(y2,x2)-sum(y1,x2)-sum(y2,x1-1)+sum(y1,x1-1)<<"\\n";}}`)],
  },
  "graph-k-shortest-walks": {
    solution: cpp(`int n,m,k;cin>>n>>m>>k;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}vector<int>cnt(n+1,0);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;pq.push(make_pair(0LL,1));vector<long long>res;while(!pq.empty()&&(int)res.size()<k){auto [d,v]=pq.top();pq.pop();if(cnt[v]>=k)continue;cnt[v]++;if(v==n)res.push_back(d);for(auto [u,c]:g[v])if(cnt[u]<k)pq.push(make_pair(d+c,u));}for(int i=0;i<k;++i)cout<<res[i]<<(i+1==k?"\\n":" ");`),
    // Dropping routes that tie with an earlier price lists fewer than k routes; letting every city be settled once finds only the single cheapest route to each.
    wrong: [cpp(`int n,m,k;cin>>n>>m>>k;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}vector<int>cnt(n+1,0);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;pq.push(make_pair(0LL,1));vector<long long>res;while(!pq.empty()&&(int)res.size()<k){auto [d,v]=pq.top();pq.pop();if(cnt[v]>=k)continue;cnt[v]++;if(v==n&&(res.empty()||res.back()!=d))res.push_back(d);for(auto [u,c]:g[v])if(cnt[u]<k)pq.push(make_pair(d+c,u));}while((int)res.size()<k)res.push_back(res.back());for(int i=0;i<k;++i)cout<<res[i]<<(i+1==k?"\\n":" ");`), cpp(`int n,m,k;cin>>n>>m>>k;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}vector<int>cnt(n+1,0);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;pq.push(make_pair(0LL,1));vector<long long>res;while(!pq.empty()&&(int)res.size()<k){auto [d,v]=pq.top();pq.pop();if(v==n){res.push_back(d);continue;}if(cnt[v]>=1)continue;cnt[v]++;for(auto [u,c]:g[v])pq.push(make_pair(d+c,u));}while((int)res.size()<k)res.push_back(res.back());for(int i=0;i<k;++i)cout<<res[i]<<(i+1==k?"\\n":" ");`)],
  },
  "tree-root-path-sum-updates": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>tin(n+1),tout(n+1),par(n+1,0),it(n+1,0);int timer=0;vector<int>st{1};par[1]=-1;tin[1]=++timer;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(u==par[v])continue;par[u]=v;tin[u]=++timer;st.push_back(u);}else{tout[v]=timer;st.pop_back();}}vector<long long>bit(n+2,0);auto add=[&](int i,long long d){for(;i<=n;i+=i&-i)bit[i]+=d;};auto rangeAdd=[&](int l,int r,long long d){add(l,d);add(r+1,-d);};auto get=[&](int i){long long s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};for(int v=1;v<=n;++v)rangeAdd(tin[v],tout[v],val[v]);string out;while(q--){int t;cin>>t;if(t==1){int s;long long x;cin>>s>>x;rangeAdd(tin[s],tout[s],x-val[s]);val[s]=x;}else{int s;cin>>s;out+=to_string(get(tin[s]));out+='\\n';}}cout<<out;`),
    // Adding the new number instead of the difference counts the old one as well; summing only the ancestors leaves s itself out.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>tin(n+1),tout(n+1),par(n+1,0),it(n+1,0);int timer=0;vector<int>st{1};par[1]=-1;tin[1]=++timer;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(u==par[v])continue;par[u]=v;tin[u]=++timer;st.push_back(u);}else{tout[v]=timer;st.pop_back();}}vector<long long>bit(n+2,0);auto add=[&](int i,long long d){for(;i<=n;i+=i&-i)bit[i]+=d;};auto rangeAdd=[&](int l,int r,long long d){add(l,d);add(r+1,-d);};auto get=[&](int i){long long s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};for(int v=1;v<=n;++v)rangeAdd(tin[v],tout[v],val[v]);while(q--){int t;cin>>t;if(t==1){int s;long long x;cin>>s>>x;rangeAdd(tin[s],tout[s],x);val[s]=x;}else{int s;cin>>s;cout<<get(tin[s])<<"\\n";}}`), cpp(`int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>tin(n+1),tout(n+1),par(n+1,0),it(n+1,0);int timer=0;vector<int>st{1};par[1]=-1;tin[1]=++timer;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(u==par[v])continue;par[u]=v;tin[u]=++timer;st.push_back(u);}else{tout[v]=timer;st.pop_back();}}vector<long long>bit(n+2,0);auto add=[&](int i,long long d){for(;i<=n;i+=i&-i)bit[i]+=d;};auto rangeAdd=[&](int l,int r,long long d){add(l,d);add(r+1,-d);};auto get=[&](int i){long long s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};for(int v=1;v<=n;++v)rangeAdd(tin[v],tout[v],val[v]);while(q--){int t;cin>>t;if(t==1){int s;long long x;cin>>s>>x;rangeAdd(tin[s],tout[s],x-val[s]);val[s]=x;}else{int s;cin>>s;cout<<get(tin[s])-val[s]<<"\\n";}}`)],
  },
  "ds-max-subarray-with-updates": {
    solution: cpp(`int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;struct Nd{long long s,p,x,b;};vector<Nd>t(2*sz,Nd{0,0,0,0});auto mk=[](long long v){return Nd{v,max(0LL,v),max(0LL,v),max(0LL,v)};};auto mg=[](const Nd&l,const Nd&r){Nd o;o.s=l.s+r.s;o.p=max(l.p,l.s+r.p);o.x=max(r.x,r.s+l.x);o.b=max(max(l.b,r.b),l.x+r.p);return o;};for(int i=0;i<n;++i){long long v;cin>>v;t[sz+i]=mk(v);}for(int i=sz-1;i>0;--i)t[i]=mg(t[2*i],t[2*i+1]);string out;while(q--){int k;long long x;cin>>k>>x;int i=sz+k-1;t[i]=mk(x);for(i>>=1;i>0;i>>=1)t[i]=mg(t[2*i],t[2*i+1]);out+=to_string(t[1].b);out+='\\n';}cout<<out;`),
    // Combining two halves without the block that crosses the middle misses most answers; insisting on a non-empty block prints negative numbers for all-negative arrays.
    wrong: [cpp(`int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;struct Nd{long long s,p,x,b;};vector<Nd>t(2*sz,Nd{0,0,0,0});auto mk=[](long long v){return Nd{v,max(0LL,v),max(0LL,v),max(0LL,v)};};auto mg=[](const Nd&l,const Nd&r){Nd o;o.s=l.s+r.s;o.p=max(l.p,l.s+r.p);o.x=max(r.x,r.s+l.x);o.b=max(l.b,r.b);return o;};for(int i=0;i<n;++i){long long v;cin>>v;t[sz+i]=mk(v);}for(int i=sz-1;i>0;--i)t[i]=mg(t[2*i],t[2*i+1]);while(q--){int k;long long x;cin>>k>>x;int i=sz+k-1;t[i]=mk(x);for(i>>=1;i>0;i>>=1)t[i]=mg(t[2*i],t[2*i+1]);cout<<t[1].b<<"\\n";}`), cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&v:a)cin>>v;while(q--){int k;long long x;cin>>k>>x;a[k-1]=x;long long best=LLONG_MIN,cur=0;for(int i=0;i<n;++i){cur=max(a[i],cur+a[i]);best=max(best,cur);}cout<<best<<"\\n";}`)],
  },
  "ds-range-count-less-than": {
    solution: cpp(`int n,q;cin>>n>>q;vector<pair<long long,int>>a(n);for(int i=0;i<n;++i){cin>>a[i].first;a[i].second=i+1;}sort(a.begin(),a.end());vector<array<long long,4>>qs(q);for(int i=0;i<q;++i){cin>>qs[i][1]>>qs[i][2]>>qs[i][0];qs[i][3]=i;}sort(qs.begin(),qs.end());vector<int>bit(n+1,0);vector<int>ans(q);size_t p=0;for(auto&Q:qs){while(p<a.size()&&a[p].first<Q[0]){for(int i=a[p].second;i<=n;i+=i&-i)bit[i]++;p++;}auto sum=[&](int i){int s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};ans[Q[3]]=sum(Q[2])-sum(Q[1]-1);}string out;for(int i=0;i<q;++i){out+=to_string(ans[i]);out+='\\n';}cout<<out;`),
    // Inserting values equal to x as well counts them as smaller; subtracting the prefix up to l instead of l − 1 drops the first element of the range.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<pair<long long,int>>a(n);for(int i=0;i<n;++i){cin>>a[i].first;a[i].second=i+1;}sort(a.begin(),a.end());vector<array<long long,4>>qs(q);for(int i=0;i<q;++i){cin>>qs[i][1]>>qs[i][2]>>qs[i][0];qs[i][3]=i;}sort(qs.begin(),qs.end());vector<int>bit(n+1,0);vector<int>ans(q);size_t p=0;for(auto&Q:qs){while(p<a.size()&&a[p].first<=Q[0]){for(int i=a[p].second;i<=n;i+=i&-i)bit[i]++;p++;}auto sum=[&](int i){int s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};ans[Q[3]]=sum(Q[2])-sum(Q[1]-1);}for(int i=0;i<q;++i)cout<<ans[i]<<"\\n";`), cpp(`int n,q;cin>>n>>q;vector<pair<long long,int>>a(n);for(int i=0;i<n;++i){cin>>a[i].first;a[i].second=i+1;}sort(a.begin(),a.end());vector<array<long long,4>>qs(q);for(int i=0;i<q;++i){cin>>qs[i][1]>>qs[i][2]>>qs[i][0];qs[i][3]=i;}sort(qs.begin(),qs.end());vector<int>bit(n+1,0);vector<int>ans(q);size_t p=0;for(auto&Q:qs){while(p<a.size()&&a[p].first<Q[0]){for(int i=a[p].second;i<=n;i+=i&-i)bit[i]++;p++;}auto sum=[&](int i){int s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};ans[Q[3]]=sum(Q[2])-sum(Q[1]);}for(int i=0;i<q;++i)cout<<ans[i]<<"\\n";`)],
  },
  "graph-escape-before-monsters": {
    solution: cpp(`int n,m;cin>>n>>m;vector<string>g(n);for(auto&r:g)cin>>r;const int INF=INT_MAX;vector<int>dm(n*m,INF),da(n*m,INF);vector<int>q;q.reserve(n*m);int a=-1;for(int i=0;i<n;++i)for(int j=0;j<m;++j){if(g[i][j]=='M'){dm[i*m+j]=0;q.push_back(i*m+j);}if(g[i][j]=='A')a=i*m+j;}int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};for(size_t h=0;h<q.size();++h){int v=q[h],x=v/m,y=v%m;for(int k=0;k<4;++k){int nx=x+dx[k],ny=y+dy[k];if(nx<0||nx>=n||ny<0||ny>=m||g[nx][ny]=='#')continue;int u=nx*m+ny;if(dm[u]==INF){dm[u]=dm[v]+1;q.push_back(u);}}}q.clear();da[a]=0;q.push_back(a);int ans=-1;for(size_t h=0;h<q.size();++h){int v=q[h],x=v/m,y=v%m;if(x==0||y==0||x==n-1||y==m-1){ans=da[v];break;}for(int k=0;k<4;++k){int nx=x+dx[k],ny=y+dy[k];if(nx<0||nx>=n||ny<0||ny>=m||g[nx][ny]=='#')continue;int u=nx*m+ny;if(da[u]==INF&&da[v]+1<dm[u]){da[u]=da[v]+1;q.push_back(u);}}}cout<<ans<<"\\n";`),
    // Allowing a tie with a monster walks you into its jaws; ignoring the monsters altogether finds a way they would block.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<string>g(n);for(auto&r:g)cin>>r;const int INF=INT_MAX;vector<int>dm(n*m,INF),da(n*m,INF);vector<int>q;int a=-1;for(int i=0;i<n;++i)for(int j=0;j<m;++j){if(g[i][j]=='M'){dm[i*m+j]=0;q.push_back(i*m+j);}if(g[i][j]=='A')a=i*m+j;}int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};for(size_t h=0;h<q.size();++h){int v=q[h],x=v/m,y=v%m;for(int k=0;k<4;++k){int nx=x+dx[k],ny=y+dy[k];if(nx<0||nx>=n||ny<0||ny>=m||g[nx][ny]=='#')continue;int u=nx*m+ny;if(dm[u]==INF){dm[u]=dm[v]+1;q.push_back(u);}}}q.clear();da[a]=0;q.push_back(a);int ans=-1;for(size_t h=0;h<q.size();++h){int v=q[h],x=v/m,y=v%m;if(x==0||y==0||x==n-1||y==m-1){ans=da[v];break;}for(int k=0;k<4;++k){int nx=x+dx[k],ny=y+dy[k];if(nx<0||nx>=n||ny<0||ny>=m||g[nx][ny]=='#')continue;int u=nx*m+ny;if(da[u]==INF&&da[v]+1<=dm[u]){da[u]=da[v]+1;q.push_back(u);}}}cout<<ans<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<string>g(n);for(auto&r:g)cin>>r;const int INF=INT_MAX;vector<int>da(n*m,INF);vector<int>q;int a=-1;for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(g[i][j]=='A')a=i*m+j;int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};da[a]=0;q.push_back(a);int ans=-1;for(size_t h=0;h<q.size();++h){int v=q[h],x=v/m,y=v%m;if(x==0||y==0||x==n-1||y==m-1){ans=da[v];break;}for(int k=0;k<4;++k){int nx=x+dx[k],ny=y+dy[k];if(nx<0||nx>=n||ny<0||ny>=m||g[nx][ny]=='#')continue;int u=nx*m+ny;if(da[u]==INF){da[u]=da[v]+1;q.push_back(u);}}}cout<<ans<<"\\n";`)],
  },
  "graph-flight-routes-investigation": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}const long long M=1000000007,INF=LLONG_MAX;vector<long long>d(n+1,INF),cnt(n+1,0);vector<int>mn(n+1,0),mx(n+1,0);vector<bool>done(n+1,false);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;d[1]=0;cnt[1]=1;pq.push(make_pair(0LL,1));while(!pq.empty()){auto [dv,v]=pq.top();pq.pop();if(done[v])continue;done[v]=true;for(auto [u,c]:g[v]){long long nd=dv+c;if(nd<d[u]){d[u]=nd;cnt[u]=cnt[v];mn[u]=mn[v]+1;mx[u]=mx[v]+1;pq.push(make_pair(nd,u));}else if(nd==d[u]){cnt[u]=(cnt[u]+cnt[v])%M;mn[u]=min(mn[u],mn[v]+1);mx[u]=max(mx[u],mx[v]+1);}}}cout<<d[n]<<" "<<cnt[n]<<" "<<mn[n]<<" "<<mx[n]<<"\\n";`),
    // Updating only the count on an equal price keeps the flight numbers of the first route found; counting each city's cheapest route once ignores the many ways to reach it.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}const long long M=1000000007,INF=LLONG_MAX;vector<long long>d(n+1,INF),cnt(n+1,0);vector<int>mn(n+1,0),mx(n+1,0);vector<bool>done(n+1,false);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;d[1]=0;cnt[1]=1;pq.push(make_pair(0LL,1));while(!pq.empty()){auto [dv,v]=pq.top();pq.pop();if(done[v])continue;done[v]=true;for(auto [u,c]:g[v]){long long nd=dv+c;if(nd<d[u]){d[u]=nd;cnt[u]=cnt[v];mn[u]=mn[v]+1;mx[u]=mx[v]+1;pq.push(make_pair(nd,u));}else if(nd==d[u]){cnt[u]=(cnt[u]+cnt[v])%M;}}}cout<<d[n]<<" "<<cnt[n]<<" "<<mn[n]<<" "<<mx[n]<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}const long long M=1000000007,INF=LLONG_MAX;vector<long long>d(n+1,INF),cnt(n+1,0);vector<int>mn(n+1,0),mx(n+1,0);vector<bool>done(n+1,false);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;d[1]=0;cnt[1]=1;pq.push(make_pair(0LL,1));while(!pq.empty()){auto [dv,v]=pq.top();pq.pop();if(done[v])continue;done[v]=true;for(auto [u,c]:g[v]){long long nd=dv+c;if(nd<d[u]){d[u]=nd;cnt[u]=1;mn[u]=mn[v]+1;mx[u]=mx[v]+1;pq.push(make_pair(nd,u));}else if(nd==d[u]){cnt[u]=(cnt[u]+1)%M;mn[u]=min(mn[u],mn[v]+1);mx[u]=max(mx[u],mx[v]+1);}}}cout<<d[n]<<" "<<cnt[n]<<" "<<mn[n]<<" "<<mx[n]<<"\\n";`)],
  },
  "tree-kth-vertex-on-path": {
    solution: cpp(`int n,q;cin>>n>>q;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}int LOG=1;while((1<<LOG)<=n)LOG++;vector<vector<int>>up(LOG,vector<int>(n+1,0));vector<int>dep(n+1,0),bq{1};vector<bool>vis(n+1,false);vis[1]=true;up[0][1]=1;for(size_t i=0;i<bq.size();++i){int v=bq[i];for(int u:g[v])if(!vis[u]){vis[u]=true;up[0][u]=v;dep[u]=dep[v]+1;bq.push_back(u);}}for(int j=1;j<LOG;++j)for(int v=1;v<=n;++v)up[j][v]=up[j-1][up[j-1][v]];auto anc=[&](int v,int k){for(int j=0;j<LOG;++j)if(k>>j&1)v=up[j][v];return v;};auto lca=[&](int a,int b){if(dep[a]<dep[b])swap(a,b);a=anc(a,dep[a]-dep[b]);if(a==b)return a;for(int j=LOG-1;j>=0;--j)if(up[j][a]!=up[j][b]){a=up[j][a];b=up[j][b];}return up[0][a];};string out;while(q--){int u,v,k;cin>>u>>v>>k;int w=lca(u,v);int du=dep[u]-dep[w],dv=dep[v]-dep[w];int res;if(k<=du+1)res=anc(u,k-1);else if(k<=du+dv+1)res=anc(v,du+dv+1-k);else res=-1;out+=to_string(res);out+='\\n';}cout<<out;`),
    // Climbing from v by one step too many lands next to the wanted vertex; treating the path as having du + dv vertices rejects its last one.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}int LOG=1;while((1<<LOG)<=n)LOG++;vector<vector<int>>up(LOG,vector<int>(n+1,0));vector<int>dep(n+1,0),bq{1};vector<bool>vis(n+1,false);vis[1]=true;up[0][1]=1;for(size_t i=0;i<bq.size();++i){int v=bq[i];for(int u:g[v])if(!vis[u]){vis[u]=true;up[0][u]=v;dep[u]=dep[v]+1;bq.push_back(u);}}for(int j=1;j<LOG;++j)for(int v=1;v<=n;++v)up[j][v]=up[j-1][up[j-1][v]];auto anc=[&](int v,int k){for(int j=0;j<LOG;++j)if(k>>j&1)v=up[j][v];return v;};auto lca=[&](int a,int b){if(dep[a]<dep[b])swap(a,b);a=anc(a,dep[a]-dep[b]);if(a==b)return a;for(int j=LOG-1;j>=0;--j)if(up[j][a]!=up[j][b]){a=up[j][a];b=up[j][b];}return up[0][a];};while(q--){int u,v,k;cin>>u>>v>>k;int w=lca(u,v);int du=dep[u]-dep[w],dv=dep[v]-dep[w];int res;if(k<=du+1)res=anc(u,k-1);else if(k<=du+dv+1)res=anc(v,du+dv+2-k);else res=-1;cout<<res<<"\\n";}`), cpp(`int n,q;cin>>n>>q;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}int LOG=1;while((1<<LOG)<=n)LOG++;vector<vector<int>>up(LOG,vector<int>(n+1,0));vector<int>dep(n+1,0),bq{1};vector<bool>vis(n+1,false);vis[1]=true;up[0][1]=1;for(size_t i=0;i<bq.size();++i){int v=bq[i];for(int u:g[v])if(!vis[u]){vis[u]=true;up[0][u]=v;dep[u]=dep[v]+1;bq.push_back(u);}}for(int j=1;j<LOG;++j)for(int v=1;v<=n;++v)up[j][v]=up[j-1][up[j-1][v]];auto anc=[&](int v,int k){for(int j=0;j<LOG;++j)if(k>>j&1)v=up[j][v];return v;};auto lca=[&](int a,int b){if(dep[a]<dep[b])swap(a,b);a=anc(a,dep[a]-dep[b]);if(a==b)return a;for(int j=LOG-1;j>=0;--j)if(up[j][a]!=up[j][b]){a=up[j][a];b=up[j][b];}return up[0][a];};while(q--){int u,v,k;cin>>u>>v>>k;int w=lca(u,v);int du=dep[u]-dep[w],dv=dep[v]-dep[w];int res;if(k<=du+1)res=anc(u,k-1);else if(k<=du+dv)res=anc(v,du+dv+1-k);else res=-1;cout<<res<<"\\n";}`)],
  },
  "adv-sos-submask-counts": {
    solution: cpp(`int n;cin>>n;const int B=20;vector<int>a(n),f(1<<B,0);for(auto&x:a){cin>>x;f[x]++;}for(int b=0;b<B;++b)for(int m=0;m<(1<<B);++m)if(m>>b&1)f[m]+=f[m^(1<<b)];string out;for(int i=0;i<n;++i){out+=to_string(f[a[i]]);out+=(i+1==n?'\\n':' ');}cout<<out;`),
    // Swapping the two loops adds the same subset along several bit orders and overcounts; summing over supersets answers the mirrored question.
    wrong: [cpp(`int n;cin>>n;const int B=20;vector<int>a(n),f(1<<B,0);for(auto&x:a){cin>>x;f[x]++;}for(int m=0;m<(1<<B);++m)for(int b=0;b<B;++b)if(m>>b&1)f[m]+=f[m^(1<<b)];for(int i=0;i<n;++i)cout<<f[a[i]]<<(i+1==n?"\\n":" ");`), cpp(`int n;cin>>n;const int B=20;vector<int>a(n),f(1<<B,0);for(auto&x:a){cin>>x;f[x]++;}for(int b=0;b<B;++b)for(int m=(1<<B)-1;m>=0;--m)if(!(m>>b&1))f[m]+=f[m|(1<<b)];for(int i=0;i<n;++i)cout<<f[a[i]]<<(i+1==n?"\\n":" ");`)],
  },
  "adv-bitset-dag-reachability": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);vector<int>indeg(n+1,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);indeg[b]++;}vector<int>ord;for(int v=1;v<=n;++v)if(!indeg[v])ord.push_back(v);for(size_t i=0;i<ord.size();++i)for(int u:g[ord[i]])if(--indeg[u]==0)ord.push_back(u);vector<bitset<20001>>reach(n+1);for(int i=n-1;i>=0;--i){int v=ord[i];reach[v][v]=1;for(int u:g[v])reach[v]|=reach[u];}string out;for(int v=1;v<=n;++v){out+=to_string(reach[v].count());out+=(v==n?'\\n':' ');}cout<<out;`),
    // Adding up the children's counts counts a vertex once for every path that reaches it; counting only direct neighbours stops after one step.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);vector<int>indeg(n+1,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);indeg[b]++;}vector<int>ord;for(int v=1;v<=n;++v)if(!indeg[v])ord.push_back(v);for(size_t i=0;i<ord.size();++i)for(int u:g[ord[i]])if(--indeg[u]==0)ord.push_back(u);vector<long long>c(n+1,1);for(int i=n-1;i>=0;--i){int v=ord[i];set<int>s(g[v].begin(),g[v].end());for(int u:s)c[v]+=c[u];}for(int v=1;v<=n;++v)cout<<c[v]<<(v==n?"\\n":" ");`), cpp(`int n,m;cin>>n>>m;vector<set<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].insert(b);}for(int v=1;v<=n;++v)cout<<g[v].size()+1<<(v==n?"\\n":" ");`)],
  },
  "adv-necklaces-burnside": {
    solution: cpp(`const long long M=1000000007;auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};int t;cin>>t;while(t--){long long n,m;cin>>n>>m;vector<pair<long long,int>>f;long long x=n;for(long long p=2;p*p<=x;++p)if(x%p==0){int c=0;while(x%p==0){x/=p;c++;}f.push_back(make_pair(p,c));}if(x>1)f.push_back(make_pair(x,1));long long s=0;function<void(size_t,long long,long long)>go=[&](size_t i,long long d,long long phi){if(i==f.size()){s=(s+phi%M*pw(m,n/d))%M;return;}long long p=f[i].first;long long pk=1;for(int k=0;k<=f[i].second;++k){long long ph=k==0?1:(pk/p)*(p-1);go(i+1,d*pk,phi*ph);pk*=p;}};go(0,1,1);cout<<s*pw(n%M,M-2)%M<<"\\n";}`),
    // Forgetting to divide by n counts every rotation of a colouring separately; weighting each divisor by 1 instead of Euler's φ undercounts the rotations it stands for.
    wrong: [cpp(`const long long M=1000000007;auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};int t;cin>>t;while(t--){long long n,m;cin>>n>>m;vector<pair<long long,int>>f;long long x=n;for(long long p=2;p*p<=x;++p)if(x%p==0){int c=0;while(x%p==0){x/=p;c++;}f.push_back(make_pair(p,c));}if(x>1)f.push_back(make_pair(x,1));long long s=0;function<void(size_t,long long,long long)>go=[&](size_t i,long long d,long long phi){if(i==f.size()){s=(s+phi%M*pw(m,n/d))%M;return;}long long p=f[i].first;long long pk=1;for(int k=0;k<=f[i].second;++k){long long ph=k==0?1:(pk/p)*(p-1);go(i+1,d*pk,phi*ph);pk*=p;}};go(0,1,1);cout<<s<<"\\n";}`), cpp(`const long long M=1000000007;auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};int t;cin>>t;while(t--){long long n,m;cin>>n>>m;long long s=0;for(long long d=1;d*d<=n;++d)if(n%d==0){s=(s+pw(m,n/d))%M;if(d*d!=n)s=(s+pw(m,d))%M;}cout<<s*pw(n%M,M-2)%M<<"\\n";}`)],
  },
  "graph-second-best-mst": {
    solution: cpp(`int n,m;cin>>n>>m;vector<array<long long,3>>e(m);for(auto&x:e)cin>>x[1]>>x[2]>>x[0];sort(e.begin(),e.end());vector<int>p(n+1);iota(p.begin(),p.end(),0);function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};vector<bool>in(m,false);long long W=0;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a=f(e[i][1]),b=f(e[i][2]);if(a!=b){p[a]=b;in[i]=true;W+=e[i][0];g[e[i][1]].push_back(make_pair((int)e[i][2],e[i][0]));g[e[i][2]].push_back(make_pair((int)e[i][1],e[i][0]));}}int LOG=1;while((1<<LOG)<=n)LOG++;vector<vector<int>>up(LOG,vector<int>(n+1,1));vector<vector<long long>>mx(LOG,vector<long long>(n+1,0));vector<int>dep(n+1,0),bq{1};vector<bool>vis(n+1,false);vis[1]=true;for(size_t i=0;i<bq.size();++i){int v=bq[i];for(auto [u,w]:g[v])if(!vis[u]){vis[u]=true;up[0][u]=v;mx[0][u]=w;dep[u]=dep[v]+1;bq.push_back(u);}}for(int j=1;j<LOG;++j)for(int v=1;v<=n;++v){up[j][v]=up[j-1][up[j-1][v]];mx[j][v]=max(mx[j-1][v],mx[j-1][up[j-1][v]]);}auto pathMax=[&](int a,int b){long long r=0;if(dep[a]<dep[b])swap(a,b);int d=dep[a]-dep[b];for(int j=0;j<LOG;++j)if(d>>j&1){r=max(r,mx[j][a]);a=up[j][a];}if(a==b)return r;for(int j=LOG-1;j>=0;--j)if(up[j][a]!=up[j][b]){r=max(r,max(mx[j][a],mx[j][b]));a=up[j][a];b=up[j][b];}return max(r,max(mx[0][a],mx[0][b]));};long long best=LLONG_MAX;for(int i=0;i<m;++i)if(!in[i])best=min(best,W-pathMax(e[i][1],e[i][2])+e[i][0]);cout<<(best==LLONG_MAX?-1:best)<<"\\n";`),
    // Insisting that the second tree be strictly heavier skips a second minimum tree of equal weight; removing the lightest edge on the cycle instead of the heaviest makes the tree heavier than needed.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<array<long long,3>>e(m);for(auto&x:e)cin>>x[1]>>x[2]>>x[0];sort(e.begin(),e.end());vector<int>p(n+1);iota(p.begin(),p.end(),0);function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};vector<bool>in(m,false);long long W=0;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a=f(e[i][1]),b=f(e[i][2]);if(a!=b){p[a]=b;in[i]=true;W+=e[i][0];g[e[i][1]].push_back(make_pair((int)e[i][2],e[i][0]));g[e[i][2]].push_back(make_pair((int)e[i][1],e[i][0]));}}int LOG=1;while((1<<LOG)<=n)LOG++;vector<vector<int>>up(LOG,vector<int>(n+1,1));vector<vector<long long>>mx(LOG,vector<long long>(n+1,0));vector<int>dep(n+1,0),bq{1};vector<bool>vis(n+1,false);vis[1]=true;for(size_t i=0;i<bq.size();++i){int v=bq[i];for(auto [u,w]:g[v])if(!vis[u]){vis[u]=true;up[0][u]=v;mx[0][u]=w;dep[u]=dep[v]+1;bq.push_back(u);}}for(int j=1;j<LOG;++j)for(int v=1;v<=n;++v){up[j][v]=up[j-1][up[j-1][v]];mx[j][v]=max(mx[j-1][v],mx[j-1][up[j-1][v]]);}auto pathMax=[&](int a,int b){long long r=0;if(dep[a]<dep[b])swap(a,b);int d=dep[a]-dep[b];for(int j=0;j<LOG;++j)if(d>>j&1){r=max(r,mx[j][a]);a=up[j][a];}if(a==b)return r;for(int j=LOG-1;j>=0;--j)if(up[j][a]!=up[j][b]){r=max(r,max(mx[j][a],mx[j][b]));a=up[j][a];b=up[j][b];}return max(r,max(mx[0][a],mx[0][b]));};long long best=LLONG_MAX;for(int i=0;i<m;++i)if(!in[i]){long long c=W-pathMax(e[i][1],e[i][2])+e[i][0];if(c>W)best=min(best,c);}cout<<(best==LLONG_MAX?-1:best)<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<array<long long,3>>e(m);for(auto&x:e)cin>>x[1]>>x[2]>>x[0];sort(e.begin(),e.end());vector<int>p(n+1);iota(p.begin(),p.end(),0);function<int(int)>f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};vector<bool>in(m,false);long long W=0;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a=f(e[i][1]),b=f(e[i][2]);if(a!=b){p[a]=b;in[i]=true;W+=e[i][0];g[e[i][1]].push_back(make_pair((int)e[i][2],e[i][0]));g[e[i][2]].push_back(make_pair((int)e[i][1],e[i][0]));}}vector<int>par(n+1,0),dep(n+1,0),bq{1};vector<long long>pw(n+1,0);vector<bool>vis(n+1,false);vis[1]=true;for(size_t i=0;i<bq.size();++i){int v=bq[i];for(auto [u,w]:g[v])if(!vis[u]){vis[u]=true;par[u]=v;pw[u]=w;dep[u]=dep[v]+1;bq.push_back(u);}}long long best=LLONG_MAX;for(int i=0;i<m;++i)if(!in[i]){int a=e[i][1],b=e[i][2];long long mn=LLONG_MAX;while(a!=b){if(dep[a]<dep[b])swap(a,b);mn=min(mn,pw[a]);a=par[a];}best=min(best,W-mn+e[i][0]);}cout<<(best==LLONG_MAX?-1:best)<<"\\n";`)],
  },
  "graph-scc-max-coins": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>k(n+1);for(int i=1;i<=n;++i)cin>>k[i];vector<vector<int>>g(n+1),rg(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);rg[b].push_back(a);}vector<int>order;vector<bool>vis(n+1,false);vector<int>it(n+1,0);for(int s=1;s<=n;++s){if(vis[s])continue;vector<int>st{s};vis[s]=true;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(!vis[u]){vis[u]=true;st.push_back(u);}}else{order.push_back(v);st.pop_back();}}}vector<int>comp(n+1,-1);int c=0;for(int i=n-1;i>=0;--i){int s=order[i];if(comp[s]>=0)continue;vector<int>st{s};comp[s]=c;while(!st.empty()){int v=st.back();st.pop_back();for(int u:rg[v])if(comp[u]<0){comp[u]=c;st.push_back(u);}}c++;}vector<long long>val(c,0);for(int v=1;v<=n;++v)val[comp[v]]+=k[v];vector<vector<int>>cg(c);for(int v=1;v<=n;++v)for(int u:g[v])if(comp[u]!=comp[v])cg[comp[v]].push_back(comp[u]);vector<long long>best(c,0);long long ans=0;for(int x=c-1;x>=0;--x){long long b=0;for(int y:cg[x])b=max(b,best[y]);best[x]=val[x]+b;ans=max(ans,best[x]);}cout<<ans<<"\\n";`),
    // Running a topological order on the original graph never reaches the rooms inside a cycle; taking only the richest cycle forgets the rooms you can walk to after it.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>k(n+1);for(int i=1;i<=n;++i)cin>>k[i];vector<vector<int>>g(n+1);vector<int>indeg(n+1,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);indeg[b]++;}vector<int>q;for(int v=1;v<=n;++v)if(!indeg[v])q.push_back(v);vector<long long>best(n+1,0);for(int v=1;v<=n;++v)best[v]=k[v];long long ans=0;for(size_t i=0;i<q.size();++i){int v=q[i];ans=max(ans,best[v]);for(int u:g[v]){best[u]=max(best[u],best[v]+k[u]);if(--indeg[u]==0)q.push_back(u);}}for(int v=1;v<=n;++v)ans=max(ans,k[v]);cout<<ans<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<long long>k(n+1);for(int i=1;i<=n;++i)cin>>k[i];vector<vector<int>>g(n+1),rg(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);rg[b].push_back(a);}vector<int>order;vector<bool>vis(n+1,false);vector<int>it(n+1,0);for(int s=1;s<=n;++s){if(vis[s])continue;vector<int>st{s};vis[s]=true;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(!vis[u]){vis[u]=true;st.push_back(u);}}else{order.push_back(v);st.pop_back();}}}vector<int>comp(n+1,-1);int c=0;for(int i=n-1;i>=0;--i){int s=order[i];if(comp[s]>=0)continue;vector<int>st{s};comp[s]=c;while(!st.empty()){int v=st.back();st.pop_back();for(int u:rg[v])if(comp[u]<0){comp[u]=c;st.push_back(u);}}c++;}vector<long long>val(c,0);for(int v=1;v<=n;++v)val[comp[v]]+=k[v];cout<<*max_element(val.begin(),val.end())<<"\\n";`)],
  },
  "ds-polynomial-range-add": {
    solution: cpp(`int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<long long>sum(2*sz,0),la(2*sz,0),ld(2*sz,0);vector<int>lo(2*sz),hi(2*sz);for(int i=0;i<sz;++i){lo[sz+i]=hi[sz+i]=i;if(i<n)cin>>sum[sz+i];}for(int i=sz-1;i>0;--i){sum[i]=sum[2*i]+sum[2*i+1];lo[i]=lo[2*i];hi[i]=hi[2*i+1];}auto apply=[&](int v,long long a,long long d){long long len=hi[v]-lo[v]+1;sum[v]+=a*len+d*len*(len-1)/2;la[v]+=a;ld[v]+=d;};auto push=[&](int v){if(la[v]||ld[v]){apply(2*v,la[v],ld[v]);apply(2*v+1,la[v]+ld[v]*(hi[2*v]-lo[2*v]+1),ld[v]);la[v]=ld[v]=0;}};function<void(int,int,int)>upd=[&](int v,int l,int r){if(r<lo[v]||hi[v]<l)return;if(l<=lo[v]&&hi[v]<=r){apply(v,lo[v]-l+1,1);return;}push(v);upd(2*v,l,r);upd(2*v+1,l,r);sum[v]=sum[2*v]+sum[2*v+1];};function<long long(int,int,int)>qry=[&](int v,int l,int r)->long long{if(r<lo[v]||hi[v]<l)return 0;if(l<=lo[v]&&hi[v]<=r)return sum[v];push(v);return qry(2*v,l,r)+qry(2*v+1,l,r);};string out;while(q--){int t,a,b;cin>>t>>a>>b;a--;b--;if(t==1)upd(1,a,b);else{out+=to_string(qry(1,a,b));out+='\\n';}}cout<<out;`),
    // Starting each progression at 0 instead of 1 adds b − a + 1 too little; passing the parent's first term unchanged to the right child forgets that the progression has moved on.
    wrong: [cpp(`int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<long long>sum(2*sz,0),la(2*sz,0),ld(2*sz,0);vector<int>lo(2*sz),hi(2*sz);for(int i=0;i<sz;++i){lo[sz+i]=hi[sz+i]=i;if(i<n)cin>>sum[sz+i];}for(int i=sz-1;i>0;--i){sum[i]=sum[2*i]+sum[2*i+1];lo[i]=lo[2*i];hi[i]=hi[2*i+1];}auto apply=[&](int v,long long a,long long d){long long len=hi[v]-lo[v]+1;sum[v]+=a*len+d*len*(len-1)/2;la[v]+=a;ld[v]+=d;};auto push=[&](int v){if(la[v]||ld[v]){apply(2*v,la[v],ld[v]);apply(2*v+1,la[v]+ld[v]*(hi[2*v]-lo[2*v]+1),ld[v]);la[v]=ld[v]=0;}};function<void(int,int,int)>upd=[&](int v,int l,int r){if(r<lo[v]||hi[v]<l)return;if(l<=lo[v]&&hi[v]<=r){apply(v,lo[v]-l,1);return;}push(v);upd(2*v,l,r);upd(2*v+1,l,r);sum[v]=sum[2*v]+sum[2*v+1];};function<long long(int,int,int)>qry=[&](int v,int l,int r)->long long{if(r<lo[v]||hi[v]<l)return 0;if(l<=lo[v]&&hi[v]<=r)return sum[v];push(v);return qry(2*v,l,r)+qry(2*v+1,l,r);};while(q--){int t,a,b;cin>>t>>a>>b;a--;b--;if(t==1)upd(1,a,b);else cout<<qry(1,a,b)<<"\\n";}`), cpp(`int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<long long>sum(2*sz,0),la(2*sz,0),ld(2*sz,0);vector<int>lo(2*sz),hi(2*sz);for(int i=0;i<sz;++i){lo[sz+i]=hi[sz+i]=i;if(i<n)cin>>sum[sz+i];}for(int i=sz-1;i>0;--i){sum[i]=sum[2*i]+sum[2*i+1];lo[i]=lo[2*i];hi[i]=hi[2*i+1];}auto apply=[&](int v,long long a,long long d){long long len=hi[v]-lo[v]+1;sum[v]+=a*len+d*len*(len-1)/2;la[v]+=a;ld[v]+=d;};auto push=[&](int v){if(la[v]||ld[v]){apply(2*v,la[v],ld[v]);apply(2*v+1,la[v],ld[v]);la[v]=ld[v]=0;}};function<void(int,int,int)>upd=[&](int v,int l,int r){if(r<lo[v]||hi[v]<l)return;if(l<=lo[v]&&hi[v]<=r){apply(v,lo[v]-l+1,1);return;}push(v);upd(2*v,l,r);upd(2*v+1,l,r);sum[v]=sum[2*v]+sum[2*v+1];};function<long long(int,int,int)>qry=[&](int v,int l,int r)->long long{if(r<lo[v]||hi[v]<l)return 0;if(l<=lo[v]&&hi[v]<=r)return sum[v];push(v);return qry(2*v,l,r)+qry(2*v+1,l,r);};while(q--){int t,a,b;cin>>t>>a>>b;a--;b--;if(t==1)upd(1,a,b);else cout<<qry(1,a,b)<<"\\n";}`)],
  },
  "dp-elevator-rides-bitmask": {
    solution: cpp(`int n;long long x;cin>>n>>x;vector<long long>w(n);for(auto&v:w)cin>>v;vector<pair<int,long long>>d(1<<n,make_pair(INT_MAX,0LL));d[0]=make_pair(1,0LL);for(int m=1;m<(1<<n);++m)for(int i=0;i<n;++i)if(m>>i&1){auto p=d[m^(1<<i)];if(p.second+w[i]<=x)p.second+=w[i];else{p.first++;p.second=w[i];}d[m]=min(d[m],p);}cout<<d[(1<<n)-1].first<<"\\n";`),
    // Putting each person, heaviest first, into the first ride with room is a good heuristic but not always optimal; keeping only the ride count per subset forgets how full the last ride is.
    wrong: [cpp(`int n;long long x;cin>>n>>x;vector<long long>w(n);for(auto&v:w)cin>>v;sort(w.rbegin(),w.rend());vector<long long>rides;for(auto v:w){bool put=false;for(auto&r:rides)if(r+v<=x){r+=v;put=true;break;}if(!put)rides.push_back(v);}cout<<rides.size()<<"\\n";`), cpp(`int n;long long x;cin>>n>>x;vector<long long>w(n);for(auto&v:w)cin>>v;vector<pair<int,long long>>d(1<<n,make_pair(INT_MAX,0LL));d[0]=make_pair(1,0LL);for(int m=1;m<(1<<n);++m)for(int i=0;i<n;++i)if(m>>i&1){auto p=d[m^(1<<i)];if(p.second+w[i]<=x)p.second+=w[i];else{p.first++;p.second=w[i];}if(p.first<d[m].first)d[m]=p;}cout<<d[(1<<n)-1].first<<"\\n";`)],
  },
  "pb-domino-max-on-board": {
    solution: cpp(`int t;cin>>t;while(t--){long long m,n;cin>>m>>n;cout<<m*n/2<<"\\n";}`),
    // Pairing rows and columns separately loses a whole strip when both sides are odd; multiplying in int overflows on large boards.
    wrong: [cpp(`int t;cin>>t;while(t--){long long m,n;cin>>m>>n;cout<<(m/2)*n+0*(n%2)<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long m0,n0;cin>>m0>>n0;int m=m0,n=n0;cout<<m*n/2<<"\\n";}`)],
  },
  "pb-split-into-two-even": {
    solution: cpp(`int t;cin>>t;while(t--){long long w;cin>>w;cout<<(w%2==0&&w>2?"YES":"NO")<<"\\n";}`),
    // Checking only that w is even accepts w = 2, whose halves are odd; reading w into an int breaks on 10^18.
    wrong: [cpp(`int t;cin>>t;while(t--){long long w;cin>>w;cout<<(w%2==0?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long w0;cin>>w0;int w=(int)w0;cout<<(w%2==0&&w>2?"YES":"NO")<<"\\n";}`)],
  },
  "pb-team-sure-problems": {
    solution: cpp(`int n;cin>>n;int c=0;while(n--){int a,b,d;cin>>a>>b>>d;if(a+b+d>=2)c++;}cout<<c<<"\\n";`),
    // Counting problems that exactly two members know leaves out those all three know; counting any problem someone knows ignores the rule of two.
    wrong: [cpp(`int n;cin>>n;int c=0;while(n--){int a,b,d;cin>>a>>b>>d;if(a+b+d==2)c++;}cout<<c<<"\\n";`), cpp(`int n;cin>>n;int c=0;while(n--){int a,b,d;cin>>a>>b>>d;if(a+b+d>=1)c++;}cout<<c<<"\\n";`)],
  },
  "pb-plus-plus-minus-minus": {
    solution: cpp(`int n;cin>>n;int x=0;while(n--){string s;cin>>s;if(s[1]=='+')x++;else x--;}cout<<x<<"\\n";`),
    // Looking only at the first character mistakes X++ for a decrement, since it starts with X.
    wrong: [cpp(`int n;cin>>n;int x=0;while(n--){string s;cin>>s;if(s[0]=='+')x++;else x--;}cout<<x<<"\\n";`)],
  },
  "math-alternating-sum-to-n": {
    solution: cpp(`int t;cin>>t;while(t--){long long n;cin>>n;cout<<(n%2==0?n/2:-(n+1)/2)<<"\\n";}`),
    // Rounding the odd case the other way gives −(n − 1)/2; working in int breaks on huge n.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n;cin>>n;cout<<(n%2==0?n/2:-(n-1)/2)<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n0;cin>>n0;int n=(int)n0;cout<<(n%2==0?n/2:-(n+1)/2)<<"\\n";}`)],
  },
  "math-soldier-borrows-for-bananas": {
    solution: cpp(`long long k,n,w;cin>>k>>n>>w;long long cost=k*w*(w+1)/2;cout<<max(0LL,cost-n)<<"\\n";`),
    // Forgetting that a rich soldier borrows nothing prints a negative debt; computing the price in int overflows on long shopping lists.
    wrong: [cpp(`long long k,n,w;cin>>k>>n>>w;long long cost=k*w*(w+1)/2;cout<<cost-n<<"\\n";`), cpp(`int k,n,w;cin>>k>>n>>w;int cost=k*w*(w+1)/2;cout<<max(0,cost-n)<<"\\n";`)],
  },
  "str-distinct-letters-parity": {
    solution: cpp(`string s;cin>>s;set<char>st(s.begin(),s.end());cout<<(st.size()%2==0?"EVEN":"ODD")<<"\\n";`),
    // Using the length of the name counts repeated letters again.
    wrong: [cpp(`string s;cin>>s;cout<<(s.size()%2==0?"EVEN":"ODD")<<"\\n";`)],
  },
  "sort-helpful-sum-order": {
    solution: cpp(`string s;cin>>s;vector<int>v;string cur;for(char c:s){if(c=='+'){v.push_back(stoi(cur));cur="";}else cur+=c;}v.push_back(stoi(cur));sort(v.begin(),v.end());for(size_t i=0;i<v.size();++i){if(i)cout<<'+';cout<<v[i];}cout<<"\\n";`),
    // Sorting the summands as strings puts 10 before 9.
    wrong: [cpp(`string s;cin>>s;vector<string>v;string cur;for(char c:s){if(c=='+'){v.push_back(cur);cur="";}else cur+=c;}v.push_back(cur);sort(v.begin(),v.end());for(size_t i=0;i<v.size();++i){if(i)cout<<'+';cout<<v[i];}cout<<"\\n";`)],
  },
  "fnd-matrix-one-to-center": {
    solution: cpp(`int n;cin>>n;int r=0,c=0;for(int i=0;i<n;++i)for(int j=0;j<n;++j){int x;cin>>x;if(x){r=i;c=j;}}cout<<abs(r-n/2)+abs(c-n/2)<<"\\n";`),
    // Taking the larger of the two distances forgets that rows and columns move separately.
    wrong: [cpp(`int n;cin>>n;int r=0,c=0;for(int i=0;i<n;++i)for(int j=0;j<n;++j){int x;cin>>x;if(x){r=i;c=j;}}cout<<max(abs(r-n/2),abs(c-n/2))<<"\\n";`)],
  },
  "math-forces-in-balance": {
    solution: cpp(`int n;cin>>n;long long a=0,b=0,c=0;while(n--){long long x,y,z;cin>>x>>y>>z;a+=x;b+=y;c+=z;}cout<<(a==0&&b==0&&c==0?"YES":"NO")<<"\\n";`),
    // Adding all the coordinates together lets an imbalance in x cancel one in y.
    wrong: [cpp(`int n;cin>>n;long long s=0;while(n--){long long x,y,z;cin>>x>>y>>z;s+=x+y+z;}cout<<(s==0?"YES":"NO")<<"\\n";`)],
  },
  "pb-nearly-lucky-count": {
    solution: cpp(`string s;cin>>s;int c=0;for(char ch:s)if(ch=='4'||ch=='7')c++;cout<<(c==4||c==7?"YES":"NO")<<"\\n";`),
    // Checking whether n itself is lucky answers a different question; counting only the 4s forgets the 7s.
    wrong: [cpp(`string s;cin>>s;bool ok=true;for(char ch:s)if(ch!='4'&&ch!='7')ok=false;cout<<(ok?"YES":"NO")<<"\\n";`), cpp(`string s;cin>>s;int c=0;for(char ch:s)if(ch=='4')c++;cout<<(c==4||c==7?"YES":"NO")<<"\\n";`)],
  },
  "str-remove-wub-separators": {
    solution: cpp(`string s;cin>>s;vector<string>w;string cur;for(size_t i=0;i<s.size();){if(s.compare(i,3,"WUB")==0){if(!cur.empty()){w.push_back(cur);cur="";}i+=3;}else cur+=s[i++];}if(!cur.empty())w.push_back(cur);for(size_t i=0;i<w.size();++i){if(i)cout<<' ';cout<<w[i];}cout<<"\\n";`),
    // Turning every WUB into a space leaves leading and doubled spaces where several stood together.
    wrong: [cpp(`string s;cin>>s;string o;for(size_t i=0;i<s.size();){if(s.compare(i,3,"WUB")==0){o+=' ';i+=3;}else o+=s[i++];}cout<<o<<"\\n";`)],
  },
  "fnd-queue-boys-girls-swap": {
    solution: cpp(`int n,t;string s;cin>>n>>t>>s;while(t--){for(int i=0;i+1<n;){if(s[i]=='B'&&s[i+1]=='G'){swap(s[i],s[i+1]);i+=2;}else i++;}}cout<<s<<"\\n";`),
    // Swapping pair after pair within one second lets a girl run several places forward at once.
    wrong: [cpp(`int n,t;string s;cin>>n>>t>>s;while(t--){for(int i=0;i+1<n;++i){if(s[i]=='B'&&s[i+1]=='G')swap(s[i],s[i+1]);}}cout<<s<<"\\n";`)],
  },
  "pb-polyhedra-face-sum": {
    solution: cpp(`int n;cin>>n;long long s=0;while(n--){string x;cin>>x;if(x=="Tetrahedron")s+=4;else if(x=="Cube")s+=6;else if(x=="Octahedron")s+=8;else if(x=="Dodecahedron")s+=12;else s+=20;}cout<<s<<"\\n";`),
    // Mixing up the dodecahedron and the icosahedron swaps 12 and 20.
    wrong: [cpp(`int n;cin>>n;long long s=0;while(n--){string x;cin>>x;if(x=="Tetrahedron")s+=4;else if(x=="Cube")s+=6;else if(x=="Octahedron")s+=8;else if(x=="Dodecahedron")s+=20;else s+=12;}cout<<s<<"\\n";`)],
  },
  "math-leap-years-in-range": {
    solution: cpp(`int t;cin>>t;auto f=[](long long y){return y/4-y/100+y/400;};while(t--){long long a,b;cin>>a>>b;cout<<f(b)-f(a-1)<<"\\n";}`),
    // Counting only the multiples of 4 forgets the century rule; subtracting the count up to a instead of a − 1 loses a when it is a leap year itself.
    wrong: [cpp(`int t;cin>>t;while(t--){long long a,b;cin>>a>>b;cout<<b/4-(a-1)/4<<"\\n";}`), cpp(`int t;cin>>t;auto f=[](long long y){return y/4-y/100+y/400;};while(t--){long long a,b;cin>>a>>b;cout<<f(b)-f(a)<<"\\n";}`)],
  },
  "graph-find-star-center": {
    solution: cpp(`int n;cin>>n;int a,b,c,d;cin>>a>>b>>c>>d;cout<<((a==c||a==d)?a:b)<<"\\n";`),
    // Answering with the first vertex of the first edge forgets that the centre may be written second.
    wrong: [cpp(`int n;cin>>n;int a,b;cin>>a>>b;cout<<a<<"\\n";`)],
  },
  "geo-points-in-circle-queries": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];while(q--){long long a,b,r;cin>>a>>b>>r;int c=0;for(int i=0;i<n;++i){long long dx=x[i]-a,dy=y[i]-b;if(dx*dx+dy*dy<=r*r)c++;}cout<<c<<"\\n";}`),
    // A strict comparison leaves out the points on the border; adding the coordinate differences measures the wrong distance.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];while(q--){long long a,b,r;cin>>a>>b>>r;int c=0;for(int i=0;i<n;++i){long long dx=x[i]-a,dy=y[i]-b;if(dx*dx+dy*dy<r*r)c++;}cout<<c<<"\\n";}`), cpp(`int n,q;cin>>n>>q;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];while(q--){long long a,b,r;cin>>a>>b>>r;int c=0;for(int i=0;i<n;++i){if(llabs(x[i]-a)+llabs(y[i]-b)<=r)c++;}cout<<c<<"\\n";}`)],
  },
  "ds-ticket-queue-time": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>t(n);for(auto&x:t)cin>>x;long long s=0;for(int i=0;i<n;++i)s+=(i<k)?min(t[i],t[k-1]):min(t[i],t[k-1]-1);cout<<s<<"\\n";`),
    // Letting the people behind the k-th take as many tickets as the k-th forgets that the k-th finishes before their last turn; summing in int overflows.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>t(n);for(auto&x:t)cin>>x;long long s=0;for(int i=0;i<n;++i)s+=min(t[i],t[k-1]);cout<<s<<"\\n";`), cpp(`int n,k;cin>>n>>k;vector<int>t(n);for(auto&x:t)cin>>x;int s=0;for(int i=0;i<n;++i)s+=(i<k)?min(t[i],t[k-1]):min(t[i],t[k-1]-1);cout<<s<<"\\n";`)],
  },
  "dp-pascal-triangle-row": {
    solution: cpp(`const long long M=1000000007;int n;cin>>n;vector<long long>row{1};for(int i=1;i<=n;++i){vector<long long>nx(i+1,1);for(int j=1;j<i;++j)nx[j]=(row[j-1]+row[j])%M;row=nx;}for(int j=0;j<=n;++j)cout<<row[j]<<(j==n?"\\n":" ");`),
    // Skipping the remainder lets the numbers overflow by row 70; printing row n − 1 confuses where the counting starts.
    wrong: [cpp(`int n;cin>>n;vector<long long>row{1};for(int i=1;i<=n;++i){vector<long long>nx(i+1,1);for(int j=1;j<i;++j)nx[j]=row[j-1]+row[j];row=nx;}for(int j=0;j<=n;++j)cout<<row[j]%1000000007<<(j==n?"\\n":" ");`), cpp(`const long long M=1000000007;int n;cin>>n;if(n==0){cout<<1<<"\\n";return 0;}vector<long long>row{1};for(int i=1;i<n;++i){vector<long long>nx(i+1,1);for(int j=1;j<i;++j)nx[j]=(row[j-1]+row[j])%M;row=nx;}for(size_t j=0;j<row.size();++j)cout<<row[j]<<(j+1==row.size()?"\\n":" ");`)],
  },
  "str-password-check-rules": {
    solution: cpp(`int t;cin>>t;string sp="!@#$%^&*-+";while(t--){string s;cin>>s;bool lo=false,up=false,dg=false,sc=false,ok=s.size()>=8;for(size_t i=0;i<s.size();++i){char c=s[i];if(islower(c))lo=true;else if(isupper(c))up=true;else if(isdigit(c))dg=true;else if(sp.find(c)!=string::npos)sc=true;if(i&&s[i]==s[i-1])ok=false;}cout<<(ok&&lo&&up&&dg&&sc?"YES":"NO")<<"\\n";}`),
    // Forgetting the rule about equal neighbours accepts passwords like Ilovealgo99!; demanding more than 8 characters rejects passwords of exactly 8.
    wrong: [cpp(`int t;cin>>t;string sp="!@#$%^&*-+";while(t--){string s;cin>>s;bool lo=false,up=false,dg=false,sc=false,ok=s.size()>=8;for(size_t i=0;i<s.size();++i){char c=s[i];if(islower(c))lo=true;else if(isupper(c))up=true;else if(isdigit(c))dg=true;else if(sp.find(c)!=string::npos)sc=true;}cout<<(ok&&lo&&up&&dg&&sc?"YES":"NO")<<"\\n";}`), cpp(`int t;cin>>t;string sp="!@#$%^&*-+";while(t--){string s;cin>>s;bool lo=false,up=false,dg=false,sc=false,ok=s.size()>8;for(size_t i=0;i<s.size();++i){char c=s[i];if(islower(c))lo=true;else if(isupper(c))up=true;else if(isdigit(c))dg=true;else if(sp.find(c)!=string::npos)sc=true;if(i&&s[i]==s[i-1])ok=false;}cout<<(ok&&lo&&up&&dg&&sc?"YES":"NO")<<"\\n";}`)],
  },
  "greedy-gifts-equalize-moves": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;long long ma=*min_element(a.begin(),a.end()),mb=*min_element(b.begin(),b.end()),s=0;for(int i=0;i<n;++i)s+=max(a[i]-ma,b[i]-mb);cout<<s<<"\\n";`),
    // Removing candies and oranges separately ignores the joint move; adding the differences in int overflows.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;long long ma=*min_element(a.begin(),a.end()),mb=*min_element(b.begin(),b.end()),s=0;for(int i=0;i<n;++i)s+=(a[i]-ma)+(b[i]-mb);cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;long long ma=*min_element(a.begin(),a.end()),mb=*min_element(b.begin(),b.end());int s=0;for(int i=0;i<n;++i)s+=max(a[i]-ma,b[i]-mb);cout<<s<<"\\n";`)],
  },
  "tp-pairs-sum-x-two-sorted": {
    solution: cpp(`int n,m;long long x;cin>>n>>m>>x;vector<long long>a(n),b(m);for(auto&v:a)cin>>v;for(auto&v:b)cin>>v;long long c=0;int i=0,j=m-1;while(i<n&&j>=0){long long s=a[i]+b[j];if(s<x)i++;else if(s>x)j--;else{long long ca=0,cb=0;long long va=a[i],vb=b[j];while(i<n&&a[i]==va){i++;ca++;}while(j>=0&&b[j]==vb){j--;cb++;}c+=ca*cb;}}cout<<c<<"\\n";`),
    // Moving both pointers by one step on a match counts only one pair per block of equal values.
    wrong: [cpp(`int n,m;long long x;cin>>n>>m>>x;vector<long long>a(n),b(m);for(auto&v:a)cin>>v;for(auto&v:b)cin>>v;long long c=0;int i=0,j=m-1;while(i<n&&j>=0){long long s=a[i]+b[j];if(s<x)i++;else if(s>x)j--;else{c++;i++;j--;}}cout<<c<<"\\n";`)],
  },
  "bt-all-subsets-lexicographic": {
    solution: cpp(`int n;cin>>n;vector<int>cur;string out;function<void(int)>go=[&](int from){for(int v=from;v<=n;++v){cur.push_back(v);for(size_t i=0;i<cur.size();++i){if(i)out+=' ';out+=to_string(cur[i]);}out+='\\n';go(v+1);cur.pop_back();}};go(1);cout<<out;`),
    // Listing the subsets by their bit masks puts {2} before {1, 2}; sorting by size first lists all single numbers before any pair.
    wrong: [cpp(`int n;cin>>n;for(int m=1;m<(1<<n);++m){bool f=true;for(int i=0;i<n;++i)if(m>>i&1){if(!f)cout<<' ';cout<<i+1;f=false;}cout<<"\\n";}`), cpp(`int n;cin>>n;vector<vector<int>>all;for(int m=1;m<(1<<n);++m){vector<int>v;for(int i=0;i<n;++i)if(m>>i&1)v.push_back(i+1);all.push_back(v);}sort(all.begin(),all.end(),[](const vector<int>&a,const vector<int>&b){if(a.size()!=b.size())return a.size()<b.size();return a<b;});for(auto&v:all){for(size_t i=0;i<v.size();++i){if(i)cout<<' ';cout<<v[i];}cout<<"\\n";}`)],
  },
  "sort-k-closest-to-x": {
    solution: cpp(`int n,k;long long x;cin>>n>>k>>x;vector<long long>a(n);for(auto&v:a)cin>>v;sort(a.begin(),a.end(),[&](long long p,long long q){long long dp=llabs(p-x),dq=llabs(q-x);return dp!=dq?dp<dq:p<q;});vector<long long>r(a.begin(),a.begin()+k);sort(r.begin(),r.end());for(int i=0;i<k;++i)cout<<r[i]<<(i+1==k?"\\n":" ");`),
    // Breaking ties towards the larger number contradicts the rule; printing the numbers in order of closeness skips the final sort.
    wrong: [cpp(`int n,k;long long x;cin>>n>>k>>x;vector<long long>a(n);for(auto&v:a)cin>>v;sort(a.begin(),a.end(),[&](long long p,long long q){long long dp=llabs(p-x),dq=llabs(q-x);return dp!=dq?dp<dq:p>q;});vector<long long>r(a.begin(),a.begin()+k);sort(r.begin(),r.end());for(int i=0;i<k;++i)cout<<r[i]<<(i+1==k?"\\n":" ");`), cpp(`int n,k;long long x;cin>>n>>k>>x;vector<long long>a(n);for(auto&v:a)cin>>v;sort(a.begin(),a.end(),[&](long long p,long long q){long long dp=llabs(p-x),dq=llabs(q-x);return dp!=dq?dp<dq:p<q;});for(int i=0;i<k;++i)cout<<a[i]<<(i+1==k?"\\n":" ");`)],
  },
  "str-count-one-letter-substrings": {
    solution: cpp(`string s;cin>>s;long long ans=0,run=0;for(size_t i=0;i<s.size();++i){run=(i&&s[i]==s[i-1])?run+1:1;ans+=run;}cout<<ans<<"\\n";`),
    // Counting the runs themselves forgets their shorter pieces; counting only pieces of two or more letters forgets the single letters.
    wrong: [cpp(`string s;cin>>s;long long c=0;for(size_t i=0;i<s.size();++i)if(!i||s[i]!=s[i-1])c++;cout<<c<<"\\n";`), cpp(`string s;cin>>s;long long ans=0,run=0;for(size_t i=0;i<s.size();++i){run=(i&&s[i]==s[i-1])?run+1:1;ans+=run-1;}cout<<ans<<"\\n";`)],
  },
  "greedy-k-swaps-maximize-sum": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;sort(a.begin(),a.end());sort(b.rbegin(),b.rend());for(int i=0;i<k;++i)if(b[i]>a[i])swap(a[i],b[i]);long long s=0;for(auto x:a)s+=x;cout<<s<<"\\n";`),
    // Making all k swaps even when they lower the sum throws value away; swapping only elements at the same index misses the best partners.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;sort(a.begin(),a.end());sort(b.rbegin(),b.rend());for(int i=0;i<k;++i)swap(a[i],b[i]);long long s=0;for(auto x:a)s+=x;cout<<s<<"\\n";`), cpp(`int n,k;cin>>n>>k;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;vector<long long>g;for(int i=0;i<n;++i)g.push_back(b[i]-a[i]);sort(g.rbegin(),g.rend());long long s=0;for(auto x:a)s+=x;for(int i=0;i<k;++i)if(g[i]>0)s+=g[i];cout<<s<<"\\n";`)],
  },
  "sort-competition-ranking": {
    solution: cpp(`int n;cin>>n;vector<long long>s(n);for(auto&x:s)cin>>x;vector<long long>t=s;sort(t.begin(),t.end());string out;for(int i=0;i<n;++i){long long higher=t.end()-upper_bound(t.begin(),t.end(),s[i]);out+=to_string(higher+1);out+=(i+1==n?'\\n':' ');}cout<<out;`),
    // Dense ranking gives 1, 2, 2, 3 and forgets to skip places after a tie; ranking by sorted position gives tied participants different places.
    wrong: [cpp(`int n;cin>>n;vector<long long>s(n);for(auto&x:s)cin>>x;vector<long long>t=s;sort(t.rbegin(),t.rend());t.erase(unique(t.begin(),t.end()),t.end());for(int i=0;i<n;++i){int p=find(t.begin(),t.end(),s[i])-t.begin()+1;cout<<p<<(i+1==n?"\\n":" ");}`), cpp(`int n;cin>>n;vector<long long>s(n);for(auto&x:s)cin>>x;vector<int>id(n);iota(id.begin(),id.end(),0);stable_sort(id.begin(),id.end(),[&](int a,int b){return s[a]>s[b];});vector<int>p(n);for(int i=0;i<n;++i)p[id[i]]=i+1;for(int i=0;i<n;++i)cout<<p[i]<<(i+1==n?"\\n":" ");`)],
  },
  "ds-min-insertions-balance-brackets": {
    solution: cpp(`string s;cin>>s;long long open=0,add=0;for(char c:s){if(c=='(')open++;else if(open)open--;else add++;}cout<<add+open<<"\\n";`),
    // Comparing only the totals of each kind misses closing brackets that come too early.
    wrong: [cpp(`string s;cin>>s;long long a=count(s.begin(),s.end(),'('),b=s.size()-a;cout<<llabs(a-b)<<"\\n";`)],
  },
  "fnd-matrix-diagonal-zigzag": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;string out;bool first=true;for(int d=0;d<=n+m-2;++d){if(d%2==0){for(int i=min(d,n-1);i>=0&&d-i<m;--i){out+=(first?"":" ");out+=to_string(a[i][d-i]);first=false;}}else{for(int i=max(0,d-m+1);i<n&&i<=d;++i){out+=(first?"":" ");out+=to_string(a[i][d-i]);first=false;}}}cout<<out<<"\\n";`),
    // Walking every diagonal in the same direction loses the zigzag.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;bool first=true;for(int d=0;d<=n+m-2;++d){for(int i=max(0,d-m+1);i<n&&i<=d;++i){cout<<(first?"":" ")<<a[i][d-i];first=false;}}cout<<"\\n";`)],
  },
  "str-compare-with-backspaces": {
    solution: cpp(`auto f=[](const string&s){string r;for(char c:s){if(c=='#'){if(!r.empty())r.pop_back();}else r+=c;}return r;};string a,b;cin>>a>>b;cout<<(f(a)==f(b)?"YES":"NO")<<"\\n";`),
    // Deleting the character just before each # in the original line also deletes other #s instead of letters.
    wrong: [cpp(`auto f=[](const string&s){vector<bool>del(s.size(),false);for(size_t i=0;i<s.size();++i)if(s[i]=='#'){del[i]=true;if(i)del[i-1]=true;}string r;for(size_t i=0;i<s.size();++i)if(!del[i])r+=s[i];return r;};string a,b;cin>>a>>b;cout<<(f(a)==f(b)?"YES":"NO")<<"\\n";`)],
  },
  "sort-min-swaps-binary-sorted": {
    solution: cpp(`int n;cin>>n;long long ones=0,ans=0;for(int i=0;i<n;++i){int x;cin>>x;if(x)ones++;else ans+=ones;}cout<<ans<<"\\n";`),
    // Counting the elements out of place measures how many must move, not how far; counting only neighbouring 1 0 pairs ignores longer moves.
    wrong: [cpp(`int n;cin>>n;vector<int>a(n);int z=0;for(auto&x:a){cin>>x;if(!x)z++;}long long c=0;for(int i=0;i<z;++i)if(a[i])c++;cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;long long c=0;for(int i=0;i+1<n;++i)if(a[i]==1&&a[i+1]==0)c++;cout<<c<<"\\n";`)],
  },
  "math-smallest-number-digit-sum": {
    solution: cpp(`int t;cin>>t;while(t--){int s;cin>>s;string r;if(s%9)r+=char('0'+s%9);r+=string(s/9,'9');cout<<r<<"\\n";}`),
    // Putting the remainder last makes 992 instead of 299; padding a multiple of 9 with a leading 0 prints a digit that is not there.
    wrong: [cpp(`int t;cin>>t;while(t--){int s;cin>>s;string r(s/9,'9');if(s%9)r+=char('0'+s%9);cout<<r<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int s;cin>>s;string r;r+=char('0'+s%9);r+=string(s/9,'9');cout<<r<<"\\n";}`)],
  },
  "math-split-sum-min-lcm": {
    solution: cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long p=n;for(long long d=2;d*d<=n;++d)if(n%d==0){p=d;break;}long long a=n/p;cout<<a<<" "<<n-a<<"\\n";}`),
    // Always answering 1 and n − 1 is right only for primes; splitting n in halves gives a large LCM for odd n.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n;cin>>n;cout<<1<<" "<<n-1<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n;cin>>n;cout<<n/2<<" "<<n-n/2<<"\\n";}`)],
  },
  "bs-search-rotated-sorted": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;int lo=0,hi=n-1;while(lo<hi){int m=(lo+hi)/2;if(a[m]>a[n-1])lo=m+1;else hi=m;}int k=lo;string out;while(q--){long long x;cin>>x;int ans=-1;auto it=lower_bound(a.begin()+k,a.end(),x);if(it!=a.end()&&*it==x)ans=it-a.begin()+1;else{auto jt=lower_bound(a.begin(),a.begin()+k,x);if(jt!=a.begin()+k&&*jt==x)ans=jt-a.begin()+1;}out+=to_string(ans);out+='\\n';}cout<<out;`),
    // An ordinary binary search over the whole array assumes it is sorted and misses values on the wrong side of the turn.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){long long x;cin>>x;auto it=lower_bound(a.begin(),a.end(),x);cout<<(it!=a.end()&&*it==x?(int)(it-a.begin()+1):-1)<<"\\n";}`)],
  },
  "tp-max-sum-distinct-window": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>v=a;sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());vector<int>c(n);for(int i=0;i<n;++i)c[i]=lower_bound(v.begin(),v.end(),a[i])-v.begin();vector<int>last(v.size(),-1);long long best=0,cur=0;int l=0;for(int r=0;r<n;++r){int p=last[c[r]];if(p>=l){for(int k=l;k<=p;++k)cur-=a[k];l=p+1;}last[c[r]]=r;cur+=a[r];best=max(best,cur);}cout<<best<<"\\n";`),
    // Reporting the sum of the longest block without repeats chases length instead of weight; restarting the block right at the repeated element throws away the part after its first copy.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;map<long long,int>last;long long cur=0,bestLen=0,bestSum=0;int l=0;for(int r=0;r<n;++r){auto it=last.find(a[r]);if(it!=last.end()&&it->second>=l){for(int k=l;k<=it->second;++k)cur-=a[k];l=it->second+1;}last[a[r]]=r;cur+=a[r];if(r-l+1>bestLen||(r-l+1==bestLen&&cur>bestSum)){bestLen=r-l+1;bestSum=cur;}}cout<<bestSum<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;set<long long>seen;long long best=0,cur=0;for(int r=0;r<n;++r){if(seen.count(a[r])){seen.clear();cur=0;}seen.insert(a[r]);cur+=a[r];best=max(best,cur);}cout<<best<<"\\n";`)],
  },
  "geo-two-circles-common-points": {
    solution: cpp(`int t;cin>>t;while(t--){long long x1,y1,r1,x2,y2,r2;cin>>x1>>y1>>r1>>x2>>y2>>r2;__int128 dx=x1-x2,dy=y1-y2,d=dx*dx+dy*dy,s=(__int128)(r1+r2)*(r1+r2),f=(__int128)(r1-r2)*(r1-r2);int ans;if(d==0&&r1==r2)ans=-1;else if(d>s||d<f)ans=0;else if(d==s||d==f)ans=1;else ans=2;cout<<ans<<"\\n";}`),
    // Comparing the distance only with the sum of the radii forgets circles lying inside one another; missing the coinciding case prints 1 for identical circles.
    wrong: [cpp(`int t;cin>>t;while(t--){long long x1,y1,r1,x2,y2,r2;cin>>x1>>y1>>r1>>x2>>y2>>r2;__int128 dx=x1-x2,dy=y1-y2,d=dx*dx+dy*dy,s=(__int128)(r1+r2)*(r1+r2);int ans;if(d==0&&r1==r2)ans=-1;else if(d>s)ans=0;else if(d==s)ans=1;else ans=2;cout<<ans<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long x1,y1,r1,x2,y2,r2;cin>>x1>>y1>>r1>>x2>>y2>>r2;__int128 dx=x1-x2,dy=y1-y2,d=dx*dx+dy*dy,s=(__int128)(r1+r2)*(r1+r2),f=(__int128)(r1-r2)*(r1-r2);int ans;if(d>s||d<f)ans=0;else if(d==s||d==f)ans=1;else ans=2;cout<<ans<<"\\n";}`)],
  },
  "dp-paint-houses-three-colors": {
    solution: cpp(`int n;cin>>n;long long a=0,b=0,c=0;for(int i=0;i<n;++i){long long x,y,z;cin>>x>>y>>z;long long na=x+min(b,c),nb=y+min(a,c),nc=z+min(a,b);a=na;b=nb;c=nc;}cout<<min({a,b,c})<<"\\n";`),
    // Choosing the cheapest colour allowed for each house in turn can force an expensive colour later.
    wrong: [cpp(`int n;cin>>n;long long s=0;int prev=-1;for(int i=0;i<n;++i){long long v[3];cin>>v[0]>>v[1]>>v[2];int b=-1;for(int c=0;c<3;++c)if(c!=prev&&(b<0||v[c]<v[b]))b=c;s+=v[b];prev=b;}cout<<s<<"\\n";`)],
  },
  "graph-islands-eight-directions": {
    solution: cpp(`int n,m;cin>>n>>m;vector<string>g(n);for(auto&r:g)cin>>r;vector<char>vis(n*m,0);int c=0;vector<int>st;for(int s=0;s<n*m;++s){if(g[s/m][s%m]!='#'||vis[s])continue;c++;vis[s]=1;st.push_back(s);while(!st.empty()){int v=st.back();st.pop_back();int x=v/m,y=v%m;for(int dx=-1;dx<=1;++dx)for(int dy=-1;dy<=1;++dy){int a=x+dx,b=y+dy;if(a<0||a>=n||b<0||b>=m||g[a][b]!='#'||vis[a*m+b])continue;vis[a*m+b]=1;st.push_back(a*m+b);}}}cout<<c<<"\\n";`),
    // Joining only cells that share a side splits islands that touch at a corner.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<string>g(n);for(auto&r:g)cin>>r;vector<char>vis(n*m,0);int c=0;vector<int>st;int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};for(int s=0;s<n*m;++s){if(g[s/m][s%m]!='#'||vis[s])continue;c++;vis[s]=1;st.push_back(s);while(!st.empty()){int v=st.back();st.pop_back();int x=v/m,y=v%m;for(int k=0;k<4;++k){int a=x+dx[k],b=y+dy[k];if(a<0||a>=n||b<0||b>=m||g[a][b]!='#'||vis[a*m+b])continue;vis[a*m+b]=1;st.push_back(a*m+b);}}}cout<<c<<"\\n";`)],
  },
  "graph-dsu-group-sizes": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>p(n+1),sz(n+1,1);iota(p.begin(),p.end(),0);auto f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};for(int i=0;i<m;++i){int a,b;cin>>a>>b;a=f(a);b=f(b);if(a!=b){if(sz[a]<sz[b])swap(a,b);p[b]=a;sz[a]+=sz[b];}}vector<int>r;for(int v=1;v<=n;++v)if(f(v)==v)r.push_back(sz[v]);sort(r.rbegin(),r.rend());for(size_t i=0;i<r.size();++i)cout<<r[i]<<(i+1==r.size()?"\\n":" ");`),
    // Counting a group as its number of pairs plus one assumes no pair repeats or closes a cycle.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>p(n+1),cnt(n+1,0);iota(p.begin(),p.end(),0);function<int(int)>f=[&](int x){return p[x]==x?x:p[x]=f(p[x]);};vector<pair<int,int>>e(m);for(auto&x:e){cin>>x.first>>x.second;p[f(x.first)]=f(x.second);}for(auto&x:e)cnt[f(x.first)]++;vector<int>r;for(int v=1;v<=n;++v)if(f(v)==v)r.push_back(cnt[v]+1);sort(r.rbegin(),r.rend());for(size_t i=0;i<r.size();++i)cout<<r[i]<<(i+1==r.size()?"\\n":" ");`)],
  },
  "tree-binary-symmetric-check": {
    solution: cpp(`int n;cin>>n;vector<long long>v(n+1);vector<int>L(n+1),R(n+1);for(int i=1;i<=n;++i)cin>>v[i]>>L[i]>>R[i];bool ok=true;vector<pair<int,int>>st;st.push_back(make_pair(L[1],R[1]));while(!st.empty()&&ok){auto [a,b]=st.back();st.pop_back();if(!a&&!b)continue;if(!a||!b||v[a]!=v[b]){ok=false;break;}st.push_back(make_pair(L[a],R[b]));st.push_back(make_pair(R[a],L[b]));}cout<<(ok?"YES":"NO")<<"\\n";`),
    // Comparing only the shape ignores the numbers; comparing the left subtree with the right one as it stands checks for a copy, not a mirror image.
    wrong: [cpp(`int n;cin>>n;vector<long long>v(n+1);vector<int>L(n+1),R(n+1);for(int i=1;i<=n;++i)cin>>v[i]>>L[i]>>R[i];bool ok=true;vector<pair<int,int>>st;st.push_back(make_pair(L[1],R[1]));while(!st.empty()&&ok){auto [a,b]=st.back();st.pop_back();if(!a&&!b)continue;if(!a||!b){ok=false;break;}st.push_back(make_pair(L[a],R[b]));st.push_back(make_pair(R[a],L[b]));}cout<<(ok?"YES":"NO")<<"\\n";`), cpp(`int n;cin>>n;vector<long long>v(n+1);vector<int>L(n+1),R(n+1);for(int i=1;i<=n;++i)cin>>v[i]>>L[i]>>R[i];bool ok=true;vector<pair<int,int>>st;st.push_back(make_pair(L[1],R[1]));while(!st.empty()&&ok){auto [a,b]=st.back();st.pop_back();if(!a&&!b)continue;if(!a||!b||v[a]!=v[b]){ok=false;break;}st.push_back(make_pair(L[a],L[b]));st.push_back(make_pair(R[a],R[b]));}cout<<(ok?"YES":"NO")<<"\\n";`)],
  },
  "bt-combinations-k-of-n": {
    solution: cpp(`int n,k;cin>>n>>k;vector<int>cur;string out;function<void(int)>go=[&](int from){if((int)cur.size()==k){for(int i=0;i<k;++i){if(i)out+=' ';out+=to_string(cur[i]);}out+='\\n';return;}for(int v=from;v<=n-(k-(int)cur.size())+1;++v){cur.push_back(v);go(v+1);cur.pop_back();}};go(1);cout<<out;`),
    // Walking the bit masks in numeric order lists 2 3 before 1 4, which is not dictionary order; printing every subset of up to k elements adds the smaller ones.
    wrong: [cpp(`int n,k;cin>>n>>k;for(int m=0;m<(1<<n);++m){if(__builtin_popcount(m)!=k)continue;bool f=true;for(int i=0;i<n;++i)if(m>>i&1){if(!f)cout<<' ';cout<<i+1;f=false;}cout<<"\\n";}`), cpp(`int n,k;cin>>n>>k;vector<int>cur;function<void(int)>go=[&](int from){if(!cur.empty()){for(size_t i=0;i<cur.size();++i){if(i)cout<<' ';cout<<cur[i];}cout<<"\\n";}if((int)cur.size()==k)return;for(int v=from;v<=n;++v){cur.push_back(v);go(v+1);cur.pop_back();}};go(1);`)],
  },
  "greedy-max-number-one-swap": {
    solution: cpp(`string s;cin>>s;int n=s.size();vector<int>last(10,-1);for(int i=0;i<n;++i)last[s[i]-'0']=i;for(int i=0;i<n;++i){bool done=false;for(int d=9;d>s[i]-'0';--d)if(last[d]>i){swap(s[i],s[last[d]]);done=true;break;}if(done)break;}cout<<s<<"\\n";`),
    // Swapping with the first copy of the larger digit instead of its last copy leaves a smaller digit further left; always moving the largest digit to the front breaks numbers whose first digit is already the largest.
    wrong: [cpp(`string s;cin>>s;int n=s.size();for(int i=0;i<n;++i){int best=i;for(int j=i+1;j<n;++j)if(s[j]>s[best])best=j;if(best!=i){swap(s[i],s[best]);break;}}cout<<s<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();int best=0;for(int j=0;j<n;++j)if(s[j]>=s[best])best=j;swap(s[0],s[best]);cout<<s<<"\\n";`)],
  },
  "ds-longest-consecutive-run": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());a.erase(unique(a.begin(),a.end()),a.end());int best=1,run=1;for(size_t i=1;i<a.size();++i){run=(a[i]==a[i-1]+1)?run+1:1;best=max(best,run);}cout<<best<<"\\n";`),
    // Letting a repeated number continue the run counts it twice; looking for increasing neighbours in the given order ignores that the run may be scattered.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());int best=1,run=1;for(int i=1;i<n;++i){run=(a[i]==a[i-1]+1||a[i]==a[i-1])?run+1:1;best=max(best,run);}cout<<best<<"\\n";`), cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;int best=1,run=1;for(int i=1;i<n;++i){run=(a[i]==a[i-1]+1)?run+1:1;best=max(best,run);}cout<<best<<"\\n";`)],
  },
  "tp-count-subarrays-sum-at-most-k": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;long long ans=0,s=0;int l=0;for(int r=0;r<n;++r){s+=a[r];while(s>k){s-=a[l++];}ans+=r-l+1;}cout<<ans<<"\\n";`),
    // A strict comparison drops the blocks whose sum is exactly k; counting one window per right end counts only the longest block.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;long long ans=0,s=0;int l=0;for(int r=0;r<n;++r){s+=a[r];while(l<=r&&s>=k){s-=a[l++];}ans+=r-l+1;}cout<<ans<<"\\n";`), cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;long long ans=0,s=0;int l=0;for(int r=0;r<n;++r){s+=a[r];while(s>k){s-=a[l++];}if(r>=l)ans++;}cout<<ans<<"\\n";`)],
  },
  "math-euler-totient-queries": {
    solution: cpp(`vector<int>pr;{const int L=1000001;vector<bool>c(L,false);for(int i=2;i<L;++i)if(!c[i]){pr.push_back(i);for(long long j=(long long)i*i;j<L;j+=i)c[j]=true;}}int t;cin>>t;while(t--){long long n;cin>>n;long long res=n,x=n;for(int p:pr){if((long long)p*p>x)break;if(x%p==0){while(x%p==0)x/=p;res=res/p*(p-1);}}if(x>1)res=res/x*(x-1);cout<<res<<"\\n";}`),
    // Forgetting the prime factor left over after trial division misses one big prime; subtracting n/p for every prime factor forgets to add back numbers divisible by two of them.
    wrong: [cpp(`vector<int>pr;{const int L=1000001;vector<bool>c(L,false);for(int i=2;i<L;++i)if(!c[i]){pr.push_back(i);for(long long j=(long long)i*i;j<L;j+=i)c[j]=true;}}int t;cin>>t;while(t--){long long n;cin>>n;long long res=n,x=n;for(int p:pr){if((long long)p*p>x)break;if(x%p==0){while(x%p==0)x/=p;res=res/p*(p-1);}}cout<<res<<"\\n";}`), cpp(`vector<int>pr;{const int L=1000001;vector<bool>c(L,false);for(int i=2;i<L;++i)if(!c[i]){pr.push_back(i);for(long long j=(long long)i*i;j<L;j+=i)c[j]=true;}}int t;cin>>t;while(t--){long long n;cin>>n;long long res=n,x=n;for(int p:pr){if((long long)p*p>x)break;if(x%p==0){while(x%p==0)x/=p;res-=n/p;}}if(x>1)res-=n/x;cout<<res<<"\\n";}`)],
  },
  "geo-largest-triangle-area-points": {
    solution: cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];long long best=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)for(int k=j+1;k<n;++k)best=max(best,llabs((x[j]-x[i])*(y[k]-y[i])-(y[j]-y[i])*(x[k]-x[i])));cout<<best<<"\\n";`),
    // Taking the largest signed cross product without its absolute value ignores triangles listed clockwise.
    wrong: [cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];long long best=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)for(int k=j+1;k<n;++k)best=max(best,(x[j]-x[i])*(y[k]-y[i])-(y[j]-y[i])*(x[k]-x[i]));cout<<best<<"\\n";`)],
  },
  "ds-stack-sortable-permutation": {
    solution: cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>st;int need=1;bool ok=true;for(int i=0;i<n;++i){int x;cin>>x;st.push_back(x);while(!st.empty()&&st.back()==need){st.pop_back();need++;}}cout<<(st.empty()?"YES":"NO")<<"\\n";(void)ok;}`),
    // Looking for the forbidden pattern only among three neighbouring numbers misses it when the numbers stand apart, as in 2 4 3 1.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;bool ok=true;for(int i=0;i+2<n;++i)if(a[i+2]<a[i]&&a[i]<a[i+1])ok=false;cout<<(ok?"YES":"NO")<<"\\n";}`)],
  },
  "bs-max-length-k-pieces": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>l(n);for(auto&x:l)cin>>x;long long lo=0,hi=*max_element(l.begin(),l.end());while(lo<hi){long long m=(lo+hi+1)/2;long long c=0;for(auto x:l){c+=x/m;if(c>=k)break;}if(c>=k)lo=m;else hi=m-1;}cout<<lo<<"\\n";`),
    // Dividing the total length by k ignores the leftovers lost on every rope; a search that stops on the first failing length answers one too high.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>l(n);long long s=0;for(auto&x:l){cin>>x;s+=x;}cout<<min(s/k,*max_element(l.begin(),l.end()))<<"\\n";`), cpp(`int n;long long k;cin>>n>>k;vector<long long>l(n);for(auto&x:l)cin>>x;long long lo=1,hi=*max_element(l.begin(),l.end())+1;while(lo<hi){long long m=(lo+hi)/2;long long c=0;for(auto x:l)c+=x/m;if(c>=k)lo=m+1;else hi=m;}cout<<lo<<"\\n";`)],
  },
  "bt-palindrome-partitions-count": {
    solution: cpp(`string s;cin>>s;int n=s.size();auto pal=[&](int i,int j){while(i<j)if(s[i++]!=s[j--])return false;return true;};long long c=0;function<void(int)>go=[&](int i){if(i==n){c++;return;}for(int j=i;j<n;++j)if(pal(i,j))go(j+1);};go(0);cout<<c<<"\\n";`),
    // Counting the palindromic substrings answers a different question; forgetting that the whole string can be a single piece undercounts by one when it is a palindrome.
    wrong: [cpp(`string s;cin>>s;int n=s.size();long long c=0;for(int i=0;i<n;++i)for(int j=i;j<n;++j){bool p=true;for(int a=i,b=j;a<b;++a,--b)if(s[a]!=s[b])p=false;if(p)c++;}cout<<c<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();auto pal=[&](int i,int j){while(i<j)if(s[i++]!=s[j--])return false;return true;};long long c=0;function<void(int)>go=[&](int i){if(i==n){c++;return;}for(int j=i;j<n;++j)if(pal(i,j)&&!(i==0&&j==n-1))go(j+1);};go(0);cout<<c<<"\\n";`)],
  },
  "sort-eliminate-monsters": {
    solution: cpp(`int n;cin>>n;vector<long long>d(n),s(n);for(auto&x:d)cin>>x;for(auto&x:s)cin>>x;vector<int>id(n);iota(id.begin(),id.end(),0);sort(id.begin(),id.end(),[&](int a,int b){return (__int128)d[a]*s[b]<(__int128)d[b]*s[a];});int k=0;for(int i=0;i<n;++i){int j=id[i];if((__int128)i*s[j]<d[j])k++;else break;}cout<<k<<"\\n";`),
    // Letting the weapon fire at the very minute a monster arrives breaks the rule; rounding arrival times down to whole minutes misorders monsters that arrive within the same minute.
    wrong: [cpp(`int n;cin>>n;vector<long long>d(n),s(n);for(auto&x:d)cin>>x;for(auto&x:s)cin>>x;vector<int>id(n);iota(id.begin(),id.end(),0);sort(id.begin(),id.end(),[&](int a,int b){return (__int128)d[a]*s[b]<(__int128)d[b]*s[a];});int k=0;for(int i=0;i<n;++i){int j=id[i];if((__int128)i*s[j]<=d[j])k++;else break;}cout<<k<<"\\n";`), cpp(`int n;cin>>n;vector<long long>d(n),s(n);for(auto&x:d)cin>>x;for(auto&x:s)cin>>x;vector<long long>t(n);for(int i=0;i<n;++i)t[i]=d[i]/s[i];sort(t.begin(),t.end());int k=0;for(int i=0;i<n;++i){if(i<t[i])k++;else break;}cout<<k<<"\\n";`)],
  },
  "greedy-bag-of-tokens": {
    solution: cpp(`int n;long long p;cin>>n>>p;vector<long long>v(n);for(auto&x:v)cin>>x;sort(v.begin(),v.end());int l=0,r=n-1;long long sc=0,best=0;while(l<=r){if(p>=v[l]){p-=v[l++];sc++;best=max(best,sc);}else if(sc>0&&l<r){p+=v[r--];sc--;}else break;}cout<<best<<"\\n";`),
    // Never playing a token face down leaves the large tokens unused as power; reporting the score at the end instead of the best one forgets the points spent on a last face-down play.
    wrong: [cpp(`int n;long long p;cin>>n>>p;vector<long long>v(n);for(auto&x:v)cin>>x;sort(v.begin(),v.end());long long sc=0;for(auto x:v){if(p>=x){p-=x;sc++;}else break;}cout<<sc<<"\\n";`), cpp(`int n;long long p;cin>>n>>p;vector<long long>v(n);for(auto&x:v)cin>>x;sort(v.begin(),v.end());int l=0,r=n-1;long long sc=0;while(l<=r){if(p>=v[l]){p-=v[l++];sc++;}else if(sc>0){p+=v[r--];sc--;}else break;}cout<<sc<<"\\n";`)],
  },
  "tree-preorder-inorder-to-postorder": {
    solution: cpp(`int n;cin>>n;vector<int>pre(n),in(n),pos(n+1);for(auto&x:pre)cin>>x;for(int i=0;i<n;++i){cin>>in[i];pos[in[i]]=i;}vector<int>L(n+1,0),R(n+1,0);vector<int>st;st.push_back(pre[0]);for(int i=1;i<n;++i){int v=pre[i];if(pos[v]<pos[st.back()]){L[st.back()]=v;}else{int last=0;while(!st.empty()&&pos[st.back()]<pos[v]){last=st.back();st.pop_back();}R[last]=v;}st.push_back(v);}string out;vector<pair<int,int>>s2;s2.push_back(make_pair(pre[0],0));while(!s2.empty()){auto [v,state]=s2.back();s2.pop_back();if(state==0){s2.push_back(make_pair(v,1));if(R[v])s2.push_back(make_pair(R[v],0));if(L[v])s2.push_back(make_pair(L[v],0));}else{if(!out.empty())out+=' ';out+=to_string(v);}}cout<<out<<"\\n";`),
    // Reversing the preorder lists the right subtree before the left one; visiting right before left in the postorder mirrors the tree.
    wrong: [cpp(`int n;cin>>n;vector<int>pre(n),in(n);for(auto&x:pre)cin>>x;for(auto&x:in)cin>>x;reverse(pre.begin(),pre.end());for(int i=0;i<n;++i)cout<<pre[i]<<(i+1==n?"\\n":" ");`), cpp(`int n;cin>>n;vector<int>pre(n),in(n),pos(n+1);for(auto&x:pre)cin>>x;for(int i=0;i<n;++i){cin>>in[i];pos[in[i]]=i;}vector<int>L(n+1,0),R(n+1,0);vector<int>st;st.push_back(pre[0]);for(int i=1;i<n;++i){int v=pre[i];if(pos[v]<pos[st.back()]){L[st.back()]=v;}else{int last=0;while(!st.empty()&&pos[st.back()]<pos[v]){last=st.back();st.pop_back();}R[last]=v;}st.push_back(v);}vector<int>out;vector<pair<int,int>>s2;s2.push_back(make_pair(pre[0],0));while(!s2.empty()){auto [v,state]=s2.back();s2.pop_back();if(state==0){s2.push_back(make_pair(v,1));if(L[v])s2.push_back(make_pair(L[v],0));if(R[v])s2.push_back(make_pair(R[v],0));}else out.push_back(v);}for(size_t i=0;i<out.size();++i)cout<<out[i]<<(i+1==out.size()?"\\n":" ");`)],
  },
  "ds-kth-largest-in-stream": {
    solution: cpp(`int n,k;cin>>n>>k;priority_queue<long long,vector<long long>,greater<long long>>h;string out;for(int i=0;i<n;++i){long long x;cin>>x;h.push(x);if((int)h.size()>k)h.pop();out+=((int)h.size()<k?string("-1"):to_string(h.top()));out+=(i+1==n?'\\n':' ');}cout<<out;`),
    // Keeping the k smallest numbers instead answers the k-th smallest.
    wrong: [cpp(`int n,k;cin>>n>>k;priority_queue<long long>h;for(int i=0;i<n;++i){long long x;cin>>x;h.push(x);if((int)h.size()>k)h.pop();cout<<((int)h.size()<k?-1LL:h.top())<<(i+1==n?"\\n":" ");}`)],
  },
  "bs-minimize-max-pile-splits": {
    solution: cpp(`int n;long long m;cin>>n>>m;vector<long long>a(n);for(auto&x:a)cin>>x;long long lo=1,hi=*max_element(a.begin(),a.end());while(lo<hi){long long X=(lo+hi)/2;long long need=0;for(auto x:a){need+=(x-1)/X;if(need>m)break;}if(need<=m)hi=X;else lo=X+1;}cout<<lo<<"\\n";`),
    // Halving the largest pile again and again leaves uneven pieces; counting x / X moves per pile wastes one move on piles that divide evenly.
    wrong: [cpp(`int n;long long m;cin>>n>>m;priority_queue<long long>h;for(int i=0;i<n;++i){long long x;cin>>x;h.push(x);}for(long long i=0;i<m&&h.top()>1;++i){long long x=h.top();h.pop();h.push(x/2);h.push(x-x/2);if(i>400000)break;}cout<<h.top()<<"\\n";`), cpp(`int n;long long m;cin>>n>>m;vector<long long>a(n);for(auto&x:a)cin>>x;long long lo=1,hi=*max_element(a.begin(),a.end());while(lo<hi){long long X=(lo+hi)/2;long long need=0;for(auto x:a){need+=x/X;if(need>m)break;}if(need<=m)hi=X;else lo=X+1;}cout<<lo<<"\\n";`)],
  },
  "sort-reconstruct-queue-by-height": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,int>>p(n);for(auto&x:p)cin>>x.first>>x.second;sort(p.begin(),p.end(),[](const pair<long long,int>&a,const pair<long long,int>&b){return a.first!=b.first?a.first>b.first:a.second<b.second;});vector<pair<long long,int>>q;for(auto&x:p)q.insert(q.begin()+x.second,x);for(auto&x:q)cout<<x.first<<" "<<x.second<<"\\n";`),
    // Inserting the shortest people first lets later, taller people push them out of their place; breaking equal heights by the larger k first puts them in the wrong order.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,int>>p(n);for(auto&x:p)cin>>x.first>>x.second;sort(p.begin(),p.end());vector<pair<long long,int>>q;for(auto&x:p)q.insert(q.begin()+min((int)q.size(),x.second),x);for(auto&x:q)cout<<x.first<<" "<<x.second<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,int>>p(n);for(auto&x:p)cin>>x.first>>x.second;sort(p.begin(),p.end(),[](const pair<long long,int>&a,const pair<long long,int>&b){return a.first!=b.first?a.first>b.first:a.second>b.second;});vector<pair<long long,int>>q;for(auto&x:p)q.insert(q.begin()+min((int)q.size(),x.second),x);for(auto&x:q)cout<<x.first<<" "<<x.second<<"\\n";`)],
  },
  "dp-longest-increasing-path-grid": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>a(n*m);for(auto&x:a)cin>>x;vector<int>id(n*m);iota(id.begin(),id.end(),0);sort(id.begin(),id.end(),[&](int p,int q){return a[p]>a[q];});vector<int>d(n*m,1);int best=1;int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};for(int v:id){int x=v/m,y=v%m;for(int k=0;k<4;++k){int i=x+dx[k],j=y+dy[k];if(i<0||i>=n||j<0||j>=m)continue;int u=i*m+j;if(a[u]>a[v])d[v]=max(d[v],d[u]+1);}best=max(best,d[v]);}cout<<best<<"\\n";`),
    // Moving only right and down misses climbs that turn back; allowing equal neighbours builds paths that are not strictly increasing.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;vector<vector<int>>d(n,vector<int>(m,1));int best=1;for(int i=n-1;i>=0;--i)for(int j=m-1;j>=0;--j){if(i+1<n&&a[i+1][j]>a[i][j])d[i][j]=max(d[i][j],d[i+1][j]+1);if(j+1<m&&a[i][j+1]>a[i][j])d[i][j]=max(d[i][j],d[i][j+1]+1);best=max(best,d[i][j]);}cout<<best<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<long long>a(n*m);for(auto&x:a)cin>>x;vector<int>id(n*m);iota(id.begin(),id.end(),0);sort(id.begin(),id.end(),[&](int p,int q){return a[p]>a[q];});vector<int>d(n*m,1);int best=1;int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};for(int v:id){int x=v/m,y=v%m;for(int k=0;k<4;++k){int i=x+dx[k],j=y+dy[k];if(i<0||i>=n||j<0||j>=m)continue;int u=i*m+j;if(a[u]>=a[v]&&u!=v)d[v]=max(d[v],d[u]+1);}best=max(best,d[v]);}cout<<best<<"\\n";`)],
  },
  "graph-count-shortest-paths-unweighted": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}const long long M=1000000007;vector<int>d(n+1,-1);vector<long long>c(n+1,0);vector<int>q{1};d[1]=0;c[1]=1;for(size_t i=0;i<q.size();++i){int v=q[i];for(int u:g[v]){if(d[u]<0){d[u]=d[v]+1;c[u]=c[v];q.push_back(u);}else if(d[u]==d[v]+1)c[u]=(c[u]+c[v])%M;}}cout<<c[n]<<"\\n";`),
    // Counting only the first way each city is discovered finds one shortest path at most; counting every edge into a city, not only those from the previous level, adds longer routes.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>d(n+1,-1);vector<long long>c(n+1,0);vector<int>q{1};d[1]=0;c[1]=1;for(size_t i=0;i<q.size();++i){int v=q[i];for(int u:g[v])if(d[u]<0){d[u]=d[v]+1;c[u]=c[v];q.push_back(u);}}cout<<c[n]<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}const long long M=1000000007;vector<int>d(n+1,-1);vector<long long>c(n+1,0);vector<int>q{1};d[1]=0;c[1]=1;for(size_t i=0;i<q.size();++i){int v=q[i];for(int u:g[v]){if(d[u]<0){d[u]=d[v]+1;c[u]=c[v];q.push_back(u);}else if(d[u]>=d[v])c[u]=(c[u]+c[v])%M;}}cout<<c[n]<<"\\n";`)],
  },
  "math-geometric-series-mod": {
    solution: cpp(`const long long M=1000000007;auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};int t;cin>>t;string out;while(t--){long long a,n;cin>>a>>n;long long am=a%M,res;if(am==1)res=(n%M+1)%M;else res=(pw(am,(n%(M-1))+1)-1+M)%M*pw((am-1+M)%M,M-2)%M;if(am==0)res=1;out+=to_string(res);out+='\\n';}cout<<out;`),
    // Checking a == 1 instead of a ≡ 1 divides by zero for a = 10^9 + 8; counting n + 1 ones without a final reduction prints 10^9 + 7 instead of 0.
    wrong: [cpp(`const long long M=1000000007;auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};int t;cin>>t;while(t--){long long a,n;cin>>a>>n;long long am=a%M,res;if(a==1)res=(n%M+1)%M;else res=(pw(am,n+1)-1+M)%M*pw((am-1+M)%M,M-2)%M;cout<<res<<"\\n";}`), cpp(`const long long M=1000000007;auto pw=[&](long long b,long long e){long long r=1;b%=M;while(e){if(e&1)r=r*b%M;b=b*b%M;e>>=1;}return r;};int t;cin>>t;while(t--){long long a,n;cin>>a>>n;long long am=a%M,res;if(am==1)res=n%M+1;else res=(pw(am,(n%(M-1))+1)-1+M)%M*pw((am-1+M)%M,M-2)%M;cout<<res<<"\\n";}`)],
  },
  "str-min-rotation-to-match": {
    solution: cpp(`string s,t;cin>>s>>t;int n=s.size();string u=t+"#"+s+s;int L=u.size();vector<int>pi(L,0);for(int i=1;i<L;++i){int k=pi[i-1];while(k&&u[i]!=u[k])k=pi[k-1];if(u[i]==u[k])k++;pi[i]=k;}int ans=-1;for(int i=2*n;i<L;++i)if(pi[i]==n){ans=i-2*n;break;}if(ans>=n)ans=-1;cout<<ans<<"\\n";`),
    // Taking the last match instead of the first gives a larger number of rotations; checking only whether t occurs in s + s answers yes or no.
    wrong: [cpp(`string s,t;cin>>s>>t;int n=s.size();string u=t+"#"+s+s;int L=u.size();vector<int>pi(L,0);for(int i=1;i<L;++i){int k=pi[i-1];while(k&&u[i]!=u[k])k=pi[k-1];if(u[i]==u[k])k++;pi[i]=k;}int ans=-1;for(int i=2*n;i<L;++i)if(pi[i]==n&&i-2*n<n)ans=i-2*n;cout<<ans<<"\\n";`), cpp(`string s,t;cin>>s>>t;cout<<((s+s).find(t)!=string::npos?1:-1)<<"\\n";`)],
  },
  "str-run-length-decode-kth-char": {
    solution: cpp(`string s;cin>>s;vector<char>ch;vector<long long>pre;long long tot=0;for(size_t i=0;i<s.size();){char c=s[i++];long long v=0;while(i<s.size()&&isdigit(s[i]))v=v*10+(s[i++]-'0');tot+=v;ch.push_back(c);pre.push_back(tot);}int q;cin>>q;string out;while(q--){long long k;cin>>k;int j=lower_bound(pre.begin(),pre.end(),k)-pre.begin();out+=ch[j];out+='\\n';}cout<<out;`),
    // Searching for the first prefix sum strictly greater than k lands one block too far whenever k ends a block; reading only the first digit of each count misreads 12 as 1.
    wrong: [cpp(`string s;cin>>s;vector<char>ch;vector<long long>pre;long long tot=0;for(size_t i=0;i<s.size();){char c=s[i++];long long v=0;while(i<s.size()&&isdigit(s[i]))v=v*10+(s[i++]-'0');tot+=v;ch.push_back(c);pre.push_back(tot);}int q;cin>>q;while(q--){long long k;cin>>k;int j=upper_bound(pre.begin(),pre.end(),k)-pre.begin();if(j>=(int)ch.size())j=ch.size()-1;cout<<ch[j]<<"\\n";}`), cpp(`string s;cin>>s;vector<char>ch;vector<long long>pre;long long tot=0;for(size_t i=0;i<s.size();){char c=s[i++];long long v=s[i]-'0';while(i<s.size()&&isdigit(s[i]))i++;tot+=v;ch.push_back(c);pre.push_back(tot);}int q;cin>>q;while(q--){long long k;cin>>k;int j=lower_bound(pre.begin(),pre.end(),k)-pre.begin();if(j>=(int)ch.size())j=ch.size()-1;cout<<ch[j]<<"\\n";}`)],
  },
  "tp-four-sum-count": {
    solution: cpp(`int n;long long x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;unordered_map<long long,long long>cnt;cnt.reserve(n*n);long long ans=0;for(int k=0;k<n;++k){for(int l=k+1;l<n;++l){auto it=cnt.find(x-a[k]-a[l]);if(it!=cnt.end())ans+=it->second;}for(int i=0;i<k;++i)cnt[a[i]+a[k]]++;}cout<<ans<<"\\n";`),
    // Matching any two pairs with the right sums lets them share an index or interleave, counting the same four numbers several times.
    wrong: [cpp(`int n;long long x;cin>>n>>x;vector<long long>a(n);for(auto&v:a)cin>>v;unordered_map<long long,long long>cnt;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)cnt[a[i]+a[j]]++;long long ans=0;for(auto&kv:cnt){long long need=x-kv.first;if(need==kv.first)ans+=kv.second*(kv.second-1)/2;else if(need>kv.first&&cnt.count(need))ans+=kv.second*cnt[need];}cout<<ans<<"\\n";`)],
  },
  "str-palindrome-substring-queries": {
    solution: cpp(`string s;cin>>s;int n=s.size();string t="^#";for(char c:s){t+=c;t+='#';}t+='$';int m=t.size();vector<int>p(m,0);int c=0,rr=0;for(int i=1;i<m-1;++i){if(i<rr)p[i]=min(rr-i,p[2*c-i]);while(t[i+p[i]+1]==t[i-p[i]-1])p[i]++;if(i+p[i]>rr){c=i;rr=i+p[i];}}int q;cin>>q;string out;while(q--){int l,r;cin>>l>>r;int center=l+r;int len=r-l+1;out+=(p[center]>=len?"YES":"NO");out+='\\n';}cout<<out;(void)n;`),
    // Comparing only the first and last letters accepts pieces like abca; looking only at odd-length palindromes rejects every even-length one.
    wrong: [cpp(`string s;cin>>s;int q;cin>>q;while(q--){int l,r;cin>>l>>r;cout<<(s[l-1]==s[r-1]?"YES":"NO")<<"\\n";}`), cpp(`string s;cin>>s;int q;cin>>q;while(q--){int l,r;cin>>l>>r;bool ok=(r-l)%2==0;for(int i=l-1,j=r-1;i<j&&ok;++i,--j)if(s[i]!=s[j])ok=false;cout<<(ok?"YES":"NO")<<"\\n";}`)],
  },
  "ds-trie-prefix-count-with-deletes": {
    solution: cpp(`int q;cin>>q;vector<array<int,26>>nx(1);nx[0].fill(0);vector<int>cnt(1,0);string out;while(q--){string op,w;cin>>op>>w;int v=0;if(op=="count"){bool ok=true;for(char c:w){int k=c-'a';if(!nx[v][k]){ok=false;break;}v=nx[v][k];}out+=to_string(ok?cnt[v]:0);out+='\\n';continue;}int d=op=="add"?1:-1;for(char c:w){int k=c-'a';if(!nx[v][k]){nx[v][k]=nx.size();nx.push_back(array<int,26>());nx.back().fill(0);cnt.push_back(0);}v=nx[v][k];cnt[v]+=d;}}cout<<out;`),
    // Counting only the words equal to p ignores longer words that start with it; removing a word without lowering the counts along its path keeps it alive for every prefix.
    wrong: [cpp(`int q;cin>>q;map<string,int>m;while(q--){string op,w;cin>>op>>w;if(op=="add")m[w]++;else if(op=="remove")m[w]--;else cout<<m[w]<<"\\n";}`), cpp(`int q;cin>>q;vector<array<int,26>>nx(1);nx[0].fill(0);vector<int>cnt(1,0);while(q--){string op,w;cin>>op>>w;int v=0;if(op=="count"){bool ok=true;for(char c:w){int k=c-'a';if(!nx[v][k]){ok=false;break;}v=nx[v][k];}cout<<(ok?cnt[v]:0)<<"\\n";continue;}if(op=="remove")continue;for(char c:w){int k=c-'a';if(!nx[v][k]){nx[v][k]=nx.size();nx.push_back(array<int,26>());nx.back().fill(0);cnt.push_back(0);}v=nx[v][k];cnt[v]++;}}`)],
  },
  "geo-min-area-axis-rectangle": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);set<pair<long long,long long>>s;for(auto&q:p){cin>>q.first>>q.second;s.insert(q);}long long best=LLONG_MAX;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){if(p[i].first==p[j].first||p[i].second==p[j].second)continue;long long area=llabs(p[i].first-p[j].first)*llabs(p[i].second-p[j].second);if(area>=best)continue;if(s.count(make_pair(p[i].first,p[j].second))&&s.count(make_pair(p[j].first,p[i].second)))best=area;}cout<<(best==LLONG_MAX?0:best)<<"\\n";`),
    // Treating two points on one line as a diagonal finds rectangles of zero area; looking for the largest rectangle answers the opposite question.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);set<pair<long long,long long>>s;for(auto&q:p){cin>>q.first>>q.second;s.insert(q);}long long best=LLONG_MAX;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){long long area=llabs(p[i].first-p[j].first)*llabs(p[i].second-p[j].second);if(s.count(make_pair(p[i].first,p[j].second))&&s.count(make_pair(p[j].first,p[i].second)))best=min(best,area);}cout<<(best==LLONG_MAX?0:best)<<"\\n";`), cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);set<pair<long long,long long>>s;for(auto&q:p){cin>>q.first>>q.second;s.insert(q);}long long best=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){if(p[i].first==p[j].first||p[i].second==p[j].second)continue;long long area=llabs(p[i].first-p[j].first)*llabs(p[i].second-p[j].second);if(s.count(make_pair(p[i].first,p[j].second))&&s.count(make_pair(p[j].first,p[i].second)))best=max(best,area);}cout<<best<<"\\n";`)],
  },
  "dp-count-palindromic-subsequences": {
    solution: cpp(`string s;cin>>s;int n=s.size();const long long M=1000000007;vector<vector<long long>>d(n+1,vector<long long>(n+1,0));for(int i=n-1;i>=0;--i){d[i][i]=1;for(int j=i+1;j<n;++j){long long in=(i+1<=j-1)?d[i+1][j-1]:0;d[i][j]=(d[i+1][j]+d[i][j-1]-in+M)%M;if(s[i]==s[j])d[i][j]=(d[i][j]+in+1)%M;}}cout<<d[0][n-1]<<"\\n";`),
    // Adding the two smaller ranges without subtracting their overlap counts the middle subsequences twice; counting palindromic substrings answers a different question.
    wrong: [cpp(`string s;cin>>s;int n=s.size();const long long M=1000000007;vector<vector<long long>>d(n+1,vector<long long>(n+1,0));for(int i=n-1;i>=0;--i){d[i][i]=1;for(int j=i+1;j<n;++j){long long in=(i+1<=j-1)?d[i+1][j-1]:0;d[i][j]=(d[i+1][j]+d[i][j-1])%M;if(s[i]==s[j])d[i][j]=(d[i][j]+in+1)%M;}}cout<<d[0][n-1]<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();long long c=0;for(int i=0;i<n;++i)for(int j=i;j<n;++j){bool p=true;for(int a=i,b=j;a<b;++a,--b)if(s[a]!=s[b])p=false;if(p)c++;}cout<<c%1000000007<<"\\n";`)],
  },
  "math-count-pythagorean-triples": {
    solution: cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long c=0;for(long long m=2;m*m+1<=n;++m)for(long long k=(m%2?2:1);k<m&&m*m+k*k<=n;k+=2)if(__gcd(m,k)==1)c+=n/(m*m+k*k);cout<<c<<"\\n";}`),
    // Counting only the primitive triples misses their multiples such as (6, 8, 10); dropping the parity rule counts some triples twice.
    wrong: [cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long c=0;for(long long m=2;m*m+1<=n;++m)for(long long k=(m%2?2:1);k<m&&m*m+k*k<=n;k+=2)if(__gcd(m,k)==1)c++;cout<<c<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long n;cin>>n;long long c=0;for(long long m=2;m*m+1<=n;++m)for(long long k=1;k<m&&m*m+k*k<=n;++k)if(__gcd(m,k)==1)c+=n/(m*m+k*k);cout<<c<<"\\n";}`)],
  },
  "graph-offline-reverse-dsu-components": {
    solution: cpp(`int n,m,q;cin>>n>>m>>q;vector<int>a(m+1),b(m+1);for(int i=1;i<=m;++i)cin>>a[i]>>b[i];vector<int>ord(q);vector<bool>gone(m+1,false);for(auto&x:ord){cin>>x;gone[x]=true;}vector<int>p(n+1);iota(p.begin(),p.end(),0);auto f=[&](int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;};int comp=n;auto join=[&](int x,int y){x=f(x);y=f(y);if(x!=y){p[x]=y;comp--;}};for(int i=1;i<=m;++i)if(!gone[i])join(a[i],b[i]);vector<int>res(q);for(int i=q-1;i>=0;--i){res[i]=comp;join(a[ord[i]],b[ord[i]]);}string out;for(int i=0;i<q;++i){out+=to_string(res[i]);out+=(i+1==q?'\\n':' ');}cout<<out;`),
    // Recording the count after adding a road back instead of before shifts every answer by one closure.
    wrong: [cpp(`int n,m,q;cin>>n>>m>>q;vector<int>a(m+1),b(m+1);for(int i=1;i<=m;++i)cin>>a[i]>>b[i];vector<int>ord(q);vector<bool>gone(m+1,false);for(auto&x:ord){cin>>x;gone[x]=true;}vector<int>p(n+1);iota(p.begin(),p.end(),0);function<int(int)>f=[&](int x){return p[x]==x?x:p[x]=f(p[x]);};int comp=n;auto join=[&](int x,int y){x=f(x);y=f(y);if(x!=y){p[x]=y;comp--;}};for(int i=1;i<=m;++i)if(!gone[i])join(a[i],b[i]);vector<int>res(q);for(int i=q-1;i>=0;--i){join(a[ord[i]],b[ord[i]]);res[i]=comp;}for(int i=0;i<q;++i)cout<<res[i]<<(i+1==q?"\\n":" ");`)],
  },
  "graph-min-edge-reversals": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,int>>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(make_pair(b,0));g[b].push_back(make_pair(a,1));}vector<int>d(n+1,INT_MAX);deque<int>dq;d[1]=0;dq.push_back(1);while(!dq.empty()){int v=dq.front();dq.pop_front();for(auto [u,w]:g[v])if(d[v]+w<d[u]){d[u]=d[v]+w;if(w)dq.push_back(u);else dq.push_front(u);}}cout<<(d[n]==INT_MAX?-1:d[n])<<"\\n";`),
    // Counting the roads on the shortest route in steps ignores which of them already point the right way; treating every road as two-way answers 0 whenever n is reachable at all.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,int>>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(make_pair(b,0));g[b].push_back(make_pair(a,1));}vector<int>d(n+1,-1),q{1};d[1]=0;int rev=0;vector<int>rv(n+1,0);for(size_t i=0;i<q.size();++i){int v=q[i];for(auto [u,w]:g[v])if(d[u]<0){d[u]=d[v]+1;rv[u]=rv[v]+w;q.push_back(u);}}cout<<(d[n]<0?-1:rv[n])<<"\\n";(void)rev;`), cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n+1);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>d(n+1,-1),q{1};d[1]=0;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(d[u]<0){d[u]=0;q.push_back(u);}cout<<d[n]<<"\\n";`)],
  },
  "geo-rectangles-containing-points": {
    solution: cpp(`int n,q;cin>>n>>q;vector<array<long long,4>>R(n);vector<long long>ys;for(auto&r:R){cin>>r[0]>>r[1]>>r[2]>>r[3];ys.push_back(r[1]);ys.push_back(r[3]);}vector<array<long long,3>>Q(q);for(int i=0;i<q;++i){cin>>Q[i][0]>>Q[i][1];Q[i][2]=i;ys.push_back(Q[i][1]);}sort(ys.begin(),ys.end());ys.erase(unique(ys.begin(),ys.end()),ys.end());int K=ys.size();auto id=[&](long long y){return int(lower_bound(ys.begin(),ys.end(),y)-ys.begin())+1;};vector<long long>bit(K+2,0);auto add=[&](int i,long long v){for(;i<=K+1;i+=i&-i)bit[i]+=v;};auto get=[&](int i){long long s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};vector<array<long long,4>>ev;for(auto&r:R){ev.push_back({r[0],0,id(r[1]),id(r[3])});ev.push_back({r[2],2,id(r[1]),id(r[3])});}for(auto&p:Q)ev.push_back({p[0],1,id(p[1]),p[2]*1});sort(ev.begin(),ev.end());vector<long long>ans(q);for(auto&e:ev){if(e[1]==0){add(e[2],1);add(e[3]+1,-1);}else if(e[1]==2){add(e[2],-1);add(e[3]+1,1);}else ans[e[3]]=get(e[2]);}string out;for(auto v:ans){out+=to_string(v);out+='\\n';}cout<<out;`),
    // Removing a rectangle at its right edge before the points on that edge are counted loses the border; checking only the x range ignores y.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<array<long long,4>>R(n);vector<long long>ys;for(auto&r:R){cin>>r[0]>>r[1]>>r[2]>>r[3];ys.push_back(r[1]);ys.push_back(r[3]);}vector<array<long long,3>>Q(q);for(int i=0;i<q;++i){cin>>Q[i][0]>>Q[i][1];Q[i][2]=i;ys.push_back(Q[i][1]);}sort(ys.begin(),ys.end());ys.erase(unique(ys.begin(),ys.end()),ys.end());int K=ys.size();auto id=[&](long long y){return int(lower_bound(ys.begin(),ys.end(),y)-ys.begin())+1;};vector<long long>bit(K+2,0);auto add=[&](int i,long long v){for(;i<=K+1;i+=i&-i)bit[i]+=v;};auto get=[&](int i){long long s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};vector<array<long long,4>>ev;for(auto&r:R){ev.push_back({r[0],0,id(r[1]),id(r[3])});ev.push_back({r[2],1,id(r[1]),id(r[3])});}for(auto&p:Q)ev.push_back({p[0],2,id(p[1]),p[2]*1});sort(ev.begin(),ev.end());vector<long long>ans(q);for(auto&e:ev){if(e[1]==0){add(e[2],1);add(e[3]+1,-1);}else if(e[1]==1){add(e[2],-1);add(e[3]+1,1);}else ans[e[3]]=get(e[2]);}for(auto v:ans)cout<<v<<"\\n";`), cpp(`int n,q;cin>>n>>q;vector<array<long long,4>>R(n);for(auto&r:R)cin>>r[0]>>r[1]>>r[2]>>r[3];while(q--){long long x,y;cin>>x>>y;int c=0;for(auto&r:R)if(r[0]<=x&&x<=r[2])c++;cout<<c<<"\\n";(void)y;}`)],
  },
  "math-count-k-distinct-prime-factors": {
    solution: cpp(`const int N=1000000;vector<int>w(N+1,0);for(int i=2;i<=N;++i)if(w[i]==0)for(int j=i;j<=N;j+=i)w[j]++;vector<vector<int>>pre(11,vector<int>(N+1,0));for(int i=1;i<=N;++i)for(int k=0;k<=10;++k)pre[k][i]=pre[k][i-1]+(w[i]==k);int t;cin>>t;string out;while(t--){int l,r,k;cin>>l>>r>>k;out+=to_string(pre[k][r]-pre[k][l-1]);out+='\\n';}cout<<out;`),
    // Counting prime factors with repetition treats 4 = 2 · 2 as having two; giving 1 one prime divisor shifts its count.
    wrong: [cpp(`const int N=1000000;vector<int>w(N+1,0),sp(N+1,0);for(int i=2;i<=N;++i)if(!sp[i])for(int j=i;j<=N;j+=i)if(!sp[j])sp[j]=i;for(int i=2;i<=N;++i)w[i]=w[i/sp[i]]+1;vector<vector<int>>pre(11,vector<int>(N+1,0));for(int i=1;i<=N;++i)for(int k=0;k<=10;++k)pre[k][i]=pre[k][i-1]+(w[i]==k);int t;cin>>t;while(t--){int l,r,k;cin>>l>>r>>k;cout<<pre[k][r]-pre[k][l-1]<<"\\n";}`), cpp(`const int N=1000000;vector<int>w(N+1,0);w[1]=1;for(int i=2;i<=N;++i)if(w[i]==0)for(int j=i;j<=N;j+=i)w[j]++;vector<vector<int>>pre(11,vector<int>(N+1,0));for(int i=1;i<=N;++i)for(int k=0;k<=10;++k)pre[k][i]=pre[k][i-1]+(w[i]==k);int t;cin>>t;while(t--){int l,r,k;cin>>l>>r>>k;cout<<pre[k][r]-pre[k][l-1]<<"\\n";}`)],
  },
  "ds-range-gcd-queries": {
    solution: cpp(`int n,q;cin>>n>>q;int LOG=1;while((1<<LOG)<=n)LOG++;vector<vector<long long>>sp(LOG,vector<long long>(n));for(auto&x:sp[0])cin>>x;for(int j=1;j<LOG;++j)for(int i=0;i+(1<<j)<=n;++i)sp[j][i]=__gcd(sp[j-1][i],sp[j-1][i+(1<<(j-1))]);string out;while(q--){int l,r;cin>>l>>r;l--;r--;int k=31-__builtin_clz(r-l+1);out+=to_string(__gcd(sp[k][l],sp[k][r-(1<<k)+1]));out+='\\n';}cout<<out;`),
    // Taking the GCD of the two ends only ignores everything in between; covering the range with a power of two that starts at l alone misses its tail.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int l,r;cin>>l>>r;cout<<__gcd(a[l-1],a[r-1])<<"\\n";}`), cpp(`int n,q;cin>>n>>q;int LOG=1;while((1<<LOG)<=n)LOG++;vector<vector<long long>>sp(LOG,vector<long long>(n));for(auto&x:sp[0])cin>>x;for(int j=1;j<LOG;++j)for(int i=0;i+(1<<j)<=n;++i)sp[j][i]=__gcd(sp[j-1][i],sp[j-1][i+(1<<(j-1))]);while(q--){int l,r;cin>>l>>r;l--;r--;int k=31-__builtin_clz(r-l+1);cout<<sp[k][l]<<"\\n";}`)],
  },
  "bt-n-queens-blocked-cells": {
    solution: cpp(`int n;cin>>n;vector<string>g(n);for(auto&r:g)cin>>r;vector<int>freeMask(n,0);for(int i=0;i<n;++i)for(int j=0;j<n;++j)if(g[i][j]=='.')freeMask[i]|=1<<j;long long c=0;int full=(1<<n)-1;function<void(int,int,int,int)>go=[&](int row,int cols,int d1,int d2){if(row==n){c++;return;}int avail=full&~(cols|d1|d2)&freeMask[row];while(avail){int b=avail&-avail;avail-=b;go(row+1,cols|b,((d1|b)<<1)&full,(d2|b)>>1);}};go(0,0,0,0);cout<<c<<"\\n";`),
    // Forgetting one of the two diagonals lets queens attack each other; ignoring the blocked cells counts placements on them.
    wrong: [cpp(`int n;cin>>n;vector<string>g(n);for(auto&r:g)cin>>r;vector<int>freeMask(n,0);for(int i=0;i<n;++i)for(int j=0;j<n;++j)if(g[i][j]=='.')freeMask[i]|=1<<j;long long c=0;int full=(1<<n)-1;function<void(int,int,int)>go=[&](int row,int cols,int d1){if(row==n){c++;return;}int avail=full&~(cols|d1)&freeMask[row];while(avail){int b=avail&-avail;avail-=b;go(row+1,cols|b,((d1|b)<<1)&full);}};go(0,0,0);cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<string>g(n);for(auto&r:g)cin>>r;long long c=0;int full=(1<<n)-1;function<void(int,int,int,int)>go=[&](int row,int cols,int d1,int d2){if(row==n){c++;return;}int avail=full&~(cols|d1|d2);while(avail){int b=avail&-avail;avail-=b;go(row+1,cols|b,((d1|b)<<1)&full,(d2|b)>>1);}};go(0,0,0,0);cout<<c<<"\\n";`)],
  },
  "tree-weighted-min-vertex-cover": {
    solution: cpp(`int n;cin>>n;vector<long long>w(n+1);for(int i=1;i<=n;++i)cin>>w[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<long long>in(n+1),out(n+1,0);for(int v=1;v<=n;++v)in[v]=w[v];for(int i=n-1;i>0;--i){int v=q[i],p=par[v];in[p]+=min(in[v],out[v]);out[p]+=in[v];}cout<<min(in[1],out[1])<<"\\n";`),
    // Counting vertices instead of adding prices finds the smallest cover, not the cheapest; taking the cheaper end of every edge on its own can pay for more than needed.
    wrong: [cpp(`int n;cin>>n;vector<long long>w(n+1);for(int i=1;i<=n;++i)cin>>w[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<long long>in(n+1,1),out(n+1,0);for(int i=n-1;i>0;--i){int v=q[i],p=par[v];in[p]+=min(in[v],out[v]);out[p]+=in[v];}vector<char>take(n+1,0);for(int i=0;i<n;++i){int v=q[i];bool parentTaken=par[v]>0&&take[par[v]];take[v]=parentTaken?(in[v]<=out[v]):(par[v]<0?in[v]<=out[v]:1);}long long s=0;for(int v=1;v<=n;++v)if(take[v])s+=w[v];cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<long long>w(n+1);for(int i=1;i<=n;++i)cin>>w[i];vector<char>take(n+1,0);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;if(take[a]||take[b])continue;if(w[a]<=w[b])take[a]=1;else take[b]=1;}long long s=0;for(int v=1;v<=n;++v)if(take[v])s+=w[v];cout<<s<<"\\n";`)],
  },
  "adv-bitset-subset-sum": {
    solution: cpp(`int n,q;cin>>n>>q;static bitset<1000001>b;b[0]=1;for(int i=0;i<n;++i){int w;cin>>w;b|=b<<w;}string out;for(int i=0;i<q;++i){int x;cin>>x;if(i)out+=' ';out+=(b[x]?"YES":"NO");}out+='\\n';cout<<out;`),
    // Shifting the same bitset by w again and again lets an item be used many times; adding the largest items that fit is a greedy guess, not a proof.
    wrong: [cpp(`int n,q;cin>>n>>q;static bitset<1000001>b;b[0]=1;for(int i=0;i<n;++i){int w;cin>>w;for(int k=0;k<3;++k)b|=b<<w;}for(int i=0;i<q;++i){int x;cin>>x;cout<<(i?" ":"")<<(b[x]?"YES":"NO");}cout<<"\\n";`), cpp(`int n,q;cin>>n>>q;vector<int>w(n);for(auto&x:w)cin>>x;sort(w.rbegin(),w.rend());for(int i=0;i<q;++i){int x;cin>>x;long long left=x;for(int v:w)if(v<=left)left-=v;cout<<(i?" ":"")<<(left==0?"YES":"NO");}cout<<"\\n";`)],
  },
  "graph-prim-dense-mst": {
    solution: cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];vector<long long>d(n,LLONG_MAX);vector<char>in(n,0);d[0]=0;long long tot=0;for(int it=0;it<n;++it){int v=-1;for(int i=0;i<n;++i)if(!in[i]&&(v<0||d[i]<d[v]))v=i;in[v]=1;tot+=d[v];for(int i=0;i<n;++i)if(!in[i]){long long dx=x[i]-x[v],dy=y[i]-y[v];long long c=dx*dx+dy*dy;if(c<d[i])d[i]=c;}}cout<<tot<<"\\n";`),
    // Linking every town to its own nearest neighbour can leave separate clusters or pay for the same link twice.
    wrong: [cpp(`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];long long tot=0;for(int i=0;i<n;++i){long long b=LLONG_MAX;for(int j=0;j<n;++j)if(j!=i){long long dx=x[i]-x[j],dy=y[i]-y[j];b=min(b,dx*dx+dy*dy);}if(n>1)tot+=b;}cout<<tot<<"\\n";`)],
  },
  "math-linear-diophantine-nonneg-count": {
    solution: cpp(`auto eg=[](long long a,long long b,long long&x,long long&y){long long x0=1,y0=0,x1=0,y1=1;while(b){long long q=a/b;long long t=a-q*b;a=b;b=t;t=x0-q*x1;x0=x1;x1=t;t=y0-q*y1;y0=y1;y1=t;}x=x0;y=y0;return a;};int t;cin>>t;string out;while(t--){long long a,b,c;cin>>a>>b>>c;long long x,y;long long g=eg(a,b,x,y);long long res=0;if(c%g==0){long long A=a/g,B=b/g;__int128 X=(__int128)x*(c/g);__int128 Y=(__int128)y*(c/g);__int128 lo,hi;auto fl=[](__int128 p,__int128 q){__int128 r=p/q;if((p%q!=0)&&((p<0)!=(q<0)))r--;return r;};auto ce=[&](__int128 p,__int128 q){return -fl(-p,q);};lo=ce(-X,B);hi=fl(Y,A);if(hi>=lo)res=(long long)(hi-lo+1);}out+=to_string(res);out+='\\n';}cout<<out;`),
    // Skipping the divisibility check by GCD(a, b) invents solutions that do not exist; counting all x from 0 to c / a ignores whether y comes out whole.
    wrong: [cpp(`int t;cin>>t;while(t--){long long a,b,c;cin>>a>>b>>c;long long g=__gcd(a,b);long long A=a/g,B=b/g;(void)A;(void)B;cout<<(c/(a/g*b))+1<<"\\n";}`), cpp(`int t;cin>>t;while(t--){long long a,b,c;cin>>a>>b>>c;cout<<c/a+1<<"\\n";}`)],
  },
  "dp-matrix-chain-order": {
    solution: cpp(`int n;cin>>n;vector<long long>d(n+1);for(auto&x:d)cin>>x;vector<vector<long long>>f(n,vector<long long>(n,0));for(int len=2;len<=n;++len)for(int i=0;i+len-1<n;++i){int j=i+len-1;long long b=LLONG_MAX;for(int k=i;k<j;++k)b=min(b,f[i][k]+f[k+1][j]+d[i]*d[k+1]*d[j+1]);f[i][j]=b;}cout<<f[0][n-1]<<"\\n";`),
    // Multiplying from left to right is just one bracketing; leaving out the last split point of every range misses some orders.
    wrong: [cpp(`int n;cin>>n;vector<long long>d(n+1);for(auto&x:d)cin>>x;long long s=0;for(int i=1;i<n;++i)s+=d[0]*d[i]*d[i+1];cout<<s<<"\\n";`), cpp(`int n;cin>>n;vector<long long>d(n+1);for(auto&x:d)cin>>x;vector<vector<long long>>f(n,vector<long long>(n,0));for(int len=2;len<=n;++len)for(int i=0;i+len-1<n;++i){int j=i+len-1;long long b=LLONG_MAX;for(int k=i;k<j-1||k==i;++k)b=min(b,f[i][k]+f[k+1][j]+d[i]*d[k+1]*d[j+1]);f[i][j]=b;}cout<<f[0][n-1]<<"\\n";`)],
  },
  "dp-knapsack-small-values": {
    solution: cpp(`int n;long long W;cin>>n>>W;vector<long long>w(n);vector<int>v(n);int S=0;for(int i=0;i<n;++i){cin>>w[i]>>v[i];S+=v[i];}const long long INF=LLONG_MAX/4;vector<long long>d(S+1,INF);d[0]=0;for(int i=0;i<n;++i)for(int s=S;s>=v[i];--s)if(d[s-v[i]]+w[i]<d[s])d[s]=d[s-v[i]]+w[i];int best=0;for(int s=0;s<=S;++s)if(d[s]<=W)best=s;cout<<best<<"\\n";`),
    // Running the value loop upwards lets an item be taken twice; filling by the best value per unit weight leaves room a better pair would use.
    wrong: [cpp(`int n;long long W;cin>>n>>W;vector<long long>w(n);vector<int>v(n);int S=0;for(int i=0;i<n;++i){cin>>w[i]>>v[i];S+=v[i];}const long long INF=LLONG_MAX/4;vector<long long>d(2*S+1,INF);d[0]=0;for(int i=0;i<n;++i)for(int s=v[i];s<=2*S;++s)if(d[s-v[i]]+w[i]<d[s])d[s]=d[s-v[i]]+w[i];int best=0;for(int s=0;s<=2*S;++s)if(d[s]<=W)best=s;cout<<best<<"\\n";`), cpp(`int n;long long W;cin>>n>>W;vector<long long>w(n);vector<int>v(n);for(int i=0;i<n;++i)cin>>w[i]>>v[i];vector<int>id(n);iota(id.begin(),id.end(),0);sort(id.begin(),id.end(),[&](int a,int b){return (long double)v[a]/w[a]>(long double)v[b]/w[b];});long long left=W;int s=0;for(int i:id)if(w[i]<=left){left-=w[i];s+=v[i];}cout<<s<<"\\n";`)],
  },
  "geo-convex-hull-vertices": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end());auto cr=[](pair<long long,long long>o,pair<long long,long long>a,pair<long long,long long>b){return (__int128)(a.first-o.first)*(b.second-o.second)-(__int128)(a.second-o.second)*(b.first-o.first);};vector<pair<long long,long long>>h;if(n==1)h=p;else{vector<pair<long long,long long>>st(2*n);int k=0;for(int i=0;i<n;++i){while(k>=2&&cr(st[k-2],st[k-1],p[i])<=0)k--;st[k++]=p[i];}for(int i=n-2,t=k+1;i>=0;--i){while(k>=t&&cr(st[k-2],st[k-1],p[i])<=0)k--;st[k++]=p[i];}st.resize(k-1);h=st;}int s=0;for(size_t i=1;i<h.size();++i)if(h[i].second<h[s].second||(h[i].second==h[s].second&&h[i].first<h[s].first))s=i;cout<<h.size()<<"\\n";for(size_t i=0;i<h.size();++i){auto q=h[(s+i)%h.size()];cout<<q.first<<" "<<q.second<<"\\n";}`),
    // Keeping points that lie on a side counts them as corners; starting from the leftmost point instead of the lowest one begins the list in the wrong place.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end());auto cr=[](pair<long long,long long>o,pair<long long,long long>a,pair<long long,long long>b){return (__int128)(a.first-o.first)*(b.second-o.second)-(__int128)(a.second-o.second)*(b.first-o.first);};vector<pair<long long,long long>>h;if(n==1)h=p;else{vector<pair<long long,long long>>st(2*n);int k=0;for(int i=0;i<n;++i){while(k>=2&&cr(st[k-2],st[k-1],p[i])<0)k--;st[k++]=p[i];}for(int i=n-2,t=k+1;i>=0;--i){while(k>=t&&cr(st[k-2],st[k-1],p[i])<0)k--;st[k++]=p[i];}st.resize(k-1);h=st;}int s=0;for(size_t i=1;i<h.size();++i)if(h[i].second<h[s].second||(h[i].second==h[s].second&&h[i].first<h[s].first))s=i;cout<<h.size()<<"\\n";for(size_t i=0;i<h.size();++i){auto q=h[(s+i)%h.size()];cout<<q.first<<" "<<q.second<<"\\n";}`), cpp(`int n;cin>>n;vector<pair<long long,long long>>p(n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end());auto cr=[](pair<long long,long long>o,pair<long long,long long>a,pair<long long,long long>b){return (__int128)(a.first-o.first)*(b.second-o.second)-(__int128)(a.second-o.second)*(b.first-o.first);};vector<pair<long long,long long>>h;if(n==1)h=p;else{vector<pair<long long,long long>>st(2*n);int k=0;for(int i=0;i<n;++i){while(k>=2&&cr(st[k-2],st[k-1],p[i])<=0)k--;st[k++]=p[i];}for(int i=n-2,t=k+1;i>=0;--i){while(k>=t&&cr(st[k-2],st[k-1],p[i])<=0)k--;st[k++]=p[i];}st.resize(k-1);h=st;}cout<<h.size()<<"\\n";for(auto&q:h)cout<<q.first<<" "<<q.second<<"\\n";`)],
  },
  "geo-count-segment-intersections": {
    solution: cpp(`int n;cin>>n;vector<array<long long,4>>s(n);for(auto&a:s)cin>>a[0]>>a[1]>>a[2]>>a[3];auto cr=[](long long ax,long long ay,long long bx,long long by,long long cx,long long cy){__int128 v=(__int128)(bx-ax)*(cy-ay)-(__int128)(by-ay)*(cx-ax);return (v>0)-(v<0);};auto on=[](long long ax,long long ay,long long bx,long long by,long long px,long long py){return min(ax,bx)<=px&&px<=max(ax,bx)&&min(ay,by)<=py&&py<=max(ay,by);};long long c=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){auto&A=s[i];auto&B=s[j];int d1=cr(A[0],A[1],A[2],A[3],B[0],B[1]),d2=cr(A[0],A[1],A[2],A[3],B[2],B[3]),d3=cr(B[0],B[1],B[2],B[3],A[0],A[1]),d4=cr(B[0],B[1],B[2],B[3],A[2],A[3]);bool hit=false;if(d1*d2<0&&d3*d4<0)hit=true;else if(d1==0&&on(A[0],A[1],A[2],A[3],B[0],B[1]))hit=true;else if(d2==0&&on(A[0],A[1],A[2],A[3],B[2],B[3]))hit=true;else if(d3==0&&on(B[0],B[1],B[2],B[3],A[0],A[1]))hit=true;else if(d4==0&&on(B[0],B[1],B[2],B[3],A[2],A[3]))hit=true;if(hit)c++;}cout<<c<<"\\n";`),
    // Accepting only proper crossings ignores touching ends and overlaps; comparing bounding boxes alone counts segments whose boxes overlap but which never meet.
    wrong: [cpp(`int n;cin>>n;vector<array<long long,4>>s(n);for(auto&a:s)cin>>a[0]>>a[1]>>a[2]>>a[3];auto cr=[](long long ax,long long ay,long long bx,long long by,long long cx,long long cy){__int128 v=(__int128)(bx-ax)*(cy-ay)-(__int128)(by-ay)*(cx-ax);return (v>0)-(v<0);};long long c=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){auto&A=s[i];auto&B=s[j];int d1=cr(A[0],A[1],A[2],A[3],B[0],B[1]),d2=cr(A[0],A[1],A[2],A[3],B[2],B[3]),d3=cr(B[0],B[1],B[2],B[3],A[0],A[1]),d4=cr(B[0],B[1],B[2],B[3],A[2],A[3]);if(d1*d2<0&&d3*d4<0)c++;}cout<<c<<"\\n";`), cpp(`int n;cin>>n;vector<array<long long,4>>s(n);for(auto&a:s)cin>>a[0]>>a[1]>>a[2]>>a[3];long long c=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){auto&A=s[i];auto&B=s[j];if(max(min(A[0],A[2]),min(B[0],B[2]))<=min(max(A[0],A[2]),max(B[0],B[2]))&&max(min(A[1],A[3]),min(B[1],B[3]))<=min(max(A[1],A[3]),max(B[1],B[3])))c++;}cout<<c<<"\\n";`)],
  },
  "ds-sum-subarray-minimums": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;const long long M=1000000007;vector<int>L(n),R(n);vector<int>st;for(int i=0;i<n;++i){while(!st.empty()&&a[st.back()]>=a[i])st.pop_back();L[i]=st.empty()?-1:st.back();st.push_back(i);}st.clear();for(int i=n-1;i>=0;--i){while(!st.empty()&&a[st.back()]>a[i])st.pop_back();R[i]=st.empty()?n:st.back();st.push_back(i);}long long s=0;for(int i=0;i<n;++i)s=(s+a[i]%M*((long long)(i-L[i])*(R[i]-i)%M))%M;cout<<s<<"\\n";`),
    // Using strict comparisons on both sides counts a block whose minimum appears twice once for each copy.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;const long long M=1000000007;vector<int>L(n),R(n);vector<int>st;for(int i=0;i<n;++i){while(!st.empty()&&a[st.back()]>a[i])st.pop_back();L[i]=st.empty()?-1:st.back();st.push_back(i);}st.clear();for(int i=n-1;i>=0;--i){while(!st.empty()&&a[st.back()]>a[i])st.pop_back();R[i]=st.empty()?n:st.back();st.push_back(i);}long long s=0;for(int i=0;i<n;++i)s=(s+a[i]%M*((long long)(i-L[i])*(R[i]-i)%M))%M;cout<<s<<"\\n";`)],
  },
  "graph-count-topological-orders": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>pred(n,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;pred[b-1]|=1<<(a-1);}vector<unsigned long long>d(1<<n,0);d[0]=1;for(int mask=0;mask<(1<<n);++mask){if(!d[mask])continue;for(int v=0;v<n;++v)if(!(mask>>v&1)&&(pred[v]&mask)==pred[v])d[mask|1<<v]+=d[mask];}cout<<d[(1<<n)-1]<<"\\n";`),
    // Multiplying the factorials of the levels of a layered order ignores that jobs from different levels can interleave.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<int>indeg(n,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a-1].push_back(b-1);indeg[b-1]++;}vector<int>cur;for(int v=0;v<n;++v)if(!indeg[v])cur.push_back(v);unsigned long long ans=1;while(!cur.empty()){for(size_t i=2;i<=cur.size();++i)ans*=i;vector<int>nx;for(int v:cur)for(int u:g[v])if(--indeg[u]==0)nx.push_back(u);cur=nx;}cout<<ans<<"\\n";`)],
  },
  "tree-pairs-at-distance-exactly-k": {
    solution: cpp(`int n,k;cin>>n>>k;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<vector<int>>d(n+1,vector<int>(k+1,0));for(int v=1;v<=n;++v)d[v][0]=1;long long ans=0;for(int i=n-1;i>=0;--i){int v=q[i];int p=par[v];if(p<0)continue;for(int a=0;a<k;++a)ans+=(long long)d[p][a]*d[v][k-1-a];for(int a=0;a<k;++a)d[p][a+1]+=d[v][a];}cout<<ans<<"\\n";`),
    // Counting ordered pairs doubles the answer; counting pairs at most k apart answers a different question.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<vector<int>>d(n+1,vector<int>(k+1,0));for(int v=1;v<=n;++v)d[v][0]=1;long long ans=0;for(int i=n-1;i>=0;--i){int v=q[i];int p=par[v];if(p<0)continue;for(int a=0;a<k;++a)ans+=(long long)d[p][a]*d[v][k-1-a];for(int a=0;a<k;++a)d[p][a+1]+=d[v][a];}cout<<2*ans<<"\\n";`), cpp(`int n,k;cin>>n>>k;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<vector<int>>d(n+1,vector<int>(k+1,0));for(int v=1;v<=n;++v)d[v][0]=1;long long ans=0;for(int i=n-1;i>=0;--i){int v=q[i];int p=par[v];if(p<0)continue;for(int a=0;a<k;++a)for(int b=0;a+b+1<=k;++b)ans+=(long long)d[p][a]*d[v][b];for(int a=0;a<k;++a)d[p][a+1]+=d[v][a];}cout<<ans<<"\\n";`)],
  },
  "tree-subtree-max-with-updates": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>tin(n+1),tout(n+1),par(n+1,0),it(n+1,0);int timer=0;vector<int>st{1};par[1]=-1;tin[1]=timer++;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(u==par[v])continue;par[u]=v;tin[u]=timer++;st.push_back(u);}else{tout[v]=timer-1;st.pop_back();}}int sz=1;while(sz<n)sz<<=1;vector<long long>t(2*sz,LLONG_MIN);for(int v=1;v<=n;++v)t[sz+tin[v]]=val[v];for(int i=sz-1;i>0;--i)t[i]=max(t[2*i],t[2*i+1]);string out;while(q--){int k;cin>>k;if(k==1){int v;long long x;cin>>v>>x;int i=sz+tin[v];t[i]=x;for(i>>=1;i;i>>=1)t[i]=max(t[2*i],t[2*i+1]);}else{int v;cin>>v;int l=tin[v]+sz,r=tout[v]+sz+1;long long res=LLONG_MIN;while(l<r){if(l&1)res=max(res,t[l++]);if(r&1)res=max(res,t[--r]);l>>=1;r>>=1;}out+=to_string(res);out+='\\n';}}cout<<out;`),
    // Taking the range one vertex too far reaches into a sibling's subtree; answering from maxima computed once ignores later changes.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>tin(n+1),tout(n+1),par(n+1,0),it(n+1,0);int timer=0;vector<int>st{1};par[1]=-1;tin[1]=timer++;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(u==par[v])continue;par[u]=v;tin[u]=timer++;st.push_back(u);}else{tout[v]=timer-1;st.pop_back();}}int sz=1;while(sz<n+1)sz<<=1;vector<long long>t(2*sz,LLONG_MIN);for(int v=1;v<=n;++v)t[sz+tin[v]]=val[v];for(int i=sz-1;i>0;--i)t[i]=max(t[2*i],t[2*i+1]);while(q--){int k;cin>>k;if(k==1){int v;long long x;cin>>v>>x;int i=sz+tin[v];t[i]=x;for(i>>=1;i;i>>=1)t[i]=max(t[2*i],t[2*i+1]);}else{int v;cin>>v;int l=tin[v]+sz,r=min(tout[v]+2,n)+sz;long long res=LLONG_MIN;while(l<r){if(l&1)res=max(res,t[l++]);if(r&1)res=max(res,t[--r]);l>>=1;r>>=1;}cout<<res<<"\\n";}}`), cpp(`int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),bq{1};par[1]=-1;for(size_t i=0;i<bq.size();++i)for(int u:g[bq[i]])if(u!=par[bq[i]]){par[u]=bq[i];bq.push_back(u);}vector<long long>mx(val);for(int i=n-1;i>0;--i){int v=bq[i];mx[par[v]]=max(mx[par[v]],mx[v]);}while(q--){int k;cin>>k;if(k==1){int v;long long x;cin>>v>>x;}else{int v;cin>>v;cout<<mx[v]<<"\\n";}}`)],
  },
  "ds-kth-zero-with-updates": {
    solution: cpp(`int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<int>a(n),t(2*sz,0);for(int i=0;i<n;++i){cin>>a[i];t[sz+i]=a[i]==0;}for(int i=sz-1;i>0;--i)t[i]=t[2*i]+t[2*i+1];string out;while(q--){int k;cin>>k;if(k==1){int i;cin>>i;i--;a[i]^=1;int p=sz+i;t[p]=a[i]==0;for(p>>=1;p;p>>=1)t[p]=t[2*p]+t[2*p+1];}else{int x;cin>>x;if(t[1]<x){out+="-1\\n";continue;}int p=1;while(p<sz){if(t[2*p]>=x)p=2*p;else{x-=t[2*p];p=2*p+1;}}out+=to_string(p-sz+1);out+='\\n';}}cout<<out;`),
    // Descending towards the k-th one instead of the k-th zero answers the mirrored question; skipping the check that enough zeros exist walks off into the padding.
    wrong: [cpp(`int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<int>a(n),t(2*sz,0);for(int i=0;i<n;++i){cin>>a[i];t[sz+i]=a[i]==1;}for(int i=sz-1;i>0;--i)t[i]=t[2*i]+t[2*i+1];while(q--){int k;cin>>k;if(k==1){int i;cin>>i;i--;a[i]^=1;int p=sz+i;t[p]=a[i]==1;for(p>>=1;p;p>>=1)t[p]=t[2*p]+t[2*p+1];}else{int x;cin>>x;if(t[1]<x){cout<<-1<<"\\n";continue;}int p=1;while(p<sz){if(t[2*p]>=x)p=2*p;else{x-=t[2*p];p=2*p+1;}}cout<<p-sz+1<<"\\n";}}`), cpp(`int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<int>a(n),t(2*sz,0);for(int i=0;i<n;++i){cin>>a[i];t[sz+i]=a[i]==0;}for(int i=sz-1;i>0;--i)t[i]=t[2*i]+t[2*i+1];while(q--){int k;cin>>k;if(k==1){int i;cin>>i;i--;a[i]^=1;int p=sz+i;t[p]=a[i]==0;for(p>>=1;p;p>>=1)t[p]=t[2*p]+t[2*p+1];}else{int x;cin>>x;int p=1;while(p<sz){if(t[2*p]>=x)p=2*p;else{x-=t[2*p];p=2*p+1;}}cout<<p-sz+1<<"\\n";}}`)],
  },
  "ds-max-xor-subarray": {
    solution: cpp(`int n;cin>>n;vector<array<int,2>>tr(1);tr[0][0]=tr[0][1]=0;auto ins=[&](int x){int v=0;for(int b=29;b>=0;--b){int c=x>>b&1;if(!tr[v][c]){tr[v][c]=tr.size();tr.push_back(array<int,2>());tr.back()[0]=tr.back()[1]=0;}v=tr[v][c];}};auto qry=[&](int x){int v=0,r=0;for(int b=29;b>=0;--b){int c=x>>b&1;if(tr[v][c^1]){r|=1<<b;v=tr[v][c^1];}else v=tr[v][c];}return r;};ins(0);int pre=0,best=0;for(int i=0;i<n;++i){int a;cin>>a;pre^=a;best=max(best,qry(pre));ins(pre);}cout<<best<<"\\n";`),
    // Pairing two array elements answers the largest XOR of two numbers, not of a block; the largest single element ignores longer blocks.
    wrong: [cpp(`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;int best=0;for(int i=0;i<n;++i){best=max(best,a[i]);for(int j=i+1;j<n&&j<i+3;++j)best=max(best,a[i]^a[j]);}cout<<best<<"\\n";`), cpp(`int n;cin>>n;int best=0;for(int i=0;i<n;++i){int a;cin>>a;best=max(best,a);}cout<<best<<"\\n";`)],
  },
  "dp-digits-no-adjacent-equal": {
    solution: cpp(`auto f=[](long long x)->long long{if(x<0)return 0;string s=to_string(x);int L=s.size();long long d[20][11][2][2];memset(d,-1,sizeof d);function<long long(int,int,int,int)>go=[&](int i,int prev,int tight,int started)->long long{if(i==L)return 1;long long&r=d[i][prev][tight][started];if(r>=0)return r;r=0;int lim=tight?s[i]-'0':9;for(int c=0;c<=lim;++c){int ns=started||c;if(ns&&started&&c==prev)continue;r+=go(i+1,ns?c:10,tight&&c==lim,ns);}return r;};return go(0,10,1,0);};int t;cin>>t;while(t--){long long a,b;cin>>a>>b;cout<<f(b)-f(a-1)<<"\\n";}`),
    // Treating leading zeros as real digits rejects numbers like 100 written as 0100 and accepts the wrong ones; subtracting the count up to a instead of a − 1 loses a itself.
    wrong: [cpp(`auto f=[](long long x)->long long{if(x<0)return 0;string s=to_string(x);s=string(19-s.size(),'0')+s;int L=s.size();long long d[20][11][2];memset(d,-1,sizeof d);function<long long(int,int,int)>go=[&](int i,int prev,int tight)->long long{if(i==L)return 1;long long&r=d[i][prev][tight];if(r>=0)return r;r=0;int lim=tight?s[i]-'0':9;for(int c=0;c<=lim;++c){if(c==prev)continue;r+=go(i+1,c,tight&&c==lim);}return r;};return go(0,10,1);};int t;cin>>t;while(t--){long long a,b;cin>>a>>b;cout<<f(b)-f(a-1)<<"\\n";}`), cpp(`auto f=[](long long x)->long long{if(x<0)return 0;string s=to_string(x);int L=s.size();long long d[20][11][2][2];memset(d,-1,sizeof d);function<long long(int,int,int,int)>go=[&](int i,int prev,int tight,int started)->long long{if(i==L)return 1;long long&r=d[i][prev][tight][started];if(r>=0)return r;r=0;int lim=tight?s[i]-'0':9;for(int c=0;c<=lim;++c){int ns=started||c;if(ns&&started&&c==prev)continue;r+=go(i+1,ns?c:10,tight&&c==lim,ns);}return r;};return go(0,10,1,0);};int t;cin>>t;while(t--){long long a,b;cin>>a>>b;cout<<f(b)-f(a)<<"\\n";}`)],
  },
  "math-lucas-binomial": {
    solution: cpp(`long long p;int t;cin>>p>>t;vector<long long>f(p),inv(p);f[0]=1;for(long long i=1;i<p;++i)f[i]=f[i-1]*i%p;auto pw=[&](long long b,long long e){long long r=1;b%=p;while(e){if(e&1)r=r*b%p;b=b*b%p;e>>=1;}return r;};inv[p-1]=pw(f[p-1],p-2);for(long long i=p-1;i>0;--i)inv[i-1]=inv[i]*i%p;string out;while(t--){long long n,k;cin>>n>>k;long long r=1;if(k>n)r=0;while(r&&(n||k)){long long a=n%p,b=k%p;if(b>a){r=0;break;}r=r*f[a]%p*inv[b]%p*inv[a-b]%p;n/=p;k/=p;}out+=to_string(r);out+='\\n';}cout<<out;`),
    // Using only the last base-p digits of n and k ignores the higher digits that Lucas' theorem multiplies in.
    wrong: [cpp(`long long p;int t;cin>>p>>t;vector<long long>f(p),inv(p);f[0]=1;for(long long i=1;i<p;++i)f[i]=f[i-1]*i%p;auto pw=[&](long long b,long long e){long long r=1;b%=p;while(e){if(e&1)r=r*b%p;b=b*b%p;e>>=1;}return r;};inv[p-1]=pw(f[p-1],p-2);for(long long i=p-1;i>0;--i)inv[i-1]=inv[i]*i%p;while(t--){long long n,k;cin>>n>>k;long long a=n%p,b=k%p;long long r=(k>n||b>a)?0:f[a]*inv[b]%p*inv[a-b]%p;cout<<r<<"\\n";}`)],
  },
  "math-staircase-nim": {
    solution: cpp(`int t;cin>>t;string out;while(t--){int n;cin>>n;long long x=0;for(int i=1;i<=n;++i){long long c;cin>>c;if(i%2==1)x^=c;}out+=(x?"FIRST\\n":"SECOND\\n");}cout<<out;`),
    // Taking the XOR over every step treats it as ordinary nim; using the even steps instead of the odd ones flips which coins matter.
    wrong: [cpp(`int t;cin>>t;while(t--){int n;cin>>n;long long x=0;for(int i=1;i<=n;++i){long long c;cin>>c;x^=c;}cout<<(x?"FIRST":"SECOND")<<"\\n";}`), cpp(`int t;cin>>t;while(t--){int n;cin>>n;long long x=0;for(int i=1;i<=n;++i){long long c;cin>>c;if(i%2==0)x^=c;}cout<<(x?"FIRST":"SECOND")<<"\\n";}`)],
  },
  "graph-dsu-parity-bipartite-online": {
    solution: cpp(`int n,m;cin>>n>>m;vector<int>p(n+1),par(n+1,0),rk(n+1,0);iota(p.begin(),p.end(),0);auto find=[&](int x,int&parity){parity=0;int r=x;while(p[r]!=r){parity^=par[r];r=p[r];}int cur=x,cp=parity;while(p[cur]!=cur){int nx=p[cur],np=cp^par[cur];p[cur]=r;par[cur]=cp;cur=nx;cp=np;}return r;};bool ok=true;string out;for(int i=0;i<m;++i){int a,b;cin>>a>>b;if(ok){int pa,pb;int ra=find(a,pa),rb=find(b,pb);if(ra==rb){if(pa==pb)ok=false;}else{if(rk[ra]<rk[rb]){swap(ra,rb);swap(pa,pb);}p[rb]=ra;par[rb]=pa^pb^1;if(rk[ra]==rk[rb])rk[ra]++;}}out+=(ok?'1':'0');}cout<<out<<"\\n";`),
    // Rejecting every cycle forgets that even cycles are fine; dropping the parity of a merged root loses track of the colours.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<int>p(n+1);iota(p.begin(),p.end(),0);function<int(int)>f=[&](int x){return p[x]==x?x:p[x]=f(p[x]);};bool ok=true;for(int i=0;i<m;++i){int a,b;cin>>a>>b;int ra=f(a),rb=f(b);if(ra==rb)ok=false;else p[ra]=rb;cout<<(ok?'1':'0');}cout<<"\\n";`), cpp(`int n,m;cin>>n>>m;vector<int>p(n+1),par(n+1,0);iota(p.begin(),p.end(),0);auto find=[&](int x,int&parity){parity=0;int r=x;while(p[r]!=r){parity^=par[r];r=p[r];}return r;};bool ok=true;for(int i=0;i<m;++i){int a,b;cin>>a>>b;if(ok){int pa,pb;int ra=find(a,pa),rb=find(b,pb);if(ra==rb){if(pa==pb)ok=false;}else{p[rb]=ra;par[rb]=1;}}cout<<(ok?'1':'0');}cout<<"\\n";`)],
  },
  "dp-counting-towers": {
    solution: cpp(`const long long M=1000000007;int N=1000000;vector<long long>A(N+1),B(N+1);A[1]=1;B[1]=1;for(int i=2;i<=N;++i){A[i]=(2*A[i-1]+B[i-1])%M;B[i]=(A[i-1]+4*B[i-1])%M;}int t;cin>>t;string out;while(t--){int n;cin>>n;out+=to_string((A[n]+B[n])%M);out+='\\n';}cout<<out;`),
    // Giving the split state only three ways to continue misses the case where both columns keep going; counting only towers whose top row is one wide block drops half the answer.
    wrong: [cpp(`const long long M=1000000007;int N=1000000;vector<long long>A(N+1),B(N+1);A[1]=1;B[1]=1;for(int i=2;i<=N;++i){A[i]=(2*A[i-1]+B[i-1])%M;B[i]=(A[i-1]+3*B[i-1])%M;}int t;cin>>t;while(t--){int n;cin>>n;cout<<(A[n]+B[n])%M<<"\\n";}`), cpp(`const long long M=1000000007;int N=1000000;vector<long long>A(N+1),B(N+1);A[1]=1;B[1]=1;for(int i=2;i<=N;++i){A[i]=(2*A[i-1]+B[i-1])%M;B[i]=(A[i-1]+4*B[i-1])%M;}int t;cin>>t;while(t--){int n;cin>>n;cout<<A[n]%M<<"\\n";}`)],
  },
  "bt-cryptarithm-count": {
    solution: cpp(`string s;cin>>s;size_t p=s.find('+'),q=s.find('=');string w[3]={s.substr(0,p),s.substr(p+1,q-p-1),s.substr(q+1)};map<char,long long>coef;set<char>lead;for(int k=0;k<3;++k){long long pw=1;for(int i=(int)w[k].size()-1;i>=0;--i){coef[w[k][i]]+=(k<2?1:-1)*pw;pw*=10;}if(w[k].size()>1)lead.insert(w[k][0]);}vector<char>L;vector<long long>C;for(auto&kv:coef){L.push_back(kv.first);C.push_back(kv.second);}int n=L.size();long long cnt=0;vector<bool>used(10,false);function<void(int,long long)>go=[&](int i,long long sum){if(i==n){if(sum==0)cnt++;return;}for(int d=0;d<10;++d){if(used[d])continue;if(d==0&&lead.count(L[i]))continue;used[d]=true;go(i+1,sum+C[i]*d);used[d]=false;}};go(0,0);cout<<cnt<<"\\n";`),
    // Allowing a word to start with 0 accepts solutions like 0 + 1 = 01; letting two letters share a digit breaks the rule that different letters differ.
    wrong: [cpp(`string s;cin>>s;size_t p=s.find('+'),q=s.find('=');string w[3]={s.substr(0,p),s.substr(p+1,q-p-1),s.substr(q+1)};map<char,long long>coef;for(int k=0;k<3;++k){long long pw=1;for(int i=(int)w[k].size()-1;i>=0;--i){coef[w[k][i]]+=(k<2?1:-1)*pw;pw*=10;}}vector<long long>C;for(auto&kv:coef)C.push_back(kv.second);int n=C.size();long long cnt=0;vector<bool>used(10,false);function<void(int,long long)>go=[&](int i,long long sum){if(i==n){if(sum==0)cnt++;return;}for(int d=0;d<10;++d){if(used[d])continue;used[d]=true;go(i+1,sum+C[i]*d);used[d]=false;}};go(0,0);cout<<cnt<<"\\n";`), cpp(`string s;cin>>s;size_t p=s.find('+'),q=s.find('=');string w[3]={s.substr(0,p),s.substr(p+1,q-p-1),s.substr(q+1)};map<char,long long>coef;set<char>lead;for(int k=0;k<3;++k){long long pw=1;for(int i=(int)w[k].size()-1;i>=0;--i){coef[w[k][i]]+=(k<2?1:-1)*pw;pw*=10;}if(w[k].size()>1)lead.insert(w[k][0]);}vector<char>L;vector<long long>C;for(auto&kv:coef){L.push_back(kv.first);C.push_back(kv.second);}int n=L.size();long long cnt=0;function<void(int,long long)>go=[&](int i,long long sum){if(i==n){if(sum==0)cnt++;return;}for(int d=0;d<10;++d){if(d==0&&lead.count(L[i]))continue;go(i+1,sum+C[i]*d);}};go(0,0);cout<<cnt<<"\\n";`)],
  },
  "graph-dijkstra-k-coupons": {
    solution: cpp(`int n,m,k;cin>>n>>m>>k;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}int S=k+1;vector<long long>d((long long)(n+1)*S,LLONG_MAX);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;d[1*S+0]=0;pq.push(make_pair(0LL,1*S+0));while(!pq.empty()){auto [dv,st]=pq.top();pq.pop();if(dv>d[st])continue;int v=st/S,u=st%S;for(auto [w,c]:g[v]){long long nd=dv+c;int s2=w*S+u;if(nd<d[s2]){d[s2]=nd;pq.push(make_pair(nd,s2));}if(u<k){nd=dv+c/2;s2=w*S+u+1;if(nd<d[s2]){d[s2]=nd;pq.push(make_pair(nd,s2));}}}}long long best=LLONG_MAX;for(int u=0;u<=k;++u)best=min(best,d[n*S+u]);cout<<best<<"\\n";`),
    // Spending the coupons on the dearest flights of the plain cheapest route misses routes that become cheaper only with coupons; making a couponed flight free instead of half price undercounts.
    wrong: [cpp(`int n,m,k;cin>>n>>m>>k;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}vector<long long>d(n+1,LLONG_MAX);vector<long long>pc(n+1,0);vector<int>pv(n+1,0);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;d[1]=0;pq.push(make_pair(0LL,1));while(!pq.empty()){auto [dv,v]=pq.top();pq.pop();if(dv>d[v])continue;for(auto [w,c]:g[v])if(dv+c<d[w]){d[w]=dv+c;pv[w]=v;pc[w]=c;pq.push(make_pair(d[w],w));}}vector<long long>cs;for(int v=n;v!=1;v=pv[v])cs.push_back(pc[v]);sort(cs.rbegin(),cs.rend());long long s=d[n];for(int i=0;i<k&&i<(int)cs.size();++i)s-=cs[i]-cs[i]/2;cout<<s<<"\\n";`), cpp(`int n,m,k;cin>>n>>m>>k;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}int S=k+1;vector<long long>d((long long)(n+1)*S,LLONG_MAX);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;d[1*S+0]=0;pq.push(make_pair(0LL,1*S+0));while(!pq.empty()){auto [dv,st]=pq.top();pq.pop();if(dv>d[st])continue;int v=st/S,u=st%S;for(auto [w,c]:g[v]){long long nd=dv+c;int s2=w*S+u;if(nd<d[s2]){d[s2]=nd;pq.push(make_pair(nd,s2));}if(u<k){nd=dv;s2=w*S+u+1;if(nd<d[s2]){d[s2]=nd;pq.push(make_pair(nd,s2));}}}}long long best=LLONG_MAX;for(int u=0;u<=k;++u)best=min(best,d[n*S+u]);cout<<best<<"\\n";`)],
  },
  "math-grundy-splitting-game": {
    solution: cpp(`const int N=2000;vector<int>g(N+1,0);for(int n=3;n<=N;++n){vector<char>seen(n+2,0);for(int a=1;2*a<n;++a){int x=g[a]^g[n-a];if(x<=n)seen[x]=1;}int m=0;while(seen[m])m++;g[n]=m;}int t;cin>>t;string out;while(t--){int k;cin>>k;int x=0;for(int i=0;i<k;++i){int s;cin>>s;x^=g[s];}out+=(x?"FIRST\\n":"SECOND\\n");}cout<<out;`),
    // Taking the XOR of the pile sizes plays ordinary nim; allowing a split into two equal halves gives moves the rules forbid.
    wrong: [cpp(`int t;cin>>t;while(t--){int k;cin>>k;int x=0;for(int i=0;i<k;++i){int s;cin>>s;x^=s;}cout<<(x?"FIRST":"SECOND")<<"\\n";}`), cpp(`const int N=2000;vector<int>g(N+1,0);for(int n=2;n<=N;++n){vector<char>seen(n+2,0);for(int a=1;2*a<=n;++a){int x=g[a]^g[n-a];if(x<=n)seen[x]=1;}int m=0;while(seen[m])m++;g[n]=m;}int t;cin>>t;while(t--){int k;cin>>k;int x=0;for(int i=0;i<k;++i){int s;cin>>s;x^=g[s];}cout<<(x?"FIRST":"SECOND")<<"\\n";}`)],
  },
  "dp-domino-tiling-profile": {
    solution: cpp(`int n,m;cin>>n>>m;const long long M=1000000007;vector<long long>d(1<<m,0),nd(1<<m,0);d[0]=1;for(int i=0;i<n;++i)for(int j=0;j<m;++j){fill(nd.begin(),nd.end(),0);for(int mask=0;mask<(1<<m);++mask){long long v=d[mask];if(!v)continue;if(mask>>j&1){nd[mask^(1<<j)]=(nd[mask^(1<<j)]+v)%M;}else{nd[mask|(1<<j)]=(nd[mask|(1<<j)]+v)%M;if(j+1<m&&!(mask>>(j+1)&1))nd[mask|(1<<(j+1))]=(nd[mask|(1<<(j+1))]+v)%M;}}swap(d,nd);}cout<<d[0]<<"\\n";`),
    // Skipping the remainder overflows long before a 30 × 10 board; letting a horizontal domino start at the last column wraps it onto the next row.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<unsigned long long>d(1<<m,0),nd(1<<m,0);d[0]=1;for(int i=0;i<n;++i)for(int j=0;j<m;++j){fill(nd.begin(),nd.end(),0);for(int mask=0;mask<(1<<m);++mask){unsigned long long v=d[mask];if(!v)continue;if(mask>>j&1){nd[mask^(1<<j)]+=v;}else{nd[mask|(1<<j)]+=v;if(j+1<m&&!(mask>>(j+1)&1))nd[mask|(1<<(j+1))]+=v;}}swap(d,nd);}cout<<d[0]%1000000007<<"\\n";`), cpp(`int n,m;cin>>n>>m;const long long M=1000000007;int W=1<<m;vector<long long>d(2*W,0),nd(2*W,0);d[0]=1;for(int i=0;i<n;++i)for(int j=0;j<m;++j){fill(nd.begin(),nd.end(),0);for(int mask=0;mask<W;++mask){long long v=d[mask];if(!v)continue;if(mask>>j&1){nd[mask^(1<<j)]=(nd[mask^(1<<j)]+v)%M;}else{nd[mask|(1<<j)]=(nd[mask|(1<<j)]+v)%M;if(!(mask>>(j+1)&1)){int t=(mask|(1<<(j+1)))&(W-1);if(j+1==m)t|=1;nd[t]=(nd[t]+v)%M;}}}swap(d,nd);}cout<<d[0]<<"\\n";`)],
  },
  "tree-dominant-colours-sum": {
    solution: cpp(`int n;cin>>n;vector<int>c(n+1);for(int i=1;i<=n;++i)cin>>c[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<map<int,int>*>mp(n+1);vector<int>best(n+1,0);vector<long long>sum(n+1,0),ans(n+1,0);for(int i=n-1;i>=0;--i){int v=q[i];int big=-1;for(int u:g[v])if(u!=par[v]&&(big<0||mp[u]->size()>mp[big]->size()))big=u;if(big<0){mp[v]=new map<int,int>();best[v]=0;sum[v]=0;}else{mp[v]=mp[big];best[v]=best[big];sum[v]=sum[big];}auto addc=[&](int col,int k){int&x=(*mp[v])[col];x+=k;if(x>best[v]){best[v]=x;sum[v]=col;}else if(x==best[v])sum[v]+=col;};addc(c[v],1);for(int u:g[v])if(u!=par[v]&&u!=big){for(auto&kv:*mp[u])addc(kv.first,kv.second);delete mp[u];}ans[v]=sum[v];}string out;for(int v=1;v<=n;++v){out+=to_string(ans[v]);out+=(v==n?'\\n':' ');}cout<<out;`),
    // Reporting only the smallest dominant colour ignores ties; counting colours only among a vertex and its children forgets the deeper descendants.
    wrong: [cpp(`int n;cin>>n;vector<int>c(n+1);for(int i=1;i<=n;++i)cin>>c[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<map<int,int>>mp(n+1);vector<long long>ans(n+1);for(int i=n-1;i>=0;--i){int v=q[i];mp[v][c[v]]++;for(int u:g[v])if(u!=par[v])for(auto&kv:mp[u])mp[v][kv.first]+=kv.second;int b=0;long long col=0;for(auto&kv:mp[v])if(kv.second>b){b=kv.second;col=kv.first;}ans[v]=col;}for(int v=1;v<=n;++v)cout<<ans[v]<<(v==n?"\\n":" ");`), cpp(`int n;cin>>n;vector<int>c(n+1);for(int i=1;i<=n;++i)cin>>c[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}for(int v=1;v<=n;++v){map<int,int>m;m[c[v]]++;for(int u:g[v])if(u!=par[v])m[c[u]]++;int b=0;long long s=0;for(auto&kv:m){if(kv.second>b){b=kv.second;s=kv.first;}else if(kv.second==b)s+=kv.first;}cout<<s<<(v==n?"\\n":" ");}`)],
  },
  "ds-lazy-affine-range-sum": {
    solution: cpp(`const long long M=998244353;int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<long long>s(2*sz,0),mb(2*sz,1),mc(2*sz,0);vector<int>len(2*sz,0);for(int i=0;i<n;++i){cin>>s[sz+i];len[sz+i]=1;}for(int i=sz-1;i>0;--i){s[i]=(s[2*i]+s[2*i+1])%M;len[i]=len[2*i]+len[2*i+1];}auto app=[&](int v,long long b,long long c){s[v]=(s[v]*b+c*len[v])%M;mb[v]=mb[v]*b%M;mc[v]=(mc[v]*b+c)%M;};auto push=[&](int v){if(mb[v]!=1||mc[v]!=0){app(2*v,mb[v],mc[v]);app(2*v+1,mb[v],mc[v]);mb[v]=1;mc[v]=0;}};function<void(int,int,int,int,int,long long,long long)>upd=[&](int v,int lo,int hi,int l,int r,long long b,long long c){if(r<=lo||hi<=l)return;if(l<=lo&&hi<=r){app(v,b,c);return;}push(v);int mid=(lo+hi)/2;upd(2*v,lo,mid,l,r,b,c);upd(2*v+1,mid,hi,l,r,b,c);s[v]=(s[2*v]+s[2*v+1])%M;};function<long long(int,int,int,int,int)>qry=[&](int v,int lo,int hi,int l,int r)->long long{if(r<=lo||hi<=l)return 0;if(l<=lo&&hi<=r)return s[v];push(v);int mid=(lo+hi)/2;return (qry(2*v,lo,mid,l,r)+qry(2*v+1,mid,hi,l,r))%M;};string out;while(q--){int t;cin>>t;if(t==0){int l,r;long long b,c;cin>>l>>r>>b>>c;upd(1,0,sz,l,r,b,c);}else{int l,r;cin>>l>>r;out+=to_string(qry(1,0,sz,l,r));out+='\\n';}}cout<<out;`),
    // Composing a pending change after the new one instead of before applies the two updates in the wrong order; adding c once per segment instead of once per element undercounts.
    wrong: [cpp(`const long long M=998244353;int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<long long>s(2*sz,0),mb(2*sz,1),mc(2*sz,0);vector<int>len(2*sz,0);for(int i=0;i<n;++i){cin>>s[sz+i];len[sz+i]=1;}for(int i=sz-1;i>0;--i){s[i]=(s[2*i]+s[2*i+1])%M;len[i]=len[2*i]+len[2*i+1];}auto app=[&](int v,long long b,long long c){s[v]=(s[v]*b+c*len[v])%M;mc[v]=(mc[v]+c*mb[v])%M;mb[v]=mb[v]*b%M;};auto push=[&](int v){if(mb[v]!=1||mc[v]!=0){app(2*v,mb[v],mc[v]);app(2*v+1,mb[v],mc[v]);mb[v]=1;mc[v]=0;}};function<void(int,int,int,int,int,long long,long long)>upd=[&](int v,int lo,int hi,int l,int r,long long b,long long c){if(r<=lo||hi<=l)return;if(l<=lo&&hi<=r){app(v,b,c);return;}push(v);int mid=(lo+hi)/2;upd(2*v,lo,mid,l,r,b,c);upd(2*v+1,mid,hi,l,r,b,c);s[v]=(s[2*v]+s[2*v+1])%M;};function<long long(int,int,int,int,int)>qry=[&](int v,int lo,int hi,int l,int r)->long long{if(r<=lo||hi<=l)return 0;if(l<=lo&&hi<=r)return s[v];push(v);int mid=(lo+hi)/2;return (qry(2*v,lo,mid,l,r)+qry(2*v+1,mid,hi,l,r))%M;};while(q--){int t;cin>>t;if(t==0){int l,r;long long b,c;cin>>l>>r>>b>>c;upd(1,0,sz,l,r,b,c);}else{int l,r;cin>>l>>r;cout<<qry(1,0,sz,l,r)<<"\\n";}}`), cpp(`const long long M=998244353;int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<long long>s(2*sz,0),mb(2*sz,1),mc(2*sz,0);for(int i=0;i<n;++i)cin>>s[sz+i];for(int i=sz-1;i>0;--i)s[i]=(s[2*i]+s[2*i+1])%M;auto app=[&](int v,long long b,long long c){s[v]=(s[v]*b+c)%M;mb[v]=mb[v]*b%M;mc[v]=(mc[v]*b+c)%M;};auto push=[&](int v){if(mb[v]!=1||mc[v]!=0){app(2*v,mb[v],mc[v]);app(2*v+1,mb[v],mc[v]);mb[v]=1;mc[v]=0;}};function<void(int,int,int,int,int,long long,long long)>upd=[&](int v,int lo,int hi,int l,int r,long long b,long long c){if(r<=lo||hi<=l)return;if(l<=lo&&hi<=r){app(v,b,c);return;}push(v);int mid=(lo+hi)/2;upd(2*v,lo,mid,l,r,b,c);upd(2*v+1,mid,hi,l,r,b,c);s[v]=(s[2*v]+s[2*v+1])%M;};function<long long(int,int,int,int,int)>qry=[&](int v,int lo,int hi,int l,int r)->long long{if(r<=lo||hi<=l)return 0;if(l<=lo&&hi<=r)return s[v];push(v);int mid=(lo+hi)/2;return (qry(2*v,lo,mid,l,r)+qry(2*v+1,mid,hi,l,r))%M;};while(q--){int t;cin>>t;if(t==0){int l,r;long long b,c;cin>>l>>r>>b>>c;upd(1,0,sz,l,r,b,c);}else{int l,r;cin>>l>>r;cout<<qry(1,0,sz,l,r)<<"\\n";}}`)],
  },
  "adv-suffix-automaton-distinct": {
    solution: cpp(`string s;cin>>s;int n=s.size();vector<array<int,26>>nx(2*n+2);vector<int>link(2*n+2,-1),len(2*n+2,0);for(auto&a:nx)a.fill(-1);int sz=1,last=0;for(char ch:s){int c=ch-'a';int cur=sz++;len[cur]=len[last]+1;int p=last;while(p!=-1&&nx[p][c]==-1){nx[p][c]=cur;p=link[p];}if(p==-1)link[cur]=0;else{int q=nx[p][c];if(len[p]+1==len[q])link[cur]=q;else{int cl=sz++;len[cl]=len[p]+1;nx[cl]=nx[q];link[cl]=link[q];while(p!=-1&&nx[p][c]==q){nx[p][c]=cl;p=link[p];}link[q]=link[cur]=cl;}}last=cur;}long long ans=0;for(int v=1;v<sz;++v)ans+=len[v]-len[link[v]];cout<<ans<<"\\n";`),
    // Counting every substring position gives n(n + 1)/2 and ignores repeats; building the automaton without cloning states merges substrings that should stay apart.
    wrong: [cpp(`string s;cin>>s;long long n=s.size();cout<<n*(n+1)/2<<"\\n";`), cpp(`string s;cin>>s;int n=s.size();vector<array<int,26>>nx(2*n+2);vector<int>link(2*n+2,-1),len(2*n+2,0);for(auto&a:nx)a.fill(-1);int sz=1,last=0;for(char ch:s){int c=ch-'a';int cur=sz++;len[cur]=len[last]+1;int p=last;while(p!=-1&&nx[p][c]==-1){nx[p][c]=cur;p=link[p];}if(p==-1)link[cur]=0;else link[cur]=nx[p][c];last=cur;}long long ans=0;for(int v=1;v<sz;++v)ans+=len[v]-len[link[v]];cout<<ans<<"\\n";`)],
  },
  "adv-mo-powerful-array": {
    solution: cpp(`int n,q;cin>>n>>q;vector<int>a(n);for(auto&x:a)cin>>x;vector<array<int,3>>Q(q);for(int i=0;i<q;++i){cin>>Q[i][0]>>Q[i][1];Q[i][0]--;Q[i][1]--;Q[i][2]=i;}int B=max(1,(int)(n/sqrt((double)q))+1);sort(Q.begin(),Q.end(),[&](const array<int,3>&x,const array<int,3>&y){int bx=x[0]/B,by=y[0]/B;if(bx!=by)return bx<by;return (bx&1)?x[1]>y[1]:x[1]<y[1];});vector<long long>cnt(1000001,0);long long cur=0;auto add=[&](int i){long long v=a[i];cur+=(2*cnt[v]+1)*v;cnt[v]++;};auto rem=[&](int i){long long v=a[i];cnt[v]--;cur-=(2*cnt[v]+1)*v;};vector<long long>ans(q);int L=0,R=-1;for(auto&e:Q){while(R<e[1])add(++R);while(L>e[0])add(--L);while(R>e[1])rem(R--);while(L<e[0])rem(L++);ans[e[2]]=cur;}string out;for(auto v:ans){out+=to_string(v);out+='\\n';}cout<<out;`),
    // Adding K_s · s instead of K_s² · s forgets the square; summing only K_s² forgets to weigh each count by its value s.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<int>a(n);for(auto&x:a)cin>>x;vector<long long>pre(n+1,0);for(int i=0;i<n;++i)pre[i+1]=pre[i]+a[i];while(q--){int l,r;cin>>l>>r;cout<<pre[r]-pre[l-1]<<"\\n";}`), cpp(`int n,q;cin>>n>>q;vector<int>a(n);for(auto&x:a)cin>>x;vector<array<int,3>>Q(q);for(int i=0;i<q;++i){cin>>Q[i][0]>>Q[i][1];Q[i][0]--;Q[i][1]--;Q[i][2]=i;}int B=max(1,(int)sqrt((double)n));sort(Q.begin(),Q.end(),[&](const array<int,3>&x,const array<int,3>&y){if(x[0]/B!=y[0]/B)return x[0]/B<y[0]/B;return x[1]<y[1];});vector<long long>cnt(1000001,0);long long cur=0;auto add=[&](int i){long long v=a[i];cur+=2*cnt[v]+1;cnt[v]++;};auto rem=[&](int i){long long v=a[i];cnt[v]--;cur-=2*cnt[v]+1;};vector<long long>ans(q);int L=0,R=-1;for(auto&e:Q){while(R<e[1])add(++R);while(L>e[0])add(--L);while(R>e[1])rem(R--);while(L<e[0])rem(L++);ans[e[2]]=cur;}for(auto v:ans)cout<<v<<"\\n";`)],
  },
  "adv-li-chao-lines": {
    solution: cpp(`int q;cin>>q;const long long LO=-1000000,HI=1000000;struct Ln{long long k,b;};auto ev=[](Ln l,long long x){return l.k*x+l.b;};vector<Ln>tr;vector<int>L,R;vector<char>has;tr.push_back(Ln{0,0});L.push_back(-1);R.push_back(-1);has.push_back(0);function<void(int,long long,long long,Ln)>ins=[&](int v,long long lo,long long hi,Ln nw){if(!has[v]){tr[v]=nw;has[v]=1;return;}long long mid=lo+(hi-lo)/2;bool lef=ev(nw,lo)<ev(tr[v],lo),m=ev(nw,mid)<ev(tr[v],mid);if(m)swap(tr[v],nw);if(lo==hi)return;if(lef!=m){if(L[v]<0){L[v]=tr.size();tr.push_back(Ln{0,0});L.push_back(-1);R.push_back(-1);has.push_back(0);}int c=L[v];ins(c,lo,mid,nw);}else{if(R[v]<0){R[v]=tr.size();tr.push_back(Ln{0,0});L.push_back(-1);R.push_back(-1);has.push_back(0);}int c=R[v];ins(c,mid+1,hi,nw);}};bool any=false;string out;while(q--){int t;cin>>t;if(t==1){long long k,b;cin>>k>>b;ins(0,LO,HI,Ln{k,b});any=true;}else{long long x;cin>>x;if(!any){out+="EMPTY\\n";continue;}long long best=LLONG_MAX;int v=0;long long lo=LO,hi=HI;while(v>=0&&has[v]){best=min(best,ev(tr[v],x));long long mid=lo+(hi-lo)/2;if(x<=mid){v=L[v];hi=mid;}else{v=R[v];lo=mid+1;}}out+=to_string(best);out+='\\n';}}cout<<out;`),
    // Keeping only the line with the smallest intercept forgets that slopes change which line is lowest; keeping only the most recent line ignores the earlier ones.
    wrong: [cpp(`int q;cin>>q;bool any=false;long long bk=0,bb=LLONG_MAX;while(q--){int t;cin>>t;if(t==1){long long k,b;cin>>k>>b;if(b<bb){bb=b;bk=k;}any=true;}else{long long x;cin>>x;if(!any)cout<<"EMPTY\\n";else cout<<bk*x+bb<<"\\n";}}`), cpp(`int q;cin>>q;bool any=false;long long lk=0,lb=0;while(q--){int t;cin>>t;if(t==1){cin>>lk>>lb;any=true;}else{long long x;cin>>x;if(!any)cout<<"EMPTY\\n";else cout<<lk*x+lb<<"\\n";}}`)],
  },
  "math-next-strict-palindrome": {
    solution: cpp(`int n;cin>>n;long long ans=n+1;while(true){string s=to_string(ans),t=s;reverse(t.begin(),t.end());if(s==t)break;++ans;}cout<<ans<<"\\n";`),
    // Incorrectly allows the input itself.
    wrong: [cpp(`int n;cin>>n;long long ans=n;while(true){string s=to_string(ans),t=s;reverse(t.begin(),t.end());if(s==t)break;++ans;}cout<<ans<<"\\n";`)],
  },
  "math-enclosing-prime-gap": {
    solution: cpp(`int n;cin>>n;auto prime=[](int v){if(v<2)return false;for(int d=2;1LL*d*d<=v;++d)if(v%d==0)return false;return true;};int l=n,r=n;while(!prime(l))--l;while(!prime(r))++r;long long ans=r-l;cout<<ans<<"\\n";`),
    // Excludes prime endpoints.
    wrong: [cpp(`int n;cin>>n;auto prime=[](int v){if(v<2)return false;for(int d=2;1LL*d*d<=v;++d)if(v%d==0)return false;return true;};int l=max(2,n-1),r=n+1;while(!prime(l))--l;while(!prime(r))++r;long long ans=r-l;cout<<ans<<"\\n";`)],
  },
  "math-multiplicative-persistence": {
    solution: cpp(`long long n;cin>>n;long long ans=0;while(n>=10){long long p=1;while(n){p*=n%10;n/=10;}n=p;++ans;}cout<<ans<<"\\n";`),
    // Stops too early at ten.
    wrong: [cpp(`long long n;cin>>n;long long ans=0;while(n>10){long long p=1;while(n){p*=n%10;n/=10;}n=p;++ans;}cout<<ans<<"\\n";`)],
  },
  "math-first-factorial-multiple": {
    solution: cpp(`int n;cin>>n;long long ans=1,f=1;while(f%n){++ans;f=f*ans%n;}cout<<ans<<"\\n";`),
    // Checks m rather than m factorial.
    wrong: [cpp(`int n;cin>>n;long long ans=1,f=1;while(f%n){++ans;f=ans%n;}cout<<ans<<"\\n";`)],
  },
  "math-sum-gcd-with-n": {
    solution: cpp(`int n;cin>>n;long long ans=0;for(int i=1;i<=n;++i)ans+=gcd(i,n);cout<<ans<<"\\n";`),
    // Omits the final gcd(n,n).
    wrong: [cpp(`int n;cin>>n;long long ans=0;for(int i=1;i<n;++i)ans+=gcd(i,n);cout<<ans<<"\\n";`)],
  },
  "math-inverse-composite-modulus": {
    solution: cpp(`long long a,m;cin>>a>>m;long long ans=-1;for(long long x=0;x<m;++x)if(a*x%m==1){ans=x;break;}cout<<ans<<"\\n";`),
    // Uses remainder zero instead of one.
    wrong: [cpp(`long long a,m;cin>>a>>m;long long ans=-1;for(long long x=0;x<m;++x)if(a*x%m==0){ans=x;break;}cout<<ans<<"\\n";`)],
  },
  "math-proper-fractions-count": {
    solution: cpp(`int n;cin>>n;long long ans=0;for(int b=2;b<=n;++b)for(int a=1;a<b;++a)if(gcd(a,b)==1)++ans;cout<<ans<<"\\n";`),
    // Counts reducible representations rather than distinct rational values.
    wrong: [cpp(`int n;cin>>n;long long ans=0;for(int b=2;b<=n;++b)for(int a=1;a<b;++a)if(gcd(a,b)!=1)++ans;cout<<ans<<"\\n";`)],
  },
  "math-least-with-k-divisors": {
    solution: cpp(`int k;cin>>k;long long ans=1;while(true){int c=0;for(long long d=1;d*d<=ans;++d)if(ans%d==0)c+=(d*d==ans?1:2);if(c==k)break;++ans;}cout<<ans<<"\\n";`),
    // Accepts more than the required divisor count.
    wrong: [cpp(`int k;cin>>k;long long ans=1;while(true){int c=0;for(long long d=1;d*d<=ans;++d)if(ans%d==0)c+=(d*d==ans?1:2);if(c>=k)break;++ans;}cout<<ans<<"\\n";`)],
  },
  "math-kth-smooth-235": {
    solution: cpp(`int n;cin>>n;set<long long>s{1};long long ans=1;while(n--){ans=*s.begin();s.erase(s.begin());for(int p:{2,3,5})s.insert(ans*p);}cout<<ans<<"\\n";`),
    // Counts duplicate products as different values.
    wrong: [cpp(`int n;cin>>n;multiset<long long>s{1};long long ans=1;while(n--){ans=*s.begin();s.erase(s.begin());for(int p:{2,3,5})s.insert(ans*p);}cout<<ans<<"\\n";`)],
  },
  "math-total-nonzero-digits": {
    solution: cpp(`int n;cin>>n;long long ans=0;for(int i=1;i<=n;++i)for(int x=i;x;x/=10)ans+=(x%10!=0);cout<<ans<<"\\n";`),
    // Counts zero digits instead.
    wrong: [cpp(`int n;cin>>n;long long ans=0;for(int i=1;i<=n;++i)for(int x=i;x;x/=10)ans+=(x%10==0);cout<<ans<<"\\n";`)],
  },
  "str-longest-all-frequencies-at-least-k": {
    solution: cpp(`string s;int k;cin>>s>>k;long long ans=0;for(int l=0;l<(int)s.size();++l){int c[26]={};for(int r=l;r<(int)s.size();++r){c[s[r]-97]++;bool ok=true;for(int x:c)if(x>0&&x<k)ok=false;if(ok)ans=max(ans,1LL*(r-l+1));}}cout<<ans<<"\\n";`),
    // Requires strictly more than k occurrences.
    wrong: [cpp(`string s;int k;cin>>s>>k;long long ans=0;for(int l=0;l<(int)s.size();++l){int c[26]={};for(int r=l;r<(int)s.size();++r){c[s[r]-97]++;bool ok=true;for(int x:c)if(x>0&&x<=k)ok=false;if(ok)ans=max(ans,1LL*(r-l+1));}}cout<<ans<<"\\n";`)],
  },
  "str-alternating-triples-count": {
    solution: cpp(`string s;cin>>s;long long left[2]={},right[2]={};for(char c:s)right[c-48]++;long long ans=0;for(char c:s){int b=c-48;right[b]--;ans+=left[1-b]*right[1-b];left[b]++;}cout<<ans<<"\\n";`),
    // Counts triples with all characters equal.
    wrong: [cpp(`string s;cin>>s;long long left[2]={},right[2]={};for(char c:s)right[c-48]++;long long ans=0;for(char c:s){int b=c-48;right[b]--;ans+=left[b]*right[b];left[b]++;}cout<<ans<<"\\n";`)],
  },
  "str-balanced-cyclic-starts": {
    solution: cpp(`string s;cin>>s;long long ans=0;int n=s.size();for(int i=0;i<n;++i){int b=0;bool ok=true;for(int j=0;j<n;++j){b+=(s[(i+j)%n]=='('?1:-1);if(b<0)ok=false;}if(ok&&b==0)ans++;}cout<<ans<<"\\n";`),
    // Ignores negative prefix balance.
    wrong: [cpp(`string s;cin>>s;long long ans=0;int n=s.size();for(int i=0;i<n;++i){int b=0;bool ok=true;for(int j=0;j<n;++j){b+=(s[(i+j)%n]=='('?1:-1);if(b<0)ok=false;}if(b==0)ans++;}cout<<ans<<"\\n";`)],
  },
  "str-min-prepend-palindrome": {
    solution: cpp(`string s;cin>>s;int k=s.size();for(;;--k){string t=s.substr(0,k),u=t;reverse(u.begin(),u.end());if(t==u)break;}long long ans=s.size()-k;cout<<ans<<"\\n";`),
    // Finds an append solution instead of a prepend solution.
    wrong: [cpp(`string s;cin>>s;int k=s.size();for(;;--k){string t=s.substr(s.size()-k),u=t;reverse(u.begin(),u.end());if(t==u)break;}long long ans=s.size()-k;cout<<ans<<"\\n";`)],
  },
  "str-exact-k-of-both-bits": {
    solution: cpp(`string s;int k;cin>>s>>k;long long ans=0;for(int i=0;i+2*k<=(int)s.size();++i){int z=0;for(int j=i;j<i+2*k;++j)z+=s[j]=='0';if(z==k)ans++;}cout<<ans<<"\\n";`),
    // Omits a window ending at the last character.
    wrong: [cpp(`string s;int k;cin>>s>>k;long long ans=0;for(int i=0;i+2*k<(int)s.size();++i){int z=0;for(int j=i;j<i+2*k;++j)z+=s[j]=='0';if(z==k)ans++;}cout<<ans<<"\\n";`)],
  },
  "str-sum-single-occurrences": {
    solution: cpp(`string s;cin>>s;long long ans=0;for(int i=0;i<(int)s.size();++i){int c[26]={};for(int j=i;j<(int)s.size();++j){c[s[j]-97]++;for(int x:c)ans+=(x==1);}}cout<<ans<<"\\n";`),
    // Counts distinct letters rather than letters occurring once.
    wrong: [cpp(`string s;cin>>s;long long ans=0;for(int i=0;i<(int)s.size();++i){int c[26]={};for(int j=i;j<(int)s.size();++j){c[s[j]-97]++;for(int x:c)ans+=(x>0);}}cout<<ans<<"\\n";`)],
  },
  "str-binary-adjacent-swap-distance": {
    solution: cpp(`string a,b;cin>>a>>b;vector<int>x,y;for(int i=0;i<(int)a.size();++i){if(a[i]=='1')x.push_back(i);if(b[i]=='1')y.push_back(i);}long long ans=0;if(x.size()!=y.size())ans=-1;else for(int i=0;i<(int)x.size();++i)ans+=abs(x[i]-y[i]);cout<<ans<<"\\n";`),
    // Counts displaced ones instead of their travel distance.
    wrong: [cpp(`string a,b;cin>>a>>b;vector<int>x,y;for(int i=0;i<(int)a.size();++i){if(a[i]=='1')x.push_back(i);if(b[i]=='1')y.push_back(i);}long long ans=0;if(x.size()!=y.size())ans=-1;else for(int i=0;i<(int)x.size();++i)ans+=(x[i]!=y[i]);cout<<ans<<"\\n";`)],
  },
  "str-distinct-canonical-binary-subsequences": {
    solution: cpp(`string s;cin>>s;long long a=0,b=0,z=0,M=1000000007;for(char c:s){if(c=='1')b=(a+b+1)%M;else{a=(a+b)%M;z=1;}}long long ans=(a+b+z)%M;cout<<ans<<"\\n";`),
    // Counts the string zero more than once.
    wrong: [cpp(`string s;cin>>s;long long a=0,b=0,z=0,M=1000000007;for(char c:s){if(c=='1')b=(a+b+1)%M;else{a=(a+b)%M;z++;}}long long ans=(a+b+z)%M;cout<<ans<<"\\n";`)],
  },
  "str-longest-disjoint-border": {
    solution: cpp(`string s;cin>>s;long long ans=0;for(int k=1;2*k<=(int)s.size();++k)if(s.substr(0,k)==s.substr(s.size()-k))ans=k;cout<<ans<<"\\n";`),
    // Allows overlapping borders.
    wrong: [cpp(`string s;cin>>s;long long ans=0;for(int k=1;k<=(int)s.size();++k)if(s.substr(0,k)==s.substr(s.size()-k))ans=k;cout<<ans<<"\\n";`)],
  },
  "str-max-equal-bit-pieces": {
    solution: cpp(`string s;cin>>s;long long ans=0;int b=0;for(char c:s){b+=(c=='1'?1:-1);if(b==0)ans++;}if(b!=0)ans=-1;cout<<ans<<"\\n";`),
    // Reports zero instead of impossible.
    wrong: [cpp(`string s;cin>>s;long long ans=0;int b=0;for(char c:s){b+=(c=='1'?1:-1);if(b==0)ans++;}if(b!=0)ans=0;cout<<ans<<"\\n";`)],
  },
  "prefix-longest-majority-tiring": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){int b=0;for(int r=l;r<n;++r){b+=(a[r]>8?1:-1);if(b>0)ans=max(ans,1LL*(r-l+1));}}cout<<ans<<"\\n";`),
    // Accepts ties between tiring and other days.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){int b=0;for(int r=l;r<n;++r){b+=(a[r]>8?1:-1);if(b>=0)ans=max(ans,1LL*(r-l+1));}}cout<<ans<<"\\n";`)],
  },
  "stack-sum-subarray-spreads": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){long long mn=a[l],mx=a[l];for(int r=l;r<n;++r){mn=min(mn,a[r]);mx=max(mx,a[r]);ans+=mx-mn;}}cout<<ans<<"\\n";`),
    // Adds maxima without subtracting minima.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){long long mn=a[l],mx=a[l];for(int r=l;r<n;++r){mn=min(mn,a[r]);mx=max(mx,a[r]);ans+=mx;}}cout<<ans<<"\\n";`)],
  },
  "deque-shortest-signed-sum-at-least": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=n+1;for(int l=0;l<n;++l){long long s=0;for(int r=l;r<n;++r){s+=a[r];if(s>=k)ans=min(ans,1LL*(r-l+1));}}if(ans==n+1)ans=-1;cout<<ans<<"\\n";`),
    // Rejects sums equal to the threshold.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=n+1;for(int l=0;l<n;++l){long long s=0;for(int r=l;r<n;++r){s+=a[r];if(s>k)ans=min(ans,1LL*(r-l+1));}}if(ans==n+1)ans=-1;cout<<ans<<"\\n";`)],
  },
  "sort-important-reverse-pairs": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)ans+=(a[i]>2*a[j]);cout<<ans<<"\\n";`),
    // Includes equality with twice the second value.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)ans+=(a[i]>=2*a[j]);cout<<ans<<"\\n";`)],
  },
  "sort-maximum-independent-chunks": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;vector<long long>b=a;sort(b.begin(),b.end());map<long long,int>d;for(int i=0;i<n;++i){if(++d[a[i]]==0)d.erase(a[i]);if(--d[b[i]]==0)d.erase(b[i]);if(d.empty())ans++;}cout<<ans<<"\\n";`),
    // Checks only the current element instead of the full prefix multiset.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;vector<long long>b=a;sort(b.begin(),b.end());map<long long,int>d;for(int i=0;i<n;++i){if(++d[a[i]]==0)d.erase(a[i]);if(--d[b[i]]==0)d.erase(b[i]);if(a[i]==b[i])ans++;}cout<<ans<<"\\n";`)],
  },
  "tp-remove-one-interval-for-sorted": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=n;for(int l=0;l<=n;++l)for(int r=l;r<=n;++r){bool ok=true;long long last=LLONG_MIN;for(int i=0;i<n;++i)if(i<l||i>=r){if(a[i]<last)ok=false;last=a[i];}if(ok)ans=min(ans,1LL*(r-l));}cout<<ans<<"\\n";`),
    // Incorrectly requires strict increase.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=n;for(int l=0;l<=n;++l)for(int r=l;r<=n;++r){bool ok=true;long long last=LLONG_MIN;for(int i=0;i<n;++i)if(i<l||i>=r){if(a[i]<=last)ok=false;last=a[i];}if(ok)ans=min(ans,1LL*(r-l));}cout<<ans<<"\\n";`)],
  },
  "prefix-count-lower-median-k": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){vector<long long>b;for(int r=l;r<n;++r){b.insert(lower_bound(b.begin(),b.end(),a[r]),a[r]);ans+=(b[(b.size()-1)/2]==k);}}cout<<ans<<"\\n";`),
    // Uses the upper median for even lengths.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){vector<long long>b;for(int r=l;r<n;++r){b.insert(lower_bound(b.begin(),b.end(),a[r]),a[r]);ans+=(b[b.size()/2]==k);}}cout<<ans<<"\\n";`)],
  },
  "bit-count-subarray-and-equal": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){long long v=a[l];for(int r=l;r<n;++r){v&=a[r];ans+=(v==k);}}cout<<ans<<"\\n";`),
    // Uses OR instead of AND.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){long long v=a[l];for(int r=l;r<n;++r){v|=a[r];ans+=(v==k);}}cout<<ans<<"\\n";`)],
  },
  "bt-closest-subset-total": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=LLONG_MAX;for(int m=0;m<(1<<n);++m){long long s=0;for(int i=0;i<n;++i)if(m>>i&1)s+=a[i];ans=min(ans,llabs(s-k));}cout<<ans<<"\\n";`),
    // Forbids the empty subset.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=LLONG_MAX;for(int m=1;m<(1<<n);++m){long long s=0;for(int i=0;i<n;++i)if(m>>i&1)s+=a[i];ans=min(ans,llabs(s-k));}cout<<ans<<"\\n";`)],
  },
  "tp-exactly-k-odd-elements": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){int c=0;for(int r=l;r<n;++r){c+=a[r]%2!=0;ans+=(c==k);}}cout<<ans<<"\\n";`),
    // Counts at most k odd entries instead of exactly k.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){int c=0;for(int r=l;r<n;++r){c+=a[r]%2!=0;ans+=(c<=k);}}cout<<ans<<"\\n";`)],
  },
  "graph-eventual-safe-count": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}vector<int>d(n);function<bool(int)>dfs=[&](int u){if(d[u])return d[u]==2;d[u]=1;for(int v:g[u])if(!dfs(v))return false;d[u]=2;return true;};long long ans=0;for(int i=0;i<n;++i)ans+=dfs(i);cout<<ans<<"\\n";`),
    // Treats a back edge into the recursion stack as safe.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}vector<int>d(n);function<bool(int)>dfs=[&](int u){if(d[u])return d[u]!=0;d[u]=1;for(int v:g[u])if(!dfs(v))return false;d[u]=2;return true;};long long ans=0;for(int i=0;i<n;++i)ans+=dfs(i);cout<<ans<<"\\n";`)],
  },
  "graph-shortest-directed-cycle": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}long long ans=1000000;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){if(v==s)ans=min(ans,1LL*d[u]+1);if(d[v]<0){d[v]=d[u]+1;q.push(v);}}}}if(ans==1000000)ans=-1;cout<<ans<<"\\n";`),
    // Forgets the closing edge of a cycle.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}long long ans=1000000;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){if(v==s)ans=min(ans,1LL*d[u]);if(d[v]<0){d[v]=d[u]+1;q.push(v);}}}}if(ans==1000000)ans=-1;cout<<ans<<"\\n";`)],
  },
  "graph-complete-components": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}vector<int>vis(n);long long ans=0;for(int s=0;s<n;++s)if(!vis[s]){vector<int>st{s};vis[s]=1;long long c=0,e=0;while(!st.empty()){int u=st.back();st.pop_back();c++;e+=g[u].size();for(int v:g[u])if(!vis[v]){vis[v]=1;st.push_back(v);}}if(e==c*(c-1))ans++;}cout<<ans<<"\\n";`),
    // Counts trees rather than complete components.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}vector<int>vis(n);long long ans=0;for(int s=0;s<n;++s)if(!vis[s]){vector<int>st{s};vis[s]=1;long long c=0,e=0;while(!st.empty()){int u=st.back();st.pop_back();c++;e+=g[u].size();for(int v:g[u])if(!vis[v]){vis[v]=1;st.push_back(v);}}if(e==2*(c-1))ans++;}cout<<ans<<"\\n";`)],
  },
  "graph-functional-closest-meeting": {
    solution: cpp(`int n;cin>>n;vector<int>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];int x,y;cin>>x>>y;auto walk=[&](int s){vector<int>d(n+1,-1);int k=0;while(s&&d[s]<0){d[s]=k++;s=a[s];}return d;};auto d=walk(x),e=walk(y);long long ans=-1,best=LLONG_MAX;for(int i=1;i<=n;++i)if(d[i]>=0&&e[i]>=0){long long z=max(d[i],e[i]);if(z<best){best=z;ans=i;}}cout<<ans<<"\\n";`),
    // Minimizes total distance rather than the larger distance.
    wrong: [cpp(`int n;cin>>n;vector<int>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];int x,y;cin>>x>>y;auto walk=[&](int s){vector<int>d(n+1,-1);int k=0;while(s&&d[s]<0){d[s]=k++;s=a[s];}return d;};auto d=walk(x),e=walk(y);long long ans=-1,best=LLONG_MAX;for(int i=1;i<=n;++i)if(d[i]>=0&&e[i]>=0){long long z=d[i]+e[i];if(z<best){best=z;ans=i;}}cout<<ans<<"\\n";`)],
  },
  "graph-alternating-edge-reachability": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,int>>>g(n);while(m--){int u,v,c;cin>>u>>v>>c;g[u-1].emplace_back(v-1,c);}vector<array<int,2>>vis(n);queue<pair<int,int>>q;vis[0]={1,1};q.emplace(0,0);q.emplace(0,1);while(!q.empty()){auto [u,c]=q.front();q.pop();for(auto [v,b]:g[u])if(b!=c&&!vis[v][b]){vis[v][b]=1;q.emplace(v,b);}}long long ans=0;for(auto x:vis)ans+=(x[0]||x[1]);cout<<ans<<"\\n";`),
    // Ignores the alternating-colour restriction.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<pair<int,int>>>g(n);while(m--){int u,v,c;cin>>u>>v>>c;g[u-1].emplace_back(v-1,c);}vector<array<int,2>>vis(n);queue<pair<int,int>>q;vis[0]={1,1};q.emplace(0,0);q.emplace(0,1);while(!q.empty()){auto [u,c]=q.front();q.pop();for(auto [v,b]:g[u])if(!vis[v][b]){vis[v][b]=1;q.emplace(v,b);}}long long ans=0;for(auto x:vis)ans+=(x[0]||x[1]);cout<<ans<<"\\n";`)],
  },
  "bt-count-connected-vertex-subsets": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int mask=1;mask<(1<<n);++mask){int s=__builtin_ctz((unsigned)mask),seen=1<<s;vector<int>st{s};while(!st.empty()){int u=st.back();st.pop_back();for(int v:g[u])if((mask>>v&1)&&!(seen>>v&1)){seen|=1<<v;st.push_back(v);}}ans+=(seen==mask);}cout<<ans<<"\\n";`),
    // Omits single-vertex connected sets.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int mask=1;mask<(1<<n);++mask){int s=__builtin_ctz((unsigned)mask),seen=1<<s;vector<int>st{s};while(!st.empty()){int u=st.back();st.pop_back();for(int v:g[u])if((mask>>v&1)&&!(seen>>v&1)){seen|=1<<v;st.push_back(v);}}ans+=(__builtin_popcount((unsigned)mask)>1&&seen==mask);}cout<<ans<<"\\n";`)],
  },
  "graph-shortest-cycle-through-one": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}long long ans=1000000;for(int ban:g[0]){vector<int>d(n,-1);queue<int>q;d[0]=0;q.push(0);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){if((u==0&&v==ban)||(u==ban&&v==0))continue;if(d[v]<0){d[v]=d[u]+1;q.push(v);}}}if(d[ban]>=0)ans=min(ans,1LL*d[ban]+1);}if(ans==1000000)ans=-1;cout<<ans<<"\\n";`),
    // Forgets to restore the excluded closing edge.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}long long ans=1000000;for(int ban:g[0]){vector<int>d(n,-1);queue<int>q;d[0]=0;q.push(0);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){if((u==0&&v==ban)||(u==ban&&v==0))continue;if(d[v]<0){d[v]=d[u]+1;q.push(v);}}}if(d[ban]>=0)ans=min(ans,1LL*d[ban]);}if(ans==1000000)ans=-1;cout<<ans<<"\\n";`)],
  },
  "graph-widest-capacity-path": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<long long>>d(n,vector<long long>(n));while(m--){int u,v;long long w;cin>>u>>v>>w;d[u-1][v-1]=d[v-1][u-1]=w;}for(int k=0;k<n;++k)for(int i=0;i<n;++i)for(int j=0;j<n;++j)d[i][j]=max(d[i][j],min(d[i][k],d[k][j]));long long ans=d[0][n-1];if(!ans)ans=-1;cout<<ans<<"\\n";`),
    // Combines segments using the strongest edge instead of the weakest.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<long long>>d(n,vector<long long>(n));while(m--){int u,v;long long w;cin>>u>>v>>w;d[u-1][v-1]=d[v-1][u-1]=w;}for(int k=0;k<n;++k)for(int i=0;i<n;++i)for(int j=0;j<n;++j)d[i][j]=max(d[i][j],max(d[i][k],d[k][j]));long long ans=d[0][n-1];if(!ans)ans=-1;cout<<ans<<"\\n";`)],
  },
  "bt-directed-hamiltonian-cycles": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}long long ans=0;if(n>=2){vector<vector<int>>dp(1<<n,vector<int>(n));dp[1][0]=1;for(int mask=1;mask<(1<<n);++mask)for(int u=0;u<n;++u)if(dp[mask][u])for(int v:g[u])if(!(mask>>v&1))dp[mask|1<<v][v]+=dp[mask][u];for(auto [u,v]:es)if(v==0)ans+=dp[(1<<n)-1][u];}cout<<ans<<"\\n";`),
    // Uses the wrong direction for the closing edge.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}long long ans=0;if(n>=2){vector<vector<int>>dp(1<<n,vector<int>(n));dp[1][0]=1;for(int mask=1;mask<(1<<n);++mask)for(int u=0;u<n;++u)if(dp[mask][u])for(int v:g[u])if(!(mask>>v&1))dp[mask|1<<v][v]+=dp[mask][u];for(auto [u,v]:es)if(u==0)ans+=dp[(1<<n)-1][u];}cout<<ans<<"\\n";`)],
  },
  "graph-nonadjacent-equal-degree-pairs": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}vector<vector<bool>>adj(n,vector<bool>(n));for(auto [u,v]:es)adj[u][v]=adj[v][u]=true;long long ans=0;for(int u=0;u<n;++u)for(int v=u+1;v<n;++v)if(g[u].size()==g[v].size()&&!adj[u][v])ans++;cout<<ans<<"\\n";`),
    // Counts adjacent pairs instead of nonadjacent pairs.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}vector<vector<bool>>adj(n,vector<bool>(n));for(auto [u,v]:es)adj[u][v]=adj[v][u]=true;long long ans=0;for(int u=0;u<n;++u)for(int v=u+1;v<n;++v)if(g[u].size()==g[v].size()&&adj[u][v])ans++;cout<<ans<<"\\n";`)],
  },
  "tree-weighted-squared-distance-sum": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}for(int t=s+1;t<n;++t)ans+=a[s]*a[t]*d[t]*d[t];}cout<<ans<<"\\n";`),
    // Uses distance instead of squared distance.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}for(int t=s+1;t<n;++t)ans+=a[s]*a[t]*d[t];}cout<<ans<<"\\n";`)],
  },
  "tree-maximum-product-after-cut": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long total=accumulate(a.begin(),a.end(),0LL),ans=0;function<long long(int,int)>dfs=[&](int u,int p){long long s=a[u];for(int v:g[u])if(v!=p)s+=dfs(v,u);if(p!=-1)ans=max(ans,s*(total-s));return s;};dfs(0,-1);cout<<ans<<"\\n";`),
    // Does not subtract the detached component from the other side.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long total=accumulate(a.begin(),a.end(),0LL),ans=0;function<long long(int,int)>dfs=[&](int u,int p){long long s=a[u];for(int v:g[u])if(v!=p)s+=dfs(v,u);if(p!=-1)ans=max(ans,s*total);return s;};dfs(0,-1);cout<<ans<<"\\n";`)],
  },
  "bt-even-weight-small-diameter-subtrees": {
    solution: cpp(`int n;int k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}vector<vector<int>>d(n,vector<int>(n,-1));for(int s=0;s<n;++s){queue<int>q;d[s][s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[s][v]<0){d[s][v]=d[s][u]+1;q.push(v);}}}long long ans=0;for(int m=1;m<(1<<n);++m){int cnt=0,e=0;long long sum=0;bool ok=true;for(int u=0;u<n;++u)if(m>>u&1){cnt++;sum+=a[u];for(int v:g[u])e+=(m>>v&1);for(int v=u+1;v<n;++v)if((m>>v&1)&&d[u][v]>k)ok=false;}if(ok&&e==2*(cnt-1)&&sum%2==0)ans++;}cout<<ans<<"\\n";`),
    // Rejects a diameter equal to the bound.
    wrong: [cpp(`int n;int k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}vector<vector<int>>d(n,vector<int>(n,-1));for(int s=0;s<n;++s){queue<int>q;d[s][s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[s][v]<0){d[s][v]=d[s][u]+1;q.push(v);}}}long long ans=0;for(int m=1;m<(1<<n);++m){int cnt=0,e=0;long long sum=0;bool ok=true;for(int u=0;u<n;++u)if(m>>u&1){cnt++;sum+=a[u];for(int v:g[u])e+=(m>>v&1);for(int v=u+1;v<n;++v)if((m>>v&1)&&d[u][v]>=k)ok=false;}if(ok&&e==2*(cnt-1)&&sum%2==0)ans++;}cout<<ans<<"\\n";`)],
  },
  "tree-min-cost-dominating-set": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=LLONG_MAX;for(int m=0;m<(1<<n);++m){bool ok=true;long long c=0;for(int u=0;u<n;++u){if(m>>u&1)c+=a[u];else{bool hit=false;for(int v:g[u])if(m>>v&1)hit=true;if(!hit)ok=false;}}if(ok)ans=min(ans,c);}cout<<ans<<"\\n";`),
    // Treats an unselected neighbour as a watcher.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=LLONG_MAX;for(int m=0;m<(1<<n);++m){bool ok=true;long long c=0;for(int u=0;u<n;++u){if(m>>u&1)c+=a[u];else{bool hit=false;for(int v:g[u])if(!(m>>v&1))hit=true;if(!hit)ok=false;}}if(ok)ans=min(ans,c);}cout<<ans<<"\\n";`)],
  },
  "tree-marked-round-trip": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;function<bool(int,int)>dfs=[&](int u,int p){bool has=a[u];for(int v:g[u])if(v!=p&&dfs(v,u)){ans+=2;has=true;}return has;};dfs(0,-1);cout<<ans<<"\\n";`),
    // Forgets the return trip.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;function<bool(int,int)>dfs=[&](int u,int p){bool has=a[u];for(int v:g[u])if(v!=p&&dfs(v,u)){ans++;has=true;}return has;};dfs(0,-1);cout<<ans<<"\\n";`)],
  },
  "tree-count-zero-xor-vertex-paths": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int s=0;s<n;++s){function<void(int,int,long long)>dfs=[&](int u,int p,long long x){x^=a[u];if(u>=s&&x==0)ans++;for(int v:g[u])if(v!=p)dfs(v,u,x);};dfs(s,-1,0);}cout<<ans<<"\\n";`),
    // Omits single-vertex paths.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int s=0;s<n;++s){function<void(int,int,long long)>dfs=[&](int u,int p,long long x){x^=a[u];if(u>s&&x==0)ans++;for(int v:g[u])if(v!=p)dfs(v,u,x);};dfs(s,-1,0);}cout<<ans<<"\\n";`)],
  },
  "tree-sum-root-path-gcd": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;function<void(int,int,long long)>dfs=[&](int u,int p,long long x){x=gcd(x,a[u]);ans+=x;for(int v:g[u])if(v!=p)dfs(v,u,x);};dfs(0,-1,0);cout<<ans<<"\\n";`),
    // Ignores the earlier vertices of the root path.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;function<void(int,int,long long)>dfs=[&](int u,int p,long long x){x=a[u];ans+=x;for(int v:g[u])if(v!=p)dfs(v,u,x);};dfs(0,-1,0);cout<<ans<<"\\n";`)],
  },
  "tree-same-colour-even-leaf-pairs": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;vector<int>dep(n);function<void(int,int)>dfs=[&](int u,int p){for(int v:g[u])if(v!=p){dep[v]=dep[u]+1;dfs(v,u);}};dfs(0,-1);for(int u=0;u<n;++u)for(int v=u+1;v<n;++v)if(g[u].size()<=1&&g[v].size()<=1&&a[u]==a[v]&&(dep[u]+dep[v])%2==0)ans++;cout<<ans<<"\\n";`),
    // Counts odd distances instead of even distances.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;vector<int>dep(n);function<void(int,int)>dfs=[&](int u,int p){for(int v:g[u])if(v!=p){dep[v]=dep[u]+1;dfs(v,u);}};dfs(0,-1);for(int u=0;u<n;++u)for(int v=u+1;v<n;++v)if(g[u].size()<=1&&g[v].size()<=1&&a[u]==a[v]&&(dep[u]+dep[v])%2==1)ans++;cout<<ans<<"\\n";`)],
  },
  "tree-longest-single-colour-path": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;function<int(int,int)>dfs=[&](int u,int p){int first=0,second=0;for(int v:g[u])if(v!=p){int z=dfs(v,u)+1;if(a[v]!=a[u])continue;if(z>first){second=first;first=z;}else second=max(second,z);}ans=max(ans,1LL*(first+second));return first;};dfs(0,-1);cout<<ans<<"\\n";`),
    // Ignores paths joining two branches.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;function<int(int,int)>dfs=[&](int u,int p){int first=0,second=0;for(int v:g[u])if(v!=p){int z=dfs(v,u)+1;if(a[v]!=a[u])continue;if(z>first){second=first;first=z;}else second=max(second,z);}ans=max(ans,1LL*(first));return first;};dfs(0,-1);cout<<ans<<"\\n";`)],
  },
  "tree-centre-of-marked-vertices": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=n;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);int far=0;while(!q.empty()){int u=q.front();q.pop();if(a[u])far=max(far,d[u]);for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}ans=min(ans,1LL*far);}cout<<ans<<"\\n";`),
    // Chooses the worst centre instead of the best.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=n;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);int far=0;while(!q.empty()){int u=q.front();q.pop();if(a[u])far=max(far,d[u]);for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}ans=max(ans,1LL*far);}cout<<ans<<"\\n";`)],
  },
  "dp-burst-balloon-order": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;a.insert(a.begin(),1);a.push_back(1);vector<vector<long long>>d(n+2,vector<long long>(n+2));for(int len=1;len<=n;++len)for(int l=1;l+len-1<=n;++l){int r=l+len-1;for(int k=l;k<=r;++k)d[l][r]=max(d[l][r],d[l][k-1]+d[k+1][r]+a[l-1]*a[k]*a[r+1]);}long long ans=d[1][n];cout<<ans<<"\\n";`),
    // Omits the neighbouring multipliers.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;a.insert(a.begin(),1);a.push_back(1);vector<vector<long long>>d(n+2,vector<long long>(n+2));for(int len=1;len<=n;++len)for(int l=1;l+len-1<=n;++l){int r=l+len-1;for(int k=l;k<=r;++k)d[l][r]=max(d[l][r],d[l][k-1]+d[k+1][r]+a[k]);}long long ans=d[1][n];cout<<ans<<"\\n";`)],
  },
  "dp-overwriting-letter-printer": {
    solution: cpp(`string s;cin>>s;int n=s.size();vector<vector<int>>d(n,vector<int>(n));for(int i=n-1;i>=0;--i){d[i][i]=1;for(int j=i+1;j<n;++j){d[i][j]=1+d[i+1][j];for(int k=i+1;k<=j;++k)if(s[k]==s[i])d[i][j]=min(d[i][j],(k==i+1?0:d[i+1][k-1])+d[k][j]);}}long long ans=d[0][n-1];cout<<ans<<"\\n";`),
    // Merges operations for unequal letters.
    wrong: [cpp(`string s;cin>>s;int n=s.size();vector<vector<int>>d(n,vector<int>(n));for(int i=n-1;i>=0;--i){d[i][i]=1;for(int j=i+1;j<n;++j){d[i][j]=1+d[i+1][j];for(int k=i+1;k<=j;++k)if(s[k]!=s[i])d[i][j]=min(d[i][j],(k==i+1?0:d[i+1][k-1])+d[k][j]);}}long long ans=d[0][n-1];cout<<ans<<"\\n";`)],
  },
  "dp-cut-stick-minimum-cost": {
    solution: cpp(`int L,n;cin>>L>>n;vector<int>a(n+2);a[0]=0;a[n+1]=L;for(int i=1;i<=n;++i)cin>>a[i];sort(a.begin(),a.end());vector<vector<long long>>d(n+2,vector<long long>(n+2));for(int len=2;len<n+2;++len)for(int i=0;i+len<n+2;++i){int j=i+len;d[i][j]=LLONG_MAX;for(int k=i+1;k<j;++k)d[i][j]=min(d[i][j],d[i][k]+d[k][j]+a[j]-a[i]);}long long ans=d[0][n+1];cout<<ans<<"\\n";`),
    // Charges the original length for every cut.
    wrong: [cpp(`int L,n;cin>>L>>n;vector<int>a(n+2);a[0]=0;a[n+1]=L;for(int i=1;i<=n;++i)cin>>a[i];sort(a.begin(),a.end());vector<vector<long long>>d(n+2,vector<long long>(n+2));for(int len=2;len<n+2;++len)for(int i=0;i+len<n+2;++i){int j=i+len;d[i][j]=LLONG_MAX;for(int k=i+1;k<j;++k)d[i][j]=min(d[i][j],d[i][k]+d[k][j]+L);}long long ans=d[0][n+1];cout<<ans<<"\\n";`)],
  },
  "dp-vowels-with-successor-rules": {
    solution: cpp(`int n;cin>>n;const long long M=1000000007;array<long long,5>d{1,1,1,1,1};for(int i=1;i<n;++i)d={(d[1]+d[2]+d[4])%M,(d[0]+d[2])%M,(d[1]+d[3])%M,d[2]%M,(d[2]+d[3])%M};long long ans=accumulate(d.begin(),d.end(),0LL)%M;cout<<ans<<"\\n";`),
    // Uses length n+1 instead of n.
    wrong: [cpp(`int n;cin>>n;const long long M=1000000007;array<long long,5>d{1,1,1,1,1};for(int i=0;i<n;++i)d={(d[1]+d[2]+d[4])%M,(d[0]+d[2])%M,(d[1]+d[3])%M,d[2]%M,(d[2]+d[3])%M};long long ans=accumulate(d.begin(),d.end(),0LL)%M;cout<<ans<<"\\n";`)],
  },
  "dp-two-intervals-fixed-lengths": {
    solution: cpp(`int n,L,M;cin>>n>>L>>M;vector<long long>p(n+1);for(int i=1;i<=n;++i){cin>>p[i];p[i]+=p[i-1];}long long ans=LLONG_MIN;for(int i=0;i+L<=n;++i)for(int j=0;j+M<=n;++j)if(i+L<=j||j+M<=i)ans=max(ans,p[i+L]-p[i]+p[j+M]-p[j]);cout<<ans<<"\\n";`),
    // Requires the length-L interval to come first.
    wrong: [cpp(`int n,L,M;cin>>n>>L>>M;vector<long long>p(n+1);for(int i=1;i<=n;++i){cin>>p[i];p[i]+=p[i-1];}long long ans=LLONG_MIN;for(int i=0;i+L<=n;++i)for(int j=0;j+M<=n;++j)if(i+L<=j)ans=max(ans,p[i+L]-p[i]+p[j+M]-p[j]);cout<<ans<<"\\n";`)],
  },
  "dp-paint-exact-colour-blocks": {
    solution: cpp(`int n,k;cin>>n>>k;const long long INF=4000000000000000000LL;vector<array<long long,3>>cost(n);for(auto&c:cost)cin>>c[0]>>c[1]>>c[2];vector<array<long long,3>>d(k+1,array<long long,3>{INF,INF,INF});d[1]=cost[0];for(int i=1;i<n;++i){auto e=d;for(auto&x:e)x={INF,INF,INF};for(int b=1;b<=k;++b)for(int c=0;c<3;++c)for(int p=0;p<3;++p){int z=b+(c!=p);if(z<=k)e[z][c]=min(e[z][c],d[b][p]+cost[i][c]);}d=e;}long long ans=*min_element(d[k].begin(),d[k].end());if(ans>=INF)ans=-1;cout<<ans<<"\\n";`),
    // Starts a new block when the colour stays the same.
    wrong: [cpp(`int n,k;cin>>n>>k;const long long INF=4000000000000000000LL;vector<array<long long,3>>cost(n);for(auto&c:cost)cin>>c[0]>>c[1]>>c[2];vector<array<long long,3>>d(k+1,array<long long,3>{INF,INF,INF});d[1]=cost[0];for(int i=1;i<n;++i){auto e=d;for(auto&x:e)x={INF,INF,INF};for(int b=1;b<=k;++b)for(int c=0;c<3;++c)for(int p=0;p<3;++p){int z=b+(c==p);if(z<=k)e[z][c]=min(e[z][c],d[b][p]+cost[i][c]);}d=e;}long long ans=*min_element(d[k].begin(),d[k].end());if(ans>=INF)ans=-1;cout<<ans<<"\\n";`)],
  },
  "dp-minimum-codepoint-deletion": {
    solution: cpp(`string a,b;cin>>a>>b;int n=a.size(),m=b.size();vector<vector<long long>>d(n+1,vector<long long>(m+1));for(int i=1;i<=n;++i)d[i][0]=d[i-1][0]+a[i-1];for(int j=1;j<=m;++j)d[0][j]=d[0][j-1]+b[j-1];for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)d[i][j]=a[i-1]==b[j-1]?d[i-1][j-1]:min(d[i-1][j]+a[i-1],d[i][j-1]+b[j-1]);long long ans=d[n][m];cout<<ans<<"\\n";`),
    // Treats unequal characters as a match.
    wrong: [cpp(`string a,b;cin>>a>>b;int n=a.size(),m=b.size();vector<vector<long long>>d(n+1,vector<long long>(m+1));for(int i=1;i<=n;++i)d[i][0]=d[i-1][0]+a[i-1];for(int j=1;j<=m;++j)d[0][j]=d[0][j-1]+b[j-1];for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)d[i][j]=a[i-1]!=b[j-1]?d[i-1][j-1]:min(d[i-1][j]+a[i-1],d[i][j-1]+b[j-1]);long long ans=d[n][m];cout<<ans<<"\\n";`)],
  },
  "dp-dot-star-full-match": {
    solution: cpp(`string s,p;cin>>s>>p;int n=s.size(),m=p.size();vector<vector<int>>d(n+1,vector<int>(m+1));d[0][0]=1;for(int j=2;j<=m;++j)if(p[j-1]=='*')d[0][j]=d[0][j-2];for(int i=1;i<=n;++i)for(int j=1;j<=m;++j){if(p[j-1]=='*'){d[i][j]=d[i][j-2];if(p[j-2]=='.'||p[j-2]==s[i-1])d[i][j]|=d[i-1][j];}else if(p[j-1]=='.'||p[j-1]==s[i-1])d[i][j]=d[i-1][j-1];}long long ans=d[n][m];cout<<ans<<"\\n";`),
    // Does not allow zero repetitions under a star.
    wrong: [cpp(`string s,p;cin>>s>>p;int n=s.size(),m=p.size();vector<vector<int>>d(n+1,vector<int>(m+1));d[0][0]=1;for(int j=2;j<=m;++j)if(p[j-1]=='*')d[0][j]=d[0][j-2];for(int i=1;i<=n;++i)for(int j=1;j<=m;++j){if(p[j-1]=='*'){d[i][j]=0;if(p[j-2]=='.'||p[j-2]==s[i-1])d[i][j]|=d[i-1][j];}else if(p[j-1]=='.'||p[j-1]==s[i-1])d[i][j]=d[i-1][j-1];}long long ans=d[n][m];cout<<ans<<"\\n";`)],
  },
  "dp-dice-sum-no-equal-neighbours": {
    solution: cpp(`int n,S;cin>>n>>S;const long long M=1000000007;vector<array<long long,7>>d(S+1);d[0][0]=1;for(int i=0;i<n;++i){vector<array<long long,7>>e(S+1);for(int s=0;s<=S;++s)for(int p=0;p<=6;++p)for(int x=1;x<=6&&s+x<=S;++x)if(x!=p)e[s+x][x]=(e[s+x][x]+d[s][p])%M;d=e;}long long ans=0;for(int x=1;x<=6;++x)ans=(ans+d[S][x])%M;cout<<ans<<"\\n";`),
    // Allows equal consecutive rolls.
    wrong: [cpp(`int n,S;cin>>n>>S;const long long M=1000000007;vector<array<long long,7>>d(S+1);d[0][0]=1;for(int i=0;i<n;++i){vector<array<long long,7>>e(S+1);for(int s=0;s<=S;++s)for(int p=0;p<=6;++p)for(int x=1;x<=6&&s+x<=S;++x)if(true)e[s+x][x]=(e[s+x][x]+d[s][p])%M;d=e;}long long ans=0;for(int x=1;x<=6;++x)ans=(ans+d[S][x])%M;cout<<ans<<"\\n";`)],
  },
  "dp-min-score-polygon-triangulation": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<vector<long long>>d(n,vector<long long>(n));for(int len=2;len<n;++len)for(int l=0;l+len<n;++l){int r=l+len;d[l][r]=LLONG_MAX;for(int k=l+1;k<r;++k)d[l][r]=min(d[l][r],d[l][k]+d[k][r]+a[l]*a[k]*a[r]);}long long ans=d[0][n-1];cout<<ans<<"\\n";`),
    // Adds labels rather than multiplying them.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<vector<long long>>d(n,vector<long long>(n));for(int len=2;len<n;++len)for(int l=0;l+len<n;++l){int r=l+len;d[l][r]=LLONG_MAX;for(int k=l+1;k<r;++k)d[l][r]=min(d[l][r],d[l][k]+d[k][r]+a[l]+a[k]+a[r]);}long long ans=d[0][n-1];cout<<ans<<"\\n";`)],
  },
  "greedy-merge-exactly-k-ropes": {
    solution: cpp(`int n,k;cin>>n>>k;priority_queue<long long,vector<long long>,greater<long long>>q;for(int i=0;i<n;++i){int x;cin>>x;q.push(x);}long long ans=0;if((n-1)%(k-1))ans=-1;else while(q.size()>1){long long s=0;for(int i=0;i<k;++i){s+=q.top();q.pop();}ans+=s;q.push(s);} cout<<ans<<"\\n";`),
    // Merges the largest ropes first.
    wrong: [cpp(`int n,k;cin>>n>>k;priority_queue<long long,vector<long long>,less<long long>>q;for(int i=0;i<n;++i){int x;cin>>x;q.push(x);}long long ans=0;if((n-1)%(k-1))ans=-1;else while(q.size()>1){long long s=0;for(int i=0;i<k;++i){s+=q.top();q.pop();}ans+=s;q.push(s);} cout<<ans<<"\\n";`)],
  },
  "greedy-limited-tank-fuel-cost": {
    solution: cpp(`int n,C;cin>>n>>C;vector<long long>p(n);for(auto&x:p)cin>>x;long long ans=0;int fuel=0;for(int i=0;i<n;++i){int target=min(C,n-i);for(int j=i+1;j<n&&j-i<=C;++j)if(p[j]<p[i]){target=j-i;break;}int buy=max(0,target-fuel);ans+=buy*p[i];fuel+=buy-1;}cout<<ans<<"\\n";`),
    // Plans to reach a cheaper station beyond tank range.
    wrong: [cpp(`int n,C;cin>>n>>C;vector<long long>p(n);for(auto&x:p)cin>>x;long long ans=0;int fuel=0;for(int i=0;i<n;++i){int target=min(C,n-i);for(int j=i+1;j<n&&j-i<=n;++j)if(p[j]<p[i]){target=j-i;break;}int buy=max(0,target-fuel);ans+=buy*p[i];fuel+=buy-1;}cout<<ans<<"\\n";`)],
  },
  "greedy-circular-candy-ratings": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<int>c(n,1),order(n);iota(order.begin(),order.end(),0);sort(order.begin(),order.end(),[&](int i,int j){return a[i]<a[j];});for(int u:order)for(int v:{(u+n-1)%n,(u+1)%n})if(a[u]>a[v])c[u]=max(c[u],c[v]+1);long long ans=accumulate(c.begin(),c.end(),0LL);cout<<ans<<"\\n";`),
    // Drops the wraparound neighbour at the first position.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<int>c(n,1),order(n);iota(order.begin(),order.end(),0);sort(order.begin(),order.end(),[&](int i,int j){return a[i]<a[j];});for(int u:order)for(int v:{max(0,u-1),(u+1)%n})if(a[u]>a[v])c[u]=max(c[u],c[v]+1);long long ans=accumulate(c.begin(),c.end(),0LL);cout<<ans<<"\\n";`)],
  },
  "greedy-rearrange-distance-k": {
    solution: cpp(`string s;int k;cin>>s>>k;int c[26]={};for(char x:s)c[x-97]++;int f=*max_element(c,c+26),t=count(c,c+26,f);long long ans=((f-1)*k+t<=(int)s.size());cout<<ans<<"\\n";`),
    // Adds one extra separation block.
    wrong: [cpp(`string s;int k;cin>>s>>k;int c[26]={};for(char x:s)c[x-97]++;int f=*max_element(c,c+26),t=count(c,c+26,f);long long ans=(f*k+t<=(int)s.size());cout<<ans<<"\\n";`)],
  },
  "greedy-delete-to-multiple-25": {
    solution: cpp(`string s;cin>>s;int n=s.size();long long ans=n+1;for(int i=0;i<n;++i){if(s[i]=='0')ans=min(ans,1LL*n-1);for(int j=i+1;j<n;++j)if(((s[i]-48)*10+s[j]-48)%25==0)ans=min(ans,1LL*(n-i-2));}if(ans==n+1)ans=-1;cout<<ans<<"\\n";`),
    // Forgets the deletions needed between the last two digits.
    wrong: [cpp(`string s;cin>>s;int n=s.size();long long ans=n+1;for(int i=0;i<n;++i){if(s[i]=='0')ans=min(ans,1LL*n-1);for(int j=i+1;j<n;++j)if(((s[i]-48)*10+s[j]-48)%25==0)ans=min(ans,1LL*(n-j-1));}if(ans==n+1)ans=-1;cout<<ans<<"\\n";`)],
  },
  "greedy-min-increasing-jumps": {
    solution: cpp(`long long n;cin>>n;n=llabs(n);long long ans=0,s=0;while(s<n||(s-n)%2){++ans;s+=ans;}cout<<ans<<"\\n";`),
    // Ignores whether the overshoot can be cancelled.
    wrong: [cpp(`long long n;cin>>n;n=llabs(n);long long ans=0,s=0;while(s<n){++ans;s+=ans;}cout<<ans<<"\\n";`)],
  },
  "greedy-projects-maximum-capital": {
    solution: cpp(`int n,k;long long W;cin>>n>>k>>W;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.first;for(auto&x:a)cin>>x.second;sort(a.begin(),a.end());priority_queue<long long>q;int i=0;while(k--){while(i<n&&a[i].first<=W)q.push(a[i++].second);if(q.empty())break;W+=q.top();q.pop();}long long ans=W;cout<<ans<<"\\n";`),
    // Rejects projects exactly affordable.
    wrong: [cpp(`int n,k;long long W;cin>>n>>k>>W;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.first;for(auto&x:a)cin>>x.second;sort(a.begin(),a.end());priority_queue<long long>q;int i=0;while(k--){while(i<n&&a[i].first<W)q.push(a[i++].second);if(q.empty())break;W+=q.top();q.pop();}long long ans=W;cout<<ans<<"\\n";`)],
  },
  "greedy-minimum-initial-energy": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.first>>x.second;sort(a.begin(),a.end(),[](auto x,auto y){return x.second-x.first>y.second-y.first;});long long ans=0,used=0;for(auto [c,m]:a){ans=max(ans,used+m);used+=c;}cout<<ans<<"\\n";`),
    // Uses the reverse task order.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.first>>x.second;sort(a.begin(),a.end(),[](auto x,auto y){return x.second-x.first<y.second-y.first;});long long ans=0,used=0;for(auto [c,m]:a){ans=max(ans,used+m);used+=c;}cout<<ans<<"\\n";`)],
  },
  "greedy-patch-all-small-subset-sums": {
    solution: cpp(`int n;long long N;cin>>n>>N;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long reach=1,ans=0;int i=0;while(reach<=N){if(i<n&&a[i]<=reach)reach+=a[i++];else{reach+=reach;ans++;}}cout<<ans<<"\\n";`),
    // Cannot extend coverage using the next missing value itself.
    wrong: [cpp(`int n;long long N;cin>>n>>N;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long reach=1,ans=0;int i=0;while(reach<=N){if(i<n&&a[i]<reach)reach+=a[i++];else{reach+=reach;ans++;}}cout<<ans<<"\\n";`)],
  },
  "greedy-maximum-courses-before-deadlines": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.second>>x.first;sort(a.begin(),a.end());priority_queue<long long>q;long long time=0;for(auto [end,d]:a){time+=d;q.push(d);if(time>end){time-=q.top();q.pop();}}long long ans=q.size();cout<<ans<<"\\n";`),
    // Rejects courses finishing exactly at their deadline.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.second>>x.first;sort(a.begin(),a.end());priority_queue<long long>q;long long time=0;for(auto [end,d]:a){time+=d;q.push(d);if(time>=end){time-=q.top();q.pop();}}long long ans=q.size();cout<<ans<<"\\n";`)],
  },
  "grid-largest-plus-order": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]){int k=1;while(i-k>=0&&i+k<n&&j-k>=0&&j+k<m&&a[i-k][j]&&a[i+k][j]&&a[i][j-k]&&a[i][j+k])k++;ans=max(ans,1LL*k);}cout<<ans<<"\\n";`),
    // Does not check the right arm.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]){int k=1;while(i-k>=0&&i+k<n&&j-k>=0&&j+k<m&&a[i-k][j]&&a[i+k][j]&&a[i][j-k]&&true)k++;ans=max(ans,1LL*k);}cout<<ans<<"\\n";`)],
  },
  "grid-largest-square-with-budget": {
    solution: cpp(`int n,m;long long K;cin>>n>>m>>K;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;vector<vector<long long>>p(n+1,vector<long long>(m+1));for(int i=0;i<n;++i)for(int j=0;j<m;++j)p[i+1][j+1]=a[i][j]+p[i][j+1]+p[i+1][j]-p[i][j];long long ans=0;for(int k=1;k<=min(n,m);++k)for(int i=0;i+k<=n;++i)for(int j=0;j+k<=m;++j)if(p[i+k][j+k]-p[i][j+k]-p[i+k][j]+p[i][j]<=K)ans=k;cout<<ans<<"\\n";`),
    // Rejects a square exactly using the budget.
    wrong: [cpp(`int n,m;long long K;cin>>n>>m>>K;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;vector<vector<long long>>p(n+1,vector<long long>(m+1));for(int i=0;i<n;++i)for(int j=0;j<m;++j)p[i+1][j+1]=a[i][j]+p[i][j+1]+p[i+1][j]-p[i][j];long long ans=0;for(int k=1;k<=min(n,m);++k)for(int i=0;i+k<=n;++i)for(int j=0;j+k<=m;++j)if(p[i+k][j+k]-p[i][j+k]-p[i+k][j]+p[i][j]<K)ans=k;cout<<ans<<"\\n";`)],
  },
  "grid-l-tromino-placements": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;long long ans=0;for(int i=0;i+1<n;++i)for(int j=0;j+1<m;++j){int s=a[i][j]+a[i+1][j]+a[i][j+1]+a[i+1][j+1];for(int x=0;x<2;++x)for(int y=0;y<2;++y)ans+=(s-a[i+x][j+y]==3);}cout<<ans<<"\\n";`),
    // Counts an almost-full square four times and misses full squares.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;long long ans=0;for(int i=0;i+1<n;++i)for(int j=0;j+1<m;++j){int s=a[i][j]+a[i+1][j]+a[i][j+1]+a[i+1][j+1];for(int x=0;x<2;++x)for(int y=0;y<2;++y)ans+=(s==3);}cout<<ans<<"\\n";`)],
  },
  "grid-max-zeroes-one-corner-path": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;vector<vector<array<int,2>>>v(n,vector<array<int,2>>(m));for(int i=0;i<n;++i)for(int j=0;j<m;++j)for(int p=0;p<2;++p){int x=a[i][j],b=p?5:2;while(x%b==0){v[i][j][p]++;x/=b;}}long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)for(int di:{-1,1})for(int dj:{-1,1}){int s[2]={};s[0]=v[i][j][0];s[1]=v[i][j][1];for(int x=i+di;x>=0&&x<n;x+=di)for(int p=0;p<2;++p)s[p]+=v[x][j][p];for(int y=j+dj;y>=0&&y<m;y+=dj)for(int p=0;p<2;++p)s[p]+=v[i][y][p];ans=max(ans,1LL*min(s[0],s[1]));}cout<<ans<<"\\n";`),
    // Uses the larger prime exponent instead of the smaller.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;vector<vector<array<int,2>>>v(n,vector<array<int,2>>(m));for(int i=0;i<n;++i)for(int j=0;j<m;++j)for(int p=0;p<2;++p){int x=a[i][j],b=p?5:2;while(x%b==0){v[i][j][p]++;x/=b;}}long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)for(int di:{-1,1})for(int dj:{-1,1}){int s[2]={};s[0]=v[i][j][0];s[1]=v[i][j][1];for(int x=i+di;x>=0&&x<n;x+=di)for(int p=0;p<2;++p)s[p]+=v[x][j][p];for(int y=j+dj;y>=0&&y<m;y+=dj)for(int p=0;p<2;++p)s[p]+=v[i][y][p];ans=max(ans,1LL*max(s[0],s[1]));}cout<<ans<<"\\n";`)],
  },
  "geo-remove-one-minimize-manhattan-diameter": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=LLONG_MAX;for(int ban=0;ban<n;++ban){long long diam=0;for(int i=0;i<n;++i)if(i!=ban)for(int j=i+1;j<n;++j)if(j!=ban)diam=max(diam,llabs(a[i].first-a[j].first)+llabs(a[i].second-a[j].second));ans=min(ans,diam);}cout<<ans<<"\\n";`),
    // Selects the worst removed point.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=LLONG_MAX;for(int ban=0;ban<n;++ban){long long diam=0;for(int i=0;i<n;++i)if(i!=ban)for(int j=i+1;j<n;++j)if(j!=ban)diam=max(diam,llabs(a[i].first-a[j].first)+llabs(a[i].second-a[j].second));ans=max(ans==LLONG_MAX?0:ans,diam);}cout<<ans<<"\\n";`)],
  },
  "grid-max-binary-image-overlap": {
    solution: cpp(`int n;cin>>n;vector<vector<int>>a(n,vector<int>(n)),b=a;for(auto&r:a)for(auto&x:r)cin>>x;for(auto&r:b)for(auto&x:r)cin>>x;long long ans=0;for(int dx=1-n;dx<n;++dx)for(int dy=1-n;dy<n;++dy){long long c=0;for(int i=0;i<n;++i)for(int j=0;j<n;++j)if(i+dx>=0&&i+dx<n&&j+dy>=0&&j+dy<n)c+=a[i][j]*b[i+dx][j+dy];ans=max(ans,c);}cout<<ans<<"\\n";`),
    // Forbids upward translations.
    wrong: [cpp(`int n;cin>>n;vector<vector<int>>a(n,vector<int>(n)),b=a;for(auto&r:a)for(auto&x:r)cin>>x;for(auto&r:b)for(auto&x:r)cin>>x;long long ans=0;for(int dx=0;dx<n;++dx)for(int dy=1-n;dy<n;++dy){long long c=0;for(int i=0;i<n;++i)for(int j=0;j<n;++j)if(i+dx>=0&&i+dx<n&&j+dy>=0&&j+dy<n)c+=a[i][j]*b[i+dx][j+dy];ans=max(ans,c);}cout<<ans<<"\\n";`)],
  },
  "geo-equal-aspect-rectangle-pairs": {
    solution: cpp(`int n;cin>>n;map<pair<long long,long long>,long long>c;long long ans=0;while(n--){long long w,h;cin>>w>>h;long long g=gcd(w,h);auto key=make_pair(w/g,h/g);ans+=c[key]++;}cout<<ans<<"\\n";`),
    // Allows rotating one rectangle.
    wrong: [cpp(`int n;cin>>n;map<pair<long long,long long>,long long>c;long long ans=0;while(n--){long long w,h;cin>>w>>h;long long g=gcd(w,h);auto key=make_pair(min(w,h)/g,max(w,h)/g);ans+=c[key]++;}cout<<ans<<"\\n";`)],
  },
  "geo-min-perimeter-cover-k-points": {
    solution: cpp(`int n,k;cin>>n>>k;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=LLONG_MAX;for(int mask=1;mask<(1<<n);++mask)if(__builtin_popcount((unsigned)mask)==k){long long lx=LLONG_MAX,ly=lx,rx=LLONG_MIN,ry=rx;for(int i=0;i<n;++i)if(mask>>i&1){lx=min(lx,a[i].first);rx=max(rx,a[i].first);ly=min(ly,a[i].second);ry=max(ry,a[i].second);}ans=min(ans,2*(rx-lx+ry-ly));}cout<<ans<<"\\n";`),
    // Minimizes area instead of perimeter.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=LLONG_MAX;for(int mask=1;mask<(1<<n);++mask)if(__builtin_popcount((unsigned)mask)==k){long long lx=LLONG_MAX,ly=lx,rx=LLONG_MIN,ry=rx;for(int i=0;i<n;++i)if(mask>>i&1){lx=min(lx,a[i].first);rx=max(rx,a[i].first);ly=min(ly,a[i].second);ry=max(ry,a[i].second);}ans=min(ans,(rx-lx)*(ry-ly));}cout<<ans<<"\\n";`)],
  },
  "geo-opposite-pairs-about-origin": {
    solution: cpp(`int n;cin>>n;set<pair<long long,long long>>seen;long long ans=0;while(n--){long long x,y;cin>>x>>y;if(seen.count(make_pair(-x,-y)))ans++;seen.emplace(x,y);}cout<<ans<<"\\n";`),
    // Reflects in an axis instead of the origin.
    wrong: [cpp(`int n;cin>>n;set<pair<long long,long long>>seen;long long ans=0;while(n--){long long x,y;cin>>x>>y;if(seen.count(make_pair(-x,y)))ans++;seen.emplace(x,y);}cout<<ans<<"\\n";`)],
  },
  "fnd-clockwise-spiral-cell-number": {
    solution: cpp(`int n,r,c;cin>>n>>r>>c;--r;--c;vector<vector<int>>a(n,vector<int>(n));int dx[]={0,1,0,-1},dy[]={1,0,-1,0},x=0,y=0,d=0;for(int v=1;v<=n*n;++v){a[x][y]=v;int xx=x+dx[d],yy=y+dy[d];if(xx<0||xx>=n||yy<0||yy>=n||a[xx][yy])d=(d+1)%4;x+=dx[d];y+=dy[d];}long long ans=a[r][c];cout<<ans<<"\\n";`),
    // Transposes the requested coordinates.
    wrong: [cpp(`int n,r,c;cin>>n>>r>>c;--r;--c;vector<vector<int>>a(n,vector<int>(n));int dx[]={0,1,0,-1},dy[]={1,0,-1,0},x=0,y=0,d=0;for(int v=1;v<=n*n;++v){a[x][y]=v;int xx=x+dx[d],yy=y+dy[d];if(xx<0||xx>=n||yy<0||yy>=n||a[xx][yy])d=(d+1)%4;x+=dx[d];y+=dy[d];}long long ans=a[c][r];cout<<ans<<"\\n";`)],
  },
  "bit-smallest-unmakeable-or": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;set<long long>s(a.begin(),a.end());long long ans=1;while(s.count(ans))ans*=2;cout<<ans<<"\\n";`),
    // Searches missing elements instead of missing subset OR values.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;set<long long>s(a.begin(),a.end());long long ans=1;while(s.count(ans))ans++;cout<<ans<<"\\n";`)],
  },
  "bit-sum-of-pairwise-xors": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int b=0;b<31;++b){long long c=0;for(long long x:a)c+=(x>>b)&1;ans+=c*(n-c)*(1LL<<b);}cout<<ans<<"\\n";`),
    // Divides an already-unordered pair count by two.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int b=0;b<31;++b){long long c=0;for(long long x:a)c+=(x>>b)&1;ans+=c*(n-c)/2*(1LL<<b);}cout<<ans<<"\\n";`)],
  },
  "bt-count-subsets-maximum-or": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long target=0,ans=0;for(auto x:a)target|=x;for(int m=1;m<(1<<n);++m){long long v=0;for(int i=0;i<n;++i)if(m>>i&1)v|=a[i];ans+=(v==target);}cout<<ans<<"\\n";`),
    // Incorrectly counts the empty subset in an all-zero array.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long target=0,ans=0;for(auto x:a)target|=x;for(int m=0;m<(1<<n);++m){long long v=0;for(int i=0;i<n;++i)if(m>>i&1)v|=a[i];ans+=(v==target);}cout<<ans<<"\\n";`)],
  },
  "bit-maximum-and-of-k-values": {
    solution: cpp(`int n,k;cin>>n>>k;vector<int>a(n);for(int&x:a)cin>>x;long long ans=0;for(int b=30;b>=0;--b){int v=ans|(1<<b),c=0;for(int x:a)c+=((x&v)==v);if(c>=k)ans=v;}cout<<ans<<"\\n";`),
    // Requires more than k eligible entries.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<int>a(n);for(int&x:a)cin>>x;long long ans=0;for(int b=30;b>=0;--b){int v=ans|(1<<b),c=0;for(int x:a)c+=((x&v)==v);if(c>k)ans=v;}cout<<ans<<"\\n";`)],
  },
  "math-total-one-bits-through-n": {
    solution: cpp(`long long n;cin>>n;function<long long(long long)>f=[&](long long x)->long long{if(x<=0)return 0;int b=63-__builtin_clzll((unsigned long long)x);long long p=1LL<<b;return (b?1LL*b*(p/2):0)+(x-p+1)+f(x-p);};long long ans=f(n);cout<<ans<<"\\n";`),
    // Omits the leading one of the power-of-two endpoint.
    wrong: [cpp(`long long n;cin>>n;function<long long(long long)>f=[&](long long x)->long long{if(x<=0)return 0;int b=63-__builtin_clzll((unsigned long long)x);long long p=1LL<<b;return (b?1LL*b*(p/2):0)+(x-p)+f(x-p);};long long ans=f(n);cout<<ans<<"\\n";`)],
  },
  "bt-kth-fixed-weight-binary-word": {
    solution: cpp(`int n,k;long long r;cin>>n>>k>>r;long long C[41][41]={};for(int i=0;i<=40;++i){C[i][0]=C[i][i]=1;for(int j=1;j<i;++j)C[i][j]=C[i-1][j-1]+C[i-1][j];}string ans;if(r>C[n][k])ans="-1";else for(int i=n;i>0;--i){long long z=(k<=i-1?C[i-1][k]:0);if(r<=z)ans+='0';else{ans+='1';r-=z;k--;}}cout<<ans<<'\\n';`),
    // Skips the final string of the zero-prefix block.
    wrong: [cpp(`int n,k;long long r;cin>>n>>k>>r;long long C[41][41]={};for(int i=0;i<=40;++i){C[i][0]=C[i][i]=1;for(int j=1;j<i;++j)C[i][j]=C[i-1][j-1]+C[i-1][j];}string ans;if(r>C[n][k])ans="-1";else for(int i=n;i>0;--i){long long z=(k<=i-1?C[i-1][k]:0);if(r<z)ans+='0';else{ans+='1';r-=z;k--;}}cout<<ans<<'\\n';`)],
  },
  "dp-permutations-exact-inversion-count": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>d(k+1);d[0]=1;const long long M=1000000007;for(int i=1;i<=n;++i){vector<long long>e(k+1);for(int j=0;j<=k;++j)for(int x=0;x<i&&x<=j;++x)e[j]=(e[j]+d[j-x])%M;d=e;}long long ans=d[k];cout<<ans<<"\\n";`),
    // Allows too many inversions when inserting the newest element.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>d(k+1);d[0]=1;const long long M=1000000007;for(int i=1;i<=n;++i){vector<long long>e(k+1);for(int j=0;j<=k;++j)for(int x=0;x<=i&&x<=j;++x)e[j]=(e[j]+d[j-x])%M;d=e;}long long ans=d[k];cout<<ans<<"\\n";`)],
  },
  "dp-permutations-exact-descents": {
    solution: cpp(`int n,k;cin>>n>>k;const long long M=1000000007;vector<long long>d(n+1);d[0]=1;for(int i=2;i<=n;++i){vector<long long>e(n+1);for(int j=0;j<i;++j)e[j]=((j+1)*d[j]+(j?(i-j)*d[j-1]:0))%M;d=e;}long long ans=d[k];cout<<ans<<"\\n";`),
    // Adds an extra insertion position creating a descent.
    wrong: [cpp(`int n,k;cin>>n>>k;const long long M=1000000007;vector<long long>d(n+1);d[0]=1;for(int i=2;i<=n;++i){vector<long long>e(n+1);for(int j=0;j<i;++j)e[j]=((j+1)*d[j]+(j?(i-j+1)*d[j-1]:0))%M;d=e;}long long ans=d[k];cout<<ans<<"\\n";`)],
  },
  "math-count-surjective-colourings": {
    solution: cpp(`int n,k;cin>>n>>k;const long long M=1000000007;vector<long long>d(k+1);d[0]=1;for(int i=0;i<n;++i){vector<long long>e(k+1);for(int j=1;j<=k;++j)e[j]=(j*d[j]+(k-j+1)*d[j-1])%M;d=e;}long long ans=d[k];cout<<ans<<"\\n";`),
    // Treats the as-yet unused colours as indistinguishable.
    wrong: [cpp(`int n,k;cin>>n>>k;const long long M=1000000007;vector<long long>d(k+1);d[0]=1;for(int i=0;i<n;++i){vector<long long>e(k+1);for(int j=1;j<=k;++j)e[j]=(j*d[j]+d[j-1])%M;d=e;}long long ans=d[k];cout<<ans<<"\\n";`)],
  },
  "math-connected-labelled-graph-count": {
    solution: cpp(`int n;cin>>n;const long long M=1000000007;vector<vector<long long>>C(n+1,vector<long long>(n+1));for(int i=0;i<=n;++i){C[i][0]=C[i][i]=1;for(int j=1;j<i;++j)C[i][j]=(C[i-1][j]+C[i-1][j-1])%M;}auto pw=[&](long long e){long long a=2,r=1;while(e){if(e&1)r=r*a%M;a=a*a%M;e>>=1;}return r;};vector<long long>d(n+1);for(int i=1;i<=n;++i){d[i]=pw(1LL*i*(i-1)/2);for(int j=1;j<i;++j)d[i]=(d[i]-C[i-1][j-1]*d[j]%M*pw(1LL*(i-j)*(i-j-1)/2)%M+M)%M;}long long ans=d[n];cout<<ans<<"\\n";`),
    // Overcounts the choices for the component containing vertex one.
    wrong: [cpp(`int n;cin>>n;const long long M=1000000007;vector<vector<long long>>C(n+1,vector<long long>(n+1));for(int i=0;i<=n;++i){C[i][0]=C[i][i]=1;for(int j=1;j<i;++j)C[i][j]=(C[i-1][j]+C[i-1][j-1])%M;}auto pw=[&](long long e){long long a=2,r=1;while(e){if(e&1)r=r*a%M;a=a*a%M;e>>=1;}return r;};vector<long long>d(n+1);for(int i=1;i<=n;++i){d[i]=pw(1LL*i*(i-1)/2);for(int j=1;j<i;++j)d[i]=(d[i]-C[i][j]*d[j]%M*pw(1LL*(i-j)*(i-j-1)/2)%M+M)%M;}long long ans=d[n];cout<<ans<<"\\n";`)],
  },
  "str-shortest-absent-binary-word": {
    solution: cpp(`string s;cin>>s;string ans;for(int len=1;ans.empty();++len){set<string>have;for(int i=0;i+len<=(int)s.size();++i)have.insert(s.substr(i,len));for(int v=0;v<(1<<len);++v){string w(len,'0');for(int b=0;b<len;++b)if(v>>b&1)w[len-1-b]='1';if(!have.count(w)){ans=w;break;}}}cout<<ans<<'\\n';`),
    // Searches words in reverse-bit rather than lexicographic order.
    wrong: [cpp(`string s;cin>>s;string ans;for(int len=1;ans.empty();++len){set<string>have;for(int i=0;i+len<=(int)s.size();++i)have.insert(s.substr(i,len));for(int v=0;v<(1<<len);++v){string w(len,'0');for(int b=0;b<len;++b)if(v>>b&1)w[b]='1';if(!have.count(w)){ans=w;break;}}}cout<<ans<<'\\n';`)],
  },
  "dp-delete-to-divisibility-chain": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;sort(a.begin(),a.end());vector<int>d(n,1);for(int i=0;i<n;++i)for(int j=0;j<i;++j)if(a[i]%a[j]==0)d[i]=max(d[i],d[j]+1);long long ans=n-*max_element(d.begin(),d.end());cout<<ans<<"\\n";`),
    // Checks divisibility backwards after sorting.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;sort(a.begin(),a.end());vector<int>d(n,1);for(int i=0;i<n;++i)for(int j=0;j<i;++j)if(a[j]%a[i]==0)d[i]=max(d[i],d[j]+1);long long ans=n-*max_element(d.begin(),d.end());cout<<ans<<"\\n";`)],
  },
  "dp-alternating-subsequences-length-k": {
    solution: cpp(`string s;int k;cin>>s>>k;const long long M=1000000007;vector<array<long long,2>>d(k+1);for(char c:s){int b=c-48;for(int len=k;len>=2;--len)d[len][b]=(d[len][b]+d[len-1][1-b])%M;d[1][b]=(d[1][b]+1)%M;}long long ans=(d[k][0]+d[k][1])%M;cout<<ans<<"\\n";`),
    // Extends with an equal rather than opposite bit.
    wrong: [cpp(`string s;int k;cin>>s>>k;const long long M=1000000007;vector<array<long long,2>>d(k+1);for(char c:s){int b=c-48;for(int len=k;len>=2;--len)d[len][b]=(d[len][b]+d[len-1][b])%M;d[1][b]=(d[1][b]+1)%M;}long long ans=(d[k][0]+d[k][1])%M;cout<<ans<<"\\n";`)],
  },
  "dp-words-without-abba": {
    solution: cpp(`int n;cin>>n;string p="abba";const long long M=1000000007;array<long long,4>d{1,0,0,0};for(int i=0;i<n;++i){array<long long,4>e{};for(int q=0;q<4;++q)for(char c:{'a','b'}){string s=p.substr(0,q)+c;int k=min(4,(int)s.size());while(k&&s.substr(s.size()-k)!=p.substr(0,k))--k;if(k<4)e[k]=(e[k]+d[q])%M;}d=e;}long long ans=accumulate(d.begin(),d.end(),0LL)%M;cout<<ans<<"\\n";`),
    // Discards valid transitions with no matched prefix.
    wrong: [cpp(`int n;cin>>n;string p="abba";const long long M=1000000007;array<long long,4>d{1,0,0,0};for(int i=0;i<n;++i){array<long long,4>e{};for(int q=0;q<4;++q)for(char c:{'a','b'}){string s=p.substr(0,q)+c;int k=min(4,(int)s.size());while(k&&s.substr(s.size()-k)!=p.substr(0,k))--k;if(k<=3&&k!=0)e[k]=(e[k]+d[q])%M;}d=e;}long long ans=accumulate(d.begin(),d.end(),0LL)%M;cout<<ans<<"\\n";`)],
  },
  "dp-longest-bounded-step-subsequence": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;vector<int>d(n,1);for(int i=0;i<n;++i)for(int j=0;j<i;++j)if(llabs(a[i]-a[j])<=k)d[i]=max(d[i],d[j]+1);long long ans=*max_element(d.begin(),d.end());cout<<ans<<"\\n";`),
    // Allows a large downward step.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;vector<int>d(n,1);for(int i=0;i<n;++i)for(int j=0;j<i;++j)if(a[i]-a[j]<=k)d[i]=max(d[i],d[j]+1);long long ans=*max_element(d.begin(),d.end());cout<<ans<<"\\n";`)],
  },
  "dp-partitions-with-bounded-xor": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;const long long M=1000000007;vector<long long>d(n+1);d[0]=1;for(int i=1;i<=n;++i){long long x=0;for(int j=i-1;j>=0;--j){x^=a[j];if(x<=k)d[i]=(d[i]+d[j])%M;}}long long ans=d[n];cout<<ans<<"\\n";`),
    // Rejects a piece whose XOR equals the bound.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;const long long M=1000000007;vector<long long>d(n+1);d[0]=1;for(int i=1;i<=n;++i){long long x=0;for(int j=i-1;j>=0;--j){x^=a[j];if(x<k)d[i]=(d[i]+d[j])%M;}}long long ans=d[n];cout<<ans<<"\\n";`)],
  },
  "dp-lcs-with-one-cyclic-rotation": {
    solution: cpp(`string a,b;cin>>a>>b;int n=a.size(),m=b.size();long long ans=0;for(int shift=0;shift<n;++shift){string s=a.substr(shift)+a.substr(0,shift);vector<vector<int>>d(n+1,vector<int>(m+1));for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)d[i][j]=s[i-1]==b[j-1]?d[i-1][j-1]+1:max(d[i-1][j],d[i][j-1]);ans=max(ans,1LL*d[n][m]);}cout<<ans<<"\\n";`),
    // Considers only the unrotated string.
    wrong: [cpp(`string a,b;cin>>a>>b;int n=a.size(),m=b.size();long long ans=0;for(int shift=0;shift<1;++shift){string s=a.substr(shift)+a.substr(0,shift);vector<vector<int>>d(n+1,vector<int>(m+1));for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)d[i][j]=s[i-1]==b[j-1]?d[i-1][j-1]+1:max(d[i-1][j],d[i][j-1]);ans=max(ans,1LL*d[n][m]);}cout<<ans<<"\\n";`)],
  },
  "str-ordered-palindrome-concatenations": {
    solution: cpp(`int n;cin>>n;vector<string>s(n);for(auto&x:s)cin>>x;long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<n;++j)if(i!=j){string a=s[i]+s[j],b=a;reverse(b.begin(),b.end());ans+=(a==b);}cout<<ans<<"\\n";`),
    // Counts unordered rather than ordered pairs.
    wrong: [cpp(`int n;cin>>n;vector<string>s(n);for(auto&x:s)cin>>x;long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<n;++j)if(i<j){string a=s[i]+s[j],b=a;reverse(b.begin(),b.end());ans+=(a==b);}cout<<ans<<"\\n";`)],
  },
  "graph-spanning-tree-count-mod": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}const long long M=1000000007;vector<vector<long long>>L(n,vector<long long>(n));for(auto [u,v]:es){L[u][u]++;L[v][v]++;L[u][v]=L[v][u]=M-1;}auto pw=[&](long long a,long long e){long long r=1;while(e){if(e&1)r=r*a%M;a=a*a%M;e>>=1;}return r;};long long ans=1;for(int i=0;i<n-1;++i){int p=i;while(p<n-1&&L[p][i]==0)++p;if(p==n-1){ans=0;break;}if(p!=i){swap(L[p],L[i]);ans=(M-ans)%M;}long long x=L[i][i],inv=pw(x,M-2);ans=ans*x%M;for(int j=i+1;j<n-1;++j){long long f=L[j][i]*inv%M;for(int k=i;k<n-1;++k)L[j][k]=(L[j][k]-f*L[i][k]%M+M)%M;}}cout<<ans<<"\\n";`),
    // Uses positive off-diagonal entries in the Laplacian.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}const long long M=1000000007;vector<vector<long long>>L(n,vector<long long>(n));for(auto [u,v]:es){L[u][u]++;L[v][v]++;L[u][v]=L[v][u]=1;}auto pw=[&](long long a,long long e){long long r=1;while(e){if(e&1)r=r*a%M;a=a*a%M;e>>=1;}return r;};long long ans=1;for(int i=0;i<n-1;++i){int p=i;while(p<n-1&&L[p][i]==0)++p;if(p==n-1){ans=0;break;}if(p!=i){swap(L[p],L[i]);ans=(M-ans)%M;}long long x=L[i][i],inv=pw(x,M-2);ans=ans*x%M;for(int j=i+1;j<n-1;++j){long long f=L[j][i]*inv%M;for(int k=i;k<n-1;++k)L[j][k]=(L[j][k]-f*L[i][k]%M+M)%M;}}cout<<ans<<"\\n";`)],
  },
  "dp-maximum-noncrossing-pair-weight": {
    solution: cpp(`int n;cin>>n;vector<vector<long long>>w(n,vector<long long>(n)),d=w;for(auto&r:w)for(auto&x:r)cin>>x;for(int len=2;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;d[l][r]=d[l+1][r];for(int k=l+1;k<=r;++k)d[l][r]=max(d[l][r],w[l][k]+(k>l+1?d[l+1][k-1]:0)+(k<r?d[k+1][r]:0));}long long ans=d[0][n-1];cout<<ans<<"\\n";`),
    // Forgets pairs nested inside a chosen chord.
    wrong: [cpp(`int n;cin>>n;vector<vector<long long>>w(n,vector<long long>(n)),d=w;for(auto&r:w)for(auto&x:r)cin>>x;for(int len=2;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;d[l][r]=d[l+1][r];for(int k=l+1;k<=r;++k)d[l][r]=max(d[l][r],w[l][k]+(k<r?d[k+1][r]:0));}long long ans=d[0][n-1];cout<<ans<<"\\n";`)],
  },
  "math-best-gcd-after-one-deletion": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int ban=0;ban<n;++ban){long long v=0;for(int i=0;i<n;++i)if(i!=ban)v=gcd(v,a[i]);ans=max(ans,v);}cout<<ans<<"\\n";`),
    // Keeps only the deleted value instead of all remaining values.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int ban=0;ban<n;++ban){long long v=0;for(int i=0;i<n;++i)if(i==ban)v=gcd(v,a[i]);ans=max(ans,v);}cout<<ans<<"\\n";`)],
  },
  "math-kth-positive-divisor": {
    solution: cpp(`long long n,k;cin>>n>>k;vector<long long>d;for(long long x=1;x*x<=n;++x)if(n%x==0){d.push_back(x);if(x*x!=n)d.push_back(n/x);}sort(d.begin(),d.end());long long ans=k<=(long long)d.size()?d[k-1]:-1;cout<<ans<<"\\n";`),
    // Counts the square-root divisor twice.
    wrong: [cpp(`long long n,k;cin>>n>>k;vector<long long>d;for(long long x=1;x*x<=n;++x)if(n%x==0){d.push_back(x);if(true)d.push_back(n/x);}sort(d.begin(),d.end());long long ans=k<=(long long)d.size()?d[k-1]:-1;cout<<ans<<"\\n";`)],
  },
  "math-equal-increment-for-common-factor": {
    solution: cpp(`int a,b;cin>>a>>b;long long ans=-1;if(abs(a-b)!=1)for(int x=0;x<=100001;++x)if(gcd(a+x,b+x)>1){ans=x;break;}cout<<ans<<"\\n";`),
    // Forbids an already valid pair.
    wrong: [cpp(`int a,b;cin>>a>>b;long long ans=-1;if(abs(a-b)!=1)for(int x=1;x<=100001;++x)if(gcd(a+x,b+x)>1){ans=x;break;}cout<<ans<<"\\n";`)],
  },
  "bs-kth-positive-nonsquare": {
    solution: cpp(`long long k;cin>>k;long long l=1,r=2*k+2;while(l<r){long long m=(l+r)/2,q=sqrt((long double)m);while((q+1)*(q+1)<=m)++q;while(q*q>m)--q;if(m-q>=k)r=m;else l=m+1;}long long ans=l;cout<<ans<<"\\n";`),
    // Uses the next rank rather than the requested rank.
    wrong: [cpp(`long long k;cin>>k;long long l=1,r=2*k+2;while(l<r){long long m=(l+r)/2,q=sqrt((long double)m);while((q+1)*(q+1)<=m)++q;while(q*q>m)--q;if(m-q>k)r=m;else l=m+1;}long long ans=l;cout<<ans<<"\\n";`)],
  },
  "math-equal-two-remainders-count": {
    solution: cpp(`long long n,a,b;cin>>n>>a>>b;long long ans=0;for(long long x=1;x<=n;++x)ans+=(x%a==x%b);cout<<ans<<"\\n";`),
    // Incorrectly includes zero.
    wrong: [cpp(`long long n,a,b;cin>>n>>a>>b;long long ans=0;for(long long x=0;x<=n;++x)ans+=(x%a==x%b);cout<<ans<<"\\n";`)],
  },
  "math-smallest-all-ones-base": {
    solution: cpp(`long long n;cin>>n;long long ans=n-1;for(long long b=2;b<n;++b){long long v=n;bool ok=true;int len=0;while(v){if(v%b!=1)ok=false;v/=b;++len;}if(ok&&len>=2){ans=b;break;}}cout<<ans<<"\\n";`),
    // Incorrectly allows zero digits.
    wrong: [cpp(`long long n;cin>>n;long long ans=n-1;for(long long b=2;b<n;++b){long long v=n;bool ok=true;int len=0;while(v){if(v%b>1)ok=false;v/=b;++len;}if(ok&&len>=2){ans=b;break;}}cout<<ans<<"\\n";`)],
  },
  "math-sum-pairwise-gcds": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)ans+=gcd(a[i],a[j]);cout<<ans<<"\\n";`),
    // Includes a position paired with itself.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int i=0;i<n;++i)for(int j=i;j<n;++j)ans+=gcd(a[i],a[j]);cout<<ans<<"\\n";`)],
  },
  "math-count-three-divisor-integers": {
    solution: cpp(`long long N;cin>>N;int q=sqrt((long double)N);vector<bool>p(q+1,true);if(q>=0)p[0]=false;if(q>=1)p[1]=false;for(int i=2;i*i<=q;++i)if(p[i])for(int j=i*i;j<=q;j+=i)p[j]=false;long long ans=0;for(int i=2;i<=q;++i)ans+=p[i];cout<<ans<<"\\n";`),
    // Omits a qualifying perfect-square endpoint.
    wrong: [cpp(`long long N;cin>>N;int q=sqrt((long double)N);vector<bool>p(q+1,true);if(q>=0)p[0]=false;if(q>=1)p[1]=false;for(int i=2;i*i<=q;++i)if(p[i])for(int j=i*i;j<=q;j+=i)p[j]=false;long long ans=0;for(int i=2;i<q;++i)ans+=p[i];cout<<ans<<"\\n";`)],
  },
  "math-factorial-divisibility-exponent": {
    solution: cpp(`long long n,k;cin>>n>>k;long long ans=LLONG_MAX;for(long long p=2;p*p<=k;++p)if(k%p==0){int c=0;while(k%p==0){k/=p;++c;}long long v=0,x=n;while(x){x/=p;v+=x;}ans=min(ans,v/c);}if(k>1){long long v=0,x=n;while(x){x/=k;v+=x;}ans=min(ans,v);}cout<<ans<<"\\n";`),
    // Forgets the multiplicity of a prime factor of k.
    wrong: [cpp(`long long n,k;cin>>n>>k;long long ans=LLONG_MAX;for(long long p=2;p*p<=k;++p)if(k%p==0){int c=0;while(k%p==0){k/=p;++c;}long long v=0,x=n;while(x){x/=p;v+=x;}ans=min(ans,v);}if(k>1){long long v=0,x=n;while(x){x/=k;v+=x;}ans=min(ans,v);}cout<<ans<<"\\n";`)],
  },
  "math-sum-lcm-with-n": {
    solution: cpp(`int n;cin>>n;long long ans=0;for(int i=1;i<=n;++i)ans+=1LL*i/gcd(i,n)*n;cout<<ans<<"\\n";`),
    // Omits the final lcm(n,n).
    wrong: [cpp(`int n;cin>>n;long long ans=0;for(int i=1;i<n;++i)ans+=1LL*i/gcd(i,n)*n;cout<<ans<<"\\n";`)],
  },
  "str-longest-case-paired-substring": {
    solution: cpp(`string s;cin>>s;long long ans=0;for(int l=0;l<(int)s.size();++l){int lo=0,hi=0;for(int r=l;r<(int)s.size();++r){char c=s[r];if(c>='a'&&c<='z')lo|=1<<(c-'a');else hi|=1<<(c-'A');if(lo==hi)ans=max(ans,1LL*(r-l+1));}}cout<<ans<<"\\n";`),
    // Accepts one paired letter while ignoring other unpaired letters.
    wrong: [cpp(`string s;cin>>s;long long ans=0;for(int l=0;l<(int)s.size();++l){int lo=0,hi=0;for(int r=l;r<(int)s.size();++r){char c=s[r];if(c>='a'&&c<='z')lo|=1<<(c-'a');else hi|=1<<(c-'A');if((lo&hi)!=0)ans=max(ans,1LL*(r-l+1));}}cout<<ans<<"\\n";`)],
  },
  "str-insert-to-abc-repetitions": {
    solution: cpp(`string s;cin>>s;int pos=0,ans=0;string p="abc";for(char c:s){while(p[pos%3]!=c){pos++;ans++;}pos++;}while(pos%3){pos++;ans++;}cout<<ans<<'\\n';`),
    // Forgets to finish the last block.
    wrong: [cpp(`string s;cin>>s;int pos=0,ans=0;string p="abc";for(char c:s){while(p[pos%3]!=c){pos++;ans++;}pos++;}while(false){pos++;ans++;}cout<<ans<<'\\n';`)],
  },
  "str-rotate-and-flip-to-alternate": {
    solution: cpp(`string s;cin>>s;int n=s.size();long long ans=n;for(int r=0;r<n;++r)for(int start=0;start<2;++start){int c=0;for(int i=0;i<n;++i)c+=(s[(i+r)%n]-48!=(i+start)%2);ans=min(ans,1LL*c);}cout<<ans<<"\\n";`),
    // Does not consider nonzero rotations.
    wrong: [cpp(`string s;cin>>s;int n=s.size();long long ans=n;for(int r=0;r<1;++r)for(int start=0;start<2;++start){int c=0;for(int i=0;i<n;++i)c+=(s[(i+r)%n]-48!=(i+start)%2);ans=min(ans,1LL*c);}cout<<ans<<"\\n";`)],
  },
  "str-two-uniform-equal-runs": {
    solution: cpp(`string s;cin>>s;int last=0,cur=1;long long ans=0;for(int i=1;i<(int)s.size();++i)if(s[i]==s[i-1])cur++;else{ans+=min(last,cur);last=cur;cur=1;}ans+=min(last,cur);cout<<ans<<"\\n";`),
    // Uses the longer run rather than the shared available length.
    wrong: [cpp(`string s;cin>>s;int last=0,cur=1;long long ans=0;for(int i=1;i<(int)s.size();++i)if(s[i]==s[i-1])cur++;else{ans+=max(last,cur);last=cur;cur=1;}ans+=min(last,cur);cout<<ans<<"\\n";`)],
  },
  "str-shortest-superstring-of-three": {
    solution: cpp(`vector<string>s(3);for(auto&x:s)cin>>x;vector<int>p{0,1,2};long long ans=1000000;do{string t;for(int i:p){string u=s[i];if(t.find(u)!=string::npos)continue;int k=min(t.size(),u.size());while(k&&t.substr(t.size()-k)!=u.substr(0,k))k--;t+=u.substr(k);}ans=min(ans,(long long)t.size());}while(next_permutation(p.begin(),p.end()));cout<<ans<<"\\n";`),
    // Does not recognize a string already contained in the current text.
    wrong: [cpp(`vector<string>s(3);for(auto&x:s)cin>>x;vector<int>p{0,1,2};long long ans=1000000;do{string t;for(int i:p){string u=s[i];if(false)continue;int k=min(t.size(),u.size());while(k&&t.substr(t.size()-k)!=u.substr(0,k))k--;t+=u.substr(k);}ans=min(ans,(long long)t.size());}while(next_permutation(p.begin(),p.end()));cout<<ans<<"\\n";`)],
  },
  "greedy-removing-ab-ba-for-points": {
    solution: cpp(`string s;long long x,y;cin>>s>>x>>y;long long ans=0;auto take=[&](char a,char b,long long score){string st;for(char c:s){if(c==b&&!st.empty()&&st.back()==a){st.pop_back();ans+=score;}else st+=c;}s=st;};if(x>=y){take('a','b',x);take('b','a',y);}else{take('b','a',y);take('a','b',x);}cout<<ans<<"\\n";`),
    // Always gives priority to the cheaper pair.
    wrong: [cpp(`string s;long long x,y;cin>>s>>x>>y;long long ans=0;auto take=[&](char a,char b,long long score){string st;for(char c:s){if(c==b&&!st.empty()&&st.back()==a){st.pop_back();ans+=score;}else st+=c;}s=st;};if(x<y){take('a','b',x);take('b','a',y);}else{take('b','a',y);take('a','b',x);}cout<<ans<<"\\n";`)],
  },
  "tp-arbitrary-swaps-group-ones-circle": {
    solution: cpp(`string s;cin>>s;int n=s.size(),k=count(s.begin(),s.end(),'1');long long ans=k;for(int r=0;r<n;++r){int z=0;for(int j=0;j<k;++j)z+=s[(r+j)%n]=='0';ans=min(ans,1LL*z);}cout<<ans<<"\\n";`),
    // Does not wrap around at the end of the circle.
    wrong: [cpp(`string s;cin>>s;int n=s.size(),k=count(s.begin(),s.end(),'1');long long ans=k;for(int r=0;r<n;++r){int z=0;for(int j=0;j<k;++j)z+=s[min(r+j,n-1)]=='0';ans=min(ans,1LL*z);}cout<<ans<<"\\n";`)],
  },
  "str-star-parentheses-feasibility": {
    solution: cpp(`string s;cin>>s;int low=0,high=0;bool ok=true;for(char c:s){if(c=='('){low++;high++;}else if(c==')'){low--;high--;}else{low--;high++;}if(high<0)ok=false;low=max(0,low);}long long ans=ok&&low==0;cout<<ans<<"\\n";`),
    // Forces every star to be a closing parenthesis.
    wrong: [cpp(`string s;cin>>s;int low=0,high=0;bool ok=true;for(char c:s){if(c=='('){low++;high++;}else if(c==')'){low--;high--;}else{low--;high--;}if(high<0)ok=false;low=max(0,low);}long long ans=ok&&low==0;cout<<ans<<"\\n";`)],
  },
  "bt-kth-no-equal-neighbours-word": {
    solution: cpp(`int n;long long k;cin>>n>>k;string ans;if(k>3*(1LL<<(n-1)))ans="-1";else for(int i=0;i<n;++i)for(char c:{'a','b','c'})if(ans.empty()||ans.back()!=c){long long ways=1LL<<(n-i-1);if(k>ways)k-=ways;else{ans+=c;break;}}cout<<ans<<'\\n';`),
    // Skips the last word of a lexicographic block.
    wrong: [cpp(`int n;long long k;cin>>n>>k;string ans;if(k>3*(1LL<<(n-1)))ans="-1";else for(int i=0;i<n;++i)for(char c:{'a','b','c'})if(ans.empty()||ans.back()!=c){long long ways=1LL<<(n-i-1);if(k>=ways)k-=ways;else{ans+=c;break;}}cout<<ans<<'\\n';`)],
  },
  "str-min-arbitrary-swaps-to-alternate": {
    solution: cpp(`string s;cin>>s;int n=s.size(),ones=count(s.begin(),s.end(),'1');long long ans=n+1;for(int start=0;start<2;++start){int need=0,bad=0;for(int i=0;i<n;++i){int x=(i+start)%2;need+=x;bad+=(s[i]-48!=x);}if(need==ones)ans=min(ans,1LL*bad/2);}if(ans==n+1)ans=-1;cout<<ans<<"\\n";`),
    // Counts each required swap twice.
    wrong: [cpp(`string s;cin>>s;int n=s.size(),ones=count(s.begin(),s.end(),'1');long long ans=n+1;for(int start=0;start<2;++start){int need=0,bad=0;for(int i=0;i<n;++i){int x=(i+start)%2;need+=x;bad+=(s[i]-48!=x);}if(need==ones)ans=min(ans,1LL*bad);}if(ans==n+1)ans=-1;cout<<ans<<"\\n";`)],
  },
  "dp-maximum-circular-subarray-sum": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long total=0,mx=a[0],mn=a[0],hi=0,lo=0;for(auto x:a){total+=x;hi=max(x,hi+x);mx=max(mx,hi);lo=min(x,lo+x);mn=min(mn,lo);}long long ans=mx<0?mx:max(mx,total-mn);cout<<ans<<"\\n";`),
    // Allows the empty wraparound selection for all-negative input.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long total=0,mx=a[0],mn=a[0],hi=0,lo=0;for(auto x:a){total+=x;hi=max(x,hi+x);mx=max(mx,hi);lo=min(x,lo+x);mn=min(mn,lo);}long long ans=max(mx,total-mn);cout<<ans<<"\\n";`)],
  },
  "array-max-weighted-rotation": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long s=accumulate(a.begin(),a.end(),0LL),v=0;for(int i=0;i<n;++i)v+=i*a[i];long long ans=v;for(int i=0;i<n-1;++i){v=v-s+n*a[i];ans=max(ans,v);}cout<<ans<<"\\n";`),
    // Uses the wrong direction in the rotation update.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long s=accumulate(a.begin(),a.end(),0LL),v=0;for(int i=0;i<n;++i)v+=i*a[i];long long ans=v;for(int i=0;i<n-1;++i){v=v+s-n*a[i];ans=max(ans,v);}cout<<ans<<"\\n";`)],
  },
  "array-product-excluding-self-mod": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;const long long M=1000000007;vector<long long>p(n+1,1),s(n+1,1);for(int i=0;i<n;++i)p[i+1]=p[i]*a[i]%M;for(int i=n-1;i>=0;--i)s[i]=s[i+1]*a[i]%M;string ans;for(int i=0;i<n;++i){if(i)ans+=' ';ans+=to_string(p[i]*s[i+1]%M);}cout<<ans<<"\\n";`),
    // Includes the current element in its own product.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;const long long M=1000000007;vector<long long>p(n+1,1),s(n+1,1);for(int i=0;i<n;++i)p[i+1]=p[i]*a[i]%M;for(int i=n-1;i>=0;--i)s[i]=s[i+1]*a[i]%M;string ans;for(int i=0;i<n;++i){if(i)ans+=' ';ans+=to_string(p[i+1]*s[i+1]%M);}cout<<ans<<"\\n";`)],
  },
  "array-count-subarrays-with-majority": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){map<long long,int>c;int best=0;for(int r=l;r<n;++r){best=max(best,++c[a[r]]);ans+=(2*best>r-l+1);}}cout<<ans<<"\\n";`),
    // Accepts a value occupying exactly half the subarray.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int l=0;l<n;++l){map<long long,int>c;int best=0;for(int r=l;r<n;++r){best=max(best,++c[a[r]]);ans+=(2*best>=r-l+1);}}cout<<ans<<"\\n";`)],
  },
  "prefix-smallest-removal-for-divisible-total": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long S=accumulate(a.begin(),a.end(),0LL),need=(S%k+k)%k,ans=n;map<long long,int>last;last[0]=-1;long long cur=0;if(need==0)ans=0;for(int i=0;i<n;++i){cur=((cur+a[i])%k+k)%k;long long want=(cur-need+k)%k;if(last.count(want))ans=min(ans,1LL*i-last[want]);last[cur]=i;}if(ans==n)ans=-1;cout<<ans<<"\\n";`),
    // Allows deleting the entire array.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;long long S=accumulate(a.begin(),a.end(),0LL),need=(S%k+k)%k,ans=n;map<long long,int>last;last[0]=-1;long long cur=0;if(need==0)ans=0;for(int i=0;i<n;++i){cur=((cur+a[i])%k+k)%k;long long want=(cur-need+k)%k;if(last.count(want))ans=min(ans,1LL*i-last[want]);last[cur]=i;}if(ans>n)ans=-1;cout<<ans<<"\\n";`)],
  },
  "array-max-value-and-index-distance": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<n;++j)ans=max(ans,llabs(a[i]-a[j])+llabs(i-j));cout<<ans<<"\\n";`),
    // Ignores the distance between positions.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<n;++j)ans=max(ans,llabs(a[i]-a[j])+0);cout<<ans<<"\\n";`)],
  },
  "dp-swaps-for-two-increasing-arrays": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;int keep=0,sw=1,INF=1000000000;for(int i=1;i<n;++i){int nk=INF,ns=INF;if(a[i]>a[i-1]&&b[i]>b[i-1]){nk=min(nk,keep);ns=min(ns,sw+1);}if(a[i]>b[i-1]&&b[i]>a[i-1]){nk=min(nk,sw);ns=min(ns,keep+1);}keep=nk;sw=ns;}long long ans=min(keep,sw);if(ans>=INF)ans=-1;cout<<ans<<"\\n";`),
    // Accepts equal neighbours instead of strict increases.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;int keep=0,sw=1,INF=1000000000;for(int i=1;i<n;++i){int nk=INF,ns=INF;if(a[i]>=a[i-1]&&b[i]>=b[i-1]){nk=min(nk,keep);ns=min(ns,sw+1);}if(a[i]>b[i-1]&&b[i]>a[i-1]){nk=min(nk,sw);ns=min(ns,keep+1);}keep=nk;sw=ns;}long long ans=min(keep,sw);if(ans>=INF)ans=-1;cout<<ans<<"\\n";`)],
  },
  "sort-min-replacements-for-consecutive-set": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;sort(a.begin(),a.end());a.erase(unique(a.begin(),a.end()),a.end());int m=a.size(),r=0;long long ans=n;for(int l=0;l<m;++l){while(r<m&&a[r]-a[l]<n)r++;ans=min(ans,1LL*n-(r-l));}cout<<ans<<"\\n";`),
    // Treats duplicate values as separate consecutive values already preserved.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;sort(a.begin(),a.end());int m=a.size(),r=0;long long ans=n;for(int l=0;l<m;++l){while(r<m&&a[r]-a[l]<n)r++;ans=min(ans,1LL*n-(r-l));}cout<<ans<<"\\n";`)],
  },
  "hash-ordered-three-sum-equals-fourth": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;map<long long,long long>pairs;for(int k=2;k<n-1;++k){for(int i=0;i<k-1;++i)pairs[a[i]+a[k-1]]++;for(int l=k+1;l<n;++l)ans+=pairs[a[l]-a[k]];}cout<<ans<<"\\n";`),
    // Moves the third term to the wrong side of the equality.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;map<long long,long long>pairs;for(int k=2;k<n-1;++k){for(int i=0;i<k-1;++i)pairs[a[i]+a[k-1]]++;for(int l=k+1;l<n;++l)ans+=pairs[a[l]+a[k]];}cout<<ans<<"\\n";`)],
  },
  "greedy-min-splits-for-nondecreasing-array": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0,bound=a.back();for(int i=n-2;i>=0;--i){long long k=(a[i]+bound-1)/bound;ans+=k-1;bound=a[i]/k;}cout<<ans<<"\\n";`),
    // Rounds the required number of pieces down instead of up.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0,bound=a.back();for(int i=n-2;i>=0;--i){long long k=max(1LL,a[i]/bound);ans+=k-1;bound=a[i]/k;}cout<<ans<<"\\n";`)],
  },
  "graph-network-first-idle-second": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>p(n);for(auto&x:p)cin>>x;vector<vector<int>>g(n);while(m--){int u,v;cin>>u>>v;g[u-1].push_back(v-1);g[v-1].push_back(u-1);}vector<int>d(n,-1);queue<int>q;d[0]=0;q.push(0);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}long long ans=0;for(int u=1;u<n;++u){long long trip=2LL*d[u];ans=max(ans,(trip-1)/p[u]*p[u]+trip+1);}cout<<ans<<"\\n";`),
    // Resends at the same instant the first reply arrives.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>p(n);for(auto&x:p)cin>>x;vector<vector<int>>g(n);while(m--){int u,v;cin>>u>>v;g[u-1].push_back(v-1);g[v-1].push_back(u-1);}vector<int>d(n,-1);queue<int>q;d[0]=0;q.push(0);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}long long ans=0;for(int u=1;u<n;++u){long long trip=2LL*d[u];ans=max(ans,trip/p[u]*p[u]+trip+1);}cout<<ans<<"\\n";`)],
  },
  "graph-minimum-bus-boardings": {
    solution: cpp(`int n,S,T;cin>>n>>S>>T;vector<vector<int>>r(n);map<int,vector<int>>at;for(int i=0;i<n;++i){int k;cin>>k;r[i].resize(k);for(int&x:r[i]){cin>>x;at[x].push_back(i);}}map<int,int>d;d[S]=0;queue<int>q;q.push(S);vector<bool>used(n);long long ans=-1;while(!q.empty()){int u=q.front();q.pop();if(u==T){ans=d[u];break;}for(int i:at[u])if(!used[i]){used[i]=true;for(int v:r[i])if(!d.count(v)){d[v]=d[u]+1;q.push(v);}}}cout<<ans<<"\\n";`),
    // Does not charge for boarding a route.
    wrong: [cpp(`int n,S,T;cin>>n>>S>>T;vector<vector<int>>r(n);map<int,vector<int>>at;for(int i=0;i<n;++i){int k;cin>>k;r[i].resize(k);for(int&x:r[i]){cin>>x;at[x].push_back(i);}}map<int,int>d;d[S]=0;queue<int>q;q.push(S);vector<bool>used(n);long long ans=-1;while(!q.empty()){int u=q.front();q.pop();if(u==T){ans=d[u];break;}for(int i:at[u])if(!used[i]){used[i]=true;for(int v:r[i])if(!d.count(v)){d[v]=d[u];q.push(v);}}}cout<<ans<<"\\n";`)],
  },
  "graph-fewest-starts-reach-every-vertex": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}vector<vector<bool>>d(n,vector<bool>(n));for(int i=0;i<n;++i)d[i][i]=true;for(auto [u,v]:es)d[u][v]=true;for(int k=0;k<n;++k)for(int i=0;i<n;++i)for(int j=0;j<n;++j)d[i][j]=d[i][j]||(d[i][k]&&d[k][j]);vector<int>c(n,-1);int cnt=0;for(int u=0;u<n;++u)if(c[u]<0){for(int v=0;v<n;++v)if(d[u][v]&&d[v][u])c[v]=cnt;cnt++;}vector<int>in(cnt);for(auto [u,v]:es)if(c[u]!=c[v])in[c[v]]=1;long long ans=count(in.begin(),in.end(),0);cout<<ans<<"\\n";`),
    // Treats an edge within a strongly connected component as an incoming edge.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}vector<vector<bool>>d(n,vector<bool>(n));for(int i=0;i<n;++i)d[i][i]=true;for(auto [u,v]:es)d[u][v]=true;for(int k=0;k<n;++k)for(int i=0;i<n;++i)for(int j=0;j<n;++j)d[i][j]=d[i][j]||(d[i][k]&&d[k][j]);vector<int>c(n,-1);int cnt=0;for(int u=0;u<n;++u)if(c[u]<0){for(int v=0;v<n;++v)if(d[u][v]&&d[v][u])c[v]=cnt;cnt++;}vector<int>in(cnt);for(auto [u,v]:es)if(true)in[c[v]]=1;long long ans=count(in.begin(),in.end(),0);cout<<ans<<"\\n";`)],
  },
  "graph-shortest-walk-visiting-all": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}int full=(1<<n)-1;vector<vector<int>>d(1<<n,vector<int>(n,-1));queue<pair<int,int>>q;for(int u=0;u<n;++u){d[1<<u][u]=0;q.emplace(1<<u,u);}long long ans=-1;while(!q.empty()){auto [mask,u]=q.front();q.pop();if(mask==full){ans=d[mask][u];break;}for(int v:g[u]){int nm=mask|1<<v;if(d[nm][v]<0){d[nm][v]=d[mask][u]+1;q.emplace(nm,v);}}}cout<<ans<<"\\n";`),
    // Counts the starting vertex as a traversed edge.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}int full=(1<<n)-1;vector<vector<int>>d(1<<n,vector<int>(n,-1));queue<pair<int,int>>q;for(int u=0;u<n;++u){d[1<<u][u]=1;q.emplace(1<<u,u);}long long ans=-1;while(!q.empty()){auto [mask,u]=q.front();q.pop();if(mask==full){ans=d[mask][u];break;}for(int v:g[u]){int nm=mask|1<<v;if(d[nm][v]<0){d[nm][v]=d[mask][u]+1;q.emplace(nm,v);}}}cout<<ans<<"\\n";`)],
  },
  "graph-ordered-equidistant-triples": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}map<int,int>c;for(int u=0;u<n;++u)if(u!=s&&d[u]>=0)c[d[u]]++;for(auto [dist,k]:c)ans+=1LL*k*(k-1);}cout<<ans<<"\\n";`),
    // Counts the last two vertices as an unordered pair.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}map<int,int>c;for(int u=0;u<n;++u)if(u!=s&&d[u]>=0)c[d[u]]++;for(auto [dist,k]:c)ans+=1LL*k*(k-1)/2;}cout<<ans<<"\\n";`)],
  },
  "tree-reversals-so-all-reach-root": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}vector<vector<pair<int,int>>>a(n);for(auto [u,v]:es){a[u].emplace_back(v,1);a[v].emplace_back(u,0);}long long ans=0;function<void(int,int)>dfs=[&](int u,int p){for(auto [v,c]:a[u])if(v!=p){ans+=c;dfs(v,u);}};dfs(0,-1);cout<<ans<<"\\n";`),
    // Makes every vertex reachable from the root instead of able to reach it.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}vector<vector<pair<int,int>>>a(n);for(auto [u,v]:es){a[u].emplace_back(v,0);a[v].emplace_back(u,1);}long long ans=0;function<void(int,int)>dfs=[&](int u,int p){for(auto [v,c]:a[u])if(v!=p){ans+=c;dfs(v,u);}};dfs(0,-1);cout<<ans<<"\\n";`)],
  },
  "graph-dag-min-reachability-edge-set": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}long long ans=0;for(auto [a,b]:es){vector<bool>vis(n);queue<int>q;q.push(a);vis[a]=true;while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){if(u==a&&v==b)continue;if(!vis[v]){vis[v]=true;q.push(v);}}}if(!vis[b])ans++;}cout<<ans<<"\\n";`),
    // Counts removable edges rather than edges that must remain.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}long long ans=0;for(auto [a,b]:es){vector<bool>vis(n);queue<int>q;q.push(a);vis[a]=true;while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){if(u==a&&v==b)continue;if(!vis[v]){vis[v]=true;q.push(v);}}}if(vis[b])ans++;}cout<<ans<<"\\n";`)],
  },
  "graph-last-edge-removal-for-arborescence": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}long long ans=-1;for(int ban=0;ban<m;++ban){vector<int>in(n);vector<vector<int>>a(n);for(int i=0;i<m;++i)if(i!=ban){auto [u,v]=es[i];in[v]++;a[u].push_back(v);}int root=-1;bool ok=true;for(int i=0;i<n;++i)if(in[i]==0){if(root>=0)ok=false;root=i;}else if(in[i]!=1)ok=false;if(root<0)continue;vector<bool>vis(n);queue<int>q;q.push(root);vis[root]=true;while(!q.empty()){int u=q.front();q.pop();for(int v:a[u])if(!vis[v]){vis[v]=true;q.push(v);}}if(ok&&count(vis.begin(),vis.end(),true)==n)ans=ban+1;}cout<<ans<<"\\n";`),
    // Chooses the earliest valid edge instead of the latest.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}long long ans=-1;for(int ban=0;ban<m;++ban){vector<int>in(n);vector<vector<int>>a(n);for(int i=0;i<m;++i)if(i!=ban){auto [u,v]=es[i];in[v]++;a[u].push_back(v);}int root=-1;bool ok=true;for(int i=0;i<n;++i)if(in[i]==0){if(root>=0)ok=false;root=i;}else if(in[i]!=1)ok=false;if(root<0)continue;vector<bool>vis(n);queue<int>q;q.push(root);vis[root]=true;while(!q.empty()){int u=q.front();q.pop();for(int v:a[u])if(!vis[v]){vis[v]=true;q.push(v);}}if(ok&&count(vis.begin(),vis.end(),true)==n){ans=ban+1;break;};}cout<<ans<<"\\n";`)],
  },
  "graph-dag-even-length-path-count": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}const long long M=1000000007;vector<int>in(n);for(auto [u,v]:es)in[v]++;queue<int>q;for(int u=0;u<n;++u)if(!in[u])q.push(u);vector<array<long long,2>>d(n);d[0][0]=1;while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){for(int b=0;b<2;++b)d[v][1-b]=(d[v][1-b]+d[u][b])%M;if(--in[v]==0)q.push(v);}}long long ans=d[n-1][0];cout<<ans<<"\\n";`),
    // Counts odd-length rather than even-length paths.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}const long long M=1000000007;vector<int>in(n);for(auto [u,v]:es)in[v]++;queue<int>q;for(int u=0;u<n;++u)if(!in[u])q.push(u);vector<array<long long,2>>d(n);d[0][0]=1;while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){for(int b=0;b<2;++b)d[v][1-b]=(d[v][1-b]+d[u][b])%M;if(--in[v]==0)q.push(v);}}long long ans=d[n-1][1];cout<<ans<<"\\n";`)],
  },
  "graph-minimum-vertex-disjoint-path-cover": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}vector<int>match(n,-1);function<bool(int,vector<int>&)>go=[&](int u,vector<int>&vis){for(int v:g[u])if(!vis[v]){vis[v]=1;if(match[v]<0||go(match[v],vis)){match[v]=u;return true;}}return false;};int used=0;for(int u=0;u<n;++u){vector<int>vis(n);used+=go(u,vis);}long long ans=n-used;cout<<ans<<"\\n";`),
    // Reports the matching size rather than the minimum path count.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);}vector<int>match(n,-1);function<bool(int,vector<int>&)>go=[&](int u,vector<int>&vis){for(int v:g[u])if(!vis[v]){vis[v]=1;if(match[v]<0||go(match[v],vis)){match[v]=u;return true;}}return false;};int used=0;for(int u=0;u<n;++u){vector<int>vis(n);used+=go(u,vis);}long long ans=used;cout<<ans<<"\\n";`)],
  },
  "tree-min-cost-separate-all-leaves": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}const long long INF=1000000000;function<long long(int,int)>dfs=[&](int u,int p){if(p>=0&&g[u].size()==1)return INF;long long s=0;for(int v:g[u])if(v!=p)s+=min(a[v],dfs(v,u));return s;};long long ans=dfs(0,-1);cout<<ans<<"\\n";`),
    // Pays for both cutting an edge and separating below it.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}const long long INF=1000000000;function<long long(int,int)>dfs=[&](int u,int p){if(p>=0&&g[u].size()==1)return INF;long long s=0;for(int v:g[u])if(v!=p)s+=a[v]+dfs(v,u);return s;};long long ans=dfs(0,-1);cout<<ans<<"\\n";`)],
  },
  "tree-weighted-ceil-half-distance-sum": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}for(int v=s+1;v<n;++v)ans+=a[s]*a[v]*((d[v]+1)/2);}cout<<ans<<"\\n";`),
    // Rounds odd distances down instead of up.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}for(int v=s+1;v<n;++v)ans+=a[s]*a[v]*(d[v]/2);}cout<<ans<<"\\n";`)],
  },
  "tree-count-vertex-paths-target-sum": {
    solution: cpp(`int n;int k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int s=0;s<n;++s){function<void(int,int,long long)>dfs=[&](int u,int p,long long sum){sum+=a[u];if(u>=s&&sum==k)ans++;for(int v:g[u])if(v!=p)dfs(v,u,sum);};dfs(s,-1,0);}cout<<ans<<"\\n";`),
    // Excludes singleton paths.
    wrong: [cpp(`int n;int k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;for(int s=0;s<n;++s){function<void(int,int,long long)>dfs=[&](int u,int p,long long sum){sum+=a[u];if(u>s&&sum==k)ans++;for(int v:g[u])if(v!=p)dfs(v,u,sum);};dfs(s,-1,0);}cout<<ans<<"\\n";`)],
  },
  "bt-best-connected-k-vertex-weight": {
    solution: cpp(`int n;int k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=k==0?0:-1;for(int mask=1;mask<(1<<n);++mask)if(__builtin_popcount((unsigned)mask)==k){long long sum=0;int edges=0;for(int u=0;u<n;++u)if(mask>>u&1){sum+=a[u];for(int v:g[u])edges+=(mask>>v&1);}if(edges==2*(k-1))ans=max(ans,sum);}cout<<ans<<"\\n";`),
    // Allows disconnected selections.
    wrong: [cpp(`int n;int k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=k==0?0:-1;for(int mask=1;mask<(1<<n);++mask)if(__builtin_popcount((unsigned)mask)==k){long long sum=0;int edges=0;for(int u=0;u<n;++u)if(mask>>u&1){sum+=a[u];for(int v:g[u])edges+=(mask>>v&1);}if(edges>=0)ans=max(ans,sum);}cout<<ans<<"\\n";`)],
  },
  "tree-median-of-three-vertices": {
    solution: cpp(`int n,q;cin>>n>>q;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;g[u-1].push_back(v-1);g[v-1].push_back(u-1);}vector<vector<int>>d(n,vector<int>(n,-1));for(int s=0;s<n;++s){queue<int>todo;d[s][s]=0;todo.push(s);while(!todo.empty()){int u=todo.front();todo.pop();for(int v:g[u])if(d[s][v]<0){d[s][v]=d[s][u]+1;todo.push(v);}}}while(q--){int x,y,z;cin>>x>>y>>z;--x;--y;--z;for(int u=0;u<n;++u)if(d[x][u]+d[u][y]==d[x][y]&&d[y][u]+d[u][z]==d[y][z]&&d[z][u]+d[u][x]==d[z][x]){cout<<u+1<<'\\n';break;}}`),
    // Checks only two of the three paths.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;g[u-1].push_back(v-1);g[v-1].push_back(u-1);}vector<vector<int>>d(n,vector<int>(n,-1));for(int s=0;s<n;++s){queue<int>todo;d[s][s]=0;todo.push(s);while(!todo.empty()){int u=todo.front();todo.pop();for(int v:g[u])if(d[s][v]<0){d[s][v]=d[s][u]+1;todo.push(v);}}}while(q--){int x,y,z;cin>>x>>y>>z;--x;--y;--z;for(int u=0;u<n;++u)if(d[x][u]+d[u][y]==d[x][y]&&d[y][u]+d[u][z]==d[y][z]){cout<<u+1<<'\\n';break;}}`)],
  },
  "tree-two-cuts-three-equal-xors": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}vector<pair<int,int>>es;for(int u=0;u<n;++u)for(int v:g[u])if(u<v)es.emplace_back(u,v);long long ans=0;for(int i=0;i<(int)es.size();++i)for(int j=i+1;j<(int)es.size();++j){vector<bool>seen(n);vector<long long>vals;for(int s=0;s<n;++s)if(!seen[s]){long long value=0;vector<int>st{s};seen[s]=true;while(!st.empty()){int u=st.back();st.pop_back();value^=a[u];for(int v:g[u]){auto e=make_pair(min(u,v),max(u,v));if(e==es[i]||e==es[j])continue;if(!seen[v]){seen[v]=true;st.push_back(v);}}}vals.push_back(value);}ans+=(vals[0]==vals[1]&&vals[1]==vals[2]);}cout<<ans<<"\\n";`),
    // Compares only two of the three component scores.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}vector<pair<int,int>>es;for(int u=0;u<n;++u)for(int v:g[u])if(u<v)es.emplace_back(u,v);long long ans=0;for(int i=0;i<(int)es.size();++i)for(int j=i+1;j<(int)es.size();++j){vector<bool>seen(n);vector<long long>vals;for(int s=0;s<n;++s)if(!seen[s]){long long value=0;vector<int>st{s};seen[s]=true;while(!st.empty()){int u=st.back();st.pop_back();value^=a[u];for(int v:g[u]){auto e=make_pair(min(u,v),max(u,v));if(e==es[i]||e==es[j])continue;if(!seen[v]){seen[v]=true;st.push_back(v);}}}vals.push_back(value);}ans+=(vals[0]==vals[1]);}cout<<ans<<"\\n";`)],
  },
  "tree-equal-colour-ancestor-distance-k": {
    solution: cpp(`int n;int k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;vector<int>path;function<void(int,int)>dfs=[&](int u,int p){if(k>0&&(int)path.size()>=k&&a[u]==a[path[path.size()-k]])ans++;path.push_back(u);for(int v:g[u])if(v!=p)dfs(v,u);path.pop_back();};dfs(0,-1);cout<<ans<<"\\n";`),
    // Treats each vertex as its own strict ancestor at distance zero.
    wrong: [cpp(`int n;int k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;vector<int>path;function<void(int,int)>dfs=[&](int u,int p){if(k==0||((int)path.size()>=k&&a[u]==a[path[path.size()-k]]))ans++;path.push_back(u);for(int v:g[u])if(v!=p)dfs(v,u);path.pop_back();};dfs(0,-1);cout<<ans<<"\\n";`)],
  },
  "tree-sum-subtree-mex-values": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;function<set<long long>(int,int)>dfs=[&](int u,int p){set<long long>s;s.insert(a[u]);for(int v:g[u])if(v!=p){auto t=dfs(v,u);s.insert(t.begin(),t.end());}int mex=0;while(s.count(mex))mex++;ans+=mex;return s;};dfs(0,-1);cout<<ans<<"\\n";`),
    // Searches for a missing positive integer instead of a nonnegative one.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long ans=0;function<set<long long>(int,int)>dfs=[&](int u,int p){set<long long>s;s.insert(a[u]);for(int v:g[u])if(v!=p){auto t=dfs(v,u);s.insert(t.begin(),t.end());}int mex=1;while(s.count(mex))mex++;ans+=mex;return s;};dfs(0,-1);cout<<ans<<"\\n";`)],
  },
  "tree-max-vertex-sum-edge-xor-operations": {
    solution: cpp(`int n;int k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long even=0,odd=LLONG_MIN/4;for(long long x:a){long long ne=max(even+x,odd+(x^k)),no=max(odd+x,even+(x^k));even=ne;odd=no;}long long ans=even;cout<<ans<<"\\n";`),
    // Allows flipping an odd number of vertices, which edge operations cannot achieve.
    wrong: [cpp(`int n;int k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}long long even=0,odd=LLONG_MIN/4;for(long long x:a){long long ne=max(even+x,odd+(x^k)),no=max(odd+x,even+(x^k));even=ne;odd=no;}long long ans=max(even,odd);cout<<ans<<"\\n";`)],
  },
  "tree-kth-smallest-subtree-value": {
    solution: cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;g[u-1].push_back(v-1);g[v-1].push_back(u-1);}vector<int>tin(n),tout(n),order;function<void(int,int)>dfs=[&](int u,int p){tin[u]=order.size();order.push_back(u);for(int v:g[u])if(v!=p)dfs(v,u);tout[u]=order.size();};dfs(0,-1);while(q--){int u,k;cin>>u>>k;--u;vector<long long>b;for(int i=tin[u];i<tout[u];++i)b.push_back(a[order[i]]);sort(b.begin(),b.end());cout<<(k<=(int)b.size()?b[k-1]:-1)<<'\\n';}`),
    // Returns the k-th largest instead of the k-th smallest value.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;g[u-1].push_back(v-1);g[v-1].push_back(u-1);}vector<int>tin(n),tout(n),order;function<void(int,int)>dfs=[&](int u,int p){tin[u]=order.size();order.push_back(u);for(int v:g[u])if(v!=p)dfs(v,u);tout[u]=order.size();};dfs(0,-1);while(q--){int u,k;cin>>u>>k;--u;vector<long long>b;for(int i=tin[u];i<tout[u];++i)b.push_back(a[order[i]]);sort(b.rbegin(),b.rend());cout<<(k<=(int)b.size()?b[k-1]:-1)<<'\\n';}`)],
  },
  "dp-optimal-successful-search-tree": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<long long>p(n+1);for(int i=0;i<n;++i)p[i+1]=p[i]+a[i];vector<vector<long long>>d(n,vector<long long>(n));for(int len=1;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;d[l][r]=LLONG_MAX;for(int k=l;k<=r;++k)d[l][r]=min(d[l][r],(k>l?d[l][k-1]:0)+(k<r?d[k+1][r]:0)+p[r+1]-p[l]);}long long ans=d[0][n-1];cout<<ans<<"\\n";`),
    // Charges only the leftmost frequency when increasing subtree depth.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<long long>p(n+1);for(int i=0;i<n;++i)p[i+1]=p[i]+a[i];vector<vector<long long>>d(n,vector<long long>(n));for(int len=1;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;d[l][r]=LLONG_MAX;for(int k=l;k<=r;++k)d[l][r]=min(d[l][r],(k>l?d[l][k-1]:0)+(k<r?d[k+1][r]:0)+a[l]);}long long ans=d[0][n-1];cout<<ans<<"\\n";`)],
  },
  "dp-change-into-k-palindrome-pieces": {
    solution: cpp(`string s;int k;cin>>s>>k;int n=s.size(),INF=1000000000;vector<vector<int>>cost(n,vector<int>(n));for(int len=2;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;cost[l][r]=(s[l]!=s[r])+(len>2?cost[l+1][r-1]:0);}vector<vector<int>>d(k+1,vector<int>(n+1,INF));d[0][0]=0;for(int b=1;b<=k;++b)for(int i=b;i<=n;++i)for(int j=b-1;j<i;++j)d[b][i]=min(d[b][i],d[b-1][j]+cost[j][i-1]);long long ans=d[k][n]>=INF?-1:d[k][n];cout<<ans<<"\\n";`),
    // Pays for matching rather than mismatching mirrored letters.
    wrong: [cpp(`string s;int k;cin>>s>>k;int n=s.size(),INF=1000000000;vector<vector<int>>cost(n,vector<int>(n));for(int len=2;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;cost[l][r]=(s[l]==s[r])+(len>2?cost[l+1][r-1]:0);}vector<vector<int>>d(k+1,vector<int>(n+1,INF));d[0][0]=0;for(int b=1;b<=k;++b)for(int i=b;i<=n;++i)for(int j=b-1;j<i;++j)d[b][i]=min(d[b][i],d[b-1][j]+cost[j][i-1]);long long ans=d[k][n]>=INF?-1:d[k][n];cout<<ans<<"\\n";`)],
  },
  "dp-count-interleavings-to-target": {
    solution: cpp(`string a,b,c;cin>>a>>b>>c;const long long M=1000000007;int n=a.size(),m=b.size();long long ans=0;if((int)c.size()==n+m){vector<vector<long long>>d(n+1,vector<long long>(m+1));d[0][0]=1;for(int i=0;i<=n;++i)for(int j=0;j<=m;++j){if(i<n&&a[i]==c[i+j])d[i+1][j]=(d[i+1][j]+d[i][j])%M;if(j<m&&b[j]==c[i+j])d[i][j+1]=(d[i][j+1]+d[i][j])%M;}ans=d[n][m];}cout<<ans<<"\\n";`),
    // Counts existence instead of all equal-character source choices.
    wrong: [cpp(`string a,b,c;cin>>a>>b>>c;const long long M=1000000007;int n=a.size(),m=b.size();long long ans=0;if((int)c.size()==n+m){vector<vector<long long>>d(n+1,vector<long long>(m+1));d[0][0]=1;for(int i=0;i<=n;++i)for(int j=0;j<=m;++j){if(i<n&&a[i]==c[i+j])d[i+1][j]=(d[i+1][j]+d[i][j])%M;if(j<m&&b[j]==c[i+j])d[i][j+1]=(d[i][j+1]+d[i][j])%M;}ans=(d[n][m]>0);}cout<<ans<<"\\n";`)],
  },
  "dp-count-binary-words-fixed-blocks": {
    solution: cpp(`int L,H,A,B;cin>>L>>H>>A>>B;const long long M=1000000007;vector<long long>d(H+1);d[0]=1;for(int n=1;n<=H;++n){if(n>=A)d[n]=(d[n]+d[n-A])%M;if(n>=B)d[n]=(d[n]+d[n-B])%M;}long long ans=0;for(int n=L;n<=H;++n)ans=(ans+d[n])%M;cout<<ans<<"\\n";`),
    // Omits the empty string when its length is permitted.
    wrong: [cpp(`int L,H,A,B;cin>>L>>H>>A>>B;const long long M=1000000007;vector<long long>d(H+1);d[0]=1;for(int n=1;n<=H;++n){if(n>=A)d[n]=(d[n]+d[n-A])%M;if(n>=B)d[n]=(d[n]+d[n-B])%M;}long long ans=0;for(int n=max(1,L);n<=H;++n)ans=(ans+d[n])%M;cout<<ans<<"\\n";`)],
  },
  "dp-stock-at-most-k-completed-trades": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;const long long NEG=LLONG_MIN/4;vector<long long>cash(k+1,NEG),hold(k+1,NEG);cash[0]=0;for(long long p:a){auto nc=cash,nh=hold;for(int t=0;t<=k;++t){if(t<k)nh[t]=max(nh[t],cash[t]-p);if(t>0)nc[t]=max(nc[t],hold[t-1]+p);}cash=nc;hold=nh;}long long ans=*max_element(cash.begin(),cash.end());cout<<ans<<"\\n";`),
    // Subtracts the price when selling instead of receiving it.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;const long long NEG=LLONG_MIN/4;vector<long long>cash(k+1,NEG),hold(k+1,NEG);cash[0]=0;for(long long p:a){auto nc=cash,nh=hold;for(int t=0;t<=k;++t){if(t<k)nh[t]=max(nh[t],cash[t]-p);if(t>0)nc[t]=max(nc[t],hold[t-1]-p);}cash=nc;hold=nh;}long long ans=*max_element(cash.begin(),cash.end());cout<<ans<<"\\n";`)],
  },
  "dp-min-cost-travel-passes": {
    solution: cpp(`int n;long long c[3];cin>>n>>c[0]>>c[1]>>c[2];set<int>days;for(int i=0;i<n;++i){int x;cin>>x;days.insert(x);}int dur[3]={1,7,30};vector<long long>d(366);for(int i=1;i<=365;++i){d[i]=d[i-1];if(days.count(i)){d[i]=LLONG_MAX;for(int j=0;j<3;++j)d[i]=min(d[i],d[max(0,i-dur[j])]+c[j]);}}long long ans=d[365];cout<<ans<<"\\n";`),
    // Makes the seven- and thirty-day passes cover one day too few.
    wrong: [cpp(`int n;long long c[3];cin>>n>>c[0]>>c[1]>>c[2];set<int>days;for(int i=0;i<n;++i){int x;cin>>x;days.insert(x);}int dur[3]={1,6,29};vector<long long>d(366);for(int i=1;i<=365;++i){d[i]=d[i-1];if(days.count(i)){d[i]=LLONG_MAX;for(int j=0;j<3;++j)d[i]=min(d[i],d[max(0,i-dur[j])]+c[j]);}}long long ans=d[365];cout<<ans<<"\\n";`)],
  },
  "dp-grid-path-with-turn-penalty": {
    solution: cpp(`int n,m;long long K;cin>>n>>m>>K;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;const long long INF=4000000000000000000LL;vector<vector<array<long long,2>>>d(n,vector<array<long long,2>>(m,array<long long,2>{INF,INF}));d[0][0][0]=d[0][0][1]=a[0][0];for(int i=0;i<n;++i)for(int j=0;j<m;++j)for(int prev=0;prev<2;++prev){if(i+1<n)d[i+1][j][0]=min(d[i+1][j][0],d[i][j][prev]+a[i+1][j]+(prev!=0?K:0));if(j+1<m)d[i][j+1][1]=min(d[i][j+1][1],d[i][j][prev]+a[i][j+1]+(prev!=1?K:0));}long long ans=min(d[n-1][m-1][0],d[n-1][m-1][1]);cout<<ans<<"\\n";`),
    // Charges every downward move as a turn, including the first.
    wrong: [cpp(`int n,m;long long K;cin>>n>>m>>K;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;const long long INF=4000000000000000000LL;vector<vector<array<long long,2>>>d(n,vector<array<long long,2>>(m,array<long long,2>{INF,INF}));d[0][0][0]=d[0][0][1]=a[0][0];for(int i=0;i<n;++i)for(int j=0;j<m;++j)for(int prev=0;prev<2;++prev){if(i+1<n)d[i+1][j][0]=min(d[i+1][j][0],d[i][j][prev]+a[i+1][j]+K);if(j+1<m)d[i][j+1][1]=min(d[i][j+1][1],d[i][j][prev]+a[i][j+1]+(prev!=1?K:0));}long long ans=min(d[n-1][m-1][0],d[n-1][m-1][1]);cout<<ans<<"\\n";`)],
  },
  "dp-maximum-nonempty-subsequence-dot-product": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;const long long NEG=LLONG_MIN/4;vector<vector<long long>>d(n+1,vector<long long>(m+1,NEG));for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)d[i][j]=max({d[i-1][j],d[i][j-1],a[i-1]*b[j-1]+max(0LL,d[i-1][j-1])});long long ans=d[n][m];cout<<ans<<"\\n";`),
    // Allows choosing two empty subsequences.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>a(n),b(m);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;const long long NEG=LLONG_MIN/4;vector<vector<long long>>d(n+1,vector<long long>(m+1,NEG));for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)d[i][j]=max({d[i-1][j],d[i][j-1],a[i-1]*b[j-1]+max(0LL,d[i-1][j-1])});long long ans=max(0LL,d[n][m]);cout<<ans<<"\\n";`)],
  },
  "dp-minimum-cost-continuous-segment-cover": {
    solution: cpp(`int L,n;cin>>L>>n;vector<tuple<int,int,long long>>a(n);for(auto&[l,r,c]:a)cin>>l>>r>>c;const long long INF=4000000000000000000LL;vector<long long>d(L+1,INF);d[0]=0;for(int x=0;x<=L;++x)for(auto [l,r,c]:a)if(l<=x&&x<r)d[r]=min(d[r],d[x]+c);long long ans=d[L]==INF?-1:d[L];cout<<ans<<"\\n";`),
    // Rejects an interval starting exactly at the covered boundary.
    wrong: [cpp(`int L,n;cin>>L>>n;vector<tuple<int,int,long long>>a(n);for(auto&[l,r,c]:a)cin>>l>>r>>c;const long long INF=4000000000000000000LL;vector<long long>d(L+1,INF);d[0]=0;for(int x=0;x<=L;++x)for(auto [l,r,c]:a)if(l<x&&x<r)d[r]=min(d[r],d[x]+c);long long ans=d[L]==INF?-1:d[L];cout<<ans<<"\\n";`)],
  },
  "dp-minimum-product-cost-leaf-tree": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<vector<long long>>mx(n,vector<long long>(n)),d=mx;for(int l=0;l<n;++l)for(int r=l;r<n;++r)mx[l][r]=r==l?a[r]:max(mx[l][r-1],a[r]);for(int len=2;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;d[l][r]=LLONG_MAX;for(int k=l;k<r;++k)d[l][r]=min(d[l][r],d[l][k]+d[k+1][r]+mx[l][k]*mx[k+1][r]);}long long ans=d[0][n-1];cout<<ans<<"\\n";`),
    // Uses the two boundary leaves rather than subtree maxima.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<vector<long long>>mx(n,vector<long long>(n)),d=mx;for(int l=0;l<n;++l)for(int r=l;r<n;++r)mx[l][r]=r==l?a[r]:max(mx[l][r-1],a[r]);for(int len=2;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;d[l][r]=LLONG_MAX;for(int k=l;k<r;++k)d[l][r]=min(d[l][r],d[l][k]+d[k+1][r]+a[k]*a[k+1]);}long long ans=d[0][n-1];cout<<ans<<"\\n";`)],
  },
  "greedy-most-weeks-distinct-project-neighbours": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long total=accumulate(a.begin(),a.end(),0LL),mx=*max_element(a.begin(),a.end());long long ans=min(total,2*(total-mx)+1);cout<<ans<<"\\n";`),
    // Omits the final week on the dominant project.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long total=accumulate(a.begin(),a.end(),0LL),mx=*max_element(a.begin(),a.end());long long ans=min(total,2*(total-mx));cout<<ans<<"\\n";`)],
  },
  "greedy-min-adjacent-swaps-k-ones": {
    solution: cpp(`string s;int k;cin>>s>>k;vector<long long>p;for(int i=0;i<(int)s.size();++i)if(s[i]=='1')p.push_back(i-(int)p.size());int m=p.size();vector<long long>sum(m+1);for(int i=0;i<m;++i)sum[i+1]=sum[i]+p[i];long long ans=LLONG_MAX;for(int l=0;l+k<=m;++l){int r=l+k-1,mid=(l+r)/2;long long c=p[mid]*(mid-l)-(sum[mid]-sum[l])+(sum[r+1]-sum[mid+1])-p[mid]*(r-mid);ans=min(ans,c);}cout<<ans<<"\\n";`),
    // Does not account for the consecutive positions inside the target block.
    wrong: [cpp(`string s;int k;cin>>s>>k;vector<long long>p;for(int i=0;i<(int)s.size();++i)if(s[i]=='1')p.push_back(i);int m=p.size();vector<long long>sum(m+1);for(int i=0;i<m;++i)sum[i+1]=sum[i]+p[i];long long ans=LLONG_MAX;for(int l=0;l+k<=m;++l){int r=l+k-1,mid=(l+r)/2;long long c=p[mid]*(mid-l)-(sum[mid]-sum[l])+(sum[r+1]-sum[mid+1])-p[mid]*(r-mid);ans=min(ans,c);}cout<<ans<<"\\n";`)],
  },
  "greedy-money-guaranteed-for-every-order": {
    solution: cpp(`int n;cin>>n;long long loss=0,extra=0;while(n--){long long c,b;cin>>c>>b;loss+=max(0LL,c-b);extra=max(extra,min(c,b));}long long ans=loss+extra;cout<<ans<<"\\n";`),
    // Reserves the larger transaction value instead of the amount needed beyond total losses.
    wrong: [cpp(`int n;cin>>n;long long loss=0,extra=0;while(n--){long long c,b;cin>>c>>b;loss+=max(0LL,c-b);extra=max(extra,max(c,b));}long long ans=loss+extra;cout<<ans<<"\\n";`)],
  },
  "greedy-insertions-to-contain-target-subsequence": {
    solution: cpp(`int n,m;cin>>n>>m;map<int,int>pos;for(int i=0;i<n;++i){int x;cin>>x;pos[x]=i;}vector<int>tail;while(m--){int x;cin>>x;if(!pos.count(x))continue;int v=pos[x];auto it=lower_bound(tail.begin(),tail.end(),v);if(it==tail.end())tail.push_back(v);else *it=v;}long long ans=n-(int)tail.size();cout<<ans<<"\\n";`),
    // Allows repeated target indices to extend the preserved subsequence.
    wrong: [cpp(`int n,m;cin>>n>>m;map<int,int>pos;for(int i=0;i<n;++i){int x;cin>>x;pos[x]=i;}vector<int>tail;while(m--){int x;cin>>x;if(!pos.count(x))continue;int v=pos[x];auto it=upper_bound(tail.begin(),tail.end(),v);if(it==tail.end())tail.push_back(v);else *it=v;}long long ans=n-(int)tail.size();cout<<ans<<"\\n";`)],
  },
  "greedy-proportional-worker-pay-fraction": {
    solution: cpp(`int n,k;cin>>n>>k;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.first;for(auto&x:a)cin>>x.second;sort(a.begin(),a.end(),[](auto x,auto y){return x.second*y.first<y.second*x.first;});priority_queue<long long>q;long long sum=0,num=LLONG_MAX,den=1;for(auto [quality,wage]:a){sum+=quality;q.push(quality);if((int)q.size()>k){sum-=q.top();q.pop();}if((int)q.size()==k){long long nn=sum*wage,dd=quality;if(num==LLONG_MAX||nn*den<num*dd){num=nn;den=dd;}}}long long g=gcd(num,den);cout<<num/g<<'/'<<den/g<<'\\n';`),
    // Discards the smallest quality instead of the largest.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.first;for(auto&x:a)cin>>x.second;sort(a.begin(),a.end(),[](auto x,auto y){return x.second*y.first<y.second*x.first;});priority_queue<long long,vector<long long>,greater<long long>>q;long long sum=0,num=LLONG_MAX,den=1;for(auto [quality,wage]:a){sum+=quality;q.push(quality);if((int)q.size()>k){sum-=q.top();q.pop();}if((int)q.size()==k){long long nn=sum*wage,dd=quality;if(num==LLONG_MAX||nn*den<num*dd){num=nn;den=dd;}}}long long g=gcd(num,den);cout<<num/g<<'/'<<den/g<<'\\n';`)],
  },
  "bs-maximum-simultaneous-computer-runtime": {
    solution: cpp(`int n,m;cin>>n>>m;vector<long long>a(m);for(auto&x:a)cin>>x;long long l=0,r=accumulate(a.begin(),a.end(),0LL)/n;while(l<r){long long mid=(l+r+1)/2,sum=0;for(auto x:a)sum+=min(x,mid);if(sum>=mid*n)l=mid;else r=mid-1;}long long ans=l;cout<<ans<<"\\n";`),
    // Rejects exact coverage of the requested runtime.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<long long>a(m);for(auto&x:a)cin>>x;long long l=0,r=accumulate(a.begin(),a.end(),0LL)/n;while(l<r){long long mid=(l+r+1)/2,sum=0;for(auto x:a)sum+=min(x,mid);if(sum>mid*n)l=mid;else r=mid-1;}long long ans=l;cout<<ans<<"\\n";`)],
  },
  "bs-production-machines-with-batch-rests": {
    solution: cpp(`int n;long long goal;cin>>n>>goal;vector<array<long long,3>>a(n);for(auto&x:a)cin>>x[0]>>x[1]>>x[2];auto ok=[&](long long T){long long total=0;for(auto x:a){long long t=x[0],b=x[1],r=x[2],cycle=t*b+r;total+=T/cycle*b+min(b,T%cycle/t);if(total>=goal)return true;}return false;};long long l=0,r=1;while(!ok(r))r*=2;while(l<r){long long m=(l+r)/2;if(ok(m))r=m;else l=m+1;}long long ans=l;cout<<ans<<"\\n";`),
    // Counts extra production during the rest portion of a cycle.
    wrong: [cpp(`int n;long long goal;cin>>n>>goal;vector<array<long long,3>>a(n);for(auto&x:a)cin>>x[0]>>x[1]>>x[2];auto ok=[&](long long T){long long total=0;for(auto x:a){long long t=x[0],b=x[1],r=x[2],cycle=t*b+r;total+=T/cycle*b+T%cycle/t;if(total>=goal)return true;}return false;};long long l=0,r=1;while(!ok(r))r*=2;while(l<r){long long m=(l+r)/2;if(ok(m))r=m;else l=m+1;}long long ans=l;cout<<ans<<"\\n";`)],
  },
  "bs-equal-heights-odd-even-watering": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long mx=*max_element(a.begin(),a.end()),ans=LLONG_MAX;for(long long H:{mx,mx+1}){auto ok=[&](long long days){long long ones=0,twos=0;for(auto x:a){ones+=(H-x)%2;twos+=(H-x)/2;}return ones+2*max(0LL,twos-days/2)<=(days+1)/2;};long long l=0,r=1;while(!ok(r))r*=2;while(l<r){long long m=(l+r)/2;if(ok(m))r=m;else l=m+1;}ans=min(ans,l);}cout<<ans<<"\\n";`),
    // Replaces a missing two-unit action with only one one-unit day.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long mx=*max_element(a.begin(),a.end()),ans=LLONG_MAX;for(long long H:{mx,mx+1}){auto ok=[&](long long days){long long ones=0,twos=0;for(auto x:a){ones+=(H-x)%2;twos+=(H-x)/2;}return ones+max(0LL,twos-days/2)<=(days+1)/2;};long long l=0,r=1;while(!ok(r))r*=2;while(l<r){long long m=(l+r)/2;if(ok(m))r=m;else l=m+1;}ans=min(ans,l);}cout<<ans<<"\\n";`)],
  },
  "dp-race-tires-changing-cost": {
    solution: cpp(`int n,N;long long C;cin>>n>>N>>C;vector<pair<long long,long long>>a(n);long long fresh=LLONG_MAX;for(auto&[f,r]:a){cin>>f>>r;fresh=min(fresh,f);}const long long INF=4000000000000000000LL;vector<long long>best(N+1,INF);int longest=0;for(auto [f,r]:a){long long lap=f,sum=0;for(int len=1;len<=N;++len){if(len>1&&lap>fresh+C)break;sum+=lap;best[len]=min(best[len],sum);longest=max(longest,len);if(lap>(fresh+C)/r&&len>=1)break;lap*=r;}}vector<long long>d(N+1,INF);d[0]=0;for(int i=1;i<=N;++i)for(int len=1;len<=min(i,longest);++len)d[i]=min(d[i],d[i-len]+best[len]+(i==len?0:C));long long ans=d[N];cout<<ans<<"\\n";`),
    // Charges a tyre change before the first lap.
    wrong: [cpp(`int n,N;long long C;cin>>n>>N>>C;vector<pair<long long,long long>>a(n);long long fresh=LLONG_MAX;for(auto&[f,r]:a){cin>>f>>r;fresh=min(fresh,f);}const long long INF=4000000000000000000LL;vector<long long>best(N+1,INF);int longest=0;for(auto [f,r]:a){long long lap=f,sum=0;for(int len=1;len<=N;++len){if(len>1&&lap>fresh+C)break;sum+=lap;best[len]=min(best[len],sum);longest=max(longest,len);if(lap>(fresh+C)/r&&len>=1)break;lap*=r;}}vector<long long>d(N+1,INF);d[0]=0;for(int i=1;i<=N;++i)for(int len=1;len<=min(i,longest);++len)d[i]=min(d[i],d[i-len]+best[len]+C);long long ans=d[N];cout<<ans<<"\\n";`)],
  },
  "bs-item-max-beauty-with-budget": {
    solution: cpp(`int n,q;cin>>n>>q;vector<pair<long long,long long>>a(n);for(auto&[p,b]:a)cin>>p>>b;sort(a.begin(),a.end());vector<long long>price(n),best(n);for(int i=0;i<n;++i){price[i]=a[i].first;best[i]=max(i?best[i-1]:0LL,a[i].second);}while(q--){long long x;cin>>x;int i=upper_bound(price.begin(),price.end(),x)-price.begin()-1;cout<<(i>=0?best[i]:0)<<'\\n';}`),
    // Rejects prices exactly equal to the budget.
    wrong: [cpp(`int n,q;cin>>n>>q;vector<pair<long long,long long>>a(n);for(auto&[p,b]:a)cin>>p>>b;sort(a.begin(),a.end());vector<long long>price(n),best(n);for(int i=0;i<n;++i){price[i]=a[i].first;best[i]=max(i?best[i-1]:0LL,a[i].second);}while(q--){long long x;cin>>x;int i=lower_bound(price.begin(),price.end(),x)-price.begin()-1;cout<<(i>=0?best[i]:0)<<'\\n';}`)],
  },
  "grid-farthest-water-from-land": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;vector<vector<int>>d(n,vector<int>(m,-1));queue<pair<int,int>>q;int land=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]){d[i][j]=0;q.emplace(i,j);land++;}long long ans=-1;if(land&&land<n*m){int dx[]={1,-1,0,0},dy[]={0,0,1,-1};while(!q.empty()){auto [i,j]=q.front();q.pop();for(int z=0;z<4;++z){int x=i+dx[z],y=j+dy[z];if(x>=0&&x<n&&y>=0&&y<m&&d[x][y]<0){d[x][y]=d[i][j]+1;ans=max(ans,1LL*d[x][y]);q.emplace(x,y);}}}}cout<<ans<<"\\n";`),
    // Charges two units for a single grid step.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;vector<vector<int>>d(n,vector<int>(m,-1));queue<pair<int,int>>q;int land=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]){d[i][j]=0;q.emplace(i,j);land++;}long long ans=-1;if(land&&land<n*m){int dx[]={1,-1,0,0},dy[]={0,0,1,-1};while(!q.empty()){auto [i,j]=q.front();q.pop();for(int z=0;z<4;++z){int x=i+dx[z],y=j+dy[z];if(x>=0&&x<n&&y>=0&&y<m&&d[x][y]<0){d[x][y]=d[i][j]+2;ans=max(ans,1LL*d[x][y]);q.emplace(x,y);}}}}cout<<ans<<"\\n";`)],
  },
  "grid-min-removals-stop-single-island": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;auto components=[&](){vector<vector<bool>>seen(n,vector<bool>(m));int cnt=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]&&!seen[i][j]){cnt++;queue<pair<int,int>>q;q.emplace(i,j);seen[i][j]=true;while(!q.empty()){auto [x,y]=q.front();q.pop();for(auto [u,v]:vector<pair<int,int>>{{x+1,y},{x-1,y},{x,y+1},{x,y-1}})if(u>=0&&u<n&&v>=0&&v<m&&a[u][v]&&!seen[u][v]){seen[u][v]=true;q.emplace(u,v);}}}return cnt;};long long ans=components()!=1?0:2;if(ans)for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]){a[i][j]=0;if(components()!=1)ans=1;a[i][j]=1;}cout<<ans<<"\\n";`),
    // Does not accept removing all land to leave zero islands.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;auto components=[&](){vector<vector<bool>>seen(n,vector<bool>(m));int cnt=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]&&!seen[i][j]){cnt++;queue<pair<int,int>>q;q.emplace(i,j);seen[i][j]=true;while(!q.empty()){auto [x,y]=q.front();q.pop();for(auto [u,v]:vector<pair<int,int>>{{x+1,y},{x-1,y},{x,y+1},{x,y-1}})if(u>=0&&u<n&&v>=0&&v<m&&a[u][v]&&!seen[u][v]){seen[u][v]=true;q.emplace(u,v);}}}return cnt;};long long ans=components()>1?0:2;if(ans)for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]){a[i][j]=0;if(components()!=1)ans=1;a[i][j]=1;}cout<<ans<<"\\n";`)],
  },
  "dp-count-increasing-grid-paths": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;const long long M=1000000007;vector<vector<long long>>d(n,vector<long long>(m,-1));function<long long(int,int)>f=[&](int i,int j){if(d[i][j]>=0)return d[i][j];long long ans=1;for(auto [x,y]:vector<pair<int,int>>{{i+1,j},{i-1,j},{i,j+1},{i,j-1}})if(x>=0&&x<n&&y>=0&&y<m&&a[x][y]>a[i][j])ans=(ans+f(x,y))%M;return d[i][j]=ans;};long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)ans=(ans+f(i,j))%M;cout<<ans<<"\\n";`),
    // Forgets every singleton path.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;const long long M=1000000007;vector<vector<long long>>d(n,vector<long long>(m,-1));function<long long(int,int)>f=[&](int i,int j){if(d[i][j]>=0)return d[i][j];long long ans=0;for(auto [x,y]:vector<pair<int,int>>{{i+1,j},{i-1,j},{i,j+1},{i,j-1}})if(x>=0&&x<n&&y>=0&&y<m&&a[x][y]>a[i][j])ans=(ans+f(x,y))%M;return d[i][j]=ans;};long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)ans=(ans+f(i,j))%M;cout<<ans<<"\\n";`)],
  },
  "grid-count-three-by-three-magic-squares": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;long long ans=0;for(int i=0;i+2<n;++i)for(int j=0;j+2<m;++j){set<int>s;for(int x=0;x<3;++x)for(int y=0;y<3;++y)s.insert(a[i+x][j+y]);bool ok=s.size()==9&&*s.begin()==1&&*s.rbegin()==9;for(int x=0;x<3;++x){int row=0,col=0;for(int y=0;y<3;++y){row+=a[i+x][j+y];col+=a[i+y][j+x];}ok=ok&&row==15&&col==15;}ok=ok&&(a[i][j]+a[i+1][j+1]+a[i+2][j+2]==15)&&(a[i][j+2]+a[i+1][j+1]+a[i+2][j]==15);ans+=ok;}cout<<ans<<"\\n";`),
    // Ignores the requirement that all digits one through nine appear exactly once.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;long long ans=0;for(int i=0;i+2<n;++i)for(int j=0;j+2<m;++j){set<int>s;for(int x=0;x<3;++x)for(int y=0;y<3;++y)s.insert(a[i+x][j+y]);bool ok=true;for(int x=0;x<3;++x){int row=0,col=0;for(int y=0;y<3;++y){row+=a[i+x][j+y];col+=a[i+y][j+x];}ok=ok&&row==15&&col==15;}ok=ok&&(a[i][j]+a[i+1][j+1]+a[i+2][j+2]==15)&&(a[i][j+2]+a[i+1][j+1]+a[i+2][j]==15);ans+=ok;}cout<<ans<<"\\n";`)],
  },
  "stack-largest-all-one-grid-rectangle": {
    solution: cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;vector<int>h(m+1);long long ans=0;for(int i=0;i<n;++i){for(int j=0;j<m;++j)h[j]=a[i][j]?h[j]+1:0;vector<int>st;for(int j=0;j<=m;++j){while(!st.empty()&&h[st.back()]>h[j]){int k=st.back();st.pop_back();int left=st.empty()?-1:st.back();ans=max(ans,1LL*h[k]*(j-left-1));}st.push_back(j);}}cout<<ans<<"\\n";`),
    // Uses a rectangle one column too wide.
    wrong: [cpp(`int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;vector<int>h(m+1);long long ans=0;for(int i=0;i<n;++i){for(int j=0;j<m;++j)h[j]=a[i][j]?h[j]+1:0;vector<int>st;for(int j=0;j<=m;++j){while(!st.empty()&&h[st.back()]>h[j]){int k=st.back();st.pop_back();int left=st.empty()?-1:st.back();ans=max(ans,1LL*h[k]*(j-left));}st.push_back(j);}}cout<<ans<<"\\n";`)],
  },
  "geo-count-point-pairs-exact-distance": {
    solution: cpp(`int n;long long D;cin>>n>>D;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){long long dx=a[i].first-a[j].first,dy=a[i].second-a[j].second;ans+=(dx*dx+dy*dy==D*D);}cout<<ans<<"\\n";`),
    // Uses Manhattan distance instead of Euclidean distance.
    wrong: [cpp(`int n;long long D;cin>>n>>D;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){long long dx=a[i].first-a[j].first,dy=a[i].second-a[j].second;ans+=(llabs(dx)+llabs(dy)==D);}cout<<ans<<"\\n";`)],
  },
  "geo-union-of-rectangles-perimeter": {
    solution: cpp(`int n;cin>>n;vector<array<long long,4>>a(n);vector<long long>xs,ys;for(auto&r:a){cin>>r[0]>>r[1]>>r[2]>>r[3];xs.push_back(r[0]);xs.push_back(r[2]);ys.push_back(r[1]);ys.push_back(r[3]);}sort(xs.begin(),xs.end());xs.erase(unique(xs.begin(),xs.end()),xs.end());sort(ys.begin(),ys.end());ys.erase(unique(ys.begin(),ys.end()),ys.end());int X=xs.size(),Y=ys.size();vector<vector<int>>d(X+1,vector<int>(Y+1));for(auto r:a){int l=lower_bound(xs.begin(),xs.end(),r[0])-xs.begin(),rr=lower_bound(xs.begin(),xs.end(),r[2])-xs.begin(),b=lower_bound(ys.begin(),ys.end(),r[1])-ys.begin(),t=lower_bound(ys.begin(),ys.end(),r[3])-ys.begin();d[l][b]++;d[rr][b]--;d[l][t]--;d[rr][t]++;}for(int i=0;i<X;++i)for(int j=0;j<Y;++j)d[i][j]+=(i?d[i-1][j]:0)+(j?d[i][j-1]:0)-(i&&j?d[i-1][j-1]:0);long long ans=0;for(int i=0;i+1<X;++i)for(int j=0;j+1<Y;++j)if(d[i][j]>0){if(i==0||d[i-1][j]==0)ans+=ys[j+1]-ys[j];if(i+1==X-1||d[i+1][j]==0)ans+=ys[j+1]-ys[j];if(j==0||d[i][j-1]==0)ans+=xs[i+1]-xs[i];if(j+1==Y-1||d[i][j+1]==0)ans+=xs[i+1]-xs[i];}cout<<ans<<"\\n";`),
    // Loses boundary segments of regions covered by more than one rectangle.
    wrong: [cpp(`int n;cin>>n;vector<array<long long,4>>a(n);vector<long long>xs,ys;for(auto&r:a){cin>>r[0]>>r[1]>>r[2]>>r[3];xs.push_back(r[0]);xs.push_back(r[2]);ys.push_back(r[1]);ys.push_back(r[3]);}sort(xs.begin(),xs.end());xs.erase(unique(xs.begin(),xs.end()),xs.end());sort(ys.begin(),ys.end());ys.erase(unique(ys.begin(),ys.end()),ys.end());int X=xs.size(),Y=ys.size();vector<vector<int>>d(X+1,vector<int>(Y+1));for(auto r:a){int l=lower_bound(xs.begin(),xs.end(),r[0])-xs.begin(),rr=lower_bound(xs.begin(),xs.end(),r[2])-xs.begin(),b=lower_bound(ys.begin(),ys.end(),r[1])-ys.begin(),t=lower_bound(ys.begin(),ys.end(),r[3])-ys.begin();d[l][b]++;d[rr][b]--;d[l][t]--;d[rr][t]++;}for(int i=0;i<X;++i)for(int j=0;j<Y;++j)d[i][j]+=(i?d[i-1][j]:0)+(j?d[i][j-1]:0)-(i&&j?d[i-1][j-1]:0);long long ans=0;for(int i=0;i+1<X;++i)for(int j=0;j+1<Y;++j)if(d[i][j]==1){if(i==0||d[i-1][j]==0)ans+=ys[j+1]-ys[j];if(i+1==X-1||d[i+1][j]==0)ans+=ys[j+1]-ys[j];if(j==0||d[i][j-1]==0)ans+=xs[i+1]-xs[i];if(j+1==Y-1||d[i][j+1]==0)ans+=xs[i+1]-xs[i];}cout<<ans<<"\\n";`)],
  },
  "geo-min-bounding-area-remove-two-points": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=LLONG_MAX;for(int b=-1;b<n;++b)for(int c=-1;c<n;++c){if(b>=0&&c>=0&&c<=b)continue;long long lx=LLONG_MAX,ly=lx,rx=LLONG_MIN,ry=rx;int remain=0;for(int i=0;i<n;++i)if(i!=b&&i!=c){remain++;lx=min(lx,a[i].first);rx=max(rx,a[i].first);ly=min(ly,a[i].second);ry=max(ry,a[i].second);}if(remain)ans=min(ans,(rx-lx)*(ry-ly));}cout<<ans<<"\\n";`),
    // Minimizes perimeter instead of area.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=LLONG_MAX;for(int b=-1;b<n;++b)for(int c=-1;c<n;++c){if(b>=0&&c>=0&&c<=b)continue;long long lx=LLONG_MAX,ly=lx,rx=LLONG_MIN,ry=rx;int remain=0;for(int i=0;i<n;++i)if(i!=b&&i!=c){remain++;lx=min(lx,a[i].first);rx=max(rx,a[i].first);ly=min(ly,a[i].second);ry=max(ry,a[i].second);}if(remain)ans=min(ans,2*(rx-lx+ry-ly));}cout<<ans<<"\\n";`)],
  },
  "geo-count-general-right-triangles": {
    solution: cpp(`int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=0;for(int u=0;u<n;++u)for(int v=0;v<n;++v)if(v!=u)for(int w=v+1;w<n;++w)if(w!=u){long long x=a[v].first-a[u].first,y=a[v].second-a[u].second,p=a[w].first-a[u].first,q=a[w].second-a[u].second;ans+=(x*p+y*q==0);}cout<<ans<<"\\n";`),
    // Checks collinearity instead of perpendicularity.
    wrong: [cpp(`int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=0;for(int u=0;u<n;++u)for(int v=0;v<n;++v)if(v!=u)for(int w=v+1;w<n;++w)if(w!=u){long long x=a[v].first-a[u].first,y=a[v].second-a[u].second,p=a[w].first-a[u].first,q=a[w].second-a[u].second;ans+=(x*q-y*p==0);}cout<<ans<<"\\n";`)],
  },
  "geo-quarter-turn-set-matching": {
    solution: cpp(`int n;cin>>n;set<pair<long long,long long>>a,b;for(int i=0;i<n;++i){long long x,y;cin>>x>>y;a.emplace(x,y);}for(int i=0;i<n;++i){long long x,y;cin>>x>>y;b.emplace(x,y);}long long ans=-1;for(int k=0;k<4;++k){if(a==b){ans=k;break;}set<pair<long long,long long>>next;for(auto [x,y]:a)next.emplace(-y,x);a=next;}cout<<ans<<"\\n";`),
    // Rotates clockwise instead of counterclockwise.
    wrong: [cpp(`int n;cin>>n;set<pair<long long,long long>>a,b;for(int i=0;i<n;++i){long long x,y;cin>>x>>y;a.emplace(x,y);}for(int i=0;i<n;++i){long long x,y;cin>>x>>y;b.emplace(x,y);}long long ans=-1;for(int k=0;k<4;++k){if(a==b){ans=k;break;}set<pair<long long,long long>>next;for(auto [x,y]:a)next.emplace(y,-x);a=next;}cout<<ans<<"\\n";`)],
  },
  "bt-count-subsets-gcd-one": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int mask=1;mask<(1<<n);++mask){long long g=0;for(int i=0;i<n;++i)if(mask>>i&1)g=gcd(g,a[i]);ans+=(g==1);}cout<<ans<<"\\n";`),
    // Counts subsets with a common factor instead of gcd one.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int mask=1;mask<(1<<n);++mask){long long g=0;for(int i=0;i<n;++i)if(mask>>i&1)g=gcd(g,a[i]);ans+=(g>1);}cout<<ans<<"\\n";`)],
  },
  "dp-minimum-subset-size-xor-target": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;const int INF=1000000;vector<int>d(1024,INF);d[0]=0;for(int x:a){auto e=d;for(int v=0;v<1024;++v)e[v^x]=min(e[v^x],d[v]+1);d=e;}long long ans=d[k]>=INF?-1:d[k];cout<<ans<<"\\n";`),
    // Uses OR to update a state intended to store XOR.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;const int INF=1000000;vector<int>d(1024,INF);d[0]=0;for(int x:a){auto e=d;for(int v=0;v<1024;++v)e[v|x]=min(e[v^x],d[v]+1);d=e;}long long ans=d[k]>=INF?-1:d[k];cout<<ans<<"\\n";`)],
  },
  "bit-max-sum-two-disjoint-subarray-xors": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<long long>pre(n+1),suf(n+1);for(int r=0;r<n;++r){long long x=0,best=0;for(int l=r;l>=0;--l){x^=a[l];best=max(best,x);}pre[r+1]=max(pre[r],best);}for(int l=n-1;l>=0;--l){long long x=0,best=0;for(int r=l;r<n;++r){x^=a[r];best=max(best,x);}suf[l]=max(suf[l+1],best);}long long ans=-1;for(int b=1;b<n;++b)ans=max(ans,pre[b]+suf[b]);cout<<ans<<"\\n";`),
    // Allows the two selected subarrays to overlap at the boundary.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<long long>pre(n+1),suf(n+1);for(int r=0;r<n;++r){long long x=0,best=0;for(int l=r;l>=0;--l){x^=a[l];best=max(best,x);}pre[r+1]=max(pre[r],best);}for(int l=n-1;l>=0;--l){long long x=0,best=0;for(int r=l;r<n;++r){x^=a[r];best=max(best,x);}suf[l]=max(suf[l+1],best);}long long ans=-1;for(int b=1;b<n;++b)ans=max(ans,pre[b+1]+suf[b]);cout<<ans<<"\\n";`)],
  },
  "bit-and-over-inclusive-integer-range": {
    solution: cpp(`long long L,R;cin>>L>>R;int shift=0;while(L<R){L>>=1;R>>=1;shift++;}long long ans=L<<shift;cout<<ans<<"\\n";`),
    // Forgets to restore the common prefix to its original bit positions.
    wrong: [cpp(`long long L,R;cin>>L>>R;int shift=0;while(L<R){L>>=1;R>>=1;shift++;}long long ans=L;cout<<ans<<"\\n";`)],
  },
  "bit-minimum-flips-to-or-target": {
    solution: cpp(`unsigned long long a,b,c;cin>>a>>b>>c;long long ans=__builtin_popcountll((a|b)^c)+__builtin_popcountll(a&b&~c);cout<<ans<<"\\n";`),
    // Forgets the second flip needed when both operands have an unwanted one.
    wrong: [cpp(`unsigned long long a,b,c;cin>>a>>b>>c;long long ans=__builtin_popcountll((a|b)^c);cout<<ans<<"\\n";`)],
  },
  "math-permutations-exact-cycle-count": {
    solution: cpp(`int n,k;cin>>n>>k;const long long M=1000000007;vector<long long>d(max(n,k)+2);d[0]=1;for(int i=1;i<=n;++i){auto e=d;fill(e.begin(),e.end(),0);for(int j=1;j<=i;++j)e[j]=(d[j-1]+(i-1)*d[j])%M;d=e;}long long ans=d[k];cout<<ans<<"\\n";`),
    // Adds one nonexistent insertion position to an existing cycle.
    wrong: [cpp(`int n,k;cin>>n>>k;const long long M=1000000007;vector<long long>d(max(n,k)+2);d[0]=1;for(int i=1;i<=n;++i){auto e=d;fill(e.begin(),e.end(),0);for(int j=1;j<=i;++j)e[j]=(d[j-1]+i*d[j])%M;d=e;}long long ans=d[k];cout<<ans<<"\\n";`)],
  },
  "math-set-partitions-bounded-group-size": {
    solution: cpp(`int n,K;cin>>n>>K;const long long M=1000000007;vector<vector<long long>>C(n+1,vector<long long>(n+1));for(int i=0;i<=n;++i){C[i][0]=C[i][i]=1;for(int j=1;j<i;++j)C[i][j]=(C[i-1][j-1]+C[i-1][j])%M;}vector<long long>d(n+1);d[0]=1;for(int i=1;i<=n;++i)for(int size=1;size<=min(i,K);++size)d[i]=(d[i]+C[i-1][size-1]*d[i-size])%M;long long ans=d[n];cout<<ans<<"\\n";`),
    // Counts choices without fixing the group containing the smallest remaining label.
    wrong: [cpp(`int n,K;cin>>n>>K;const long long M=1000000007;vector<vector<long long>>C(n+1,vector<long long>(n+1));for(int i=0;i<=n;++i){C[i][0]=C[i][i]=1;for(int j=1;j<i;++j)C[i][j]=(C[i-1][j-1]+C[i-1][j])%M;}vector<long long>d(n+1);d[0]=1;for(int i=1;i<=n;++i)for(int size=1;size<=min(i,K);++size)d[i]=(d[i]+C[i][size]*d[i-size])%M;long long ans=d[n];cout<<ans<<"\\n";`)],
  },
  "bt-k-nonattacking-queens": {
    solution: cpp(`int n,k;cin>>n>>k;long long ans=0;function<void(int,int,int,int,int)>dfs=[&](int row,int placed,int col,int d1,int d2){if(placed==k){ans++;return;}if(row==n||placed+n-row<k)return;dfs(row+1,placed,col,d1,d2);for(int c=0;c<n;++c)if(!(col>>c&1)&&!(d1>>(row-c+n)&1)&&!(d2>>(row+c)&1))dfs(row+1,placed+1,col|1<<c,d1|1<<(row-c+n),d2|1<<(row+c));};dfs(0,0,0,0,0);cout<<ans<<"\\n";`),
    // Ignores one diagonal direction.
    wrong: [cpp(`int n,k;cin>>n>>k;long long ans=0;function<void(int,int,int,int,int)>dfs=[&](int row,int placed,int col,int d1,int d2){if(placed==k){ans++;return;}if(row==n||placed+n-row<k)return;dfs(row+1,placed,col,d1,d2);for(int c=0;c<n;++c)if(!(col>>c&1)&&!(d1>>(row-c+n)&1))dfs(row+1,placed+1,col|1<<c,d1|1<<(row-c+n),d2|1<<(row+c));};dfs(0,0,0,0,0);cout<<ans<<"\\n";`)],
  },
  "bt-kth-balanced-parenthesis-sequence": {
    solution: cpp(`int n;long long k;cin>>n>>k;long long d[31][31]={};d[0][0]=1;for(int c=0;c<=n;++c)for(int o=0;o<=c;++o)if(o||c){if(o)d[o][c]+=d[o-1][c];if(c>o)d[o][c]+=d[o][c-1];}string ans;if(k>d[n][n])ans="-1";else{int o=n,c=n;while(c){long long left=o?d[o-1][c]:0;if(o&&k<=left){ans+='(';o--;}else{k-=left;ans+=')';c--;}}}cout<<ans<<'\\n';`),
    // Skips the last sequence beginning with an opening parenthesis at a branch.
    wrong: [cpp(`int n;long long k;cin>>n>>k;long long d[31][31]={};d[0][0]=1;for(int c=0;c<=n;++c)for(int o=0;o<=c;++o)if(o||c){if(o)d[o][c]+=d[o-1][c];if(c>o)d[o][c]+=d[o][c-1];}string ans;if(k>d[n][n])ans="-1";else{int o=n,c=n;while(c){long long left=o?d[o-1][c]:0;if(o&&k<left){ans+='(';o--;}else{k-=left;ans+=')';c--;}}}cout<<ans<<'\\n';`)],
  },
  "dp-balanced-sequences-exact-maximum-depth": {
    solution: cpp(`int n,K;cin>>n>>K;const long long M=1000000007;auto bounded=[&](int limit){if(limit<0)return 0LL;vector<long long>d(n+1);d[0]=1;for(int pos=0;pos<2*n;++pos){vector<long long>e(n+1);for(int b=0;b<=min(n,limit);++b){if(b+1<=min(n,limit))e[b+1]=(e[b+1]+d[b])%M;if(b)e[b-1]=(e[b-1]+d[b])%M;}d=e;}return d[0];};long long ans=(bounded(K)-bounded(K-1)+M)%M;cout<<ans<<"\\n";`),
    // Counts depth at most K rather than exactly K.
    wrong: [cpp(`int n,K;cin>>n>>K;const long long M=1000000007;auto bounded=[&](int limit){if(limit<0)return 0LL;vector<long long>d(n+1);d[0]=1;for(int pos=0;pos<2*n;++pos){vector<long long>e(n+1);for(int b=0;b<=min(n,limit);++b){if(b+1<=min(n,limit))e[b+1]=(e[b+1]+d[b])%M;if(b)e[b-1]=(e[b-1]+d[b])%M;}d=e;}return d[0];};long long ans=(bounded(K)+M)%M;cout<<ans<<"\\n";`)],
  },
  "adv-sum-of-all-subarray-gcds": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;vector<pair<long long,long long>>cur;for(long long x:a){vector<pair<long long,long long>>next;next.emplace_back(x,1);for(auto [g,c]:cur){long long ng=gcd(g,x);if(next.back().first==ng)next.back().second+=c;else next.emplace_back(ng,c);}cur=next;for(auto [g,c]:cur)ans+=g*c;}cout<<ans<<"\\n";`),
    // Counts distinct gcd states rather than every subarray producing each state.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;vector<pair<long long,long long>>cur;for(long long x:a){vector<pair<long long,long long>>next;next.emplace_back(x,1);for(auto [g,c]:cur){long long ng=gcd(g,x);if(next.back().first==ng)next.back().second+=c;else next.emplace_back(ng,c);}cur=next;for(auto [g,c]:cur)ans+=g;}cout<<ans<<"\\n";`)],
  },
  "adv-kth-smallest-subarray-xor": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>v;for(int l=0;l<n;++l){long long x=0;for(int r=l;r<n;++r){x^=a[r];v.push_back(x);}}sort(v.begin(),v.end());long long ans=k<=(long long)v.size()?v[k-1]:-1;cout<<ans<<"\\n";`),
    // Removes duplicate scores even when their subarrays are different.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>v;for(int l=0;l<n;++l){long long x=0;for(int r=l;r<n;++r){x^=a[r];v.push_back(x);}}sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());long long ans=k<=(long long)v.size()?v[k-1]:-1;cout<<ans<<"\\n";`)],
  },
  "adv-maximum-rectangle-sum-not-above-k": {
    solution: cpp(`int n,m;long long K;cin>>n>>m>>K;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;long long best=LLONG_MIN;for(int top=0;top<n;++top){vector<long long>sum(m);for(int bottom=top;bottom<n;++bottom){for(int j=0;j<m;++j)sum[j]+=a[bottom][j];set<long long>prefix{0};long long s=0;for(auto x:sum){s+=x;auto it=prefix.lower_bound(s-K);if(it!=prefix.end())best=max(best,s-*it);prefix.insert(s);}}}if(best==LLONG_MIN)cout<<"NONE\\n";else cout<<best<<'\\n';`),
    // Rejects a rectangle whose sum is exactly K.
    wrong: [cpp(`int n,m;long long K;cin>>n>>m>>K;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;long long best=LLONG_MIN;for(int top=0;top<n;++top){vector<long long>sum(m);for(int bottom=top;bottom<n;++bottom){for(int j=0;j<m;++j)sum[j]+=a[bottom][j];set<long long>prefix{0};long long s=0;for(auto x:sum){s+=x;auto it=prefix.upper_bound(s-K);if(it!=prefix.end())best=max(best,s-*it);prefix.insert(s);}}}if(best==LLONG_MIN)cout<<"NONE\\n";else cout<<best<<'\\n';`)],
  },
  "dp-shortest-uncommon-subsequence": {
    solution: cpp(`string s,t;cin>>s>>t;int n=s.size(),m=t.size(),INF=1000000;vector<vector<int>>d(n+1,vector<int>(m+1,INF));for(int i=n-1;i>=0;--i){d[i][m]=1;for(int j=m-1;j>=0;--j){int p=j;while(p<m&&t[p]!=s[i])p++;d[i][j]=min(d[i+1][j],p==m?1:1+d[i+1][p+1]);}}long long ans=d[0][0]>=INF?-1:d[0][0];cout<<ans<<"\\n";`),
    // Treats a missing character as an empty length-zero witness.
    wrong: [cpp(`string s,t;cin>>s>>t;int n=s.size(),m=t.size(),INF=1000000;vector<vector<int>>d(n+1,vector<int>(m+1,INF));for(int i=n-1;i>=0;--i){d[i][m]=1;for(int j=m-1;j>=0;--j){int p=j;while(p<m&&t[p]!=s[i])p++;d[i][j]=min(d[i+1][j],p==m?0:1+d[i+1][p+1]);}}long long ans=d[0][0]>=INF?-1:d[0][0];cout<<ans<<"\\n";`)],
  },
  "dp-count-arithmetic-subsequences": {
    solution: cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;const long long M=1000000007;vector<map<long long,long long>>d(n);long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<i;++j){long long diff=a[i]-a[j],ways=d[j][diff];ans=(ans+ways)%M;d[i][diff]=(d[i][diff]+ways+1)%M;}cout<<ans<<"\\n";`),
    // Counts two-element subsequences as arithmetic answers.
    wrong: [cpp(`int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;const long long M=1000000007;vector<map<long long,long long>>d(n);long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<i;++j){long long diff=a[i]-a[j],ways=d[j][diff];ans=(ans+ways+1)%M;d[i][diff]=(d[i][diff]+ways+1)%M;}cout<<ans<<"\\n";`)],
  },
  "bt-minimize-largest-worker-load": {
    solution: cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;k=min(k,n);sort(a.rbegin(),a.rend());vector<long long>load(k);long long ans=accumulate(a.begin(),a.end(),0LL);function<void(int)>dfs=[&](int i){if(i==n){ans=min(ans,*max_element(load.begin(),load.end()));return;}set<long long>seen;for(int w=0;w<k;++w)if(!seen.count(load[w])&&load[w]+a[i]<ans){seen.insert(load[w]);load[w]+=a[i];dfs(i+1);load[w]-=a[i];}};dfs(0);cout<<ans<<"\\n";`),
    // Minimizes the least-loaded worker instead of the bottleneck.
    wrong: [cpp(`int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;k=min(k,n);sort(a.rbegin(),a.rend());vector<long long>load(k);long long ans=accumulate(a.begin(),a.end(),0LL);function<void(int)>dfs=[&](int i){if(i==n){ans=min(ans,*min_element(load.begin(),load.end()));return;}set<long long>seen;for(int w=0;w<k;++w)if(!seen.count(load[w])&&load[w]+a[i]<ans){seen.insert(load[w]);load[w]+=a[i];dfs(i+1);load[w]-=a[i];}};dfs(0);cout<<ans<<"\\n";`)],
  },
  "dp-split-array-with-duplicate-penalty": {
    solution: cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;vector<long long>d(n+1,LLONG_MAX/4);d[0]=0;for(int r=1;r<=n;++r){map<long long,int>c;int penalty=0;for(int l=r-1;l>=0;--l){int z=++c[a[l]];if(z==2)penalty+=2;else if(z>2)penalty++;d[r]=min(d[r],d[l]+k+penalty);}}long long ans=d[n];cout<<ans<<"\\n";`),
    // Counts only extra copies instead of all occurrences of a repeated value.
    wrong: [cpp(`int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;vector<long long>d(n+1,LLONG_MAX/4);d[0]=0;for(int r=1;r<=n;++r){map<long long,int>c;int penalty=0;for(int l=r-1;l>=0;--l){int z=++c[a[l]];if(z==2)penalty++;else if(z>2)penalty++;d[r]=min(d[r],d[l]+k+penalty);}}long long ans=d[n];cout<<ans<<"\\n";`)],
  },
  "adv-longest-common-palindromic-subsequence": {
    solution: cpp(`string s,t;cin>>s>>t;static int memo[21][21][21][21];memset(memo,-1,sizeof(memo));function<int(int,int,int,int)>f=[&](int l,int r,int x,int y){if(l>r||x>y)return 0;int&ans=memo[l][r][x][y];if(ans>=0)return ans;if(l==r){ans=0;for(int j=x;j<=y;++j)ans|=t[j]==s[l];return ans;}if(x==y){ans=0;for(int i=l;i<=r;++i)ans|=s[i]==t[x];return ans;}ans=max({f(l+1,r,x,y),f(l,r-1,x,y),f(l,r,x+1,y),f(l,r,x,y-1)});if(s[l]==s[r]&&s[l]==t[x]&&t[x]==t[y])ans=max(ans,2+f(l+1,r-1,x+1,y-1));return ans;};long long ans=f(0,s.size()-1,0,t.size()-1);cout<<ans<<"\\n";`),
    // Counts a matching pair of endpoints as a single character.
    wrong: [cpp(`string s,t;cin>>s>>t;static int memo[21][21][21][21];memset(memo,-1,sizeof(memo));function<int(int,int,int,int)>f=[&](int l,int r,int x,int y){if(l>r||x>y)return 0;int&ans=memo[l][r][x][y];if(ans>=0)return ans;if(l==r){ans=0;for(int j=x;j<=y;++j)ans|=t[j]==s[l];return ans;}if(x==y){ans=0;for(int i=l;i<=r;++i)ans|=s[i]==t[x];return ans;}ans=max({f(l+1,r,x,y),f(l,r-1,x,y),f(l,r,x+1,y),f(l,r,x,y-1)});if(s[l]==s[r]&&s[l]==t[x]&&t[x]==t[y])ans=max(ans,1+f(l+1,r-1,x+1,y-1));return ans;};long long ans=f(0,s.size()-1,0,t.size()-1);cout<<ans<<"\\n";`)],
  },
  "adv-count-binary-words-avoiding-patterns": {
    solution: cpp(`int n,m;cin>>n>>m;struct Node{int next[2]{-1,-1};int link=0;bool bad=false;};vector<Node>tr(1);while(m--){string s;cin>>s;int u=0;for(char c:s){int b=c-'a';if(tr[u].next[b]<0){tr[u].next[b]=tr.size();tr.emplace_back();}u=tr[u].next[b];}tr[u].bad=true;}queue<int>q;for(int b=0;b<2;++b){int v=tr[0].next[b];if(v<0)tr[0].next[b]=0;else q.push(v);}while(!q.empty()){int u=q.front();q.pop();tr[u].bad=tr[u].bad||tr[tr[u].link].bad;for(int b=0;b<2;++b){int v=tr[u].next[b];if(v<0)tr[u].next[b]=tr[tr[u].link].next[b];else{tr[v].link=tr[tr[u].link].next[b];q.push(v);}}}const long long M=1000000007;vector<long long>d(tr.size());d[0]=1;for(int i=0;i<n;++i){vector<long long>e(tr.size());for(int u=0;u<(int)tr.size();++u)if(!tr[u].bad)for(int b=0;b<2;++b){int v=tr[u].next[b];if(!tr[v].bad)e[v]=(e[v]+d[u])%M;}d=e;}long long ans=accumulate(d.begin(),d.end(),0LL)%M;cout<<ans<<"\\n";`),
    // Ignores forbidden suffixes inherited through failure links.
    wrong: [cpp(`int n,m;cin>>n>>m;struct Node{int next[2]{-1,-1};int link=0;bool bad=false;};vector<Node>tr(1);while(m--){string s;cin>>s;int u=0;for(char c:s){int b=c-'a';if(tr[u].next[b]<0){tr[u].next[b]=tr.size();tr.emplace_back();}u=tr[u].next[b];}tr[u].bad=true;}queue<int>q;for(int b=0;b<2;++b){int v=tr[0].next[b];if(v<0)tr[0].next[b]=0;else q.push(v);}while(!q.empty()){int u=q.front();q.pop();for(int b=0;b<2;++b){int v=tr[u].next[b];if(v<0)tr[u].next[b]=tr[tr[u].link].next[b];else{tr[v].link=tr[tr[u].link].next[b];q.push(v);}}}const long long M=1000000007;vector<long long>d(tr.size());d[0]=1;for(int i=0;i<n;++i){vector<long long>e(tr.size());for(int u=0;u<(int)tr.size();++u)if(!tr[u].bad)for(int b=0;b<2;++b){int v=tr[u].next[b];if(!tr[v].bad)e[v]=(e[v]+d[u])%M;}d=e;}long long ans=accumulate(d.begin(),d.end(),0LL)%M;cout<<ans<<"\\n";`)],
  },
  "adv-minimum-cost-fixed-integer-flow": {
    solution: cpp(`int n,m,S,T,F;cin>>n>>m>>S>>T>>F;--S;--T;struct Edge{int v,rev,cap;long long cost;};vector<vector<Edge>>g(n);auto add=[&](int u,int v,int cap,long long cost){int a=g[u].size(),b=g[v].size();g[u].push_back({v,b,cap,cost});g[v].push_back({u,a,0,-cost});};while(m--){int u,v,cap;long long cost;cin>>u>>v>>cap>>cost;add(u-1,v-1,cap,cost);}long long ans=0;int sent=0;const long long INF=4000000000000000000LL;while(sent<F){vector<long long>d(n,INF);vector<int>pv(n),pe(n),in(n);queue<int>q;d[S]=0;q.push(S);in[S]=1;while(!q.empty()){int u=q.front();q.pop();in[u]=0;for(int i=0;i<(int)g[u].size();++i){auto e=g[u][i];if(e.cap>0&&d[e.v]>d[u]+e.cost){d[e.v]=d[u]+e.cost;pv[e.v]=u;pe[e.v]=i;if(!in[e.v]){in[e.v]=1;q.push(e.v);}}}}if(d[T]==INF){ans=-1;break;}int push=F-sent;for(int v=T;v!=S;v=pv[v])push=min(push,g[pv[v]][pe[v]].cap);for(int v=T;v!=S;v=pv[v]){auto&e=g[pv[v]][pe[v]];e.cap-=push;g[v][e.rev].cap+=push;}sent+=push;ans+=d[T]*push;}cout<<ans<<"\\n";`),
    // Pays for one unit on an augmentation that sends several units.
    wrong: [cpp(`int n,m,S,T,F;cin>>n>>m>>S>>T>>F;--S;--T;struct Edge{int v,rev,cap;long long cost;};vector<vector<Edge>>g(n);auto add=[&](int u,int v,int cap,long long cost){int a=g[u].size(),b=g[v].size();g[u].push_back({v,b,cap,cost});g[v].push_back({u,a,0,-cost});};while(m--){int u,v,cap;long long cost;cin>>u>>v>>cap>>cost;add(u-1,v-1,cap,cost);}long long ans=0;int sent=0;const long long INF=4000000000000000000LL;while(sent<F){vector<long long>d(n,INF);vector<int>pv(n),pe(n),in(n);queue<int>q;d[S]=0;q.push(S);in[S]=1;while(!q.empty()){int u=q.front();q.pop();in[u]=0;for(int i=0;i<(int)g[u].size();++i){auto e=g[u][i];if(e.cap>0&&d[e.v]>d[u]+e.cost){d[e.v]=d[u]+e.cost;pv[e.v]=u;pe[e.v]=i;if(!in[e.v]){in[e.v]=1;q.push(e.v);}}}}if(d[T]==INF){ans=-1;break;}int push=F-sent;for(int v=T;v!=S;v=pv[v])push=min(push,g[pv[v]][pe[v]].cap);for(int v=T;v!=S;v=pv[v]){auto&e=g[pv[v]][pe[v]];e.cap-=push;g[v][e.rev].cap+=push;}sent+=push;ans+=d[T];}cout<<ans<<"\\n";`)],
  },
};

/** The problems the bot can actually play. Everything else falls back to
 *  behaving as if it never solved the round, which is a legitimate outcome
 *  rather than a broken duel. */
export const botReadyProblems = Object.keys(solutions);

export const hasSolution = (key: string) => key in solutions;
