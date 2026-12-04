// 10 original AlgoYo‘l tasks. oracleOutputs were independently computed in Python.
export default [
  {
    "id": "A885",
    "judge": "math-next-strict-palindrome",
    "uz": "Keyingi palindrom son",
    "en": "The next strictly larger palindrome",
    "topic": "math",
    "rating": 1000,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. Musbat n sonidan qat’iy katta bo‘lgan eng kichik palindrom butun sonni toping. Palindromning odatiy o‘nlik yozuvi chapdan va o‘ngdan bir xil o‘qiladi. Yozuv boshida ortiqcha nollar bo‘lmaydi. n ning o‘zi palindrom bo‘lsa ham, uni javob sifatida olish mumkin emas; undan kattaroq son kerak.",
    "statementEn": "You are given one independent instance of the following task. Find the smallest integer strictly greater than the positive integer n whose usual decimal representation is a palindrome. A palindrome reads identically from left to right and from right to left. Leading zeroes are forbidden. Even when n is itself a palindrome, the answer must be larger than n.",
    "inputUz": "Yagona qatorda n beriladi.",
    "inputEn": "The only line contains n.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ n ≤ 10^6"
    ],
    "constraintListUz": [
      "1 ≤ n ≤ 10^6"
    ],
    "sampleInputs": [
      "99\n",
      "123\n"
    ],
    "expect": [
      "101\n",
      "131\n"
    ],
    "sampleNotesUz": [
      "99 dan keyingi eng kichik palindrom 101; 99 ning o‘zi olinmaydi.",
      "124 dan 130 gacha palindrom yo‘q; 131 mos keladi."
    ],
    "sampleNotesEn": [
      "After 99, the first palindrome is 101; 99 itself is excluded.",
      "None of 124 through 130 is a palindrome; 131 is the first one."
    ],
    "testInputs": [
      "99\n",
      "123\n",
      "1\n",
      "9\n",
      "10\n",
      "11\n",
      "999\n",
      "1000\n",
      "999999\n",
      "1000000\n",
      "766094\n",
      "514078\n",
      "8216\n",
      "369799\n",
      "86864\n",
      "214028\n",
      "807330\n",
      "180763\n",
      "104967\n",
      "553601\n",
      "874423\n",
      "587477\n",
      "213603\n",
      "390138\n",
      "184433\n",
      "578220\n",
      "673872\n",
      "351682\n",
      "923102\n",
      "22076\n"
    ],
    "oracleOutputs": [
      "101\n",
      "131\n",
      "2\n",
      "11\n",
      "11\n",
      "22\n",
      "1001\n",
      "1001\n",
      "1000001\n",
      "1000001\n",
      "766667\n",
      "514415\n",
      "8228\n",
      "369963\n",
      "86868\n",
      "214412\n",
      "807708\n",
      "181181\n",
      "105501\n",
      "554455\n",
      "874478\n",
      "587785\n",
      "214412\n",
      "391193\n",
      "184481\n",
      "578875\n",
      "674476\n",
      "352253\n",
      "923329\n",
      "22122\n"
    ],
    "sol": "int n;cin>>n;long long ans=n+1;while(true){string s=to_string(ans),t=s;reverse(t.begin(),t.end());if(s==t)break;++ans;}cout<<ans<<\"\\n\";",
    "wrongNote": "Incorrectly allows the input itself.",
    "wrong": [
      "int n;cin>>n;long long ans=n;while(true){string s=to_string(ans),t=s;reverse(t.begin(),t.end());if(s==t)break;++ans;}cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "A886",
    "judge": "math-enclosing-prime-gap",
    "uz": "Ikki tub son orasida",
    "en": "Between two primes",
    "topic": "math",
    "rating": 1000,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. n soni uchun p ≤ n ≤ q bo‘ladigan eng katta tub p va eng kichik tub q sonlarini tanlang. q − p farqini toping. Tub son faqat 1 va o‘ziga bo‘linadigan, 1 dan katta musbat butun sondir. n tub bo‘lsa ikkala chegara ham n ga teng bo‘ladi; aks holda uni ikki tomondan o‘rab turgan tub sonlar olinadi.",
    "statementEn": "You are given one independent instance of the following task. For an integer n, let p be the greatest prime not exceeding n and q the smallest prime not less than n. Find q − p. A prime is an integer greater than one with exactly two positive divisors. Both endpoints are allowed to equal n, so a prime input has gap zero; a composite input uses the surrounding primes.",
    "inputUz": "Yagona qatorda n beriladi.",
    "inputEn": "The only line contains n.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "2 ≤ n ≤ 10^6"
    ],
    "constraintListUz": [
      "2 ≤ n ≤ 10^6"
    ],
    "sampleInputs": [
      "12\n",
      "13\n"
    ],
    "expect": [
      "2\n",
      "0\n"
    ],
    "sampleNotesUz": [
      "12 ni 11 va 13 tub sonlari o‘rab turadi: 13−11=2.",
      "13 tub, shuning uchun ikkala chegara ham 13."
    ],
    "sampleNotesEn": [
      "The enclosing primes are 11 and 13, giving 13−11=2.",
      "Since 13 is prime, both endpoints equal 13."
    ],
    "testInputs": [
      "12\n",
      "13\n",
      "2\n",
      "3\n",
      "4\n",
      "8\n",
      "25\n",
      "999983\n",
      "1000000\n",
      "389747\n",
      "658082\n",
      "79729\n",
      "936380\n",
      "621819\n",
      "390103\n",
      "189960\n",
      "937975\n",
      "724687\n",
      "983691\n",
      "395410\n",
      "618352\n",
      "8640\n",
      "490039\n",
      "524977\n",
      "578622\n",
      "418386\n",
      "205746\n",
      "2590\n",
      "592590\n"
    ],
    "oracleOutputs": [
      "2\n",
      "0\n",
      "0\n",
      "0\n",
      "2\n",
      "4\n",
      "6\n",
      "0\n",
      "20\n",
      "6\n",
      "32\n",
      "58\n",
      "12\n",
      "22\n",
      "6\n",
      "12\n",
      "22\n",
      "70\n",
      "40\n",
      "22\n",
      "12\n",
      "12\n",
      "24\n",
      "10\n",
      "26\n",
      "10\n",
      "38\n",
      "12\n",
      "8\n"
    ],
    "sol": "int n;cin>>n;auto prime=[](int v){if(v<2)return false;for(int d=2;1LL*d*d<=v;++d)if(v%d==0)return false;return true;};int l=n,r=n;while(!prime(l))--l;while(!prime(r))++r;long long ans=r-l;cout<<ans<<\"\\n\";",
    "wrongNote": "Excludes prime endpoints.",
    "wrong": [
      "int n;cin>>n;auto prime=[](int v){if(v<2)return false;for(int d=2;1LL*d*d<=v;++d)if(v%d==0)return false;return true;};int l=max(2,n-1),r=n+1;while(!prime(l))--l;while(!prime(r))++r;long long ans=r-l;cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "A887",
    "judge": "math-multiplicative-persistence",
    "uz": "Raqamlar ko‘paytmasi zanjiri",
    "en": "A chain of digit products",
    "topic": "math",
    "rating": 900,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. Manfiy bo‘lmagan n soniga quyidagi amal qo‘llanadi: uning barcha o‘nlik raqamlarini ko‘paytirib, n o‘rniga natija yoziladi. Son bir xonali bo‘lganda jarayon to‘xtaydi. To‘xtashgacha bajarilgan amallar sonini chiqaring. Dastlabki son bir xonali bo‘lsa, hech qanday amal bajarilmaydi; raqamlar orasidagi nollar ham ko‘paytmada qatnashadi.",
    "statementEn": "You are given one independent instance of the following task. Repeatedly replace the nonnegative integer n by the product of all digits in its decimal representation. Stop as soon as the current value has only one digit. Report the number of replacements, not the final digit. A one-digit input requires zero replacements, and zero digits participate in the product like every other digit.",
    "inputUz": "Yagona qatorda n beriladi.",
    "inputEn": "The only line contains n.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "0 ≤ n ≤ 10^12"
    ],
    "constraintListUz": [
      "0 ≤ n ≤ 10^12"
    ],
    "sampleInputs": [
      "39\n",
      "10\n"
    ],
    "expect": [
      "3\n",
      "1\n"
    ],
    "sampleNotesUz": [
      "39 → 27 → 14 → 4: uchta almashtirish.",
      "10 ning raqamlari ko‘paytmasi 0; bir amaldan so‘ng bir xonali son qoladi."
    ],
    "sampleNotesEn": [
      "39 → 27 → 14 → 4 takes three replacements.",
      "The digits of 10 multiply to zero, so one replacement is enough."
    ],
    "testInputs": [
      "39\n",
      "10\n",
      "0\n",
      "9\n",
      "77\n",
      "999\n",
      "1000000000000\n",
      "980527253538\n",
      "860144572100\n",
      "546159917489\n",
      "627258585292\n",
      "222087699311\n",
      "291991937178\n",
      "646717518347\n",
      "426007402135\n",
      "666589126838\n",
      "243834220271\n",
      "13454127014\n",
      "853356944234\n",
      "56127902950\n",
      "263924516991\n",
      "529268956723\n",
      "307716950199\n",
      "535212391388\n",
      "3291056984\n",
      "824311627560\n",
      "902943652170\n"
    ],
    "oracleOutputs": [
      "3\n",
      "1\n",
      "0\n",
      "0\n",
      "4\n",
      "4\n",
      "1\n",
      "1\n",
      "1\n",
      "2\n",
      "2\n",
      "1\n",
      "3\n",
      "2\n",
      "1\n",
      "2\n",
      "1\n",
      "1\n",
      "2\n",
      "1\n",
      "2\n",
      "2\n",
      "1\n",
      "2\n",
      "1\n",
      "1\n",
      "1\n"
    ],
    "sol": "long long n;cin>>n;long long ans=0;while(n>=10){long long p=1;while(n){p*=n%10;n/=10;}n=p;++ans;}cout<<ans<<\"\\n\";",
    "wrongNote": "Stops too early at ten.",
    "wrong": [
      "long long n;cin>>n;long long ans=0;while(n>10){long long p=1;while(n){p*=n%10;n/=10;}n=p;++ans;}cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B888",
    "judge": "math-first-factorial-multiple",
    "uz": "Birinchi mos faktorial",
    "en": "The first divisible factorial",
    "topic": "math",
    "rating": 1400,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. Musbat n soni berilgan. m! soni n ga qoldiqsiz bo‘linadigan eng kichik musbat m ni toping. Bu yerda m! = 1 · 2 · … · m. Javob sifatida faktorialning qiymati emas, uning m argumenti kerak. n = 1 uchun ham m musbat bo‘lishi shart, shuning uchun eng kichik ruxsat etilgan argument tanlanadi.",
    "statementEn": "You are given one independent instance of the following task. Given a positive integer n, find the smallest positive integer m for which m! is divisible by n. The factorial m! is the product of all integers from 1 through m. Output the argument m, rather than the factorial itself. The requirement that m be positive still applies when n equals 1.",
    "inputUz": "Yagona qatorda n beriladi.",
    "inputEn": "The only line contains n.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ n ≤ 100000"
    ],
    "constraintListUz": [
      "1 ≤ n ≤ 100000"
    ],
    "sampleInputs": [
      "12\n",
      "1\n"
    ],
    "expect": [
      "4\n",
      "1\n"
    ],
    "sampleNotesUz": [
      "3!=6 soni 12 ga bo‘linmaydi, 4!=24 esa bo‘linadi.",
      "1!=1 soni 1 ga bo‘linadi va 1 eng kichik musbat argument."
    ],
    "sampleNotesEn": [
      "3!=6 is not divisible by 12, but 4!=24 is.",
      "1!=1 is divisible by one and uses the smallest positive argument."
    ],
    "testInputs": [
      "12\n",
      "1\n",
      "8\n",
      "16\n",
      "25\n",
      "27\n",
      "49\n",
      "99991\n",
      "100000\n",
      "46417\n",
      "23667\n",
      "66717\n",
      "43238\n",
      "24338\n",
      "31438\n",
      "88777\n",
      "16085\n",
      "4658\n",
      "89383\n",
      "77466\n",
      "12874\n",
      "47096\n",
      "87220\n",
      "82723\n"
    ],
    "oracleOutputs": [
      "4\n",
      "1\n",
      "4\n",
      "6\n",
      "10\n",
      "9\n",
      "14\n",
      "99991\n",
      "25\n",
      "349\n",
      "23\n",
      "353\n",
      "1663\n",
      "283\n",
      "1429\n",
      "6829\n",
      "3217\n",
      "137\n",
      "226\n",
      "12911\n",
      "157\n",
      "58\n",
      "89\n",
      "82723\n"
    ],
    "sol": "int n;cin>>n;long long ans=1,f=1;while(f%n){++ans;f=f*ans%n;}cout<<ans<<\"\\n\";",
    "wrongNote": "Checks m rather than m factorial.",
    "wrong": [
      "int n;cin>>n;long long ans=1,f=1;while(f%n){++ans;f=ans%n;}cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B889",
    "judge": "math-sum-gcd-with-n",
    "uz": "Umumiy bo‘luvchilar yig‘indisi",
    "en": "Summing gcd with n",
    "topic": "math",
    "rating": 1200,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. 1 dan n gacha bo‘lgan har bir i butun soni uchun i va n ning eng katta umumiy bo‘luvchisini oling. Olingan n ta sonning yig‘indisini chiqaring. Eng katta umumiy bo‘luvchi — ikkala sonni ham qoldiqsiz bo‘ladigan eng katta musbat son. i = n ham yig‘indiga kiradi.",
    "statementEn": "You are given one independent instance of the following task. For each integer i from 1 through n inclusive, take the greatest common divisor of i and n. Find the sum of these n values. The greatest common divisor is the largest positive integer dividing both arguments. The pair with i = n is included, and repeated divisor values must be counted once for every index producing them.",
    "inputUz": "Yagona qatorda n beriladi.",
    "inputEn": "The only line contains n.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ n ≤ 10^6"
    ],
    "constraintListUz": [
      "1 ≤ n ≤ 10^6"
    ],
    "sampleInputs": [
      "6\n",
      "1\n"
    ],
    "expect": [
      "15\n",
      "1\n"
    ],
    "sampleNotesUz": [
      "EKUB qiymatlari 1,2,3,2,1,6 bo‘lib, yig‘indisi 15.",
      "Yagona juftlik (1,1); uning EKUB qiymati 1."
    ],
    "sampleNotesEn": [
      "The gcd values are 1,2,3,2,1,6 and sum to 15.",
      "The only pair is (1,1), whose gcd is one."
    ],
    "testInputs": [
      "6\n",
      "1\n",
      "2\n",
      "12\n",
      "30\n",
      "1000000\n",
      "160\n",
      "175\n",
      "36\n",
      "161\n",
      "14\n",
      "122\n",
      "80\n",
      "189\n",
      "149\n",
      "166\n",
      "143\n",
      "131\n",
      "61\n",
      "7\n",
      "71\n",
      "59\n",
      "54\n",
      "106\n",
      "70\n"
    ],
    "oracleOutputs": [
      "15\n",
      "1\n",
      "3\n",
      "40\n",
      "135\n",
      "23200000\n",
      "1008\n",
      "845\n",
      "168\n",
      "585\n",
      "39\n",
      "363\n",
      "432\n",
      "1053\n",
      "297\n",
      "495\n",
      "525\n",
      "261\n",
      "121\n",
      "13\n",
      "141\n",
      "117\n",
      "243\n",
      "315\n",
      "351\n"
    ],
    "sol": "int n;cin>>n;long long ans=0;for(int i=1;i<=n;++i)ans+=gcd(i,n);cout<<ans<<\"\\n\";",
    "wrongNote": "Omits the final gcd(n,n).",
    "wrong": [
      "int n;cin>>n;long long ans=0;for(int i=1;i<n;++i)ans+=gcd(i,n);cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B890",
    "judge": "math-inverse-composite-modulus",
    "uz": "Murakkab modulda teskari son",
    "en": "An inverse with a composite modulus",
    "topic": "math",
    "rating": 1500,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. a va m butun sonlari berilgan. 0 ≤ x < m oraliqdan a · x ni m ga bo‘lganda qoldiq 1 bo‘ladigan x ni toping. Bunday x mavjud bo‘lmasa -1 chiqaring. m tub bo‘lishi kafolatlanmagan. Javobni manfiy vakil sifatida emas, aynan ko‘rsatilgan oraliqdagi qiymat sifatida chiqaring; mavjud bo‘lsa bu qiymat yagona.",
    "statementEn": "You are given one independent instance of the following task. Given integers a and m, find an integer x in the range 0 ≤ x < m such that a · x leaves remainder 1 when divided by m. If no such integer exists, print -1. The modulus m is not necessarily prime. Output the representative in the specified nonnegative range; when an inverse exists, this representative is unique.",
    "inputUz": "Yagona qatorda a va m beriladi.",
    "inputEn": "The only line contains a and m.",
    "outputUz": "Javobni yagona qatorda chiqaring. Mavjud bo‘lmasa -1 chiqaring.",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "0 ≤ a ≤ 10^9",
      "2 ≤ m ≤ 100000"
    ],
    "constraintListUz": [
      "0 ≤ a ≤ 10^9",
      "2 ≤ m ≤ 100000"
    ],
    "sampleInputs": [
      "3 10\n",
      "6 9\n"
    ],
    "expect": [
      "7\n",
      "-1\n"
    ],
    "sampleNotesUz": [
      "3·7=21 va 21 ni 10 ga bo‘lganda qoldiq 1.",
      "6·x ni 9 ga bo‘lgandagi qoldiq 0,3 yoki 6; 1 hosil bo‘lmaydi."
    ],
    "sampleNotesEn": [
      "3·7=21 leaves remainder one modulo ten.",
      "Multiples of six have residues 0,3 or 6 modulo nine, never one."
    ],
    "testInputs": [
      "3 10\n",
      "6 9\n",
      "0 2\n",
      "1 2\n",
      "10 17\n",
      "1000000000 99991\n",
      "9151 149\n",
      "3976 106\n",
      "4577 64\n",
      "2742 49\n",
      "786 108\n",
      "1840 132\n",
      "6295 89\n",
      "5092 75\n",
      "7472 168\n",
      "1236 177\n",
      "1651 145\n",
      "6769 99\n",
      "5865 112\n",
      "4138 109\n",
      "7219 177\n",
      "6933 187\n",
      "5736 21\n",
      "8119 160\n",
      "5344 109\n",
      "162 82\n"
    ],
    "oracleOutputs": [
      "7\n",
      "-1\n",
      "-1\n",
      "1\n",
      "12\n",
      "32096\n",
      "137\n",
      "-1\n",
      "33\n",
      "24\n",
      "-1\n",
      "-1\n",
      "63\n",
      "28\n",
      "-1\n",
      "-1\n",
      "101\n",
      "91\n",
      "41\n",
      "27\n",
      "163\n",
      "147\n",
      "-1\n",
      "39\n",
      "73\n",
      "-1\n"
    ],
    "sol": "long long a,m;cin>>a>>m;long long ans=-1;for(long long x=0;x<m;++x)if(a*x%m==1){ans=x;break;}cout<<ans<<\"\\n\";",
    "wrongNote": "Uses remainder zero instead of one.",
    "wrong": [
      "long long a,m;cin>>a>>m;long long ans=-1;for(long long x=0;x<m;++x)if(a*x%m==0){ans=x;break;}cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B891",
    "judge": "math-proper-fractions-count",
    "uz": "Har xil oddiy kasrlar",
    "en": "Distinct proper fractions",
    "topic": "math",
    "rating": 1300,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. 0 dan qat’iy katta va 1 dan qat’iy kichik bo‘lgan kasrlar orasidan maxraji n dan oshmaydiganlarini qarang. Bir xil ratsional qiymat beradigan yozuvlar bitta kasr hisoblanadi: masalan, 1/2 va 2/4 alohida sanalmaydi. Nechta har xil qiymat borligini chiqaring. Surat va maxraj musbat butun sonlar bo‘lishi kerak; 0 va 1 javoblar to‘plamiga kirmaydi.",
    "statementEn": "You are given one independent instance of the following task. Consider fractions strictly between zero and one whose positive integer denominator does not exceed n. Count distinct rational values, so two representations such as 1/2 and 2/4 contribute only one value. Numerators must also be positive integers. Neither zero nor one belongs to the set being counted, and denominators smaller than n are allowed.",
    "inputUz": "Yagona qatorda n beriladi.",
    "inputEn": "The only line contains n.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ n ≤ 500"
    ],
    "constraintListUz": [
      "1 ≤ n ≤ 500"
    ],
    "sampleInputs": [
      "4\n",
      "1\n"
    ],
    "expect": [
      "5\n",
      "0\n"
    ],
    "sampleNotesUz": [
      "Mos qiymatlar 1/2, 1/3, 2/3, 1/4 va 3/4.",
      "Maxraj 1 bo‘lganda 0 va 1 orasida musbat oddiy kasr yo‘q."
    ],
    "sampleNotesEn": [
      "The values are 1/2, 1/3, 2/3, 1/4 and 3/4.",
      "Denominator one permits no fraction strictly between zero and one."
    ],
    "testInputs": [
      "4\n",
      "1\n",
      "2\n",
      "3\n",
      "10\n",
      "500\n",
      "9\n",
      "19\n",
      "40\n",
      "29\n",
      "22\n",
      "58\n",
      "67\n",
      "28\n",
      "64\n",
      "46\n",
      "53\n",
      "44\n",
      "50\n",
      "60\n",
      "25\n",
      "21\n"
    ],
    "oracleOutputs": [
      "5\n",
      "0\n",
      "1\n",
      "3\n",
      "31\n",
      "76115\n",
      "27\n",
      "119\n",
      "489\n",
      "269\n",
      "149\n",
      "1027\n",
      "1393\n",
      "241\n",
      "1259\n",
      "649\n",
      "881\n",
      "603\n",
      "773\n",
      "1101\n",
      "199\n",
      "139\n"
    ],
    "sol": "int n;cin>>n;long long ans=0;for(int b=2;b<=n;++b)for(int a=1;a<b;++a)if(gcd(a,b)==1)++ans;cout<<ans<<\"\\n\";",
    "wrongNote": "Counts reducible representations rather than distinct rational values.",
    "wrong": [
      "int n;cin>>n;long long ans=0;for(int b=2;b<=n;++b)for(int a=1;a<b;++a)if(gcd(a,b)!=1)++ans;cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B892",
    "judge": "math-least-with-k-divisors",
    "uz": "Aynan k ta bo‘luvchi",
    "en": "Exactly k divisors",
    "topic": "math",
    "rating": 1400,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. k musbat soni berilgan. Aynan k ta musbat bo‘luvchiga ega bo‘lgan eng kichik musbat butun sonni toping. Bo‘luvchilar orasida 1 va sonning o‘zi ham hisoblanadi; bir xil bo‘luvchi qayta sanalmaydi. Kirishdagi k uchun javob 10^6 dan oshmasligi kafolatlanadi. Faqat eng kichik sonni chiqaring, uning bo‘luvchilarini sanab chiqarish kerak emas.",
    "statementEn": "You are given one independent instance of the following task. Given a positive integer k, find the smallest positive integer having exactly k positive divisors. Both one and the number itself are included among the divisors, and a divisor is never counted twice. For the supplied k, the answer is guaranteed not to exceed one million. Output the smallest number, not its divisor list.",
    "inputUz": "Yagona qatorda k beriladi.",
    "inputEn": "The only line contains k.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ k ≤ 16"
    ],
    "constraintListUz": [
      "1 ≤ k ≤ 16"
    ],
    "sampleInputs": [
      "4\n",
      "3\n"
    ],
    "expect": [
      "6\n",
      "4\n"
    ],
    "sampleNotesUz": [
      "6 ning bo‘luvchilari 1,2,3,6; undan kichik sonlarda to‘rtta bo‘luvchi yo‘q.",
      "4 ning bo‘luvchilari 1,2,4; u uch bo‘luvchili eng kichik son."
    ],
    "sampleNotesEn": [
      "Six has divisors 1,2,3,6, and no smaller integer has four divisors.",
      "Four has divisors 1,2,4 and is the smallest with three divisors."
    ],
    "testInputs": [
      "4\n",
      "3\n",
      "1\n",
      "2\n",
      "5\n",
      "6\n",
      "7\n",
      "8\n",
      "9\n",
      "10\n",
      "11\n",
      "12\n",
      "13\n",
      "14\n",
      "15\n",
      "16\n"
    ],
    "oracleOutputs": [
      "6\n",
      "4\n",
      "1\n",
      "2\n",
      "16\n",
      "12\n",
      "64\n",
      "24\n",
      "36\n",
      "48\n",
      "1024\n",
      "60\n",
      "4096\n",
      "192\n",
      "144\n",
      "120\n"
    ],
    "sol": "int k;cin>>k;long long ans=1;while(true){int c=0;for(long long d=1;d*d<=ans;++d)if(ans%d==0)c+=(d*d==ans?1:2);if(c==k)break;++ans;}cout<<ans<<\"\\n\";",
    "wrongNote": "Accepts more than the required divisor count.",
    "wrong": [
      "int k;cin>>k;long long ans=1;while(true){int c=0;for(long long d=1;d*d<=ans;++d)if(ans%d==0)c+=(d*d==ans?1:2);if(c>=k)break;++ans;}cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "B893",
    "judge": "math-kth-smooth-235",
    "uz": "Faqat uchta tub ko‘paytuvchi",
    "en": "Only three prime factors",
    "topic": "math",
    "rating": 1400,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. Musbat sonning barcha tub bo‘luvchilari 2, 3 yoki 5 bo‘lsa, uni mos son deb ataymiz. 1 ham mos son hisoblanadi. Mos sonlarni o‘sish tartibida, takrorlamasdan joylashtiring va n-o‘rindagi sonni chiqaring. O‘rinlar 1 dan sanaladi. Masalan, bir sonni turli ko‘paytmalar bilan yozish mumkinligi uni ketma-ketlikda qayta paydo qilmaydi.",
    "statementEn": "You are given one independent instance of the following task. Call a positive integer suitable when every prime dividing it is one of 2, 3 and 5. The integer one is suitable too. List all suitable integers in strictly increasing order without repetitions and output the n-th one, using one-based positions. Different factorizations of the same value do not create different entries in this sequence.",
    "inputUz": "Yagona qatorda n beriladi.",
    "inputEn": "The only line contains n.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ n ≤ 1000"
    ],
    "constraintListUz": [
      "1 ≤ n ≤ 1000"
    ],
    "sampleInputs": [
      "10\n",
      "1\n"
    ],
    "expect": [
      "12\n",
      "1\n"
    ],
    "sampleNotesUz": [
      "Boshlanishi 1,2,3,4,5,6,8,9,10,12; o‘ninchi son 12.",
      "1 ham mos son va tartibdagi birinchi element."
    ],
    "sampleNotesEn": [
      "The sequence begins 1,2,3,4,5,6,8,9,10,12, so the tenth entry is 12.",
      "One qualifies and is the first entry."
    ],
    "testInputs": [
      "10\n",
      "1\n",
      "2\n",
      "7\n",
      "20\n",
      "100\n",
      "1000\n",
      "71\n",
      "15\n",
      "6\n",
      "30\n",
      "55\n",
      "41\n",
      "93\n",
      "64\n",
      "75\n",
      "4\n",
      "89\n",
      "68\n",
      "12\n",
      "67\n",
      "8\n",
      "90\n",
      "16\n",
      "29\n",
      "39\n",
      "99\n"
    ],
    "oracleOutputs": [
      "12\n",
      "1\n",
      "2\n",
      "8\n",
      "36\n",
      "1536\n",
      "51200000\n",
      "600\n",
      "24\n",
      "6\n",
      "80\n",
      "300\n",
      "150\n",
      "1250\n",
      "450\n",
      "675\n",
      "4\n",
      "1125\n",
      "512\n",
      "16\n",
      "500\n",
      "9\n",
      "1152\n",
      "25\n",
      "75\n",
      "135\n",
      "1500\n"
    ],
    "sol": "int n;cin>>n;set<long long>s{1};long long ans=1;while(n--){ans=*s.begin();s.erase(s.begin());for(int p:{2,3,5})s.insert(ans*p);}cout<<ans<<\"\\n\";",
    "wrongNote": "Counts duplicate products as different values.",
    "wrong": [
      "int n;cin>>n;multiset<long long>s{1};long long ans=1;while(n--){ans=*s.begin();s.erase(s.begin());for(int p:{2,3,5})s.insert(ans*p);}cout<<ans<<\"\\n\";"
    ]
  },
  {
    "id": "A894",
    "judge": "math-total-nonzero-digits",
    "uz": "Yozuvlardagi nol bo‘lmagan raqamlar",
    "en": "All nonzero digits",
    "topic": "math",
    "rating": 1100,
    "tag": "Number theory",
    "timeLimitMs": 2000,
    "memoryMb": 256,
    "statementUz": "Bitta mustaqil holat beriladi. 1 dan n gacha bo‘lgan barcha butun sonlarni odatiy o‘nlik yozuvida yozib chiqing. Ushbu yozuvlarda uchragan nol bo‘lmagan raqamlarning umumiy sonini toping. Raqamlarning qiymatlari yig‘ilmaydi, faqat nechta ekanligi sanaladi. Har bir son boshida ortiqcha nol bo‘lmaydi; bir raqam bir necha yozuvda uchrasa, uning har bir uchrashi alohida hisoblanadi.",
    "statementEn": "You are given one independent instance of the following task. Write every integer from 1 through n in its ordinary decimal representation. Count the total number of occurrences of nonzero digits in all these representations. You are counting occurrences, not adding digit values. No representation has leading zeroes, and equal digits occurring in different positions or different numbers are counted separately.",
    "inputUz": "Yagona qatorda n beriladi.",
    "inputEn": "The only line contains n.",
    "outputUz": "Javobni yagona qatorda chiqaring. ",
    "outputEn": "Print the required answer on one line.",
    "constraintList": [
      "1 ≤ n ≤ 100000"
    ],
    "constraintListUz": [
      "1 ≤ n ≤ 100000"
    ],
    "sampleInputs": [
      "10\n",
      "1\n"
    ],
    "expect": [
      "10\n",
      "1\n"
    ],
    "sampleNotesUz": [
      "1 dan 9 gacha to‘qqizta, 10 yozuvida esa bitta nol bo‘lmagan raqam bor.",
      "Faqat 1 yoziladi va unda bitta nol bo‘lmagan raqam bor."
    ],
    "sampleNotesEn": [
      "One through nine contribute nine occurrences, and 10 contributes one more.",
      "Only 1 is written, containing one nonzero digit."
    ],
    "testInputs": [
      "10\n",
      "1\n",
      "9\n",
      "20\n",
      "101\n",
      "100000\n",
      "34\n",
      "928\n",
      "758\n",
      "265\n",
      "392\n",
      "461\n",
      "984\n",
      "742\n",
      "496\n",
      "740\n",
      "645\n",
      "483\n",
      "308\n",
      "768\n",
      "943\n",
      "18\n",
      "815\n",
      "77\n",
      "595\n",
      "268\n"
    ],
    "oracleOutputs": [
      "10\n",
      "1\n",
      "9\n",
      "29\n",
      "183\n",
      "450001\n",
      "56\n",
      "2494\n",
      "2021\n",
      "641\n",
      "999\n",
      "1189\n",
      "2656\n",
      "1974\n",
      "1291\n",
      "1968\n",
      "1703\n",
      "1253\n",
      "757\n",
      "2050\n",
      "2537\n",
      "26\n",
      "2176\n",
      "138\n",
      "1568\n",
      "650\n"
    ],
    "sol": "int n;cin>>n;long long ans=0;for(int i=1;i<=n;++i)for(int x=i;x;x/=10)ans+=(x%10!=0);cout<<ans<<\"\\n\";",
    "wrongNote": "Counts zero digits instead.",
    "wrong": [
      "int n;cin>>n;long long ans=0;for(int i=1;i<=n;++i)for(int x=i;x;x/=10)ans+=(x%10==0);cout<<ans<<\"\\n\";"
    ]
  }
];
