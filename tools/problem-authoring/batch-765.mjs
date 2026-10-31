/* Batch 765 — C765–C774 of the hundred added on 2026-10-31, at 1900–2100:
 * cutting a rectangle into squares, a sudoku solver, Bellman–Ford with
 * −∞, counting independent sets, the best root by weighted depth, a 2-D
 * Fenwick tree, the k shortest walks, root-path sums with updates, maximum
 * subarray with updates and offline counting below x. Every task is a
 * well-known problem restated for AlgoYo'l in our own words.
 */
import { line } from "./gen-lib.mjs";

const P = [];

/* Forty sudoku puzzles with 24–30 clues, each with exactly one solution
   (generated once by removing clues from random solved grids while a
   solution counter still found exactly one). Relabelling the digits,
   transposing and permuting bands and rows within a band keep a puzzle
   unique, so gen() can draw endless variants from these. */
const POOL = ["070008000030000802000560030002050000001987020000200003000600004500001768000035000", "000000040060801003000000250000030000720050300800040000210700065090004020006009000", "400005000072040010300900280240007030000000000000300109000000071005080000030250000", "002003010950400000800500300000037400560000100027000000000090080000000006080701020", "840960200000020800050040706000090000078001000594000030080030000000089400600500009", "400000001000009374300000200600500000000030859008900040030002710006145000020070000", "000079005000185020730020000502000000007090500010000000000260000000007004600003709", "090080300050027000800090401000600003000000800009730010000019670703800100000000000", "090500008002000000006000950000928104001040000000700030204001000000009360000030005", "000213900400900200000000010080050000750000002000706030060500007300000040900008305", "090300200008020009000005060000200704040980021000000900100069300000000072070400000", "020000000000005298005970000002003050080000000000600027049000006007040100100006702", "050800000060010039001000000300057004702300001000004070000003500900000300100200040", "020800001000000040950000076205000060600004820001090000089060700000580402000000000", "005000904000091000100002000008000050200000006003000000002030060607200043040560078", "700009000000800400361000070002000006050000304000100090007910000006708000000003049", "640010870000000400000400005000005017050000020100036000910700030203008000800100000", "001000008002500960098300070009001000005086030700090200060000703000000000800000001", "000000000680035000050012030000000500070000000500070861000000700306009150200008304", "040050000530067040006031000800000300000700001090080007009000000061000200200800030", "004070000508090000910000500837400209000500030602030000000052760000700100786009300", "009760050500000000800200403790540030000006900080300004007630800000000000243805601", "005709620021060000006054078080000000100002900050000000390000500062091080000835090", "700000000200300010018004200060000780020087090500000030075890300600400879002000401", "000300008068004301410800090054610009000070000200089000890040003037200060006008000", "097000420100004907008000600600500090743006080980040306060850000050600000000020100", "780000000200030600001006907400500200130070054000040000000204190010068405600100020", "100460000408000053003859004500300000090000760000280300000600070600734000010020430", "539700010001000005020003097100400062000600000060021700090007580005000020004016070", "005090206300260000080735000000000000050906723007000594800500019500300402002000000", "908002501000007040002050809740009000085030000209400750003200080004090060010000090", "000850090004300600090100780507201809030000502600080001480000050000048020056000000", "030070000000030080004500000000005006790300840086000059070092163040001527000700400", "000600078100000340820005100501000703006509000040730005000200000003168900600900800", "000050736030904000500006190064800002800400600791000400000007280010500040000003500", "000005003086003504700400021070090000105702930900500210000000006000630470000000302", "000000902700000800091004000075001008026080010040600573080503027000806090000000084", "007009600005408190290000054018036000003850060000000020100640000600900000059300400", "590000700030005601100070003300019500400000100017056020000040005000500902080600014", "600010200108004000290863000000006030500900120030000009002000481740380600005040000"];
const grid = (p) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => p.slice(i * 9, i * 9 + 9)).join("\n") + "\n";
const sudokus = (ids) => ids.length + "\n" + ids.map((i) => grid(POOL[i])).join("");
const variant = (r) => {
  const p = POOL[r.int(0, POOL.length - 1)];
  const dig = [0, ...r.perm(9)];
  const rows = []; for (const b of r.perm(3)) for (const k of r.perm(3)) rows.push((b - 1) * 3 + (k - 1));
  const t = r.int(0, 1);
  let s = "";
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const ri = rows[i]; const c = t ? p[j * 9 + ri] : p[ri * 9 + j]; s += String(dig[+c]); }
  return s;
};

/* ------------------------------------------------------------------ 1900 */
P.push({
  id: "C765", judge: "dp-rectangle-cutting-squares", topic: "dynamic-programming", rating: 1900,
  tag: "Interval DP", timeLimitMs: 2000,
  uz: "To‘rtburchakni kvadratlarga kesish",
  en: "Cutting a rectangle into squares",
  statementUz: "a × b o‘lchamli to‘rtburchak qog‘oz bor. Bitta kesishda istalgan bo‘lakni butun koordinatali to‘g‘ri chiziq bo‘ylab (tomonlariga parallel ravishda, bir chetidan ikkinchi chetigacha) ikki to‘rtburchakka kesish mumkin. Barcha bo‘laklar kvadrat bo‘lishi uchun eng kamida nechta kesish kerak? Kesishlar natijasida bo‘laklar butun tomonli bo‘lib qoladi.",
  statementEn: "There is a rectangular sheet of size a × b. In one cut you may split any piece into two rectangles along a straight line at an integer coordinate (parallel to its sides, from one edge to the opposite one). What is the smallest number of cuts after which every piece is a square? All pieces keep integer side lengths throughout.",
  inputUz: "Yagona qatorda a va b beriladi.",
  inputEn: "The only line contains a and b.",
  outputUz: "Yagona sonni — eng kam kesishlar sonini chiqaring.",
  outputEn: "Print a single number — the smallest number of cuts.",
  constraintList: ["1 ≤ a, b ≤ 300"],
  constraintListUz: ["1 ≤ a, b ≤ 300"],
  sampleInputs: ["3 5\n", "6 5\n"],
  expect: ["3\n", "4\n"],
  sampleNotesUz: ["3 × 5 dan 3 × 3 ni kesamiz, qolgan 3 × 2 dan 2 × 2 ni, qolgan 1 × 2 ni ikkita 1 × 1 ga — 3 ta kesish. 6 × 5 da har safar eng katta kvadratni kesib olish 5 ta kesish talab qiladi. Undan yaxshiroq: 6 × 3 va 6 × 2 ga bo‘lamiz; birinchisidan yana bitta kesish bilan ikkita 3 × 3, ikkinchisidan yana ikkita kesish bilan uchta 2 × 2 chiqadi — jami 4 ta."],
  sampleNotesEn: ["From 3 × 5 cut off a 3 × 3, from the remaining 3 × 2 a 2 × 2, and split the last 1 × 2 into two squares — 3 cuts. For 6 × 5, always cutting off the largest square takes 5 cuts. Better: split it into 6 × 3 and 6 × 2; one more cut turns the first into two 3 × 3 squares and two more turn the second into three 2 × 2 squares — 4 cuts in all."],
  testInputs: ["3 5\n", "6 5\n", "1 1\n", "1 300\n", "300 300\n", "13 11\n", "300 299\n", "100 37\n", "5 6\n"],
  sol: `int a,b;cin>>a>>b;vector<vector<int>>d(a+1,vector<int>(b+1,0));for(int i=1;i<=a;++i)for(int j=1;j<=b;++j){if(i==j){d[i][j]=0;continue;}int best=INT_MAX;for(int k=1;k<i;++k)best=min(best,d[k][j]+d[i-k][j]+1);for(int k=1;k<j;++k)best=min(best,d[i][k]+d[i][j-k]+1);d[i][j]=best;}cout<<d[a][b]<<"\\n";`,
  wrongNote: "Always cutting off the largest square is Euclid's algorithm, and it is not optimal for shapes such as 6 × 5; cutting only across the longer side misses plans that split the shorter one.",
  wrong: [
    `long long a,b;cin>>a>>b;long long c=0;while(a!=b){if(a>b)swap(a,b);b-=a;c++;}cout<<c<<"\\n";`,
    `int a,b;cin>>a>>b;vector<vector<int>>d(a+1,vector<int>(b+1,0));for(int i=1;i<=a;++i)for(int j=1;j<=b;++j){if(i==j){d[i][j]=0;continue;}int best=INT_MAX;if(i>j){for(int k=1;k<i;++k)best=min(best,d[k][j]+d[i-k][j]+1);}else{for(int k=1;k<j;++k)best=min(best,d[i][k]+d[i][j-k]+1);}d[i][j]=best;}cout<<d[a][b]<<"\\n";`,
  ],
  gen: (r) => r.int(1, 14) + " " + r.int(1, 14) + "\n",
  brute: `int a,b;cin>>a>>b;map<pair<int,int>,int>memo;function<int(int,int)>go=[&](int x,int y)->int{if(x==y)return 0;if(x>y)swap(x,y);auto key=make_pair(x,y);if(memo.count(key))return memo[key];int best=INT_MAX;for(int k=1;k<x;++k)best=min(best,go(k,y)+go(x-k,y)+1);for(int k=1;k<y;++k)best=min(best,go(x,k)+go(x,y-k)+1);return memo[key]=best;};cout<<go(a,b)<<"\\n";`,
  slow: [`int a,b;cin>>a>>b;function<int(int,int)>go=[&](int x,int y)->int{if(x==y)return 0;int best=INT_MAX;for(int k=1;k<x;++k)best=min(best,go(k,y)+go(x-k,y)+1);for(int k=1;k<y;++k)best=min(best,go(x,k)+go(x,y-k)+1);return best;};cout<<go(a,b)<<"\\n";`],
  big: [
    { seed: 1, note: "the largest sheet: plain recursion is exponential", code: `return "300 299"` },
  ],
});

P.push({
  id: "C766", judge: "bt-sudoku-solver", topic: "backtracking", rating: 1900,
  tag: "Backtracking with pruning", timeLimitMs: 1000,
  uz: "Sudoku yechuvchi",
  en: "A sudoku solver",
  statementUz: "9 × 9 sudoku maydoni berilgan, bo‘sh kataklarda 0 turibdi. Bo‘sh kataklarni 1 dan 9 gacha raqamlar bilan shunday to‘ldiringki, har bir qatorda, har bir ustunda va har bir 3 × 3 blokda 1 dan 9 gacha barcha raqamlar aynan bir martadan uchrasin. Har bir maydonning yechimi mavjud va yagona ekani kafolatlanadi. Barcha maydonlarni yeching.",
  statementEn: "You are given a 9 × 9 sudoku field with 0 in the empty cells. Fill the empty cells with digits from 1 to 9 so that every row, every column and every 3 × 3 block contains each digit from 1 to 9 exactly once. Every field is guaranteed to have exactly one solution. Solve all the fields.",
  inputUz: "Birinchi qatorda maydonlar soni t beriladi. Har bir maydon 9 ta qatordan iborat, har birida bo‘sh joysiz 9 ta raqam.",
  inputEn: "The first line contains the number of fields t. Each field takes 9 lines of 9 digits without spaces.",
  outputUz: "Har bir maydonning yechimini 9 ta qatorda, maydonlarni berilgan tartibda chiqaring.",
  outputEn: "Print the solution of every field in 9 lines, the fields in the given order.",
  constraintList: ["1 ≤ t ≤ 20", "every field has exactly one solution"],
  constraintListUz: ["1 ≤ t ≤ 20", "har bir maydonning yechimi aynan bitta"],
  sampleInputs: [sudokus([39])],
  sampleNotesUz: ["Maydonda 30 ta raqam berilgan; qolgan 51 tasi bir qiymatli tiklanadi."],
  sampleNotesEn: ["The field gives 30 digits; the other 51 are determined uniquely."],
  testInputs: [sudokus([39]), sudokus([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]), sudokus([10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29]), sudokus([30, 31, 32, 33, 34, 35, 36, 37, 38])],
  sol: `int t;cin>>t;while(t--){int g[81];for(int r=0;r<9;++r){string s;cin>>s;for(int c=0;c<9;++c)g[r*9+c]=s[c]-'0';}int R[9]={0},C[9]={0},B[9]={0};for(int i=0;i<81;++i)if(g[i]){int m=1<<g[i];R[i/9]|=m;C[i%9]|=m;B[i/27*3+i%9/3]|=m;}function<bool()>go=[&]()->bool{int best=-1,bc=10,bm=0;for(int i=0;i<81;++i)if(!g[i]){int m=~(R[i/9]|C[i%9]|B[i/27*3+i%9/3])&0x3FE;int c=__builtin_popcount(m);if(c<bc){bc=c;best=i;bm=m;if(c<=1)break;}}if(best<0)return true;if(bc==0)return false;for(int v=1;v<=9;++v)if(bm>>v&1){int m=1<<v,i=best;g[i]=v;R[i/9]|=m;C[i%9]|=m;B[i/27*3+i%9/3]|=m;if(go())return true;g[i]=0;R[i/9]^=m;C[i%9]^=m;B[i/27*3+i%9/3]^=m;}return false;};go();for(int r=0;r<9;++r){for(int c=0;c<9;++c)cout<<g[r*9+c];cout<<"\\n";}}`,
  wrongNote: "Filling only the cells that have a single candidate gets stuck on puzzles that need a guess; forgetting the 3 × 3 blocks accepts fillings that are not sudokus.",
  wrong: [
    `int t;cin>>t;while(t--){int g[81];for(int r=0;r<9;++r){string s;cin>>s;for(int c=0;c<9;++c)g[r*9+c]=s[c]-'0';}bool ch=true;while(ch){ch=false;for(int i=0;i<81;++i)if(!g[i]){int m=0x3FE;for(int k=0;k<9;++k){m&=~(1<<g[i/9*9+k]);m&=~(1<<g[k*9+i%9]);}int br=i/27*3,bc=i%9/3*3;for(int a=0;a<3;++a)for(int b=0;b<3;++b)m&=~(1<<g[(br+a)*9+bc+b]);if(__builtin_popcount(m)==1){g[i]=__builtin_ctz(m);ch=true;}}}for(int r=0;r<9;++r){for(int c=0;c<9;++c)cout<<g[r*9+c];cout<<"\\n";}}`,
    `int t;cin>>t;while(t--){int g[81];for(int r=0;r<9;++r){string s;cin>>s;for(int c=0;c<9;++c)g[r*9+c]=s[c]-'0';}int R[9]={0},C[9]={0};for(int i=0;i<81;++i)if(g[i]){int m=1<<g[i];R[i/9]|=m;C[i%9]|=m;}function<bool(int)>go=[&](int i)->bool{if(i==81)return true;if(g[i])return go(i+1);int m=~(R[i/9]|C[i%9])&0x3FE;for(int v=1;v<=9;++v)if(m>>v&1){int b=1<<v;g[i]=v;R[i/9]|=b;C[i%9]|=b;if(go(i+1))return true;g[i]=0;R[i/9]^=b;C[i%9]^=b;}return false;};go(0);for(int r=0;r<9;++r){for(int c=0;c<9;++c)cout<<g[r*9+c];cout<<"\\n";}}`,
  ],
  gen: (r) => { const k = r.int(1, 2); const ps = []; for (let i = 0; i < k; i++) ps.push(variant(r)); return k + "\n" + ps.map(grid).join(""); },
  brute: `int t;cin>>t;while(t--){int g[81];for(int r=0;r<9;++r){string s;cin>>s;for(int c=0;c<9;++c)g[r*9+c]=s[c]-'0';}int R[9]={0},C[9]={0},B[9]={0};for(int i=0;i<81;++i)if(g[i]){int m=1<<g[i];R[i/9]|=m;C[i%9]|=m;B[i/27*3+i%9/3]|=m;}function<bool(int)>go=[&](int i)->bool{if(i==81)return true;if(g[i])return go(i+1);for(int v=1;v<=9;++v){int m=1<<v,b=i/27*3+i%9/3;if((R[i/9]|C[i%9]|B[b])&m)continue;g[i]=v;R[i/9]|=m;C[i%9]|=m;B[b]|=m;if(go(i+1))return true;g[i]=0;R[i/9]^=m;C[i%9]^=m;B[b]^=m;}return false;};go(0);for(int r=0;r<9;++r){for(int c=0;c<9;++c)cout<<g[r*9+c];cout<<"\\n";}}`,
});

/* ------------------------------------------------------------------ 2000 */
P.push({
  id: "C767", judge: "graph-bellman-with-minus-inf", topic: "graphs", rating: 2000,
  tag: "Bellman–Ford", timeLimitMs: 2000,
  uz: "Manfiy sikllar bilan eng qisqa yo‘llar",
  en: "Shortest paths with negative cycles",
  statementUz: "n ta uch va m ta yo‘naltirilgan qirradan iborat graf berilgan; qirra og‘irliklari manfiy ham bo‘lishi mumkin. Har bir v uch uchun 1-uchdan v gacha bo‘lgan eng qisqa yo‘l uzunligini toping. Agar v ga 1 dan yetib bo‘lmasa, INF chiqaring. Agar 1 dan v gacha bo‘lgan yo‘l manfiy sikl orqali o‘tib, istalgancha kichik bo‘la olsa, −INF chiqaring. Yo‘l uchlar va qirralar takrorlanishiga ruxsat beradi.",
  statementEn: "You are given a graph of n vertices and m directed edges; edge weights may be negative. For every vertex v find the length of the shortest path from vertex 1 to v. If v cannot be reached from 1, print INF. If a path from 1 to v can pass through a negative cycle and so become as short as you like, print -INF. Paths may repeat vertices and edges.",
  inputUz: "Birinchi qatorda n va m beriladi. Keyingi m ta qatorning har birida qirra: a, b va og‘irlik w (a dan b ga).",
  inputEn: "The first line contains n and m. Each of the next m lines describes an edge: a, b and its weight w (from a to b).",
  outputUz: "n ta qatorda har bir uch uchun javobni chiqaring.",
  outputEn: "Print the answer for every vertex on n lines.",
  constraintList: ["1 ≤ n ≤ 2500", "0 ≤ m ≤ 5000", "1 ≤ a, b ≤ n", "−10^9 ≤ w ≤ 10^9"],
  constraintListUz: ["1 ≤ n ≤ 2500", "0 ≤ m ≤ 5000", "1 ≤ a, b ≤ n", "−10^9 ≤ w ≤ 10^9"],
  sampleInputs: ["6 7\n1 2 4\n2 3 -2\n3 2 3\n3 4 5\n1 5 1\n5 6 -2\n6 5 1\n", "4 3\n1 2 5\n3 4 -1\n4 3 -1\n"],
  expect: ["0\n4\n2\n7\n-INF\n-INF\n", "0\n5\nINF\nINF\n"],
  sampleNotesUz: ["Birinchi misolda 5 → 6 → 5 siklining uzunligi −1: uni istalgancha aylanib, 5 va 6 gacha yo‘lni cheksiz qisqartirish mumkin. 2 → 3 → 2 sikl esa musbat (+1), u yo‘llarni qisqartirmaydi. Ikkinchi misolda manfiy sikl bor, lekin unga 1 dan yetib bo‘lmaydi."],
  sampleNotesEn: ["In the first example the cycle 5 → 6 → 5 has length −1: going round it again and again makes the way to 5 and 6 as short as you like. The cycle 2 → 3 → 2 is positive (+1) and shortens nothing. In the second example there is a negative cycle, but it cannot be reached from 1."],
  testInputs: ["6 7\n1 2 4\n2 3 -2\n3 2 3\n3 4 5\n1 5 1\n5 6 -2\n6 5 1\n", "6 7\n1 2 4\n2 3 -2\n3 2 1\n3 4 5\n1 5 1\n5 5 0\n4 6 -10\n", "4 3\n1 2 5\n3 4 -1\n4 3 -1\n", "1 0\n", "3 3\n1 2 -1000000000\n2 3 -1000000000\n3 1 1000000000\n", "5 6\n1 2 1\n2 3 1\n3 2 -3\n3 4 1\n5 4 1\n1 5 2\n", "3 2\n1 1 -1\n2 3 5\n"],
  sol: `int n,m;cin>>n>>m;vector<array<long long,3>>e(m);for(auto&x:e)cin>>x[0]>>x[1]>>x[2];const long long INF=LLONG_MAX/4;vector<long long>d(n+1,INF);d[1]=0;for(int it=0;it<n-1;++it){bool ch=false;for(auto&x:e)if(d[x[0]]<INF&&d[x[0]]+x[2]<d[x[1]]){d[x[1]]=d[x[0]]+x[2];ch=true;}if(!ch)break;}vector<bool>neg(n+1,false);vector<int>q;for(auto&x:e)if(d[x[0]]<INF&&d[x[0]]+x[2]<d[x[1]]&&!neg[x[1]]){neg[x[1]]=true;q.push_back(x[1]);}vector<vector<int>>g(n+1);for(auto&x:e)g[x[0]].push_back(x[1]);for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(!neg[u]){neg[u]=true;q.push_back(u);}for(int v=1;v<=n;++v){if(neg[v])cout<<"-INF\\n";else if(d[v]>=INF)cout<<"INF\\n";else cout<<d[v]<<"\\n";}`,
  wrongNote: "Marking only the vertices that still relax after n − 1 rounds forgets everything reachable from them; relaxing from vertices still at infinity lets an unreachable negative cycle leak into the answer.",
  wrong: [
    `int n,m;cin>>n>>m;vector<array<long long,3>>e(m);for(auto&x:e)cin>>x[0]>>x[1]>>x[2];const long long INF=LLONG_MAX/4;vector<long long>d(n+1,INF);d[1]=0;for(int it=0;it<n-1;++it)for(auto&x:e)if(d[x[0]]<INF&&d[x[0]]+x[2]<d[x[1]])d[x[1]]=d[x[0]]+x[2];vector<bool>neg(n+1,false);for(auto&x:e)if(d[x[0]]<INF&&d[x[0]]+x[2]<d[x[1]])neg[x[1]]=true;for(int v=1;v<=n;++v){if(neg[v])cout<<"-INF\\n";else if(d[v]>=INF)cout<<"INF\\n";else cout<<d[v]<<"\\n";}`,
    `int n,m;cin>>n>>m;vector<array<long long,3>>e(m);for(auto&x:e)cin>>x[0]>>x[1]>>x[2];const long long INF=LLONG_MAX/4;vector<long long>d(n+1,INF);d[1]=0;for(int it=0;it<n-1;++it)for(auto&x:e)if(d[x[0]]+x[2]<d[x[1]])d[x[1]]=d[x[0]]+x[2];vector<bool>neg(n+1,false);vector<int>q;for(auto&x:e)if(d[x[0]]+x[2]<d[x[1]]&&!neg[x[1]]){neg[x[1]]=true;q.push_back(x[1]);}vector<vector<int>>g(n+1);for(auto&x:e)g[x[0]].push_back(x[1]);for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(!neg[u]){neg[u]=true;q.push_back(u);}for(int v=1;v<=n;++v){if(neg[v])cout<<"-INF\\n";else if(d[v]>=INF/2)cout<<"INF\\n";else cout<<d[v]<<"\\n";}`,
  ],
  gen: (r) => { const n = r.int(1, 6), m = r.int(0, 9); let s = n + " " + m + "\n"; for (let i = 0; i < m; i++) s += r.int(1, n) + " " + r.int(1, n) + " " + r.int(-4, 6) + "\n"; return s; },
  brute: `int n,m;cin>>n>>m;const long long INF=LLONG_MAX/4;vector<vector<long long>>d(n+1,vector<long long>(n+1,INF));for(int i=1;i<=n;++i)d[i][i]=0;for(int i=0;i<m;++i){long long a,b,w;cin>>a>>b>>w;d[a][b]=min(d[a][b],w);}for(int k=1;k<=n;++k)for(int i=1;i<=n;++i)for(int j=1;j<=n;++j)if(d[i][k]<INF&&d[k][j]<INF)d[i][j]=min(d[i][j],d[i][k]+d[k][j]);for(int v=1;v<=n;++v){bool neg=false;for(int k=1;k<=n;++k)if(d[1][k]<INF&&d[k][k]<0&&d[k][v]<INF)neg=true;if(neg)cout<<"-INF\\n";else if(d[1][v]>=INF)cout<<"INF\\n";else cout<<d[1][v]<<"\\n";}`,
  big: [
    { seed: 1, note: "a long chain of negative edges with a cycle far down it", code: `n, m = 2500, 5000\ne = ["%d %d %d" % (i, i + 1, -r.int(1, 10**9)) for i in range(1, n)]\ne.append("%d %d %d" % (2400, 2300, 10**9))\nwhile len(e) < m:\n    a = r.int(1, n)\n    b = r.int(a, n)\n    e.append("%d %d %d" % (a, b, r.int(-10**9, 10**9)))\nr.shuffle(e)\nreturn "%d %d\\n" % (n, m) + "\\n".join(e)` },
    { seed: 2, note: "a dense random graph whose distances settle slowly", code: `n, m = 2500, 5000\ne = []\norder = [1] + r.shuffle(list(range(2, n + 1)))\nfor i in range(n - 1):\n    e.append("%d %d %d" % (order[i], order[i + 1], r.int(-5, 5)))\nwhile len(e) < m:\n    e.append("%d %d %d" % (r.int(1, n), r.int(1, n), r.int(0, 10**9)))\nreturn "%d %d\\n" % (n, m) + "\\n".join(e)` },
  ],
});

P.push({
  id: "C768", judge: "tree-count-independent-sets", topic: "trees", rating: 2000,
  tag: "Tree DP", timeLimitMs: 2000,
  uz: "Daraxtdagi mustaqil to‘plamlar",
  en: "Independent sets in a tree",
  statementUz: "n ta uchdan iborat daraxt berilgan. Uchlar to‘plami mustaqil deyiladi, agar undagi hech bir ikki uch qirra bilan tutashmagan bo‘lsa. Bo‘sh to‘plam ham mustaqil hisoblanadi. Daraxtdagi barcha mustaqil to‘plamlar sonini toping va uni 10^9 + 7 ga bo‘lgandagi qoldiqni chiqaring. Daraxt juda chuqur bo‘lishi mumkin, shuning uchun chuqur rekursiyadan ehtiyot bo‘ling.",
  statementEn: "You are given a tree of n vertices. A set of vertices is independent if no two of its vertices are joined by an edge. The empty set is independent too. Find the number of all independent sets of the tree and print it modulo 10^9 + 7. The tree can be very deep, so beware of deep recursion.",
  inputUz: "Birinchi qatorda n beriladi. Keyingi n − 1 ta qatorning har birida qirra — ikki uch raqami keladi.",
  inputEn: "The first line contains n. Each of the next n − 1 lines contains an edge — two vertex numbers.",
  outputUz: "Yagona sonni — javobni chiqaring.",
  outputEn: "Print a single number — the answer.",
  constraintList: ["1 ≤ n ≤ 2·10^5", "the edges form a tree"],
  constraintListUz: ["1 ≤ n ≤ 2·10^5", "qirralar daraxt hosil qiladi"],
  sampleInputs: ["3\n1 2\n2 3\n", "4\n1 2\n1 3\n1 4\n"],
  expect: ["5\n", "9\n"],
  sampleNotesUz: ["Zanjirda: ∅, {1}, {2}, {3}, {1, 3}. Yulduzda markaz yolg‘iz o‘zi yoki uchta bargning istalgan qism-to‘plami: 1 + 8 = 9."],
  sampleNotesEn: ["On the chain: ∅, {1}, {2}, {3}, {1, 3}. On the star: the centre on its own, or any subset of the three leaves: 1 + 8 = 9."],
  testInputs: ["3\n1 2\n2 3\n", "4\n1 2\n1 3\n1 4\n", "1\n", "2\n2 1\n", "7\n1 2\n1 3\n2 4\n2 5\n3 6\n3 7\n", "10\n1 2\n2 3\n3 4\n4 5\n5 6\n6 7\n7 8\n8 9\n9 10\n"],
  sol: `const long long M=1000000007;int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<long long>in(n+1,1),out(n+1,1);for(int i=n-1;i>=0;--i){int v=q[i];if(par[v]>0){int p=par[v];in[p]=in[p]*out[v]%M;out[p]=out[p]*((in[v]+out[v])%M)%M;}}cout<<(in[1]+out[1])%M<<"\\n";`,
  wrongNote: "Leaving out the empty set answers one less; letting a chosen vertex keep chosen children counts every subset, 2^n.",
  wrong: [
    `const long long M=1000000007;int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<long long>in(n+1,1),out(n+1,1);for(int i=n-1;i>=0;--i){int v=q[i];if(par[v]>0){int p=par[v];in[p]=in[p]*out[v]%M;out[p]=out[p]*((in[v]+out[v])%M)%M;}}cout<<(in[1]+out[1]-1+M)%M<<"\\n";`,
    `const long long M=1000000007;int n;cin>>n;vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),q{1};par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];q.push_back(u);}vector<long long>in(n+1,1),out(n+1,1);for(int i=n-1;i>=0;--i){int v=q[i];if(par[v]>0){int p=par[v];in[p]=in[p]*((in[v]+out[v])%M)%M;out[p]=out[p]*((in[v]+out[v])%M)%M;}}cout<<(in[1]+out[1])%M<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 11); return n + "\n" + r.tree(n).map((e) => e.join(" ") + "\n").join(""); },
  brute: `int n;cin>>n;vector<pair<int,int>>e;for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;e.push_back(make_pair(a-1,b-1));}long long c=0;for(int m=0;m<(1<<n);++m){bool ok=true;for(auto&x:e)if((m>>x.first&1)&&(m>>x.second&1))ok=false;if(ok)c++;}cout<<c%1000000007<<"\\n";`,
  big: [
    { seed: 1, note: "a long chain: recursion this deep overflows the stack", code: `n = 200000\nreturn "%d\\n" % n + "\\n".join("%d %d" % e for e in tree_edges(r, n, "path"))` },
    { seed: 2, note: "a random tree", code: `n = 200000\nreturn "%d\\n" % n + "\\n".join("%d %d" % e for e in tree_edges(r, n))` },
  ],
});

P.push({
  id: "C769", judge: "tree-best-root-weighted-depth", topic: "trees", rating: 2000,
  tag: "Rerooting", timeLimitMs: 2000,
  uz: "Eng qimmat ildiz",
  en: "The most valuable root",
  statementUz: "n ta uchdan iborat daraxt berilgan, v uchda a_v soni yozilgan. Agar r uchni ildiz qilib tanlasak, daraxtning qiymati Σ dist(r, v) · a_v ga teng, bu yerda dist(r, v) — r va v orasidagi qirralar soni, yig‘indi barcha v bo‘yicha olinadi. Ildizni shunday tanlangki, qiymat eng katta bo‘lsin, va shu eng katta qiymatni chiqaring.",
  statementEn: "You are given a tree of n vertices, and vertex v holds the number a_v. If vertex r is chosen as the root, the value of the tree is Σ dist(r, v) · a_v, where dist(r, v) is the number of edges between r and v and the sum runs over all v. Choose the root so that the value is as large as possible, and print that largest value.",
  inputUz: "Birinchi qatorda n, ikkinchi qatorda a_1, …, a_n beriladi. Keyingi n − 1 ta qatorning har birida qirra keladi.",
  inputEn: "The first line contains n, the second a_1, …, a_n. Each of the next n − 1 lines contains an edge.",
  outputUz: "Yagona sonni — eng katta qiymatni chiqaring.",
  outputEn: "Print a single number — the largest value.",
  constraintList: ["1 ≤ n ≤ 2·10^5", "1 ≤ a_v ≤ 2·10^5", "the edges form a tree"],
  constraintListUz: ["1 ≤ n ≤ 2·10^5", "1 ≤ a_v ≤ 2·10^5", "qirralar daraxt hosil qiladi"],
  sampleInputs: ["8\n9 4 1 7 10 1 6 5\n1 2\n2 3\n1 4\n1 5\n5 6\n5 7\n5 8\n", "1\n1337\n"],
  expect: ["121\n", "0\n"],
  sampleNotesUz: ["3-uch ildiz bo‘lganda: 9 · 2 + 4 · 1 + 1 · 0 + 7 · 3 + 10 · 3 + 1 · 4 + 6 · 4 + 5 · 4 = 121. Bitta uchli daraxtda barcha masofalar 0."],
  sampleNotesEn: ["With vertex 3 as the root: 9 · 2 + 4 · 1 + 1 · 0 + 7 · 3 + 10 · 3 + 1 · 4 + 6 · 4 + 5 · 4 = 121. In a tree of one vertex every distance is 0."],
  testInputs: ["8\n9 4 1 7 10 1 6 5\n1 2\n2 3\n1 4\n1 5\n5 6\n5 7\n5 8\n", "1\n1337\n", "2\n5 7\n1 2\n", "5\n1 1 1 1 100\n1 2\n2 3\n3 4\n4 5\n", "6\n200000 200000 200000 200000 200000 200000\n1 2\n1 3\n1 4\n4 5\n4 6\n"],
  sol: `int n;cin>>n;vector<long long>a(n+1);long long tot=0;for(int i=1;i<=n;++i){cin>>a[i];tot+=a[i];}vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int x,y;cin>>x>>y;g[x].push_back(y);g[y].push_back(x);}vector<int>par(n+1,0),q{1},dep(n+1,0);par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];dep[u]=dep[q[i]]+1;q.push_back(u);}vector<long long>sub(n+1,0);long long S=0;for(int v=1;v<=n;++v)S+=dep[v]*a[v];for(int i=n-1;i>=0;--i){int v=q[i];sub[v]+=a[v];if(par[v]>0)sub[par[v]]+=sub[v];}vector<long long>val(n+1,0);val[1]=S;long long best=S;for(size_t i=1;i<q.size();++i){int v=q[i];val[v]=val[par[v]]+tot-2*sub[v];best=max(best,val[v]);}cout<<best<<"\\n";`,
  wrongNote: "Only trying vertex 1 as the root misses better roots at the far ends; moving the root with the sign of the update flipped walks towards smaller values.",
  wrong: [
    `int n;cin>>n;vector<long long>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int x,y;cin>>x>>y;g[x].push_back(y);g[y].push_back(x);}vector<int>par(n+1,0),q{1},dep(n+1,0);par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];dep[u]=dep[q[i]]+1;q.push_back(u);}long long S=0;for(int v=1;v<=n;++v)S+=dep[v]*a[v];cout<<S<<"\\n";`,
    `int n;cin>>n;vector<long long>a(n+1);long long tot=0;for(int i=1;i<=n;++i){cin>>a[i];tot+=a[i];}vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int x,y;cin>>x>>y;g[x].push_back(y);g[y].push_back(x);}vector<int>par(n+1,0),q{1},dep(n+1,0);par[1]=-1;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(u!=par[q[i]]){par[u]=q[i];dep[u]=dep[q[i]]+1;q.push_back(u);}vector<long long>sub(n+1,0);long long S=0;for(int v=1;v<=n;++v)S+=dep[v]*a[v];for(int i=n-1;i>=0;--i){int v=q[i];sub[v]+=a[v];if(par[v]>0)sub[par[v]]+=sub[v];}vector<long long>val(n+1,0);val[1]=S;long long best=S;for(size_t i=1;i<q.size();++i){int v=q[i];val[v]=val[par[v]]-tot+2*sub[v];best=max(best,val[v]);}cout<<best<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 8); return n + "\n" + line(r.ints(n, 1, 9)) + "\n" + r.tree(n).map((e) => e.join(" ") + "\n").join(""); },
  brute: `int n;cin>>n;vector<long long>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int x,y;cin>>x>>y;g[x].push_back(y);g[y].push_back(x);}long long best=0;for(int r=1;r<=n;++r){vector<int>d(n+1,-1),q{r};d[r]=0;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(d[u]<0){d[u]=d[q[i]]+1;q.push_back(u);}long long s=0;for(int v=1;v<=n;++v)s+=d[v]*a[v];best=max(best,s);}cout<<best<<"\\n";`,
  slow: [`int n;cin>>n;vector<long long>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int x,y;cin>>x>>y;g[x].push_back(y);g[y].push_back(x);}long long best=0;for(int r=1;r<=n;++r){vector<int>d(n+1,-1),q{r};d[r]=0;for(size_t i=0;i<q.size();++i)for(int u:g[q[i]])if(d[u]<0){d[u]=d[q[i]]+1;q.push_back(u);}long long s=0;for(int v=1;v<=n;++v)s+=d[v]*a[v];best=max(best,s);}cout<<best<<"\\n";`],
  big: [
    { seed: 1, note: "a long chain with heavy values: trying every root is quadratic", code: `n = 150000\nreturn "%d\\n" % n + line(r.ints(n, 1, 200000)) + "\\n" + "\\n".join("%d %d" % e for e in tree_edges(r, n, "path"))` },
    { seed: 2, note: "a random tree", code: `n = 150000\nreturn "%d\\n" % n + line(r.ints(n, 1, 200000)) + "\\n" + "\\n".join("%d %d" % e for e in tree_edges(r, n))` },
  ],
});

P.push({
  id: "C770", judge: "ds-fenwick-2d-forest", topic: "data-structures", rating: 2000,
  tag: "2-D Fenwick tree", timeLimitMs: 2000,
  uz: "O‘zgaruvchan o‘rmon",
  en: "A changing forest",
  statementUz: "n × n o‘lchamli xaritaning har bir katagida daraxt («*») bor yoki u bo‘sh («.»). q ta so‘rov keladi. «1 y x» so‘rovi y-qator, x-ustundagi katakni o‘zgartiradi: daraxt bo‘lsa kesiladi, bo‘sh bo‘lsa daraxt ekiladi. «2 y1 x1 y2 x2» so‘rovi yuqori chap burchagi (y1, x1), pastki o‘ng burchagi (y2, x2) bo‘lgan to‘rtburchakdagi daraxtlar sonini so‘raydi. Har bir ikkinchi turdagi so‘rovga javob bering.",
  statementEn: "Each cell of an n × n map either holds a tree (\"*\") or is empty (\".\"). q queries follow. The query \"1 y x\" changes the cell in row y and column x: a tree is cut down, an empty cell gets a tree planted. The query \"2 y1 x1 y2 x2\" asks for the number of trees in the rectangle with top-left corner (y1, x1) and bottom-right corner (y2, x2). Answer every query of the second kind.",
  inputUz: "Birinchi qatorda n va q, keyingi n ta qatorda xarita, so‘ng q ta so‘rov beriladi.",
  inputEn: "The first line contains n and q, the next n lines the map, then the q queries.",
  outputUz: "Har bir ikkinchi turdagi so‘rov uchun alohida qatorda javobni chiqaring.",
  outputEn: "For each query of the second kind print the answer on its own line.",
  constraintList: ["1 ≤ n ≤ 1000", "1 ≤ q ≤ 2·10^5", "1 ≤ y1 ≤ y2 ≤ n, 1 ≤ x1 ≤ x2 ≤ n"],
  constraintListUz: ["1 ≤ n ≤ 1000", "1 ≤ q ≤ 2·10^5", "1 ≤ y1 ≤ y2 ≤ n, 1 ≤ x1 ≤ x2 ≤ n"],
  sampleInputs: ["4 5\n.*..\n*.**\n**..\n****\n2 2 2 3 4\n1 3 3\n2 2 2 3 4\n1 1 1\n2 1 1 4 4\n"],
  expect: ["3\n4\n12\n"],
  sampleNotesUz: ["Dastlab to‘rtburchakda (2–3-qatorlar, 2–4-ustunlar) 3 ta daraxt bor. (3, 3) ga daraxt ekilgach — 4 ta. Oxirida (1, 1) ga ham ekiladi va butun xaritada 12 ta daraxt bo‘ladi."],
  sampleNotesEn: ["At first the rectangle (rows 2–3, columns 2–4) holds 3 trees. After a tree is planted at (3, 3) it holds 4. Finally (1, 1) gets a tree too, and the whole map holds 12."],
  testInputs: ["4 5\n.*..\n*.**\n**..\n****\n2 2 2 3 4\n1 3 3\n2 2 2 3 4\n1 1 1\n2 1 1 4 4\n", "1 4\n*\n2 1 1 1 1\n1 1 1\n2 1 1 1 1\n1 1 1\n", "3 6\n...\n...\n...\n1 2 2\n2 1 1 3 3\n2 2 2 2 2\n2 3 3 3 3\n1 2 2\n2 1 1 3 3\n"],
  sol: `int n,q;cin>>n>>q;vector<string>g(n);for(auto&r:g)cin>>r;vector<vector<int>>bit(n+1,vector<int>(n+1,0));auto add=[&](int y,int x,int v){for(int i=y;i<=n;i+=i&-i)for(int j=x;j<=n;j+=j&-j)bit[i][j]+=v;};auto sum=[&](int y,int x){int s=0;for(int i=y;i>0;i-=i&-i)for(int j=x;j>0;j-=j&-j)s+=bit[i][j];return s;};vector<vector<int>>pre(n+1,vector<int>(n+1,0));for(int i=1;i<=n;++i)for(int j=1;j<=n;++j)pre[i][j]=(g[i-1][j-1]=='*')+pre[i-1][j]+pre[i][j-1]-pre[i-1][j-1];for(int i=1;i<=n;++i)for(int j=1;j<=n;++j){int lo_i=i-(i&-i),lo_j=j-(j&-j);bit[i][j]=pre[i][j]-pre[lo_i][j]-pre[i][lo_j]+pre[lo_i][lo_j];}string out;while(q--){int t;cin>>t;if(t==1){int y,x;cin>>y>>x;if(g[y-1][x-1]=='*'){g[y-1][x-1]='.';add(y,x,-1);}else{g[y-1][x-1]='*';add(y,x,1);}}else{int y1,x1,y2,x2;cin>>y1>>x1>>y2>>x2;out+=to_string(sum(y2,x2)-sum(y1-1,x2)-sum(y2,x1-1)+sum(y1-1,x1-1));out+='\\n';}}cout<<out;`,
  wrongNote: "Prefix sums built once never see the trees planted or cut later; subtracting the strip at y1 instead of y1 − 1 drops the rectangle's first row.",
  wrong: [
    `int n,q;cin>>n>>q;vector<string>g(n);for(auto&r:g)cin>>r;vector<vector<int>>pre(n+1,vector<int>(n+1,0));for(int i=1;i<=n;++i)for(int j=1;j<=n;++j)pre[i][j]=(g[i-1][j-1]=='*')+pre[i-1][j]+pre[i][j-1]-pre[i-1][j-1];while(q--){int t;cin>>t;if(t==1){int y,x;cin>>y>>x;}else{int y1,x1,y2,x2;cin>>y1>>x1>>y2>>x2;cout<<pre[y2][x2]-pre[y1-1][x2]-pre[y2][x1-1]+pre[y1-1][x1-1]<<"\\n";}}`,
    `int n,q;cin>>n>>q;vector<string>g(n);for(auto&r:g)cin>>r;vector<vector<int>>bit(n+1,vector<int>(n+1,0));auto add=[&](int y,int x,int v){for(int i=y;i<=n;i+=i&-i)for(int j=x;j<=n;j+=j&-j)bit[i][j]+=v;};auto sum=[&](int y,int x){int s=0;for(int i=y;i>0;i-=i&-i)for(int j=x;j>0;j-=j&-j)s+=bit[i][j];return s;};for(int i=1;i<=n;++i)for(int j=1;j<=n;++j)if(g[i-1][j-1]=='*')add(i,j,1);while(q--){int t;cin>>t;if(t==1){int y,x;cin>>y>>x;if(g[y-1][x-1]=='*'){g[y-1][x-1]='.';add(y,x,-1);}else{g[y-1][x-1]='*';add(y,x,1);}}else{int y1,x1,y2,x2;cin>>y1>>x1>>y2>>x2;cout<<sum(y2,x2)-sum(y1,x2)-sum(y2,x1-1)+sum(y1,x1-1)<<"\\n";}}`,
  ],
  gen: (r) => { const n = r.int(1, 5), q = r.int(1, 8); let s = n + " " + q + "\n"; for (let i = 0; i < n; i++) s += r.str(n, "*.") + "\n"; for (let i = 0; i < q; i++) { if (r.int(0, 1)) s += "1 " + r.int(1, n) + " " + r.int(1, n) + "\n"; else { const a = r.int(1, n), b = r.int(1, n), c = r.int(1, n), d = r.int(1, n); s += "2 " + Math.min(a, c) + " " + Math.min(b, d) + " " + Math.max(a, c) + " " + Math.max(b, d) + "\n"; } } return s; },
  brute: `int n,q;cin>>n>>q;vector<string>g(n);for(auto&r:g)cin>>r;while(q--){int t;cin>>t;if(t==1){int y,x;cin>>y>>x;g[y-1][x-1]=g[y-1][x-1]=='*'?'.':'*';}else{int y1,x1,y2,x2;cin>>y1>>x1>>y2>>x2;int c=0;for(int i=y1;i<=y2;++i)for(int j=x1;j<=x2;++j)c+=g[i-1][j-1]=='*';cout<<c<<"\\n";}}`,
  slow: [`int n,q;cin>>n>>q;vector<string>g(n);for(auto&r:g)cin>>r;while(q--){int t;cin>>t;if(t==1){int y,x;cin>>y>>x;g[y-1][x-1]=g[y-1][x-1]=='*'?'.':'*';}else{int y1,x1,y2,x2;cin>>y1>>x1>>y2>>x2;int c=0;for(int i=y1;i<=y2;++i)for(int j=x1;j<=x2;++j)c+=g[i-1][j-1]=='*';cout<<c<<"\\n";}}`],
  big: [
    { seed: 1, note: "the largest map with many large rectangles: counting cell by cell is too slow", code: `n, q = 1000, 150000\nrows = [text(r, n, "*.") for _ in range(n)]\nqs = []\nfor _ in range(q):\n    if r.int(0, 1):\n        qs.append("1 %d %d" % (r.int(1, n), r.int(1, n)))\n    else:\n        a, b = r.int(1, 300), r.int(1, 300)\n        qs.append("2 %d %d %d %d" % (a, b, r.int(700, n), r.int(700, n)))\nreturn "%d %d\\n" % (n, q) + "\\n".join(rows) + "\\n" + "\\n".join(qs)` },
  ],
});

/* ------------------------------------------------------------------ 2100 */
P.push({
  id: "C771", judge: "graph-k-shortest-walks", topic: "graphs", rating: 2100,
  tag: "Dijkstra", timeLimitMs: 2000,
  uz: "Eng qisqa k ta marshrut",
  en: "The k shortest routes",
  statementUz: "n ta shahar va m ta bir tomonlama reys bor; reysning narxi musbat. Marshrut — 1-shahardan n-shahargacha reyslar ketma-ketligi; u bir shahar yoki reys orqali bir necha marta o‘tishi mumkin, va har xil reyslar ketma-ketligi har xil marshrut hisoblanadi (narxi bir xil bo‘lsa ham). Eng arzon k ta marshrutning narxlarini o‘sish tartibida chiqaring. Kamida k ta marshrut mavjudligi kafolatlanadi.",
  statementEn: "There are n cities and m one-way flights; every flight has a positive price. A route is a sequence of flights from city 1 to city n; it may pass through a city or use a flight several times, and different sequences of flights are different routes (even if they cost the same). Print the prices of the k cheapest routes in increasing order. At least k routes are guaranteed to exist.",
  inputUz: "Birinchi qatorda n, m va k beriladi. Keyingi m ta qatorning har birida reys: a, b va narx c (a dan b ga).",
  inputEn: "The first line contains n, m and k. Each of the next m lines describes a flight: a, b and its price c (from a to b).",
  outputUz: "Bir qatorda k ta narxni o‘sish tartibida chiqaring.",
  outputEn: "Print k prices in increasing order on one line.",
  constraintList: ["2 ≤ n ≤ 5·10^4", "1 ≤ m ≤ 10^5", "1 ≤ k ≤ 10", "1 ≤ c ≤ 10^9"],
  constraintListUz: ["2 ≤ n ≤ 5·10^4", "1 ≤ m ≤ 10^5", "1 ≤ k ≤ 10", "1 ≤ c ≤ 10^9"],
  sampleInputs: ["4 6 3\n1 2 1\n1 3 3\n2 3 2\n2 4 5\n3 4 4\n3 2 1\n"],
  expect: ["6 7 7\n"],
  sampleNotesUz: ["1 → 2 → 4 narxi 6. 1 → 3 → 4 va 1 → 2 → 3 → 4 ikkalasi ham 7 turadi — narxi bir xil ikki xil marshrut, shuning uchun 7 ikki marta yoziladi."],
  sampleNotesEn: ["1 → 2 → 4 costs 6. 1 → 3 → 4 and 1 → 2 → 3 → 4 both cost 7 — two different routes with the same price, so 7 is listed twice."],
  testInputs: ["4 6 3\n1 2 1\n1 3 3\n2 3 2\n2 4 5\n3 4 4\n3 2 1\n", "4 6 3\n1 2 1\n1 3 3\n2 3 2\n2 4 6\n3 4 4\n3 2 1\n", "2 1 1\n1 2 1000000000\n", "3 3 10\n1 2 1\n2 2 1\n2 3 1\n", "3 4 4\n1 2 5\n1 2 5\n2 3 5\n2 3 5\n", "4 5 5\n1 2 1\n2 1 1\n2 4 3\n1 3 2\n3 4 2\n"],
  sol: `int n,m,k;cin>>n>>m>>k;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}vector<int>cnt(n+1,0);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;pq.push(make_pair(0LL,1));vector<long long>res;while(!pq.empty()&&(int)res.size()<k){auto [d,v]=pq.top();pq.pop();if(cnt[v]>=k)continue;cnt[v]++;if(v==n)res.push_back(d);for(auto [u,c]:g[v])if(cnt[u]<k)pq.push(make_pair(d+c,u));}for(int i=0;i<k;++i)cout<<res[i]<<(i+1==k?"\\n":" ");`,
  wrongNote: "Dropping routes that tie with an earlier price lists fewer than k routes; letting every city be settled once finds only the single cheapest route to each.",
  wrong: [
    `int n,m,k;cin>>n>>m>>k;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}vector<int>cnt(n+1,0);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;pq.push(make_pair(0LL,1));vector<long long>res;while(!pq.empty()&&(int)res.size()<k){auto [d,v]=pq.top();pq.pop();if(cnt[v]>=k)continue;cnt[v]++;if(v==n&&(res.empty()||res.back()!=d))res.push_back(d);for(auto [u,c]:g[v])if(cnt[u]<k)pq.push(make_pair(d+c,u));}while((int)res.size()<k)res.push_back(res.back());for(int i=0;i<k;++i)cout<<res[i]<<(i+1==k?"\\n":" ");`,
    `int n,m,k;cin>>n>>m>>k;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}vector<int>cnt(n+1,0);priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;pq.push(make_pair(0LL,1));vector<long long>res;while(!pq.empty()&&(int)res.size()<k){auto [d,v]=pq.top();pq.pop();if(v==n){res.push_back(d);continue;}if(cnt[v]>=1)continue;cnt[v]++;for(auto [u,c]:g[v])pq.push(make_pair(d+c,u));}while((int)res.size()<k)res.push_back(res.back());for(int i=0;i<k;++i)cout<<res[i]<<(i+1==k?"\\n":" ");`,
  ],
  gen: (r) => { const n = r.int(2, 5), m = r.int(1, 8), k = r.int(1, 4); const e = []; e.push("1 " + n + " " + r.int(1, 9)); e.push(n + " 1 " + r.int(1, 9)); for (let i = 2; i < m; i++) e.push(r.int(1, n) + " " + r.int(1, n) + " " + r.int(1, 9)); return n + " " + e.length + " " + k + "\n" + e.join("\n") + "\n"; },
  brute: `int n,m,k;cin>>n>>m>>k;vector<vector<pair<int,long long>>>g(n+1);for(int i=0;i<m;++i){int a,b;long long c;cin>>a>>b>>c;g[a].push_back(make_pair(b,c));}priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>>pq;pq.push(make_pair(0LL,1));vector<long long>res;while((int)res.size()<k){auto [d,v]=pq.top();pq.pop();if(v==n)res.push_back(d);for(auto [u,c]:g[v])pq.push(make_pair(d+c,u));}for(int i=0;i<k;++i)cout<<res[i]<<(i+1==k?"\\n":" ");`,
  big: [
    { seed: 1, note: "a large graph with cycles everywhere and k = 10", code: `n, m = 50000, 100000\ne = ["%d %d %d" % (i, i + 1, r.int(1, 10**9)) for i in range(1, n)]\nwhile len(e) < m:\n    e.append("%d %d %d" % (r.int(1, n), r.int(1, n), r.int(1, 10**9)))\nreturn "%d %d 10\\n" % (n, m) + "\\n".join(e)` },
  ],
});

P.push({
  id: "C772", judge: "tree-root-path-sum-updates", topic: "trees", rating: 2100,
  tag: "Euler tour + Fenwick", timeLimitMs: 2000,
  uz: "Ildizdan yo‘ldagi yig‘indi",
  en: "Sums on the path from the root",
  statementUz: "Ildizi 1-uch bo‘lgan n ta uchli daraxt berilgan, har bir uchda son yozilgan. q ta so‘rov keladi. «1 s x» — s uchdagi sonni x ga almashtirish. «2 s» — ildizdan s gacha bo‘lgan yo‘ldagi barcha uchlar (ildiz va s ham kiradi) sonlari yig‘indisini topish. Ikkinchi turdagi har bir so‘rovga javob bering. Daraxt juda chuqur bo‘lishi mumkin.",
  statementEn: "You are given a tree of n vertices rooted at vertex 1, with a number written at every vertex. q queries follow. \"1 s x\" — replace the number at vertex s with x. \"2 s\" — find the sum of the numbers at all vertices on the path from the root to s (the root and s included). Answer every query of the second kind. The tree can be very deep.",
  inputUz: "Birinchi qatorda n va q, ikkinchi qatorda v_1, …, v_n beriladi. Keyingi n − 1 ta qatorda qirralar, so‘ng q ta so‘rov keladi.",
  inputEn: "The first line contains n and q, the second v_1, …, v_n. The next n − 1 lines hold the edges, then the q queries.",
  outputUz: "Har bir ikkinchi turdagi so‘rov uchun alohida qatorda javobni chiqaring.",
  outputEn: "For each query of the second kind print the answer on its own line.",
  constraintList: ["1 ≤ n, q ≤ 2·10^5", "1 ≤ v_i, x ≤ 10^9", "the edges form a tree"],
  constraintListUz: ["1 ≤ n, q ≤ 2·10^5", "1 ≤ v_i, x ≤ 10^9", "qirralar daraxt hosil qiladi"],
  sampleInputs: ["5 5\n4 2 5 2 1\n1 2\n1 3\n3 4\n3 5\n2 4\n1 3 2\n2 4\n1 1 10\n2 2\n"],
  expect: ["11\n8\n12\n"],
  sampleNotesUz: ["1 → 3 → 4 yo‘lida 4 + 5 + 2 = 11. 3-uch 2 ga o‘zgargach: 4 + 2 + 2 = 8. Ildiz 10 bo‘lgach, 2-uchgacha: 10 + 2 = 12."],
  sampleNotesEn: ["The path 1 → 3 → 4 holds 4 + 5 + 2 = 11. After vertex 3 becomes 2: 4 + 2 + 2 = 8. After the root becomes 10, the path to vertex 2 gives 10 + 2 = 12."],
  testInputs: ["5 5\n4 2 5 2 1\n1 2\n1 3\n3 4\n3 5\n2 4\n1 3 2\n2 4\n1 1 10\n2 2\n", "1 3\n7\n2 1\n1 1 1000000000\n2 1\n", "4 6\n1 1 1 1\n1 2\n2 3\n3 4\n2 4\n1 2 1000000000\n2 4\n2 1\n1 2 1000000000\n2 3\n"],
  sol: `int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>tin(n+1),tout(n+1),par(n+1,0),it(n+1,0);int timer=0;vector<int>st{1};par[1]=-1;tin[1]=++timer;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(u==par[v])continue;par[u]=v;tin[u]=++timer;st.push_back(u);}else{tout[v]=timer;st.pop_back();}}vector<long long>bit(n+2,0);auto add=[&](int i,long long d){for(;i<=n;i+=i&-i)bit[i]+=d;};auto rangeAdd=[&](int l,int r,long long d){add(l,d);add(r+1,-d);};auto get=[&](int i){long long s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};for(int v=1;v<=n;++v)rangeAdd(tin[v],tout[v],val[v]);string out;while(q--){int t;cin>>t;if(t==1){int s;long long x;cin>>s>>x;rangeAdd(tin[s],tout[s],x-val[s]);val[s]=x;}else{int s;cin>>s;out+=to_string(get(tin[s]));out+='\\n';}}cout<<out;`,
  wrongNote: "Adding the new number instead of the difference counts the old one as well; summing only the ancestors leaves s itself out.",
  wrong: [
    `int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>tin(n+1),tout(n+1),par(n+1,0),it(n+1,0);int timer=0;vector<int>st{1};par[1]=-1;tin[1]=++timer;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(u==par[v])continue;par[u]=v;tin[u]=++timer;st.push_back(u);}else{tout[v]=timer;st.pop_back();}}vector<long long>bit(n+2,0);auto add=[&](int i,long long d){for(;i<=n;i+=i&-i)bit[i]+=d;};auto rangeAdd=[&](int l,int r,long long d){add(l,d);add(r+1,-d);};auto get=[&](int i){long long s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};for(int v=1;v<=n;++v)rangeAdd(tin[v],tout[v],val[v]);while(q--){int t;cin>>t;if(t==1){int s;long long x;cin>>s>>x;rangeAdd(tin[s],tout[s],x);val[s]=x;}else{int s;cin>>s;cout<<get(tin[s])<<"\\n";}}`,
    `int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>tin(n+1),tout(n+1),par(n+1,0),it(n+1,0);int timer=0;vector<int>st{1};par[1]=-1;tin[1]=++timer;while(!st.empty()){int v=st.back();if(it[v]<(int)g[v].size()){int u=g[v][it[v]++];if(u==par[v])continue;par[u]=v;tin[u]=++timer;st.push_back(u);}else{tout[v]=timer;st.pop_back();}}vector<long long>bit(n+2,0);auto add=[&](int i,long long d){for(;i<=n;i+=i&-i)bit[i]+=d;};auto rangeAdd=[&](int l,int r,long long d){add(l,d);add(r+1,-d);};auto get=[&](int i){long long s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};for(int v=1;v<=n;++v)rangeAdd(tin[v],tout[v],val[v]);while(q--){int t;cin>>t;if(t==1){int s;long long x;cin>>s>>x;rangeAdd(tin[s],tout[s],x-val[s]);val[s]=x;}else{int s;cin>>s;cout<<get(tin[s])-val[s]<<"\\n";}}`,
  ],
  gen: (r) => { const n = r.int(1, 7), q = r.int(1, 7); let s = n + " " + q + "\n" + line(r.ints(n, 1, 9)) + "\n"; for (const [a, b] of r.tree(n)) s += a + " " + b + "\n"; for (let i = 0; i < q; i++) s += r.int(0, 1) ? "1 " + r.int(1, n) + " " + r.int(1, 9) + "\n" : "2 " + r.int(1, n) + "\n"; return s; },
  brute: `int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),bq{1};par[1]=-1;for(size_t i=0;i<bq.size();++i)for(int u:g[bq[i]])if(u!=par[bq[i]]){par[u]=bq[i];bq.push_back(u);}while(q--){int t;cin>>t;if(t==1){int s;long long x;cin>>s>>x;val[s]=x;}else{int s;cin>>s;long long sum=0;for(int v=s;v>0;v=par[v])sum+=val[v];cout<<sum<<"\\n";}}`,
  slow: [`int n,q;cin>>n>>q;vector<long long>val(n+1);for(int i=1;i<=n;++i)cin>>val[i];vector<vector<int>>g(n+1);for(int i=0;i<n-1;++i){int a,b;cin>>a>>b;g[a].push_back(b);g[b].push_back(a);}vector<int>par(n+1,0),bq{1};par[1]=-1;for(size_t i=0;i<bq.size();++i)for(int u:g[bq[i]])if(u!=par[bq[i]]){par[u]=bq[i];bq.push_back(u);}while(q--){int t;cin>>t;if(t==1){int s;long long x;cin>>s>>x;val[s]=x;}else{int s;cin>>s;long long sum=0;for(int v=s;v>0;v=par[v])sum+=val[v];cout<<sum<<"\\n";}}`],
  big: [
    { seed: 1, note: "a deep chain with queries near its bottom: walking up is quadratic", code: `n, q = 100000, 60000\nlines = ["%d %d" % e for e in tree_edges(r, n, "path", True)]\nqs = []\nfor _ in range(q):\n    if r.int(0, 3) == 0:\n        qs.append("1 %d %d" % (r.int(1, n), r.int(1, 10**9)))\n    else:\n        qs.append("2 %d" % r.int(1, n))\nreturn "%d %d\\n" % (n, q) + line(r.ints(n, 1, 10**9)) + "\\n" + "\\n".join(lines) + "\\n" + "\\n".join(qs)` },
  ],
});

P.push({
  id: "C773", judge: "ds-max-subarray-with-updates", topic: "data-structures", rating: 2100,
  tag: "Segment tree", timeLimitMs: 1000,
  uz: "O‘zgarishlardan keyingi eng katta yig‘indili bo‘lak",
  en: "The best subarray after each change",
  statementUz: "n ta butun sondan iborat massiv berilgan. q marta bitta elementning qiymati o‘zgaradi: k-element x ga almashtiriladi. Har bir o‘zgarishdan keyin massivning ketma-ket bo‘laklari (qism-massivlari) ichida yig‘indisi eng kattasining yig‘indisini chiqaring. Bo‘sh bo‘lak ham ruxsat etiladi, uning yig‘indisi 0 — shuning uchun javob hech qachon manfiy bo‘lmaydi.",
  statementEn: "You are given an array of n integers. q times a single element changes: element k is replaced with x. After every change print the largest sum of a contiguous block (subarray) of the array. The empty block is allowed too, and its sum is 0 — so the answer is never negative.",
  inputUz: "Birinchi qatorda n va q, ikkinchi qatorda a_1, …, a_n beriladi. Keyingi q ta qatorning har birida k va x keladi.",
  inputEn: "The first line contains n and q, the second a_1, …, a_n. Each of the next q lines contains k and x.",
  outputUz: "Har bir o‘zgarishdan keyin alohida qatorda javobni chiqaring.",
  outputEn: "After each change print the answer on its own line.",
  constraintList: ["1 ≤ n, q ≤ 2·10^5", "−10^9 ≤ a_i, x ≤ 10^9", "1 ≤ k ≤ n"],
  constraintListUz: ["1 ≤ n, q ≤ 2·10^5", "−10^9 ≤ a_i, x ≤ 10^9", "1 ≤ k ≤ n"],
  sampleInputs: ["5 3\n1 2 -3 5 -1\n2 6\n3 -10\n1 -100\n"],
  expect: ["9\n7\n6\n"],
  sampleNotesUz: ["Birinchi o‘zgarishdan keyin [1, 6, −3, 5, −1]: 1 + 6 − 3 + 5 = 9. Ikkinchisidan keyin −10 massivni ikkiga bo‘ladi va eng yaxshisi 1 + 6 = 7. Uchinchisidan keyin 6 ning o‘zi."],
  sampleNotesEn: ["After the first change the array is [1, 6, −3, 5, −1] and the best block is 1 + 6 − 3 + 5 = 9. After the second, −10 splits the array and the best is 1 + 6 = 7. After the third, 6 on its own."],
  testInputs: ["5 3\n1 2 -3 5 -1\n2 6\n3 -10\n1 -100\n", "1 2\n-5\n1 -7\n1 3\n", "4 2\n-1 -2 -3 -4\n2 -1\n4 -9\n", "6 3\n1000000000 1000000000 1000000000 -1 1000000000 1000000000\n4 -1000000000\n1 -1000000000\n4 5\n", "3 3\n2 -1 2\n2 -5\n2 1\n3 -2\n"],
  sol: `int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;struct Nd{long long s,p,x,b;};vector<Nd>t(2*sz,Nd{0,0,0,0});auto mk=[](long long v){return Nd{v,max(0LL,v),max(0LL,v),max(0LL,v)};};auto mg=[](const Nd&l,const Nd&r){Nd o;o.s=l.s+r.s;o.p=max(l.p,l.s+r.p);o.x=max(r.x,r.s+l.x);o.b=max(max(l.b,r.b),l.x+r.p);return o;};for(int i=0;i<n;++i){long long v;cin>>v;t[sz+i]=mk(v);}for(int i=sz-1;i>0;--i)t[i]=mg(t[2*i],t[2*i+1]);string out;while(q--){int k;long long x;cin>>k>>x;int i=sz+k-1;t[i]=mk(x);for(i>>=1;i>0;i>>=1)t[i]=mg(t[2*i],t[2*i+1]);out+=to_string(t[1].b);out+='\\n';}cout<<out;`,
  wrongNote: "Combining two halves without the block that crosses the middle misses most answers; insisting on a non-empty block prints negative numbers for all-negative arrays.",
  wrong: [
    `int n,q;cin>>n>>q;int sz=1;while(sz<n)sz<<=1;struct Nd{long long s,p,x,b;};vector<Nd>t(2*sz,Nd{0,0,0,0});auto mk=[](long long v){return Nd{v,max(0LL,v),max(0LL,v),max(0LL,v)};};auto mg=[](const Nd&l,const Nd&r){Nd o;o.s=l.s+r.s;o.p=max(l.p,l.s+r.p);o.x=max(r.x,r.s+l.x);o.b=max(l.b,r.b);return o;};for(int i=0;i<n;++i){long long v;cin>>v;t[sz+i]=mk(v);}for(int i=sz-1;i>0;--i)t[i]=mg(t[2*i],t[2*i+1]);while(q--){int k;long long x;cin>>k>>x;int i=sz+k-1;t[i]=mk(x);for(i>>=1;i>0;i>>=1)t[i]=mg(t[2*i],t[2*i+1]);cout<<t[1].b<<"\\n";}`,
    `int n,q;cin>>n>>q;vector<long long>a(n);for(auto&v:a)cin>>v;while(q--){int k;long long x;cin>>k>>x;a[k-1]=x;long long best=LLONG_MIN,cur=0;for(int i=0;i<n;++i){cur=max(a[i],cur+a[i]);best=max(best,cur);}cout<<best<<"\\n";}`,
  ],
  gen: (r) => { const n = r.int(1, 7), q = r.int(1, 5); let s = n + " " + q + "\n" + line(r.ints(n, -6, 6)) + "\n"; for (let i = 0; i < q; i++) s += r.int(1, n) + " " + r.int(-6, 6) + "\n"; return s; },
  brute: `int n,q;cin>>n>>q;vector<long long>a(n);for(auto&v:a)cin>>v;while(q--){int k;long long x;cin>>k>>x;a[k-1]=x;long long best=0;for(int i=0;i<n;++i){long long s=0;for(int j=i;j<n;++j){s+=a[j];best=max(best,s);}}cout<<best<<"\\n";}`,
  slow: [`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&v:a)cin>>v;while(q--){int k;long long x;cin>>k>>x;a[k-1]=x;long long best=0,cur=0;for(int i=0;i<n;++i){cur=max(0LL,cur+a[i]);best=max(best,cur);}cout<<best<<"\\n";}`],
  big: [
    { seed: 1, note: "a large array and many changes: rescanning after each change is quadratic", code: `n, q = 200000, 50000\nqs = ["%d %d" % (r.int(1, n), r.int(-10**9, 10**9)) for _ in range(q)]\nreturn "%d %d\\n" % (n, q) + line(r.ints(n, -10**9, 10**9)) + "\\n" + "\\n".join(qs)` },
  ],
});

P.push({
  id: "C774", judge: "ds-range-count-less-than", topic: "data-structures", rating: 2100,
  tag: "Offline queries + Fenwick", timeLimitMs: 1000,
  uz: "Oraliqda x dan kichiklar",
  en: "Below x in a range",
  statementUz: "n ta butun sondan iborat massiv va q ta so‘rov berilgan. Har bir so‘rovda l, r va x beriladi: a_l, a_(l+1), …, a_r elementlardan nechtasi x dan qat'iy kichik? Massiv so‘rovlar davomida o‘zgarmaydi. So‘rovlar ko‘p, shuning uchun har bir so‘rovda oraliqni ko‘rib chiqish juda sekin.",
  statementEn: "You are given an array of n integers and q queries. Each query gives l, r and x: how many of the elements a_l, a_(l+1), …, a_r are strictly less than x? The array does not change between queries. There are many queries, so scanning the range for each of them is far too slow.",
  inputUz: "Birinchi qatorda n va q, ikkinchi qatorda a_1, …, a_n beriladi. Keyingi q ta qatorning har birida l, r va x keladi.",
  inputEn: "The first line contains n and q, the second a_1, …, a_n. Each of the next q lines contains l, r and x.",
  outputUz: "Har bir so‘rov uchun alohida qatorda javobni chiqaring.",
  outputEn: "For each query print the answer on its own line.",
  constraintList: ["1 ≤ n, q ≤ 2·10^5", "−10^9 ≤ a_i, x ≤ 10^9", "1 ≤ l ≤ r ≤ n"],
  constraintListUz: ["1 ≤ n, q ≤ 2·10^5", "−10^9 ≤ a_i, x ≤ 10^9", "1 ≤ l ≤ r ≤ n"],
  sampleInputs: ["6 4\n5 1 4 2 4 3\n1 6 4\n2 5 2\n3 3 5\n1 6 -1\n"],
  expect: ["3\n1\n1\n0\n"],
  sampleNotesUz: ["Butun massivda 4 dan kichiklar: 1, 2, 3 — uchta (ikkala 4 kichik emas). 2–5 oraliqda (1, 4, 2, 4) 2 dan kichigi faqat 1."],
  sampleNotesEn: ["In the whole array the numbers below 4 are 1, 2 and 3 — three of them (neither 4 counts). In positions 2–5 (1, 4, 2, 4) only 1 is below 2."],
  testInputs: ["6 4\n5 1 4 2 4 3\n1 6 4\n2 5 2\n3 3 5\n1 6 -1\n", "1 2\n-1000000000\n1 1 -1000000000\n1 1 1000000000\n", "5 3\n7 7 7 7 7\n1 5 7\n2 4 8\n5 5 6\n", "4 3\n-1 0 1 2\n1 4 1\n2 3 1\n1 1 0\n"],
  sol: `int n,q;cin>>n>>q;vector<pair<long long,int>>a(n);for(int i=0;i<n;++i){cin>>a[i].first;a[i].second=i+1;}sort(a.begin(),a.end());vector<array<long long,4>>qs(q);for(int i=0;i<q;++i){cin>>qs[i][1]>>qs[i][2]>>qs[i][0];qs[i][3]=i;}sort(qs.begin(),qs.end());vector<int>bit(n+1,0);vector<int>ans(q);size_t p=0;for(auto&Q:qs){while(p<a.size()&&a[p].first<Q[0]){for(int i=a[p].second;i<=n;i+=i&-i)bit[i]++;p++;}auto sum=[&](int i){int s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};ans[Q[3]]=sum(Q[2])-sum(Q[1]-1);}string out;for(int i=0;i<q;++i){out+=to_string(ans[i]);out+='\\n';}cout<<out;`,
  wrongNote: "Inserting values equal to x as well counts them as smaller; subtracting the prefix up to l instead of l − 1 drops the first element of the range.",
  wrong: [
    `int n,q;cin>>n>>q;vector<pair<long long,int>>a(n);for(int i=0;i<n;++i){cin>>a[i].first;a[i].second=i+1;}sort(a.begin(),a.end());vector<array<long long,4>>qs(q);for(int i=0;i<q;++i){cin>>qs[i][1]>>qs[i][2]>>qs[i][0];qs[i][3]=i;}sort(qs.begin(),qs.end());vector<int>bit(n+1,0);vector<int>ans(q);size_t p=0;for(auto&Q:qs){while(p<a.size()&&a[p].first<=Q[0]){for(int i=a[p].second;i<=n;i+=i&-i)bit[i]++;p++;}auto sum=[&](int i){int s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};ans[Q[3]]=sum(Q[2])-sum(Q[1]-1);}for(int i=0;i<q;++i)cout<<ans[i]<<"\\n";`,
    `int n,q;cin>>n>>q;vector<pair<long long,int>>a(n);for(int i=0;i<n;++i){cin>>a[i].first;a[i].second=i+1;}sort(a.begin(),a.end());vector<array<long long,4>>qs(q);for(int i=0;i<q;++i){cin>>qs[i][1]>>qs[i][2]>>qs[i][0];qs[i][3]=i;}sort(qs.begin(),qs.end());vector<int>bit(n+1,0);vector<int>ans(q);size_t p=0;for(auto&Q:qs){while(p<a.size()&&a[p].first<Q[0]){for(int i=a[p].second;i<=n;i+=i&-i)bit[i]++;p++;}auto sum=[&](int i){int s=0;for(;i>0;i-=i&-i)s+=bit[i];return s;};ans[Q[3]]=sum(Q[2])-sum(Q[1]);}for(int i=0;i<q;++i)cout<<ans[i]<<"\\n";`,
  ],
  gen: (r) => { const n = r.int(1, 7), q = r.int(1, 5); let s = n + " " + q + "\n" + line(r.ints(n, -4, 4)) + "\n"; for (let i = 0; i < q; i++) { const a = r.int(1, n), b = r.int(1, n); s += Math.min(a, b) + " " + Math.max(a, b) + " " + r.int(-5, 5) + "\n"; } return s; },
  brute: `int n,q;cin>>n>>q;vector<long long>a(n);for(auto&v:a)cin>>v;while(q--){int l,r;long long x;cin>>l>>r>>x;int c=0;for(int i=l-1;i<r;++i)if(a[i]<x)c++;cout<<c<<"\\n";}`,
  slow: [`int n,q;cin>>n>>q;vector<long long>a(n);for(auto&v:a)cin>>v;while(q--){int l,r;long long x;cin>>l>>r>>x;int c=0;for(int i=l-1;i<r;++i)if(a[i]<x)c++;cout<<c<<"\\n";}`],
  big: [
    { seed: 1, note: "wide ranges and many queries: scanning each range is quadratic", code: `n, q = 120000, 100000\nqs = []\nfor _ in range(q):\n    l = r.int(1, 30000)\n    qs.append("%d %d %d" % (l, r.int(90000, n), r.int(-10**9, 10**9)))\nreturn "%d %d\\n" % (n, q) + line(r.ints(n, -10**9, 10**9)) + "\\n" + "\\n".join(qs)` },
  ],
});

export default P;
