/* Batch 865 — C865–C874 of the second hundred added on 2026-11-01, at
 * 1900–2100: sums of subarray minimums, counting topological orders, pairs at
 * distance exactly k, subtree maxima with updates, the k-th zero, the best
 * XOR subarray, digits without equal neighbours, Lucas' theorem, staircase
 * nim and bipartiteness while edges arrive. Every task is a well-known
 * problem restated for AlgoYo'l in our own words.
 */
import { line } from "./gen-lib.mjs";

const P = [];
const tests = (r, k, one) => { const t = r.int(1, k); let s = t + "\n"; for (let i = 0; i < t; i++) s += one(r); return s; };

/* ------------------------------------------------------------------ 1900 */
P.push({
  id: "C865", judge: "ds-sum-subarray-minimums", topic: "data-structures", rating: 1900,
  tag: "Monotonic stack", timeLimitMs: 1000,
  uz: "Barcha bo‘laklar minimumlari yig‘indisi",
  en: "The sum of all subarray minimums",
  statementUz: "n ta musbat sondan iborat massiv berilgan. Uning har bir bo‘sh bo‘lmagan ketma-ket bo‘lagi (qism-massivi) uchun undagi eng kichik elementni olamiz. Shu minimumlarning barcha bo‘laklar bo‘yicha yig‘indisini 10^9 + 7 ga bo‘lgandagi qoldiqni toping. Bo‘laklar soni n(n + 1)/2 ga yetadi, shuning uchun ularni birma-bir ko‘rib chiqish sekin.",
  statementEn: "You are given an array of n positive numbers. For every non-empty contiguous block (subarray) take its smallest element. Find the sum of these minimums over all blocks, modulo 10^9 + 7. There are n(n + 1)/2 blocks, so looking at them one by one is slow.",
  inputUz: "Birinchi qatorda n, ikkinchi qatorda a_1, …, a_n beriladi.",
  inputEn: "The first line contains n, the second a_1, …, a_n.",
  outputUz: "Yagona sonni chiqaring.",
  outputEn: "Print a single number.",
  constraintList: ["1 ≤ n ≤ 2·10^5", "1 ≤ a_i ≤ 10^9"],
  constraintListUz: ["1 ≤ n ≤ 2·10^5", "1 ≤ a_i ≤ 10^9"],
  sampleInputs: ["4\n3 1 2 4\n", "3\n2 2 2\n"],
  expect: ["17\n", "12\n"],
  sampleNotesUz: ["Birinchi misolda minimumlar: 3, 1, 2, 4, 1, 1, 2, 1, 1, 1 — yig‘indi 17. Ikkinchida 6 ta bo‘lakning har birida minimum 2."],
  sampleNotesEn: ["In the first example the minimums are 3, 1, 2, 4, 1, 1, 2, 1, 1, 1 — sum 17. In the second every one of the 6 blocks has minimum 2."],
  testInputs: ["4\n3 1 2 4\n", "3\n2 2 2\n", "1\n1000000000\n", "5\n1 2 3 4 5\n", "5\n5 4 3 2 1\n", "6\n3 1 3 1 3 1\n"],
  sol: `int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;const long long M=1000000007;vector<int>L(n),R(n);vector<int>st;for(int i=0;i<n;++i){while(!st.empty()&&a[st.back()]>=a[i])st.pop_back();L[i]=st.empty()?-1:st.back();st.push_back(i);}st.clear();for(int i=n-1;i>=0;--i){while(!st.empty()&&a[st.back()]>a[i])st.pop_back();R[i]=st.empty()?n:st.back();st.push_back(i);}long long s=0;for(int i=0;i<n;++i)s=(s+a[i]%M*((long long)(i-L[i])*(R[i]-i)%M))%M;cout<<s<<"\\n";`,
  wrongNote: "Using strict comparisons on both sides counts a block whose minimum appears twice once for each copy.",
  wrong: [
    `int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;const long long M=1000000007;vector<int>L(n),R(n);vector<int>st;for(int i=0;i<n;++i){while(!st.empty()&&a[st.back()]>a[i])st.pop_back();L[i]=st.empty()?-1:st.back();st.push_back(i);}st.clear();for(int i=n-1;i>=0;--i){while(!st.empty()&&a[st.back()]>a[i])st.pop_back();R[i]=st.empty()?n:st.back();st.push_back(i);}long long s=0;for(int i=0;i<n;++i)s=(s+a[i]%M*((long long)(i-L[i])*(R[i]-i)%M))%M;cout<<s<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 8); return n + "\n" + line(r.ints(n, 1, 4)) + "\n"; },
  brute: `int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long s=0;for(int i=0;i<n;++i){long long m=LLONG_MAX;for(int j=i;j<n;++j){m=min(m,a[j]);s=(s+m)%1000000007;}}cout<<s<<"\\n";`,
  slow: [`int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;long long s=0;for(int i=0;i<n;++i){long long m=LLONG_MAX;for(int j=i;j<n;++j){m=min(m,a[j]);s=(s+m)%1000000007;}}cout<<s<<"\\n";`],
  big: [
    { seed: 1, note: "two hundred thousand values with many ties: every block one by one is quadratic", code: `n = 200000\nreturn "%d\\n" % n + line(r.ints(n, 1, 100))` },
  ],
});

/* ------------------------------------------------------------------ 2000 */
P.push({
  id: "C866", judge: "graph-count-topological-orders", topic: "graphs", rating: 2000,
  tag: "DP over subsets", timeLimitMs: 1000,
  uz: "Topologik tartiblar soni",
  en: "Counting topological orders",
  statementUz: "n ta ish va m ta shart bor: «a ishi b ishidan oldin bajarilishi kerak». Shartlar sikl hosil qilmaydi. Barcha n ta ishni shartlarga zid kelmaydigan qilib ketma-ket bajarish tartiblari nechta? Ikki tartib, agar biror o‘rinda turli ishlar tursa, har xil hisoblanadi. Javob 64 bitli butun songa sig‘adi.",
  statementEn: "There are n jobs and m rules of the form \"job a must be done before job b\". The rules form no cycle. In how many orders can all n jobs be done one after another without breaking any rule? Two orders differ if some position holds different jobs. The answer fits into a 64-bit integer.",
  inputUz: "Birinchi qatorda n va m beriladi. Keyingi m ta qatorning har birida a va b keladi.",
  inputEn: "The first line contains n and m. Each of the next m lines contains a and b.",
  outputUz: "Yagona sonni chiqaring.",
  outputEn: "Print a single number.",
  constraintList: ["1 ≤ n ≤ 20", "0 ≤ m ≤ n(n − 1)/2", "the rules form no cycle"],
  constraintListUz: ["1 ≤ n ≤ 20", "0 ≤ m ≤ n(n − 1)/2", "shartlar sikl hosil qilmaydi"],
  sampleInputs: ["4 3\n1 2\n1 3\n3 4\n", "3 0\n"],
  expect: ["3\n", "6\n"],
  sampleNotesUz: ["Birinchi misolda 1 doim birinchi, 4 esa 3 dan keyin: 1 2 3 4, 1 3 2 4, 1 3 4 2. Shart bo‘lmasa, barcha 3! = 6 tartib mos."],
  sampleNotesEn: ["In the first example 1 always comes first and 4 after 3: 1 2 3 4, 1 3 2 4, 1 3 4 2. Without rules all 3! = 6 orders fit."],
  testInputs: ["4 3\n1 2\n1 3\n3 4\n", "3 0\n", "1 0\n", "20 0\n", "5 4\n1 2\n2 3\n3 4\n4 5\n", "6 5\n1 3\n2 3\n3 4\n3 5\n3 6\n"],
  sol: `int n,m;cin>>n>>m;vector<int>pred(n,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;pred[b-1]|=1<<(a-1);}vector<unsigned long long>d(1<<n,0);d[0]=1;for(int mask=0;mask<(1<<n);++mask){if(!d[mask])continue;for(int v=0;v<n;++v)if(!(mask>>v&1)&&(pred[v]&mask)==pred[v])d[mask|1<<v]+=d[mask];}cout<<d[(1<<n)-1]<<"\\n";`,
  wrongNote: "Multiplying the factorials of the levels of a layered order ignores that jobs from different levels can interleave.",
  wrong: [
    `int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<int>indeg(n,0);for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a-1].push_back(b-1);indeg[b-1]++;}vector<int>cur;for(int v=0;v<n;++v)if(!indeg[v])cur.push_back(v);unsigned long long ans=1;while(!cur.empty()){for(size_t i=2;i<=cur.size();++i)ans*=i;vector<int>nx;for(int v:cur)for(int u:g[v])if(--indeg[u]==0)nx.push_back(u);cur=nx;}cout<<ans<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 7); const p = r.perm(n); const e = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r.int(0, 3) === 0) e.push(p[i] + " " + p[j]); return n + " " + e.length + "\n" + e.map((x) => x + "\n").join(""); },
  brute: `int n,m;cin>>n>>m;vector<pair<int,int>>e(m);for(auto&x:e)cin>>x.first>>x.second;vector<int>p(n);iota(p.begin(),p.end(),1);long long c=0;do{vector<int>pos(n+1);for(int i=0;i<n;++i)pos[p[i]]=i;bool ok=true;for(auto&x:e)if(pos[x.first]>pos[x.second])ok=false;if(ok)c++;}while(next_permutation(p.begin(),p.end()));cout<<c<<"\\n";`,
  big: [
    { seed: 1, note: "twenty jobs with a few random rules", code: `n = 20\np = r.perm(n)\ne = []\nfor i in range(n):\n    for j in range(i + 1, n):\n        if r.int(0, 30) == 0:\n            e.append("%d %d" % (p[i], p[j]))\nreturn "%d %d\\n" % (n, len(e)) + "\\n".join(e)` },
  ],
});

P.push({
  id: "C867", judge: "tree-pairs-at-distance-exactly-k", topic: "trees", rating: 2000,
  tag: "Tree DP", timeLimitMs: 2000,
  uz: "Masofasi aynan k bo‘lgan juftliklar",
  en: "Pairs at distance exactly k",
  statementUz: "n ta uchdan iborat daraxt va k soni berilgan. Har bir qirraning uzunligi 1. Orasidagi masofa aynan k ga teng bo‘lgan nechta tartiblanmagan uchlar juftligi {u, v} bor? Juftliklar soni katta bo‘lishi mumkin, shuning uchun har bir uchdan qidiruv o‘tkazish sekin.",
  statementEn: "You are given a tree of n vertices and a number k. Every edge has length 1. How many unordered pairs of vertices {u, v} are exactly k apart? There may be many pairs — over a billion — so running a separate search from every vertex is slow; count the pairs where their paths meet.",
  inputUz: "Birinchi qatorda n va k beriladi. Keyingi n − 1 ta qatorda qirralar keladi.",
  inputEn: "The first line contains n and k. The next n − 1 lines hold the edges.",
  outputUz: "Yagona sonni chiqaring.",
  outputEn: "Print a single number.",
  constraintList: ["1 ≤ n ≤ 5·10^4", "1 ≤ k ≤ 200"],
  constraintListUz: ["1 ≤ n ≤ 5·10^4", "1 ≤ k ≤ 200"],
  sampleInputs: ["5 2\n1 2\n2 3\n3 4\n2 5\n"],
  expect: ["4\n"],
  sampleNotesUz: ["Masofasi 2 bo‘lgan juftliklar: {1, 3}, {1, 5}, {3, 5} va {2, 4}."],
  sampleNotesEn: ["The pairs 2 apart are {1, 3}, {1, 5}, {3, 5} and {2, 4}."],
  testInputs: ["5 2\n1 2\n2 3\n3 4\n2 5\n", "1 1\n", "2 1\n1 2\n", "5 3\n1 2\n2 3\n3 4\n4 5\n", "6 2\n1 2\n1 3\n1 4\n1 5\n1 6\n"],
  sol: `int n,k;cin>>n>>k;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<vector<int>>d(n+1,vector<int>(k+1,0));for(int v=1;v<=n;++v)d[v][0]=1;long long ans=0;for(int i=n-1;i>=0;--i){int v=q[i];int p=par[v];if(p<0)continue;for(int a=0;a<k;++a)ans+=(long long)d[p][a]*d[v][k-1-a];for(int a=0;a<k;++a)d[p][a+1]+=d[v][a];}cout<<ans<<"\\n";`,
  wrongNote: "Counting ordered pairs doubles the answer; counting pairs at most k apart answers a different question.",
  wrong: [
    `int n,k;cin>>n>>k;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<vector<int>>d(n+1,vector<int>(k+1,0));for(int v=1;v<=n;++v)d[v][0]=1;long long ans=0;for(int i=n-1;i>=0;--i){int v=q[i];int p=par[v];if(p<0)continue;for(int a=0;a<k;++a)ans+=(long long)d[p][a]*d[v][k-1-a];for(int a=0;a<k;++a)d[p][a+1]+=d[v][a];}cout<<2*ans<<"\\n";`,
    `int n,k;cin>>n>>k;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<vector<int>>d(n+1,vector<int>(k+1,0));for(int v=1;v<=n;++v)d[v][0]=1;long long ans=0;for(int i=n-1;i>=0;--i){int v=q[i];int p=par[v];if(p<0)continue;for(int a=0;a<k;++a)for(int b=0;a+b+1<=k;++b)ans+=(long long)d[p][a]*d[v][b];for(int a=0;a<k;++a)d[p][a+1]+=d[v][a];}cout<<ans<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 9); return n + " " + r.int(1, 4) + "\n" + r.tree(n).map((e) => e.join(" ") + "\n").join(""); },
  brute: `int n,k;cin>>n>>k;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}long long c=0;for(int s=1;s<=n;++s){vector<int>d(n+1,-1),q{s};d[s]=0;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(d[u]<0){d[u]=d[q[i]]+1;q.push_back(u);}for(int t=s+1;t<=n;++t)if(d[t]==k)c++;}cout<<c<<"\\n";`,
  slow: [`int n,k;cin>>n>>k;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}long long c=0;for(int s=1;s<=n;++s){vector<int>d(n+1,-1),q{s};d[s]=0;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(d[u]<0){d[u]=d[q[i]]+1;q.push_back(u);}for(int t=s+1;t<=n;++t)if(d[t]==k)c++;}cout<<c<<"\\n";`],
  big: [
    { seed: 1, note: "fifty thousand vertices and k = 200: a search from every vertex is quadratic", code: `n = 50000\nreturn "%d 200\\n" % n + "\\n".join("%d %d" % e for e in tree_edges(r, n))` },
    { seed: 2, note: "a long chain", code: `n = 50000\nreturn "%d 150\\n" % n + "\\n".join("%d %d" % e for e in tree_edges(r, n, "path"))` },
  ],
});

P.push({
  id: "C868", judge: "tree-subtree-max-with-updates", topic: "trees", rating: 2000,
  tag: "Euler tour + segment tree", timeLimitMs: 1000,
  uz: "Qism-daraxtdagi eng katta qiymat",
  en: "The largest value in a subtree",
  statementUz: "Ildizi 1-uch bo‘lgan n ta uchli daraxtning har bir uchida son yozilgan. q ta so‘rov keladi. «1 v x» — v uchdagi sonni x ga almashtirish. «2 v» — v ning qism-daraxtidagi (v ning o‘zi va uning barcha avlodlari) eng katta sonni topish. Har bir ikkinchi turdagi so‘rovga javob bering. Daraxt chuqur bo‘lishi mumkin.",
  statementEn: "Every vertex of a tree of n vertices rooted at vertex 1 holds a number. q queries follow. \"1 v x\" — replace the number at vertex v with x. \"2 v\" — find the largest number in the subtree of v (v itself and all its descendants). Answer every query of the second kind. The tree can be deep.",
  inputUz: "Birinchi qatorda n va q, ikkinchi qatorda sonlar, keyingi n − 1 ta qatorda qirralar, so‘ng q ta so‘rov beriladi.",
  inputEn: "The first line contains n and q, the second the numbers, the next n − 1 lines the edges, then the q queries.",
  outputUz: "Har bir ikkinchi turdagi so‘rov uchun alohida qatorda javobni chiqaring.",
  outputEn: "For each query of the second kind print the answer on its own line.",
  constraintList: ["1 ≤ n, q ≤ 2·10^5", "−10^9 ≤ numbers, x ≤ 10^9"],
  constraintListUz: ["1 ≤ n, q ≤ 2·10^5", "−10^9 ≤ sonlar, x ≤ 10^9"],
  sampleInputs: ["5 5\n3 1 4 1 5\n1 2\n1 3\n3 4\n3 5\n2 3\n1 5 0\n2 3\n2 2\n2 1\n"],
  expect: ["5\n4\n1\n4\n"],
  sampleNotesUz: ["3-uchning qism-daraxti {3, 4, 5}: eng kattasi 5. 5-uchdagi son 0 ga o‘zgargach — 4. Butun daraxtda endi 4 eng katta."],
  sampleNotesEn: ["The subtree of vertex 3 is {3, 4, 5}: the largest is 5. After vertex 5 becomes 0 it is 4. The whole tree now has 4 as its largest."],
  testInputs: ["5 5\n3 1 4 1 5\n1 2\n1 3\n3 4\n3 5\n2 3\n1 5 0\n2 3\n2 2\n2 1\n", "1 3\n-7\n2 1\n1 1 1000000000\n2 1\n", "4 4\n1 2 3 4\n1 2\n2 3\n3 4\n2 2\n1 4 -10\n2 2\n2 4\n", "4 3\n5 1 1 9\n1 2\n1 3\n1 4\n2 2\n2 3\n2 4\n"],
  sol: `int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>tin(n+1),tout(n+1),par(n+1,0),it(n+1,0);int timer=0;vector<int>st{1};par[1]=-1;tin[1]=timer++;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(u==par[v])continue;par[u]=v;tin[u]=timer++;st.push_back(u);}else{tout[v]=timer-1;st.pop_back();}}int sz=1;while(sz<n)sz<<=1;vector<long long>t(2*sz,LLONG_MIN);for(int v=1;v<=n;++v)t[sz+tin[v]]=val[v];for(int i=sz-1;i>0;--i)t[i]=max(t[2*i],t[2*i+1]);string out;while(q--){int k;cin>>k;if(k==1){int v;long long x;cin>>v>>x;int i=sz+tin[v];t[i]=x;for(i>>=1;i;i>>=1)t[i]=max(t[2*i],t[2*i+1]);}else{int v;cin>>v;int l=tin[v]+sz,r=tout[v]+sz+1;long long res=LLONG_MIN;while(l<r){if(l&1)res=max(res,t[l++]);if(r&1)res=max(res,t[--r]);l>>=1;r>>=1;}out+=to_string(res);out+='\\n';}}cout<<out;`,
  wrongNote: "Taking the range one vertex too far reaches into a sibling's subtree; answering from maxima computed once ignores later changes.",
  wrong: [
    `int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>tin(n+1),tout(n+1),par(n+1,0),it(n+1,0);int timer=0;vector<int>st{1};par[1]=-1;tin[1]=timer++;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(u==par[v])continue;par[u]=v;tin[u]=timer++;st.push_back(u);}else{tout[v]=timer-1;st.pop_back();}}int sz=1;while(sz<n+1)sz<<=1;vector<long long>t(2*sz,LLONG_MIN);for(int v=1;v<=n;++v)t[sz+tin[v]]=val[v];for(int i=sz-1;i>0;--i)t[i]=max(t[2*i],t[2*i+1]);while(q--){int k;cin>>k;if(k==1){int v;long long x;cin>>v>>x;int i=sz+tin[v];t[i]=x;for(i>>=1;i;i>>=1)t[i]=max(t[2*i],t[2*i+1]);}else{int v;cin>>v;int l=tin[v]+sz,r=min(tout[v]+2,n)+sz;long long res=LLONG_MIN;while(l<r){if(l&1)res=max(res,t[l++]);if(r&1)res=max(res,t[--r]);l>>=1;r>>=1;}cout<<res<<"\\n";}}`,
    `int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),bq{1};par[1]=-1;for(size_t i=0;i<bq.size();++i)for(int u:g[bq[i]])if(u!=par[bq[i]]){par[u]=bq[i];bq.push_back(u);}vector<long long>mx(val);for(int i=n-1;i>0;--i){int v=bq[i];mx[par[v]]=max(mx[par[v]],mx[v]);}while(q--){int k;cin>>k;if(k==1){int v;long long x;cin>>v>>x;}else{int v;cin>>v;cout<<mx[v]<<"\\n";}}`,
  ],
  gen: (r) => { const n = r.int(1, 7), q = r.int(1, 6); let s = n + " " + q + "\n" + line(r.ints(n, -5, 5)) + "\n"; for (const [a, b] of r.tree(n)) s += a + " " + b + "\n"; for (let i = 0; i < q; i++) s += r.int(0, 1) ? "1 " + r.int(1, n) + " " + r.int(-5, 5) + "\n" : "2 " + r.int(1, n) + "\n"; return s; },
  brute: `int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),bq{1};par[1]=-1;for(size_t i=0;i<bq.size();++i)for(int u:g[bq[i]])if(u!=par[bq[i]]){par[u]=bq[i];bq.push_back(u);}while(q--){int k;cin>>k;if(k==1){int v;long long x;cin>>v>>x;val[v]=x;}else{int v;cin>>v;long long b=LLONG_MIN;for(int u=1;u<=n;++u){int w=u;while(w>0&&w!=v)w=par[w];if(w==v)b=max(b,val[u]);}cout<<b<<"\\n";}}`,
  slow: [`int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),bq{1};par[1]=-1;for(size_t i=0;i<bq.size();++i)for(int u:g[bq[i]])if(u!=par[bq[i]]){par[u]=bq[i];bq.push_back(u);}while(q--){int k;cin>>k;if(k==1){int v;long long x;cin>>v>>x;val[v]=x;}else{int v;cin>>v;long long b=LLONG_MIN;vector<int>s{v};while(!s.empty()){int x=s.back();s.pop_back();b=max(b,val[x]);for(int u:g[x])if(u!=par[x])s.push_back(u);}cout<<b<<"\\n";}}`],
  big: [
    { seed: 1, note: "a deep chain with queries near the root: walking each subtree is quadratic", code: `n, q = 100000, 80000\nlines = ["%d %d" % e for e in tree_edges(r, n, "path", True)]\nqs = []\nfor _ in range(q):\n    if r.int(0, 2) == 0:\n        qs.append("1 %d %d" % (r.int(1, n), r.int(-10**9, 10**9)))\n    else:\n        qs.append("2 %d" % r.int(1, 100))\nreturn "%d %d\\n" % (n, q) + line(r.ints(n, -10**9, 10**9)) + "\\n" + "\\n".join(lines) + "\\n" + "\\n".join(qs)` },
  ],
});

P.push({
  id: "C869", judge: "ds-kth-zero-with-updates", topic: "data-structures", rating: 2000,
  tag: "Segment tree descent", timeLimitMs: 1000,
  uz: "k-nol qayerda?",
  en: "Where is the k-th zero?",
  statementUz: "n ta elementdan iborat massivning har bir elementi 0 yoki 1. q ta so‘rov keladi. «1 i» — i-elementni teskarisiga o‘zgartirish (0 ↔ 1). «2 k» — chapdan sanaganda k-nolning o‘rnini topish; agar nollar k tadan kam bo‘lsa, −1 chiqarish. Har bir ikkinchi turdagi so‘rovga javob bering.",
  statementEn: "Each element of an array of n elements is 0 or 1. q queries follow. \"1 i\" — flip element i (0 ↔ 1). \"2 k\" — find the position of the k-th zero counting from the left; if there are fewer than k zeros, print −1. Answer every query of the second kind; positions are counted from 1.",
  inputUz: "Birinchi qatorda n va q, ikkinchi qatorda massiv, keyingi q ta qatorda so‘rovlar beriladi.",
  inputEn: "The first line contains n and q, the second the array, the next q lines the queries.",
  outputUz: "Har bir ikkinchi turdagi so‘rov uchun alohida qatorda javobni chiqaring.",
  outputEn: "For each query of the second kind print the answer on its own line.",
  constraintList: ["1 ≤ n, q ≤ 2·10^5", "1 ≤ i ≤ n", "1 ≤ k ≤ n"],
  constraintListUz: ["1 ≤ n, q ≤ 2·10^5", "1 ≤ i ≤ n", "1 ≤ k ≤ n"],
  sampleInputs: ["6 5\n1 0 0 1 0 1\n2 2\n1 2\n2 2\n2 3\n2 1\n"],
  expect: ["3\n5\n-1\n3\n"],
  sampleNotesUz: ["Boshida nollar 2-, 3- va 5-o‘rinlarda. 2-element birga aylangach, nollar 3 va 5 da qoladi: ikkinchi nol 5-o‘rinda, uchinchisi yo‘q."],
  sampleNotesEn: ["At first the zeros are at positions 2, 3 and 5. After element 2 becomes 1 the zeros are at 3 and 5: the second zero is at 5 and there is no third."],
  testInputs: ["6 5\n1 0 0 1 0 1\n2 2\n1 2\n2 2\n2 3\n2 1\n", "1 3\n0\n2 1\n1 1\n2 1\n", "4 4\n1 1 1 1\n2 1\n1 4\n2 1\n2 2\n", "5 3\n0 0 0 0 0\n2 5\n1 1\n2 5\n"],
  sol: `int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<int>a(n),t(2*sz,0);for(int i=0;i<n;++i){cin>>a[i];t[sz+i]=a[i]==0;}for(int i=sz-1;i>0;--i)t[i]=t[2*i]+t[2*i+1];string out;while(q--){int k;cin>>k;if(k==1){int i;cin>>i;i--;a[i]^=1;int p=sz+i;t[p]=a[i]==0;for(p>>=1;p;p>>=1)t[p]=t[2*p]+t[2*p+1];}else{int x;cin>>x;if(t[1]<x){out+="-1\\n";continue;}int p=1;while(p<sz){if(t[2*p]>=x)p=2*p;else{x-=t[2*p];p=2*p+1;}}out+=to_string(p-sz+1);out+='\\n';}}cout<<out;`,
  wrongNote: "Descending towards the k-th one instead of the k-th zero answers the mirrored question; skipping the check that enough zeros exist walks off into the padding.",
  wrong: [
    `int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<int>a(n),t(2*sz,0);for(int i=0;i<n;++i){cin>>a[i];t[sz+i]=a[i]==1;}for(int i=sz-1;i>0;--i)t[i]=t[2*i]+t[2*i+1];while(q--){int k;cin>>k;if(k==1){int i;cin>>i;i--;a[i]^=1;int p=sz+i;t[p]=a[i]==1;for(p>>=1;p;p>>=1)t[p]=t[2*p]+t[2*p+1];}else{int x;cin>>x;if(t[1]<x){cout<<-1<<"\\n";continue;}int p=1;while(p<sz){if(t[2*p]>=x)p=2*p;else{x-=t[2*p];p=2*p+1;}}cout<<p-sz+1<<"\\n";}}`,
    `int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;vector<int>a(n),t(2*sz,0);for(int i=0;i<n;++i){cin>>a[i];t[sz+i]=a[i]==0;}for(int i=sz-1;i>0;--i)t[i]=t[2*i]+t[2*i+1];while(q--){int k;cin>>k;if(k==1){int i;cin>>i;i--;a[i]^=1;int p=sz+i;t[p]=a[i]==0;for(p>>=1;p;p>>=1)t[p]=t[2*p]+t[2*p+1];}else{int x;cin>>x;int p=1;while(p<sz){if(t[2*p]>=x)p=2*p;else{x-=t[2*p];p=2*p+1;}}cout<<p-sz+1<<"\\n";}}`,
  ],
  gen: (r) => { const n = r.int(1, 7), q = r.int(1, 6); let s = n + " " + q + "\n" + line(r.ints(n, 0, 1)) + "\n"; for (let i = 0; i < q; i++) s += r.int(0, 1) ? "1 " + r.int(1, n) + "\n" : "2 " + r.int(1, n) + "\n"; return s; },
  brute: `int n,q;cin>>n>>q;vector<int>a(n);for(auto&x:a)cin>>x;while(q--){int k;cin>>k;if(k==1){int i;cin>>i;a[i-1]^=1;}else{int x;cin>>x;int ans=-1;for(int i=0;i<n;++i)if(a[i]==0&&--x==0){ans=i+1;break;}cout<<ans<<"\\n";}}`,
  slow: [`int n,q;cin>>n>>q;vector<int>a(n);for(auto&x:a)cin>>x;while(q--){int k;cin>>k;if(k==1){int i;cin>>i;a[i-1]^=1;}else{int x;cin>>x;int ans=-1;for(int i=0;i<n;++i)if(a[i]==0&&--x==0){ans=i+1;break;}cout<<ans<<"\\n";}}`],
  big: [
    { seed: 1, note: "a long array and queries for late zeros: scanning is quadratic", code: `n, q = 200000, 120000\nqs = []\nfor _ in range(q):\n    if r.int(0, 1):\n        qs.append("1 %d" % r.int(1, n))\n    else:\n        qs.append("2 %d" % r.int(90000, 100000))\nreturn "%d %d\\n" % (n, q) + line(r.ints(n, 0, 1)) + "\\n" + "\\n".join(qs)` },
  ],
});

P.push({
  id: "C870", judge: "ds-max-xor-subarray", topic: "data-structures", rating: 2000,
  tag: "Binary trie", timeLimitMs: 2000,
  uz: "XOR i eng katta bo‘lak",
  en: "The block with the largest XOR",
  statementUz: "n ta manfiy bo‘lmagan butun sondan iborat massiv berilgan. Uning bo‘sh bo‘lmagan ketma-ket bo‘laklari (qism-massivlari) orasida elementlarining XOR (bit bo‘yicha istisno qiluvchi YOKI) natijasi eng kattasini toping va shu qiymatni chiqaring. Bo‘laklar soni katta, shuning uchun hammasini sinab ko‘rish sekin.",
  statementEn: "You are given an array of n non-negative integers. Among its non-empty contiguous blocks (subarrays), find the one whose elements have the largest XOR (bitwise exclusive OR) and print that value. There are many blocks, so trying all of them one by one is slow.",
  inputUz: "Birinchi qatorda n, ikkinchi qatorda a_1, …, a_n beriladi.",
  inputEn: "The first line contains n, the second a_1, …, a_n.",
  outputUz: "Yagona sonni chiqaring.",
  outputEn: "Print a single number.",
  constraintList: ["1 ≤ n ≤ 2·10^5", "0 ≤ a_i < 2^30"],
  constraintListUz: ["1 ≤ n ≤ 2·10^5", "0 ≤ a_i < 2^30"],
  sampleInputs: ["4\n1 2 3 4\n", "3\n8 1 2\n"],
  expect: ["7\n", "11\n"],
  sampleNotesUz: ["Birinchi misolda [3, 4] bo‘lagi 3 xor 4 = 7 beradi. Ikkinchida butun massiv: 8 xor 1 xor 2 = 11."],
  sampleNotesEn: ["In the first example the block [3, 4] gives 3 xor 4 = 7. In the second the whole array gives 8 xor 1 xor 2 = 11."],
  testInputs: ["4\n1 2 3 4\n", "3\n8 1 2\n", "1\n0\n", "2\n5 5\n", "5\n1073741823 0 1073741823 1 2\n", "4\n3 10 5 25\n"],
  sol: `int n;cin>>n;vector<array<int,2>>tr(1);tr[0][0]=tr[0][1]=0;auto ins=[&](int x){int v=0;for(int b=29;b>=0;--b){int c=x>>b&1;if(!tr[v][c]){tr[v][c]=tr.size();tr.push_back(array<int,2>());tr.back()[0]=tr.back()[1]=0;}v=tr[v][c];}};auto qry=[&](int x){int v=0,r=0;for(int b=29;b>=0;--b){int c=x>>b&1;if(tr[v][c^1]){r|=1<<b;v=tr[v][c^1];}else v=tr[v][c];}return r;};ins(0);int pre=0,best=0;for(int i=0;i<n;++i){int a;cin>>a;pre^=a;best=max(best,qry(pre));ins(pre);}cout<<best<<"\\n";`,
  wrongNote: "Pairing two array elements answers the largest XOR of two numbers, not of a block; the largest single element ignores longer blocks.",
  wrong: [
    `int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;int best=0;for(int i=0;i<n;++i){best=max(best,a[i]);for(int j=i+1;j<n&&j<i+3;++j)best=max(best,a[i]^a[j]);}cout<<best<<"\\n";`,
    `int n;cin>>n;int best=0;for(int i=0;i<n;++i){int a;cin>>a;best=max(best,a);}cout<<best<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 8); return n + "\n" + line(r.ints(n, 0, 31)) + "\n"; },
  brute: `int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;int best=0;for(int i=0;i<n;++i){int x=0;for(int j=i;j<n;++j){x^=a[j];best=max(best,x);}}cout<<best<<"\\n";`,
  slow: [`int n;cin>>n;vector<int>a(n);for(auto&x:a)cin>>x;int best=0;for(int i=0;i<n;++i){int x=0;for(int j=i;j<n;++j){x^=a[j];best=max(best,x);}}cout<<best<<"\\n";`],
  big: [
    { seed: 1, note: "two hundred thousand thirty-bit numbers: every block is quadratic", code: `n = 200000\nreturn "%d\\n" % n + line(r.ints(n, 0, 2**30 - 1))` },
  ],
});

P.push({
  id: "C871", judge: "dp-digits-no-adjacent-equal", topic: "dynamic-programming", rating: 2000,
  tag: "Digit DP", timeLimitMs: 1000,
  uz: "Qo‘shni raqamlari teng bo‘lmagan sonlar",
  en: "Numbers without equal neighbouring digits",
  statementUz: "Har bir so‘rovda a va b beriladi. a dan b gacha (ikkalasi ham kiradi) bo‘lgan butun sonlardan nechtasining o‘nlik yozuvida (bosh nollarsiz) hech bir ikki qo‘shni raqam teng emas? Masalan, 121 va 7 mos keladi, 1123 esa yo‘q. 0 mos keladi. Oraliq juda katta bo‘lishi mumkin.",
  statementEn: "Each query gives a and b. How many integers from a to b inclusive have no two equal neighbouring digits in their decimal notation (without leading zeros)? For example, 121 and 7 qualify, while 1123 does not. 0 qualifies. The range can be huge — up to 10^18.",
  inputUz: "Birinchi qatorda so‘rovlar soni t beriladi. Keyingi t ta qatorning har birida a va b keladi.",
  inputEn: "The first line contains the number of queries t. Each of the next t lines contains a and b.",
  outputUz: "Har bir so‘rov uchun alohida qatorda javobni chiqaring.",
  outputEn: "For each query print the answer on its own line.",
  constraintList: ["1 ≤ t ≤ 1000", "0 ≤ a ≤ b ≤ 10^18"],
  constraintListUz: ["1 ≤ t ≤ 1000", "0 ≤ a ≤ b ≤ 10^18"],
  sampleInputs: ["3\n123 321\n0 20\n11 11\n"],
  expect: ["171\n20\n0\n"],
  sampleNotesUz: ["0 dan 20 gacha faqat 11 mos kelmaydi: 21 − 1 = 20. 11 ning ikkala raqami teng."],
  sampleNotesEn: ["From 0 to 20 only 11 fails: 21 − 1 = 20. Both digits of 11 are equal."],
  testInputs: ["3\n123 321\n0 20\n11 11\n", "2\n0 0\n0 1000000000000000000\n", "3\n100 100\n101 101\n999999999999999999 1000000000000000000\n", "2\n1 99\n12345678 87654321\n"],
  sol: `auto f=[](long long x)->long long{if(x<0)return 0;string s=to_string(x);int L=s.size();long long d[20][11][2][2];memset(d,-1,sizeof d);function<long long(int,int,int,int)>go=[&](int i,int prev,int tight,int started)->long long{if(i==L)return 1;long long&r=d[i][prev][tight][started];if(r>=0)return r;r=0;int lim=tight?s[i]-'0':9;for(int c=0;c<=lim;++c){int ns=started||c;if(ns&&started&&c==prev)continue;r+=go(i+1,ns?c:10,tight&&c==lim,ns);}return r;};return go(0,10,1,0);};int t;cin>>t;while(t--){long long a,b;cin>>a>>b;cout<<f(b)-f(a-1)<<"\\n";}`,
  wrongNote: "Treating leading zeros as real digits rejects numbers like 100 written as 0100 and accepts the wrong ones; subtracting the count up to a instead of a − 1 loses a itself.",
  wrong: [
    `auto f=[](long long x)->long long{if(x<0)return 0;string s=to_string(x);s=string(19-s.size(),'0')+s;int L=s.size();long long d[20][11][2];memset(d,-1,sizeof d);function<long long(int,int,int)>go=[&](int i,int prev,int tight)->long long{if(i==L)return 1;long long&r=d[i][prev][tight];if(r>=0)return r;r=0;int lim=tight?s[i]-'0':9;for(int c=0;c<=lim;++c){if(c==prev)continue;r+=go(i+1,c,tight&&c==lim);}return r;};return go(0,10,1);};int t;cin>>t;while(t--){long long a,b;cin>>a>>b;cout<<f(b)-f(a-1)<<"\\n";}`,
    `auto f=[](long long x)->long long{if(x<0)return 0;string s=to_string(x);int L=s.size();long long d[20][11][2][2];memset(d,-1,sizeof d);function<long long(int,int,int,int)>go=[&](int i,int prev,int tight,int started)->long long{if(i==L)return 1;long long&r=d[i][prev][tight][started];if(r>=0)return r;r=0;int lim=tight?s[i]-'0':9;for(int c=0;c<=lim;++c){int ns=started||c;if(ns&&started&&c==prev)continue;r+=go(i+1,ns?c:10,tight&&c==lim,ns);}return r;};return go(0,10,1,0);};int t;cin>>t;while(t--){long long a,b;cin>>a>>b;cout<<f(b)-f(a)<<"\\n";}`,
  ],
  gen: (r) => tests(r, 4, (r) => { const a = r.int(0, 3000), b = r.int(0, 3000); return Math.min(a, b) + " " + Math.max(a, b) + "\n"; }),
  brute: `int t;cin>>t;while(t--){long long a,b;cin>>a>>b;long long c=0;for(long long v=a;v<=b;++v){string s=to_string(v);bool ok=true;for(size_t i=1;i<s.size();++i)if(s[i]==s[i-1])ok=false;if(ok)c++;}cout<<c<<"\\n";}`,
  big: [
    { seed: 1, note: "a thousand huge ranges", code: `q = []\nfor _ in range(1000):\n    a, b = r.int(0, 10**18), r.int(0, 10**18)\n    q.append("%d %d" % (min(a, b), max(a, b)))\nreturn "1000\\n" + "\\n".join(q)` },
  ],
});

/* ------------------------------------------------------------------ 2100 */
P.push({
  id: "C872", judge: "math-lucas-binomial", topic: "math", rating: 2100,
  tag: "Lucas' theorem", timeLimitMs: 1000,
  uz: "Kichik tub modul bo‘yicha binomial koeffitsiyent",
  en: "Binomial coefficients modulo a small prime",
  statementUz: "Tub son p va t ta so‘rov berilgan. Har bir so‘rovda n va k beriladi: C(n, k) ni — n ta elementdan k tasini tanlash usullari sonini — p ga bo‘lgandagi qoldiqni toping (k > n bo‘lsa, C(n, k) = 0). n juda katta, p esa kichik, shuning uchun faktoriallar p ga bo‘linib, nolga aylanib qoladi; Lukas teoremasidan foydalaning.",
  statementEn: "You are given a prime p and t queries. Each query gives n and k: find C(n, k) — the number of ways to choose k of n elements — modulo p (C(n, k) = 0 when k > n). n is huge and p is small, so the factorials become divisible by p and turn into zero; use Lucas' theorem.",
  inputUz: "Birinchi qatorda p va t beriladi. Keyingi t ta qatorning har birida n va k keladi.",
  inputEn: "The first line contains p and t. Each of the next t lines contains n and k.",
  outputUz: "Har bir so‘rov uchun alohida qatorda javobni chiqaring.",
  outputEn: "For each query print the answer on its own line.",
  constraintList: ["2 ≤ p ≤ 10^5, p is prime", "1 ≤ t ≤ 10^5", "0 ≤ n, k ≤ 10^18"],
  constraintListUz: ["2 ≤ p ≤ 10^5, p tub son", "1 ≤ t ≤ 10^5", "0 ≤ n, k ≤ 10^18"],
  sampleInputs: ["7 4\n10 3\n5 2\n13 7\n3 5\n"],
  expect: ["1\n3\n1\n0\n"],
  sampleNotesUz: ["C(10, 3) = 120 = 17 · 7 + 1. C(5, 2) = 10 → 3. C(13, 7) = 1716 = 245 · 7 + 1. k > n bo‘lsa, javob 0."],
  sampleNotesEn: ["C(10, 3) = 120 = 17 · 7 + 1. C(5, 2) = 10 gives 3. C(13, 7) = 1716 = 245 · 7 + 1. When k > n the answer is 0."],
  testInputs: ["7 4\n10 3\n5 2\n13 7\n3 5\n", "2 3\n1000000000000000000 1\n1000000000000000000 0\n7 5\n", "99991 3\n1000000000000000000 500000000000000000\n99991 1\n99990 49995\n", "3 3\n0 0\n8 4\n9 3\n"],
  sol: `long long p;int t;cin>>p>>t;vector<long long>f(p),inv(p);f[0]=1;for(long long i=1;i<p;++i)f[i]=f[i-1]*i%p;auto pw=[&](long long b,long long e){long long r=1;b%=p;while(e){if(e&1)r=r*b%p;b=b*b%p;e>>=1;}return r;};inv[p-1]=pw(f[p-1],p-2);for(long long i=p-1;i>0;--i)inv[i-1]=inv[i]*i%p;string out;while(t--){long long n,k;cin>>n>>k;long long r=1;if(k>n)r=0;while(r&&(n||k)){long long a=n%p,b=k%p;if(b>a){r=0;break;}r=r*f[a]%p*inv[b]%p*inv[a-b]%p;n/=p;k/=p;}out+=to_string(r);out+='\\n';}cout<<out;`,
  wrongNote: "Using only the last base-p digits of n and k ignores the higher digits that Lucas' theorem multiplies in.",
  wrong: [
    `long long p;int t;cin>>p>>t;vector<long long>f(p),inv(p);f[0]=1;for(long long i=1;i<p;++i)f[i]=f[i-1]*i%p;auto pw=[&](long long b,long long e){long long r=1;b%=p;while(e){if(e&1)r=r*b%p;b=b*b%p;e>>=1;}return r;};inv[p-1]=pw(f[p-1],p-2);for(long long i=p-1;i>0;--i)inv[i-1]=inv[i]*i%p;while(t--){long long n,k;cin>>n>>k;long long a=n%p,b=k%p;long long r=(k>n||b>a)?0:f[a]*inv[b]%p*inv[a-b]%p;cout<<r<<"\\n";}`,
  ],
  gen: (r) => { const p = r.pick([2, 3, 5, 7]); const t = r.int(1, 4); let s = p + " " + t + "\n"; for (let i = 0; i < t; i++) s += r.int(0, 40) + " " + r.int(0, 45) + "\n"; return s; },
  brute: `long long p;int t;cin>>p>>t;vector<vector<long long>>C(61,vector<long long>(61,0));for(int i=0;i<=60;++i){C[i][0]=1;for(int j=1;j<=i;++j)C[i][j]=(C[i-1][j-1]+C[i-1][j])%p;}while(t--){long long n,k;cin>>n>>k;cout<<(k>n?0:C[n][k])<<"\\n";}`,
  big: [
    { seed: 1, note: "a hundred thousand huge queries modulo a prime near 10^5", code: `q = ["%d %d" % (r.int(0, 10**18), r.int(0, 10**18)) for _ in range(100000)]\nreturn "99991 100000\\n" + "\\n".join(q)` },
  ],
});

P.push({
  id: "C873", judge: "math-staircase-nim", topic: "math", rating: 2100,
  tag: "Game theory", timeLimitMs: 1000,
  uz: "Zinapoyadagi tangalar o‘yini",
  en: "Coins on a staircase",
  statementUz: "Zinapoyaning 1 dan n gacha raqamlangan pog‘onalari bor, i-pog‘onada c_i ta tanga. Ikki o‘yinchi navbatma-navbat yuradi: istalgan i ≥ 1 pog‘onadan kamida bitta tangani bir pog‘ona pastga — (i − 1)-pog‘onaga olib tushadi (1-pog‘onadan yerga, 0-pog‘onaga; yerdagi tangalar o‘yindan chiqadi). Yura olmagan o‘yinchi yutqazadi. Ikkalasi ham eng yaxshi o‘ynasa, kim yutadi?",
  statementEn: "A staircase has steps numbered 1 to n, and step i holds c_i coins. Two players move in turns: a move takes at least one coin from some step i ≥ 1 down one step, to step i − 1 (from step 1 to the ground, step 0; coins on the ground leave the game). A player who cannot move loses. If both play perfectly, who wins?",
  inputUz: "Birinchi qatorda testlar soni t beriladi. Har bir test ikki qatordan iborat: n va c_1, …, c_n.",
  inputEn: "The first line contains the number of tests t. Each test takes two lines: n and c_1, …, c_n.",
  outputUz: "Har bir test uchun alohida qatorda FIRST yoki SECOND chiqaring.",
  outputEn: "For each test print FIRST or SECOND on its own line.",
  constraintList: ["1 ≤ t ≤ 10^4", "1 ≤ n ≤ 2·10^5, the sum of n ≤ 2·10^5", "0 ≤ c_i ≤ 10^9"],
  constraintListUz: ["1 ≤ t ≤ 10^4", "1 ≤ n ≤ 2·10^5, n lar yig‘indisi ≤ 2·10^5", "0 ≤ c_i ≤ 10^9"],
  sampleInputs: ["3\n1\n5\n2\n0 3\n3\n1 4 1\n"],
  expect: ["FIRST\nSECOND\nSECOND\n"],
  sampleNotesUz: ["Birinchi testda birinchi o‘yinchi hamma tangani yerga tushiradi. Ikkinchida 2-pog‘onadagi tangani tushirsa, raqib uni yerga tushiradi — juft pog‘onalar o‘yin natijasini o‘zgartirmaydi. Faqat toq pog‘onalardagi tangalar XORi muhim: 1 xor 1 = 0."],
  sampleNotesEn: ["In the first test the first player moves every coin to the ground. In the second, whatever comes down from step 2 the opponent moves on to the ground — even steps do not change the outcome. Only the XOR of the coins on odd steps matters: 1 xor 1 = 0."],
  testInputs: ["3\n1\n5\n2\n0 3\n3\n1 4 1\n", "2\n1\n0\n4\n0 7 0 7\n", "2\n3\n2 0 3\n5\n1 1 1 1 1\n", "1\n2\n1000000000 1\n"],
  sol: `int t;cin>>t;string out;while(t--){int n;cin>>n;long long x=0;for(int i=1;i<=n;++i){long long c;cin>>c;if(i%2==1)x^=c;}out+=(x?"FIRST\\n":"SECOND\\n");}cout<<out;`,
  wrongNote: "Taking the XOR over every step treats it as ordinary nim; using the even steps instead of the odd ones flips which coins matter.",
  wrong: [
    `int t;cin>>t;while(t--){int n;cin>>n;long long x=0;for(int i=1;i<=n;++i){long long c;cin>>c;x^=c;}cout<<(x?"FIRST":"SECOND")<<"\\n";}`,
    `int t;cin>>t;while(t--){int n;cin>>n;long long x=0;for(int i=1;i<=n;++i){long long c;cin>>c;if(i%2==0)x^=c;}cout<<(x?"FIRST":"SECOND")<<"\\n";}`,
  ],
  gen: (r) => tests(r, 3, (r) => { const n = r.int(1, 3); return n + "\n" + line(r.ints(n, 0, 2)) + "\n"; }),
  brute: `int t;cin>>t;while(t--){int n;cin>>n;vector<int>c(n);for(auto&x:c)cin>>x;map<vector<int>,bool>memo;function<bool(vector<int>)>win=[&](vector<int> s)->bool{auto it=memo.find(s);if(it!=memo.end())return it->second;bool w=false;for(int i=0;i<n&&!w;++i)for(int k=1;k<=s[i]&&!w;++k){vector<int>u=s;u[i]-=k;if(i>0)u[i-1]+=k;if(!win(u))w=true;}return memo[s]=w;};cout<<(win(c)?"FIRST":"SECOND")<<"\\n";}`,
  big: [
    { seed: 1, note: "one long staircase with huge piles", code: `n = 200000\nreturn "1\\n%d\\n" % n + line(r.ints(n, 0, 10**9))` },
  ],
});

P.push({
  id: "C874", judge: "graph-dsu-parity-bipartite-online", topic: "graphs", rating: 2100,
  tag: "DSU with parity", timeLimitMs: 1000,
  uz: "Qirralar qo‘shilganda ikki qismlimi?",
  en: "Still bipartite as edges arrive?",
  statementUz: "n ta uchli bo‘sh grafga m ta yo‘naltirilmagan qirra birma-bir qo‘shiladi. Graf ikki qismli deyiladi, agar uning uchlarini ikki rangga shunday bo‘yash mumkin bo‘lsa-ki, har bir qirra har xil rangli uchlarni tutashtirsin. Har bir qirra qo‘shilgandan keyin graf ikki qismlimi? Javoblarni bitta satr ko‘rinishida chiqaring: ha bo‘lsa 1, yo‘q bo‘lsa 0.",
  statementEn: "m undirected edges are added one by one to an empty graph of n vertices. A graph is bipartite if its vertices can be painted in two colours so that every edge joins vertices of different colours. After each edge is added, is the graph bipartite? Print the answers as a single string: 1 for yes, 0 for no.",
  inputUz: "Birinchi qatorda n va m beriladi. Keyingi m ta qatorning har birida qirra keladi.",
  inputEn: "The first line contains n and m. Each of the next m lines contains an edge.",
  outputUz: "m ta belgidan iborat satrni chiqaring.",
  outputEn: "Print a string of m characters.",
  constraintList: ["1 ≤ n ≤ 2·10^5", "1 ≤ m ≤ 2·10^5", "an edge may join a vertex to itself"],
  constraintListUz: ["1 ≤ n ≤ 2·10^5", "1 ≤ m ≤ 2·10^5", "qirra uchni o‘ziga tutashtirishi mumkin"],
  sampleInputs: ["4 5\n1 2\n2 3\n3 4\n4 1\n1 3\n"],
  expect: ["11110\n"],
  sampleNotesUz: ["To‘rtta qirra juft uzunlikdagi sikl hosil qiladi — hali ikki qismli. 1–3 qirrasi uchburchak (toq sikl) yaratadi."],
  sampleNotesEn: ["The first four edges form a cycle of even length — still bipartite. The edge 1–3 creates a triangle (an odd cycle)."],
  testInputs: ["4 5\n1 2\n2 3\n3 4\n4 1\n1 3\n", "1 1\n1 1\n", "3 3\n1 2\n1 2\n2 3\n", "5 4\n1 2\n3 4\n2 3\n4 1\n", "6 6\n1 2\n3 4\n5 6\n2 3\n4 5\n6 1\n"],
  sol: `int n,m;cin>>n>>m;vector<int>p(n+1),par(n+1,0),rk(n+1,0);iota(p.begin(),p.end(),0);auto find=[&](int x,int&parity){parity=0;int r=x;while(p[r]!=r){parity^=par[r];r=p[r];}int cur=x,cp=parity;while(p[cur]!=cur){int nx=p[cur],np=cp^par[cur];p[cur]=r;par[cur]=cp;cur=nx;cp=np;}return r;};bool ok=true;string out;for(int i=0;i<m;++i){int a,b;cin>>a>>b;if(ok){int pa,pb;int ra=find(a,pa),rb=find(b,pb);if(ra==rb){if(pa==pb)ok=false;}else{if(rk[ra]<rk[rb]){swap(ra,rb);swap(pa,pb);}p[rb]=ra;par[rb]=pa^pb^1;if(rk[ra]==rk[rb])rk[ra]++;}}out+=(ok?'1':'0');}cout<<out<<"\\n";`,
  wrongNote: "Rejecting every cycle forgets that even cycles are fine; dropping the parity of a merged root loses track of the colours.",
  wrong: [
    `int n,m;cin>>n>>m;vector<int>p(n+1);iota(p.begin(),p.end(),0);function<int(int)>f=[&](int x){return p[x]==x?x:p[x]=f(p[x]);};bool ok=true;for(int i=0;i<m;++i){int a,b;cin>>a>>b;int ra=f(a),rb=f(b);if(ra==rb)ok=false;else p[ra]=rb;cout<<(ok?'1':'0');}cout<<"\\n";`,
    `int n,m;cin>>n>>m;vector<int>p(n+1),par(n+1,0);iota(p.begin(),p.end(),0);auto find=[&](int x,int&parity){parity=0;int r=x;while(p[r]!=r){parity^=par[r];r=p[r];}return r;};bool ok=true;for(int i=0;i<m;++i){int a,b;cin>>a>>b;if(ok){int pa,pb;int ra=find(a,pa),rb=find(b,pb);if(ra==rb){if(pa==pb)ok=false;}else{p[rb]=ra;par[rb]=1;}}cout<<(ok?'1':'0');}cout<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 6), m = r.int(1, 8); let s = n + " " + m + "\n"; for (let i = 0; i < m; i++) s += r.int(1, n) + " " + r.int(1, n) + "\n"; return s; },
  brute: `int n,m;cin>>n>>m;vector<vector<int>>g(n+1);string out;for(int i=0;i<m;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);vector<int>col(n+1,-1);bool ok=true;for(int s=1;s<=n&&ok;++s){if(col[s]>=0)continue;col[s]=0;vector<int>q{s};for(size_t h=0;h<q.size()&&ok;++h){int v=q[h];for(int u:g[v]){if(col[u]<0){col[u]=col[v]^1;q.push_back(u);}else if(col[u]==col[v])ok=false;}}}out+=(ok?'1':'0');}cout<<out<<"\\n";`,
  big: [
    { seed: 1, note: "a long even cycle built edge by edge, closed by an odd chord at the end", code: `n = 200000\ne = ["%d %d" % (i, i + 1) for i in range(1, n)]\ne = r.shuffle(e)[:199998]\ne.append("1 3")\nreturn "%d %d\\n" % (n, len(e)) + "\\n".join(e)` },
    { seed: 2, note: "random edges", code: `n, m = 200000, 200000\nreturn "%d %d\\n" % (n, m) + "\\n".join("%d %d" % (r.int(1, n), r.int(1, n)) for _ in range(m))` },
  ],
});

export default P;
