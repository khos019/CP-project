"""Original bilingual AlgoYo‘l tasks 885–984, with independent Python oracles.

Seed: 20261204. Regeneration does not modify the application bank.
Every sample and small/random test is evaluated here before C++ verification;
large closed-form cases additionally check boundaries and 64-bit totals.
"""
import json,random,math,itertools,collections,functools,pathlib
R=random.Random(20261204); P=[]
ARR='int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;'
OUT='cout<<ans<<"\\n";'
def add(slug,uz,en,topic,rating,descuz,descen,io_uz,io_en,cons,sol,mutation,cases,oracle,notes=None):
    print('authoring',885+len(P),slug,flush=True); num=885+len(P); pref='A' if rating<1200 else 'B' if rating<1800 else 'C'
    cases=list(dict.fromkeys(cases)); expected=[str(oracle(c)).strip()+'\n' for c in cases]
    old,new,bug=mutation
    assert old in sol,(slug,old)
    wrong=sol.replace(old,new,1)
    assert wrong!=sol
    baseuz='Bitta mustaqil holat beriladi. '+descuz
    baseen='You are given one independent instance of the following task. '+descen
    assert len(baseuz)>=250,(slug,len(baseuz));assert len(baseen)>=250,(slug,len(baseen))
    p=dict(id=pref+str(num),judge=slug,uz=uz,en=en,topic=topic,rating=rating,tag={'math':'Number theory','strings':'Strings','data-structures':'Arrays and stacks','graphs':'Graphs','trees':'Trees','dynamic-programming':'Dynamic programming','greedy':'Greedy','geometry':'Geometry','backtracking':'Combinatorics','advanced-cp':'Advanced'}.get(topic,'Algorithms'),timeLimitMs=2000,memoryMb=256,statementUz=baseuz,statementEn=baseen,inputUz=io_uz,inputEn=io_en,outputUz='Javobni yagona qatorda chiqaring. '+('Mavjud bo‘lmasa -1 chiqaring.' if '-1' in descuz else ''),outputEn='Print the required answer on one line.',constraintList=cons,constraintListUz=cons.copy(),sampleInputs=cases[:2],expect=expected[:2],sampleNotesUz=[n[0] for n in notes] if notes else [f'Bu kirish uchun ta’rifdagi shartlarni qo‘llaganda javob {e.strip()} bo‘ladi.' for e in expected[:2]],sampleNotesEn=[n[1] for n in notes] if notes else [f'For this input, applying the conditions in the statement gives {e.strip()}.' for e in expected[:2]],testInputs=cases,oracleOutputs=expected,sol=sol,wrongNote=bug,wrong=[wrong])
    P.append(p)
def ints(s):return list(map(int,s.split()))
def arrs(samples,lo=0,hi=9,limit=200):
    aa=samples+[[lo],[hi],[lo]*8,[hi]*8,[lo+i%(hi-lo+1) for i in range(8)],[lo+i%(hi-lo+1) for i in range(7,-1,-1)]]+[[R.randint(lo,hi) for _ in range(R.randint(1,14))] for _ in range(20)]+[[R.randint(lo,hi) for _ in range(limit)]]
    return [str(len(a))+'\n'+' '.join(map(str,a))+'\n' for a in aa]
def stringcases(samples,alphabet='abc',limit=200):return [s+'\n' for s in samples+list(alphabet)+[alphabet[0]*10,(alphabet*7)[:18]]+[''.join(R.choice(alphabet) for _ in range(R.randint(1,18))) for _ in range(24)]+[alphabet*(limit//len(alphabet))]]
# 885-894: ten different numerical tasks.
def nextpal(s):
    x=int(s)+1
    while str(x)!=str(x)[::-1]:x+=1
    return x
add('math-next-strict-palindrome','Keyingi palindrom son','The next strictly larger palindrome','math',1000,
'Musbat n sonidan qat’iy katta bo‘lgan eng kichik palindrom butun sonni toping. Palindromning odatiy o‘nlik yozuvi chapdan va o‘ngdan bir xil o‘qiladi. Yozuv boshida ortiqcha nollar bo‘lmaydi. n ning o‘zi palindrom bo‘lsa ham, uni javob sifatida olish mumkin emas; undan kattaroq son kerak.',
'Find the smallest integer strictly greater than the positive integer n whose usual decimal representation is a palindrome. A palindrome reads identically from left to right and from right to left. Leading zeroes are forbidden. Even when n is itself a palindrome, the answer must be larger than n.',
'Yagona qatorda n beriladi.','The only line contains n.',['1 ≤ n ≤ 10^6'],
r"""int n;cin>>n;long long ans=n+1;while(true){string s=to_string(ans),t=s;reverse(t.begin(),t.end());if(s==t)break;++ans;}"""+OUT,('ans=n+1','ans=n','Incorrectly allows the input itself.'),[str(x)+'\n' for x in [99,123,1,9,10,11,999,1000,999999,1000000]+[R.randint(1,1000000) for _ in range(20)]],nextpal,notes=[('99 dan keyingi eng kichik palindrom 101; 99 ning o‘zi olinmaydi.','After 99, the first palindrome is 101; 99 itself is excluded.'),('124 dan 130 gacha palindrom yo‘q; 131 mos keladi.','None of 124 through 130 is a palindrome; 131 is the first one.')])
def prime(x):return x>=2 and all(x%d for d in range(2,math.isqrt(x)+1))
def pg(s):
    n=int(s);l=n;r=n
    while not prime(l):l-=1
    while not prime(r):r+=1
    return r-l
add('math-enclosing-prime-gap','Ikki tub son orasida','Between two primes','math',1000,
'n soni uchun p ≤ n ≤ q bo‘ladigan eng katta tub p va eng kichik tub q sonlarini tanlang. q − p farqini toping. Tub son faqat 1 va o‘ziga bo‘linadigan, 1 dan katta musbat butun sondir. n tub bo‘lsa ikkala chegara ham n ga teng bo‘ladi; aks holda uni ikki tomondan o‘rab turgan tub sonlar olinadi.',
'For an integer n, let p be the greatest prime not exceeding n and q the smallest prime not less than n. Find q − p. A prime is an integer greater than one with exactly two positive divisors. Both endpoints are allowed to equal n, so a prime input has gap zero; a composite input uses the surrounding primes.',
'Yagona qatorda n beriladi.','The only line contains n.',['2 ≤ n ≤ 10^6'],
r"""int n;cin>>n;auto prime=[](int v){if(v<2)return false;for(int d=2;1LL*d*d<=v;++d)if(v%d==0)return false;return true;};int l=n,r=n;while(!prime(l))--l;while(!prime(r))++r;long long ans=r-l;"""+OUT,('int l=n,r=n','int l=n-1,r=n+1','Excludes prime endpoints.'),[str(x)+'\n' for x in [12,13,2,3,4,8,25,999983,1000000]+[R.randint(2,1000000) for _ in range(20)]],pg)
def persist(s):
    n=int(s);c=0
    while n>=10:n=math.prod(map(int,str(n)));c+=1
    return c
add('math-multiplicative-persistence','Raqamlar ko‘paytmasi zanjiri','A chain of digit products','math',900,
'Manfiy bo‘lmagan n soniga quyidagi amal qo‘llanadi: uning barcha o‘nlik raqamlarini ko‘paytirib, n o‘rniga natija yoziladi. Son bir xonali bo‘lganda jarayon to‘xtaydi. To‘xtashgacha bajarilgan amallar sonini chiqaring. Dastlabki son bir xonali bo‘lsa, hech qanday amal bajarilmaydi; raqamlar orasidagi nollar ham ko‘paytmada qatnashadi.',
'Repeatedly replace the nonnegative integer n by the product of all digits in its decimal representation. Stop as soon as the current value has only one digit. Report the number of replacements, not the final digit. A one-digit input requires zero replacements, and zero digits participate in the product like every other digit.',
'Yagona qatorda n beriladi.','The only line contains n.',['0 ≤ n ≤ 10^12'],
r"""long long n;cin>>n;long long ans=0;while(n>=10){long long p=1;while(n){p*=n%10;n/=10;}n=p;++ans;}"""+OUT,('while(n>=10)','while(n>10)','Stops too early at ten.'),[str(x)+'\n' for x in [39,10,0,9,77,999,1000000000000]+[R.randint(0,10**12) for _ in range(20)]],persist)
def facdiv(s):
    n=int(s);f=1;i=1
    while f%n:i+=1;f=f*i%n
    return i
add('math-first-factorial-multiple','Birinchi mos faktorial','The first divisible factorial','math',1400,
'Musbat n soni berilgan. m! soni n ga qoldiqsiz bo‘linadigan eng kichik musbat m ni toping. Bu yerda m! = 1 · 2 · … · m. Javob sifatida faktorialning qiymati emas, uning m argumenti kerak. n = 1 uchun ham m musbat bo‘lishi shart, shuning uchun eng kichik ruxsat etilgan argument tanlanadi.',
'Given a positive integer n, find the smallest positive integer m for which m! is divisible by n. The factorial m! is the product of all integers from 1 through m. Output the argument m, rather than the factorial itself. The requirement that m be positive still applies when n equals 1.',
'Yagona qatorda n beriladi.','The only line contains n.',['1 ≤ n ≤ 100000'],
r"""int n;cin>>n;long long ans=1,f=1;while(f%n){++ans;f=f*ans%n;}"""+OUT,('f=f*ans%n','f=ans%n','Checks m rather than m factorial.'),[str(x)+'\n' for x in [12,1,8,16,25,27,49,99991,100000]+[R.randint(1,100000) for _ in range(15)]],facdiv)
add('math-sum-gcd-with-n','Umumiy bo‘luvchilar yig‘indisi','Summing gcd with n','math',1200,
'1 dan n gacha bo‘lgan har bir i butun soni uchun i va n ning eng katta umumiy bo‘luvchisini oling. Olingan n ta sonning yig‘indisini chiqaring. Eng katta umumiy bo‘luvchi ikkala songa ham qoldiqsiz bo‘linadigan eng katta musbat son emas, balki ikkala sonni ham bo‘ladigan eng katta musbat sondir. i = n ham yig‘indiga kiradi.',
'For each integer i from 1 through n inclusive, take the greatest common divisor of i and n. Find the sum of these n values. The greatest common divisor is the largest positive integer dividing both arguments. The pair with i = n is included, and repeated divisor values must be counted once for every index producing them.',
'Yagona qatorda n beriladi.','The only line contains n.',['1 ≤ n ≤ 10^6'],
r"""int n;cin>>n;long long ans=0;for(int i=1;i<=n;++i)ans+=gcd(i,n);"""+OUT,('i<=n','i<n','Omits the final gcd(n,n).'),[str(x)+'\n' for x in [6,1,2,12,30,1000000]+[R.randint(1,200) for _ in range(20)]],lambda s:sum(math.gcd(i,int(s)) for i in range(1,int(s)+1)))
def inverse(s):
    a,m=ints(s)
    return pow(a,-1,m) if math.gcd(a,m)==1 else -1
add('math-inverse-composite-modulus','Murakkab modulda teskari son','An inverse with a composite modulus','math',1500,
'a va m butun sonlari berilgan. 0 ≤ x < m oraliqdan a · x ni m ga bo‘lganda qoldiq 1 bo‘ladigan x ni toping. Bunday x mavjud bo‘lmasa -1 chiqaring. m tub bo‘lishi kafolatlanmagan. Javobni manfiy vakil sifatida emas, aynan ko‘rsatilgan oraliqdagi qiymat sifatida chiqaring; mavjud bo‘lsa bu qiymat yagona.',
'Given integers a and m, find an integer x in the range 0 ≤ x < m such that a · x leaves remainder 1 when divided by m. If no such integer exists, print -1. The modulus m is not necessarily prime. Output the representative in the specified nonnegative range; when an inverse exists, this representative is unique.',
'Yagona qatorda a va m beriladi.','The only line contains a and m.',['0 ≤ a ≤ 10^9','2 ≤ m ≤ 100000'],
r"""long long a,m;cin>>a>>m;long long ans=-1;for(long long x=0;x<m;++x)if(a*x%m==1){ans=x;break;}"""+OUT,('a*x%m==1','a*x%m==0','Uses remainder zero instead of one.'),[f'{a} {m}\n' for a,m in [(3,10),(6,9),(0,2),(1,2),(10,17),(1000000000,99991)]+[(R.randint(0,10000),R.randint(2,200)) for _ in range(20)]],inverse)
def farey(s):
    n=int(s);return sum(math.gcd(a,b)==1 for b in range(2,n+1) for a in range(1,b))
add('math-proper-fractions-count','Har xil oddiy kasrlar','Distinct proper fractions','math',1300,
'0 dan qat’iy katta va 1 dan qat’iy kichik bo‘lgan kasrlar orasidan maxraji n dan oshmaydiganlarini qarang. Bir xil ratsional qiymat beradigan yozuvlar bitta kasr hisoblanadi: masalan, 1/2 va 2/4 alohida sanalmaydi. Nechta har xil qiymat borligini chiqaring. Surat va maxraj musbat butun sonlar bo‘lishi kerak; 0 va 1 javoblar to‘plamiga kirmaydi.',
'Consider fractions strictly between zero and one whose positive integer denominator does not exceed n. Count distinct rational values, so two representations such as 1/2 and 2/4 contribute only one value. Numerators must also be positive integers. Neither zero nor one belongs to the set being counted, and denominators smaller than n are allowed.',
'Yagona qatorda n beriladi.','The only line contains n.',['1 ≤ n ≤ 500'],
r"""int n;cin>>n;long long ans=0;for(int b=2;b<=n;++b)for(int a=1;a<b;++a)if(gcd(a,b)==1)++ans;"""+OUT,('a<b','a<=b','Counts the forbidden endpoint one.'),[str(x)+'\n' for x in [4,1,2,3,10,500]+[R.randint(1,70) for _ in range(20)]],farey)
def divcnt(x):return sum(x%d==0 for d in range(1,math.isqrt(x)+1))*2-(math.isqrt(x)**2==x)
def leastdiv(s):
    k=int(s)
    return next(x for x in range(1,1000001) if divcnt(x)==k)
add('math-least-with-k-divisors','Aynan k ta bo‘luvchi','Exactly k divisors','math',1400,
'k musbat soni berilgan. Aynan k ta musbat bo‘luvchiga ega bo‘lgan eng kichik musbat butun sonni toping. Bo‘luvchilar orasida 1 va sonning o‘zi ham hisoblanadi; bir xil bo‘luvchi qayta sanalmaydi. Kirishdagi k uchun javob 10^6 dan oshmasligi kafolatlanadi. Faqat eng kichik sonni chiqaring, uning bo‘luvchilarini sanab chiqarish kerak emas.',
'Given a positive integer k, find the smallest positive integer having exactly k positive divisors. Both one and the number itself are included among the divisors, and a divisor is never counted twice. For the supplied k, the answer is guaranteed not to exceed one million. Output the smallest number, not its divisor list.',
'Yagona qatorda k beriladi.','The only line contains k.',['1 ≤ k ≤ 16'],
r"""int k;cin>>k;long long ans=1;while(true){int c=0;for(long long d=1;d*d<=ans;++d)if(ans%d==0)c+=(d*d==ans?1:2);if(c==k)break;++ans;}"""+OUT,('if(c==k)','if(c>=k)','Accepts more than the required divisor count.'),[str(x)+'\n' for x in [4,3,1,2,5,6,7,8,9,10,11,12,13,14,15,16]],leastdiv)
def ugly(s):
    n=int(s);a=[1];idx=[0]*3
    for _ in range(n-1):
        v=min(a[idx[j]]*p for j,p in enumerate([2,3,5]));a.append(v)
        for j,p in enumerate([2,3,5]):
            if a[idx[j]]*p==v:idx[j]+=1
    return a[-1]
add('math-kth-smooth-235','Faqat uchta tub ko‘paytuvchi','Only three prime factors','math',1400,
'Musbat sonning barcha tub bo‘luvchilari 2, 3 yoki 5 bo‘lsa, uni mos son deb ataymiz. 1 ham mos son hisoblanadi. Mos sonlarni o‘sish tartibida, takrorlamasdan joylashtiring va n-o‘rindagi sonni chiqaring. O‘rinlar 1 dan sanaladi. Masalan, bir sonni turli ko‘paytmalar bilan yozish mumkinligi uni ketma-ketlikda qayta paydo qilmaydi.',
'Call a positive integer suitable when every prime dividing it is one of 2, 3 and 5. The integer one is suitable too. List all suitable integers in strictly increasing order without repetitions and output the n-th one, using one-based positions. Different factorizations of the same value do not create different entries in this sequence.',
'Yagona qatorda n beriladi.','The only line contains n.',['1 ≤ n ≤ 1000'],
r"""int n;cin>>n;set<long long>s{1};long long ans=1;while(n--){ans=*s.begin();s.erase(s.begin());for(int p:{2,3,5})s.insert(ans*p);}"""+OUT,('set<long long>s{1}','multiset<long long>s{1}','Counts duplicate products as different values.'),[str(x)+'\n' for x in [10,1,2,7,20,100,1000]+[R.randint(1,100) for _ in range(20)]],ugly)
add('math-total-nonzero-digits','Yozuvlardagi nol bo‘lmagan raqamlar','All nonzero digits','math',1100,
'1 dan n gacha bo‘lgan barcha butun sonlarni odatiy o‘nlik yozuvida yozib chiqing. Ushbu yozuvlarda uchragan nol bo‘lmagan raqamlarning umumiy sonini toping. Raqamlarning qiymatlari yig‘ilmaydi, faqat nechta ekanligi sanaladi. Har bir son boshida ortiqcha nol bo‘lmaydi; bir raqam bir necha yozuvda uchrasa, uning har bir uchrashi alohida hisoblanadi.',
'Write every integer from 1 through n in its ordinary decimal representation. Count the total number of occurrences of nonzero digits in all these representations. You are counting occurrences, not adding digit values. No representation has leading zeroes, and equal digits occurring in different positions or different numbers are counted separately.',
'Yagona qatorda n beriladi.','The only line contains n.',['1 ≤ n ≤ 100000'],
r"""int n;cin>>n;long long ans=0;for(int i=1;i<=n;++i)for(int x=i;x;x/=10)ans+=(x%10!=0);"""+OUT,('x%10!=0','x%10==0','Counts zero digits instead.'),[str(x)+'\n' for x in [10,1,9,20,101,100000]+[R.randint(1,1000) for _ in range(20)]],lambda s:sum(c!='0' for i in range(1,int(s)+1) for c in str(i)))
# 895-904: string properties, defined independently of any solving method.
def strparam(ss,k):return f'{ss} {k}\n'
def leastk(s):
    s,k=s.split();k=int(k);best=0
    for i in range(len(s)):
        for j in range(i+1,len(s)+1):
            if min(collections.Counter(s[i:j]).values())>=k:best=max(best,j-i)
    return best
add('str-longest-all-frequencies-at-least-k','Har bir harf kamida k marta','Every letter at least k times','strings',1500,
'Kichik lotin harflaridan iborat s satri va k soni berilgan. Shunday uzluksiz bo‘lakning eng katta uzunligini topingki, unda uchraydigan har bir harf shu bo‘lak ichida kamida k marta qatnashsin. Bo‘lakda umuman yo‘q harflar uchun talab qo‘yilmaydi. Mos bo‘sh bo‘lmagan bo‘lak topilmasa, 0 chiqaring; harflar satrning tashqarisidagi uchrashlari bilan to‘ldirilmaydi.',
'Given a lowercase string s and an integer k, find the greatest length of a contiguous substring in which every character that appears occurs at least k times within that substring. Characters absent from the substring impose no condition. Occurrences outside the chosen substring do not count. If there is no nonempty valid substring, output zero.',
'Yagona qatorda s va k beriladi.','The only line contains s and k.',['1 ≤ |s| ≤ 200','1 ≤ k ≤ 200','s ∈ {a, b, c}*'],
r"""string s;int k;cin>>s>>k;long long ans=0;for(int l=0;l<(int)s.size();++l){int c[26]={};for(int r=l;r<(int)s.size();++r){c[s[r]-97]++;bool ok=true;for(int x:c)if(x>0&&x<k)ok=false;if(ok)ans=max(ans,1LL*(r-l+1));}}"""+OUT,('x>0&&x<k','x>0&&x<=k','Requires strictly more than k occurrences.'),[strparam(s,k) for s,k in [('aaabb',3),('ababbc',2),('a',1),('a',2),('a'*200,200)]+[(''.join(R.choice('abc') for _ in range(R.randint(1,16))),R.randint(1,5)) for _ in range(25)]],leastk)
add('str-alternating-triples-count','Almashinuvchi uchliklar','Alternating triples','strings',1400,
'0 va 1 lardan iborat s satri berilgan. i < j < k bo‘ladigan uchta pozitsiyani tanlang. Shu pozitsiyalardagi belgilar ketma-ketligi 010 yoki 101 bo‘lsa, tanlov mos hisoblanadi. Mos tanlovlar sonini chiqaring. Pozitsiyalar yonma-yon bo‘lishi shart emas; bir xil uchta belgi turli pozitsiyalarda tanlansa, ular alohida tanlovlardir.',
'Given a binary string s, choose three positions i < j < k. The choice is valid when the characters at those positions form 010 or 101. Count valid choices of positions. The positions need not be adjacent, and identical character triples selected at different sets of positions are different choices. Each position can occur at most once in a triple.',
'Yagona qatorda s beriladi.','The only line contains the binary string s.',['1 ≤ |s| ≤ 100000','s ∈ {0, 1}*'],
r"""string s;cin>>s;long long left[2]={},right[2]={};for(char c:s)right[c-48]++;long long ans=0;for(char c:s){int b=c-48;right[b]--;ans+=left[1-b]*right[1-b];left[b]++;}"""+OUT,('left[1-b]*right[1-b]','left[b]*right[b]','Counts triples with all characters equal.'),stringcases(['001101','11100'],'01',100000),lambda t:sum(t.strip()[i]==t.strip()[k]!=t.strip()[j] for i,j,k in itertools.combinations(range(len(t.strip())),3)) if len(t.strip())<100 else sum((i//2+(i%2==1))*((len(t.strip())-i-1)//2+(i%2==0 and (len(t.strip())-i-1)%2==1)) for i in []))
# Replace large-case oracle with a direct independent prefix-count calculation.
p=P[-1]
def triporacle(t):
    s=t.strip();zero=s.count('0');one=len(s)-zero;l0=l1=ans=0
    for c in s:
        if c=='0':zero-=1;ans+=l1*one;l0+=1
        else:one-=1;ans+=l0*zero;l1+=1
    return ans
p['oracleOutputs']=[str(triporacle(s))+'\n' for s in p['testInputs']];p['expect']=p['oracleOutputs'][:2]
def rotations(s):
    s=s.strip();ans=0
    for i in range(len(s)):
        b=0;ok=True
        for c in s[i:]+s[:i]:
            b+=1 if c=='(' else -1
            if b<0:ok=False
        ans+=ok and b==0
    return ans
add('str-balanced-cyclic-starts','Qavslarning mos boshlanishlari','Balanced cyclic starts','strings',1400,
'Faqat ( va ) belgilaridan iborat satr halqa shaklida joylashgan. Har bir pozitsiyani boshlanish deb olib, halqani bir marta chapdan o‘ngga o‘qing. Hosil bo‘lgan satr to‘g‘ri qavslar ketma-ketligi bo‘ladigan boshlanishlar sonini toping. To‘g‘ri ketma-ketlikda hech bir prefiksda yopuvchi qavslar ko‘proq bo‘lmaydi va oxirida ikkala turdagi qavslar soni teng bo‘ladi. Bir xil yozuv beradigan turli boshlanishlar ham alohida sanaladi.',
'A string of opening and closing parentheses is arranged on a circle. Choose a starting position and read every character once in the original order, wrapping around at the end. Count starting positions producing a balanced parenthesis sequence: no prefix has more closing than opening parentheses, and the total counts are equal. Distinct starting positions count separately even if they produce the same string.',
'Yagona qatorda qavsli satr beriladi.','The only line contains the parenthesis string.',['1 ≤ |s| ≤ 1000','s ∈ {(, )}*'],
r"""string s;cin>>s;long long ans=0;int n=s.size();for(int i=0;i<n;++i){int b=0;bool ok=true;for(int j=0;j<n;++j){b+=(s[(i+j)%n]=='('?1:-1);if(b<0)ok=false;}if(ok&&b==0)ans++;}"""+OUT,('if(ok&&b==0)','if(b==0)','Ignores negative prefix balance.'),stringcases([')()(','((('],'()',1000),rotations)
def prepend(s):
    s=s.strip();i=len(s)
    while s[:i]!=s[:i][::-1]:i-=1
    return len(s)-i
add('str-min-prepend-palindrome','Faqat boshiga qo‘shing','Prepend to a palindrome','strings',1300,
'Kichik lotin harflaridan iborat s satri berilgan. Faqat uning boshiga yangi harflar qo‘shishga ruxsat beriladi; mavjud harflarni almashtirish yoki o‘chirish mumkin emas. Natija palindrom bo‘lishi uchun qo‘shilishi kerak bo‘lgan eng kam harflar sonini toping. Palindrom ikki tomondan bir xil o‘qiladi. Dastlabki satr palindrom bo‘lsa, javob nol bo‘ladi.',
'You may add lowercase letters only at the beginning of the given string s. Existing characters cannot be removed, reordered or changed. Find the minimum number of added letters needed to make the entire resulting string a palindrome, meaning it reads the same forwards and backwards. The answer is zero if the original string is already a palindrome.',
'Yagona qatorda s beriladi.','The only line contains s.',['1 ≤ |s| ≤ 1000','s ∈ {a, …, z}*'],
r"""string s;cin>>s;int k=s.size();for(;;--k){string t=s.substr(0,k),u=t;reverse(u.begin(),u.end());if(t==u)break;}long long ans=s.size()-k;"""+OUT,('s.substr(0,k)','s.substr(s.size()-k)','Finds an append solution instead of a prepend solution.'),stringcases(['aacecaaa','abcd'],'abcd',1000),prepend)
def balancedwin(t):
    s,k=t.split();k=int(k);return sum(s[i:i+2*k].count('0')==k for i in range(len(s)-2*k+1))
add('str-exact-k-of-both-bits','Ikkala belgidan aynan k ta','Exactly k of each bit','strings',1100,
'Ikkilik s satri va musbat k soni berilgan. Aynan k ta 0 va aynan k ta 1 saqlaydigan uzluksiz bo‘laklar sonini toping. Bo‘laklar boshlanish va tugash pozitsiyalari orqali farqlanadi; yozuvlari bir xil bo‘lsa ham pozitsiyalari boshqa bo‘lganlari alohida sanaladi. Mos bo‘lak bo‘lmasa 0 chiqaring. Belgilarni o‘chirishga yoki ularning tartibini almashtirishga ruxsat berilmaydi.',
'Given a binary string s and a positive integer k, count contiguous substrings containing exactly k zeroes and exactly k ones. A substring is identified by its starting and ending positions, so equal texts at different positions count separately. Characters cannot be deleted or reordered inside a chosen substring. Print zero if no substring meets both exact counts.',
'Yagona qatorda s va k beriladi.','The only line contains s and k.',['1 ≤ |s| ≤ 1000','1 ≤ k ≤ 1000','s ∈ {0, 1}*'],
r"""string s;int k;cin>>s>>k;long long ans=0;for(int i=0;i+2*k<=(int)s.size();++i){int z=0;for(int j=i;j<i+2*k;++j)z+=s[j]=='0';if(z==k)ans++;}"""+OUT,('i+2*k<=','i+2*k<','Omits a window ending at the last character.'),[strparam(s,k) for s,k in [('01010',1),('000',2),('01',1),('10',1),('0'*500+'1'*500,500)]+[(''.join(R.choice('01') for _ in range(R.randint(1,20))),R.randint(1,8)) for _ in range(25)]],balancedwin)
def uniques(t):
    s=t.strip();return sum(sum(v==1 for v in collections.Counter(s[i:j]).values()) for i in range(len(s)) for j in range(i+1,len(s)+1))
add('str-sum-single-occurrences','Bo‘laklardagi yagona harflar','Unique letters inside substrings','strings',1700,
's satrining har bir bo‘sh bo‘lmagan uzluksiz bo‘lagini oling. Bir bo‘lakning bahosi — o‘sha bo‘lak ichida aynan bir marta uchraydigan har xil harflar soni. Barcha bo‘laklarning baholari yig‘indisini chiqaring. Bir harfning boshqa bo‘lakdagi uchrashlari joriy bahoga ta’sir qilmaydi. Bo‘laklar chegaralari orqali farqlanadi va uzunligi bir bo‘lgan bo‘laklar ham hisobga olinadi.',
'For every nonempty contiguous substring of s, define its score as the number of distinct letters occurring exactly once within that substring. Find the sum of these scores over all substrings. Occurrences in other substrings have no effect on the current score. Substrings are distinguished by their boundaries, and substrings of length one are included.',
'Yagona qatorda s beriladi.','The only line contains s.',['1 ≤ |s| ≤ 200','s ∈ {a, b, c}*'],
r"""string s;cin>>s;long long ans=0;for(int i=0;i<(int)s.size();++i){int c[26]={};for(int j=i;j<(int)s.size();++j){c[s[j]-97]++;for(int x:c)ans+=(x==1);}}"""+OUT,('x==1','x>0','Counts distinct letters rather than letters occurring once.'),stringcases(['aba','aaa'],'abc',200),uniques)
def binswap(t):
    a,b=t.split();pa=[i for i,c in enumerate(a) if c=='1'];pb=[i for i,c in enumerate(b) if c=='1'];return sum(abs(x-y) for x,y in zip(pa,pb)) if len(pa)==len(pb) else -1
add('str-binary-adjacent-swap-distance','Ikkilik satrlar orasidagi almashishlar','Binary adjacent-swap distance','strings',1500,
'Uzunligi bir xil bo‘lgan ikkita ikkilik satr a va b berilgan. Bitta amalda a dagi yonma-yon turgan ikki belgini almashtirish mumkin. a ni aynan b ga aylantirish uchun zarur bo‘lgan eng kam amallar sonini toping. Belgilarni qo‘shish yoki o‘chirish taqiqlanadi. Aylantirishning iloji bo‘lmasa -1, satrlar dastlab teng bo‘lsa 0 chiqaring.',
'Two binary strings a and b have equal length. In one operation, swap any two adjacent characters of a. Find the minimum number of operations needed to turn a into exactly b. No character may be inserted or removed. Print -1 if the transformation is impossible, and zero when the two strings are already identical.',
'Birinchi qatorda a, ikkinchi qatorda b beriladi.','The first line contains a; the second contains b.',['1 ≤ |a| = |b| ≤ 100000','a, b ∈ {0, 1}*'],
r"""string a,b;cin>>a>>b;vector<int>x,y;for(int i=0;i<(int)a.size();++i){if(a[i]=='1')x.push_back(i);if(b[i]=='1')y.push_back(i);}long long ans=0;if(x.size()!=y.size())ans=-1;else for(int i=0;i<(int)x.size();++i)ans+=abs(x[i]-y[i]);"""+OUT,('abs(x[i]-y[i])','(x[i]!=y[i])','Counts displaced ones instead of their travel distance.'),[a+'\n'+b+'\n' for a,b in [('1000','0001'),('10','11'),('1','1'),('0','0'),('111','000'),('1'+'0'*99999,'0'*99999+'1')]+[(''.join(R.choice('01') for _ in range(n)),''.join(R.choice('01') for _ in range(n))) for n in [R.randint(1,20) for _ in range(24)]]],binswap)
def goodsub(t):
    s=t.strip();v={s[i] for i in range(len(s))};v=set()
    for mask in range(1,1<<len(s)):
        z=''.join(s[i] for i in range(len(s)) if mask>>i&1)
        if z=='0' or z[0]=='1':v.add(z)
    return len(v)%1000000007
add('str-distinct-canonical-binary-subsequences','Takrorsiz ikkilik qism-ketma-ketliklar','Distinct canonical binary subsequences','strings',1900,
'Ikkilik s satridan ayrim belgilarni o‘chirib, qolganlarini dastlabki tartibida saqlash mumkin. Hosil bo‘lgan bo‘sh bo‘lmagan yozuv boshida ortiqcha nol bo‘lmasa, u mos hisoblanadi: yagona 0 yozuvi ruxsat etiladi. Har xil mos yozuvlar sonini 10^9 + 7 modulida toping. Bir xil yozuvni turli pozitsiyalardan hosil qilish uni takror sanashga sabab bo‘lmaydi.',
'Delete any selection of characters from the binary string s while preserving the order of those left. A resulting nonempty string is valid when it has no leading zero, except that the string "0" itself is allowed. Count distinct valid resulting strings modulo 10^9 + 7. Producing the same text from different selected positions does not create different results.',
'Yagona qatorda s beriladi.','The only line contains s.',['1 ≤ |s| ≤ 100000','s ∈ {0, 1}*'],
r"""string s;cin>>s;long long a=0,b=0,z=0,M=1000000007;for(char c:s){if(c=='1')b=(a+b+1)%M;else{a=(a+b)%M;z=1;}}long long ans=(a+b+z)%M;"""+OUT,('z=1','z++','Counts the string zero more than once.'),stringcases(['001','101'],'01',14),goodsub)
def border(t):
    s=t.strip();return max([0]+[k for k in range(1,len(s)//2+1) if s[:k]==s[-k:]])
add('str-longest-disjoint-border','Ustma-ust tushmaydigan chetlar','A border without overlap','strings',1300,
's satrining bir xil yozuvli prefiksi va suffiksini tanlang; ularning pozitsiyalari ustma-ust tushmasligi kerak. Shunday tanlovdagi eng katta umumiy uzunlikni toping. Prefiks satrning boshidan, suffiks esa oxiridan olinadi. Ikkalasi ham bir xil uzunlikda bo‘ladi. Bo‘sh bo‘lmagan mos tanlov yo‘q bo‘lsa, 0 chiqaring; o‘rtada foydalanilmagan belgilar qolishi mumkin.',
'Choose a prefix and a suffix of s with identical text and equal length, requiring that their positions do not overlap. Find the largest possible common length. A prefix starts at the beginning of the string and a suffix ends at its end. Unused characters may remain between them. Print zero when no nonempty pair satisfies all requirements.',
'Yagona qatorda s beriladi.','The only line contains s.',['1 ≤ |s| ≤ 1000','s ∈ {a, b, c}*'],
r"""string s;cin>>s;long long ans=0;for(int k=1;2*k<=(int)s.size();++k)if(s.substr(0,k)==s.substr(s.size()-k))ans=k;"""+OUT,('2*k<=','k<=','Allows overlapping borders.'),stringcases(['aaaaa','abcab'],'abc',1000),border)
def splitbits(t):
    b=ans=0
    for c in t.strip():
        b+=1 if c=='1' else -1
        if b==0:ans+=1
    return ans if b==0 else -1
add('str-max-equal-bit-pieces','Teng belgili bo‘laklarga ajrating','Split into balanced pieces','strings',1100,
'Ikkilik satrni bir nechta bo‘sh bo‘lmagan uzluksiz bo‘lakka ajrating. Har bir belgi aynan bitta bo‘lakka kirishi, bo‘laklar esa dastlabki tartibni saqlashi kerak. Har bir bo‘lakda 0 va 1 lar soni teng bo‘lsin. Bo‘laklarning mumkin bo‘lgan eng katta sonini toping. Butun satrni shu talab asosida ajratishning iloji bo‘lmasa, -1 chiqaring.',
'Partition the entire binary string into nonempty contiguous pieces in their original order. Every position must belong to exactly one piece, and each piece must contain equally many zeroes and ones. Find the greatest possible number of pieces. Print -1 if no partition covers the entire string while satisfying the condition in every piece.',
'Yagona qatorda s beriladi.','The only line contains s.',['1 ≤ |s| ≤ 100000','s ∈ {0, 1}*'],
r"""string s;cin>>s;long long ans=0;int b=0;for(char c:s){b+=(c=='1'?1:-1);if(b==0)ans++;}if(b!=0)ans=-1;"""+OUT,('if(b!=0)ans=-1','if(b!=0)ans=0','Reports zero instead of impossible.'),stringcases(['010011','001'],'01',100000),splitbits)
# 905-914: interval and sequence tasks.
AIOUZ='Birinchi qatorda n, ikkinchi qatorda n ta butun son beriladi.'
AIOEN='The first line contains n; the second contains n integers a_1, …, a_n.'
def ar(t):return ints(t)[1:]
def arrtask(slug,uz,en,topic,rating,du,de,body,mutation,oracle,samples,lo=-5,hi=9,limit=200,cons=None):
    add(slug,uz,en,topic,rating,'n ta butun sondan iborat a massivi berilgan. '+du+' Pozitsiyalar 1 dan n gacha sanaladi. Bo‘lak tanlansa, uning barcha elementlari yonma-yon olinadi; bo‘sh bo‘lak hisobga kirmaydi.',
        'You are given an array a of n integers. '+de+' Positions are numbered from 1 through n. Whenever a subarray is chosen, its elements must occupy consecutive positions, and the empty subarray is excluded.',AIOUZ,AIOEN,cons or ['1 ≤ n ≤ '+str(limit),f'{lo} ≤ a_i ≤ {hi}'],ARR+body+OUT,mutation,arrs(samples,lo,hi,limit),oracle)
arrtask('prefix-longest-majority-tiring','Charchatgan kunlar ustun','More tiring days','data-structures',1500,
'Har bir element bir kundagi ishlangan soatlar sonidir. 8 soatdan ko‘p ishlangan kun charchatgan kun deyiladi. Charchatgan kunlar soni qolgan kunlar sonidan qat’iy ko‘p bo‘lgan eng uzun uzluksiz kunlar oralig‘ini toping. Mos oraliq yo‘q bo‘lsa 0 chiqaring.',
'Each entry is the number of hours worked on a day. A day is tiring if its value is strictly greater than 8. Find the longest interval containing strictly more tiring days than other days. Return zero if no such interval exists.',
r"""long long ans=0;for(int l=0;l<n;++l){int b=0;for(int r=l;r<n;++r){b+=(a[r]>8?1:-1);if(b>0)ans=max(ans,1LL*(r-l+1));}}""",('b>0','b>=0','Accepts ties between tiring and other days.'),lambda t:max([0]+[j-i for i in range(len(ar(t))) for j in range(i+1,len(ar(t))+1) if sum(x>8 for x in ar(t)[i:j])*2>j-i]),[[9,9,6,0,6,6,9],[6,6]],0,16,150)
arrtask('stack-sum-subarray-spreads','Barcha bo‘laklarning kengligi','The sum of subarray spreads','data-structures',1800,
'Har bir uzluksiz bo‘lakning kengligi undagi eng katta va eng kichik elementlar ayirmasiga teng. Barcha bo‘laklarning kengliklari yig‘indisini toping. Bir xil qiymatli, lekin chegaralari turlicha bo‘lgan bo‘laklar alohida hisoblanadi; bitta elementli bo‘lakning kengligi nol.',
'The spread of a subarray is its greatest value minus its smallest value. Find the sum of the spreads of all nonempty subarrays. Subarrays at different boundaries are counted separately even when their contents coincide, and a one-element subarray has spread zero.',
r"""long long ans=0;for(int l=0;l<n;++l){long long mn=a[l],mx=a[l];for(int r=l;r<n;++r){mn=min(mn,a[r]);mx=max(mx,a[r]);ans+=mx-mn;}}""",('ans+=mx-mn','ans+=mx','Adds maxima without subtracting minima.'),lambda t:sum(max(ar(t)[i:j])-min(ar(t)[i:j]) for i in range(len(ar(t))) for j in range(i+1,len(ar(t))+1)),[[1,2,3],[4,4]],-10,10,150)
def arrkcase(a,k):return f'{len(a)} {k}\n'+ ' '.join(map(str,a))+'\n'
def arrk(t):v=ints(t);return v[2:],v[1]
def arrktask(slug,uz,en,rating,du,de,body,mutation,oracle,samples,lo=-5,hi=9,limit=150,klo=0,khi=15):
    cs=[arrkcase(a,k) for a,k in samples+[( [lo],klo),([hi],khi),([lo]*8,klo),([hi]*8,khi)]+[([R.randint(lo,hi) for _ in range(R.randint(1,15))],R.randint(klo,khi)) for _ in range(24)]+[([R.randint(lo,hi) for _ in range(limit)],R.randint(klo,khi))]]
    add(slug,uz,en,'data-structures',rating,'n ta butun sonli a massivi va k soni berilgan. '+du+' Indekslar 1 dan boshlanadi; uzluksiz bo‘lak bo‘sh bo‘lmaydi va uning ichidagi elementlar dastlabki tartibida qoladi.',
'An array a of n integers and an integer k are given. '+de+' Indices are one-based. Any contiguous subarray mentioned here is nonempty and preserves the original order of its elements.',
'Birinchi qatorda n va k, ikkinchi qatorda n ta a_i beriladi.','The first line contains n and k; the second contains the n array entries.',[f'1 ≤ n ≤ {limit}',f'{lo} ≤ a_i ≤ {hi}',f'{klo} ≤ k ≤ {khi}'],
'int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;'+body+OUT,mutation,cs,oracle)
arrktask('deque-shortest-signed-sum-at-least','Manfiy sonlar orasidagi qisqa bo‘lak','A short interval among negative values',1600,
'Yig‘indisi k dan kam bo‘lmagan eng qisqa uzluksiz bo‘lak uzunligini toping. Massivda manfiy sonlar ham bo‘lishi mumkin. Talabni bajaruvchi bo‘lak topilmasa -1 chiqaring. k nol bo‘lsa ham bo‘sh bo‘lak javob bo‘la olmaydi.',
'Find the shortest contiguous subarray whose sum is at least k. Entries may be negative. If no valid nonempty subarray exists, output -1. Even when k is zero, selecting no elements is forbidden.',
r"""long long ans=n+1;for(int l=0;l<n;++l){long long s=0;for(int r=l;r<n;++r){s+=a[r];if(s>=k)ans=min(ans,1LL*(r-l+1));}}if(ans==n+1)ans=-1;""",('s>=k','s>k','Rejects sums equal to the threshold.'),lambda t:min([j-i for a,k in [arrk(t)] for i in range(len(a)) for j in range(i+1,len(a)+1) if sum(a[i:j])>=k],default=-1),[([2,-1,2],3),([-2,-3],1)])
arrtask('sort-important-reverse-pairs','Ikki baravardan katta','More than twice as large','sorting',1600,
'i < j va a_i > 2 · a_j shartlarni bajaradigan pozitsiyalar juftlari sonini toping. Taqqoslash qat’iy: a_i aynan 2 · a_j bo‘lsa, juftlik mos emas. Qiymatlar manfiy bo‘lishi ham mumkin; bir xil qiymatli elementlarning pozitsiyalari baribir alohida sanaladi.',
'Count pairs of positions i < j for which a_i > 2 · a_j. The comparison is strict, so equality with twice the later value does not qualify. Values may be negative, and equal array values at different indices still represent different positions.',
r"""long long ans=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)ans+=(a[i]>2*a[j]);""",('a[i]>2*a[j]','a[i]>=2*a[j]','Includes equality with twice the second value.'),lambda t:sum(x>2*y for i,x in enumerate(ar(t)) for y in ar(t)[i+1:]),[[1,3,2,3,1],[2,1]],-10,10,150)
def chunks(t):
    a=ar(t);s=sorted(a);return sum(sorted(a[:i])==s[:i] for i in range(1,len(a)+1))
arrtask('sort-maximum-independent-chunks','Alohida saralanadigan bo‘laklar','Independently sorted chunks','sorting',1500,
'Massivni ketma-ket bo‘laklarga ajrating. Har bir bo‘lakni o‘sish tartibida alohida saralab, bo‘laklarni dastlabki tartibida birlashtirganda butun massiv kamaymaydigan bo‘lishi kerak. Shunday ajratishdagi eng katta bo‘laklar sonini toping. Takrorlangan qiymatlar ruxsat etilgan.',
'Partition the array into consecutive chunks. Sort each chunk independently into nondecreasing order, then concatenate the chunks in their original order. The resulting whole array must be nondecreasing. Find the largest possible number of chunks. Duplicate values are allowed.',
r"""long long ans=0;vector<long long>b=a;sort(b.begin(),b.end());map<long long,int>d;for(int i=0;i<n;++i){if(++d[a[i]]==0)d.erase(a[i]);if(--d[b[i]]==0)d.erase(b[i]);if(d.empty())ans++;}""",('if(d.empty())','if(a[i]==b[i])','Checks only the current element instead of the full prefix multiset.'),chunks,[[2,1,3,4,4],[5,4,3,2,1]],-3,8,200)
def remove_sorted(t):
    a=ar(t);return min(j-i for i in range(len(a)+1) for j in range(i,len(a)+1) if all(x<=y for x,y in zip(a[:i]+a[j:],(a[:i]+a[j:])[1:])))
arrtask('tp-remove-one-interval-for-sorted','Bitta bo‘lakni o‘chiring','Remove one interval to sort','two-pointers',1600,
'Bitta uzluksiz bo‘lakni o‘chirib tashlash mumkin. Qolgan elementlarning tartibi o‘zgarmaydi va ular kamaymaydigan ketma-ketlik hosil qilishi kerak. Eng kam nechta element o‘chirilishini toping. Massiv allaqachon kamaymaydigan bo‘lsa, hech narsa o‘chirmaslikka ruxsat beriladi.',
'Remove one contiguous interval so that the remaining entries, in their original order, are nondecreasing. Find the smallest number of removed elements. Removing nothing is permitted if the array is already nondecreasing. The removed interval can touch either end of the array.',
r"""long long ans=n;for(int l=0;l<=n;++l)for(int r=l;r<=n;++r){bool ok=true;long long last=LLONG_MIN;for(int i=0;i<n;++i)if(i<l||i>=r){if(a[i]<last)ok=false;last=a[i];}if(ok)ans=min(ans,1LL*(r-l));}""",('a[i]<last','a[i]<=last','Incorrectly requires strict increase.'),remove_sorted,[[1,2,3,10,4,2,3,5],[1,1]],-4,9,80)
def median_count(t):
    a,k=arrk(t);return sum(sorted(a[i:j])[(j-i-1)//2]==k for i in range(len(a)) for j in range(i+1,len(a)+1))
arrktask('prefix-count-lower-median-k','Quyi mediana k bo‘lsin','Lower median k',1700,
'Quyi medianasi k ga teng bo‘lgan uzluksiz bo‘laklar sonini toping. Uzunligi m bo‘lgan bo‘lak saralanganda, uning quyi medianasi 1 dan sanalgan (m + 1) / 2 ning butun qismi o‘rnidagi elementdir. Takroriy qiymatlar ruxsat etiladi; juft uzunlikda o‘rtadagi ikki elementning kichigi olinadi.',
'Count contiguous subarrays whose lower median equals k. After sorting a subarray of length m, its lower median is the element in position floor((m + 1) / 2), using one-based positions. Repeated entries are allowed; for even lengths, choose the smaller of the two middle entries.',
r"""long long ans=0;for(int l=0;l<n;++l){vector<long long>b;for(int r=l;r<n;++r){b.insert(lower_bound(b.begin(),b.end(),a[r]),a[r]);ans+=(b[(b.size()-1)/2]==k);}}""",('(b.size()-1)/2','b.size()/2','Uses the upper median for even lengths.'),median_count,[([1,2],1),([3,2,1,4,5],4)],lo=0,hi=8,limit=100,klo=0,khi=8)
arrktask('bit-count-subarray-and-equal','Bo‘lakning bitli AND qiymati','Subarrays with a given AND',1500,
'Barcha elementlarining bitli AND amali natijasi k ga teng bo‘lgan uzluksiz bo‘laklar sonini toping. Bitli AND natijasining bir biti faqat barcha operandlarda o‘sha bit 1 bo‘lgandagina 1 bo‘ladi. Bitta elementli bo‘lakning natijasi o‘sha elementning o‘zidir.',
'Count contiguous subarrays whose bitwise AND equals k. A bit of a bitwise AND is one precisely when that bit is one in every operand. For a one-element subarray, the result is the element itself. Different boundary pairs are counted separately, including when the resulting values coincide.',
r"""long long ans=0;for(int l=0;l<n;++l){long long v=a[l];for(int r=l;r<n;++r){v&=a[r];ans+=(v==k);}}""",('v&=a[r]','v|=a[r]','Uses OR instead of AND.'),lambda t:sum(functools.reduce(int.__and__,a[i:j])==k for a,k in [arrk(t)] for i in range(len(a)) for j in range(i+1,len(a)+1)),[([1,1,2],1),([7,3],3)],lo=0,hi=15,limit=150,klo=0,khi=15)
# Signed subset distance; small explicit bounds make exhaustive solutions valid.
def subsetdist(t):
    a,k=arrk(t);s={0}
    for x in a:s|={v+x for v in s}
    return min(abs(v-k) for v in s)
arrktask('bt-closest-subset-total','Maqsadga eng yaqin to‘plam','The closest subset total',1500,
'Elementlardan ixtiyoriy qism-to‘plam tanlang va tanlangan qiymatlar yig‘indisi bilan k orasidagi ayirmaning modulini imkon qadar kichik qiling. Har bir pozitsiya ko‘pi bilan bir marta tanlanadi; hech narsani tanlamaslik ham ruxsat etilib, uning yig‘indisi 0 hisoblanadi. Faqat eng kichik masofani chiqaring.',
'Select any subset of positions and minimize the absolute difference between its sum and k. Each position may be selected at most once, and the empty subset is allowed with sum zero. Values may be negative. Output only the smallest achievable absolute difference, rather than the selected positions.',
r"""long long ans=LLONG_MAX;for(int m=0;m<(1<<n);++m){long long s=0;for(int i=0;i<n;++i)if(m>>i&1)s+=a[i];ans=min(ans,llabs(s-k));}""",('int m=0','int m=1','Forbids the empty subset.'),subsetdist,[([5,-7,3,5],6),([5],0)],lo=-10,hi=10,limit=18,klo=-15,khi=15)
arrktask('tp-exactly-k-odd-elements','Aynan k ta toq element','Exactly k odd entries',1400,
'Aynan k ta toq element saqlaydigan uzluksiz bo‘laklar sonini chiqaring. Elementning qiymati emas, uning toq yoki juftligi hisobga olinadi. k = 0 bo‘lsa, faqat juft elementlardan iborat bo‘laklar sanaladi. Har bir bo‘lak chegaralar jufti bilan aniqlanadi va bo‘sh bo‘laklar olinmaydi.',
'Count contiguous subarrays containing exactly k odd entries. Only the parity of an element matters, not its magnitude. When k is zero, count subarrays made entirely of even entries. Every subarray is identified by its two boundaries; selecting an empty subarray is not permitted.',
r"""long long ans=0;for(int l=0;l<n;++l){int c=0;for(int r=l;r<n;++r){c+=a[r]%2!=0;ans+=(c==k);}}""",('c==k','c<=k','Counts at most k odd entries instead of exactly k.'),lambda t:sum(sum(x%2!=0 for x in a[i:j])==k for a,k in [arrk(t)] for i in range(len(a)) for j in range(i+1,len(a)+1)),[([1,1,2,1,1],3),([2,4,6],0)],lo=-6,hi=9,limit=150,klo=0,khi=8)
# 915-924 graph tasks. Each input is a simple graph with vertices 1..n.
def graphcase(n,edges,extra=''):return f'{n} {len(edges)}'+(' '+extra if extra else '')+'\n'+''.join(' '.join(map(str,e))+'\n' for e in edges)
def graphs(directed=False,maxn=8):
    cs=[graphcase(3,[(1,2),(2,3)]),graphcase(3,[(1,2),(2,3),(3,1)]),graphcase(1,[]),graphcase(4,[]),graphcase(4,[(1,2),(3,4)]),graphcase(4,[(1,2),(1,3),(2,3),(3,4)])]
    for _ in range(24):
        n=R.randint(1,maxn);es=[(i,j) for i in range(1,n+1) for j in range(1,n+1) if i!=j and (directed or i<j) and R.random()<.3];cs.append(graphcase(n,es))
    return cs
GIN='int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);'
def parsegraph(t):
    v=ints(t);n,m=v[:2];return n,[tuple(v[i:i+2]) for i in range(2,2+2*m,2)]
def graphadd(slug,uz,en,rating,du,de,body,mutation,oracle,directed=False,maxn=8,cases=None):
    add(slug,uz,en,'graphs',rating,('n ta cho‘qqili yo‘naltirilgan graf berilgan. ' if directed else 'n ta cho‘qqili yo‘naltirilmagan graf berilgan. ')+du+' Cho‘qqilar 1 dan n gacha raqamlangan. O‘ziga ketuvchi yoki takroriy qirralar yo‘q; graf bog‘langan bo‘lishi shart emas.',
('You are given a directed graph on n vertices. ' if directed else 'You are given an undirected graph on n vertices. ')+de+' Vertices are numbered 1 through n. There are no self-loops or repeated edges, and the graph is not necessarily connected.',
'Birinchi qatorda n va m. Keyingi m ta qatorda qirraning u va v uchlari beriladi.','The first line contains n and m. Each of the next m lines contains an edge u v.',[f'1 ≤ n ≤ {maxn}',f'0 ≤ m ≤ n(n−1)'+('' if directed else '/2'),'1 ≤ u, v ≤ n; u ≠ v'],GIN+('}' if directed else 'g[v].push_back(u);}')+body+OUT,mutation,cases or graphs(directed,maxn),oracle)
def safe(t):
    n,es=parsegraph(t);g=[[] for _ in range(n)]
    for a,b in es:g[a-1].append(b-1)
    def reaches_cycle(start):
        state=[0]*n
        def dfs(u):
            if state[u]==1:return True
            if state[u]==2:return False
            state[u]=1
            if any(dfs(v) for v in g[u]):return True
            state[u]=2;return False
        return dfs(start)
    return sum(not reaches_cycle(u) for u in range(n))
graphadd('graph-eventual-safe-count','Xavfsiz boshlanishlar','Eventually safe starts',1600,
'Bir cho‘qqidan chiqadigan har qanday yo‘l oxir-oqibat chiqish qirrasi yo‘q cho‘qqida tugasa, u xavfsiz deyiladi. Cheksiz yurish mumkin bo‘lgan kamida bitta tanlov mavjud bo‘lsa, cho‘qqi xavfsiz emas. Xavfsiz cho‘qqilar sonini toping; chiqish qirrasi yo‘q cho‘qqining o‘zi ham xavfsiz.',
'A vertex is safe if every walk starting there eventually stops at a vertex with no outgoing edge. If at least one choice permits an infinite walk, the starting vertex is unsafe. Count safe vertices, including vertices with no outgoing edges themselves.',
r"""vector<int>d(n);function<bool(int)>dfs=[&](int u){if(d[u])return d[u]==2;d[u]=1;for(int v:g[u])if(!dfs(v))return false;d[u]=2;return true;};long long ans=0;for(int i=0;i<n;++i)ans+=dfs(i);""",('return d[u]==2','return d[u]!=0','Treats a back edge into the recursion stack as safe.'),safe,True)
def directedcycle(t):
    n,es=parsegraph(t);d=[[999]*n for _ in range(n)]
    for a,b in es:d[a-1][b-1]=1
    for k in range(n):
        for i in range(n):
            for j in range(n):d[i][j]=min(d[i][j],d[i][k]+d[k][j])
    v=min(d[i][i] for i in range(n));return v if v<999 else -1
graphadd('graph-shortest-directed-cycle','Eng qisqa yo‘naltirilgan sikl','A shortest directed cycle',1600,
'Yo‘nalishlarga rioya qilib, boshlang‘ich cho‘qqiga qaytadigan eng qisqa bo‘sh bo‘lmagan yopiq yo‘l uzunligini toping. Uzunlik bosib o‘tilgan qirralar soni bilan o‘lchanadi. Bunday yo‘l mavjud bo‘lmasa -1 chiqaring. Boshlang‘ich cho‘qqida hech qayerga yurmay turish yopiq yo‘l hisoblanmaydi.',
'Find the length of a shortest nonempty closed walk respecting all edge directions. Its length is the number of traversed edges. Output -1 if no such walk exists. Staying at the starting vertex without traversing an edge is not an admissible closed walk.',
r"""long long ans=1000000;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){if(v==s)ans=min(ans,1LL*d[u]+1);if(d[v]<0){d[v]=d[u]+1;q.push(v);}}}}if(ans==1000000)ans=-1;""",('d[u]+1','d[u]','Forgets the closing edge of a cycle.'),directedcycle,True)
def components(t):
    n,es=parsegraph(t);g=[set() for _ in range(n)]
    for a,b in es:g[a-1].add(b-1);g[b-1].add(a-1)
    groups=[];seen=set()
    for s in range(n):
        if s in seen:continue
        st=[s];seen.add(s);c=[]
        while st:
            u=st.pop();c.append(u)
            for v in g[u]-seen:seen.add(v);st.append(v)
        groups.append(c)
    return g,groups
graphadd('graph-complete-components','To‘liq komponentlar','Complete components',1200,
'Bog‘lanish komponenti ichidagi har bir turli cho‘qqilar jufti qirra bilan bevosita ulangan bo‘lsa, komponent to‘liq deyiladi. To‘liq komponentlar sonini chiqaring. Bitta ajralgan cho‘qqi ham to‘liq komponent hisoblanadi; boshqa komponentdagi qirralar bu komponentning to‘liqligiga ta’sir qilmaydi.',
'A connected component is complete when every pair of distinct vertices inside it has a direct edge. Count complete connected components. An isolated vertex is also a complete component. Edges in a different component do not affect whether the current component is complete.',
r"""vector<int>vis(n);long long ans=0;for(int s=0;s<n;++s)if(!vis[s]){vector<int>st{s};vis[s]=1;long long c=0,e=0;while(!st.empty()){int u=st.back();st.pop_back();c++;e+=g[u].size();for(int v:g[u])if(!vis[v]){vis[v]=1;st.push_back(v);}}if(e==c*(c-1))ans++;}""",('e==c*(c-1)','e==2*(c-1)','Counts trees rather than complete components.'),lambda t:sum(all(v in g[u] for u in c for v in c if u!=v) for g,cc in [components(t)] for c in cc))
# Functional graph: two starting vertices are on a separate line.
def func_cases():
    aa=[([2,3,4,3],1,2),([2,1,4,3],1,3),([0],1,1),([0,0],1,2),([2,3,0],1,2)]
    aa += [([R.randint(0,n) for _ in range(n)],R.randint(1,n),R.randint(1,n)) for n in [R.randint(1,12) for _ in range(25)]]
    return [str(len(a))+'\n'+' '.join(map(str,a))+f'\n{x} {y}\n' for a,x,y in aa]
def meet(t):
    v=ints(t);n=v[0];a=v[1:n+1];x,y=v[-2:]
    def walk(x):
        d={}
        while x and x not in d:d[x]=len(d);x=a[x-1]
        return d
    d,e=walk(x),walk(y);cs=set(d)&set(e)
    return min(cs,key=lambda u:(max(d[u],e[u]),u)) if cs else -1
add('graph-functional-closest-meeting','Ikkita yo‘lning uchrashuvi','The closest meeting vertex','graphs',1500,
'Har bir cho‘qqidan ko‘pi bilan bitta qirra chiqadigan yo‘naltirilgan graf va ikkita boshlanish x, y berilgan. Ikkalasidan ham yetib boriladigan v cho‘qqisini tanlang. x dan v gacha va y dan v gacha eng qisqa masofalarning kattasi minimal bo‘lsin. Tenglikda eng kichik raqamli v ni chiqaring. Mos cho‘qqi yo‘q bo‘lsa -1 chiqaring; boshlanishdan o‘ziga masofa 0.',
'A directed graph has at most one outgoing edge per vertex. Given starting vertices x and y, choose a vertex v reachable from both. Minimize the larger of the two shortest distances from x and y to v. Break ties by the smallest vertex number. Print -1 if no common reachable vertex exists. A start reaches itself at distance zero.',
'Birinchi qatorda n. Ikkinchi qatorda n ta keyingi cho‘qqi raqami; 0 qirra yo‘qligini bildiradi. Uchinchi qatorda x va y.','The first line contains n. The second contains n successors; zero means no outgoing edge. The third contains x and y.',['1 ≤ n ≤ 100000','0 ≤ next_i ≤ n','1 ≤ x, y ≤ n'],
r"""int n;cin>>n;vector<int>a(n+1);for(int i=1;i<=n;++i)cin>>a[i];int x,y;cin>>x>>y;auto walk=[&](int s){vector<int>d(n+1,-1);int k=0;while(s&&d[s]<0){d[s]=k++;s=a[s];}return d;};auto d=walk(x),e=walk(y);long long ans=-1,best=LLONG_MAX;for(int i=1;i<=n;++i)if(d[i]>=0&&e[i]>=0){long long z=max(d[i],e[i]);if(z<best){best=z;ans=i;}}"""+OUT,('max(d[i],e[i])','d[i]+e[i]','Minimizes total distance rather than the larger distance.'),func_cases(),meet)
def coloredcases():
    ee=[(3,[(1,2,0),(2,3,1)]),(3,[(1,2,0),(2,3,0)]),(1,[]),(4,[(1,2,0),(1,2,1),(2,3,0),(3,4,1)])]
    for _ in range(24):
        n=R.randint(1,9);ee.append((n,[(u,v,R.randint(0,1)) for u in range(1,n+1) for v in range(1,n+1) if u!=v and R.random()<.2]))
    return [graphcase(n,e) for n,e in ee]
def altpaths(t):
    v=ints(t);n,m=v[:2];g=[[] for _ in range(n)]
    for i in range(m):a,b,c=v[2+3*i:5+3*i];g[a-1].append((b-1,c))
    d={(0,0):0,(0,1):0};q=collections.deque(d)
    while q:
        u,c=q.popleft()
        for w,b in g[u]:
            if b!=c and (w,b) not in d:d[w,b]=d[u,c]+1;q.append((w,b))
    vals=[min(d.get((u,c),10**9) for c in [0,1]) for u in range(n)];return sum(x<10**9 for x in vals)
add('graph-alternating-edge-reachability','Ranglar almashinadigan yo‘llar','Paths with alternating edge colours','graphs',1600,
'Qirralari 0 yoki 1 rangli yo‘naltirilgan graf berilgan. 1-cho‘qqidan boshlab, ketma-ket yurilgan har ikki qirraning ranglari har xil bo‘lishi talab qilinadi. Shunday yo‘l bilan yetib borish mumkin bo‘lgan cho‘qqilar sonini toping. Birinchi qirra istalgan rangda bo‘lishi mumkin, 1-cho‘qqining o‘zi ham sanaladi. Bir juft cho‘qqi orasida har bir rangdan bittadan qirra bo‘lishi mumkin.',
'Edges of a directed graph have colour zero or one. Starting at vertex 1, consecutive traversed edges must have different colours. Count vertices reachable by a walk satisfying this rule. The first edge can have either colour, and vertex 1 itself is included. A pair of vertices may have one edge of each colour.',
'Birinchi qatorda n, m. Keyingi m qatorda u, v, c beriladi: u dan v ga c rangli qirra.','The first line contains n and m. The next m lines contain u v c: an edge from u to v of colour c.',['1 ≤ n ≤ 100000','0 ≤ m ≤ 200000','1 ≤ u, v ≤ n; u ≠ v','c ∈ {0, 1}'],
r"""int n,m;cin>>n>>m;vector<vector<pair<int,int>>>g(n);while(m--){int u,v,c;cin>>u>>v>>c;g[u-1].emplace_back(v-1,c);}vector<array<int,2>>vis(n);queue<pair<int,int>>q;vis[0]={1,1};q.emplace(0,0);q.emplace(0,1);while(!q.empty()){auto [u,c]=q.front();q.pop();for(auto [v,b]:g[u])if(b!=c&&!vis[v][b]){vis[v][b]=1;q.emplace(v,b);}}long long ans=0;for(auto x:vis)ans+=(x[0]||x[1]);"""+OUT,('b!=c&&!vis[v][b]','!vis[v][b]','Ignores the alternating-colour restriction.'),coloredcases(),altpaths)
def connectedsets(t):
    g,_=components(t);n=len(g);ans=0
    for m in range(1,1<<n):
        seen={next(i for i in range(n) if m>>i&1)};st=list(seen)
        while st:
            u=st.pop()
            for v in g[u]:
                if m>>v&1 and v not in seen:seen.add(v);st.append(v)
        ans+=len(seen)==m.bit_count()
    return ans
graphadd('bt-count-connected-vertex-subsets','Bog‘langan qism-to‘plamlar','Connected vertex subsets',1600,
'Bo‘sh bo‘lmagan cho‘qqilar qism-to‘plamini tanlang va faqat shu cho‘qqilar orasidagi qirralarni qoldiring. Hosil bo‘lgan graf bog‘langan bo‘ladigan tanlovlar sonini chiqaring. Bitta cho‘qqidan iborat tanlov ham bog‘langan. Tanlovlar faqat cho‘qqilar to‘plami bilan farqlanadi; yo‘llarning nechta ekanligi qo‘shimcha tanlov bermaydi.',
'Choose a nonempty subset of vertices and retain exactly the edges whose endpoints are both chosen. Count choices for which this induced graph is connected. A one-vertex graph counts as connected. Choices differ only by their vertex sets; having several paths within the same chosen set does not create additional choices.',
r"""long long ans=0;for(int mask=1;mask<(1<<n);++mask){int s=__builtin_ctz((unsigned)mask),seen=1<<s;vector<int>st{s};while(!st.empty()){int u=st.back();st.pop_back();for(int v:g[u])if((mask>>v&1)&&!(seen>>v&1)){seen|=1<<v;st.push_back(v);}}ans+=(seen==mask);}""",('ans+=(seen==mask)','ans+=(__builtin_popcount((unsigned)mask)>1&&seen==mask)','Omits single-vertex connected sets.'),connectedsets,maxn=12)
def throughone(t):
    n,es=parsegraph(t);g=[[] for _ in range(n)]
    for a,b in es:g[a-1].append(b-1);g[b-1].append(a-1)
    ans=999
    def go(u,path):
        nonlocal ans
        for v in g[u]:
            if v==0 and len(path)>=3:ans=min(ans,len(path))
            elif v not in path:go(v,path+[v])
    go(0,[0]);return ans if ans<999 else -1
graphadd('graph-shortest-cycle-through-one','Birinchi cho‘qqidan o‘tgan sikl','A cycle through vertex one',1600,
'1-cho‘qqidan o‘tadigan eng qisqa oddiy siklning uzunligini toping. Oddiy siklda boshlanish va tugash cho‘qqisi bir xil, qolgan cho‘qqilar esa takrorlanmaydi; kamida uchta qirra bo‘lishi kerak. Uzunlik qirralar sonidir. Grafning boshqa joyidagi sikl 1 dan o‘tmasa javobga yaramaydi. Mos sikl yo‘q bo‘lsa -1 chiqaring.',
'Find the length of a shortest simple cycle containing vertex 1. A simple cycle repeats no vertex except its common start and end, and must have at least three edges. Length is measured in edges. A cycle elsewhere in the graph is not sufficient unless it contains vertex 1. Print -1 if there is no qualifying cycle.',
r"""long long ans=1000000;for(int ban:g[0]){vector<int>d(n,-1);queue<int>q;d[0]=0;q.push(0);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){if((u==0&&v==ban)||(u==ban&&v==0))continue;if(d[v]<0){d[v]=d[u]+1;q.push(v);}}}if(d[ban]>=0)ans=min(ans,1LL*d[ban]+1);}if(ans==1000000)ans=-1;""",('1LL*d[ban]+1','1LL*d[ban]','Forgets to restore the excluded closing edge.'),throughone,maxn=8)
def widestcases():
    cs=[graphcase(3,[(1,2,5),(2,3,4),(1,3,2)]),graphcase(3,[(1,2,8)]),graphcase(2,[(1,2,1)])]
    for _ in range(24):
        n=R.randint(2,8);cs.append(graphcase(n,[(i,j,R.randint(1,20)) for i in range(1,n+1) for j in range(i+1,n+1) if R.random()<.4]))
    return cs
def widest(t):
    v=ints(t);n,m=v[:2];d=[[0]*n for _ in range(n)]
    for i in range(m):a,b,w=v[2+3*i:5+3*i];d[a-1][b-1]=d[b-1][a-1]=w
    for k in range(n):
        for i in range(n):
            for j in range(n):d[i][j]=max(d[i][j],min(d[i][k],d[k][j]))
    return d[0][-1] or -1
add('graph-widest-capacity-path','Yo‘lning eng zaif qirrasi','The weakest edge of a path','graphs',1600,
'Musbat sig‘imli qirralarga ega yo‘naltirilmagan graf berilgan. Yo‘lning sig‘imi — undagi qirralar sig‘imlarining eng kichigi. 1-cho‘qqidan n-cho‘qqiga boradigan yo‘llar orasida sig‘imi eng katta bo‘lganining sig‘imini toping. Bu masalada qirralar sig‘imlari qo‘shilmaydi. Ikki cho‘qqi orasida yo‘l umuman bo‘lmasa, -1 chiqaring; n kamida 2.',
'An undirected graph has a positive capacity on every edge. The capacity of a path is the minimum capacity among its edges. Find the greatest path capacity achievable from vertex 1 to vertex n. Edge capacities are not added together in this task. Print -1 if the two vertices are disconnected. There are at least two vertices.',
'Birinchi qatorda n, m. Keyingi m qatorda u, v, w: qirra uchlari va sig‘imi.','The first line contains n and m. Each of the next m lines contains u v w, an edge and its capacity.',['2 ≤ n ≤ 100','0 ≤ m ≤ n(n−1)/2','1 ≤ w ≤ 10^9','1 ≤ u < v ≤ n'],
r"""int n,m;cin>>n>>m;vector<vector<long long>>d(n,vector<long long>(n));while(m--){int u,v;long long w;cin>>u>>v>>w;d[u-1][v-1]=d[v-1][u-1]=w;}for(int k=0;k<n;++k)for(int i=0;i<n;++i)for(int j=0;j<n;++j)d[i][j]=max(d[i][j],min(d[i][k],d[k][j]));long long ans=d[0][n-1];if(!ans)ans=-1;"""+OUT,('min(d[i][k],d[k][j])','max(d[i][k],d[k][j])','Combines segments using the strongest edge instead of the weakest.'),widestcases(),widest)
def hamcycles(t):
    n,es=parsegraph(t);E=set(es);return sum(all((u,v) in E for u,v in zip((1,)+p,p+(1,))) for p in itertools.permutations(range(2,n+1)))
graphadd('bt-directed-hamiltonian-cycles','Har bir cho‘qqidan bir marta','A round through every vertex',1800,
'1-cho‘qqidan boshlanib, boshqa har bir cho‘qqiga aynan bir marta kirib, oxirida 1 ga qaytadigan yo‘naltirilgan sikllar sonini toping. Sikl yurish tartibi bilan farqlanadi: teskari tartib qirralar mavjud bo‘lsa boshqa sikl hisoblanadi. Boshlanish har doim 1 bo‘lgani uchun siklni aylantirib qayta yozish yangi tanlov bermaydi.',
'Count directed cycles that start at vertex 1, visit every other vertex exactly once, and return to vertex 1. Cycles differ by their visit order: a reversed order is a different cycle when its edges exist. Fixing the start at vertex 1 prevents cyclic rotations of the same traversal from being counted again.',
r"""long long ans=0;if(n>=2){vector<vector<int>>dp(1<<n,vector<int>(n));dp[1][0]=1;for(int mask=1;mask<(1<<n);++mask)for(int u=0;u<n;++u)if(dp[mask][u])for(int v:g[u])if(!(mask>>v&1))dp[mask|1<<v][v]+=dp[mask][u];for(auto [u,v]:es)if(v==0)ans+=dp[(1<<n)-1][u];}""",('if(v==0)','if(u==0)','Uses the wrong direction for the closing edge.'),hamcycles,True,maxn=9,cases=[s for s in graphs(True,8) if not s.startswith('1 ')] )
def degreepairs(t):
    g,_=components(t);return sum(len(g[u])==len(g[v]) and v not in g[u] for u in range(len(g)) for v in range(u+1,len(g)))
graphadd('graph-nonadjacent-equal-degree-pairs','Bir xil darajali qo‘shni bo‘lmaganlar','Equal degrees without an edge',1200,
'Qirra bilan bevosita ulanmagan va darajalari teng bo‘lgan tartiblanmagan cho‘qqilar juftlari sonini toping. Cho‘qqining darajasi unga tutash qirralar sonidir. Turli komponentdagi cho‘qqilar ham tanlanishi mumkin. Juftlikdagi cho‘qqilar turli bo‘lishi shart; (u, v) va (v, u) bitta juftlik hisoblanadi.',
'Count unordered pairs of distinct vertices that have equal degree and are not joined by an edge. The degree of a vertex is the number of incident edges. Vertices in different connected components may be paired. The choices (u, v) and (v, u) represent the same pair, and a vertex cannot be paired with itself.',
r"""vector<vector<bool>>adj(n,vector<bool>(n));for(auto [u,v]:es)adj[u][v]=adj[v][u]=true;long long ans=0;for(int u=0;u<n;++u)for(int v=u+1;v<n;++v)if(g[u].size()==g[v].size()&&!adj[u][v])ans++;""",('&&!adj[u][v]','&&adj[u][v]','Counts adjacent pairs instead of nonadjacent pairs.'),degreepairs)
# 925-934 trees: distances, cuts, subsets and coverings.
def treedata(n,vals,edges,k=None):return str(n)+(' '+str(k) if k is not None else '')+'\n'+(' '.join(map(str,vals))+'\n' if vals is not None else '')+''.join(f'{u} {v}\n' for u,v in edges)
def treecases(valhi=9,k=False,maxn=12):
    ts=[]
    for n,es in [(3,[(1,2),(2,3)]),(4,[(1,2),(1,3),(1,4)]),(1,[]),(2,[(1,2)]),(5,[(1,2),(2,3),(3,4),(4,5)])]+[(R.randint(1,maxn),None) for _ in range(22)]+[(maxn,None)]:
        if es is None:es=[(i,R.randint(1,i-1)) for i in range(2,n+1)]
        vals=[R.randint(0,valhi) for _ in range(n)];ts.append(treedata(n,vals,es,R.randint(0,n) if k else None))
    return ts
def pt(t,k=False):
    v=ints(t);n=v[0];off=2 if k else 1;a=v[off:off+n];es=[(v[i]-1,v[i+1]-1) for i in range(off+n,len(v),2)];g=[[] for _ in range(n)]
    for u,w in es:g[u].append(w);g[w].append(u)
    return n,a,g,(v[1] if k else None)
def tdist(g):
    ds=[]
    for u in range(len(g)):
        d=[-1]*len(g);d[u]=0;q=collections.deque([u])
        while q:
            x=q.popleft()
            for y in g[x]:
                if d[y]<0:d[y]=d[x]+1;q.append(y)
        ds.append(d)
    return ds
TIN='int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}'
TKIN=TIN.replace('cin>>n;','int k;cin>>n>>k;')
def treeadd(slug,uz,en,rating,du,de,body,mutation,oracle,valhi=9,k=False,maxn=12,cases=None):
    add(slug,uz,en,'trees',rating,'n ta cho‘qqili daraxt va har bir cho‘qqiga yozilgan a_i qiymati berilgan. '+du+' Daraxt bog‘langan, siklsiz va yo‘naltirilmagan. Cho‘qqilar 1 dan raqamlanadi; yo‘l uzunligi qirralar sonidir.',
'You are given a tree on n vertices, with value a_i at vertex i. '+de+' The tree is connected, undirected and has no cycles. Vertices are numbered from one, and path lengths count edges.',
('Birinchi qatorda n va k. ' if k else 'Birinchi qatorda n. ')+'Ikkinchi qatorda n ta a_i. Keyingi n−1 qatorda qirralar u v beriladi.',
('The first line contains n and k. ' if k else 'The first line contains n. ')+'The second contains n vertex values; the next n−1 lines contain edges u v.',[f'1 ≤ n ≤ {maxn}',f'0 ≤ a_i ≤ {valhi}']+(['0 ≤ k ≤ n'] if k else []),
(TKIN if k else TIN)+body+OUT,mutation,cases or treecases(valhi,k,maxn),oracle)
# Weighted distance: use a_i as multiplicity, making every supplied value meaningful.
def squaredd(t):
    n,a,g,_=pt(t);d=tdist(g);return sum(a[i]*a[j]*d[i][j]**2 for i in range(n) for j in range(i+1,n))
treeadd('tree-weighted-squared-distance-sum','Masofalar kvadratining vaznli yig‘indisi','Weighted squared tree distances',1600,
'Har bir tartiblanmagan turli cho‘qqilar jufti (u, v) uchun a_u · a_v · dist(u, v)^2 qiymatini oling. Barcha juftliklar uchun shu qiymatlar yig‘indisini toping. dist daraxtdagi yagona oddiy yo‘l uzunligi. Bitta cho‘qqili daraxtda juftlik yo‘q, yig‘indi 0.',
'For every unordered pair of distinct vertices u and v, take a_u · a_v · dist(u, v)^2. Find the sum over all such pairs. Here dist is the length of the unique simple path in the tree. A tree with one vertex has no pairs and therefore contributes zero.',
r"""long long ans=0;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}for(int t=s+1;t<n;++t)ans+=a[s]*a[t]*d[t]*d[t];}""",('d[t]*d[t]','d[t]','Uses distance instead of squared distance.'),squaredd,maxn=100)
def cutprod(t):
    n,a,g,_=pt(t);best=0
    for u in range(n):
        for v in g[u]:
            if v<u:continue
            seen={u};st=[u]
            while st:
                x=st.pop()
                for y in g[x]:
                    if (x==u and y==v) or y in seen:continue
                    seen.add(y);st.append(y)
            s=sum(a[i] for i in seen);best=max(best,s*(sum(a)-s))
    return best
treeadd('tree-maximum-product-after-cut','Qirra uzilgandagi ko‘paytma','The best product after one cut',1400,
'Bitta qirrani o‘chirib, daraxtni ikkita komponentga ajrating. Har bir komponentning vazni undagi a_i qiymatlar yig‘indisidir. Ikkala vazn ko‘paytmasining eng katta qiymatini toping. Qiymatlar manfiy emas. Daraxtda bitta cho‘qqi bo‘lsa, qirra yo‘qligi sababli 0 chiqaring; aks holda aynan bitta qirra o‘chiriladi.',
'Remove exactly one edge to split the tree into two components. The weight of a component is the sum of its vertex values. Maximize the product of the two component weights. Values are nonnegative. When n equals one, output zero because no edge exists; otherwise exactly one edge must be removed.',
r"""long long total=accumulate(a.begin(),a.end(),0LL),ans=0;function<long long(int,int)>dfs=[&](int u,int p){long long s=a[u];for(int v:g[u])if(v!=p)s+=dfs(v,u);if(p!=-1)ans=max(ans,s*(total-s));return s;};dfs(0,-1);""",('s*(total-s)','s*total','Does not subtract the detached component from the other side.'),cutprod,maxn=100)
def smalltree(t):
    n,a,g,k=pt(t,True);d=tdist(g);ans=0
    for m in range(1,1<<n):
        c=[i for i in range(n) if m>>i&1];seen={c[0]};st=c[:1]
        while st:
            for v in g[st.pop()]:
                if m>>v&1 and v not in seen:seen.add(v);st.append(v)
        if len(seen)==len(c) and max(d[u][v] for u in c for v in c)<=k and sum(a[i] for i in c)%2==0:ans+=1
    return ans
treeadd('bt-even-weight-small-diameter-subtrees','Qisqa diametrli juft daraxtchalar','Even-weight small-diameter subtrees',1800,
'Bo‘sh bo‘lmagan cho‘qqilar to‘plamini tanlang. Uning hosil qilgan qism-grafi bog‘langan, qiymatlar yig‘indisi juft, diametri esa k dan oshmaydigan bo‘lsin. Shunday to‘plamlar sonini toping. Diametr tanlangan cho‘qqilar orasidagi eng katta masofa; bitta cho‘qqining diametri 0. Har bir to‘plam bir marta sanaladi.',
'Count nonempty vertex sets whose induced graph is connected, whose vertex-value sum is even, and whose diameter is at most k. Diameter means the greatest distance between two selected vertices; a singleton has diameter zero. Count each vertex set once, independently of traversal order.',
r"""vector<vector<int>>d(n,vector<int>(n,-1));for(int s=0;s<n;++s){queue<int>q;d[s][s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[s][v]<0){d[s][v]=d[s][u]+1;q.push(v);}}}long long ans=0;for(int m=1;m<(1<<n);++m){int cnt=0,e=0;long long sum=0;bool ok=true;for(int u=0;u<n;++u)if(m>>u&1){cnt++;sum+=a[u];for(int v:g[u])e+=(m>>v&1);for(int v=u+1;v<n;++v)if((m>>v&1)&&d[u][v]>k)ok=false;}if(ok&&e==2*(cnt-1)&&sum%2==0)ans++;}""",('d[u][v]>k','d[u][v]>=k','Rejects a diameter equal to the bound.'),smalltree,k=True,maxn=12)
def domination(t):
    n,a,g,_=pt(t);return min(sum(a[i] for i in range(n) if m>>i&1) for m in range(1<<n) if all(m>>u&1 or any(m>>v&1 for v in g[u]) for u in range(n)))
treeadd('tree-min-cost-dominating-set','Eng arzon kuzatuvchilar','The cheapest tree watchers',1800,
'u cho‘qqiga kuzatuvchi qo‘yish a_u turadi. Kuzatuvchi o‘zi turgan cho‘qqini va bevosita qo‘shnilarini kuzatadi. Barcha cho‘qqilar kuzatilishi uchun kerak bo‘lgan eng kichik umumiy xarajatni toping. Har bir cho‘qqiga ko‘pi bilan bitta kuzatuvchi qo‘yiladi; kuzatuvchi qo‘yilmagan cho‘qqi qo‘shnisi tomonidan kuzatilishi mumkin.',
'Placing a watcher at vertex u costs a_u. A watcher covers its own vertex and its immediate neighbours. Find the minimum total cost needed to cover every vertex. At most one watcher may be placed per vertex, and a vertex without a watcher may be covered by a neighbouring watcher.',
r"""long long ans=LLONG_MAX;for(int m=0;m<(1<<n);++m){bool ok=true;long long c=0;for(int u=0;u<n;++u){if(m>>u&1)c+=a[u];else{bool hit=false;for(int v:g[u])if(m>>v&1)hit=true;if(!hit)ok=false;}}if(ok)ans=min(ans,c);}""",('if(m>>v&1)hit=true','if(!(m>>v&1))hit=true','Treats an unselected neighbour as a watcher.'),domination,maxn=16)
def visit(t):
    n,a,g,_=pt(t);needed=set()
    def dfs(u,p):
        has=bool(a[u])
        for v in g[u]:
            if v!=p and dfs(v,u):needed.add((u,v));has=True
        return has
    dfs(0,-1);return 2*len(needed)
treeadd('tree-marked-round-trip','Belgilarni yig‘ib qayting','Collect marks and return',1300,
'a_i qiymati 1 bo‘lgan cho‘qqilar belgilangan. 1-cho‘qqidan boshlab, barcha belgilangan cho‘qqilarga kirib, yana 1-cho‘qqiga qaytish kerak. Eng kam nechta qirra bosib o‘tilishini toping. Qirra qayta yurilsa har safar sanaladi. Hech qanday belgilangan cho‘qqi bo‘lmasa yoki faqat boshlanish belgilangan bo‘lsa, yurmaslik mumkin.',
'Vertices with value one are marked. Start at vertex 1, visit every marked vertex, and return to vertex 1. Minimize the total number of traversed edges, counting repeated traversals separately. It is permitted to stay still when there are no marks or when only the starting vertex is marked.',
r"""long long ans=0;function<bool(int,int)>dfs=[&](int u,int p){bool has=a[u];for(int v:g[u])if(v!=p&&dfs(v,u)){ans+=2;has=true;}return has;};dfs(0,-1);""",('ans+=2','ans++','Forgets the return trip.'),visit,valhi=1,maxn=100)
def pathxor(t):
    n,a,g,_=pt(t);ans=0
    for s in range(n):
        def go(u,p,x):
            nonlocal ans
            x^=a[u]
            if u>=s and x==0:ans+=1
            for v in g[u]:
                if v!=p:go(v,u,x)
        go(s,-1,0)
    return ans
treeadd('tree-count-zero-xor-vertex-paths','XOR qiymati nol bo‘lgan yo‘llar','Vertex paths with zero XOR',1700,
'Yo‘lning qiymati undagi barcha cho‘qqilar a_i qiymatlarining bitli XOR natijasidir; ikkala uch ham qatnashadi. Qiymati nol bo‘lgan oddiy yo‘llar sonini toping. Yo‘l va uning teskari yo‘nalishi bitta hisoblanadi. Bitta cho‘qqidan iborat yo‘l ham ruxsat etiladi va qiymati o‘sha cho‘qqidagi a_i ga teng.',
'The value of a path is the bitwise XOR of the vertex values along it, including both endpoints. Count simple paths whose value is zero. A path and its reversal are the same path. A path consisting of one vertex is allowed, and its value is the value stored at that vertex.',
r"""long long ans=0;for(int s=0;s<n;++s){function<void(int,int,long long)>dfs=[&](int u,int p,long long x){x^=a[u];if(u>=s&&x==0)ans++;for(int v:g[u])if(v!=p)dfs(v,u,x);};dfs(s,-1,0);}""",('u>=s&&x==0','u>s&&x==0','Omits single-vertex paths.'),pathxor,maxn=100)
def rootgcd(t):
    n,a,g,_=pt(t)
    def go(u,p,vals):return math.gcd(*vals,a[u])+sum(go(v,u,vals+[a[u]]) for v in g[u] if v!=p)
    return go(0,-1,[])
treeadd('tree-sum-root-path-gcd','Ildiz yo‘llaridagi EKUB','GCDs on root paths',1400,
'Daraxtning ildizi 1-cho‘qqi. Har bir u uchun 1 dan u gacha yo‘ldagi barcha a_i qiymatlarning eng katta umumiy bo‘luvchisini oling. Shu n ta natijaning yig‘indisini chiqaring. Yo‘lning ikkala uchi ham kiradi. Nol qiymatlar bo‘lishi mumkin; faqat nollardan iborat yo‘lning EKUB qiymati 0 deb olinadi.',
'Root the tree at vertex 1. For each vertex u, take the greatest common divisor of all vertex values on the path from 1 to u, including both endpoints. Sum these n results. Zero values are allowed; the greatest common divisor of a list containing only zeroes is defined as zero.',
r"""long long ans=0;function<void(int,int,long long)>dfs=[&](int u,int p,long long x){x=gcd(x,a[u]);ans+=x;for(int v:g[u])if(v!=p)dfs(v,u,x);};dfs(0,-1,0);""",('x=gcd(x,a[u])','x=a[u]','Ignores the earlier vertices of the root path.'),rootgcd,valhi=100,maxn=100)
def leafpairs(t):
    n,a,g,_=pt(t);ds=tdist(g);leaves=[u for u in range(n) if len(g[u])<=1];return sum(a[u]==a[v] and ds[u][v]%2==0 for u,v in itertools.combinations(leaves,2))
treeadd('tree-same-colour-even-leaf-pairs','Bir rangli juft masofadagi barglar','Same-colour leaves at even distance',1500,
'a_i cho‘qqining rangini bildiradi. Darajasi 1 bo‘lgan cho‘qqi barg deyiladi; bitta cho‘qqili daraxtning yagona cho‘qqisi ham barg. Rangi bir xil va o‘zaro masofasi juft bo‘lgan turli barglarning tartiblanmagan juftlari sonini toping. Har bir juftlik faqat bir marta sanaladi.',
'The value a_i is the colour of vertex i. A leaf has degree one; the only vertex of a one-vertex tree is also a leaf. Count unordered pairs of distinct leaves with the same colour and even distance between them. Each pair is counted once, regardless of which leaf is mentioned first.',
r"""long long ans=0;vector<int>dep(n);function<void(int,int)>dfs=[&](int u,int p){for(int v:g[u])if(v!=p){dep[v]=dep[u]+1;dfs(v,u);}};dfs(0,-1);for(int u=0;u<n;++u)for(int v=u+1;v<n;++v)if(g[u].size()<=1&&g[v].size()<=1&&a[u]==a[v]&&(dep[u]+dep[v])%2==0)ans++;""",('(dep[u]+dep[v])%2==0','(dep[u]+dep[v])%2==1','Counts odd distances instead of even distances.'),leafpairs,valhi=2,maxn=100)
def uniform(t):
    n,a,g,_=pt(t);best=0
    def dfs(u,p,length):
        nonlocal best
        best=max(best,length)
        for v in g[u]:
            if v!=p and a[v]==a[u]:dfs(v,u,length+1)
    for u in range(n):dfs(u,-1,0)
    return best
treeadd('tree-longest-single-colour-path','Bir rangli eng uzun yo‘l','The longest one-colour path',1600,
'a_i cho‘qqining rangidir. Barcha cho‘qqilarining rangi bir xil bo‘lgan eng uzun oddiy yo‘lni toping. Javob yo‘ldagi qirralar soni bilan o‘lchanadi, cho‘qqilar soni bilan emas. Bir xil rangli yonma-yon cho‘qqilar bo‘lmasa, bitta cho‘qqidan iborat yo‘l tanlanadi va javob 0 bo‘ladi.',
'The value a_i is the colour of vertex i. Find the longest simple path whose vertices all have the same colour. Report its length in edges, rather than its number of vertices. If no adjacent vertices have the same colour, a one-vertex path is permitted and the answer is zero.',
r"""long long ans=0;function<int(int,int)>dfs=[&](int u,int p){int first=0,second=0;for(int v:g[u])if(v!=p){int z=dfs(v,u)+1;if(a[v]!=a[u])continue;if(z>first){second=first;first=z;}else second=max(second,z);}ans=max(ans,1LL*(first+second));return first;};dfs(0,-1);""",('first+second','first','Ignores paths joining two branches.'),uniform,valhi=2,maxn=100)
def markedradius(t):
    n,a,g,_=pt(t);d=tdist(g);return min(max([0]+[d[u][v] for v in range(n) if a[v]]) for u in range(n))
treeadd('tree-centre-of-marked-vertices','Belgilar uchun eng yaqin markaz','A centre for marked vertices',1600,
'a_i qiymati 1 bo‘lgan cho‘qqilar belgilangan. Istalgan cho‘qqini markaz qilib tanlang va undan belgilangan cho‘qqilargacha masofalarning eng kattasini o‘lchang. Shu eng katta masofaning mumkin bo‘lgan eng kichik qiymatini toping. Markaz belgilangan bo‘lishi shart emas. Belgilangan cho‘qqi bo‘lmasa, javob 0.',
'Vertices with value one are marked. Choose any vertex as a centre and measure its greatest distance to a marked vertex. Minimize this greatest distance over all centres. The chosen centre does not have to be marked. If there are no marked vertices, the required answer is defined to be zero.',
r"""long long ans=n;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);int far=0;while(!q.empty()){int u=q.front();q.pop();if(a[u])far=max(far,d[u]);for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}ans=min(ans,1LL*far);}""",('ans=min(ans,1LL*far)','ans=max(ans,1LL*far)','Chooses the worst centre instead of the best.'),markedradius,valhi=1,maxn=100)
# 935-944: interval and state-based dynamic programming.
def balloons(t):
    aa=tuple(ar(t))
    @functools.lru_cache(None)
    def go(a):return max([0]+[(a[i-1] if i else 1)*a[i]*(a[i+1] if i+1<len(a) else 1)+go(a[:i]+a[i+1:]) for i in range(len(a))])
    if len(aa)<=14:return go(aa)
    b=[1]+list(aa)+[1];dp={}
    for length in range(1,len(aa)+1):
        for i in range(1,len(b)-length):
            j=i+length-1;dp[i,j]=max(dp.get((i,k-1),0)+dp.get((k+1,j),0)+b[i-1]*b[k]*b[j+1] for k in range(i,j+1))
    return dp[1,len(aa)]
arrtask('dp-burst-balloon-order','Sharlarni yorish tartibi','An order for bursting balloons','dynamic-programming',1900,
'Elementlar qator bo‘lib turgan sharlar qiymatidir. Sharni yorsangiz, uning qiymati hozirgi chap va o‘ng qo‘shnilari qiymatlariga ko‘paytirilib ball beradi; yo‘q qo‘shni qiymati 1. Yorilgan shar yo‘qoladi va qo‘shnilari yaqinlashadi. Barcha sharlarni yorishdan olinadigan eng katta jami ballni toping.',
'The entries are balloon values in a row. Bursting a balloon earns its value times those of its current left and right neighbours; a missing neighbour has value one. The balloon disappears and its neighbours become adjacent. Maximize the total score after bursting every balloon.',
r"""a.insert(a.begin(),1);a.push_back(1);vector<vector<long long>>d(n+2,vector<long long>(n+2));for(int len=1;len<=n;++len)for(int l=1;l+len-1<=n;++l){int r=l+len-1;for(int k=l;k<=r;++k)d[l][r]=max(d[l][r],d[l][k-1]+d[k+1][r]+a[l-1]*a[k]*a[r+1]);}long long ans=d[1][n];""",('a[l-1]*a[k]*a[r+1]','a[k]','Omits the neighbouring multipliers.'),balloons,[[3,1,5,8],[1,5]],0,9,40)
def printer(t):
    s=t.strip()
    @functools.lru_cache(None)
    def go(i,j):
        if i>j:return 0
        return min([1+go(i+1,j)]+[go(i+1,k-1)+go(k,j) for k in range(i+1,j+1) if s[k]==s[i]])
    return go(0,len(s)-1)
add('dp-overwriting-letter-printer','Ustidan yozadigan printer','An overwriting letter printer','dynamic-programming',1900,
'Uzunligi s bilan bir xil bo‘lgan bo‘sh qator bor. Printer bir amalda istalgan uzluksiz oraliqqa bitta tanlangan harfni yozadi; oldingi yozuvlar ustidan yozishi mumkin. Yakunda qator aynan s bo‘lishi uchun kerak bo‘lgan eng kam amallar sonini toping. Har bir amalda oraliq bo‘sh emas va uning ichidagi barcha pozitsiyaga bir xil harf yoziladi.',
'A blank row has the same length as the target string s. In one operation, a printer writes one chosen letter across any nonempty contiguous interval, overwriting earlier letters there. Find the minimum number of operations needed to obtain exactly s. The entire selected interval receives the same letter in an operation.',
'Yagona qatorda s beriladi.','The only line contains the target string s.',['1 ≤ |s| ≤ 100','s ∈ {a, b, c}*'],
r"""string s;cin>>s;int n=s.size();vector<vector<int>>d(n,vector<int>(n));for(int i=n-1;i>=0;--i){d[i][i]=1;for(int j=i+1;j<n;++j){d[i][j]=1+d[i+1][j];for(int k=i+1;k<=j;++k)if(s[k]==s[i])d[i][j]=min(d[i][j],(k==i+1?0:d[i+1][k-1])+d[k][j]);}}long long ans=d[0][n-1];"""+OUT,('if(s[k]==s[i])','if(s[k]!=s[i])','Merges operations for unequal letters.'),stringcases(['aba','aaabbb'],'abc',99),printer)
def stick(t):
    v=ints(t);L,n=v[:2];a=[0]+sorted(v[2:])+[L]
    @functools.lru_cache(None)
    def go(i,j):return min([a[j]-a[i]+go(i,k)+go(k,j) for k in range(i+1,j)],default=0)
    return go(0,n+1)
scases=['7 4\n1 3 4 5\n','9 2\n2 6\n','2 0\n','100 1\n50\n']
for _ in range(24):
    L=R.randint(2,100);a=R.sample(range(1,L),R.randint(0,min(L-1,10)));scases.append(f'{L} {len(a)}\n'+' '.join(map(str,a))+'\n')
add('dp-cut-stick-minimum-cost','Tayoqni kesish xarajati','The cost of cutting a stick','dynamic-programming',1700,
'Uzunligi L bo‘lgan tayoqda n ta turli kesish nuqtasi belgilangan. Bitta kesishning xarajati o‘sha paytda kesilayotgan bo‘lakning butun uzunligiga teng; kesish uni ikkita bo‘lakka ajratadi. Barcha belgilangan nuqtalarda kesish uchun zarur eng kichik jami xarajatni toping. Nuqtalar istalgan tartibda bajarilishi mumkin, boshqa nuqtada kesish ruxsat etilmaydi.',
'A stick of length L has n distinct marked interior cut positions. Making a cut costs the entire length of the piece being cut at that moment and splits it into two pieces. Find the minimum total cost of making all marked cuts in any order. Cuts at unmarked positions are forbidden. If no cuts are marked, the cost is zero.',
'Birinchi qatorda L va n, keyingi qatorda n ta kesish koordinatasi.','The first line contains L and n. The next line contains n cut positions.',['2 ≤ L ≤ 1000000','0 ≤ n ≤ 50','0 < cut_i < L','cut_i ≠ cut_j (i ≠ j)'],
r"""int L,n;cin>>L>>n;vector<int>a(n+2);a[0]=0;a[n+1]=L;for(int i=1;i<=n;++i)cin>>a[i];sort(a.begin(),a.end());vector<vector<long long>>d(n+2,vector<long long>(n+2));for(int len=2;len<n+2;++len)for(int i=0;i+len<n+2;++i){int j=i+len;d[i][j]=LLONG_MAX;for(int k=i+1;k<j;++k)d[i][j]=min(d[i][j],d[i][k]+d[k][j]+a[j]-a[i]);}long long ans=d[0][n+1];"""+OUT,('a[j]-a[i]','L','Charges the original length for every cut.'),scases,stick)
def vowelperm(t):
    n=int(t);d={c:1 for c in 'aeiou'};rules={'a':'e','e':'ai','i':'aeou','o':'iu','u':'a'}
    for _ in range(n-1):d={c:sum(d[x] for x in d if c in rules[x])%1000000007 for c in d}
    return sum(d.values())%1000000007
add('dp-vowels-with-successor-rules','Unlilarning qo‘shnilik qoidalari','Vowel successor rules','dynamic-programming',1500,
'Faqat a, e, i, o, u harflaridan iborat uzunligi n bo‘lgan satrlarni sanang. a dan keyin faqat e, e dan keyin a yoki i, i dan keyin o‘zidan boshqa istalgan unli, o dan keyin i yoki u, u dan keyin esa faqat a kelishi mumkin. Qoidalar faqat mavjud keyingi belgiga qo‘llanadi; oxirgi belgidan keyin talab yo‘q. Javobni 10^9 + 7 modulida chiqaring.',
'Count strings of length n over a, e, i, o, u. After a only e may appear; after e, a or i; after i, any vowel except i; after o, i or u; and after u, only a. A rule applies only when a following character exists, so the last character imposes no extra requirement. Output the count modulo 10^9 + 7.',
'Yagona qatorda n beriladi.','The only line contains n.',['1 ≤ n ≤ 100000'],
r"""int n;cin>>n;const long long M=1000000007;array<long long,5>d{1,1,1,1,1};for(int i=1;i<n;++i)d={(d[1]+d[2]+d[4])%M,(d[0]+d[2])%M,(d[1]+d[3])%M,d[2]%M,(d[2]+d[3])%M};long long ans=accumulate(d.begin(),d.end(),0LL)%M;"""+OUT,('int i=1;i<n','int i=0;i<n','Uses length n+1 instead of n.'),[str(x)+'\n' for x in [1,2,5,10,100000]+[R.randint(1,50) for _ in range(24)]],vowelperm)
def twowindows(t):
    v=ints(t);n,L,M=v[:3];a=v[3:];return max(sum(a[i:i+L])+sum(a[j:j+M]) for i in range(n-L+1) for j in range(n-M+1) if i+L<=j or j+M<=i)
cs=['5 1 2\n1 4 2 3 5\n','4 2 2\n-1 -2 -3 -4\n']
for _ in range(28):
    n=R.randint(2,30);l=R.randint(1,n-1);m=R.randint(1,n-l);cs.append(f'{n} {l} {m}\n'+' '.join(str(R.randint(-10,20)) for _ in range(n))+'\n')
add('dp-two-intervals-fixed-lengths','Uzunliklari belgilangan ikki bo‘lak','Two intervals of fixed lengths','dynamic-programming',1500,
'n ta butun sonli massiv hamda L va M uzunliklar berilgan. Biri aynan L, ikkinchisi aynan M ta elementli, ustma-ust tushmaydigan ikkita uzluksiz bo‘lak tanlang. Ulardagi barcha qiymatlar yig‘indisini maksimal qiling. Istalgan bo‘lak oldin kelishi mumkin. Qiymatlar manfiy bo‘lsa ham ikkala bo‘lakni tanlash shart; bo‘laklar yonma-yon turishi mumkin.',
'Given an integer array and lengths L and M, choose two nonoverlapping contiguous subarrays, one of length exactly L and the other exactly M. Maximize the sum of their entries. Either length may come first, and the subarrays may touch at their boundaries. Both must be chosen even when all available values are negative.',
'Birinchi qatorda n, L, M. Ikkinchi qatorda n ta son.','The first line contains n, L and M. The second contains the array.',['2 ≤ n ≤ 500','1 ≤ L, M; L + M ≤ n','−10^9 ≤ a_i ≤ 10^9'],
r"""int n,L,M;cin>>n>>L>>M;vector<long long>p(n+1);for(int i=1;i<=n;++i){cin>>p[i];p[i]+=p[i-1];}long long ans=LLONG_MIN;for(int i=0;i+L<=n;++i)for(int j=0;j+M<=n;++j)if(i+L<=j||j+M<=i)ans=max(ans,p[i+L]-p[i]+p[j+M]-p[j]);"""+OUT,('i+L<=j||j+M<=i','i+L<=j','Requires the length-L interval to come first.'),cs,twowindows)
def paint(t):
    v=ints(t);n,k=v[:2];cost=[v[2+3*i:5+3*i] for i in range(n)];return min([sum(cost[i][c] for i,c in enumerate(a)) for a in itertools.product(range(3),repeat=n) if 1+sum(a[i]!=a[i-1] for i in range(1,n))==k],default=-1)
cs=['3 1\n1 5 5\n5 1 5\n1 5 5\n','2 2\n1 8 8\n1 2 8\n']
for _ in range(25):
    n=R.randint(1,8);cs.append(f'{n} {R.randint(1,n)}\n'+''.join(' '.join(str(R.randint(0,20)) for _ in range(3))+'\n' for i in range(n)))
add('dp-paint-exact-colour-blocks','Aynan k rangli guruh','Exactly k colour blocks','dynamic-programming',1800,
'Bir qatorda n ta uy bor. Har bir uyni uch rangdan biriga bo‘yash kerak, xarajatlar alohida berilgan. Rangli guruh — bir xil rangga bo‘yalgan maksimal uzluksiz uylar bo‘lagi. Yakunda aynan k ta guruh bo‘lishi uchun eng kichik umumiy xarajatni toping. Yonma-yon uylar bir xil rangda bo‘lishi mumkin; har bir uy aynan bitta rangga bo‘yaladi.',
'Paint n houses in a row using three available colours with a separate cost for each house and colour. A colour block is a maximal contiguous run of equally coloured houses. Minimize total cost while creating exactly k blocks. Adjacent houses may share a colour, and every house must receive exactly one colour.',
'Birinchi qatorda n, k. Keyingi n qatorda uch rang narxlari.','The first line contains n and k. Each of the next n lines contains the three painting costs.',['1 ≤ n ≤ 100','1 ≤ k ≤ n','0 ≤ cost_i,c ≤ 10^9'],
r"""int n,k;cin>>n>>k;const long long INF=4000000000000000000LL;vector<array<long long,3>>cost(n);for(auto&c:cost)cin>>c[0]>>c[1]>>c[2];vector<array<long long,3>>d(k+1,array<long long,3>{INF,INF,INF});d[1]=cost[0];for(int i=1;i<n;++i){auto e=d;for(auto&x:e)x={INF,INF,INF};for(int b=1;b<=k;++b)for(int c=0;c<3;++c)for(int p=0;p<3;++p){int z=b+(c!=p);if(z<=k)e[z][c]=min(e[z][c],d[b][p]+cost[i][c]);}d=e;}long long ans=*min_element(d[k].begin(),d[k].end());if(ans>=INF)ans=-1;"""+OUT,('b+(c!=p)','b+(c==p)','Starts a new block when the colour stays the same.'),cs,paint)
def deletion(t):
    a,b=t.split()
    @functools.lru_cache(None)
    def f(i,j):
        if i==len(a):return sum(map(ord,b[j:]))
        if j==len(b):return sum(map(ord,a[i:]))
        return f(i+1,j+1) if a[i]==b[j] else min(ord(a[i])+f(i+1,j),ord(b[j])+f(i,j+1))
    return f(0,0)
add('dp-minimum-codepoint-deletion','O‘chiriladigan harflar narxi','The cost of deleted letters','dynamic-programming',1600,
'Kichik lotin harfli ikkita satr berilgan. Istalgan satrdan belgilarni o‘chirish mumkin. Har bir o‘chirish narxi o‘chirilgan harfning ASCII kodi: a uchun 97, b uchun 98, va hokazo. Qolgan ikkala satr aynan teng bo‘lishi uchun eng kam jami narxni toping. Harflarni almashtirish yoki tartibini o‘zgartirish mumkin emas; bo‘sh natija ruxsat etiladi.',
'Delete characters from either of two lowercase strings until the remaining strings are identical. Deleting a character costs its ASCII code: 97 for a, 98 for b, and so on. Find the minimum total cost. Replacing or reordering characters is forbidden, and both resulting strings are allowed to be empty.',
'Birinchi qatorda a, ikkinchi qatorda b satri.','The first line contains a; the second contains b.',['1 ≤ |a|, |b| ≤ 200','a, b ∈ {a, …, z}*'],
r"""string a,b;cin>>a>>b;int n=a.size(),m=b.size();vector<vector<long long>>d(n+1,vector<long long>(m+1));for(int i=1;i<=n;++i)d[i][0]=d[i-1][0]+a[i-1];for(int j=1;j<=m;++j)d[0][j]=d[0][j-1]+b[j-1];for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)d[i][j]=a[i-1]==b[j-1]?d[i-1][j-1]:min(d[i-1][j]+a[i-1],d[i][j-1]+b[j-1]);long long ans=d[n][m];"""+OUT,('a[i-1]==b[j-1]','a[i-1]!=b[j-1]','Treats unequal characters as a match.'),[a+'\n'+b+'\n' for a,b in [('sea','eat'),('delete','leet'),('a','a'),('a','z')]+[(''.join(R.choice('abcz') for _ in range(R.randint(1,15))),''.join(R.choice('abcz') for _ in range(R.randint(1,15)))) for _ in range(25)]],deletion)
def regex(t):
    s,p=t.split()
    @functools.lru_cache(None)
    def f(i,j):
        if j==len(p):return i==len(s)
        hit=i<len(s) and p[j] in ('.',s[i])
        if j+1<len(p) and p[j+1]=='*':return f(i,j+2) or hit and f(i+1,j)
        return hit and f(i+1,j+1)
    return int(f(0,0))
rc=[('aa','a'),('aab','c*a*b'),('ab','.*'),('a','b*'),('aaa','a*a'),('abc','abc')]
for _ in range(30):rc.append((''.join(R.choice('abc') for _ in range(R.randint(1,15))),''.join(R.choice('abc.')+R.choice(['','*']) for _ in range(R.randint(1,8)))))
add('dp-dot-star-full-match','Nuqta va yulduzcha shabloni','A dot-and-star pattern','dynamic-programming',1700,
's satri va p shabloni berilgan. Shablondagi kichik harf aynan o‘ziga, nuqta istalgan bitta harfga mos keladi. Harf yoki nuqtadan keyingi * belgisi oldingi elementning nol yoki undan ko‘p takrorini bildiradi. Shablon s ning bir bo‘lagiga emas, butun satrga mos kelishini aniqlang. Mos bo‘lsa 1, aks holda 0 chiqaring. Yulduzcha mustaqil element emas.',
'The pattern p contains lowercase letters, dots and stars. A letter matches itself, a dot matches any single letter, and a star after a letter or dot allows zero or more repetitions of that preceding element. Decide whether p matches the whole string s, not merely part of it. Print 1 for a match and 0 otherwise. A star is not a standalone element.',
'Birinchi qatorda s, ikkinchi qatorda p.','The first line contains s; the second contains p.',['1 ≤ |s|, |p| ≤ 100','s ∈ {a, b, c}*','p: harf/letter, . yoki/or *','* faqat elementdan keyin / * follows a letter or dot'],
r"""string s,p;cin>>s>>p;int n=s.size(),m=p.size();vector<vector<int>>d(n+1,vector<int>(m+1));d[0][0]=1;for(int j=2;j<=m;++j)if(p[j-1]=='*')d[0][j]=d[0][j-2];for(int i=1;i<=n;++i)for(int j=1;j<=m;++j){if(p[j-1]=='*'){d[i][j]=d[i][j-2];if(p[j-2]=='.'||p[j-2]==s[i-1])d[i][j]|=d[i-1][j];}else if(p[j-1]=='.'||p[j-1]==s[i-1])d[i][j]=d[i-1][j-1];}long long ans=d[n][m];"""+OUT,('d[i][j]=d[i][j-2]','d[i][j]=0','Does not allow zero repetitions under a star.'),[a+'\n'+b+'\n' for a,b in rc],regex)
def diceavoid(t):
    n,S=ints(t);d={(0,0):1}
    for _ in range(n):
        e=collections.Counter()
        for (s,last),v in d.items():
            for x in range(1,7):
                if x!=last and s+x<=S:e[s+x,x]+=v
        d=e
    return sum(v for (s,x),v in d.items() if s==S)%1000000007
add('dp-dice-sum-no-equal-neighbours','Bir xil qo‘shni tashlashlarsiz','No equal neighbouring rolls','dynamic-programming',1600,
'Olti yoqli odatiy zar n marta tashlanadi. Natijalar yig‘indisi aynan S bo‘lsin va yonma-yon kelgan har ikki natija har xil bo‘lsin. Shu shartlarni bajaradigan natijalar ketma-ketliklari sonini toping. Har bir natija 1 dan 6 gacha butun son; tartib muhim. Javobni 10^9 + 7 modulida chiqaring, mos ketma-ketlik bo‘lmasa 0 chiqaring.',
'Roll an ordinary six-sided die n times. Count sequences whose sum is exactly S and whose consecutive results are always different. Each result is an integer from one through six, and order matters. Output the count modulo 10^9 + 7, or zero when no sequence satisfies both requirements. The first roll has no predecessor restriction.',
'Yagona qatorda n va S.','The only line contains n and S.',['1 ≤ n ≤ 50','1 ≤ S ≤ 300'],
r"""int n,S;cin>>n>>S;const long long M=1000000007;vector<array<long long,7>>d(S+1);d[0][0]=1;for(int i=0;i<n;++i){vector<array<long long,7>>e(S+1);for(int s=0;s<=S;++s)for(int p=0;p<=6;++p)for(int x=1;x<=6&&s+x<=S;++x)if(x!=p)e[s+x][x]=(e[s+x][x]+d[s][p])%M;d=e;}long long ans=0;for(int x=1;x<=6;++x)ans=(ans+d[S][x])%M;"""+OUT,('if(x!=p)','if(true)','Allows equal consecutive rolls.'),[f'{n} {s}\n' for n,s in [(2,4),(1,6),(2,2),(3,6),(50,175),(1,7)]+[(R.randint(1,7),R.randint(1,40)) for _ in range(25)]],diceavoid)
def triangulate(t):
    a=ar(t)
    @functools.lru_cache(None)
    def go(i,j):return min([go(i,k)+go(k,j)+a[i]*a[k]*a[j] for k in range(i+1,j)],default=0)
    return go(0,len(a)-1)
arrtask('dp-min-score-polygon-triangulation','Ko‘pburchak uchburchaklari bahosi','The score of a triangulation','dynamic-programming',1700,
'Elementlar qavariq ko‘pburchak uchlarining soat yo‘nalishidagi musbat qiymatlaridir. Kesishmaydigan diagonallar bilan ko‘pburchakni uchburchaklarga ajrating. Har uchburchak bahosi uning uchlaridagi uch qiymat ko‘paytmasi. Barcha uchburchaklar baholari yig‘indisini minimal qiling. Yangi uch qo‘shilmaydi; ko‘pburchak to‘liq qoplanishi kerak.',
'The entries label the vertices of a convex polygon in clockwise order. Divide the whole polygon into triangles using noncrossing diagonals without adding vertices. A triangle scores the product of its three vertex labels. Minimize the sum of triangle scores over a complete triangulation.',
r"""vector<vector<long long>>d(n,vector<long long>(n));for(int len=2;len<n;++len)for(int l=0;l+len<n;++l){int r=l+len;d[l][r]=LLONG_MAX;for(int k=l+1;k<r;++k)d[l][r]=min(d[l][r],d[l][k]+d[k][r]+a[l]*a[k]*a[r]);}long long ans=d[0][n-1];""",('a[l]*a[k]*a[r]','a[l]+a[k]+a[r]','Adds labels rather than multiplying them.'),triangulate,[[1,3,1,4,1,5],[3,7,4,5]],1,9,50,cons=['3 ≤ n ≤ 50','1 ≤ a_i ≤ 9'])
# Discard the common one/two-entry edge cases, which are not polygons.
p=P[-1];pairs=[(s,e) for s,e in zip(p['testInputs'],p['oracleOutputs']) if int(s.split()[0])>=3];p['testInputs']=[s for s,e in pairs];p['oracleOutputs']=[e for s,e in pairs]
# 945-954: ordering, resources and constructive feasibility.
def rope(t):
    a,k=arrk(t)
    if (len(a)-1)%(k-1):return -1
    @functools.lru_cache(None)
    def go(a):
        if len(a)==1:return 0
        best=10**18
        for ix in itertools.combinations(range(len(a)),k):
            use=set(ix);s=sum(a[i] for i in ix);b=tuple(sorted([a[i] for i in range(len(a)) if i not in use]+[s]));best=min(best,s+go(b))
        return best
    return go(tuple(sorted(a)))
cs=[arrkcase(a,k) for a,k in [([1,2,3,4,5],3),([1,2,3,4],3),([7],4),([1,2,3,4],2)]+[([R.randint(1,12) for _ in range(R.randint(1,7))],R.randint(2,4)) for _ in range(22)]]
add('greedy-merge-exactly-k-ropes','Bir paytda k ta arqon','Exactly k ropes at a time','greedy',1500,
'n ta arqonning uzunliklari va k soni berilgan. Har bir amalda aynan k ta arqonni bitta arqonga birlashtirasiz. Yangi uzunlik tanlangan uzunliklar yig‘indisi, amal xarajati ham shu yig‘indiga teng. Faqat bitta arqon qolguncha eng kam jami xarajatni toping. Aynan k talik amallar bilan buni bajarib bo‘lmasa -1 chiqaring; yangi yordamchi arqon qo‘shish mumkin emas.',
'Each operation merges exactly k of the available ropes into one rope. Both the new length and the cost of that operation equal the sum of the chosen lengths. Find the minimum total cost of ending with exactly one rope. Print -1 if exact-k operations cannot achieve this. Adding auxiliary ropes is forbidden, and a one-rope input needs no operation.',
'Birinchi qatorda n va k, ikkinchi qatorda n ta uzunlik.','The first line contains n and k; the second contains n rope lengths.',['1 ≤ n ≤ 8','2 ≤ k ≤ 4','1 ≤ length_i ≤ 12'],
r"""int n,k;cin>>n>>k;priority_queue<long long,vector<long long>,greater<long long>>q;for(int i=0;i<n;++i){int x;cin>>x;q.push(x);}long long ans=0;if((n-1)%(k-1))ans=-1;else while(q.size()>1){long long s=0;for(int i=0;i<k;++i){s+=q.top();q.pop();}ans+=s;q.push(s);} """+OUT,('greater<long long>','less<long long>','Merges the largest ropes first.'),cs,rope)
def fuel(t):
    v=ints(t);n,C=v[:2];prices=v[2:];d={0:0}
    for p in prices:
        e={}
        for left,cost in d.items():
            for buy in range(C-left+1):
                if left+buy:e[left+buy-1]=min(e.get(left+buy-1,10**18),cost+buy*p)
        d=e
    return min(d.values())
cs=['4 2\n5 1 10 10\n','3 1\n3 2 1\n']
for _ in range(25):
    n=R.randint(1,15);C=R.randint(1,8);cs.append(f'{n} {C}\n'+' '.join(str(R.randint(1,30)) for _ in range(n))+'\n')
add('greedy-limited-tank-fuel-cost','Cheklangan bak bilan yo‘l','A journey with a limited tank','greedy',1600,
'0 nuqtadan n nuqtagacha to‘g‘ri yo‘lda mashina har birlik masofaga bir birlik yoqilg‘i sarflaydi. Bak sig‘imi C, boshida u bo‘sh. 0, 1, …, n−1 nuqtalarda cheksiz yoqilg‘i bor, birlik narxlari p_i berilgan. Faqat butun birlik yoqilg‘i xarid qilinadi. n ga yetib borish uchun eng kam xarajatni toping; bakdagi yoqilg‘i hech qachon C dan oshmasin.',
'A car travels from position 0 to position n, consuming one unit of fuel per unit distance. Its tank has capacity C and is initially empty. Stations at positions 0 through n−1 sell unlimited fuel at their given unit prices. Purchases are in whole units. Find the minimum cost of reaching n without ever exceeding tank capacity.',
'Birinchi qatorda n va C. Ikkinchi qatorda 0 dan n−1 gacha bekatlar narxlari.','The first line contains n and C. The second contains prices at stations 0 through n−1.',['1 ≤ n ≤ 100','1 ≤ C ≤ 100','1 ≤ p_i ≤ 10^9'],
r"""int n,C;cin>>n>>C;vector<long long>p(n);for(auto&x:p)cin>>x;long long ans=0;int fuel=0;for(int i=0;i<n;++i){int target=min(C,n-i);for(int j=i+1;j<n&&j-i<=C;++j)if(p[j]<p[i]){target=j-i;break;}int buy=max(0,target-fuel);ans+=buy*p[i];fuel+=buy-1;}"""+OUT,('j-i<=C','j-i<=n','Plans to reach a cheaper station beyond tank range.'),cs,fuel)
def candycircle(t):
    a=ar(t);n=len(a);c=[1]*n
    for _ in range(n):
        c=[max([c[i]]+[c[j]+1 for j in {(i-1)%n,(i+1)%n} if a[i]>a[j]]) for i in range(n)]
    return sum(c)
arrtask('greedy-circular-candy-ratings','Doira bo‘ylab shirinliklar','Candies around a circle','greedy',1600,
'Elementlar doira bo‘ylab turgan bolalarning baholaridir: birinchi va oxirgi ham qo‘shni. Har bola kamida bitta shirinlik olsin. Bahosi qo‘shnisidan yuqori bo‘lsa, undan ko‘proq shirinlik olishi shart. Teng baholi qo‘shnilar uchun tenglik talabi yo‘q. Kerak bo‘lgan eng kam shirinliklar yig‘indisini toping.',
'The entries are ratings of children around a circle; the first and last are neighbours too. Give every child at least one candy. A child with a higher rating than a neighbour must receive more candy than that neighbour. Equal ratings impose no condition. Minimize the total number of candies.',
r"""vector<int>c(n,1),order(n);iota(order.begin(),order.end(),0);sort(order.begin(),order.end(),[&](int i,int j){return a[i]<a[j];});for(int u:order)for(int v:{(u+n-1)%n,(u+1)%n})if(a[u]>a[v])c[u]=max(c[u],c[v]+1);long long ans=accumulate(c.begin(),c.end(),0LL);""",('(u+n-1)%n','max(0,u-1)','Drops the wraparound neighbour at the first position.'),candycircle,[[2,1,3],[1,1]],0,9,150)
def rearrange(t):
    s,k=t.split();k=int(k);letters='abc';counts=tuple(s.count(c) for c in letters)
    @functools.lru_cache(None)
    def go(counts,last):
        if not any(counts):return True
        for i,c in enumerate(letters):
            if counts[i] and c not in last:
                cc=list(counts);cc[i]-=1
                if go(tuple(cc),(last+c)[-max(0,k-1):] if k>1 else ''):return True
        return False
    return int(go(counts,''))
cs=[f'{s} {k}\n' for s,k in [('aabbcc',3),('aaabc',3),('a',1),('aaa',1),('aab',2),('aaabbb',2)]+[(''.join(R.choice('abc') for _ in range(R.randint(1,12))),R.randint(1,5)) for _ in range(24)]]
add('greedy-rearrange-distance-k','Bir xil harflar orasidagi masofa','Spacing equal letters','greedy',1500,
's satridagi barcha harflarni qayta tartiblash mumkin. Bir xil harf turgan istalgan ikki pozitsiya orasidagi indekslar ayirmasi kamida k bo‘lsin. Shunday tartib mavjud bo‘lsa 1, bo‘lmasa 0 chiqaring. Barcha harflar o‘z miqdoricha ishlatilishi shart; bo‘sh pozitsiya qo‘shish mumkin emas. k = 1 holatida yonma-yon takrorlar ham ruxsat etiladi.',
'Rearrange all characters of s so that the index difference between any two equal characters is at least k. Print 1 if such an ordering exists and 0 otherwise. Every original occurrence must be used exactly once, and inserting empty positions is forbidden. For k = 1, adjacent equal characters are allowed.',
'Yagona qatorda s va k.','The only line contains s and k.',['1 ≤ |s| ≤ 12','1 ≤ k ≤ 5','s ∈ {a, b, c}*'],
r"""string s;int k;cin>>s>>k;int c[26]={};for(char x:s)c[x-97]++;int f=*max_element(c,c+26),t=count(c,c+26,f);long long ans=((f-1)*k+t<=(int)s.size());"""+OUT,('(f-1)*k+t','f*k+t','Adds one extra separation block.'),cs,rearrange)
def div25(t):
    s=t.strip();ans=len(s)+1
    for m in range(1,1<<len(s)):
        z=''.join(s[i] for i in range(len(s)) if m>>i&1)
        if int(z)%25==0:ans=min(ans,len(s)-len(z))
    return ans if ans<=len(s) else -1
cs=stringcases(['100','71345','7','0','25','5055'],'012578',12)
# Canonical input representations have no leading zeroes except the number zero.
cs=[s if s.strip()=='0' else (s.strip().lstrip('0') or '0')+'\n' for s in cs]
add('greedy-delete-to-multiple-25','25 ga bo‘linadigan yozuv','Delete to a multiple of 25','greedy',1400,
'O‘nlik son yozuvidan istalgan raqamlarni o‘chirish mumkin, qolgan raqamlar tartibi o‘zgarmaydi. Kamida bitta raqam qolishi va qolgan yozuvning son qiymati 25 ga qoldiqsiz bo‘linishi kerak. Eng kam o‘chirishlar sonini toping yoki buning iloji bo‘lmasa -1 chiqaring. Natija boshida nollar bo‘lishi mumkin; 0 ham 25 ga bo‘linadi.',
'Delete digits from a decimal representation while preserving the order of those remaining. At least one digit must remain, and its numerical value must be divisible by 25. Find the fewest deletions, or print -1 if no valid nonempty result exists. Leading zeroes in the result are permitted, and zero itself is divisible by 25.',
'Yagona qatorda sonning o‘nlik yozuvi beriladi.','The only line contains the decimal representation.',['1 ≤ |s| ≤ 18','s: 0…9 raqamlar / decimal digits','s da boshlang‘ich nol yo‘q / no leading zero except 0'],
r"""string s;cin>>s;int n=s.size();long long ans=n+1;for(int i=0;i<n;++i){if(s[i]=='0')ans=min(ans,1LL*n-1);for(int j=i+1;j<n;++j)if(((s[i]-48)*10+s[j]-48)%25==0)ans=min(ans,1LL*(n-i-2));}if(ans==n+1)ans=-1;"""+OUT,('n-i-2','n-j-1','Forgets the deletions needed between the last two digits.'),cs,div25)
def steps(t):
    x=abs(int(t));s=n=0
    while s<x or (s-x)%2:n+=1;s+=n
    return n
add('greedy-min-increasing-jumps','Har safar uzunroq sakrash','Longer jumps each time','greedy',1300,
'Sonlar o‘qida 0 nuqtadan boshlaysiz. i-amalda aynan i birlik chapga yoki o‘ngga sakraysiz. Butun n nuqtasiga yetish uchun eng kam nechta amal kerakligini toping. Har bir amalda yo‘nalish erkin tanlanadi, lekin uzunlikni o‘zgartirish yoki amalni tashlab ketish mumkin emas. n = 0 bo‘lsa boshlang‘ich nuqtada qolish mumkin.',
'Start at zero on the number line. On move i you must jump exactly i units, either left or right. Find the fewest moves needed to reach the integer n. The direction can be chosen separately on every move, but its length cannot be changed and no move can be skipped. For n = 0, making no move is allowed.',
'Yagona qatorda n.','The only line contains n.',['−10^9 ≤ n ≤ 10^9'],
r"""long long n;cin>>n;n=llabs(n);long long ans=0,s=0;while(s<n||(s-n)%2){++ans;s+=ans;}"""+OUT,('s<n||(s-n)%2','s<n','Ignores whether the overshoot can be cancelled.'),[str(x)+'\n' for x in [2,3,0,-2,1,1000000000,-1000000000]+[R.randint(-1000,1000) for _ in range(25)]],steps)
def capital(t):
    v=ints(t);n,k,W=v[:3];req=v[3:3+n];prof=v[3+n:]
    @functools.lru_cache(None)
    def f(mask,left):
        w=W+sum(prof[i] for i in range(n) if mask>>i&1)
        return max([w]+[f(mask|1<<i,left-1) for i in range(n) if left and not mask>>i&1 and req[i]<=w])
    return f(0,k)
cs=['3 2 0\n0 1 1\n1 2 3\n','2 1 0\n1 2\n8 9\n']
for _ in range(25):
    n=R.randint(1,10);cs.append(f'{n} {R.randint(0,n)} {R.randint(0,10)}\n'+' '.join(str(R.randint(0,20)) for _ in range(n))+'\n'+' '.join(str(R.randint(0,20)) for _ in range(n))+'\n')
add('greedy-projects-maximum-capital','Loyihalardan keyingi mablag‘','Capital after projects','greedy',1600,
'Boshlang‘ich mablag‘ W. n ta loyihaning har birida talab qilingan mablag‘ c_i va foyda p_i bor. Mablag‘ingiz c_i dan kam bo‘lmasa loyihani bajarishingiz mumkin; c_i sarflanmaydi, tugagach mablag‘ga p_i qo‘shiladi. Har loyihani ko‘pi bilan bir marta va jami ko‘pi bilan k ta loyiha bajarib, eng katta yakuniy mablag‘ni toping.',
'You begin with capital W. Project i requires capital at least c_i and increases it by p_i after completion. The requirement c_i is not spent; it is only a threshold for starting. Complete at most k projects, each at most once, in any order. Find the greatest final capital you can achieve. All profits are nonnegative.',
'Birinchi qatorda n, k, W. Ikkinchi qatorda c_i lar, uchinchi qatorda p_i lar.','The first line contains n, k and W. The second contains capital requirements; the third contains profits.',['1 ≤ n ≤ 100000','0 ≤ k ≤ n','0 ≤ W, c_i, p_i ≤ 10^9'],
r"""int n,k;long long W;cin>>n>>k>>W;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.first;for(auto&x:a)cin>>x.second;sort(a.begin(),a.end());priority_queue<long long>q;int i=0;while(k--){while(i<n&&a[i].first<=W)q.push(a[i++].second);if(q.empty())break;W+=q.top();q.pop();}long long ans=W;"""+OUT,('a[i].first<=W','a[i].first<W','Rejects projects exactly affordable.'),cs,capital)
def energy(t):
    v=ints(t);n=v[0];a=[v[1+2*i:3+2*i] for i in range(n)];best=10**18
    for p in itertools.permutations(a):
        used=need=0
        for cost,m in p:need=max(need,used+m);used+=cost
        best=min(best,need)
    return best
cs=['3\n1 2\n2 4\n4 8\n','2\n5 5\n1 10\n']
for _ in range(22):
    n=R.randint(1,7);a=[(R.randint(0,15),R.randint(0,15)) for _ in range(n)];cs.append(str(n)+'\n'+''.join(f'{x} {x+y}\n' for x,y in a))
add('greedy-minimum-initial-energy','Boshlang‘ich kuch qancha','How much initial energy','greedy',1600,
'n ta ishni istalgan tartibda bajarish kerak. i-ishni boshlash uchun kamida m_i kuch kerak, tugatilgach esa kuch a_i ga kamayadi. Hech qanday ish kuchni oshirmaydi. Barcha ishlarni bajarishga yetadigan eng kichik boshlang‘ich kuchni toping. Har bir ish bir marta bajariladi va a_i ≤ m_i kafolatlanadi.',
'Complete all n tasks in any order. Task i can be started only with energy at least m_i and then consumes a_i energy. No task restores energy. Find the smallest initial energy permitting completion of every task exactly once. It is guaranteed that a_i ≤ m_i, so a task never consumes more energy than its starting requirement.',
'Birinchi qatorda n, keyingi n qatorda a_i va m_i.','The first line contains n. Each of the next n lines contains consumption a_i and minimum starting energy m_i.',['1 ≤ n ≤ 100000','0 ≤ a_i ≤ m_i ≤ 10^9'],
r"""int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.first>>x.second;sort(a.begin(),a.end(),[](auto x,auto y){return x.second-x.first>y.second-y.first;});long long ans=0,used=0;for(auto [c,m]:a){ans=max(ans,used+m);used+=c;}"""+OUT,('x.second-x.first>y.second-y.first','x.second-x.first<y.second-y.first','Uses the reverse task order.'),cs,energy)
def patches(t):
    a,N=arrk(t);mask=1;allmask=(1<<(N+1))-1
    for x in a:mask=(mask|(mask<<x))&allmask
    if mask==allmask:return 0
    seen={mask};q=collections.deque([(mask,0)])
    while q:
        m,c=q.popleft()
        for x in range(1,N+1):
            e=(m|(m<<x))&allmask
            if e==allmask:return c+1
            if e not in seen:seen.add(e);q.append((e,c+1))
cs=[arrkcase(a,k) for a,k in [([1,3],6),([1,2,2],5),([5],7),([1],1),([15],15)]+[([R.randint(1,15) for _ in range(R.randint(1,5))],R.randint(1,15)) for _ in range(22)]]
add('greedy-patch-all-small-subset-sums','Yetishmagan sonlarni qo‘shing','Patch the missing subset sums','greedy',1600,
'Musbat butun sonli massiv va N berilgan. Massivga yangi musbat butun sonlar qo‘shishingiz mumkin. Yakunda 1 dan N gacha har bir butun son elementlarning biror qism-to‘plami yig‘indisi sifatida hosil bo‘lishi kerak. Har bir element bir yig‘indida ko‘pi bilan bir marta ishlatiladi. Qo‘shiladigan elementlarning eng kam sonini toping; bir xil qiymatni bir necha marta qo‘shish mumkin.',
'You may append positive integers to the given array. Afterwards, every integer from 1 through N must be representable as a subset sum, using each array position at most once within that sum. Find the fewest appended elements. Appended values may repeat, and different target sums may use different subsets of the final array.',
'Birinchi qatorda n va N. Ikkinchi qatorda n ta element.','The first line contains n and N; the second contains the array.',['1 ≤ n ≤ 100000','1 ≤ N ≤ 10^9','1 ≤ a_i ≤ 10^9'],
r"""int n;long long N;cin>>n>>N;vector<long long>a(n);for(auto&x:a)cin>>x;sort(a.begin(),a.end());long long reach=1,ans=0;int i=0;while(reach<=N){if(i<n&&a[i]<=reach)reach+=a[i++];else{reach+=reach;ans++;}}"""+OUT,('a[i]<=reach','a[i]<reach','Cannot extend coverage using the next missing value itself.'),cs,patches)
def courses(t):
    v=ints(t);n=v[0];a=[v[1+2*i:3+2*i] for i in range(n)];best=0
    for m in range(1<<n):
        c=sorted([a[i] for i in range(n) if m>>i&1],key=lambda x:x[1]);time=0;ok=True
        for d,end in c:time+=d;ok &=time<=end
        if ok:best=max(best,len(c))
    return best
cs=['3\n3 3\n2 4\n1 4\n','2\n5 2\n1 1\n']
for _ in range(25):
    n=R.randint(1,12);cs.append(str(n)+'\n'+''.join(f'{R.randint(1,12)} {R.randint(1,30)}\n' for _ in range(n)))
add('greedy-maximum-courses-before-deadlines','Muddatgacha tugaydigan kurslar','Courses before their deadlines','greedy',1700,
'Har bir kursning davomiyligi t_i va tugatish muddati d_i berilgan. Vaqt 0 dan boshlanadi, bir vaqtda faqat bitta kurs o‘qiladi va kursni boshlab bo‘lib tashlab ketish mumkin emas. Tanlangan kurslar istalgan tartibda, har biri o‘z muddatidan kechikmay tugatilishi kerak. Tugatish mumkin bo‘lgan eng ko‘p kurslar sonini toping; aynan muddatda tugatish ruxsat etiladi.',
'Each course has duration t_i and finishing deadline d_i. Time starts at zero, only one course may be taken at a time, and a course cannot be interrupted once started. Choose and order courses so that each finishes no later than its own deadline. Maximize the number completed; finishing exactly at a deadline is permitted.',
'Birinchi qatorda n. Keyingi n qatorda t_i va d_i.','The first line contains n. Each of the next n lines contains a duration and a deadline.',['1 ≤ n ≤ 100000','1 ≤ t_i, d_i ≤ 10^9'],
r"""int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.second>>x.first;sort(a.begin(),a.end());priority_queue<long long>q;long long time=0;for(auto [end,d]:a){time+=d;q.push(d);if(time>end){time-=q.top();q.pop();}}long long ans=q.size();"""+OUT,('time>end','time>=end','Rejects courses finishing exactly at their deadline.'),cs,courses)
# 955-964: grids and integer geometry; no floating-point answers.
def matcase(a,extra=None):return f'{len(a)} {len(a[0])}'+(' '+str(extra) if extra is not None else '')+'\n'+''.join(' '.join(map(str,r))+'\n' for r in a)
def matrices(samples,lo=0,hi=1,maxsize=12,extra=False):
    aa=samples+[[[lo]],[[hi]],[[hi]*5],[[lo] for _ in range(5)],[[hi]*5 for _ in range(5)]]+[[[R.randint(lo,hi) for _ in range(m)] for _ in range(n)] for n,m in [(R.randint(1,maxsize),R.randint(1,maxsize)) for _ in range(23)]]
    return [matcase(a,R.randint(0,50) if extra else None) for a in aa]
def pm(t,extra=False):
    v=ints(t);n,m=v[:2];off=3 if extra else 2;return [v[off+i*m:off+(i+1)*m] for i in range(n)],v[2] if extra else None
MIN='int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;'
def gridadd(slug,uz,en,rating,du,de,body,mutation,oracle,samples,lo=0,hi=1,maxsize=12,k=False,topic='data-structures'):
    add(slug,uz,en,topic,rating,'n × m o‘lchamli butun sonli jadval berilgan. '+du+' Qator va ustunlar 1 dan raqamlanadi. Kataklar jadval tashqarisiga davom etmaydi; barcha tanlovlar faqat berilgan chegaralar ichida bajariladi.',
'You are given an n by m grid of integers. '+de+' Rows and columns are numbered from one. Cells outside the given grid do not exist, and all selected shapes must lie entirely within its boundaries.',
('Birinchi qatorda n, m va K. ' if k else 'Birinchi qatorda n va m. ')+'Keyingi n qatorda m tadan element.',
('The first line contains n, m and K. ' if k else 'The first line contains n and m. ')+'Each of the next n lines contains m grid entries.',[f'1 ≤ n, m ≤ {maxsize}',f'{lo} ≤ a_i,j ≤ {hi}']+(['0 ≤ K ≤ 50'] if k else []),
(MIN.replace('cin>>n>>m;','long long K;cin>>n>>m>>K;') if k else MIN)+body+OUT,mutation,matrices(samples,lo,hi,maxsize,k),oracle)
def plus(t):
    a,_=pm(t);n=len(a);m=len(a[0]);best=0
    for i in range(n):
        for j in range(m):
            for k in range(1,min(n,m)+1):
                cells={(i+d,j) for d in range(1-k,k)}|{(i,j+d) for d in range(1-k,k)}
                if all(0<=x<n and 0<=y<m and a[x][y]==1 for x,y in cells):best=max(best,k)
    return best
gridadd('grid-largest-plus-order','Eng katta plyus','The largest plus sign',1400,
'Plyus markaz katakdan va uning to‘rt tomoniga bir xil uzunlikda ketgan to‘g‘ri qo‘llardan iborat. Tartibi k bo‘lgan plyusda markazdan tashqari har bir qo‘lda k−1 ta katak bor va barcha kataklari 1 bo‘lishi shart. Eng katta tartibni toping; bitta 1 ham tartibi 1, birorta 1 bo‘lmasa javob 0.',
'A plus consists of a central cell and four straight arms of equal length going up, down, left and right. A plus of order k has k−1 cells on each arm in addition to its centre, and every selected cell must be one. Find the greatest order. A single one has order one; an all-zero grid has answer zero.',
r"""long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]){int k=1;while(i-k>=0&&i+k<n&&j-k>=0&&j+k<m&&a[i-k][j]&&a[i+k][j]&&a[i][j-k]&&a[i][j+k])k++;ans=max(ans,1LL*k);}""",('&&a[i][j+k]','&&true','Does not check the right arm.'),plus,[[[0,1,0],[1,1,1],[0,1,0]],[[0,0],[0,0]]],maxsize=12)
def squaresum(t):
    a,K=pm(t,True);n=len(a);m=len(a[0]);return max([0]+[k for k in range(1,min(n,m)+1) for i in range(n-k+1) for j in range(m-k+1) if sum(sum(r[j:j+k]) for r in a[i:i+k])<=K])
gridadd('grid-largest-square-with-budget','Yig‘indisi cheklangan kvadrat','A square within budget',1400,
'Tomonlari jadval chegaralariga parallel bo‘lgan kvadrat kataklar bo‘lagini tanlang. Undagi barcha elementlar yig‘indisi K dan oshmasligi kerak. Mumkin bo‘lgan eng katta tomon uzunligini toping. Kvadrat istalgan katakdan boshlanishi mumkin. Mos bo‘sh bo‘lmagan kvadrat yo‘q bo‘lsa, 0 chiqaring.',
'Choose a square block of cells aligned with the grid boundaries. The sum of its entries must not exceed K. Find the greatest possible side length. The square may start at any cell, and equality with the budget is permitted. Output zero if no nonempty square meets the requirement.',
r"""vector<vector<long long>>p(n+1,vector<long long>(m+1));for(int i=0;i<n;++i)for(int j=0;j<m;++j)p[i+1][j+1]=a[i][j]+p[i][j+1]+p[i+1][j]-p[i][j];long long ans=0;for(int k=1;k<=min(n,m);++k)for(int i=0;i+k<=n;++i)for(int j=0;j+k<=m;++j)if(p[i+k][j+k]-p[i][j+k]-p[i+k][j]+p[i][j]<=K)ans=k;""",('<=K','<K','Rejects a square exactly using the budget.'),squaresum,[[[1,1],[1,1]],[[9]]],lo=0,hi=9,maxsize=12,k=True)
def tromino(t):
    a,_=pm(t);return sum(sum(a[x][y] for x,y in [(i,j),(i+1,j),(i,j+1),(i+1,j+1)] if (x,y)!=skip)==3 for i in range(len(a)-1) for j in range(len(a[0])-1) for skip in [(i,j),(i+1,j),(i,j+1),(i+1,j+1)])
gridadd('grid-l-tromino-placements','Uch katakli L shakllar','L-shaped tromino placements',1100,
'Uchta 1 qiymatli katakdan iborat L shakllarni sanang. Bunday shakl 2 × 2 kvadratning bitta burchagini tashlab, qolgan uch katagini olish orqali hosil qilinadi. Tashlangan katakning qiymati ahamiyatsiz. Tanlangan kataklar to‘plami boshqa bo‘lsa, joylashish ham boshqa hisoblanadi; aylantirilgan shakllar ham ruxsat etiladi.',
'Count placements of an L-shaped tromino consisting of three cells containing one. A placement is obtained by removing one corner from a 2 by 2 square and selecting the other three cells. The omitted corner may contain either value. Different sets of selected cells are different placements, and all four orientations are allowed.',
r"""long long ans=0;for(int i=0;i+1<n;++i)for(int j=0;j+1<m;++j){int s=a[i][j]+a[i+1][j]+a[i][j+1]+a[i+1][j+1];for(int x=0;x<2;++x)for(int y=0;y<2;++y)ans+=(s-a[i+x][j+y]==3);}""",('s-a[i+x][j+y]==3','s==3','Counts an almost-full square four times and misses full squares.'),tromino,[[[1,1],[1,1]],[[1,0],[1,1]]])
def zeroscorner(t):
    a,_=pm(t);n=len(a);m=len(a[0]);best=0
    def z(x,p):
        c=0
        while x%p==0:x//=p;c+=1
        return c
    v=[[(z(x,2),z(x,5)) for x in row] for row in a]
    for i in range(n):
        for j in range(m):
            for di in [-1,1]:
                for dj in [-1,1]:
                    for h in range((i if di<0 else n-i-1)+1):
                        for w in range((j if dj<0 else m-j-1)+1):
                            cells=[(i+di*x,j) for x in range(h+1)]+[(i,j+dj*y) for y in range(1,w+1)];best=max(best,min(sum(v[x][y][p] for x,y in cells) for p in [0,1]))
    return best
gridadd('grid-max-zeroes-one-corner-path','Bitta burilishdagi oxirgi nollar','Trailing zeroes on a corner path',1800,
'Kataklar bo‘ylab gorizontal yoki vertikal yuradigan, ko‘pi bilan bir marta 90 darajaga buriladigan yo‘l tanlang. Katak takrorlanmaydi, istalgan katakda boshlash va tugatish mumkin. Yo‘ldagi barcha sonlar ko‘paytmasining o‘nlik yozuvi oxiridagi nollar sonini maksimal qiling. Bitta katak yoki to‘g‘ri yo‘l ham ruxsat etiladi; barcha qiymatlar musbat.',
'Choose a horizontal/vertical path with at most one right-angle turn. No cell may repeat, and the path may start and end anywhere. Maximize the number of trailing decimal zeroes in the product of all visited values. A single cell or a straight path is allowed. All grid values are positive, so the product is never zero.',
r"""vector<vector<array<int,2>>>v(n,vector<array<int,2>>(m));for(int i=0;i<n;++i)for(int j=0;j<m;++j)for(int p=0;p<2;++p){int x=a[i][j],b=p?5:2;while(x%b==0){v[i][j][p]++;x/=b;}}long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)for(int di:{-1,1})for(int dj:{-1,1}){int s[2]={};s[0]=v[i][j][0];s[1]=v[i][j][1];for(int x=i+di;x>=0&&x<n;x+=di)for(int p=0;p<2;++p)s[p]+=v[x][j][p];for(int y=j+dj;y>=0&&y<m;y+=dj)for(int p=0;p<2;++p)s[p]+=v[i][y][p];ans=max(ans,1LL*min(s[0],s[1]));}""",('min(s[0],s[1])','max(s[0],s[1])','Uses the larger prime exponent instead of the smaller.'),zeroscorner,[[[10,5],[2,4]],[[25]]],lo=1,hi=100,maxsize=7,topic='math')
def pointcases(samples,maxn=20,lo=-10,hi=10):
    aa=samples+[[(0,0)],[(0,0),(1,1)],[(1,0),(-1,0),(0,1),(0,-1)]]
    for _ in range(24):aa.append(R.sample([(x,y) for x in range(lo,hi+1) for y in range(lo,hi+1)],R.randint(1,maxn)))
    return [str(len(a))+'\n'+''.join(f'{x} {y}\n' for x,y in a) for a in aa]
def pp(t):v=ints(t);return list(zip(v[1::2],v[2::2]))
def removefar(t):
    a=pp(t)
    if len(a)<=2:return 0
    return min(max([0]+[abs(x-u)+abs(y-v) for (x,y),(u,v) in itertools.combinations(a[:i]+a[i+1:],2)]) for i in range(len(a)))
add('geo-remove-one-minimize-manhattan-diameter','Bitta nuqtasiz kichik diametr','A smaller diameter after removal','geometry',1600,
'Tekislikda n ta turli butun koordinatali nuqta bor. Aynan bitta nuqtani olib tashlang. Qolgan nuqtalar orasidagi eng katta Manhetten masofasini imkon qadar kichik qiling. Ikki nuqtaning masofasi |x_1−x_2| + |y_1−y_2|. Qolganda ko‘pi bilan bitta nuqta bo‘lsa, diametr 0 deb olinadi. Faqat eng kichik diametrni chiqaring, olib tashlangan nuqtani emas.',
'Remove exactly one of n distinct integer-coordinate points. Minimize the greatest Manhattan distance between two remaining points, where the distance is |x_1−x_2| + |y_1−y_2|. A remaining set with at most one point has diameter zero. Output the smallest achievable diameter, not the identity of the removed point.',
'Birinchi qatorda n, keyingi n qatorda x_i va y_i.','The first line contains n. Each of the next n lines contains x_i and y_i.',['1 ≤ n ≤ 100','−10^9 ≤ x_i, y_i ≤ 10^9','(x_i, y_i) ≠ (x_j, y_j)'],
r"""int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=LLONG_MAX;for(int ban=0;ban<n;++ban){long long diam=0;for(int i=0;i<n;++i)if(i!=ban)for(int j=i+1;j<n;++j)if(j!=ban)diam=max(diam,llabs(a[i].first-a[j].first)+llabs(a[i].second-a[j].second));ans=min(ans,diam);}"""+OUT,('ans=min(ans,diam)','ans=max(ans==LLONG_MAX?0:ans,diam)','Selects the worst removed point.'),pointcases([[(0,0),(2,2),(100,100)],[(0,0),(1,1)]],20),removefar)
def overlap(t):
    v=ints(t);n=v[0];a=[v[1+i*n:1+(i+1)*n] for i in range(n)];b=[v[1+n*n+i*n:1+n*n+(i+1)*n] for i in range(n)]
    d=collections.Counter((u-i,w-j) for i in range(n) for j in range(n) if a[i][j] for u in range(n) for w in range(n) if b[u][w]);return max(d.values(),default=0)
cs=[]
for a,b in [([[1,0],[0,0]],[[0,0],[0,1]]),([[0]],[[1]])]+[([[R.randint(0,1) for _ in range(n)] for _ in range(n)],[[R.randint(0,1) for _ in range(n)] for _ in range(n)]) for n in [R.randint(1,10) for _ in range(24)]]:
    cs.append(str(len(a))+'\n'+''.join(' '.join(map(str,row))+'\n' for row in a+b))
add('grid-max-binary-image-overlap','Surilgan rasmlarning kesishishi','Overlap after a translation','data-structures',1500,
'Bir xil n × n o‘lchamdagi ikkita ikkilik rasm berilgan. Birinchi rasmni butun sondagi qator va ustun masofasiga surish mumkin; aylantirish yoki akslantirish taqiqlanadi. Ikkala rasmda ham 1 bo‘lgan ustma-ust kataklar sonini maksimal qiling. Chegaradan chiqib ketgan kataklar hisobga olinmaydi; surish masofasi manfiy yoki nol bo‘lishi mumkin.',
'Two binary images have the same n by n dimensions. Translate the first by any integer number of rows and columns, without rotating or reflecting it. Maximize the number of overlapping positions that contain one in both images. Cells shifted outside the other image are ignored, and either translation component may be zero or negative.',
'Birinchi qatorda n, keyingi n qatorda birinchi, so‘ng n qatorda ikkinchi rasm.','The first line contains n, then n rows for the first image and n rows for the second.',['1 ≤ n ≤ 25','a_i,j, b_i,j ∈ {0, 1}'],
r"""int n;cin>>n;vector<vector<int>>a(n,vector<int>(n)),b=a;for(auto&r:a)for(auto&x:r)cin>>x;for(auto&r:b)for(auto&x:r)cin>>x;long long ans=0;for(int dx=1-n;dx<n;++dx)for(int dy=1-n;dy<n;++dy){long long c=0;for(int i=0;i<n;++i)for(int j=0;j<n;++j)if(i+dx>=0&&i+dx<n&&j+dy>=0&&j+dy<n)c+=a[i][j]*b[i+dx][j+dy];ans=max(ans,c);}"""+OUT,('dx=1-n','dx=0','Forbids upward translations.'),cs,overlap)
def ratios(t):
    a=pp(t);return sum(w*y==x*h for (w,h),(x,y) in itertools.combinations(a,2))
cs=[str(len(a))+'\n'+''.join(f'{x} {y}\n' for x,y in a) for a in [[(4,8),(3,6),(10,20),(2,3)],[(1,2),(2,1)],[(1,1)]]+ [[(R.randint(1,30),R.randint(1,30)) for _ in range(R.randint(1,30))] for _ in range(25)]]
add('geo-equal-aspect-rectangle-pairs','Nisbatlari teng to‘rtburchaklar','Equal aspect ratios','geometry',1100,
'Har bir to‘rtburchakning musbat butun eni va bo‘yi berilgan. Enining bo‘yiga nisbati teng bo‘lgan tartiblanmagan to‘rtburchaklar juftlari sonini toping. To‘rtburchaklarni aylantirish mumkin emas, shuning uchun 1 × 2 va 2 × 1 nisbatlari teng emas. O‘lchamlari bir xil bo‘lgan turli ro‘yxat elementlari ham alohida to‘rtburchaklar hisoblanadi.',
'Each rectangle is specified by its positive integer width and height. Count unordered pairs having equal width-to-height ratios. Rotation is not permitted, so a 1 by 2 rectangle and a 2 by 1 rectangle have different ratios. Separate list entries remain separate rectangles even if their dimensions are identical. No geometric positions are supplied.',
'Birinchi qatorda n, keyingi n qatorda en va bo‘y.','The first line contains n. The next n lines contain width and height.',['1 ≤ n ≤ 100000','1 ≤ width_i, height_i ≤ 10^9'],
r"""int n;cin>>n;map<pair<long long,long long>,long long>c;long long ans=0;while(n--){long long w,h;cin>>w>>h;long long g=gcd(w,h);auto key=make_pair(w/g,h/g);ans+=c[key]++;}"""+OUT,('make_pair(w/g,h/g)','make_pair(min(w,h)/g,max(w,h)/g)','Allows rotating one rectangle.'),cs,ratios)
def perimeter(t):
    v=ints(t);n,k=v[:2];a=list(zip(v[2::2],v[3::2]));best=10**18
    for c in itertools.combinations(a,k):best=min(best,2*(max(x for x,y in c)-min(x for x,y in c)+max(y for x,y in c)-min(y for x,y in c)))
    return best
cs=[]
for a,k in [([(0,0),(2,3),(8,8)],2),([(1,1)],1)]+[(R.sample([(x,y) for x in range(-5,6) for y in range(-5,6)],n),R.randint(1,n)) for n in [R.randint(1,9) for _ in range(24)]]:
    cs.append(f'{len(a)} {k}\n'+''.join(f'{x} {y}\n' for x,y in a))
add('geo-min-perimeter-cover-k-points','k nuqtani qoplaydigan perimetr','A perimeter covering k points','geometry',1700,
'Tekislikdagi n ta turli nuqtadan kamida k tasini ichida yoki chegarasida saqlaydigan, tomonlari koordinata o‘qlariga parallel to‘rtburchak tanlang. Uning eng kichik perimetrini toping. Nol eni yoki nol bo‘yi ruxsat etiladi; bunday shakl uchun ham perimetr 2 · (en + bo‘y). Barcha nuqtalarni qoplash talab qilinmaydi, faqat kamida k tasi yetarli.',
'Choose an axis-aligned rectangle containing at least k of the n distinct points, with boundary points included. Minimize its perimeter. Zero width or zero height is allowed, and the perimeter is still defined as twice width plus twice height. Covering all points is unnecessary; covering at least k suffices.',
'Birinchi qatorda n va k, keyingi n qatorda x_i va y_i.','The first line contains n and k. The next n lines contain point coordinates.',['1 ≤ n ≤ 12','1 ≤ k ≤ n','−10^9 ≤ x_i, y_i ≤ 10^9','Nuqtalar turli / points are distinct'],
r"""int n,k;cin>>n>>k;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=LLONG_MAX;for(int mask=1;mask<(1<<n);++mask)if(__builtin_popcount((unsigned)mask)==k){long long lx=LLONG_MAX,ly=lx,rx=LLONG_MIN,ry=rx;for(int i=0;i<n;++i)if(mask>>i&1){lx=min(lx,a[i].first);rx=max(rx,a[i].first);ly=min(ly,a[i].second);ry=max(ry,a[i].second);}ans=min(ans,2*(rx-lx+ry-ly));}"""+OUT,('2*(rx-lx+ry-ly)','(rx-lx)*(ry-ly)','Minimizes area instead of perimeter.'),cs,perimeter)
def sympairs(t):
    a=pp(t);return sum(x+u==0 and y+v==0 for (x,y),(u,v) in itertools.combinations(a,2))
add('geo-opposite-pairs-about-origin','Markazi koordinata boshida','Midpoints at the origin','geometry',1000,
'Turli butun koordinatali nuqtalar berilgan. Kesmaning o‘rta nuqtasi (0, 0) bo‘ladigan tartiblanmagan nuqtalar juftlari sonini toping. Juftlik ikkita turli nuqtadan iborat bo‘lishi shart, shuning uchun koordinata boshidagi nuqtani o‘zi bilan juftlash mumkin emas. Nuqtalarning kirish tartibi javobga ta’sir qilmaydi va bir juftlik ikki marta sanalmaydi.',
'Count unordered pairs of distinct supplied points whose segment midpoint is the origin (0, 0). All supplied points are distinct and have integer coordinates. A point at the origin cannot be paired with itself. Input order does not affect the result, and reversing the endpoints of a pair does not create an additional pair.',
'Birinchi qatorda n, keyingi n qatorda x_i va y_i.','The first line contains n. Each of the next n lines contains x_i and y_i.',['1 ≤ n ≤ 100000','−10^9 ≤ x_i, y_i ≤ 10^9','Nuqtalar turli / points are distinct'],
r"""int n;cin>>n;set<pair<long long,long long>>seen;long long ans=0;while(n--){long long x,y;cin>>x>>y;if(seen.count(make_pair(-x,-y)))ans++;seen.emplace(x,y);}"""+OUT,('make_pair(-x,-y)','make_pair(-x,y)','Reflects in an axis instead of the origin.'),pointcases([[(1,2),(-1,-2),(0,0)],[(1,2),(-1,2)]],20),sympairs)
def spiralindex(t):
    n,r,c=ints(t);a=[[0]*n for _ in range(n)];dirs=[(0,1),(1,0),(0,-1),(-1,0)];x=y=d=0
    for v in range(1,n*n+1):
        a[x][y]=v;dx,dy=dirs[d];xx,yy=x+dx,y+dy
        if not(0<=xx<n and 0<=yy<n) or a[xx][yy]:d=(d+1)%4;dx,dy=dirs[d]
        x+=dx;y+=dy
    return a[r-1][c-1]
cs=[f'{n} {r} {c}\n' for n,r,c in [(3,2,2),(4,2,3),(1,1,1),(2,2,1),(100,50,50)]+[(n,R.randint(1,n),R.randint(1,n)) for n in [R.randint(1,25) for _ in range(25)]]]
add('fnd-clockwise-spiral-cell-number','Spiraldagi katak raqami','The number in a spiral cell','foundations',1200,
'n × n jadval yuqori chap burchakdan boshlab 1, 2, …, n² sonlari bilan to‘ldiriladi: avval o‘ngga, keyin pastga, chapga va yuqoriga yurib, chegaraga yoki to‘lgan katakka yetganda soat yo‘nalishida buriladi. Berilgan r-qator, c-ustundagi sonni toping. Qator va ustunlar 1 dan boshlanadi. Butun jadvalni chiqarish kerak emas, faqat bitta katak qiymati kerak.',
'Fill an n by n grid with 1 through n² in a clockwise spiral starting at the top-left cell, initially moving right. Turn clockwise whenever the next cell would leave the grid or is already filled. Output the value in row r, column c, using one-based row and column numbers. Only that cell value is required, not the entire grid.',
'Yagona qatorda n, r va c.','The only line contains n, r and c.',['1 ≤ n ≤ 1000','1 ≤ r, c ≤ n'],
r"""int n,r,c;cin>>n>>r>>c;--r;--c;vector<vector<int>>a(n,vector<int>(n));int dx[]={0,1,0,-1},dy[]={1,0,-1,0},x=0,y=0,d=0;for(int v=1;v<=n*n;++v){a[x][y]=v;int xx=x+dx[d],yy=y+dy[d];if(xx<0||xx>=n||yy<0||yy>=n||a[xx][yy])d=(d+1)%4;x+=dx[d];y+=dy[d];}long long ans=a[r][c];"""+OUT,('ans=a[r][c]','ans=a[c][r]','Transposes the requested coordinates.'),cs,spiralindex)
# 965-974: bits and exact combinatorial counting.
def missingor(t):
    s={0}
    for x in ar(t):s|={v|x for v in s}
    return next(i for i in range(1,100000) if i not in s)
arrtask('bit-smallest-unmakeable-or','Hosil qilib bo‘lmaydigan eng kichik OR','The smallest missing subset OR','math',1400,
'Istalgan qism-to‘plam elementlarining bitli OR natijasini olish mumkin. OR natijasining biti kamida bitta tanlangan elementda 1 bo‘lsa 1 bo‘ladi; bo‘sh tanlov natijasi 0. Shu usul bilan hosil qilib bo‘lmaydigan eng kichik musbat butun sonni toping. Har bir pozitsiya ko‘pi bilan bir marta tanlanadi.',
'Consider all bitwise OR values achievable by choosing a subset of positions. A bit is one in an OR when it is one in at least one chosen entry; the empty subset gives zero. Find the smallest positive integer that cannot be obtained. Each position can be selected at most once.',
r"""set<long long>s(a.begin(),a.end());long long ans=1;while(s.count(ans))ans*=2;""",('while(s.count(ans))ans*=2','while(s.count(ans))ans++','Searches missing elements instead of missing subset OR values.'),missingor,[[1,2,4],[1,3]],0,63,150)
arrtask('bit-sum-of-pairwise-xors','Juftliklar XOR yig‘indisi','The sum of pairwise XORs','math',1300,
'Har bir tartiblanmagan turli pozitsiyalar jufti uchun ularning qiymatlari bitli XOR ini oling. Barcha shu natijalarni yig‘ing. XOR bitining qiymati ikki operandning mos bitlari har xil bo‘lganda 1 bo‘ladi. Juftliklar pozitsiyaga qarab ajratiladi, ya’ni takroriy qiymatlar ham alohida elementlardir.',
'Take the bitwise XOR of the values at every unordered pair of distinct positions, then sum all those XOR results. A bit in an XOR is one exactly when the two corresponding operand bits differ. Pairs are distinguished by positions, so repeated values remain separate elements.',
r"""long long ans=0;for(int b=0;b<31;++b){long long c=0;for(long long x:a)c+=(x>>b)&1;ans+=c*(n-c)*(1LL<<b);}""",('c*(n-c)','c*(n-c)/2','Divides an already-unordered pair count by two.'),lambda t:sum(x^y for x,y in itertools.combinations(ar(t),2)),[[1,2,3],[7,7]],0,1000000000,200)
def maxorcount(t):
    a=ar(t);counts={0:1};target=functools.reduce(int.__or__,a,0)
    for x in a:
        nc=counts.copy()
        for v,c in counts.items():nc[v|x]=nc.get(v|x,0)+c
        counts=nc
    return counts[target]-(target==0)
arrtask('bt-count-subsets-maximum-or','Eng katta OR beradigan tanlovlar','Subsets attaining the greatest OR','backtracking',1500,
'Bo‘sh bo‘lmagan qism-to‘plamlarning bitli OR natijalari orasidagi eng katta qiymatni qarang. Aynan shu qiymatni beradigan qism-to‘plamlar sonini toping. Tanlovlar pozitsiyalar to‘plami orqali farqlanadi, bir xil qiymatli elementlar ham farqli. Bo‘sh qism-to‘plam hech qachon sanalmaydi, hatto barcha elementlar nol bo‘lsa ham.',
'Among all nonempty subsets of positions, consider the greatest achievable bitwise OR. Count subsets attaining that value. Choices are distinguished by their selected positions, including when some values coincide. The empty subset must never be counted, even when every entry is zero.',
r"""long long target=0,ans=0;for(auto x:a)target|=x;for(int m=1;m<(1<<n);++m){long long v=0;for(int i=0;i<n;++i)if(m>>i&1)v|=a[i];ans+=(v==target);}""",('int m=1','int m=0','Incorrectly counts the empty subset in an all-zero array.'),maxorcount,[[3,1],[0,0]],0,31,18)
def maxand(t):
    a,k=arrk(t);return max(functools.reduce(int.__and__,c) for c in itertools.combinations(a,k))
cs=[arrkcase(a,k) for a,k in [([7,3,5],2),([8,4],2),([0],1),([7,7,7],3)]+[([R.randint(0,63) for _ in range(n)],R.randint(1,n)) for n in [R.randint(1,15) for _ in range(24)]]]
add('bit-maximum-and-of-k-values','k ta sonning eng katta AND qiymati','The greatest AND of k entries','math',1600,
'n ta manfiy bo‘lmagan butun son va k berilgan. Aynan k ta turli pozitsiyani tanlab, ulardagi sonlarning bitli AND natijasini maksimal qiling. AND natijasida bit barcha tanlangan sonlarda shu bit 1 bo‘lgandagina 1 bo‘ladi. Qiymatlar bir xil bo‘lishi mumkin, lekin bitta pozitsiyani qayta olish mumkin emas. Faqat eng katta natijani chiqaring.',
'Choose exactly k distinct positions from an array of nonnegative integers and maximize the bitwise AND of their values. A result bit is one only when that bit is one in every chosen entry. Values may repeat, but a position cannot be chosen twice. Output the maximum AND value, not the selected indices.',
'Birinchi qatorda n, k; ikkinchi qatorda elementlar.','The first line contains n and k; the second contains the array.',['1 ≤ n ≤ 100000','1 ≤ k ≤ n','0 ≤ a_i ≤ 10^9'],
r"""int n,k;cin>>n>>k;vector<int>a(n);for(int&x:a)cin>>x;long long ans=0;for(int b=30;b>=0;--b){int v=ans|(1<<b),c=0;for(int x:a)c+=((x&v)==v);if(c>=k)ans=v;}"""+OUT,('c>=k','c>k','Requires more than k eligible entries.'),cs,maxand)
def bitstotal(t):
    n=int(t);ans=0;b=1
    while b<=n:
        q,r=divmod(n+1,2*b);ans+=q*b+max(0,r-b);b*=2
    return ans
add('math-total-one-bits-through-n','Barcha ikkilik yozuvlardagi birlar','All one-bits through n','math',1500,
'0 dan n gacha barcha butun sonlarni odatiy ikkilik yozuvida qarang. Shu yozuvlardagi 1 bitlarning umumiy sonini toping. Har bir uchrash alohida sanaladi, sonlarning qiymatlari qo‘shilmaydi. 0 yozuvi 1 bit saqlamaydi. Oraliqning ikkala uchi ham kiradi; javob juda katta bo‘lishi mumkin, uni modul olmasdan chiqaring.',
'Consider the usual binary representations of all integers from zero through n inclusive. Count the total number of one-bit occurrences across these representations. You are counting occurrences, not summing the integer values. Zero contains no one-bits. Output the exact total without taking a modulus; both endpoints are included.',
'Yagona qatorda n.','The only line contains n.',['0 ≤ n ≤ 10^12'],
r"""long long n;cin>>n;function<long long(long long)>f=[&](long long x)->long long{if(x<=0)return 0;int b=63-__builtin_clzll((unsigned long long)x);long long p=1LL<<b;return (b?1LL*b*(p/2):0)+(x-p+1)+f(x-p);};long long ans=f(n);"""+OUT,('(x-p+1)','(x-p)','Omits the leading one of the power-of-two endpoint.'),[str(x)+'\n' for x in [5,0,1,2,7,8,1000000000000]+[R.randint(0,10**10) for _ in range(25)]],bitstotal)
def kthbits(t):
    n,k,r=ints(t);ss=sorted(''.join('1' if i in c else '0' for i in range(n)) for c in map(set,itertools.combinations(range(n),k)));return ss[r-1] if r<=len(ss) else '-1'
cs=[f'{n} {k} {r}\n' for n,k,r in [(4,2,3),(3,1,4),(1,0,1),(1,1,1),(16,8,1000)]+[(n,R.randint(0,n),R.randint(1,50)) for n in [R.randint(1,12) for _ in range(25)]]]
add('bt-kth-fixed-weight-binary-word','Birlar soni belgilangan yozuv','A binary word with fixed weight','backtracking',1500,
'Uzunligi n bo‘lgan va aynan k ta 1 saqlaydigan barcha ikkilik satrlarni lug‘aviy tartibda joylashtiring, bunda 0 belgisi 1 dan oldin turadi. 1 dan sanalgan r-o‘rindagi satrni chiqaring yoki bunday o‘rin bo‘lmasa -1 chiqaring. Satrlar boshida nol bo‘lishi mumkin va ular alohida satr sifatida qaraladi, son sifatida emas.',
'List all binary strings of length n containing exactly k ones in lexicographic order, with zero before one. Output the string in one-based position r, or -1 if fewer than r such strings exist. Leading zeroes are permitted: these are strings of a fixed length, not canonical representations of integers.',
'Yagona qatorda n, k va r.','The only line contains n, k and r.',['1 ≤ n ≤ 40','0 ≤ k ≤ n','1 ≤ r ≤ 10^12'],
r"""int n,k;long long r;cin>>n>>k>>r;long long C[41][41]={};for(int i=0;i<=40;++i){C[i][0]=C[i][i]=1;for(int j=1;j<i;++j)C[i][j]=C[i-1][j-1]+C[i-1][j];}string ans;if(r>C[n][k])ans="-1";else for(int i=n;i>0;--i){long long z=(k<=i-1?C[i-1][k]:0);if(r<=z)ans+='0';else{ans+='1';r-=z;k--;}}cout<<ans<<'\n';""",('r<=z','r<z','Skips the final string of the zero-prefix block.'),cs,kthbits)
MOD=1000000007
def invperm(t):
    n,k=ints(t)
    if n<=8:return sum(sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))==k for p in itertools.permutations(range(n)))
    p=[1]
    for i in range(1,n+1):
        q=[0]*(len(p)+i-1)
        for j,v in enumerate(p):
            for a in range(i):q[j+a]=(q[j+a]+v)%MOD
        p=q
    return p[k] if k<len(p) else 0
add('dp-permutations-exact-inversion-count','Aynan k ta inversiya','Exactly k inversions','dynamic-programming',1700,
'1 dan n gacha sonlarning har biri bir martadan qatnashadigan permutatsiyalarni qarang. i < j va p_i > p_j bo‘lgan juftlik inversiya deyiladi. Aynan k ta inversiyaga ega permutatsiyalar sonini 10^9 + 7 modulida toping. Mavjud bo‘lmagan inversiya soni uchun 0 chiqaring; tartib turlicha bo‘lsa permutatsiyalar ham turli hisoblanadi.',
'Consider permutations containing each integer from one through n exactly once. An inversion is a pair of positions i < j with p_i > p_j. Count permutations having exactly k inversions, modulo 10^9 + 7. Output zero for an unattainable inversion count. Different orders are different permutations.',
'Yagona qatorda n va k.','The only line contains n and k.',['1 ≤ n ≤ 50','0 ≤ k ≤ 1300'],
r"""int n,k;cin>>n>>k;vector<long long>d(k+1);d[0]=1;const long long M=1000000007;for(int i=1;i<=n;++i){vector<long long>e(k+1);for(int j=0;j<=k;++j)for(int x=0;x<i&&x<=j;++x)e[j]=(e[j]+d[j-x])%M;d=e;}long long ans=d[k];"""+OUT,('x<i&&x<=j','x<=i&&x<=j','Allows too many inversions when inserting the newest element.'),[f'{n} {k}\n' for n,k in [(3,1),(3,4),(1,0),(2,1),(50,600)]+[(R.randint(1,7),R.randint(0,25)) for _ in range(22)]],invperm)
def descents(t):
    n,k=ints(t)
    if n<=7:return sum(sum(p[i]>p[i+1] for i in range(n-1))==k for p in itertools.permutations(range(n)))
    d=[1]
    for m in range(2,n+1):d=[((j+1)*(d[j] if j<len(d) else 0)+(m-j)*(d[j-1] if j else 0))%MOD for j in range(m)]
    return d[k] if k<len(d) else 0
add('dp-permutations-exact-descents','Aynan k ta tushish','Exactly k descents','dynamic-programming',1800,
'1 dan n gacha sonlardan iborat permutatsiyada p_i > p_(i+1) bo‘lsa, i pozitsiya tushish deyiladi. Aynan k ta tushishga ega permutatsiyalar sonini 10^9 + 7 modulida toping. Faqat yonma-yon pozitsiyalar solishtiriladi; uzoqdagi inversiyalar bu yerda sanalmaydi. n = 1 bo‘lsa, yagona permutatsiyada tushish yo‘q.',
'In a permutation of one through n, position i is a descent when p_i > p_(i+1). Count permutations with exactly k descents, modulo 10^9 + 7. Only neighbouring positions are compared; inversions between nonadjacent positions are not descents. When n is one, its sole permutation has no descent.',
'Yagona qatorda n va k.','The only line contains n and k.',['1 ≤ n ≤ 100','0 ≤ k ≤ n'],
r"""int n,k;cin>>n>>k;const long long M=1000000007;vector<long long>d(n+1);d[0]=1;for(int i=2;i<=n;++i){vector<long long>e(n+1);for(int j=0;j<i;++j)e[j]=((j+1)*d[j]+(j?(i-j)*d[j-1]:0))%M;d=e;}long long ans=d[k];"""+OUT,('(i-j)*d[j-1]','(i-j+1)*d[j-1]','Adds an extra insertion position creating a descent.'),[f'{n} {k}\n' for n,k in [(3,1),(3,3),(1,0),(1,1),(100,50)]+[(R.randint(1,7),R.randint(0,7)) for _ in range(22)]],descents)
def onto(t):
    n,k=ints(t);return sum((-1)**i*math.comb(k,i)*pow(k-i,n,MOD) for i in range(k+1))%MOD
add('math-count-surjective-colourings','Har bir rang ishlatilsin','Every colour must appear','math',1700,
'1 dan n gacha raqamlangan n ta buyum bor, ularning har biriga k ta raqamlangan rangdan bittasini bering. Har bir rang kamida bir buyumda ishlatilishi shart. Shunday bo‘yashlar sonini 10^9 + 7 modulida toping. Buyumlar ham, ranglar ham farqlanadi; rang nomlarini almashtirish odatda boshqa bo‘yash beradi. Talabni bajarib bo‘lmasa 0 chiqaring.',
'Colour n numbered objects using k numbered colours, assigning exactly one colour to each object. Every colour must be used at least once. Count valid colourings modulo 10^9 + 7. Both objects and colours are distinguishable, so renaming colours generally creates another colouring. Output zero if using every colour is impossible.',
'Yagona qatorda n va k.','The only line contains n and k.',['1 ≤ n ≤ 1000','1 ≤ k ≤ 100'],
r"""int n,k;cin>>n>>k;const long long M=1000000007;vector<long long>d(k+1);d[0]=1;for(int i=0;i<n;++i){vector<long long>e(k+1);for(int j=1;j<=k;++j)e[j]=(j*d[j]+(k-j+1)*d[j-1])%M;d=e;}long long ans=d[k];"""+OUT,('(k-j+1)*d[j-1]','d[j-1]','Treats the as-yet unused colours as indistinguishable.'),[f'{n} {k}\n' for n,k in [(3,2),(2,3),(1,1),(1000,100)]+[(R.randint(1,30),R.randint(1,15)) for _ in range(25)]],onto)
def connectedgraphs(t):
    n=int(t)
    if n<=6:
        es=list(itertools.combinations(range(n),2));ans=0
        for m in range(1<<len(es)):
            seen={0}
            for _ in range(n):
                for j,(u,v) in enumerate(es):
                    if m>>j&1 and (u in seen or v in seen):seen|={u,v}
            ans+=len(seen)==n
        return ans
    d=[0]*(n+1)
    for i in range(1,n+1):d[i]=(pow(2,i*(i-1)//2,MOD)-sum(math.comb(i-1,j-1)*d[j]*pow(2,(i-j)*(i-j-1)//2,MOD) for j in range(1,i)))%MOD
    return d[n]
add('math-connected-labelled-graph-count','Raqamlangan bog‘langan graflar','Connected labelled graphs','math',2000,
'1 dan n gacha raqamlangan cho‘qqilarda nechta har xil oddiy bog‘langan yo‘naltirilmagan graf borligini toping. Oddiy grafda o‘ziga ketuvchi qirra va takroriy qirralar yo‘q. Graflar qirralar to‘plami bilan farqlanadi; cho‘qqi raqamlarini almashtirish bir xil graf deb olinmaydi. Bitta cho‘qqili graf bog‘langan hisoblanadi. Javobni 10^9 + 7 modulida chiqaring.',
'Count simple connected undirected graphs on vertices labelled one through n. A simple graph has no self-loop and at most one edge per unordered pair. Graphs differ by their edge sets; vertex relabelling does not identify two graphs. The graph on one vertex is connected. Output the answer modulo 10^9 + 7.',
'Yagona qatorda n.','The only line contains n.',['1 ≤ n ≤ 100'],
r"""int n;cin>>n;const long long M=1000000007;vector<vector<long long>>C(n+1,vector<long long>(n+1));for(int i=0;i<=n;++i){C[i][0]=C[i][i]=1;for(int j=1;j<i;++j)C[i][j]=(C[i-1][j]+C[i-1][j-1])%M;}auto pw=[&](long long e){long long a=2,r=1;while(e){if(e&1)r=r*a%M;a=a*a%M;e>>=1;}return r;};vector<long long>d(n+1);for(int i=1;i<=n;++i){d[i]=pw(1LL*i*(i-1)/2);for(int j=1;j<i;++j)d[i]=(d[i]-C[i-1][j-1]*d[j]%M*pw(1LL*(i-j)*(i-j-1)/2)%M+M)%M;}long long ans=d[n];"""+OUT,('C[i-1][j-1]*d[j]','C[i][j]*d[j]','Overcounts the choices for the component containing vertex one.'),[str(x)+'\n' for x in [3,1,2,4,5,6,10,30,100]],connectedgraphs)
# 975-984: final ten distinct tasks, including a modular determinant.
def absent(t):
    s=t.strip()
    for n in range(1,25):
        have={s[i:i+n] for i in range(len(s)-n+1)}
        for p in itertools.product('01',repeat=n):
            w=''.join(p)
            if w not in have:return w
add('str-shortest-absent-binary-word','Uchramaydigan eng qisqa yozuv','The shortest absent binary word','strings',1700,
'Ikkilik s satri berilgan. Uning uzluksiz bo‘lagi sifatida uchramaydigan eng qisqa bo‘sh bo‘lmagan ikkilik satrni toping. Eng qisqa uzunlikda bir nechta javob bo‘lsa, 0 belgisi 1 dan oldin keladigan lug‘aviy tartibda eng kichigini chiqaring. Javobda bosh nollar bo‘lishi mumkin; uchrashlar satr chegarasidan aylantirib davom ettirilmaydi.',
'Find a shortest nonempty binary string that does not occur as a contiguous substring of s. Among shortest answers, output the lexicographically smallest, with zero before one. Leading zeroes in the answer are allowed. Occurrences are considered only within the ordinary string and cannot wrap around from its end to its beginning.',
'Yagona qatorda s.','The only line contains s.',['1 ≤ |s| ≤ 100000','s ∈ {0, 1}*'],
r"""string s;cin>>s;string ans;for(int len=1;ans.empty();++len){set<string>have;for(int i=0;i+len<=(int)s.size();++i)have.insert(s.substr(i,len));for(int v=0;v<(1<<len);++v){string w(len,'0');for(int b=0;b<len;++b)if(v>>b&1)w[len-1-b]='1';if(!have.count(w)){ans=w;break;}}}cout<<ans<<'\n';""",('w[len-1-b]','w[b]','Searches words in reverse-bit rather than lexicographic order.'),stringcases(['00110','111'],'01',100000),absent)
def chain(t):
    a=ar(t)
    if len(a)>18:
        a=sorted(a);d=[1]*len(a)
        for i in range(len(a)):d[i]=1+max([0]+[d[j] for j in range(i) if a[i]%a[j]==0])
        return len(a)-max(d)
    best=0
    for m in range(1<<len(a)):
        b=sorted(a[i] for i in range(len(a)) if m>>i&1)
        if all(y%x==0 for x,y in zip(b,b[1:])):best=max(best,len(b))
    return len(a)-best
arrtask('dp-delete-to-divisibility-chain','Bo‘linish zanjirini qoldiring','Leave a divisibility chain','dynamic-programming',1600,
'Ayrim elementlarni o‘chiring va qolganlarini istalgan tartibda joylashtiring. Hosil bo‘lgan ketma-ketlikda har bir keyingi son oldingisiga qoldiqsiz bo‘linsin. Eng kam nechta elementni o‘chirish kerakligini toping. Bir xil musbat qiymatlar yonma-yon turishi mumkin. Kamida bitta element qoldiriladi; har bir pozitsiya alohida hisoblanadi.',
'Delete some entries, then arrange the remaining ones in any order so that every entry after the first is divisible by its predecessor. Find the fewest deletions. Equal positive entries may be consecutive. At least one entry must remain, and occurrences at distinct positions are separate entries.',
r"""sort(a.begin(),a.end());vector<int>d(n,1);for(int i=0;i<n;++i)for(int j=0;j<i;++j)if(a[i]%a[j]==0)d[i]=max(d[i],d[j]+1);long long ans=n-*max_element(d.begin(),d.end());""",('a[i]%a[j]==0','a[j]%a[i]==0','Checks divisibility backwards after sorting.'),chain,[[1,2,3,6],[2,2]],1,24,100)
def altseq(t):
    s,k=t.split();k=int(k)
    return sum(all(s[c[i]]!=s[c[i-1]] for i in range(1,k)) for c in itertools.combinations(range(len(s)),k))%MOD
cs=[f'{s} {k}\n' for s,k in [('0101',3),('111',2),('1',1),('0',2),('00110',2)]+[(''.join(R.choice('01') for _ in range(n)),R.randint(1,n+1)) for n in [R.randint(1,17) for _ in range(25)]]]
add('dp-alternating-subsequences-length-k','Uzunligi k bo‘lgan almashishlar','Alternating subsequences of length k','dynamic-programming',1600,
'Ikkilik s satridan o‘suvchi tartibda aynan k ta pozitsiya tanlang. Tanlangan belgilarning har ikkita ketma-keti har xil bo‘lsin. Shunday tanlovlar sonini 10^9 + 7 modulida toping. Pozitsiyalar yonma-yon bo‘lishi shart emas; yozuvi teng, pozitsiyalari turlicha tanlovlar alohida sanaladi. k uzunlikdan katta bo‘lsa javob 0.',
'Choose exactly k positions in increasing order from the binary string s. Every two consecutive selected characters must differ. Count such choices modulo 10^9 + 7. Selected positions need not be adjacent. Equal resulting strings selected at different positions count separately. The answer is zero when k exceeds the string length.',
'Yagona qatorda s va k.','The only line contains s and k.',['1 ≤ |s| ≤ 1000','1 ≤ k ≤ 1000','s ∈ {0, 1}*'],
r"""string s;int k;cin>>s>>k;const long long M=1000000007;vector<array<long long,2>>d(k+1);for(char c:s){int b=c-48;for(int len=k;len>=2;--len)d[len][b]=(d[len][b]+d[len-1][1-b])%M;d[1][b]=(d[1][b]+1)%M;}long long ans=(d[k][0]+d[k][1])%M;""",('d[len-1][1-b]','d[len-1][b]','Extends with an equal rather than opposite bit.'),cs,altseq)
def avoidabba(t):
    n=int(t)
    if n<=16:return sum('abba' not in ''.join(w) for w in itertools.product('ab',repeat=n))
    d={'':1}
    for _ in range(n):
        e=collections.Counter()
        for tail,cnt in d.items():
            for c in 'ab':
                if not (tail+c).endswith('abba'):e[(tail+c)[-3:]]=(e[(tail+c)[-3:]]+cnt)%MOD
        d=e
    return sum(d.values())%MOD
add('dp-words-without-abba','ABBA bo‘lmagan satrlar','Words without ABBA','dynamic-programming',1700,
'Faqat a va b belgilaridan iborat uzunligi n bo‘lgan satrlarni qarang. Ularning ichida abba yozuvi uzluksiz bo‘lak sifatida bir marta ham uchramaydiganlari sonini toping. Bo‘sh satrga ham ruxsat beriladi va n = 0 bo‘lsa bitta yozuv mavjud. Har xil pozitsiyadagi belgisi farq qilgan satrlar boshqa hisoblanadi. Javobni 10^9 + 7 modulida chiqaring.',
'Count strings of length n over the alphabet a, b that never contain abba as a contiguous substring. Occurrences as noncontiguous subsequences are irrelevant. The empty string is allowed, so n = 0 has one valid string. Strings differing at any position are distinct. Output the answer modulo 10^9 + 7.',
'Yagona qatorda n.','The only line contains n.',['0 ≤ n ≤ 100000'],
r"""int n;cin>>n;string p="abba";const long long M=1000000007;array<long long,4>d{1,0,0,0};for(int i=0;i<n;++i){array<long long,4>e{};for(int q=0;q<4;++q)for(char c:{'a','b'}){string s=p.substr(0,q)+c;int k=min(4,(int)s.size());while(k&&s.substr(s.size()-k)!=p.substr(0,k))--k;if(k<4)e[k]=(e[k]+d[q])%M;}d=e;}long long ans=accumulate(d.begin(),d.end(),0LL)%M;"""+OUT,('k<4','k<=3&&k!=0','Discards valid transitions with no matched prefix.'),[str(x)+'\n' for x in [4,0,1,3,5,10,16,1000,100000]],avoidabba)
def closeseq(t):
    a,k=arrk(t)
    if len(a)<=18:
        best=0
        for m in range(1<<len(a)):
            b=[a[i] for i in range(len(a)) if m>>i&1]
            if all(abs(x-y)<=k for x,y in zip(b,b[1:])):best=max(best,len(b))
        return best
    d=[1]*len(a)
    for i in range(len(a)):d[i]=1+max([0]+[d[j] for j in range(i) if abs(a[i]-a[j])<=k])
    return max(d)
arrktask('dp-longest-bounded-step-subsequence','Qo‘shnilari yaqin qism-ketma-ketlik','A subsequence with bounded steps',1600,
'Ayrim elementlarni o‘chirib, qolganlarini dastlabki tartibida saqlang. Qolgan ketma-ketlikda yonma-yon turgan har ikki qiymat ayirmasining moduli k dan oshmasin. Shunday ketma-ketlikning eng katta uzunligini toping. Bitta element doim mos; tanlangan pozitsiyalar dastlabki massivda yonma-yon bo‘lishi shart emas.',
'Delete entries while preserving the order of those left, requiring the absolute difference between consecutive remaining values to be at most k. Find the greatest possible remaining length. A one-entry subsequence is always valid, and selected positions need not be adjacent in the original array.',
r"""vector<int>d(n,1);for(int i=0;i<n;++i)for(int j=0;j<i;++j)if(llabs(a[i]-a[j])<=k)d[i]=max(d[i],d[j]+1);long long ans=*max_element(d.begin(),d.end());""",('llabs(a[i]-a[j])<=k','a[i]-a[j]<=k','Allows a large downward step.'),closeseq,[([1,5,3,4,2],2),([1,1],0)],lo=-10,hi=10,limit=150,klo=0,khi=8)
def xorparts(t):
    a,k=arrk(t)
    @functools.lru_cache(None)
    def f(i):
        if i==len(a):return 1
        x=ans=0
        for j in range(i,len(a)):
            x^=a[j]
            if x<=k:ans+=f(j+1)
        return ans%MOD
    return f(0)
arrktask('dp-partitions-with-bounded-xor','Har bir bo‘lakning XOR chegarasi','A bound on every piece XOR',1700,
'Massivni bo‘sh bo‘lmagan uzluksiz bo‘laklarga to‘liq ajrating. Har bir bo‘lakdagi elementlar bitli XOR natijasi k dan oshmasligi kerak. Shunday ajratishlar sonini 10^9 + 7 modulida toping. Ajratishlar qo‘yilgan kesish chegaralari bilan farqlanadi; hech qanday element tashlab ketilmaydi va barcha elementlar aynan bir bo‘lakka kiradi.',
'Partition the entire array into nonempty contiguous pieces. In every piece, the bitwise XOR of its entries must not exceed k. Count partitions modulo 10^9 + 7. Partitions differ by their cut positions. No entry may be skipped, and every entry belongs to exactly one piece.',
r"""const long long M=1000000007;vector<long long>d(n+1);d[0]=1;for(int i=1;i<=n;++i){long long x=0;for(int j=i-1;j>=0;--j){x^=a[j];if(x<=k)d[i]=(d[i]+d[j])%M;}}long long ans=d[n];""",('x<=k','x<k','Rejects a piece whose XOR equals the bound.'),xorparts,[([1,1],1),([2],1)],lo=0,hi=15,limit=150,klo=0,khi=15)
def circularlcs(t):
    a,b=t.split();subs={''}
    for c in b:subs|={s+c for s in subs}
    best=0
    for r in range(len(a)):
        aa=a[r:]+a[:r]
        for s in subs:
            it=iter(aa)
            if all(any(c==d for d in it) for c in s):best=max(best,len(s))
    return best
cs=[a+'\n'+b+'\n' for a,b in [('abc','cab'),('aaa','bbb'),('a','a'),('ab','baba')]+[(''.join(R.choice('abc') for _ in range(R.randint(1,10))),''.join(R.choice('abc') for _ in range(R.randint(1,10)))) for _ in range(24)]]
add('dp-lcs-with-one-cyclic-rotation','Bitta satrni aylantirib solishtiring','Compare after a cyclic rotation','dynamic-programming',1700,
'a va b satrlari berilgan. a ni istalgan joydan kesib, oldingi qismini oxiriga o‘tkazib bir marta siklik aylantirish mumkin; umuman aylantirmaslik ham ruxsat etiladi. Hosil bo‘lgan satr bilan b ning eng uzun umumiy qism-ketma-ketligi uzunligini maksimal qiling. Qism-ketma-ketlik uzluksiz bo‘lishi shart emas, lekin belgilar tartibi saqlanadi. b aylantirilmaydi.',
'You may cyclically rotate a by cutting it at any boundary and moving its initial part to the end, or leave it unchanged. Maximize the length of a longest common subsequence between the resulting string and b. A subsequence need not be contiguous but preserves character order. The second string b cannot be rotated.',
'Birinchi qatorda a, ikkinchi qatorda b.','The first line contains a; the second contains b.',['1 ≤ |a|, |b| ≤ 50','a, b ∈ {a, b, c}*'],
r"""string a,b;cin>>a>>b;int n=a.size(),m=b.size();long long ans=0;for(int shift=0;shift<n;++shift){string s=a.substr(shift)+a.substr(0,shift);vector<vector<int>>d(n+1,vector<int>(m+1));for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)d[i][j]=s[i-1]==b[j-1]?d[i-1][j-1]+1:max(d[i-1][j],d[i][j-1]);ans=max(ans,1LL*d[n][m]);}"""+OUT,('shift<n','shift<1','Considers only the unrotated string.'),cs,circularlcs)
def palpair(t):
    ss=t.split()[1:];return sum(a+b==(a+b)[::-1] for i,a in enumerate(ss) for j,b in enumerate(ss) if i!=j)
cs=['3\nab\nba\na\n','2\na\na\n','1\naba\n']
for _ in range(25):
    ss=[''.join(R.choice('abc') for _ in range(R.randint(1,8))) for _ in range(R.randint(1,15))];cs.append(str(len(ss))+'\n'+'\n'.join(ss)+'\n')
add('str-ordered-palindrome-concatenations','Birlashtirganda palindrom','Palindromes after concatenation','strings',1400,
'n ta bo‘sh bo‘lmagan satr berilgan. i ≠ j bo‘lgan tartiblangan indekslar juftligini tanlab, avval s_i, so‘ng s_j ni yozing. Natija palindrom bo‘ladigan juftliklar sonini toping. (i, j) va (j, i) turli tanlovlardir, lekin ikkalasini ham sanash uchun har biri alohida talabni bajarishi kerak. Ro‘yxatda bir xil satrlar uchrashi mumkin.',
'Choose an ordered pair of distinct indices i and j from a list of nonempty strings and concatenate s_i followed by s_j. Count pairs whose concatenation is a palindrome. The pairs (i, j) and (j, i) are different choices, but each must independently satisfy the palindrome requirement. Duplicate strings may appear in the list.',
'Birinchi qatorda n, keyingi n qatorda bittadan satr.','The first line contains n. Each of the next n lines contains one string.',['1 ≤ n ≤ 300','1 ≤ |s_i| ≤ 30','s_i ∈ {a, b, c}*'],
r"""int n;cin>>n;vector<string>s(n);for(auto&x:s)cin>>x;long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<n;++j)if(i!=j){string a=s[i]+s[j],b=a;reverse(b.begin(),b.end());ans+=(a==b);}"""+OUT,('if(i!=j)','if(i<j)','Counts unordered rather than ordered pairs.'),cs,palpair)
def spanning(t):
    n,es=parsegraph(t);ans=0
    for ee in itertools.combinations(es,n-1):
        p=list(range(n))
        def f(u):
            while p[u]!=u:u=p[u]
            return u
        ok=True
        for u,v in ee:
            x,y=f(u-1),f(v-1)
            if x==y:ok=False;break
            p[x]=y
        ans+=ok
    return ans%MOD
graphadd('graph-spanning-tree-count-mod','Qamrab oluvchi daraxtlar soni','Counting spanning trees',2100,
'Barcha cho‘qqilarni bog‘laydigan va sikl hosil qilmaydigan qirralar qism-to‘plami qamrab oluvchi daraxt deyiladi. Grafning turli qamrab oluvchi daraxtlari sonini 10^9 + 7 modulida toping. Ular qirralar to‘plami bilan farqlanadi. Graf bog‘lanmagan bo‘lsa 0 chiqaring. Bitta cho‘qqili graf uchun bo‘sh qirralar to‘plami bitta daraxt hisoblanadi.',
'A spanning tree is a subset of edges that connects all vertices without forming a cycle. Count distinct spanning trees modulo 10^9 + 7, distinguishing them by their edge sets. A disconnected graph has answer zero. For a one-vertex graph, the empty edge set counts as one spanning tree.',
r"""const long long M=1000000007;vector<vector<long long>>L(n,vector<long long>(n));for(auto [u,v]:es){L[u][u]++;L[v][v]++;L[u][v]=L[v][u]=M-1;}auto pw=[&](long long a,long long e){long long r=1;while(e){if(e&1)r=r*a%M;a=a*a%M;e>>=1;}return r;};long long ans=1;for(int i=0;i<n-1;++i){int p=i;while(p<n-1&&L[p][i]==0)++p;if(p==n-1){ans=0;break;}if(p!=i){swap(L[p],L[i]);ans=(M-ans)%M;}long long x=L[i][i],inv=pw(x,M-2);ans=ans*x%M;for(int j=i+1;j<n-1;++j){long long f=L[j][i]*inv%M;for(int k=i;k<n-1;++k)L[j][k]=(L[j][k]-f*L[i][k]%M+M)%M;}}""",('L[v][u]=M-1','L[v][u]=1','Uses positive off-diagonal entries in the Laplacian.'),spanning,maxn=6)
def noncross(t):
    v=ints(t);n=v[0];a=[v[1+n*i:1+n*(i+1)] for i in range(n)];best=0
    def go(unused,edges,score):
        nonlocal best
        if not unused:best=max(best,score);return
        u=unused[0];go(unused[1:],edges,score)
        for v in unused[1:]:
            if all(not (u<x<v<y or x<u<y<v) for x,y in edges):go([x for x in unused[1:] if x!=v],edges+[(u,v)],score+a[u][v])
    go(list(range(n)),[],0);return best
cs=[]
for n in [4,2,1,3,6]+[R.randint(1,9) for _ in range(24)]:
    a=[[0]*n for _ in range(n)]
    for i in range(n):
        for j in range(i+1,n):a[i][j]=a[j][i]=R.randint(-10,20)
    cs.append(str(n)+'\n'+''.join(' '.join(map(str,row))+'\n' for row in a))
add('dp-maximum-noncrossing-pair-weight','Kesishmaydigan vaznli juftlar','Weighted pairs without crossings','dynamic-programming',1900,
'Doira bo‘ylab 1 dan n gacha tartibda joylashgan cho‘qqilar va har bir juft uchun w_i,j vazn berilgan. Ayrim cho‘qqilarni juftlab, har bir juftni vatar bilan ulang. Har bir cho‘qqi ko‘pi bilan bitta juftga kiradi va vatarlar ichki nuqtalarda kesishmasin. Tanlangan juftlar vaznlari yig‘indisini maksimal qiling. Cho‘qqilarni juftlamasdan qoldirish, hatto birorta juft olmaslik ham mumkin.',
'Vertices 1 through n lie in that cyclic order on a circle, with weight w_i,j for every pair. Choose pairs and connect each by a chord. Each vertex belongs to at most one pair, and chord interiors must not cross. Maximize the sum of chosen weights. Leaving vertices unmatched is allowed, including choosing no pairs at all.',
'Birinchi qatorda n. Keyingi n qatorda simmetrik w jadvali; diagonal 0.','The first line contains n. The next n lines contain the symmetric weight matrix with zero diagonal.',['1 ≤ n ≤ 100','−10^9 ≤ w_i,j ≤ 10^9','w_i,j = w_j,i; w_i,i = 0'],
r"""int n;cin>>n;vector<vector<long long>>w(n,vector<long long>(n)),d=w;for(auto&r:w)for(auto&x:r)cin>>x;for(int len=2;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;d[l][r]=d[l+1][r];for(int k=l+1;k<=r;++k)d[l][r]=max(d[l][r],w[l][k]+(k>l+1?d[l+1][k-1]:0)+(k<r?d[k+1][r]:0));}long long ans=d[0][n-1];"""+OUT,('w[l][k]+(k>l+1?d[l+1][k-1]:0)+(k<r?d[k+1][r]:0)','w[l][k]+(k<r?d[k+1][r]:0)','Forgets pairs nested inside a chosen chord.'),cs,noncross)
assert len(P)==100,len(P)
# Boundary cases chosen specifically to separate realistic mistakes.
by={p['judge']:p for p in P}
def checkcase(key,inp,out):
    p=by[key]
    if inp not in p['testInputs']:p['testInputs'].append(inp);p['oracleOutputs'].append(str(out)+'\n')
def mutant(key,old,new,note):
    p=by[key];assert old in p['sol'];p['wrong']=[p['sol'].replace(old,new,1)];p['wrongNote']=note
mutant('math-proper-fractions-count','gcd(a,b)==1','gcd(a,b)!=1','Counts reducible representations rather than distinct rational values.')
checkcase('graph-functional-closest-meeting','6\n2 3 4 5 6 4\n1 5\n',4)
checkcase('dp-dot-star-full-match','ab\nac*b\n',1)
checkcase('grid-largest-square-with-budget','1 1 9\n9\n',1)
checkcase('grid-largest-square-with-budget','1 1 0\n0\n',1)
p=by['dp-alternating-subsequences-length-k'];p['sol']+=OUT;p['wrong']=[w+OUT for w in p['wrong']]
p=by['dp-permutations-exact-descents'];valid=[(s,e) for s,e in zip(p['testInputs'],p['oracleOutputs']) if ints(s)[1]<=ints(s)[0]];p['testInputs']=[s for s,e in valid];p['oracleOutputs']=[e for s,e in valid]
# Prime input 2 must not send even a near miss into an unbounded downward scan.
p=by['math-enclosing-prime-gap'];p['wrong']=[w.replace('int l=n-1,r=n+1','int l=max(2,n-1),r=n+1') for w in p['wrong']]
# Include large, independently known totals for linear/logarithmic solutions.
checkcase('str-alternating-triples-count','0'*50000+'1'*50000+'\n',0)
checkcase('str-distinct-canonical-binary-subsequences','1'*100000+'\n',100000)
checkcase('str-distinct-canonical-binary-subsequences','0'*100000+'\n',1)
checkcase('str-binary-adjacent-swap-distance','1'*50000+'0'*50000+'\n'+'0'*50000+'1'*50000+'\n',2500000000)
checkcase('greedy-projects-maximum-capital','100000 100000 0\n'+'0 '*100000+'\n'+'1000000000 '*100000+'\n',100000000000000)
checkcase('greedy-minimum-initial-energy','100000\n'+'1000000000 1000000000\n'*100000,100000000000000)
checkcase('greedy-maximum-courses-before-deadlines','100000\n'+'1 100000\n'*100000,100000)
checkcase('geo-equal-aspect-rectangle-pairs','100000\n'+'1000000000 500000000\n'*100000,4999950000)
checkcase('bit-maximum-and-of-k-values','100000 100000\n'+'1000000000 '*100000+'\n',1000000000)
# Clarify mathematical definitions without providing algorithms.
p=by['math-sum-gcd-with-n'];p['statementUz']=p['statementUz'].replace('Eng katta umumiy bo‘luvchi ikkala songa ham qoldiqsiz bo‘linadigan eng katta musbat son emas, balki ikkala sonni ham bo‘ladigan eng katta musbat sondir.','Eng katta umumiy bo‘luvchi — ikkala sonni ham qoldiqsiz bo‘ladigan eng katta musbat son.')
p=by['str-min-prepend-palindrome'];p['constraintList'][-1]='s ∈ {a, …, z}*';p['constraintListUz'][-1]=p['constraintList'][-1]

# Sample explanations show actual choices, not just restated answers.
EXPLANATIONS = r'''886	12 ni 11 va 13 tub sonlari o‘rab turadi: 13−11=2.	The enclosing primes are 11 and 13, giving 13−11=2.	13 tub, shuning uchun ikkala chegara ham 13.	Since 13 is prime, both endpoints equal 13.
887	39 → 27 → 14 → 4: uchta almashtirish.	39 → 27 → 14 → 4 takes three replacements.	10 ning raqamlari ko‘paytmasi 0; bir amaldan so‘ng bir xonali son qoladi.	The digits of 10 multiply to zero, so one replacement is enough.
888	3!=6 soni 12 ga bo‘linmaydi, 4!=24 esa bo‘linadi.	3!=6 is not divisible by 12, but 4!=24 is.	1!=1 soni 1 ga bo‘linadi va 1 eng kichik musbat argument.	1!=1 is divisible by one and uses the smallest positive argument.
889	EKUB qiymatlari 1,2,3,2,1,6 bo‘lib, yig‘indisi 15.	The gcd values are 1,2,3,2,1,6 and sum to 15.	Yagona juftlik (1,1); uning EKUB qiymati 1.	The only pair is (1,1), whose gcd is one.
890	3·7=21 va 21 ni 10 ga bo‘lganda qoldiq 1.	3·7=21 leaves remainder one modulo ten.	6·x ni 9 ga bo‘lgandagi qoldiq 0,3 yoki 6; 1 hosil bo‘lmaydi.	Multiples of six have residues 0,3 or 6 modulo nine, never one.
891	Mos qiymatlar 1/2, 1/3, 2/3, 1/4 va 3/4.	The values are 1/2, 1/3, 2/3, 1/4 and 3/4.	Maxraj 1 bo‘lganda 0 va 1 orasida musbat oddiy kasr yo‘q.	Denominator one permits no fraction strictly between zero and one.
892	6 ning bo‘luvchilari 1,2,3,6; undan kichik sonlarda to‘rtta bo‘luvchi yo‘q.	Six has divisors 1,2,3,6, and no smaller integer has four divisors.	4 ning bo‘luvchilari 1,2,4; u uch bo‘luvchili eng kichik son.	Four has divisors 1,2,4 and is the smallest with three divisors.
893	Boshlanishi 1,2,3,4,5,6,8,9,10,12; o‘ninchi son 12.	The sequence begins 1,2,3,4,5,6,8,9,10,12, so the tenth entry is 12.	1 ham mos son va tartibdagi birinchi element.	One qualifies and is the first entry.
894	1 dan 9 gacha to‘qqizta, 10 yozuvida esa bitta nol bo‘lmagan raqam bor.	One through nine contribute nine occurrences, and 10 contributes one more.	Faqat 1 yoziladi va unda bitta nol bo‘lmagan raqam bor.	Only 1 is written, containing one nonzero digit.
895	aaa mos, lekin aaabb dagi b harfi faqat ikki marta uchraydi.	aaa is valid; the full aaabb is not because b appears only twice.	ababb da a ikki, b uch marta; c qo‘shilsa uning chastotasi bir bo‘ladi.	ababb has two a's and three b's; including c would introduce a frequency of one.
896	0,1,0 shaklidagi tanlovlar 4 ta, 1,0,1 shaklidagilari 2 ta.	There are four 010 choices and two 101 choices.	11100 ichida 1 dan so‘ng 0 keladi, ammo keyingi 1 yo‘q; 010 ham yo‘q.	In 11100 no one follows a zero, so neither alternating triple is possible.
897	2 yoki 4-pozitsiyadan boshlash ()() yozuvini beradi; ikkalasi ham sanaladi.	Starting at position 2 or 4 gives ()(); both starting positions count.	Uchta ochuvchi qavs hech qaysi aylantirishda muvozanatli bo‘lmaydi.	Three opening parentheses cannot become balanced by rotation.
898	Boshiga a qo‘shilsa aaacecaaa palindromi hosil bo‘ladi.	Prepending a produces the palindrome aaacecaaa.	Boshiga dcb qo‘shilsa dcbabcd hosil bo‘ladi; kamroq qo‘shish yetmaydi.	Prepending dcb gives dcbabcd; fewer characters do not suffice.
899	To‘rtta ikki belgili bo‘lakning har birida bitta 0 va bitta 1 bor.	Each of the four length-two substrings contains one zero and one one.	000 ichida birorta 1 yo‘q, ikki donadan ikkala belgini olib bo‘lmaydi.	000 has no one, so it cannot contain two of each bit.
900	Uchta bir belgili bo‘lak 3 ball, ab va ba jami 4, aba esa 1 ball beradi.	Singletons contribute 3, ab and ba contribute 4, and aba contributes 1.	Faqat uchta bir belgili bo‘lakda a aynan bir marta uchraydi.	Only the three single-character substrings contain a exactly once.
901	Yagona 1 ni birinchi pozitsiyadan to‘rtinchiga uchta almashish bilan ko‘chiring.	Move the lone one from position 1 to position 4 in three adjacent swaps.	Birinchi satrda bitta, ikkinchisida ikkita 1 bor; almashish ularning sonini o‘zgartirmaydi.	The strings contain different numbers of ones, which swaps cannot change.
902	Mos yozuvlar faqat 0 va 1; 00 va 01 bosh nol tufayli yaramaydi.	The valid texts are 0 and 1; 00 and 01 have forbidden leading zeroes.	Mos yozuvlar 0,1,10,11,101 bo‘lib, har biri bir marta sanaladi.	The valid texts are 0,1,10,11,101, each counted once.
903	aa prefiksi va aa suffiksi ajralgan; uzunligi 3 bo‘lsa ular ustma-ust tushadi.	The prefix aa and suffix aa are disjoint; length three would overlap.	ab ikkala chetda ham turadi va ularning pozitsiyalari kesishmaydi.	ab occurs at both ends without sharing positions.
904	01 | 0011 ajratishida ikkala bo‘lak ham teng miqdorda 0 va 1 saqlaydi.	The split 01 | 0011 gives two balanced pieces.	Butun satrda nollar va birlar soni turlicha, to‘liq ajratish mumkin emas.	The whole string has unequal bit counts, so no full balanced partition exists.
905	Birinchi uch kun [9,9,6] da ikkita charchatgan kun bor; uzunroq mos oraliq yo‘q.	The first three days [9,9,6] have two tiring days; no longer interval qualifies.	Ikkala kunda ham 8 soatdan ko‘p ishlanmagan.	Neither day has more than eight working hours.
906	Bir elementli bo‘laklar 0; [1,2], [2,3], [1,2,3] kengliklari 1,1,2.	Singletons contribute zero; [1,2], [2,3], [1,2,3] contribute 1,1,2.	Har qanday bo‘lakda eng katta va eng kichik qiymat 4 ga teng.	Every subarray has equal maximum and minimum, both four.
907	Butun [2,−1,2] yig‘indisi 3; hech bir qisqaroq bo‘lak 3 ga yetmaydi.	The full [2,−1,2] sums to three; no shorter subarray reaches three.	Barcha bo‘laklarning yig‘indisi manfiy, 1 ga yetadigan bo‘lak yo‘q.	Every subarray has negative sum, so none reaches one.
908	Mos juftliklar (2,5) va (4,5): ikkala holatda 3>2·1.	The pairs are (2,5) and (4,5), both satisfying 3>2·1.	2 aynan 2·1 ga teng, shuning uchun qat’iy tengsizlik bajarilmaydi.	Two equals twice one, so the strict inequality fails.
909	[2,1] | [3] | [4] | [4] alohida saralanganda butun qator tartibli bo‘ladi.	Sorting [2,1] | [3] | [4] | [4] independently yields a sorted array.	Teskari tartibdagi barcha elementlarni bitta bo‘lakda saqlash kerak.	The descending entries must all remain in a single chunk.
910	[10,4,2] ni olib tashlasak [1,2,3,3,5] qoladi; kamroq o‘chirish yetmaydi.	Removing [10,4,2] leaves [1,2,3,3,5]; fewer deletions do not suffice.	[1,1] allaqachon kamaymaydigan, hech narsa o‘chirilmaydi.	[1,1] is already nondecreasing, so nothing is removed.
911	[1] va [1,2] bo‘laklarining quyi medianasi 1.	Both [1] and [1,2] have lower median one.	Mos bo‘laklar [4], [4,5] va [1,4,5].	The valid subarrays are [4], [4,5] and [1,4,5].
912	Birinchi ikkita [1] va ulardan tuzilgan [1,1] mos keladi.	The two singleton [1] subarrays and their combined [1,1] qualify.	[3] va [7,3] ning AND qiymati 3; [7] ning qiymati esa 7.	[3] and [7,3] have AND three; [7] has AND seven.
913	5−7+3+5=6, shuning uchun maqsaddan masofa 0.	Selecting all entries gives 5−7+3+5=6, so the distance is zero.	Bo‘sh qism-to‘plam yig‘indisi 0 bo‘lib, maqsadga aynan teng.	The empty subset has sum zero and exactly meets the target.
914	Birinchi to‘rtta va oxirgi to‘rtta elementdan tuzilgan bo‘laklarda uchtadan toq son bor.	The first four and the last four entries each contain three odd values.	Barcha sonlar juft, uch elementli massivning olti bo‘lagi ham mos.	All entries are even, so all six subarrays qualify.
915	1→2→3 yo‘li chiqishsiz 3 da tugaydi; uchala boshlanish ham xavfsiz.	The path 1→2→3 stops at the terminal vertex 3, so all three starts are safe.	Uch cho‘qqili siklda cheksiz yurish mumkin; hech biri xavfsiz emas.	Every vertex lies on the directed cycle and permits an infinite walk.
916	1→2→3 grafida boshlanishga qaytadigan yo‘l yo‘q.	The directed path 1→2→3 contains no closed walk.	1→2→3→1 uchta qirrali sikl bo‘lib, qisqaroq sikl yo‘q.	1→2→3→1 uses three edges and no shorter cycle exists.
917	Uch cho‘qqili yo‘lda 1 va 3 orasida qirra yo‘q, komponent to‘liq emas.	The three-vertex path lacks the edge 1–3, so its sole component is not complete.	Uchburchakda barcha cho‘qqilar juftlari ulangan; bitta to‘liq komponent bor.	The triangle joins every pair, giving one complete component.
918	2 ga masofalar 1 va 0; keyingi umumiy cho‘qqilar yaxshiroq natija bermaydi.	Distances to vertex 2 are one and zero; later common vertices cannot improve this.	Boshlanishlar ikkita alohida siklda; umumiy yetiladigan cho‘qqi yo‘q.	The starts lie on disjoint cycles and have no common reachable vertex.
919	0 rangli qirradan keyin 1 rangli qirra bilan uchinchi cho‘qqiga ham boriladi.	A colour-zero edge followed by a colour-one edge reaches the third vertex.	Ketma-ket ikkita 0 rangli qirra taqiqlanadi; faqat 1 va 2 ga yetiladi.	Two consecutive colour-zero edges are forbidden, so only vertices 1 and 2 are reachable.
920	Uchta yakka cho‘qqi, ikkita yonma-yon juft va butun yo‘l: jami 6.	There are three singletons, two adjacent pairs and the full path: six sets.	Uchburchakning yettita bo‘sh bo‘lmagan cho‘qqilar to‘plami ham bog‘langan.	Every one of the triangle's seven nonempty vertex sets is connected.
921	Yo‘l grafida sikl yo‘q, demak 1 dan o‘tadigan sikl ham yo‘q.	A path has no cycle at all, including through vertex one.	Uchburchakning uchta qirrasi 1 dan o‘tadigan sikl beradi.	The triangle's three edges form a cycle through vertex one.
922	1→2→3 yo‘li sig‘imi min(5,4)=4; bevosita qirra sig‘imi 2.	The path 1→2→3 has capacity min(5,4)=4, versus two for the direct edge.	3-cho‘qqi ajralgan; unga hech qanday yo‘l yo‘q.	Vertex three is isolated, so no route reaches it.
923	Yo‘naltirilgan yo‘lda oxiridan 1 ga qaytish qirrasi yo‘q.	The directed path has no closing edge back to vertex one.	Faqat 1→2→3→1 yurish tartibi barcha cho‘qqilarni bir marta oladi.	Only the order 1→2→3→1 visits every vertex once and closes.
924	1 va 3 ning darajasi 1, ular orasida bevosita qirra yo‘q.	Vertices one and three both have degree one and are not adjacent.	Uchburchakda darajalar teng, lekin har bir juft bevosita ulangan.	Triangle degrees are equal, but every pair is adjacent.
935	1,5,3,8 qiymatli sharlarni shu tartibda yorish 15+120+24+8=167 beradi.	Bursting values 1,5,3,8 in that order yields 15+120+24+8=167.	Avval 1 ni yorish 5, so‘ng 5 ni yorish yana 5 ball beradi.	Burst one first for five points, then five for another five points.
936	Avval aaa, keyin o‘rtaga b yozish orqali aba ikki amalda hosil bo‘ladi.	Print aaa, then overwrite its middle with b to obtain aba in two operations.	Birinchi uch katakka a, oxirgi uch katakka b yozish yetarli.	Print a over the first three cells and b over the last three.
937	Avval 3, keyin 1, 5 va 4 da kesish xarajatlari 7+3+4+2=16.	Cut at 3, then 1,5,4 for costs 7+3+4+2=16.	Avval 6 da kesish 9, so‘ng 2 da chap bo‘lakni kesish 6 turadi.	Cut first at six for nine, then at two within the left piece for six.
938	Bir belgili satr sifatida beshta unlining har biri mos.	Each of the five vowels forms a valid one-character string.	Ruxsat etilgan juftliklar soni 1+2+4+2+1=10.	The five successor rules allow 1+2+4+2+1=10 pairs.
939	[4] va [3,5] bo‘laklari jami 12 beradi va kesishmaydi.	The subarrays [4] and [3,5] are disjoint and sum to twelve.	Uzunliklar jami n ga teng, shuning uchun barcha manfiy elementlar olinishi shart.	The lengths sum to n, so all four negative entries must be included.
940	Barcha uylarni birinchi rangga bo‘yash 1+5+1=7 turadi va bitta guruh beradi.	Painting all houses the first colour costs 1+5+1=7 and creates one block.	Birinchi uyni birinchi, ikkinchisini ikkinchi rangga bo‘yash 1+2=3 turadi.	Use the first colour on house one and the second on house two for cost 1+2=3.
941	sea dan s, eat dan t o‘chiriladi: 115+116=231; ea qoladi.	Delete s from sea and t from eat for 115+116=231, leaving ea.	Ikkalasida let qoldirishda o‘chiriladigan harflarning kodlari yig‘indisi 403.	Keeping let in both strings deletes characters with total ASCII cost 403.
942	Bitta a elementi ikkita a ni to‘liq qoplay olmaydi.	The single a pattern element cannot consume both letters of aa.	c* nol marta, a* ikki marta, oxirgi b esa bir marta mos keladi.	c* takes zero repetitions, a* takes two, and the final b matches once.
943	Yig‘indisi 4 bo‘lgan mos juftlar (1,3) va (3,1); (2,2) taqiqlangan.	The valid sum-four pairs are (1,3) and (3,1); (2,2) is forbidden.	Bitta tashlashda yig‘indi 6 bo‘lishining yagona yo‘li — 6 tushishi.	A single roll sums to six only by showing six.
944	(1,2,3), (3,4,5), (1,3,5), (1,5,6) uchburchaklari 3+4+1+5=13 beradi.	Triangles (1,2,3),(3,4,5),(1,3,5),(1,5,6) score 3+4+1+5=13.	(1,2,3) va (1,3,4) uchburchaklari 84+60=144 beradi.	Triangles (1,2,3) and (1,3,4) score 84+60=144.
945	Avval 1+2+3=6, so‘ng 4+5+6=15: xarajat 6+15=21.	Merge 1+2+3 into six, then 4+5+6 into fifteen, for total cost 21.	Har amal arqonlar sonini 2 ga kamaytiradi; 4 dan 1 ga shu tarzda yetib bo‘lmaydi.	Every merge reduces the count by two, so four ropes cannot become one.
946	0 da 1 birlikni 5 ga, 1 da 2 birlikni 2 ga, 3 da 1 birlikni 10 ga oling: jami 17.	Buy one unit at position zero for five, two at position one for two, and one at position three for ten: 17 total.	Bak bir birlikli, har bekatda bir birlik olinadi: 3+2+1=6.	Capacity one forces one purchase at each station: 3+2+1=6.
947	1,2,3-bolalarga mos ravishda 2,1,3 shirinlik berish barcha doira qo‘shnichiliklarini bajaradi.	Giving candies 2,1,3 satisfies every circular neighbour comparison.	Baholar teng, har bir bolaga bittadan berish kifoya.	Equal ratings require no extra candy, so give one to each child.
948	abcabc tartibida bir xil harflarning pozitsiyalari ayirmasi 3.	In abcabc, equal letters are three positions apart.	Uchta a orasida ikkitadan oraliq pozitsiya kerak; besh pozitsiya yetmaydi.	Three a's need two intervening positions between successive copies; five slots are insufficient.
949	100 allaqachon 25 ga bo‘linadi; o‘chirish shart emas.	100 is already divisible by 25, so no deletion is needed.	Faqat 75 ni qoldirish uchun 1,3,4 o‘chiriladi; ikki o‘chirish bilan mos son chiqmaydi.	Keep 75 by deleting 1,3,4; two deletions cannot produce a multiple of 25.
950	+1−2+3=2, ya’ni uch sakrash yetarli; bir yoki ikki sakrash yetmaydi.	+1−2+3 reaches two in three moves; one or two moves cannot.	+1+2=3 ikki sakrashda maqsadga yetadi.	+1+2 reaches three in two moves.
951	Talabi 0 bo‘lgan loyihadan foyda 1, so‘ng foydasi 3 bo‘lgan loyiha: yakun 4.	Take the zero-requirement project for profit one, then the profit-three project, ending at four.	Boshlang‘ich mablag‘ 0, ikkala talab ham bundan katta; hech loyiha ochilmaydi.	Initial capital zero meets neither requirement, so no project can start.
952	Ishlarni teskari tartibda bajarish boshlang‘ich 8 kuch bilan mumkin; 8 talabli ish sababli kamrog‘i yetmaydi.	Execute the tasks in reverse order with energy eight; the requirement eight rules out any smaller start.	Avval sarfi 1, talabi 10 bo‘lgan ishni oling, keyin sarfi 5 bo‘lganini bajaring.	Do the consumption-one, requirement-ten task first, then the consumption-five task.
953	2 ni qo‘shgach [1,2,3] orqali 1 dan 6 gacha barcha yig‘indilar hosil bo‘ladi.	Appending two makes every sum from one through six available from [1,2,3].	[1,2,2] ning o‘zi 1,2,3,4,5 yig‘indilarni beradi.	[1,2,2] already provides sums one,two,three,four,five.
954	Davomiyligi 3 va 1 bo‘lgan kurslar 3 va 4 vaqtda tugaydi; uchalasi birga muddatlarga sig‘maydi.	Durations three and one finish at times three and four; all three courses cannot meet deadlines.	Faqat davomiyligi 1 bo‘lgan kurs muddatida tugashi mumkin.	Only the one-unit course can finish by its deadline.
955	Markazdagi 1 va uning to‘rt qo‘shnisi tartibi 2 bo‘lgan plyus beradi.	The centre and its four neighbours form a plus of order two.	Jadvalda 1 yo‘q, hatto tartibi 1 bo‘lgan plyus ham yo‘q.	There is no one in the grid, hence no plus even of order one.
956	2×2 jadvaldagi barcha qiymatlar yig‘indisi 4, berilgan K esa bunga yetadi.	The whole 2×2 square sums to four and fits the supplied budget.	Yagona 9 qiymatli katak K chegarasiga sig‘adi, tomon uzunligi 1.	The only cell, valued nine, fits the budget and gives side length one.
957	To‘rtta burchakning istalgan bittasini tashlash mumkin: to‘rtta turli L.	Omitting any of the four corners gives a different valid L.	Faqat 0 turgan burchakni tashlaganda qolgan uchala katak 1 bo‘ladi.	Only omitting the zero-valued corner leaves three ones.
958	5→10→2 yo‘li ko‘paytmasi 100 bo‘lib, ikkita nol bilan tugaydi.	The path 5→10→2 has product 100 and two trailing zeroes.	Yagona 25 sonida 2 ko‘paytuvchisi yo‘q, oxirgi nol ham yo‘q.	The single value 25 has no factor two and no trailing zero.
959	(100,100) ni olib tashlasak qolgan ikkita nuqta masofasi 4.	Removing (100,100) leaves the other two points at Manhattan distance four.	Ikki nuqtadan bittasi olib tashlansa faqat bittasi qoladi, diametr 0.	Removing one of two points leaves a singleton with diameter zero.
960	Yuqori chapdagi 1 ni pastga va o‘ngga bittadan surish bitta ustma-ust 1 beradi.	Shifting the top-left one down and right by one creates one overlap.	Birinchi rasmda 1 bo‘lmagani uchun har qanday surishda kesishish 0.	The first image contains no one, so every translation has zero overlap.
961	Birinchi uch to‘rtburchakning en/bo‘y nisbati 1/2: ular uchta juft beradi.	The first three rectangles have ratio 1/2 and form three pairs.	1/2 va 2/1 teng emas, aylantirish esa taqiqlangan.	The ratios 1/2 and 2/1 differ, and rotations are forbidden.
962	(0,0) va (2,3) ni qoplaydigan to‘rtburchak perimetri 2·(2+3)=10.	Covering (0,0) and (2,3) gives perimeter 2·(2+3)=10.	Bitta nuqtani eni va bo‘yi nol bo‘lgan to‘rtburchak bilan qoplash mumkin.	One point can be covered by a rectangle with zero width and height.
963	(1,2) va (−1,−2) ning o‘rtasi koordinata boshida; (0,0) o‘zi bilan juftlashmaydi.	The midpoint of (1,2) and (−1,−2) is the origin; (0,0) cannot pair with itself.	Nuqtalarning y koordinatalari yig‘indisi 4, o‘rta nuqta (0,0) emas.	The y-coordinates sum to four, so their midpoint is not the origin.
964	3×3 spiral qatorlari [1,2,3], [8,9,4], [7,6,5]; markaz 9.	The 3×3 rows are [1,2,3], [8,9,4], [7,6,5], so the centre contains nine.	4×4 spiralning ikkinchi qatori [12,13,14,5]; uchinchi qiymat 14.	The second row of the 4×4 spiral is [12,13,14,5], whose third value is fourteen.
965	1,2,4 dan barcha 0…7 OR qiymatlari chiqadi, 8 esa chiqmaydi.	Subsets of 1,2,4 give every OR from zero through seven but not eight.	OR natijalari 0,1,3; hosil bo‘lmaydigan eng kichik musbat qiymat 2.	The achievable OR values are 0,1,3, so two is the first missing positive value.
966	1 XOR 2=3, 1 XOR 3=2, 2 XOR 3=1; yig‘indi 6.	The three pairwise XOR values are three,two,one and sum to six.	7 XOR 7=0, yagona juftlik hissa qo‘shmaydi.	Seven XOR seven is zero, so the only pair contributes nothing.
967	Eng katta OR 3; [3] va ikkala pozitsiya shu qiymatni beradi.	The maximum OR is three, attained by selecting [3] or both positions.	Ikkita yakka tanlov va ikkala pozitsiya: bo‘sh bo‘lmagan uch tanlov.	The two singleton selections and the two-position selection all qualify.
968	7 AND 5=5, boshqa ikki elementli tanlovlarning AND qiymati 3 yoki 1.	Seven AND five is five; the other two choices produce three and one.	Ikkala sonni olish shart, 8 AND 4=0.	Both entries must be chosen, and eight AND four is zero.
969	0,1,10,11,100,101 yozuvlaridagi birlar soni 0+1+1+2+1+2=7.	The one-bit counts of 0,1,10,11,100,101 sum to 0+1+1+2+1+2=7.	Faqat 0 yozuvi bor va unda birorta 1 yo‘q.	Only zero is written, and it contains no one-bit.
970	Tartib 0011,0101,0110,1001,1010,1100; uchinchi yozuv 0110.	The order is 0011,0101,0110,1001,1010,1100, whose third word is 0110.	Mos satrlar faqat 001,010,100; to‘rtinchi o‘rin yo‘q.	Only 001,010,100 qualify, so there is no fourth word.
971	132 va 213 permutatsiyalarida bittadan inversiya bor.	The permutations 132 and 213 each have one inversion.	Uch elementda ko‘pi bilan uchta inversiya bo‘ladi, to‘rtta emas.	Three entries permit at most three inversions, not four.
972	132,213,231,312 permutatsiyalarining har birida bitta tushish bor.	The permutations 132,213,231,312 each have one descent.	Uch elementda faqat ikkita yonma-yon chegara bor, uchta tushish bo‘lmaydi.	Three entries have only two neighbouring boundaries, so three descents are impossible.
973	Ikkita rangdagi 8 bo‘yashdan ikki bir rangli holat chiqariladi: 8−2=6.	Of eight two-colour assignments, exclude the two monochromatic ones: 8−2=6.	Ikkita buyumda uchta rangni ham ishlatib bo‘lmaydi.	Two objects cannot use all three colours.
974	Uch xil ikki qirrali daraxt va uch qirrali uchburchak: jami to‘rtta.	There are three two-edge trees and the three-edge triangle, giving four graphs.	Bitta cho‘qqi uchun qirrasiz yagona graf bog‘langan hisoblanadi.	The unique edgeless graph on one vertex is connected.
975	0,1 va barcha to‘rtta ikki belgili yozuv uchraydi, lekin 000 uchramaydi.	Both one-bit words and all four two-bit words occur, but 000 does not.	0 satr ichida yo‘q va bir belgili eng kichik yozuv.	Zero does not occur and is the smallest one-character word.
976	3 ni o‘chirib [1,2,6] ni qoldirish mumkin; hamma to‘rt son bitta zanjirga sig‘maydi.	Delete three to keep [1,2,6]; all four values cannot fit one chain.	2 soni 2 ga qoldiqsiz bo‘linadi, ikkala element ham qoldiriladi.	Two is divisible by two, so both entries may remain.
977	Mos indekslar (1,2,3) va (2,3,4), yozuvlari 010 va 101.	The valid index triples are (1,2,3) and (2,3,4), giving 010 and 101.	Barcha belgilar 1; ikkita turli qo‘shni belgi tanlab bo‘lmaydi.	Every character is one, so no two selected consecutive characters can differ.
978	Uzunligi 4 bo‘lgan 16 yozuvdan faqat abba taqiqlangan.	Among sixteen length-four words, only abba is forbidden.	Uzunligi 0 bo‘lgan yagona yozuv bo‘sh satr, unda abba yo‘q.	The only length-zero word is empty and contains no forbidden occurrence.
979	[1,3,4,2] qism-ketma-ketligida har bir qo‘shni ayirma moduli 2 dan oshmaydi.	In the subsequence [1,3,4,2], every neighbouring difference is at most two.	Ikki 1 orasidagi ayirma 0 bo‘lib, ikkala element olinadi.	The two equal ones differ by zero, so both can be selected.
980	[1,1] bitta bo‘lak yoki [1]|[1] tarzida olinadi; ikkala ajratish ham mos.	Both the single piece [1,1] and the split [1]|[1] satisfy the bound.	Yagona bo‘lak XOR qiymati 2, chegarasi 1 dan katta; boshqa ajratish yo‘q.	The only piece has XOR two, exceeding one, and there is no alternative partition.
981	abc ni cab ga aylantirganda b bilan to‘liq mos uch belgili qism-ketma-ketlik olinadi.	Rotating abc to cab makes the whole three-character string common.	Birinchi satrda faqat a, ikkinchisida faqat b; umumiy belgi yo‘q.	The first string contains only a and the second only b, so they share no character.
982	Mos tartiblangan juftliklar (1,2),(2,1),(1,3),(3,2).	The valid ordered pairs are (1,2),(2,1),(1,3),(3,2).	Har ikkala tartibda aa palindromi chiqadi; indekslar turlicha.	Both orders produce the palindrome aa and use distinct indices.
983	Yo‘l grafida barcha qirralarni saqlash shart; bitta qamrab oluvchi daraxt bor.	Every edge of a path is necessary, giving one spanning tree.	Uchburchakning istalgan bitta qirrasini tashlash mumkin: uchta daraxt.	Delete any one of the triangle's three edges, giving three trees.
'''
for line in EXPLANATIONS.strip().splitlines():
    num,u1,e1,u2,e2=line.split('\t');p=P[int(num)-885];p['sampleNotesUz']=[u1,u2];p['sampleNotesEn']=[e1,e2]
p=by['tree-centre-of-marked-vertices'];second='4\n0 1 1 1\n1 2\n1 3\n1 4\n';p['sampleInputs'][1]=second;p['expect'][1]='1\n';checkcase(p['judge'],second,1)
def paths(g,start):
    res=[]
    def go(u,p,path):
        res.append(path+[u])
        for v in g[u]:
            if v!=p:go(v,u,path+[u])
    go(start,-1,[]);return res
for num in range(925,935):
    p=P[num-885];uz=[];en=[]
    for t in p['sampleInputs']:
        n,a,g,k=pt(t,num==927);d=tdist(g);out=p['expect'][len(uz)].strip()
        if num==925:
            terms=[f'{a[u]}·{a[v]}·{d[u][v]}²' for u in range(n) for v in range(u+1,n)];fact=' + '.join(terms)
            u=f'Har bir turli juftning hissasi: {fact} = {out}.';e=f'The contributions of the distinct pairs are {fact} = {out}.'
        elif num==926:
            opts=[]
            for v in range(1,n):
                path=next(path for path in paths(g,0) if path[-1]==v);parent=path[-2];part=set();st=[(v,parent)]
                while st:
                    x,pr=st.pop();part.add(x);st.extend((y,x) for y in g[x] if y!=pr)
                s=sum(a[x] for x in part);opts.append((s*(sum(a)-s),parent+1,v+1,s,sum(a)-s))
            _,x,y,s,r=max(opts);u=f'{x}−{y} qirrasi uzilganda vaznlar {s} va {r}; ko‘paytma {s}·{r}={out}.';e=f'Cutting edge {x}–{y} gives component weights {s} and {r}, with product {out}.'
        elif num==927:
            sets=[]
            for mask in range(1,1<<n):
                c=[i for i in range(n) if mask>>i&1];edges=sum(v in c for u in c for v in g[u])//2
                if edges==len(c)-1 and sum(a[i] for i in c)%2==0 and max(d[u][v] for u in c for v in c)<=k:sets.append('{'+','.join(str(i+1) for i in c)+'}')
            fact=', '.join(sets) or '∅';u=f'Barcha mos tanlangan to‘plamlar: {fact}. Boshqa tanlovlar kamida bitta talabni buzadi.';e=f'The qualifying vertex sets are {fact}. Every other choice violates at least one requirement.'
        elif num==928:
            choices=[]
            for mask in range(1<<n):
                if all(mask>>u&1 or any(mask>>v&1 for v in g[u]) for u in range(n)):choices.append((sum(a[u] for u in range(n) if mask>>u&1),[u+1 for u in range(n) if mask>>u&1]))
            cost,c=min(choices);u=f'Kuzatuvchilarni {c} cho‘qqilariga qo‘yish barcha cho‘qqilarni qoplaydi va {cost} turadi; arzonroq to‘liq qoplash yo‘q.';e=f'Watchers at vertices {c} cover the whole tree for cost {cost}; no cheaper covering exists.'
        elif num==929:
            edges=set()
            for path in paths(g,0):
                if a[path[-1]]:edges.update(tuple(sorted((u+1,v+1))) for u,v in zip(path,path[1:]))
            u=f'Kerakli qirralar: {sorted(edges)}. Har biri borish va qaytishda yuriladi: 2·{len(edges)}={out}.';e=f'The needed edges are {sorted(edges)}. Each is traversed out and back, for 2·{len(edges)}={out}.'
        elif num==930:
            pairs=[(s+1,path[-1]+1) for s in range(n) for path in paths(g,s) if path[-1]>=s and functools.reduce(int.__xor__,[a[u] for u in path],0)==0]
            u=f'XOR qiymati nol bo‘lgan yo‘llar uchlari: {pairs}. Bir cho‘qqili yo‘l (u,u) bilan ko‘rsatilgan.';e=f'The zero-XOR paths have endpoints {pairs}. A singleton path is written (u,u).'
        elif num==931:
            vals=[math.gcd(*[a[u] for u in next(path for path in paths(g,0) if path[-1]==v)]) for v in range(n)]
            u=f'1 dan {n} gacha cho‘qqilarning ildiz yo‘llari EKUB qiymatlari {vals}; yig‘indi {out}.';e=f'Root-path gcd values for vertices 1 through {n} are {vals}, summing to {out}.'
        elif num==932:
            pairs=[(u+1,v+1) for u in range(n) for v in range(u+1,n) if len(g[u])<=1 and len(g[v])<=1 and a[u]==a[v] and d[u][v]%2==0]
            u=f'Barcha mos barg juftlari: {pairs}. Har birida ranglar teng va yo‘l uzunligi juft.';e=f'The qualifying leaf pairs are {pairs}. Each has equal colours and even path length.'
        elif num==933:
            path=max((path for s in range(n) for path in paths(g,s) if len({a[u] for u in path})==1),key=len);w=[u+1 for u in path]
            u=f'Eng uzun mos yo‘llardan biri {w}; unda {len(path)-1} ta qirra bor va barcha ranglar {a[path[0]]}.';e=f'One longest valid path is {w}, with {len(path)-1} edges and colour {a[path[0]]} throughout.'
        else:
            marks=[v for v in range(n) if a[v]];r,centre=min((max([0]+[d[u][v] for v in marks]),u) for u in range(n));u=f'Belgilangan cho‘qqilar {[v+1 for v in marks]}. {centre+1} markaz uchun eng uzoq belgi masofasi {r}; kichikroq radius yetmaydi.';e=f'Marked vertices are {[v+1 for v in marks]}. Centre {centre+1} has maximum marked distance {r}; no smaller radius suffices.'
        uz.append(u);en.append(e)
    p['sampleNotesUz']=uz;p['sampleNotesEn']=en
p=P[-1];u=[];e=[]
for t,expected in zip(p['sampleInputs'],p['expect']):
    v=ints(t);n=v[0];w=[v[1+i*n:1+(i+1)*n] for i in range(n)];opts=[]
    def go(left,edges,cost):
        if not left:opts.append((cost,edges));return
        x=left[0];go(left[1:],edges,cost)
        for y in left[1:]:
            if all(not(x<a<y<b or a<x<b<y) for a,b in edges):go([z for z in left[1:] if z!=y],edges+[(x,y)],cost+w[x][y])
    go(list(range(n)),[],0);cost,edges=max(opts);pairs=[(x+1,y+1) for x,y in edges];weights=[w[x][y] for x,y in edges]
    u.append(f'{pairs} juftlarini tanlash mumkin. Vatarlar kesishmaydi, vaznlar {weights}, yig‘indi {cost}; boshqa mos tanlov ko‘proq bermaydi.')
    e.append(f'Choose pairs {pairs}. Their chords do not cross; weights {weights} sum to {cost}, and no valid choice scores more.')
p['sampleNotesUz']=u;p['sampleNotesEn']=e
assert all(not any('applying the conditions' in n for n in p['sampleNotesEn']) for p in P)

# Kirchhoff's method is needed at the full bound; Cayley's formula and trees
# provide independent large-case totals, rather than another determinant.
p=by['graph-spanning-tree-count-mod'];p['constraintList'][0]='1 ≤ n ≤ 100';p['constraintListUz'][0]='1 ≤ n ≤ 100'
checkcase(p['judge'],graphcase(100,[(i,i+1) for i in range(1,100)]),1)
checkcase(p['judge'],graphcase(100,[(i,i+1) for i in range(1,100)]+[(1,100)]),100)
checkcase(p['judge'],graphcase(100,list(itertools.combinations(range(1,101),2))),pow(100,98,MOD))
# File generation is reproducible from the fixed seed. Defaults to this script's
# directory; --output-dir lets an editor review regenerated sources elsewhere.
import argparse
parser=argparse.ArgumentParser(description='Regenerate the 100 problems 885–984 and their independent answer oracles.')
parser.add_argument('--output-dir',type=pathlib.Path,default=pathlib.Path(__file__).resolve().parent)
args=parser.parse_args();args.output_dir.mkdir(parents=True,exist_ok=True)
# Files are emitted as ordinary ES modules; answer-key oracles remain authoring-only.
for i in range(0,100,10):
    out=args.output_dir/f'batch-{885+i}.mjs'
    out.write_text('// 10 original AlgoYo‘l tasks. oracleOutputs were independently computed in Python.\nexport default '+json.dumps(P[i:i+10],ensure_ascii=False,indent=2)+';\n')
print('Authored',len(P),'problems; IDs',P[0]['id'],'through',P[-1]['id'],flush=True)
