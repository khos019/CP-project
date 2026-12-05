// Original AlgoYo‘l tasks, with independent Python answer oracles.
export default [
  {
    "id": "B1065",
    "judge": "bt-count-subsets-gcd-one",
    "uz": "EKUB qiymati 1 bo‘lgan tanlovlar",
    "en": "Subsets with gcd one",
    "topic": "backtracking",
    "rating": 1500,
    "tag": "Combinatorics",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. n ta butun sondan iborat a massivi berilgan. Bo‘sh bo‘lmagan pozitsiyalar qism-to‘plamlarini tanlang. Tanlangan barcha sonlarning eng katta umumiy bo‘luvchisi 1 bo‘ladigan tanlovlar sonini toping. Bir xil qiymatlar turli pozitsiyalarda bo‘lsa, ular alohida tanlov hisoblanadi. Bitta elementli tanlov ham mumkin, lekin uning qiymati aynan 1 bo‘lgandagina shart bajariladi. Bo‘sh tanlov sanalmaydi. Pozitsiyalar 1 dan n gacha sanaladi. Bo‘lak tanlansa, uning barcha elementlari yonma-yon olinadi; bo‘sh bo‘lak hisobga kirmaydi.",
    "statementEn": "You are given one independent instance of the following task. You are given an array a of n integers. Count nonempty subsets of positions whose selected values have greatest common divisor one. Equal values at different positions produce distinct selections. Singleton subsets are permitted but qualify only when their sole value is one. The empty selection is not counted, and all supplied values are positive. Positions are numbered from 1 through n. Whenever a subarray is chosen, its elements must occupy consecutive positions, and the empty subarray is excluded.",
    "inputUz": "Birinchi qatorda n, ikkinchi qatorda n ta butun son beriladi.",
    "inputEn": "The first line contains n; the second contains n array entries.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ n ≤ 18",
      "1 ≤ a_i ≤ 20"
    ],
    "constraintListUz": [
      "1 ≤ n ≤ 18",
      "1 ≤ a_i ≤ 20"
    ],
    "sampleInputs": [
      "3\n2 3 4\n",
      "2\n1 1\n"
    ],
    "expect": [
      "3\n",
      "3\n"
    ],
    "sampleNotesUz": [
      "Mos tanlovlar {2,3}, {3,4} va uchala qiymat: jami 3.",
      "Ikkita yakka tanlov va ikkalasini olish mos: 3 tanlov."
    ],
    "sampleNotesEn": [
      "The qualifying selections are {2,3}, {3,4} and all three entries, giving three.",
      "Both singleton selections and the two-position selection qualify, giving three."
    ],
    "testInputs": [
      "3\n2 3 4\n",
      "2\n1 1\n",
      "1\n1\n",
      "1\n20\n",
      "8\n1 1 1 1 1 1 1 1\n",
      "8\n20 20 20 20 20 20 20 20\n",
      "8\n1 2 3 4 5 6 7 8\n",
      "8\n8 7 6 5 4 3 2 1\n",
      "14\n18 16 18 13 9 9 2 12 18 8 14 6 11 6\n",
      "12\n10 16 6 10 5 7 5 18 12 2 15 19\n",
      "11\n11 2 10 19 4 16 10 14 10 3 2\n",
      "9\n20 8 3 18 3 6 16 12 6\n",
      "6\n13 11 17 5 13 1\n",
      "11\n12 16 2 8 17 5 13 9 2 15 7\n",
      "10\n9 7 5 13 18 7 17 13 8 17\n",
      "3\n10 4 19\n",
      "9\n11 15 1 1 17 7 19 10 1\n",
      "7\n5 4 3 18 9 7 17\n",
      "3\n20 20 13\n",
      "13\n19 17 3 20 13 20 11 20 18 17 6 12 16\n",
      "12\n17 17 3 8 17 1 19 16 12 15 13 4\n",
      "1\n3\n",
      "8\n14 17 15 12 1 5 3 3\n",
      "12\n3 15 11 3 7 9 17 19 19 5 5 12\n",
      "1\n5\n",
      "9\n20 18 14 4 16 11 4 4 11\n",
      "7\n4 17 4 2 1 8 6\n",
      "14\n9 19 7 18 18 15 2 13 1 7 15 18 7 1\n",
      "18\n5 6 20 20 5 14 16 11 9 10 14 12 12 20 1 13 19 7\n"
    ],
    "oracleOutputs": [
      "3\n",
      "3\n",
      "1\n",
      "0\n",
      "255\n",
      "0\n",
      "236\n",
      "236\n",
      "15166\n",
      "3931\n",
      "1789\n",
      "336\n",
      "57\n",
      "2005\n",
      "1008\n",
      "3\n",
      "504\n",
      "115\n",
      "3\n",
      "8050\n",
      "4065\n",
      "0\n",
      "235\n",
      "4052\n",
      "0\n",
      "381\n",
      "95\n",
      "16303\n",
      "261057\n"
    ],
    "sol": "int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int mask=1;mask<(1<<n);++mask){long long g=0;for(int i=0;i<n;++i)if(mask>>i&1)g=gcd(g,a[i]);ans+=(g==1);}cout<<ans<<\"\\n\";",
    "wrongNote": "Counts subsets with a common factor instead of gcd one.",
    "wrong": [
      "int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;long long ans=0;for(int mask=1;mask<(1<<n);++mask){long long g=0;for(int i=0;i<n;++i)if(mask>>i&1)g=gcd(g,a[i]);ans+=(g>1);}cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B1066",
    "judge": "dp-minimum-subset-size-xor-target",
    "uz": "Maqsad XOR uchun eng kam element",
    "en": "The smallest subset for a target XOR",
    "topic": "dynamic-programming",
    "rating": 1600,
    "tag": "Arrays and stacks",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. n ta butun sonli a massivi va k soni berilgan. Ayrim pozitsiyalarni tanlab, qiymatlarining bitli XOR natijasini aynan k qiling. Tanlangan elementlar sonini minimal qiling yoki bunday tanlov bo‘lmasa -1 chiqaring. Har pozitsiya ko‘pi bilan bir marta olinadi. Bo‘sh tanlovga ruxsat etiladi va uning XOR qiymati 0, shu sababli k=0 uchun javob 0 bo‘ladi. Indekslar 1 dan boshlanadi; uzluksiz bo‘lak bo‘sh bo‘lmaydi va uning ichidagi elementlar dastlabki tartibida qoladi.",
    "statementEn": "You are given one independent instance of the following task. An array a of n integers and an integer k are given. Select positions whose bitwise XOR equals k, minimizing the number selected. Each position can be used at most once. Output -1 if the target is unattainable. The empty subset is permitted and has XOR zero, so k=0 always has answer zero. Equal values at different positions remain separate available entries. Indices are one-based. Any contiguous subarray mentioned here is nonempty and preserves the original order of its elements.",
    "inputUz": "Birinchi qatorda n va k, ikkinchi qatorda n ta a_i beriladi.",
    "inputEn": "The first line contains n and k; the second contains the n array entries.",
    "outputUz": "Javobni yagona qatorda chiqaring. Mavjud bo‘lmasa -1 chiqaring.",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ n ≤ 18",
      "0 ≤ a_i ≤ 31",
      "0 ≤ k ≤ 31"
    ],
    "constraintListUz": [
      "1 ≤ n ≤ 18",
      "0 ≤ a_i ≤ 31",
      "0 ≤ k ≤ 31"
    ],
    "sampleInputs": [
      "3 3\n1 2 3\n",
      "2 1\n2 4\n"
    ],
    "expect": [
      "1\n",
      "-1\n"
    ],
    "sampleNotesUz": [
      "Yagona 3 ni olish kifoya, 1 va 2 ni birga olish ko‘proq element talab qiladi.",
      "2 va 4 dan XOR qiymatlari faqat 0,2,4,6; 1 hosil bo‘lmaydi."
    ],
    "sampleNotesEn": [
      "The singleton three suffices; taking one and two uses more entries.",
      "The only attainable XOR values are zero,two,four,six, so one is impossible."
    ],
    "testInputs": [
      "3 3\n1 2 3\n",
      "2 1\n2 4\n",
      "1 0\n0\n",
      "1 31\n31\n",
      "8 0\n0 0 0 0 0 0 0 0\n",
      "8 31\n31 31 31 31 31 31 31 31\n",
      "9 30\n9 26 29 14 31 23 21 8 28\n",
      "13 10\n2 23 31 18 3 3 27 20 11 5 31 25 28\n",
      "11 18\n0 22 15 5 19 15 2 7 14 25 17\n",
      "8 15\n12 12 29 22 20 14 16 13\n",
      "9 5\n7 8 20 0 5 23 3 14 6\n",
      "14 29\n5 30 16 16 29 6 17 7 26 20 19 15 17 6\n",
      "8 27\n25 28 14 5 18 1 11 12\n",
      "7 3\n15 12 22 13 13 11 14\n",
      "12 27\n25 31 5 6 20 16 28 2 27 1 8 9\n",
      "13 20\n14 8 4 30 24 13 11 1 29 15 3 22 9\n",
      "14 21\n20 25 1 8 15 4 1 2 24 25 10 21 2 26\n",
      "14 0\n4 29 2 28 22 26 17 8 26 0 21 7 3 25\n",
      "15 9\n12 22 3 7 12 17 17 23 26 11 6 1 25 9 20\n",
      "12 13\n28 25 19 15 16 14 25 17 9 9 5 5\n",
      "4 28\n13 31 24 0\n",
      "4 11\n15 9 30 29\n",
      "12 28\n28 6 12 5 28 8 8 2 28 20 28 2\n",
      "11 17\n3 9 20 10 31 2 14 2 15 27 20\n",
      "12 18\n25 17 25 10 8 6 4 18 8 16 12 18\n",
      "9 20\n23 20 19 21 21 24 11 16 24\n",
      "1 26\n13\n",
      "7 0\n15 12 5 8 9 24 10\n",
      "10 12\n2 4 16 2 26 8 19 2 8 18\n",
      "9 7\n7 16 3 30 2 13 14 20 11\n",
      "18 8\n7 20 20 23 23 11 25 13 30 9 5 26 5 28 0 11 27 1\n"
    ],
    "oracleOutputs": [
      "1\n",
      "-1\n",
      "0\n",
      "1\n",
      "0\n",
      "1\n",
      "2\n",
      "3\n",
      "3\n",
      "3\n",
      "1\n",
      "1\n",
      "3\n",
      "2\n",
      "1\n",
      "2\n",
      "1\n",
      "0\n",
      "1\n",
      "2\n",
      "-1\n",
      "-1\n",
      "1\n",
      "2\n",
      "1\n",
      "1\n",
      "-1\n",
      "0\n",
      "2\n",
      "1\n",
      "2\n"
    ],
    "sol": "int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;const int INF=1000000;vector<int>d(1024,INF);d[0]=0;for(int x:a){auto e=d;for(int v=0;v<1024;++v)e[v^x]=min(e[v^x],d[v]+1);d=e;}long long ans=d[k]>=INF?-1:d[k];cout<<ans<<\"\\n\";",
    "wrongNote": "Uses OR to update a state intended to store XOR.",
    "wrong": [
      "int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;const int INF=1000000;vector<int>d(1024,INF);d[0]=0;for(int x:a){auto e=d;for(int v=0;v<1024;++v)e[v|x]=min(e[v^x],d[v]+1);d=e;}long long ans=d[k]>=INF?-1:d[k];cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B1067",
    "judge": "bit-max-sum-two-disjoint-subarray-xors",
    "uz": "Ikki ajralgan bo‘lakning XOR bahosi",
    "en": "Two disjoint subarray XOR scores",
    "topic": "data-structures",
    "rating": 1700,
    "tag": "Arrays and stacks",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. n ta butun sondan iborat a massivi berilgan. Ikkita bo‘sh bo‘lmagan, pozitsiyalari kesishmaydigan uzluksiz bo‘lak tanlang. Har bir bo‘lakning bahosi undagi elementlarning bitli XOR natijasidir. Ikkala bahoning oddiy arifmetik yig‘indisini maksimal qiling; baholarning o‘ziga XOR qo‘llanmaydi. Bo‘laklar orasida ishlatilmagan elementlar qolishi mumkin. n=1 bo‘lsa ikkita bo‘lak tanlab bo‘lmaydi, -1 chiqaring. Pozitsiyalar 1 dan n gacha sanaladi. Bo‘lak tanlansa, uning barcha elementlari yonma-yon olinadi; bo‘sh bo‘lak hisobga kirmaydi.",
    "statementEn": "You are given one independent instance of the following task. You are given an array a of n integers. Choose two nonempty contiguous subarrays sharing no position. Each scores the bitwise XOR of its entries. Maximize the ordinary arithmetic sum of their scores; do not XOR the two scores together. Unselected entries may lie between the subarrays. For n=1, output -1 because two nonempty disjoint subarrays cannot be chosen. Positions are numbered from 1 through n. Whenever a subarray is chosen, its elements must occupy consecutive positions, and the empty subarray is excluded.",
    "inputUz": "Birinchi qatorda n, ikkinchi qatorda n ta butun son beriladi.",
    "inputEn": "The first line contains n; the second contains n array entries.",
    "outputUz": "Javobni yagona qatorda chiqaring. Mavjud bo‘lmasa -1 chiqaring.",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ n ≤ 2000",
      "0 ≤ a_i ≤ 10^9"
    ],
    "constraintListUz": [
      "1 ≤ n ≤ 2000",
      "0 ≤ a_i ≤ 10^9"
    ],
    "sampleInputs": [
      "3\n1 2 3\n",
      "2\n7 7\n"
    ],
    "expect": [
      "6\n",
      "14\n"
    ],
    "sampleNotesUz": [
      "[1,2] XOR qiymati 3 va oxirgi [3] bahosi 3: yig‘indi 6.",
      "Har bir 7 alohida bo‘lak bo‘lsa 7+7=14, bo‘laklar kesishmaydi."
    ],
    "sampleNotesEn": [
      "Subarray [1,2] has XOR three and singleton [3] has XOR three, summing to six.",
      "Choose the two singleton sevens for score 7+7=14."
    ],
    "testInputs": [
      "3\n1 2 3\n",
      "2\n7 7\n",
      "1\n0\n",
      "1\n31\n",
      "8\n0 0 0 0 0 0 0 0\n",
      "8\n31 31 31 31 31 31 31 31\n",
      "8\n0 1 2 3 4 5 6 7\n",
      "8\n7 6 5 4 3 2 1 0\n",
      "5\n29 19 28 26 2\n",
      "7\n14 14 11 0 4 22 2\n",
      "10\n23 21 27 26 12 27 7 2 23 26\n",
      "12\n17 15 3 9 9 2 22 19 31 29 8 22\n",
      "14\n11 3 11 3 4 29 26 11 19 31 3 15 28 7\n",
      "3\n9 2 20\n",
      "2\n31 10\n",
      "14\n19 20 13 5 18 16 7 14 10 29 25 31 8 19\n",
      "13\n30 2 19 7 19 12 24 7 16 2 9 4 25\n",
      "2\n14 10\n",
      "10\n24 25 10 23 1 30 9 23 15 25\n",
      "2\n23 26\n",
      "13\n16 21 11 13 12 2 10 8 24 26 16 12 5\n",
      "11\n26 23 10 26 21 10 27 25 17 18 11\n",
      "3\n31 23 2\n",
      "11\n19 18 3 11 6 16 25 25 10 6 6\n",
      "5\n25 23 29 22 6\n",
      "3\n23 12 25\n",
      "7\n2 15 28 0 21 25 14\n",
      "40\n18 15 8 11 31 23 14 10 28 12 17 10 16 10 18 22 17 7 30 0 3 31 7 12 2 10 16 2 22 8 19 29 3 13 15 22 3 24 19 3\n"
    ],
    "oracleOutputs": [
      "6\n",
      "14\n",
      "-1\n",
      "-1\n",
      "0\n",
      "62\n",
      "14\n",
      "14\n",
      "57\n",
      "41\n",
      "58\n",
      "62\n",
      "62\n",
      "31\n",
      "41\n",
      "61\n",
      "62\n",
      "24\n",
      "61\n",
      "49\n",
      "61\n",
      "60\n",
      "54\n",
      "56\n",
      "54\n",
      "52\n",
      "53\n",
      "62\n"
    ],
    "sol": "int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<long long>pre(n+1),suf(n+1);for(int r=0;r<n;++r){long long x=0,best=0;for(int l=r;l>=0;--l){x^=a[l];best=max(best,x);}pre[r+1]=max(pre[r],best);}for(int l=n-1;l>=0;--l){long long x=0,best=0;for(int r=l;r<n;++r){x^=a[r];best=max(best,x);}suf[l]=max(suf[l+1],best);}long long ans=-1;for(int b=1;b<n;++b)ans=max(ans,pre[b]+suf[b]);cout<<ans<<\"\\n\";",
    "wrongNote": "Allows the two selected subarrays to overlap at the boundary.",
    "wrong": [
      "int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;vector<long long>pre(n+1),suf(n+1);for(int r=0;r<n;++r){long long x=0,best=0;for(int l=r;l>=0;--l){x^=a[l];best=max(best,x);}pre[r+1]=max(pre[r],best);}for(int l=n-1;l>=0;--l){long long x=0,best=0;for(int r=l;r<n;++r){x^=a[r];best=max(best,x);}suf[l]=max(suf[l+1],best);}long long ans=-1;for(int b=1;b<n;++b)ans=max(ans,pre[b+1]+suf[b]);cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B1068",
    "judge": "bit-and-over-inclusive-integer-range",
    "uz": "Oraliqning umumiy AND qiymati",
    "en": "AND over an integer range",
    "topic": "math",
    "rating": 1400,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. L va R manfiy bo‘lmagan butun sonlari berilgan. L,L+1,…,R sonlarining barchasiga bitli AND qo‘llash natijasini toping. Natijaning biti faqat oraliqdagi har bir sonda o‘sha bit 1 bo‘lgandagina 1 bo‘ladi. Ikkala chegara ham olinadi; L=R bo‘lsa javob L ning o‘zi. Natija o‘nlik butun son sifatida chiqariladi.",
    "statementEn": "You are given one independent instance of the following task. Compute the bitwise AND of every integer in the inclusive range L,L+1,…,R. A result bit is one only if that bit is one in every number in the range. Both endpoints participate. When L=R the answer is L itself. Output the result as a decimal integer rather than a binary representation.",
    "inputUz": "Yagona qatorda L va R.",
    "inputEn": "The only line contains L and R.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "0 ≤ L ≤ R ≤ 10^9"
    ],
    "constraintListUz": [
      "0 ≤ L ≤ R ≤ 10^9"
    ],
    "sampleInputs": [
      "5 7\n",
      "0 0\n"
    ],
    "expect": [
      "4\n",
      "0\n"
    ],
    "sampleNotesUz": [
      "5 AND 6 AND 7 = 101₂ AND 110₂ AND 111₂ = 100₂, ya’ni 4.",
      "Oraliqda faqat 0 mavjud, natija 0."
    ],
    "sampleNotesEn": [
      "Five AND six AND seven equals binary 100, or four.",
      "The range contains only zero, so the result is zero."
    ],
    "testInputs": [
      "5 7\n",
      "0 0\n",
      "8 8\n",
      "0 1000\n",
      "23856 24542\n",
      "58399 59064\n",
      "91241 91514\n",
      "13547 13838\n",
      "43829 44731\n",
      "46153 46772\n",
      "33148 33678\n",
      "98029 98991\n",
      "9106 9208\n",
      "81876 82527\n",
      "96257 97245\n",
      "94274 94747\n",
      "88052 88795\n",
      "35385 35506\n",
      "33414 34013\n",
      "41829 42751\n",
      "72817 73643\n",
      "54854 55143\n",
      "65339 66049\n",
      "61053 61919\n",
      "58346 58399\n",
      "29960 30243\n",
      "79637 80552\n",
      "98906 99682\n",
      "96256 96462\n",
      "0 1000000000\n"
    ],
    "oracleOutputs": [
      "4\n",
      "0\n",
      "8\n",
      "0\n",
      "23552\n",
      "58368\n",
      "91136\n",
      "13312\n",
      "43008\n",
      "46080\n",
      "32768\n",
      "65536\n",
      "9088\n",
      "65536\n",
      "96256\n",
      "94208\n",
      "86016\n",
      "35328\n",
      "32768\n",
      "40960\n",
      "72704\n",
      "54784\n",
      "0\n",
      "57344\n",
      "57344\n",
      "29696\n",
      "77824\n",
      "98304\n",
      "96256\n",
      "0\n"
    ],
    "sol": "long long L,R;cin>>L>>R;int shift=0;while(L<R){L>>=1;R>>=1;shift++;}long long ans=L<<shift;cout<<ans<<\"\\n\";",
    "wrongNote": "Forgets to restore the common prefix to its original bit positions.",
    "wrong": [
      "long long L,R;cin>>L>>R;int shift=0;while(L<R){L>>=1;R>>=1;shift++;}long long ans=L;cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B1069",
    "judge": "bit-minimum-flips-to-or-target",
    "uz": "OR natijasi uchun bitlarni o‘zgartiring",
    "en": "Flip bits to match an OR target",
    "topic": "math",
    "rating": 1200,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. a,b,c manfiy bo‘lmagan butun sonlari berilgan. Bir amalda a yoki b dagi bitta bitni o‘zgartiring: 0 ni 1 yoki 1 ni 0 qiling. (a OR b)=c bo‘lishi uchun eng kam amallar sonini toping. c o‘zgarmaydi, amallar istalgan bit pozitsiyasida bajarilishi mumkin. Bir pozitsiyada a va b ning ikkalasini o‘zgartirish ikkita amal hisoblanadi.",
    "statementEn": "You are given one independent instance of the following task. In one operation flip one bit of either nonnegative integer a or b. Find the fewest flips required to make their bitwise OR equal the fixed target c. A flip changes zero to one or one to zero. Any bit position may be chosen, but flipping the corresponding bit in both a and b costs two operations, not one.",
    "inputUz": "Yagona qatorda a,b,c.",
    "inputEn": "The only line contains a,b,c.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "0 ≤ a,b,c ≤ 10^9"
    ],
    "constraintListUz": [
      "0 ≤ a,b,c ≤ 10^9"
    ],
    "sampleInputs": [
      "2 6 5\n",
      "1 2 3\n"
    ],
    "expect": [
      "3\n",
      "0\n"
    ],
    "sampleNotesUz": [
      "Eng kichik bitda bitta 1 yaratish va o‘rta bitda ikkala 1 ni o‘chirish kerak: 1+2=3.",
      "1 OR 2 allaqachon 3 ga teng, o‘zgartirish talab qilinmaydi."
    ],
    "sampleNotesEn": [
      "Create a one in the lowest bit, and clear both ones in the middle bit: 1+2=3 flips.",
      "One OR two already equals three, so no flip is needed."
    ],
    "testInputs": [
      "2 6 5\n",
      "1 2 3\n",
      "0 0 0\n",
      "7 7 0\n",
      "549 760 380\n",
      "652 382 914\n",
      "870 887 305\n",
      "823 92 715\n",
      "943 743 856\n",
      "716 746 906\n",
      "816 558 608\n",
      "602 656 682\n",
      "424 143 381\n",
      "775 585 344\n",
      "325 668 576\n",
      "213 34 379\n",
      "311 778 681\n",
      "316 80 576\n",
      "347 918 34\n",
      "142 628 392\n",
      "192 258 417\n",
      "492 386 20\n",
      "234 799 945\n",
      "182 112 861\n",
      "417 15 596\n",
      "594 798 176\n",
      "480 359 570\n",
      "594 56 511\n",
      "208 520 545\n"
    ],
    "oracleOutputs": [
      "3\n",
      "0\n",
      "0\n",
      "6\n",
      "5\n",
      "6\n",
      "8\n",
      "7\n",
      "11\n",
      "5\n",
      "6\n",
      "4\n",
      "5\n",
      "7\n",
      "7\n",
      "4\n",
      "7\n",
      "7\n",
      "11\n",
      "8\n",
      "4\n",
      "9\n",
      "6\n",
      "8\n",
      "10\n",
      "10\n",
      "10\n",
      "5\n",
      "6\n"
    ],
    "sol": "unsigned long long a,b,c;cin>>a>>b>>c;long long ans=__builtin_popcountll((a|b)^c)+__builtin_popcountll(a&b&~c);cout<<ans<<\"\\n\";",
    "wrongNote": "Forgets the second flip needed when both operands have an unwanted one.",
    "wrong": [
      "unsigned long long a,b,c;cin>>a>>b>>c;long long ans=__builtin_popcountll((a|b)^c);cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "C1070",
    "judge": "math-permutations-exact-cycle-count",
    "uz": "Permutatsiyadagi sikllar soni",
    "en": "Permutations with exactly k cycles",
    "topic": "math",
    "rating": 1800,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. 1 dan n gacha sonlarning permutatsiyasini u→p_u yo‘naltirilgan graf sifatida qarang. Har bir cho‘qqining bitta kirish va bitta chiqish qirrasi bor, graf o‘zaro ajralgan sikllarga bo‘linadi. Aynan k ta sikl hosil qiladigan permutatsiyalar sonini 10^9+7 modulida toping. O‘ziga ketuvchi qirra ham bitta sikl; n=0 uchun yagona bo‘sh permutatsiyada 0 sikl bor.",
    "statementEn": "You are given one independent instance of the following task. View a permutation as directed edges u→p_u on labels one through n. Every vertex has one incoming and one outgoing edge, so the graph consists of disjoint cycles. Count permutations with exactly k cycles, modulo 10^9+7. A fixed point is a one-vertex cycle. For n=0 the unique empty permutation has zero cycles.",
    "inputUz": "Yagona qatorda n,k.",
    "inputEn": "The only line contains n,k.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "0 ≤ n ≤ 100",
      "0 ≤ k ≤ n+1"
    ],
    "constraintListUz": [
      "0 ≤ n ≤ 100",
      "0 ≤ k ≤ n+1"
    ],
    "sampleInputs": [
      "3 2\n",
      "3 0\n"
    ],
    "expect": [
      "3\n",
      "0\n"
    ],
    "sampleNotesUz": [
      "Bitta ikki cho‘qqili sikl va bitta qo‘zg‘almas nuqtani tanlashning 3 usuli bor.",
      "Bo‘sh bo‘lmagan permutatsiyada kamida bitta sikl bor, 0 sikl mumkin emas."
    ],
    "sampleNotesEn": [
      "Choose which two labels form a two-cycle and leave the third fixed, giving three permutations.",
      "A nonempty permutation has at least one cycle, so zero cycles is impossible."
    ],
    "testInputs": [
      "3 2\n",
      "3 0\n",
      "0 0\n",
      "0 1\n",
      "100 50\n",
      "7 2\n",
      "1 0\n",
      "6 5\n",
      "4 5\n",
      "7 4\n",
      "7 3\n",
      "5 2\n",
      "1 1\n",
      "4 4\n",
      "2 3\n",
      "2 0\n",
      "2 2\n",
      "2 1\n",
      "7 6\n",
      "3 1\n"
    ],
    "oracleOutputs": [
      "3\n",
      "0\n",
      "1\n",
      "0\n",
      "768969154\n",
      "1764\n",
      "0\n",
      "15\n",
      "0\n",
      "735\n",
      "1624\n",
      "50\n",
      "1\n",
      "1\n",
      "0\n",
      "0\n",
      "1\n",
      "1\n",
      "21\n",
      "2\n"
    ],
    "sol": "int n,k;cin>>n>>k;const long long M=1000000007;vector<long long>d(max(n,k)+2);d[0]=1;for(int i=1;i<=n;++i){auto e=d;fill(e.begin(),e.end(),0);for(int j=1;j<=i;++j)e[j]=(d[j-1]+(i-1)*d[j])%M;d=e;}long long ans=d[k];cout<<ans<<\"\\n\";",
    "wrongNote": "Adds one nonexistent insertion position to an existing cycle.",
    "wrong": [
      "int n,k;cin>>n>>k;const long long M=1000000007;vector<long long>d(max(n,k)+2);d[0]=1;for(int i=1;i<=n;++i){auto e=d;fill(e.begin(),e.end(),0);for(int j=1;j<=i;++j)e[j]=(d[j-1]+i*d[j])%M;d=e;}long long ans=d[k];cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "C1071",
    "judge": "math-set-partitions-bounded-group-size",
    "uz": "Guruhlarning eng katta o‘lchami",
    "en": "Set partitions with bounded groups",
    "topic": "math",
    "rating": 1800,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. 1 dan n gacha raqamlangan elementlarni bo‘sh bo‘lmagan guruhlarga ajrating, har guruhda ko‘pi bilan K ta element bo‘lsin. Har element aynan bir guruhga kiradi. Guruhlar tartiblanmagan va ichki tartib ham ahamiyatsiz: faqat qaysi elementlar birga ekanligi hisoblanadi. Nechta turli ajratish borligini 10^9+7 modulida toping. n=0 uchun yagona bo‘sh ajratish olinadi.",
    "statementEn": "You are given one independent instance of the following task. Partition n labelled elements into nonempty groups of size at most K. Every element belongs to exactly one group. Neither group order nor order within a group matters: only which elements belong together distinguishes partitions. Count partitions modulo 10^9+7. For n=0, the empty partition is counted once.",
    "inputUz": "Yagona qatorda n,K.",
    "inputEn": "The only line contains n,K.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "0 ≤ n ≤ 200",
      "1 ≤ K ≤ 200"
    ],
    "constraintListUz": [
      "0 ≤ n ≤ 200",
      "1 ≤ K ≤ 200"
    ],
    "sampleInputs": [
      "3 2\n",
      "3 1\n"
    ],
    "expect": [
      "4\n",
      "1\n"
    ],
    "sampleNotesUz": [
      "Uchta yakka guruhli ajratish va bitta juftlikli uch ajratish: jami 4.",
      "K=1 bo‘lganda har element alohida guruhda; yagona ajratish."
    ],
    "sampleNotesEn": [
      "There is one all-singleton partition and three choices for one pair, giving four.",
      "With K=1 every element forms its own group, giving one partition."
    ],
    "testInputs": [
      "3 2\n",
      "3 1\n",
      "0 1\n",
      "1 3\n",
      "2 1\n",
      "4 7\n",
      "6 8\n",
      "7 8\n",
      "6 5\n",
      "7 7\n",
      "1 7\n",
      "5 2\n",
      "7 6\n",
      "5 7\n",
      "8 2\n",
      "3 6\n",
      "3 4\n",
      "3 7\n",
      "1 8\n",
      "6 4\n",
      "2 2\n",
      "5 6\n",
      "4 3\n"
    ],
    "oracleOutputs": [
      "4\n",
      "1\n",
      "1\n",
      "1\n",
      "1\n",
      "15\n",
      "203\n",
      "877\n",
      "202\n",
      "877\n",
      "1\n",
      "26\n",
      "876\n",
      "52\n",
      "764\n",
      "5\n",
      "5\n",
      "5\n",
      "1\n",
      "196\n",
      "2\n",
      "52\n",
      "14\n"
    ],
    "sol": "int n,K;cin>>n>>K;const long long M=1000000007;vector<vector<long long>>C(n+1,vector<long long>(n+1));for(int i=0;i<=n;++i){C[i][0]=C[i][i]=1;for(int j=1;j<i;++j)C[i][j]=(C[i-1][j-1]+C[i-1][j])%M;}vector<long long>d(n+1);d[0]=1;for(int i=1;i<=n;++i)for(int size=1;size<=min(i,K);++size)d[i]=(d[i]+C[i-1][size-1]*d[i-size])%M;long long ans=d[n];cout<<ans<<\"\\n\";",
    "wrongNote": "Counts choices without fixing the group containing the smallest remaining label.",
    "wrong": [
      "int n,K;cin>>n>>K;const long long M=1000000007;vector<vector<long long>>C(n+1,vector<long long>(n+1));for(int i=0;i<=n;++i){C[i][0]=C[i][i]=1;for(int j=1;j<i;++j)C[i][j]=(C[i-1][j-1]+C[i-1][j])%M;}vector<long long>d(n+1);d[0]=1;for(int i=1;i<=n;++i)for(int size=1;size<=min(i,K);++size)d[i]=(d[i]+C[i][size]*d[i-size])%M;long long ans=d[n];cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B1072",
    "judge": "bt-k-nonattacking-queens",
    "uz": "Aynan k ta farzin joylashtiring",
    "en": "Place exactly k nonattacking queens",
    "topic": "math",
    "rating": 1700,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. n×n shaxmat taxtasiga aynan k ta farzin qo‘ying. Hech ikkisi bitta qator, ustun yoki diagonalda turmasin. Har xil band kataklar to‘plamlari boshqa joylashtirish hisoblanadi; farzinlar o‘zaro farqlanmaydi. Qatorlarda farzin bo‘lmasligi mumkin, aylantirish va akslantirish orqali hosil bo‘lgan turli kataklar to‘plamlari alohida sanaladi. k=0 uchun bitta bo‘sh joylashtirish bor.",
    "statementEn": "You are given one independent instance of the following task. Place exactly k indistinguishable queens on an n×n chessboard so that no two share a row,column or diagonal. Placements differ by occupied cell sets; rotations and reflections are counted separately when their occupied sets differ. Rows may remain empty. For k=0, the empty placement counts once.",
    "inputUz": "Yagona qatorda n,k.",
    "inputEn": "The only line contains n,k.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ n ≤ 8",
      "0 ≤ k ≤ n+1"
    ],
    "constraintListUz": [
      "1 ≤ n ≤ 8",
      "0 ≤ k ≤ n+1"
    ],
    "sampleInputs": [
      "2 1\n",
      "3 2\n"
    ],
    "expect": [
      "4\n",
      "8\n"
    ],
    "sampleNotesUz": [
      "Bitta farzin taxtaning istalgan to‘rtta katagida turishi mumkin.",
      "3×3 taxtada ikkita farzin uchun sakkizta hujum qilmaydigan kataklar jufti bor."
    ],
    "sampleNotesEn": [
      "A single queen may occupy any of the four cells.",
      "A 3×3 board has eight nonattacking two-cell queen placements."
    ],
    "testInputs": [
      "2 1\n",
      "3 2\n",
      "1 0\n",
      "8 8\n",
      "5 0\n",
      "1 2\n",
      "1 1\n",
      "5 2\n",
      "3 0\n",
      "4 2\n",
      "2 2\n",
      "2 3\n",
      "5 5\n",
      "5 4\n",
      "4 4\n",
      "4 3\n",
      "4 5\n",
      "3 3\n"
    ],
    "oracleOutputs": [
      "4\n",
      "8\n",
      "1\n",
      "92\n",
      "1\n",
      "0\n",
      "1\n",
      "140\n",
      "1\n",
      "44\n",
      "0\n",
      "0\n",
      "10\n",
      "82\n",
      "2\n",
      "24\n",
      "0\n",
      "0\n"
    ],
    "sol": "int n,k;cin>>n>>k;long long ans=0;function<void(int,int,int,int,int)>dfs=[&](int row,int placed,int col,int d1,int d2){if(placed==k){ans++;return;}if(row==n||placed+n-row<k)return;dfs(row+1,placed,col,d1,d2);for(int c=0;c<n;++c)if(!(col>>c&1)&&!(d1>>(row-c+n)&1)&&!(d2>>(row+c)&1))dfs(row+1,placed+1,col|1<<c,d1|1<<(row-c+n),d2|1<<(row+c));};dfs(0,0,0,0,0);cout<<ans<<\"\\n\";",
    "wrongNote": "Ignores one diagonal direction.",
    "wrong": [
      "int n,k;cin>>n>>k;long long ans=0;function<void(int,int,int,int,int)>dfs=[&](int row,int placed,int col,int d1,int d2){if(placed==k){ans++;return;}if(row==n||placed+n-row<k)return;dfs(row+1,placed,col,d1,d2);for(int c=0;c<n;++c)if(!(col>>c&1)&&!(d1>>(row-c+n)&1))dfs(row+1,placed+1,col|1<<c,d1|1<<(row-c+n),d2|1<<(row+c));};dfs(0,0,0,0,0);cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B1073",
    "judge": "bt-kth-balanced-parenthesis-sequence",
    "uz": "k-o‘rindagi to‘g‘ri qavslar",
    "en": "The k-th balanced parenthesis sequence",
    "topic": "backtracking",
    "rating": 1700,
    "tag": "Combinatorics",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. n juft qavsdan iborat barcha to‘g‘ri qavslar ketma-ketliklarini lug‘aviy tartibda joylashtiring: ( belgisi ) dan oldin turadi. 1 dan sanalgan k-o‘rindagi yozuvni chiqaring yoki bunday o‘rin bo‘lmasa -1 chiqaring. To‘g‘ri ketma-ketlikda har prefiksning balansi manfiy emas va yakunda 0; balans ochuvchi va yopuvchi qavslar soni ayirmasidir.",
    "statementEn": "You are given one independent instance of the following task. List all balanced parenthesis sequences of n pairs in lexicographic order, with opening parenthesis before closing parenthesis. Output the sequence in one-based position k, or -1 if that position does not exist. A sequence is balanced when every prefix has nonnegative opening-minus-closing count and the final count is zero.",
    "inputUz": "Yagona qatorda n,k.",
    "inputEn": "The only line contains n,k.",
    "outputUz": "Javobni yagona qatorda chiqaring. Mavjud bo‘lmasa -1 chiqaring.",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ n ≤ 30",
      "1 ≤ k ≤ 10^18"
    ],
    "constraintListUz": [
      "1 ≤ n ≤ 30",
      "1 ≤ k ≤ 10^18"
    ],
    "sampleInputs": [
      "3 4\n",
      "1 2\n"
    ],
    "expect": [
      "()(())\n",
      "-1\n"
    ],
    "sampleNotesUz": [
      "Tartib: ((())), (()()), (())(), ()(()), ()()(). To‘rtinchi yozuvning olti belgisi: (, ), (, (, ), ).",
      "Bir juft uchun faqat () mavjud; ikkinchi o‘rin yo‘q."
    ],
    "sampleNotesEn": [
      "The fourth sequence has the six characters: opening, closing, opening, opening, closing, closing; its text is ()(()).",
      "One pair permits only (), so there is no second sequence."
    ],
    "testInputs": [
      "3 4\n",
      "1 2\n",
      "1 1\n",
      "30 1\n",
      "30 1000000000000000000\n",
      "1 48\n",
      "1 39\n",
      "2 20\n",
      "2 11\n",
      "7 2\n",
      "7 1\n",
      "3 7\n",
      "6 10\n",
      "5 37\n",
      "7 6\n",
      "4 7\n",
      "7 3\n",
      "6 46\n",
      "5 31\n",
      "1 50\n",
      "1 32\n",
      "7 4\n",
      "4 42\n",
      "4 36\n",
      "1 23\n",
      "1 37\n",
      "5 20\n",
      "30 3814986502092304\n"
    ],
    "oracleOutputs": [
      "()(())\n",
      "-1\n",
      "()\n",
      "(((((((((((((((((((((((((((((())))))))))))))))))))))))))))))\n",
      "-1\n",
      "-1\n",
      "-1\n",
      "-1\n",
      "-1\n",
      "(((((()())))))\n",
      "((((((()))))))\n",
      "-1\n",
      "(((()()))())\n",
      "()(())()()\n",
      "(((((()))))())\n",
      "(()())()\n",
      "(((((())()))))\n",
      "((()))(())()\n",
      "()((())())\n",
      "-1\n",
      "-1\n",
      "(((((()))())))\n",
      "-1\n",
      "-1\n",
      "-1\n",
      "-1\n",
      "(()()()())\n",
      "()()()()()()()()()()()()()()()()()()()()()()()()()()()()()()\n"
    ],
    "sol": "int n;long long k;cin>>n>>k;long long d[31][31]={};d[0][0]=1;for(int c=0;c<=n;++c)for(int o=0;o<=c;++o)if(o||c){if(o)d[o][c]+=d[o-1][c];if(c>o)d[o][c]+=d[o][c-1];}string ans;if(k>d[n][n])ans=\"-1\";else{int o=n,c=n;while(c){long long left=o?d[o-1][c]:0;if(o&&k<=left){ans+='(';o--;}else{k-=left;ans+=')';c--;}}}cout<<ans<<'\\n';",
    "wrongNote": "Skips the last sequence beginning with an opening parenthesis at a branch.",
    "wrong": [
      "int n;long long k;cin>>n>>k;long long d[31][31]={};d[0][0]=1;for(int c=0;c<=n;++c)for(int o=0;o<=c;++o)if(o||c){if(o)d[o][c]+=d[o-1][c];if(c>o)d[o][c]+=d[o][c-1];}string ans;if(k>d[n][n])ans=\"-1\";else{int o=n,c=n;while(c){long long left=o?d[o-1][c]:0;if(o&&k<left){ans+='(';o--;}else{k-=left;ans+=')';c--;}}}cout<<ans<<'\\n';"
    ]
  },
  {
    "id": "C1074",
    "judge": "dp-balanced-sequences-exact-maximum-depth",
    "uz": "Eng katta ichma-ichlik aynan K",
    "en": "Maximum bracket depth exactly K",
    "topic": "math",
    "rating": 1800,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. n juftdan iborat to‘g‘ri qavslar ketma-ketliklari orasida eng katta balansi aynan K bo‘lganlarini sanang. Balans prefiksdagi ochuvchi qavslar sonidan yopuvchilar sonini ayirishdir; u manfiy bo‘lmaydi va yakunda 0. Eng katta balans qavslar ichma-ichligi chuqurligidir. Javobni 10^9+7 modulida chiqaring; n=0 uchun bo‘sh yozuv chuqurligi 0.",
    "statementEn": "You are given one independent instance of the following task. Count balanced parenthesis sequences of n pairs whose greatest prefix balance is exactly K. Balance is opening count minus closing count; it never becomes negative and ends at zero. The greatest balance is the maximum nesting depth. Output the count modulo 10^9+7. For n=0, the empty sequence has depth zero.",
    "inputUz": "Yagona qatorda n,K.",
    "inputEn": "The only line contains n,K.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "0 ≤ n ≤ 100",
      "0 ≤ K ≤ n+1"
    ],
    "constraintListUz": [
      "0 ≤ n ≤ 100",
      "0 ≤ K ≤ n+1"
    ],
    "sampleInputs": [
      "3 2\n",
      "2 1\n"
    ],
    "expect": [
      "3\n",
      "1\n"
    ],
    "sampleNotesUz": [
      "Mos yozuvlar (()()), (())() va ()(()). Har birining eng katta balansi 2, jami 3.",
      "()() chuqurligi 1, (()) chuqurligi 2; faqat birinchisi mos."
    ],
    "sampleNotesEn": [
      "The valid sequences are (()()), (())() and ()(()). Each reaches balance two and never three.",
      "()() has depth one and (()) depth two, so only the first qualifies."
    ],
    "testInputs": [
      "3 2\n",
      "2 1\n",
      "0 0\n",
      "0 1\n",
      "6 4\n",
      "1 2\n",
      "6 2\n",
      "8 6\n",
      "1 1\n",
      "5 6\n",
      "8 9\n",
      "4 0\n",
      "7 4\n",
      "2 2\n",
      "3 4\n",
      "8 4\n",
      "4 2\n",
      "7 3\n",
      "2 0\n",
      "2 3\n",
      "4 1\n",
      "6 6\n"
    ],
    "oracleOutputs": [
      "3\n",
      "1\n",
      "1\n",
      "0\n",
      "33\n",
      "0\n",
      "31\n",
      "75\n",
      "1\n",
      "0\n",
      "0\n",
      "0\n",
      "132\n",
      "1\n",
      "0\n",
      "484\n",
      "7\n",
      "169\n",
      "0\n",
      "0\n",
      "1\n",
      "1\n"
    ],
    "sol": "int n,K;cin>>n>>K;const long long M=1000000007;auto bounded=[&](int limit){if(limit<0)return 0LL;vector<long long>d(n+1);d[0]=1;for(int pos=0;pos<2*n;++pos){vector<long long>e(n+1);for(int b=0;b<=min(n,limit);++b){if(b+1<=min(n,limit))e[b+1]=(e[b+1]+d[b])%M;if(b)e[b-1]=(e[b-1]+d[b])%M;}d=e;}return d[0];};long long ans=(bounded(K)-bounded(K-1)+M)%M;cout<<ans<<\"\\n\";",
    "wrongNote": "Counts depth at most K rather than exactly K.",
    "wrong": [
      "int n,K;cin>>n>>K;const long long M=1000000007;auto bounded=[&](int limit){if(limit<0)return 0LL;vector<long long>d(n+1);d[0]=1;for(int pos=0;pos<2*n;++pos){vector<long long>e(n+1);for(int b=0;b<=min(n,limit);++b){if(b+1<=min(n,limit))e[b+1]=(e[b+1]+d[b])%M;if(b)e[b-1]=(e[b-1]+d[b])%M;}d=e;}return d[0];};long long ans=(bounded(K)+M)%M;cout<<ans<<\"\\n\";"
    ]
  }
];
