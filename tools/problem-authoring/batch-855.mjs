/* Batch 855 — C855–C864 of the second hundred added on 2026-11-01, at
 * 1800–1900: GCD on ranges, queens around blocked cells, a weighted vertex
 * cover, bitset subset sums, a dense MST, non-negative Diophantine
 * solutions, matrix-chain order, a knapsack over values, a convex hull and
 * counting crossing segments. Every task is a well-known problem restated
 * for AlgoYo'l in our own words.
 */
import { line } from "./gen-lib.mjs";

const P = [];
const tests = (r, k, one) => { const t = r.int(1, k); let s = t + "\n"; for (let i = 0; i < t; i++) s += one(r); return s; };

/* ------------------------------------------------------------------ 1800 */
P.push({
  id: "C855", judge: "ds-range-gcd-queries", topic: "data-structures", rating: 1800,
  tag: "Sparse table", timeLimitMs: 1000,
  uz: "Oraliqdagi EKUB",
  en: "GCD on a range",
  statementUz: "n ta musbat butun sondan iborat massiv va q ta so‘rov berilgan. Har bir so‘rovda l va r beriladi: a_l, a_(l+1), …, a_r sonlarining eng katta umumiy bo‘luvchisini toping. Massiv o‘zgarmaydi. So‘rovlar ko‘p va oraliqlar uzun, shuning uchun har bir so‘rovda oraliqni boshidan oxirigacha o‘tib chiqish sekin.",
  statementEn: "You are given an array of n positive integers and q queries. Each query gives l and r: find the greatest common divisor of a_l, a_(l+1), …, a_r. The array does not change. There are many queries and long ranges, so walking through the range for every query is slow.",
  inputUz: "Birinchi qatorda n va q, ikkinchi qatorda massiv, keyingi q ta qatorda l va r beriladi.",
  inputEn: "The first line contains n and q, the second the array, the next q lines l and r.",
  outputUz: "Har bir so‘rov uchun alohida qatorda javobni chiqaring.",
  outputEn: "For each query print the answer on its own line.",
  constraintList: ["1 ≤ n, q ≤ 2·10^5", "1 ≤ a_i ≤ 10^9", "1 ≤ l ≤ r ≤ n"],
  constraintListUz: ["1 ≤ n, q ≤ 2·10^5", "1 ≤ a_i ≤ 10^9", "1 ≤ l ≤ r ≤ n"],
  sampleInputs: ["5 3\n12 18 24 9 36\n1 3\n2 5\n5 5\n"],
  expect: ["6\n3\n36\n"],
  sampleNotesUz: ["EKUB(12, 18, 24) = 6. EKUB(18, 24, 9, 36) = 3. Bitta sonning EKUBi — o‘zi."],
  sampleNotesEn: ["GCD(12, 18, 24) = 6. GCD(18, 24, 9, 36) = 3. The GCD of a single number is the number itself."],
  testInputs: ["5 3\n12 18 24 9 36\n1 3\n2 5\n5 5\n", "1 1\n1000000000\n1 1\n", "4 3\n8 12 16 6\n1 4\n1 3\n2 3\n", "6 3\n7 14 21 28 35 3\n1 5\n2 6\n4 4\n"],
  sol: `int n,q;cin>>n>>q;int LOG=1;while((1<<LOG)<=n)LOG++;vector<vector<long long>>sp(LOG,vector<long long>(n));for(auto&x:sp[0])cin>>x;for(int j=1;j<LOG;++j)for(int i=0;i+(1<<j)<=n;++i)sp[j][i]=__gcd(sp[j-1][i],sp[j-1][i+(1<<(j-1))]);string out;while(q--){int l,r;cin>>l>>r;l--;r--;int k=31-__builtin_clz(r-l+1);out+=to_string(__gcd(sp[k][l],sp[k][r-(1<<k)+1]));out+='\\n';}cout<<out;`,
  wrongNote: "Taking the GCD of the two ends only ignores everything in between; covering the range with a power of two that starts at l alone misses its tail.",
  wrong: [
    `int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int l,r;cin>>l>>r;cout<<__gcd(a[l-1],a[r-1])<<"\\n";}`,
    `int n,q;cin>>n>>q;int LOG=1;while((1<<LOG)<=n)LOG++;vector<vector<long long>>sp(LOG,vector<long long>(n));for(auto&x:sp[0])cin>>x;for(int j=1;j<LOG;++j)for(int i=0;i+(1<<j)<=n;++i)sp[j][i]=__gcd(sp[j-1][i],sp[j-1][i+(1<<(j-1))]);while(q--){int l,r;cin>>l>>r;l--;r--;int k=31-__builtin_clz(r-l+1);cout<<sp[k][l]<<"\\n";}`,
  ],
  gen: (r) => { const n = r.int(1, 7), q = r.int(1, 5); let s = n + " " + q + "\n" + line(r.ints(n, 1, 24).map((x) => x * r.pick([1, 2, 6]))) + "\n"; for (let i = 0; i < q; i++) { const a = r.int(1, n), b = r.int(1, n); s += Math.min(a, b) + " " + Math.max(a, b) + "\n"; } return s; },
  brute: `int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int l,r;cin>>l>>r;long long g=0;for(int i=l-1;i<r;++i)g=__gcd(g,a[i]);cout<<g<<"\\n";}`,
  slow: [`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;while(q--){int l,r;cin>>l>>r;long long g=0;for(int i=l-1;i<r;++i)g=__gcd(g,a[i]);cout<<g<<"\\n";}`],
  big: [
    { seed: 1, note: "long ranges over large multiples: scanning each range is quadratic", code: `n, q = 200000, 100000\na = [r.int(1, 1000) * 720720 for _ in range(n)]\nqs = []\nfor _ in range(q):\n    l = r.int(1, 1000)\n    qs.append("%d %d" % (l, r.int(n - 1000, n)))\nreturn "%d %d\\n" % (n, q) + line(a) + "\\n" + "\\n".join(qs)` },
  ],
});

P.push({
  id: "C856", judge: "bt-n-queens-blocked-cells", topic: "backtracking", rating: 1800,
  tag: "Backtracking with bitmasks", timeLimitMs: 1000,
  uz: "Band kataklar bilan farzinlar",
  en: "Queens around blocked cells",
  statementUz: "n × n shaxmat taxtasining ba'zi kataklari band («*»), qolganlari bo‘sh («.»). Taxtaga n ta farzinni shunday qo‘yish kerakki, hech bir ikki farzin bir-birini urmasin (bir qatorda, bir ustunda yoki bir diagonalda turmasin), va har bir farzin bo‘sh katakda tursin. Band kataklar farzinlar hujumini to‘smaydi. Nechta shunday joylashtirish bor?",
  statementEn: "Some cells of an n × n chessboard are blocked (\"*\") and the rest are free (\".\"). Place n queens on the board so that no two queens attack each other (no two share a row, a column or a diagonal) and every queen stands on a free cell. Blocked cells do not stop the queens' attacks. How many such placements are there?",
  inputUz: "Birinchi qatorda n, keyingi n ta qatorda taxta beriladi.",
  inputEn: "The first line contains n, the next n lines the board.",
  outputUz: "Yagona sonni chiqaring.",
  outputEn: "Print a single number.",
  constraintList: ["1 ≤ n ≤ 12"],
  constraintListUz: ["1 ≤ n ≤ 12"],
  sampleInputs: ["4\n....\n....\n....\n....\n", "4\n.*..\n....\n....\n....\n"],
  expect: ["2\n", "1\n"],
  sampleNotesUz: ["4 × 4 taxtada farzinlarni joylashtirishning ikki usuli bor. Ikkinchi misolda ulardan biri birinchi qatorda 2-ustundan foydalanadi, u esa band."],
  sampleNotesEn: ["A 4 × 4 board has two placements. In the second example one of them uses column 2 of the first row, which is blocked."],
  testInputs: ["4\n....\n....\n....\n....\n", "4\n.*..\n....\n....\n....\n", "1\n.\n", "1\n*\n", "8\n........\n........\n........\n........\n........\n........\n........\n........\n", "8\n.......*\n........\n...*....\n........\n........\n.*......\n........\n.....*..\n", "3\n...\n...\n...\n"],
  sol: `int n;cin>>n;vector<string>g(n);for(auto&r:g)cin>>r;vector<int>freeMask(n,0);for(int i=0;i<n;++i)for(int j=0;j<n;++j)if(g[i][j]=='.')freeMask[i]|=1<<j;long long c=0;int full=(1<<n)-1;function<void(int,int,int,int)>go=[&](int row,int cols,int d1,int d2){if(row==n){c++;return;}int avail=full&~(cols|d1|d2)&freeMask[row];while(avail){int b=avail&-avail;avail-=b;go(row+1,cols|b,((d1|b)<<1)&full,(d2|b)>>1);}};go(0,0,0,0);cout<<c<<"\\n";`,
  wrongNote: "Forgetting one of the two diagonals lets queens attack each other; ignoring the blocked cells counts placements on them.",
  wrong: [
    `int n;cin>>n;vector<string>g(n);for(auto&r:g)cin>>r;vector<int>freeMask(n,0);for(int i=0;i<n;++i)for(int j=0;j<n;++j)if(g[i][j]=='.')freeMask[i]|=1<<j;long long c=0;int full=(1<<n)-1;function<void(int,int,int)>go=[&](int row,int cols,int d1){if(row==n){c++;return;}int avail=full&~(cols|d1)&freeMask[row];while(avail){int b=avail&-avail;avail-=b;go(row+1,cols|b,((d1|b)<<1)&full);}};go(0,0,0);cout<<c<<"\\n";`,
    `int n;cin>>n;vector<string>g(n);for(auto&r:g)cin>>r;long long c=0;int full=(1<<n)-1;function<void(int,int,int,int)>go=[&](int row,int cols,int d1,int d2){if(row==n){c++;return;}int avail=full&~(cols|d1|d2);while(avail){int b=avail&-avail;avail-=b;go(row+1,cols|b,((d1|b)<<1)&full,(d2|b)>>1);}};go(0,0,0,0);cout<<c<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 7); let s = n + "\n"; for (let i = 0; i < n; i++) s += r.str(n, ".....*") + "\n"; return s; },
  brute: `int n;cin>>n;vector<string>g(n);for(auto&r:g)cin>>r;vector<int>p(n);iota(p.begin(),p.end(),0);long long c=0;do{bool ok=true;for(int i=0;i<n&&ok;++i){if(g[i][p[i]]!='.')ok=false;for(int j=i+1;j<n;++j)if(abs(p[i]-p[j])==j-i)ok=false;}if(ok)c++;}while(next_permutation(p.begin(),p.end()));cout<<c<<"\\n";`,
  big: [
    { seed: 1, note: "an empty 12 × 12 board: 14 200 placements", code: `return "12\\n" + "\\n".join("." * 12 for _ in range(12))` },
    { seed: 2, note: "a 12 × 12 board with scattered blocked cells", code: `return "12\\n" + "\\n".join(text(r, 12, "........*") for _ in range(12))` },
  ],
});

P.push({
  id: "C857", judge: "tree-weighted-min-vertex-cover", topic: "trees", rating: 1800,
  tag: "Tree DP", timeLimitMs: 1000,
  uz: "Qirralarni qoplovchi eng arzon to‘plam",
  en: "The cheapest set covering every edge",
  statementUz: "n ta uchdan iborat daraxtning har bir uchida musbat narx yozilgan. Shunday uchlar to‘plamini tanlang-ki, daraxtning har bir qirrasining kamida bitta uchi to‘plamda bo‘lsin, va tanlangan uchlar narxlari yig‘indisi eng kichik bo‘lsin. Shu yig‘indini chiqaring. Daraxt juda chuqur bo‘lishi mumkin.",
  statementEn: "Every vertex of a tree of n vertices has a positive price. Choose a set of vertices such that every edge of the tree has at least one end in the set, with the smallest possible total price of the chosen vertices. Print that total. The tree can be very deep.",
  inputUz: "Birinchi qatorda n, ikkinchi qatorda narxlar, keyingi n − 1 ta qatorda qirralar beriladi.",
  inputEn: "The first line contains n, the second the prices, the next n − 1 lines the edges.",
  outputUz: "Yagona sonni chiqaring.",
  outputEn: "Print a single number.",
  constraintList: ["1 ≤ n ≤ 2·10^5", "1 ≤ price ≤ 10^9"],
  constraintListUz: ["1 ≤ n ≤ 2·10^5", "1 ≤ narx ≤ 10^9"],
  sampleInputs: ["4\n1 10 1 1\n1 2\n2 3\n2 4\n", "4\n5 1 5 5\n1 2\n2 3\n2 4\n"],
  expect: ["3\n", "1\n"],
  sampleNotesUz: ["Birinchi misolda markaz qimmat, uning o‘rniga uchta barg olinadi: 1 + 1 + 1 = 3. Ikkinchida markazning o‘zi barcha qirralarni qoplaydi."],
  sampleNotesEn: ["In the first example the centre is expensive, so the three leaves are taken instead: 1 + 1 + 1 = 3. In the second the centre alone covers every edge."],
  testInputs: ["4\n1 10 1 1\n1 2\n2 3\n2 4\n", "4\n5 1 5 5\n1 2\n2 3\n2 4\n", "1\n7\n", "2\n3 2\n1 2\n", "5\n1 100 1 100 1\n1 2\n2 3\n3 4\n4 5\n", "6\n1000000000 1000000000 1000000000 1000000000 1000000000 1000000000\n1 2\n2 3\n3 4\n4 5\n5 6\n"],
  sol: `int n;cin>>n;vector<long long>w(n+1);for(int i=1;i<=n;++i)cin>>w[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<long long>in(n+1),out(n+1,0);for(int v=1;v<=n;++v)in[v]=w[v];for(int i=n-1;i>0;--i){int v=q[i],p=par[v];in[p]+=min(in[v],out[v]);out[p]+=in[v];}cout<<min(in[1],out[1])<<"\\n";`,
  wrongNote: "Counting vertices instead of adding prices finds the smallest cover, not the cheapest; taking the cheaper end of every edge on its own can pay for more than needed.",
  wrong: [
    `int n;cin>>n;vector<long long>w(n+1);for(int i=1;i<=n;++i)cin>>w[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<long long>in(n+1,1),out(n+1,0);for(int i=n-1;i>0;--i){int v=q[i],p=par[v];in[p]+=min(in[v],out[v]);out[p]+=in[v];}vector<char>take(n+1,0);for(int i=0;i<n;++i){int v=q[i];bool parentTaken=par[v]>0&&take[par[v]];take[v]=parentTaken?(in[v]<=out[v]):(par[v]<0?in[v]<=out[v]:1);}long long s=0;for(int v=1;v<=n;++v)if(take[v])s+=w[v];cout<<s<<"\\n";`,
    `int n;cin>>n;vector<long long>w(n+1);for(int i=1;i<=n;++i)cin>>w[i];vector<char>take(n+1,0);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;if(take[a]||take[b])continue;if(w[a]<=w[b])take[a]=1;else take[b]=1;}long long s=0;for(int v=1;v<=n;++v)if(take[v])s+=w[v];cout<<s<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 9); return n + "\n" + line(r.ints(n, 1, 9)) + "\n" + r.tree(n).map((e) => e.join(" ") + "\n").join(""); },
  brute: `int n;cin>>n;vector<long long>w(n);for(auto&x:w)cin>>x;vector<pair<int,int>>e(n-1);for(auto&x:e){cin>>x.first>>x.second;x.first--;x.second--;}long long best=LLONG_MAX;for(int m=0;m<(1<<n);++m){bool ok=true;for(auto&x:e)if(!(m>>x.first&1)&&!(m>>x.second&1))ok=false;if(!ok)continue;long long s=0;for(int i=0;i<n;++i)if(m>>i&1)s+=w[i];best=min(best,s);}if(n==1)best=0;cout<<best<<"\\n";`,
  big: [
    { seed: 1, note: "a long chain of expensive vertices", code: `n = 150000\nreturn "%d\\n" % n + line(r.ints(n, 1, 10**9)) + "\\n" + "\\n".join("%d %d" % e for e in tree_edges(r, n, "path"))` },
  ],
});

P.push({
  id: "C858", judge: "adv-bitset-subset-sum", topic: "advanced-cp", rating: 1800,
  tag: "Bitsets", timeLimitMs: 1000,
  uz: "Katta yig‘indilar uchun qism-to‘plam",
  en: "Subset sums with a bitset",
  statementUz: "n ta buyum bor, i-sining og‘irligi w_i, barcha og‘irliklar yig‘indisi 10^6 dan oshmaydi. q ta so‘rovning har birida x beriladi: buyumlarning biror qism-to‘plami (bo‘sh ham bo‘lishi mumkin) og‘irliklari yig‘indisi aynan x bo‘la oladimi? Har bir buyum ko‘pi bilan bir marta ishlatiladi. Oddiy dinamik dasturlash bu o‘lchamlar uchun sekin.",
  statementEn: "There are n items, item i weighs w_i, and all the weights add up to at most 10^6. Each of q queries gives x: can some subset of the items (possibly empty) weigh exactly x? Every item is used at most once. Plain dynamic programming is slow at these sizes.",
  inputUz: "Birinchi qatorda n va q, ikkinchi qatorda og‘irliklar, uchinchi qatorda q ta so‘rov beriladi.",
  inputEn: "The first line contains n and q, the second the weights, the third the q queries.",
  outputUz: "Har bir so‘rov uchun YES yoki NO ni bitta qatorda bo‘sh joy bilan ajratib chiqaring.",
  outputEn: "Print YES or NO for each query on one line, separated by spaces.",
  constraintList: ["1 ≤ n ≤ 2000", "1 ≤ w_i, the sum of w_i ≤ 10^6", "1 ≤ q ≤ 10^5", "0 ≤ x ≤ 10^6"],
  constraintListUz: ["1 ≤ n ≤ 2000", "1 ≤ w_i, w_i lar yig‘indisi ≤ 10^6", "1 ≤ q ≤ 10^5", "0 ≤ x ≤ 10^6"],
  sampleInputs: ["3 5\n3 5 9\n0 8 7 14 17\n"],
  expect: ["YES YES NO YES YES\n"],
  sampleNotesUz: ["8 = 3 + 5, 14 = 5 + 9, 17 = 3 + 5 + 9. 7 ni hosil qilib bo‘lmaydi. 0 — bo‘sh to‘plam."],
  sampleNotesEn: ["8 = 3 + 5, 14 = 5 + 9, 17 = 3 + 5 + 9. 7 cannot be made. 0 is the empty set."],
  testInputs: ["3 5\n3 5 9\n0 8 7 14 17\n", "1 3\n1000000\n0 1000000 999999\n", "4 4\n2 2 2 2\n6 8 10 3\n", "3 3\n4 6 10\n10 20 5\n", "3 1\n5 4 3\n7\n"],
  sol: `int n,q;cin>>n>>q;static bitset<1000001>b;b[0]=1;for(int i=0;i<n;++i){int w;cin>>w;b|=b<<w;}string out;for(int i=0;i<q;++i){int x;cin>>x;if(i)out+=' ';out+=(b[x]?"YES":"NO");}out+='\\n';cout<<out;`,
  wrongNote: "Shifting the same bitset by w again and again lets an item be used many times; adding the largest items that fit is a greedy guess, not a proof.",
  wrong: [
    `int n,q;cin>>n>>q;static bitset<1000001>b;b[0]=1;for(int i=0;i<n;++i){int w;cin>>w;for(int k=0;k<3;++k)b|=b<<w;}for(int i=0;i<q;++i){int x;cin>>x;cout<<(i?" ":"")<<(b[x]?"YES":"NO");}cout<<"\\n";`,
    `int n,q;cin>>n>>q;vector<int>w(n);for(auto&x:w)cin>>x;sort(w.rbegin(),w.rend());for(int i=0;i<q;++i){int x;cin>>x;long long left=x;for(int v:w)if(v<=left)left-=v;cout<<(i?" ":"")<<(left==0?"YES":"NO");}cout<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 6), q = r.int(1, 6); return n + " " + q + "\n" + line(r.ints(n, 1, 9)) + "\n" + line(r.ints(q, 0, 30)) + "\n"; },
  brute: `int n,q;cin>>n>>q;vector<int>w(n);for(auto&x:w)cin>>x;set<int>s;for(int m=0;m<(1<<n);++m){int t=0;for(int i=0;i<n;++i)if(m>>i&1)t+=w[i];s.insert(t);}for(int i=0;i<q;++i){int x;cin>>x;cout<<(i?" ":"")<<(s.count(x)?"YES":"NO");}cout<<"\\n";`,
  slow: [`int n,q;cin>>n>>q;vector<char>d(1000001,0);d[0]=1;int S=0;for(int i=0;i<n;++i){int w;cin>>w;S+=w;for(int s=S;s>=w;--s)if(d[s-w])d[s]=1;}for(int i=0;i<q;++i){int x;cin>>x;cout<<(i?" ":"")<<(d[x]?"YES":"NO");}cout<<"\\n";`],
  big: [
    { seed: 1, note: "two thousand items adding up to a million: a plain DP takes billions of steps", code: `n = 2000\nw = [r.int(1, 999) for _ in range(n)]\nq = 100000\nreturn "%d %d\\n" % (n, q) + line(w) + "\\n" + line(r.ints(q, 0, 10**6))` },
  ],
});

P.push({
  id: "C859", judge: "graph-prim-dense-mst", topic: "graphs", rating: 1800,
  tag: "Prim's algorithm", timeLimitMs: 2000,
  uz: "Barcha shaharlarni ulash",
  en: "Connecting every town",
  statementUz: "Tekislikda n ta shahar bor, i-shahar butun koordinatali (x_i, y_i) nuqtada. Ikki shaharni to‘g‘ridan-to‘g‘ri kabel bilan ulash narxi ular orasidagi masofaning kvadratiga teng: (x_i − x_j)² + (y_i − y_j)². Barcha shaharlar bir tarmoqqa bog‘lanishi uchun kabellarning eng kichik umumiy narxini toping. Har qanday ikki shaharni ulash mumkin, shuning uchun qirralar juda ko‘p.",
  statementEn: "There are n towns on the plane, town i at the integer point (x_i, y_i). Linking two towns directly with a cable costs the square of the distance between them: (x_i − x_j)² + (y_i − y_j)². Find the smallest total cost of cables that connects all the towns into one network. Any two towns can be linked, so there are a great many possible edges.",
  inputUz: "Birinchi qatorda n beriladi. Keyingi n ta qatorning har birida x_i va y_i keladi.",
  inputEn: "The first line contains n. Each of the next n lines contains x_i and y_i.",
  outputUz: "Yagona sonni chiqaring.",
  outputEn: "Print a single number.",
  constraintList: ["1 ≤ n ≤ 5000", "−10^6 ≤ x_i, y_i ≤ 10^6"],
  constraintListUz: ["1 ≤ n ≤ 5000", "−10^6 ≤ x_i, y_i ≤ 10^6"],
  sampleInputs: ["4\n0 0\n0 2\n2 0\n3 3\n"],
  expect: ["18\n"],
  sampleNotesUz: ["(0, 0) ni (0, 2) va (2, 0) bilan ulaymiz: 4 + 4. (3, 3) ga eng arzoni (0, 2) yoki (2, 0) dan: 9 + 1 = 10. Jami 18."],
  sampleNotesEn: ["Link (0, 0) with (0, 2) and (2, 0): 4 + 4. The cheapest link to (3, 3) is from (0, 2) or (2, 0): 9 + 1 = 10. 18 in all."],
  testInputs: ["4\n0 0\n0 2\n2 0\n3 3\n", "1\n5 5\n", "2\n-1000000 -1000000\n1000000 1000000\n", "3\n0 0\n1 0\n2 0\n", "5\n0 0\n10 0\n0 10\n10 10\n5 5\n"],
  sol: `int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];vector<long long>d(n,LLONG_MAX);vector<char>in(n,0);d[0]=0;long long tot=0;for(int it=0;it<n;++it){int v=-1;for(int i=0;i<n;++i)if(!in[i]&&(v<0||d[i]<d[v]))v=i;in[v]=1;tot+=d[v];for(int i=0;i<n;++i)if(!in[i]){long long dx=x[i]-x[v],dy=y[i]-y[v];long long c=dx*dx+dy*dy;if(c<d[i])d[i]=c;}}cout<<tot<<"\\n";`,
  wrongNote: "Linking every town to its own nearest neighbour can leave separate clusters or pay for the same link twice.",
  wrong: [
    `int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];long long tot=0;for(int i=0;i<n;++i){long long b=LLONG_MAX;for(int j=0;j<n;++j)if(j!=i){long long dx=x[i]-x[j],dy=y[i]-y[j];b=min(b,dx*dx+dy*dy);}if(n>1)tot+=b;}cout<<tot<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 7); let s = n + "\n"; for (let i = 0; i < n; i++) s += r.int(-5, 5) + " " + r.int(-5, 5) + "\n"; return s; },
  brute: `int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];vector<array<long long,3>>e;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){long long dx=x[i]-x[j],dy=y[i]-y[j];e.push_back({dx*dx+dy*dy,(long long)i,(long long)j});}sort(e.begin(),e.end());vector<int>p(n);iota(p.begin(),p.end(),0);function<int(int)>f=[&](int v){return p[v]==v?v:p[v]=f(p[v]);};long long tot=0;for(auto&a:e){int u=f(a[1]),v=f(a[2]);if(u!=v){p[u]=v;tot+=a[0];}}cout<<tot<<"\\n";`,
  slow: [`int n;cin>>n;vector<long long>x(n),y(n);for(int i=0;i<n;++i)cin>>x[i]>>y[i];vector<array<long long,3>>e;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){long long dx=x[i]-x[j],dy=y[i]-y[j];e.push_back({dx*dx+dy*dy,(long long)i,(long long)j});}sort(e.begin(),e.end());vector<int>p(n);iota(p.begin(),p.end(),0);function<int(int)>f=[&](int v){return p[v]==v?v:p[v]=f(p[v]);};long long tot=0;for(auto&a:e){int u=f(a[1]),v=f(a[2]);if(u!=v){p[u]=v;tot+=a[0];}}cout<<tot<<"\\n";`],
  big: [
    { seed: 1, note: "five thousand towns: sorting all twelve million edges is too slow", code: `n = 5000\nreturn "%d\\n" % n + "\\n".join("%d %d" % (r.int(-10**6, 10**6), r.int(-10**6, 10**6)) for _ in range(n))` },
  ],
});

/* ------------------------------------------------------------------ 1900 */
P.push({
  id: "C860", judge: "math-linear-diophantine-nonneg-count", topic: "math", rating: 1900,
  tag: "Extended Euclid", timeLimitMs: 1000,
  uz: "Manfiy bo‘lmagan yechimlar soni",
  en: "Counting non-negative solutions",
  statementUz: "Har bir so‘rovda musbat a, b va manfiy bo‘lmagan c beriladi. a·x + b·y = c tenglamaning x ≥ 0 va y ≥ 0 bo‘lgan butun yechimlari (x, y) nechta? Masalan, 2x + 3y = 12 uchun (6, 0), (3, 2), (0, 4) — 3 ta. Sonlar katta, shuning uchun x ning barcha qiymatlarini sinab ko‘rish sekin.",
  statementEn: "Each query gives positive a, b and a non-negative c. How many integer solutions (x, y) with x ≥ 0 and y ≥ 0 does the equation a·x + b·y = c have? For example, 2x + 3y = 12 has (6, 0), (3, 2), (0, 4) — 3 of them. The numbers are large, so trying every value of x is slow.",
  inputUz: "Birinchi qatorda so‘rovlar soni t beriladi. Keyingi t ta qatorning har birida a, b va c keladi.",
  inputEn: "The first line contains the number of queries t. Each of the next t lines contains a, b and c.",
  outputUz: "Har bir so‘rov uchun alohida qatorda javobni chiqaring.",
  outputEn: "For each query print the answer on its own line.",
  constraintList: ["1 ≤ t ≤ 10^5", "1 ≤ a, b ≤ 10^9", "0 ≤ c ≤ 10^18"],
  constraintListUz: ["1 ≤ t ≤ 10^5", "1 ≤ a, b ≤ 10^9", "0 ≤ c ≤ 10^18"],
  sampleInputs: ["4\n2 3 12\n4 6 7\n5 5 0\n3 7 2\n"],
  expect: ["3\n0\n1\n0\n"],
  sampleNotesUz: ["4x + 6y har doim juft, 7 esa toq — yechim yo‘q. c = 0 da faqat (0, 0). 3x + 7y = 2 ning butun yechimlari bor, lekin manfiy bo‘lmaganlari yo‘q."],
  sampleNotesEn: ["4x + 6y is always even and 7 is odd — no solutions. With c = 0 only (0, 0). 3x + 7y = 2 has integer solutions, but none that are non-negative."],
  testInputs: ["4\n2 3 12\n4 6 7\n5 5 0\n3 7 2\n", "2\n1 1 1000000000000000000\n1000000000 999999999 1000000000000000000\n", "3\n6 10 30\n6 10 31\n7 7 49\n", "2\n1 1000000000 1000000000\n999999937 999999929 1\n"],
  sol: `auto eg=[](long long a,long long b,long long&x,long long&y){long long x0=1,y0=0,x1=0,y1=1;while(b){long long q=a/b;long long t=a-q*b;a=b;b=t;t=x0-q*x1;x0=x1;x1=t;t=y0-q*y1;y0=y1;y1=t;}x=x0;y=y0;return a;};int t;cin>>t;string out;while(t--){long long a,b,c;cin>>a>>b>>c;long long x,y;long long g=eg(a,b,x,y);long long res=0;if(c%g==0){long long A=a/g,B=b/g;__int128 X=(__int128)x*(c/g);__int128 Y=(__int128)y*(c/g);__int128 lo,hi;auto fl=[](__int128 p,__int128 q){__int128 r=p/q;if((p%q!=0)&&((p<0)!=(q<0)))r--;return r;};auto ce=[&](__int128 p,__int128 q){return -fl(-p,q);};lo=ce(-X,B);hi=fl(Y,A);if(hi>=lo)res=(long long)(hi-lo+1);}out+=to_string(res);out+='\\n';}cout<<out;`,
  wrongNote: "Skipping the divisibility check by GCD(a, b) invents solutions that do not exist; counting all x from 0 to c / a ignores whether y comes out whole.",
  wrong: [
    `int t;cin>>t;while(t--){long long a,b,c;cin>>a>>b>>c;long long g=__gcd(a,b);long long A=a/g,B=b/g;(void)A;(void)B;cout<<(c/(a/g*b))+1<<"\\n";}`,
    `int t;cin>>t;while(t--){long long a,b,c;cin>>a>>b>>c;cout<<c/a+1<<"\\n";}`,
  ],
  gen: (r) => tests(r, 5, (r) => r.int(1, 8) + " " + r.int(1, 8) + " " + r.int(0, 40) + "\n"),
  brute: `int t;cin>>t;while(t--){long long a,b,c;cin>>a>>b>>c;long long cnt=0;for(long long x=0;a*x<=c;++x)if((c-a*x)%b==0)cnt++;cout<<cnt<<"\\n";}`,
  big: [
    { seed: 1, note: "a hundred thousand queries with huge right-hand sides", code: `q = ["%d %d %d" % (r.int(1, 10**9), r.int(1, 10**9), r.int(0, 10**18)) for _ in range(100000)]\nreturn "100000\\n" + "\\n".join(q)` },
  ],
});

P.push({
  id: "C861", judge: "dp-matrix-chain-order", topic: "dynamic-programming", rating: 1900,
  tag: "Interval DP", timeLimitMs: 1000,
  uz: "Matritsalarni ko‘paytirish tartibi",
  en: "The order of multiplying matrices",
  statementUz: "n ta matritsani tartib bilan ko‘paytirish kerak: i-matritsaning o‘lchami d_(i−1) × d_i. p × q va q × r matritsalarni ko‘paytirish p · q · r ta amal talab qiladi. Ko‘paytirish assotsiativ, shuning uchun qavslarni istalgancha qo‘yish mumkin (matritsalar tartibi o‘zgarmaydi). Butun ko‘paytmani hisoblash uchun eng kam amallar sonini toping.",
  statementEn: "n matrices have to be multiplied in order: matrix i has size d_(i−1) × d_i. Multiplying a p × q matrix by a q × r matrix takes p · q · r operations. Multiplication is associative, so the brackets can be placed in any way (the order of the matrices stays). Find the smallest number of operations needed to compute the whole product.",
  inputUz: "Birinchi qatorda n, ikkinchi qatorda n + 1 ta son d_0, …, d_n beriladi.",
  inputEn: "The first line contains n, the second the n + 1 numbers d_0, …, d_n.",
  outputUz: "Yagona sonni chiqaring.",
  outputEn: "Print a single number.",
  constraintList: ["1 ≤ n ≤ 300", "1 ≤ d_i ≤ 1000"],
  constraintListUz: ["1 ≤ n ≤ 300", "1 ≤ d_i ≤ 1000"],
  sampleInputs: ["3\n10 30 5 60\n", "1\n5 7\n"],
  expect: ["4500\n", "0\n"],
  sampleNotesUz: ["(A·B)·C: 10 · 30 · 5 + 10 · 5 · 60 = 4500. A·(B·C) esa 30 · 5 · 60 + 10 · 30 · 60 = 27000. Bitta matritsada ko‘paytirish yo‘q."],
  sampleNotesEn: ["(A·B)·C costs 10 · 30 · 5 + 10 · 5 · 60 = 4500, while A·(B·C) costs 30 · 5 · 60 + 10 · 30 · 60 = 27000. A single matrix needs no multiplication."],
  testInputs: ["3\n10 30 5 60\n", "1\n5 7\n", "2\n1000 1000 1000\n", "5\n40 20 30 10 30 20\n", "4\n1 1000 1 1000 1\n"],
  sol: `int n;cin>>n;vector<long long>d(n+1);for(auto&x:d)cin>>x;vector<vector<long long>>f(n,vector<long long>(n,0));for(int len=2;len<=n;++len)for(int i=0;i+len-1<n;++i){int j=i+len-1;long long b=LLONG_MAX;for(int k=i;k<j;++k)b=min(b,f[i][k]+f[k+1][j]+d[i]*d[k+1]*d[j+1]);f[i][j]=b;}cout<<f[0][n-1]<<"\\n";`,
  wrongNote: "Multiplying from left to right is just one bracketing; leaving out the last split point of every range misses some orders.",
  wrong: [
    `int n;cin>>n;vector<long long>d(n+1);for(auto&x:d)cin>>x;long long s=0;for(int i=1;i<n;++i)s+=d[0]*d[i]*d[i+1];cout<<s<<"\\n";`,
    `int n;cin>>n;vector<long long>d(n+1);for(auto&x:d)cin>>x;vector<vector<long long>>f(n,vector<long long>(n,0));for(int len=2;len<=n;++len)for(int i=0;i+len-1<n;++i){int j=i+len-1;long long b=LLONG_MAX;for(int k=i;k<j-1||k==i;++k)b=min(b,f[i][k]+f[k+1][j]+d[i]*d[k+1]*d[j+1]);f[i][j]=b;}cout<<f[0][n-1]<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 6); return n + "\n" + line(r.ints(n + 1, 1, 20)) + "\n"; },
  brute: `int n;cin>>n;vector<long long>d(n+1);for(auto&x:d)cin>>x;function<long long(int,int)>go=[&](int i,int j)->long long{if(i==j)return 0;long long b=LLONG_MAX;for(int k=i;k<j;++k)b=min(b,go(i,k)+go(k+1,j)+d[i]*d[k+1]*d[j+1]);return b;};cout<<go(0,n-1)<<"\\n";`,
  slow: [`int n;cin>>n;vector<long long>d(n+1);for(auto&x:d)cin>>x;function<long long(int,int)>go=[&](int i,int j)->long long{if(i==j)return 0;long long b=LLONG_MAX;for(int k=i;k<j;++k)b=min(b,go(i,k)+go(k+1,j)+d[i]*d[k+1]*d[j+1]);return b;};cout<<go(0,n-1)<<"\\n";`],
  big: [
    { seed: 1, note: "three hundred matrices: trying every bracketing is exponential", code: `return "300\\n" + line(r.ints(301, 1, 1000))` },
  ],
});

P.push({
  id: "C862", judge: "dp-knapsack-small-values", topic: "dynamic-programming", rating: 1900,
  tag: "Knapsack over values", timeLimitMs: 1000,
  uz: "Og‘ir yuklar, kichik qiymatlar",
  en: "Heavy items, small values",
  statementUz: "n ta buyum bor, i-sining og‘irligi w_i va qiymati v_i, har biri ko‘pi bilan bir marta olinadi. Ryukzak W og‘irlikni ko‘taradi. Og‘irliklar juda katta, lekin qiymatlar kichik. Og‘irliklar yig‘indisi W dan oshmaydigan buyumlar to‘plamining eng katta umumiy qiymatini toping. Og‘irlik bo‘yicha jadval tuzish bu yerda imkonsiz.",
  statementEn: "There are n items, item i weighs w_i and is worth v_i, and each can be taken at most once. The knapsack carries W. The weights are huge but the values are small. Find the largest total value of a set of items whose weights add up to at most W. A table indexed by weight is impossible here.",
  inputUz: "Birinchi qatorda n va W beriladi. Keyingi n ta qatorning har birida w_i va v_i keladi.",
  inputEn: "The first line contains n and W. Each of the next n lines contains w_i and v_i.",
  outputUz: "Yagona sonni chiqaring.",
  outputEn: "Print a single number.",
  constraintList: ["1 ≤ n ≤ 100", "1 ≤ W, w_i ≤ 10^9", "1 ≤ v_i ≤ 1000"],
  constraintListUz: ["1 ≤ n ≤ 100", "1 ≤ W, w_i ≤ 10^9", "1 ≤ v_i ≤ 1000"],
  sampleInputs: ["3 8\n3 30\n4 50\n5 60\n", "1 1000000000\n1000000000 10\n"],
  expect: ["90\n", "10\n"],
  sampleNotesUz: ["Birinchi misolda 3 va 5 og‘irlikdagi buyumlar: qiymat 30 + 60 = 90. Ikkinchida yagona buyum aynan sig‘adi."],
  sampleNotesEn: ["In the first example the items of weight 3 and 5 give 30 + 60 = 90. In the second the only item fits exactly."],
  testInputs: ["3 8\n3 30\n4 50\n5 60\n", "1 1000000000\n1000000000 10\n", "1 5\n6 100\n", "4 10\n6 10\n5 7\n5 7\n4 1\n", "5 1000000000\n300000000 500\n300000000 500\n300000000 500\n400000000 999\n600000000 1000\n"],
  sol: `int n;long long W;cin>>n>>W;vector<long long>w(n);vector<int>v(n);int S=0;for(int i=0;i<n;++i){cin>>w[i]>>v[i];S+=v[i];}const long long INF=LLONG_MAX/4;vector<long long>d(S+1,INF);d[0]=0;for(int i=0;i<n;++i)for(int s=S;s>=v[i];--s)if(d[s-v[i]]+w[i]<d[s])d[s]=d[s-v[i]]+w[i];int best=0;for(int s=0;s<=S;++s)if(d[s]<=W)best=s;cout<<best<<"\\n";`,
  wrongNote: "Running the value loop upwards lets an item be taken twice; filling by the best value per unit weight leaves room a better pair would use.",
  wrong: [
    `int n;long long W;cin>>n>>W;vector<long long>w(n);vector<int>v(n);int S=0;for(int i=0;i<n;++i){cin>>w[i]>>v[i];S+=v[i];}const long long INF=LLONG_MAX/4;vector<long long>d(2*S+1,INF);d[0]=0;for(int i=0;i<n;++i)for(int s=v[i];s<=2*S;++s)if(d[s-v[i]]+w[i]<d[s])d[s]=d[s-v[i]]+w[i];int best=0;for(int s=0;s<=2*S;++s)if(d[s]<=W)best=s;cout<<best<<"\\n";`,
    `int n;long long W;cin>>n>>W;vector<long long>w(n);vector<int>v(n);for(int i=0;i<n;++i)cin>>w[i]>>v[i];vector<int>id(n);iota(id.begin(),id.end(),0);sort(id.begin(),id.end(),[&](int a,int b){return (long double)v[a]/w[a]>(long double)v[b]/w[b];});long long left=W;int s=0;for(int i:id)if(w[i]<=left){left-=w[i];s+=v[i];}cout<<s<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 6); let s = n + " " + r.int(1, 30) + "\n"; for (let i = 0; i < n; i++) s += r.int(1, 15) + " " + r.int(1, 20) + "\n"; return s; },
  brute: `int n;long long W;cin>>n>>W;vector<long long>w(n);vector<int>v(n);for(int i=0;i<n;++i)cin>>w[i]>>v[i];int best=0;for(int m=0;m<(1<<n);++m){long long tw=0;int tv=0;for(int i=0;i<n;++i)if(m>>i&1){tw+=w[i];tv+=v[i];}if(tw<=W)best=max(best,tv);}cout<<best<<"\\n";`,
  big: [
    { seed: 1, note: "a hundred heavy items with values up to a thousand", code: `rows = ["%d %d" % (r.int(1, 10**9), r.int(1, 1000)) for _ in range(100)]\nreturn "100 %d\\n" % r.int(10**9 // 2, 10**9) + "\\n".join(rows)` },
  ],
});

P.push({
  id: "C863", judge: "geo-convex-hull-vertices", topic: "geometry", rating: 1900,
  tag: "Convex hull", timeLimitMs: 1000,
  uz: "Qavariq qobiq uchlari",
  en: "The vertices of the convex hull",
  statementUz: "Tekislikda butun koordinatali n ta turli nuqta berilgan. Ularning qavariq qobig‘i — barcha nuqtalarni o‘z ichiga olgan eng kichik qavariq ko‘pburchak. Qobiqning uchlarini soat miliga teskari tartibda, eng pastki (bir nechta bo‘lsa, ulardan eng chapdagi) nuqtadan boshlab chiqaring. Qobiq tomonida yotgan, lekin burchak hosil qilmaydigan nuqtalar uch hisoblanmaydi. Barcha nuqtalar bir chiziqda bo‘lsa, ikki chetki nuqtani chiqaring.",
  statementEn: "On the plane you are given n distinct points with integer coordinates. Their convex hull is the smallest convex polygon containing all of them. Print the vertices of the hull counter-clockwise, starting from the lowest point (the leftmost one if several are lowest). Points lying on a side of the hull without forming a corner are not vertices. If all the points are on one line, print the two extreme points.",
  inputUz: "Birinchi qatorda n beriladi. Keyingi n ta qatorning har birida x va y keladi.",
  inputEn: "The first line contains n. Each of the next n lines contains x and y.",
  outputUz: "Birinchi qatorda uchlar soni k, keyingi k ta qatorda uchlar koordinatalarini chiqaring.",
  outputEn: "Print the number of vertices k on the first line and the k vertices on the next k lines.",
  constraintList: ["1 ≤ n ≤ 2·10^5", "−10^9 ≤ x, y ≤ 10^9", "all points are distinct"],
  constraintListUz: ["1 ≤ n ≤ 2·10^5", "−10^9 ≤ x, y ≤ 10^9", "barcha nuqtalar har xil"],
  sampleInputs: ["6\n0 0\n2 0\n4 0\n2 2\n4 4\n0 4\n", "3\n0 0\n1 1\n2 2\n"],
  expect: ["4\n0 0\n4 0\n4 4\n0 4\n", "2\n0 0\n2 2\n"],
  sampleNotesUz: ["(2, 0) qobiqning pastki tomonida yotadi, lekin burchak emas. (2, 2) qobiq ichida."],
  sampleNotesEn: ["(2, 0) lies on the bottom side of the hull but is not a corner. (2, 2) is inside the hull."],
  testInputs: ["6\n0 0\n2 0\n4 0\n2 2\n4 4\n0 4\n", "3\n0 0\n1 1\n2 2\n", "1\n5 -5\n", "2\n3 3\n1 1\n", "4\n1 0\n0 1\n-1 0\n0 -1\n", "5\n0 0\n-1000000000 1000000000\n1000000000 1000000000\n0 -1000000000\n0 1\n"],
  sol: `int n;cin>>n;vector<pair<long long,long long>>p(n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end());auto cr=[](pair<long long,long long>o,pair<long long,long long>a,pair<long long,long long>b){return (__int128)(a.first-o.first)*(b.second-o.second)-(__int128)(a.second-o.second)*(b.first-o.first);};vector<pair<long long,long long>>h;if(n==1)h=p;else{vector<pair<long long,long long>>st(2*n);int k=0;for(int i=0;i<n;++i){while(k>=2&&cr(st[k-2],st[k-1],p[i])<=0)k--;st[k++]=p[i];}for(int i=n-2,t=k+1;i>=0;--i){while(k>=t&&cr(st[k-2],st[k-1],p[i])<=0)k--;st[k++]=p[i];}st.resize(k-1);h=st;}int s=0;for(size_t i=1;i<h.size();++i)if(h[i].second<h[s].second||(h[i].second==h[s].second&&h[i].first<h[s].first))s=i;cout<<h.size()<<"\\n";for(size_t i=0;i<h.size();++i){auto q=h[(s+i)%h.size()];cout<<q.first<<" "<<q.second<<"\\n";}`,
  wrongNote: "Keeping points that lie on a side counts them as corners; starting from the leftmost point instead of the lowest one begins the list in the wrong place.",
  wrong: [
    `int n;cin>>n;vector<pair<long long,long long>>p(n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end());auto cr=[](pair<long long,long long>o,pair<long long,long long>a,pair<long long,long long>b){return (__int128)(a.first-o.first)*(b.second-o.second)-(__int128)(a.second-o.second)*(b.first-o.first);};vector<pair<long long,long long>>h;if(n==1)h=p;else{vector<pair<long long,long long>>st(2*n);int k=0;for(int i=0;i<n;++i){while(k>=2&&cr(st[k-2],st[k-1],p[i])<0)k--;st[k++]=p[i];}for(int i=n-2,t=k+1;i>=0;--i){while(k>=t&&cr(st[k-2],st[k-1],p[i])<0)k--;st[k++]=p[i];}st.resize(k-1);h=st;}int s=0;for(size_t i=1;i<h.size();++i)if(h[i].second<h[s].second||(h[i].second==h[s].second&&h[i].first<h[s].first))s=i;cout<<h.size()<<"\\n";for(size_t i=0;i<h.size();++i){auto q=h[(s+i)%h.size()];cout<<q.first<<" "<<q.second<<"\\n";}`,
    `int n;cin>>n;vector<pair<long long,long long>>p(n);for(auto&q:p)cin>>q.first>>q.second;sort(p.begin(),p.end());auto cr=[](pair<long long,long long>o,pair<long long,long long>a,pair<long long,long long>b){return (__int128)(a.first-o.first)*(b.second-o.second)-(__int128)(a.second-o.second)*(b.first-o.first);};vector<pair<long long,long long>>h;if(n==1)h=p;else{vector<pair<long long,long long>>st(2*n);int k=0;for(int i=0;i<n;++i){while(k>=2&&cr(st[k-2],st[k-1],p[i])<=0)k--;st[k++]=p[i];}for(int i=n-2,t=k+1;i>=0;--i){while(k>=t&&cr(st[k-2],st[k-1],p[i])<=0)k--;st[k++]=p[i];}st.resize(k-1);h=st;}cout<<h.size()<<"\\n";for(auto&q:h)cout<<q.first<<" "<<q.second<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 8); const seen = new Set(), pts = []; while (pts.length < n) { const a = r.int(-4, 4), b = r.int(-4, 4), k = a + "," + b; if (!seen.has(k)) { seen.add(k); pts.push(a + " " + b); } } return n + "\n" + pts.join("\n") + "\n"; },
  brute: `int n;cin>>n;vector<pair<long long,long long>>p(n);for(auto&q:p)cin>>q.first>>q.second;if(n==1){cout<<1<<"\\n"<<p[0].first<<" "<<p[0].second<<"\\n";return 0;}auto cr=[](pair<long long,long long>o,pair<long long,long long>a,pair<long long,long long>b){return (a.first-o.first)*(b.second-o.second)-(a.second-o.second)*(b.first-o.first);};int s=0;for(int i=1;i<n;++i)if(p[i].second<p[s].second||(p[i].second==p[s].second&&p[i].first<p[s].first))s=i;vector<int>h;int cur=s;do{h.push_back(cur);int nx=-1;for(int i=0;i<n;++i){if(i==cur)continue;if(nx<0){nx=i;continue;}long long c=cr(p[cur],p[nx],p[i]);long long dn=(p[nx].first-p[cur].first)*(p[nx].first-p[cur].first)+(p[nx].second-p[cur].second)*(p[nx].second-p[cur].second);long long di=(p[i].first-p[cur].first)*(p[i].first-p[cur].first)+(p[i].second-p[cur].second)*(p[i].second-p[cur].second);if(c<0||(c==0&&di>dn))nx=i;}cur=nx;if((int)h.size()>n)break;}while(cur!=s);cout<<h.size()<<"\\n";for(int i:h)cout<<p[i].first<<" "<<p[i].second<<"\\n";`,
  big: [
    { seed: 1, note: "a large convex polygon among random points", code: `pts = convex(10000)\nseen = set(pts)\nwhile len(pts) < 150000:\n    q = (r.int(-9000, 9000), r.int(-50000000, 50000000))\n    if q not in seen:\n        seen.add(q)\n        pts.append(q)\nr.shuffle(pts)\nreturn "%d\\n" % len(pts) + "\\n".join("%d %d" % q for q in pts)` },
  ],
});

P.push({
  id: "C864", judge: "geo-count-segment-intersections", topic: "geometry", rating: 1900,
  tag: "Orientation tests", timeLimitMs: 1000,
  uz: "Kesishuvchi kesmalar juftliklari",
  en: "Pairs of crossing segments",
  statementUz: "Tekislikda uchlari butun koordinatali n ta kesma berilgan. Nechta kesmalar juftligi kamida bitta umumiy nuqtaga ega? Kesmalar kesishishi, birining uchi ikkinchisining ustida yotishi yoki ular bir chiziqda ustma-ust tushishi mumkin — bularning hammasi umumiy nuqta hisoblanadi. Kesma bitta nuqtaga aylanib qolishi ham mumkin.",
  statementEn: "On the plane you are given n segments with integer endpoints. How many pairs of segments have at least one common point? Segments may cross, the end of one may lie on the other, or they may overlap along a line — all of these count as common points. A segment may also shrink to a single point.",
  inputUz: "Birinchi qatorda n beriladi. Keyingi n ta qatorning har birida x1, y1, x2, y2 keladi.",
  inputEn: "The first line contains n. Each of the next n lines contains x1, y1, x2, y2.",
  outputUz: "Yagona sonni chiqaring.",
  outputEn: "Print a single number.",
  constraintList: ["1 ≤ n ≤ 2000", "−10^9 ≤ coordinates ≤ 10^9"],
  constraintListUz: ["1 ≤ n ≤ 2000", "−10^9 ≤ koordinatalar ≤ 10^9"],
  sampleInputs: ["4\n0 0 4 4\n0 4 4 0\n5 5 6 6\n2 2 3 1\n", "2\n0 0 2 0\n3 0 4 0\n"],
  expect: ["3\n", "0\n"],
  sampleNotesUz: ["Birinchi ikki kesma (2, 2) da kesishadi; to‘rtinchi kesma ikkalasiga ham (2, 2) uchi orqali tegadi. Uchinchi kesma ikkinchi diagonalning davomida, lekin unga yetmaydi. Ikkinchi misoldagi kesmalar bir chiziqda, lekin bir-biriga tegmaydi."],
  sampleNotesEn: ["The first two segments cross at (2, 2); the fourth touches both through its end (2, 2). The third lies on the extension of the first diagonal but does not reach it. In the second example the segments share a line but do not touch."],
  testInputs: ["4\n0 0 4 4\n0 4 4 0\n5 5 6 6\n2 2 3 1\n", "2\n0 0 2 0\n3 0 4 0\n", "2\n0 0 2 0\n2 0 4 0\n", "2\n1 1 1 1\n0 0 2 2\n", "3\n0 0 1000000000 1000000000\n-1000000000 1000000000 1000000000 -1000000000\n1000000000 999999999 1000000000 -1000000000\n", "3\n0 0 0 0\n0 0 0 0\n1 1 1 1\n"],
  sol: `int n;cin>>n;vector<array<long long,4>>s(n);for(auto&a:s)cin>>a[0]>>a[1]>>a[2]>>a[3];auto cr=[](long long ax,long long ay,long long bx,long long by,long long cx,long long cy){__int128 v=(__int128)(bx-ax)*(cy-ay)-(__int128)(by-ay)*(cx-ax);return (v>0)-(v<0);};auto on=[](long long ax,long long ay,long long bx,long long by,long long px,long long py){return min(ax,bx)<=px&&px<=max(ax,bx)&&min(ay,by)<=py&&py<=max(ay,by);};long long c=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){auto&A=s[i];auto&B=s[j];int d1=cr(A[0],A[1],A[2],A[3],B[0],B[1]),d2=cr(A[0],A[1],A[2],A[3],B[2],B[3]),d3=cr(B[0],B[1],B[2],B[3],A[0],A[1]),d4=cr(B[0],B[1],B[2],B[3],A[2],A[3]);bool hit=false;if(d1*d2<0&&d3*d4<0)hit=true;else if(d1==0&&on(A[0],A[1],A[2],A[3],B[0],B[1]))hit=true;else if(d2==0&&on(A[0],A[1],A[2],A[3],B[2],B[3]))hit=true;else if(d3==0&&on(B[0],B[1],B[2],B[3],A[0],A[1]))hit=true;else if(d4==0&&on(B[0],B[1],B[2],B[3],A[2],A[3]))hit=true;if(hit)c++;}cout<<c<<"\\n";`,
  wrongNote: "Accepting only proper crossings ignores touching ends and overlaps; comparing bounding boxes alone counts segments whose boxes overlap but which never meet.",
  wrong: [
    `int n;cin>>n;vector<array<long long,4>>s(n);for(auto&a:s)cin>>a[0]>>a[1]>>a[2]>>a[3];auto cr=[](long long ax,long long ay,long long bx,long long by,long long cx,long long cy){__int128 v=(__int128)(bx-ax)*(cy-ay)-(__int128)(by-ay)*(cx-ax);return (v>0)-(v<0);};long long c=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){auto&A=s[i];auto&B=s[j];int d1=cr(A[0],A[1],A[2],A[3],B[0],B[1]),d2=cr(A[0],A[1],A[2],A[3],B[2],B[3]),d3=cr(B[0],B[1],B[2],B[3],A[0],A[1]),d4=cr(B[0],B[1],B[2],B[3],A[2],A[3]);if(d1*d2<0&&d3*d4<0)c++;}cout<<c<<"\\n";`,
    `int n;cin>>n;vector<array<long long,4>>s(n);for(auto&a:s)cin>>a[0]>>a[1]>>a[2]>>a[3];long long c=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){auto&A=s[i];auto&B=s[j];if(max(min(A[0],A[2]),min(B[0],B[2]))<=min(max(A[0],A[2]),max(B[0],B[2]))&&max(min(A[1],A[3]),min(B[1],B[3]))<=min(max(A[1],A[3]),max(B[1],B[3])))c++;}cout<<c<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 6); let s = n + "\n"; for (let i = 0; i < n; i++) s += line(r.ints(4, 0, 4)) + "\n"; return s; },
  brute: `int n;cin>>n;vector<array<long long,4>>s(n);for(auto&a:s)cin>>a[0]>>a[1]>>a[2]>>a[3];long long c=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){long long px=s[i][0],py=s[i][1],rx=s[i][2]-px,ry=s[i][3]-py,qx=s[j][0],qy=s[j][1],sx=s[j][2]-qx,sy=s[j][3]-qy;long long d=rx*sy-ry*sx;long long ex=qx-px,ey=qy-py;bool hit=false;if(d!=0){long long tn=ex*sy-ey*sx,un=ex*ry-ey*rx;if(d<0){d=-d;tn=-tn;un=-un;}hit=0<=tn&&tn<=d&&0<=un&&un<=d;}else{if(ex*ry-ey*rx==0){if(rx==0&&ry==0&&sx==0&&sy==0)hit=(ex==0&&ey==0);else{long long ax=px,ay=py,bx=px+rx,by=py+ry,cx=qx,cy=qy,dx=qx+sx,dy=qy+sy;if(rx==0&&ry==0){swap(ax,cx);swap(ay,cy);swap(bx,dx);swap(by,dy);}long long ux=bx-ax,uy=by-ay;long long t1=(cx-ax)*ux+(cy-ay)*uy,t2=(dx-ax)*ux+(dy-ay)*uy,L=ux*ux+uy*uy;if(ux*(cy-ay)-uy*(cx-ax)!=0)hit=false;else hit=!(max(t1,t2)<0||min(t1,t2)>L);}}}if(hit)c++;}cout<<c<<"\\n";`,
  big: [
    { seed: 1, note: "two thousand long segments", code: `return "2000\\n" + "\\n".join(line(r.ints(4, -10**9, 10**9)) for _ in range(2000))` },
  ],
});

export default P;
