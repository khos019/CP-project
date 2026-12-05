"""Original bilingual AlgoYo‘l tasks 985–1084, with independent Python oracles.

Seed: 20261205. Regeneration does not modify the application bank.
Every sample and small/random test is evaluated here before C++ verification;
large closed-form cases additionally check boundaries and 64-bit totals.
"""
import json,random,math,itertools,collections,functools,pathlib
R=random.Random(20261205); P=[]
ARR='int n;cin>>n;vector<long long>a(n);for(auto &x:a)cin>>x;'
OUT='cout<<ans<<"\\n";'
def add(slug,uz,en,topic,rating,descuz,descen,io_uz,io_en,cons,sol,mutation,cases,oracle,notes=None):
    print('authoring',985+len(P),slug,flush=True); num=985+len(P); pref='A' if rating<1200 else 'B' if rating<1800 else 'C'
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

def strparam(ss,k):return f'{ss} {k}\n'

def ar(t):return ints(t)[1:]

def arrtask(slug,uz,en,topic,rating,du,de,body,mutation,oracle,samples,lo=-5,hi=9,limit=200,cons=None):
    add(slug,uz,en,topic,rating,'n ta butun sondan iborat a massivi berilgan. '+du+' Pozitsiyalar 1 dan n gacha sanaladi. Bo‘lak tanlansa, uning barcha elementlari yonma-yon olinadi; bo‘sh bo‘lak hisobga kirmaydi.',
        'You are given an array a of n integers. '+de+' Positions are numbered from 1 through n. Whenever a subarray is chosen, its elements must occupy consecutive positions, and the empty subarray is excluded.',AIOUZ,AIOEN,cons or ['1 ≤ n ≤ '+str(limit),f'{lo} ≤ a_i ≤ {hi}'],ARR+body+OUT,mutation,arrs(samples,lo,hi,limit),oracle)

def arrkcase(a,k):return f'{len(a)} {k}\n'+ ' '.join(map(str,a))+'\n'

def arrk(t):v=ints(t);return v[2:],v[1]

def arrktask(slug,uz,en,rating,du,de,body,mutation,oracle,samples,lo=-5,hi=9,limit=150,klo=0,khi=15):
    cs=[arrkcase(a,k) for a,k in samples+[( [lo],klo),([hi],khi),([lo]*8,klo),([hi]*8,khi)]+[([R.randint(lo,hi) for _ in range(R.randint(1,15))],R.randint(klo,khi)) for _ in range(24)]+[([R.randint(lo,hi) for _ in range(limit)],R.randint(klo,khi))]]
    add(slug,uz,en,'data-structures',rating,'n ta butun sonli a massivi va k soni berilgan. '+du+' Indekslar 1 dan boshlanadi; uzluksiz bo‘lak bo‘sh bo‘lmaydi va uning ichidagi elementlar dastlabki tartibida qoladi.',
'An array a of n integers and an integer k are given. '+de+' Indices are one-based. Any contiguous subarray mentioned here is nonempty and preserves the original order of its elements.',
'Birinchi qatorda n va k, ikkinchi qatorda n ta a_i beriladi.','The first line contains n and k; the second contains the n array entries.',[f'1 ≤ n ≤ {limit}',f'{lo} ≤ a_i ≤ {hi}',f'{klo} ≤ k ≤ {khi}'],
'int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto &x:a)cin>>x;'+body+OUT,mutation,cs,oracle)

AIOUZ="Birinchi qatorda n, ikkinchi qatorda n ta butun son beriladi."
AIOEN="The first line contains n; the second contains n array entries."
# 985–994: number theory and arithmetic, original bilingual statements.
arrtask('math-best-gcd-after-one-deletion','Bitta sonni o‘chirib EKUB','GCD after deleting one entry','math',1200,
'Aynan bitta elementni o‘chirib tashlang. Qolgan barcha elementlarning eng katta umumiy bo‘luvchisini imkon qadar katta qiling. Qiymatlar musbat; ikki elementli massivda javob sifatida qolgan yagona element olinadi. Qaysi pozitsiya o‘chirilishi emas, eng katta EKUB qiymati chiqariladi.',
'Delete exactly one entry and maximize the greatest common divisor of all remaining entries. Values are positive. With two entries, the gcd after deletion is the single remaining value. Output the maximum gcd, rather than the deleted position.',
r'''long long ans=0;for(int ban=0;ban<n;++ban){long long v=0;for(int i=0;i<n;++i)if(i!=ban)v=gcd(v,a[i]);ans=max(ans,v);}''',('i!=ban','i==ban','Keeps only the deleted value instead of all remaining values.'),lambda t:max([functools.reduce(math.gcd,ar(t)[:i]+ar(t)[i+1:],0) for i in range(len(ar(t)))],default=0),[[12,15,18],[8,9]],1,100,200,cons=['2 ≤ n ≤ 200','1 ≤ a_i ≤ 100'])
p=P[-1];pairs=[(s,e) for s,e in zip(p['testInputs'],p['oracleOutputs']) if ints(s)[0]>=2];p['testInputs']=[s for s,e in pairs];p['oracleOutputs']=[e for s,e in pairs]
p['sampleNotesUz']=['15 ni o‘chirsak EKUB(12,18)=6; boshqa tanlovlar 3 beradi.','8 ni o‘chirish 9 ni qoldiradi, 9 ni o‘chirish esa 8 ni; eng kattasi 9.'];p['sampleNotesEn']=['Delete 15 to obtain gcd(12,18)=6; the other choices give three.','Deleting eight leaves nine, whereas deleting nine leaves eight; choose nine.']
def scalar(slug,uz,en,rating,du,de,cons,body,mut,cases,oracle,notes,io_uz='Yagona qatorda masalada ko‘rsatilgan parametrlar beriladi.',io_en='The only line contains the parameters in the order specified.'):
 add(slug,uz,en,'math',rating,du,de,io_uz,io_en,cons,body+OUT,mut,cases,oracle,notes)
def kthdiv(t):
 n,k=ints(t);d=sorted({x for i in range(1,math.isqrt(n)+1) if n%i==0 for x in [i,n//i]});return d[k-1] if k<=len(d) else -1
scalar('math-kth-positive-divisor','k-o‘rindagi bo‘luvchi','The k-th positive divisor',1100,
'Musbat n va k sonlari berilgan. n ning barcha musbat bo‘luvchilarini o‘sish tartibida bir martadan joylashtiring. 1 dan sanalgan k-o‘rindagi bo‘luvchini chiqaring yoki bo‘luvchilar soni k dan kam bo‘lsa -1 chiqaring. Bo‘luvchi n ni qoldiqsiz bo‘ladi; 1 va n ham ro‘yxatga kiradi. Mukammal kvadratning kvadrat ildizi bir martagina sanaladi.',
'Given positive integers n and k, list all positive divisors of n in increasing order without repetition. Output the divisor in one-based position k, or -1 if the list contains fewer than k entries. A divisor divides n without remainder. Both one and n belong to the list, and the square root of a perfect square is listed only once.',
['1 ≤ n ≤ 10^12','1 ≤ k ≤ 10^6'],r'''long long n,k;cin>>n>>k;vector<long long>d;for(long long x=1;x*x<=n;++x)if(n%x==0){d.push_back(x);if(x*x!=n)d.push_back(n/x);}sort(d.begin(),d.end());long long ans=k<=(long long)d.size()?d[k-1]:-1;''',('if(x*x!=n)','if(true)','Counts the square-root divisor twice.'),[f'{n} {k}\n' for n,k in [(12,3),(9,3),(1,1),(1,2),(1000000000000,100)]+[(R.randint(1,10000),R.randint(1,20)) for _ in range(24)]],kthdiv,[('12 ning bo‘luvchilari 1,2,3,4,6,12; uchinchisi 3.','The divisors of twelve are 1,2,3,4,6,12; the third is three.'),('9 ning bo‘luvchilari 1,3,9; 3 ikki marta olinmaydi.','Nine has divisors 1,3,9; the divisor three is not repeated.')],io_uz='Yagona qatorda n va k.',io_en='The only line contains n and k.')
def growgcd(t):
 a,b=ints(t)
 if abs(a-b)==1:return -1
 return next(x for x in range(100002) if math.gcd(a+x,b+x)>1)
scalar('math-equal-increment-for-common-factor','Bir xil qo‘shimcha bilan umumiy bo‘luvchi','A common factor after equal increments',1200,
'Musbat a va b sonlariga bir xil manfiy bo‘lmagan x sonini qo‘shish mumkin. Hosil bo‘lgan a+x va b+x sonlarining eng katta umumiy bo‘luvchisi 1 dan katta bo‘lsin. Eng kichik shunday x ni toping yoki umuman mavjud bo‘lmasa -1 chiqaring. Qo‘shimcha ikkala songa ham aynan teng bo‘lishi kerak; x=0 ham ruxsat etilgan.',
'Add the same nonnegative integer x to the positive integers a and b. Require the greatest common divisor of a+x and b+x to be greater than one. Find the smallest such x, or output -1 if none exists. The two increments must be identical, and choosing x=0 is permitted when the original numbers already meet the condition.',
['1 ≤ a, b ≤ 100000'],r'''int a,b;cin>>a>>b;long long ans=-1;if(abs(a-b)!=1)for(int x=0;x<=100001;++x)if(gcd(a+x,b+x)>1){ans=x;break;}''',('int x=0','int x=1','Forbids an already valid pair.'),[f'{a} {b}\n' for a,b in [(4,7),(6,9),(1,1),(2,3),(100000,100000)]+[(R.randint(1,1000),R.randint(1,1000)) for _ in range(24)]],growgcd,[('x=2 da 6 va 9 hosil bo‘ladi, EKUB 3; x=0 va 1 mos emas.','At x=2 the numbers become six and nine, with gcd three; zero and one do not qualify.'),('6 va 9 ning EKUB qiymati 3, shuning uchun x=0 yetarli.','Six and nine already have gcd three, so x=0 suffices.')],io_uz='Yagona qatorda a va b.',io_en='The only line contains a and b.')
def nonsquare(t):
 n=int(t);x=0
 for _ in range(n):
  x+=1
  while math.isqrt(x)**2==x:x+=1
 return x
scalar('bs-kth-positive-nonsquare','Kvadrat bo‘lmagan k-son','The k-th positive non-square',1300,
'Musbat butun sonlar orasidan mukammal kvadratlarni olib tashlang va qolganlarini o‘sish tartibida joylashtiring. Berilgan k uchun 1 dan sanalgan k-o‘rindagi sonni chiqaring. Mukammal kvadrat biror butun sonning kvadratiga teng sondir, shuning uchun 1 ham olib tashlanadi. Qolgan ro‘yxatda har bir musbat son ko‘pi bilan bir marta qatnashadi.',
'Remove perfect squares from the positive integers and keep the remaining values in increasing order. Output the k-th remaining value using one-based positions. A perfect square is the square of an integer, so one is removed too. Every positive integer appears at most once in the remaining sequence, and zero is never included.',
['1 ≤ k ≤ 100000'],r'''long long k;cin>>k;long long l=1,r=2*k+2;while(l<r){long long m=(l+r)/2,q=sqrt((long double)m);while((q+1)*(q+1)<=m)++q;while(q*q>m)--q;if(m-q>=k)r=m;else l=m+1;}long long ans=l;''',('m-q>=k','m-q>k','Uses the next rank rather than the requested rank.'),[str(x)+'\n' for x in [1,4,8,100000]+[R.randint(1,2000) for _ in range(25)]],nonsquare,[('Birinchi musbat son 1 kvadrat, keyingi 2 esa kvadrat emas.','One is a square; the first remaining positive integer is two.'),('Ketma-ketlik 2,3,5,6 bilan boshlanadi; to‘rtinchi son 6.','The sequence starts 2,3,5,6, so its fourth entry is six.')],io_uz='Yagona qatorda k.',io_en='The only line contains k.')
scalar('math-equal-two-remainders-count','Ikki bo‘lishdagi bir xil qoldiq','Equal remainders in two divisions',1300,
'n, a va b musbat sonlari berilgan. 1 ≤ x ≤ n oraliqdagi x ni a ga va b ga bo‘lganda bir xil qoldiq qoladigan sonlar miqdorini toping. Qoldiq har doim 0 dan bo‘luvchidan bir kichik songacha olinadi. Ikkala chegara ham oraliqqa kiradi; x=0 hisoblanmaydi. a va b teng bo‘lishi ham mumkin.',
'Given positive integers n, a and b, count integers x in the inclusive range 1≤x≤n that leave equal remainders when divided by a and by b. Each remainder is the usual nonnegative one smaller than its divisor. Zero itself is outside the counted range. The divisors are allowed to be equal.',
['1 ≤ n ≤ 100000','1 ≤ a, b ≤ 200'],r'''long long n,a,b;cin>>n>>a>>b;long long ans=0;for(long long x=1;x<=n;++x)ans+=(x%a==x%b);''',('x=1','x=0','Incorrectly includes zero.'),[f'{n} {a} {b}\n' for n,a,b in [(10,2,3),(7,4,4),(1,1,2),(100000,199,200)]+[(R.randint(1,2000),R.randint(1,30),R.randint(1,30)) for _ in range(25)]],lambda t:sum(x%a==x%b for n,a,b in [ints(t)] for x in range(1,n+1)),[('Mos sonlar 1,6,7; 0 oraliqqa kirmaydi.','The qualifying values are 1,6,7; zero is outside the range.'),('Bo‘luvchilar teng, 1 dan 7 gacha barcha sonlarning qoldiqlari teng.','Equal divisors give equal remainders for all seven values.')],io_uz='Yagona qatorda n, a va b.',io_en='The only line contains n, a and b.')
def goodbase(t):
 n=int(t)
 for b in range(2,n):
  v=n;digits=[]
  while v:digits.append(v%b);v//=b
  if len(digits)>=2 and set(digits)=={1}:return b
scalar('math-smallest-all-ones-base','Faqat birlardan iborat sanoq asosi','A base containing only ones',1400,
'n sonini shunday butun b sanoq asosida yozingki, uning yozuvida faqat 1 raqamlari bo‘lsin va kamida ikkita raqam qatnashsin. Eng kichik b ni toping, bunda b ≥ 2. Sanoq asosi butun bo‘lishi shart; yozuv boshida ortiqcha nollar yo‘q. n kamida 3 bo‘lgani uchun b=n−1 asosidagi 11 yozuvi doim ruxsat etilgan nomzod bo‘ladi.',
'Write the integer n in an integer base b≥2 so that its representation contains only digit one and has at least two digits. Find the smallest possible base. The representation has no leading zeroes. Since n is at least three, the representation 11 in base n−1 always provides a valid candidate, so an answer exists.',
['3 ≤ n ≤ 1000000'],r'''long long n;cin>>n;long long ans=n-1;for(long long b=2;b<n;++b){long long v=n;bool ok=true;int len=0;while(v){if(v%b!=1)ok=false;v/=b;++len;}if(ok&&len>=2){ans=b;break;}}''',('v%b!=1','v%b>1','Incorrectly allows zero digits.'),[str(x)+'\n' for x in [13,31,3,4,8,1000000]+[R.randint(3,2000) for _ in range(20)]],goodbase,[('13 ning 3 asosidagi yozuvi 111; 2 asosida esa 1101 bo‘lib mos emas.','Thirteen is 111 in base three, while its base-two representation 1101 is invalid.'),('31 ning 2 asosidagi yozuvi 11111 va bundan kichik ruxsat etilgan asos yo‘q.','Thirty-one is 11111 in base two, the smallest permitted base.')],io_uz='Yagona qatorda n.',io_en='The only line contains n.')
arrtask('math-sum-pairwise-gcds','Juftliklar EKUB yig‘indisi','The sum of pairwise GCDs','math',1100,
'Har bir turli pozitsiyalar jufti i<j uchun a_i va a_j ning eng katta umumiy bo‘luvchisini hisoblang. Barcha shu qiymatlar yig‘indisini chiqaring. Bir xil qiymatlar turli pozitsiyalarda joylashgan bo‘lsa, ular ham alohida tanlovlardir. Bitta elementli massivda juftlik yo‘q va javob 0.',
'For every pair of positions i<j, take the greatest common divisor of a_i and a_j, and sum all those values. Equal entries at different positions still represent separate choices. Each unordered pair contributes exactly once. An array containing one entry has no pair and therefore has answer zero.',
r'''long long ans=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)ans+=gcd(a[i],a[j]);''',('j=i+1','j=i','Includes a position paired with itself.'),lambda t:sum(math.gcd(x,y) for x,y in itertools.combinations(ar(t),2)),[[6,10,15],[7,7]],1,100,200)
P[-1]['sampleNotesUz']=['EKUB qiymatlari 2,3,5; yig‘indisi 10.','Yagona juftlikning EKUB qiymati 7, faqat bir marta sanaladi.'];P[-1]['sampleNotesEn']=['The three gcd values are two,three,five, summing to ten.','The sole pair has gcd seven and is counted once.']
def prime(v):return v>=2 and all(v%d for d in range(2,math.isqrt(v)+1))
scalar('math-count-three-divisor-integers','Uchta bo‘luvchili sonlar','Integers with three divisors',1300,
'1 dan N gacha bo‘lgan musbat butun sonlar orasida aynan uchta har xil musbat bo‘luvchiga ega bo‘lganlarini sanang. Bo‘luvchilar orasida 1 va sonning o‘zi ham hisoblanadi. Sonning har xil ko‘paytuvchilarga ajratilishi yangi bo‘luvchi deb olinmaydi. N ning o‘zi shartni bajarsa hisobga kiradi; mos son yo‘q bo‘lsa 0 chiqaring.',
'Count positive integers from one through N that have exactly three distinct positive divisors. One and the number itself are included among the divisors. Different factorizations do not create extra divisors. The upper endpoint N is included when it qualifies, and the required answer is zero if the range contains no qualifying integer.',
['1 ≤ N ≤ 10^9'],r'''long long N;cin>>N;int q=sqrt((long double)N);vector<bool>p(q+1,true);if(q>=0)p[0]=false;if(q>=1)p[1]=false;for(int i=2;i*i<=q;++i)if(p[i])for(int j=i*i;j<=q;j+=i)p[j]=false;long long ans=0;for(int i=2;i<=q;++i)ans+=p[i];''',('for(int i=2;i<=q;++i)ans','for(int i=2;i<q;++i)ans','Omits a qualifying perfect-square endpoint.'),[str(x)+'\n' for x in [10,4,1,9,25,1000000000]+[R.randint(1,10000) for _ in range(25)]],lambda t:sum(prime(x) for x in range(2,math.isqrt(int(t))+1)),[('1…10 ichida faqat 4 va 9 mos; ularning bo‘luvchilari {1,2,4} va {1,3,9}.','Only four and nine qualify, with divisor sets {1,2,4} and {1,3,9}.'),('4 ning bo‘luvchilari 1,2,4 bo‘lib, u oraliqqa kiradi.','Four has divisors one,two,four and is included at the endpoint.')],io_uz='Yagona qatorda N.',io_en='The only line contains N.')
def factorialpower(t):
 n,k=ints(t);f=math.factorial(n);c=0
 while f%k==0:f//=k;c+=1
 return c
scalar('math-factorial-divisibility-exponent','Faktorialdagi k darajasi','The exponent of k in a factorial',1500,
'n va k berilgan. k^e soni n! ni qoldiqsiz bo‘ladigan eng katta manfiy bo‘lmagan e ni toping. n! — 1 dan n gacha sonlar ko‘paytmasi, 0! esa 1. k tub bo‘lishi shart emas. Agar k ning o‘zi n! ni bo‘lmasa, javob 0. Natijani modul olmasdan, oddiy butun son sifatida chiqaring; k kamida 2.',
'Find the greatest nonnegative integer e such that k^e divides n! without remainder. Here n! is the product from one through n, with 0! defined as one. The base k need not be prime. If k itself does not divide n!, the answer is zero. Output the exact exponent without taking a modulus; k is at least two.',
['0 ≤ n ≤ 1000','2 ≤ k ≤ 1000000'],r'''long long n,k;cin>>n>>k;long long ans=LLONG_MAX;for(long long p=2;p*p<=k;++p)if(k%p==0){int c=0;while(k%p==0){k/=p;++c;}long long v=0,x=n;while(x){x/=p;v+=x;}ans=min(ans,v/c);}if(k>1){long long v=0,x=n;while(x){x/=k;v+=x;}ans=min(ans,v);}''',('v/c','v','Forgets the multiplicity of a prime factor of k.'),[f'{n} {k}\n' for n,k in [(10,12),(5,4),(0,2),(1,2),(1000,999983),(1000,64)]+[(R.randint(0,80),R.randint(2,100)) for _ in range(25)]],factorialpower,[('10! da 2 ko‘paytuvchisi 8 marta, 3 esa 4 marta; 12^4 bo‘linadi, 12^5 bo‘linmaydi.','10! contains eight factors of two and four of three, so 12^4 divides it but 12^5 does not.'),('5!=120 soni 4 ga bo‘linadi, 16 ga bo‘linmaydi; e=1.','5!=120 is divisible by four but not sixteen, so e=1.')],io_uz='Yagona qatorda n va k.',io_en='The only line contains n and k.')
scalar('math-sum-lcm-with-n','EKUK qiymatlari yig‘indisi','Summing LCM with n',1200,
'Har bir 1 ≤ i ≤ n uchun i va n ning eng kichik umumiy karralisini oling. Hosil bo‘lgan n ta son yig‘indisini toping. Eng kichik umumiy karrali ikkala songa ham bo‘linadigan eng kichik musbat sondir. Bir xil natija turli i lar uchun chiqsa, har biri yig‘indiga alohida qo‘shiladi. i=n holati ham kiradi va javob modul olinmay chiqariladi.',
'For each i from one through n inclusive, take the least common multiple of i and n. Sum these n values. The least common multiple is the smallest positive integer divisible by both arguments. Equal results produced at different indices each contribute to the total. Include i=n and output the exact sum without a modulus.',
['1 ≤ n ≤ 100000'],r'''int n;cin>>n;long long ans=0;for(int i=1;i<=n;++i)ans+=1LL*i/gcd(i,n)*n;''',('i<=n','i<n','Omits the final lcm(n,n).'),[str(x)+'\n' for x in [4,1,6,100000]+[R.randint(1,1000) for _ in range(25)]],lambda t:sum(math.lcm(i,int(t)) for i in range(1,int(t)+1)),[('EKUK(1,4), EKUK(2,4), EKUK(3,4), EKUK(4,4) qiymatlari 4,4,12,4; yig‘indi 24.','The lcm values with four are 4,4,12,4, summing to 24.'),('Yagona i=1 uchun EKUK(1,1)=1.','Only i=1 is included, with lcm(1,1)=1.')],io_uz='Yagona qatorda n.',io_en='The only line contains n.')
# 995–1004: strings, transformations and ordering.
def strtask(slug,uz,en,rating,du,de,body,mut,cases,oracle,notes,cons=None,io_uz='Yagona qatorda s satri.',io_en='The only line contains the string s.'):
 add(slug,uz,en,'strings',rating,du,de,io_uz,io_en,cons or ['1 ≤ |s| ≤ 200','s ∈ {a, b, c}*'],body,mut,cases,oracle,notes)
def nice(t):
 s=t.strip();return max([0]+[j-i for i in range(len(s)) for j in range(i+1,len(s)+1) if all(c.swapcase() in s[i:j] for c in s[i:j])])
strtask('str-longest-case-paired-substring','Har bir harfning ikkala ko‘rinishi','Both cases of every letter',1300,
'Kichik va katta lotin harflaridan iborat s satri berilgan. Bo‘lakda uchraydigan har bir harfning kichik va katta ko‘rinishi ham o‘sha bo‘lakda kamida bir martadan bo‘lsa, bo‘lak mos deyiladi. Eng uzun mos uzluksiz bo‘lakning uzunligini chiqaring. Umuman uchramaydigan harflar uchun talab qo‘yilmaydi; mos bo‘sh bo‘lmagan bo‘lak yo‘q bo‘lsa, 0 chiqaring.',
'A substring is valid when every letter appearing in it appears in both lowercase and uppercase within that same substring. Find the greatest length of a valid contiguous substring of the mixed-case Latin string s. Letters absent from a substring impose no condition. Output zero if no nonempty substring meets the requirement.',
r'''string s;cin>>s;long long ans=0;for(int l=0;l<(int)s.size();++l){int lo=0,hi=0;for(int r=l;r<(int)s.size();++r){char c=s[r];if(c>='a'&&c<='z')lo|=1<<(c-'a');else hi|=1<<(c-'A');if(lo==hi)ans=max(ans,1LL*(r-l+1));}}'''+OUT,('lo==hi','(lo&hi)!=0','Accepts one paired letter while ignoring other unpaired letters.'),stringcases(['YazaAay','Bb'],'aAbBcC',100),nice,[('aAa bo‘lagi uzunligi 3; unda a va A bor, boshqa harf yo‘q.','The substring aAa has length three and contains both cases of its only letter.'),('Bb ning ikkala belgisi ham bir harfning turli ko‘rinishlari; butun satr mos.','Both characters of Bb are the two cases of one letter, so the whole string qualifies.')],cons=['1 ≤ |s| ≤ 100','s ∈ {a, …, z, A, …, Z}*'])
def abcinsert(t):
 s=t.strip()
 for k in range(1,len(s)+1):
  it=iter('abc'*k)
  if all(any(x==c for x in it) for c in s):return 3*k-len(s)
strtask('str-insert-to-abc-repetitions','ABC takrorlariga to‘ldiring','Insert into repeated abc blocks',1200,
'Faqat a, b, c harflaridan iborat s satriga istalgan joydan yangi harflar qo‘shish mumkin. Mavjud harflarni o‘chirish yoki tartibini almashtirish taqiqlanadi. Yakuniy satr abc blokining bir yoki undan ko‘p ketma-ket takroridan iborat bo‘lsin. Eng kam nechta harf qo‘shish kerakligini toping. Yakuniy uzunlik uchga karrali bo‘lishi va birorta tugallanmagan blok qolmasligi kerak.',
'Insert letters anywhere in a string s over a,b,c without deleting or reordering existing characters. The final string must be one or more consecutive copies of the block abc. Find the minimum number of inserted letters. Every block must be complete: the final string cannot end partway through an abc block.',
r'''string s;cin>>s;int pos=0,ans=0;string p="abc";for(char c:s){while(p[pos%3]!=c){pos++;ans++;}pos++;}while(pos%3){pos++;ans++;}cout<<ans<<'\n';''',('while(pos%3)','while(false)','Forgets to finish the last block.'),stringcases(['b','aaa'],'abc',200),abcinsert,[('b ning oldiga a, oxiriga c qo‘shilsa abc hosil bo‘ladi: 2 harf.','Insert a before b and c after it to obtain abc, using two insertions.'),('Uchta a uchta alohida abc blokini talab qiladi; jami 6 harf qo‘shiladi.','The three letters a require three abc blocks, so six letters must be inserted.')])
def rotatedflips(t):
 s=t.strip();n=len(s);return min(sum(c!=str((i+start)%2) for i,c in enumerate(s[r:]+s[:r])) for r in range(n) for start in [0,1])
strtask('str-rotate-and-flip-to-alternate','Aylantirib, keyin bitlarni almashtiring','Rotate before alternating flips',1400,
'Ikkilik s satrini istalgan miqdor chapga siklik aylantirish bepul. So‘ng istalgan pozitsiyadagi bitni 0 dan 1 ga yoki 1 dan 0 ga almashtirish mumkin, har biri bitta amal turadi. Yonma-yon belgilar har xil bo‘lishi uchun eng kam pulli amallar sonini toping. Aylantirishdan keyin satr oddiy qator sifatida qaraladi: birinchi va oxirgi belgilar qo‘shni emas.',
'You may cyclically rotate a binary string s to the left by any amount for free. Then flipping a bit in any position costs one operation. Minimize the number of flips needed to make every pair of neighbouring characters different. After rotation, treat the string as an ordinary line: its first and last characters are not neighbours.',
r'''string s;cin>>s;int n=s.size();long long ans=n;for(int r=0;r<n;++r)for(int start=0;start<2;++start){int c=0;for(int i=0;i<n;++i)c+=(s[(i+r)%n]-48!=(i+start)%2);ans=min(ans,1LL*c);}'''+OUT,('r<n','r<1','Does not consider nonzero rotations.'),stringcases(['001','111'],'01',200),rotatedflips,[('Bir marta chapga aylantirish 010 beradi; bitlarni o‘zgartirish shart emas.','One left rotation gives 010, requiring no flips.'),('O‘rtadagi bitni 0 qilish orqali 101 olinadi; bitta amal kifoya.','Flip the middle bit to obtain 101 in one operation.')],cons=['1 ≤ |s| ≤ 200','s ∈ {0, 1}*'])
def runbalanced(t):
 s=t.strip();ans=0
 for i in range(len(s)):
  for j in range(i+2,len(s)+1,2):
   a=s[i:j];m=len(a)//2
   if len(set(a[:m]))==len(set(a[m:]))==1 and a[0]!=a[m]:ans+=1
 return ans
strtask('str-two-uniform-equal-runs','Teng uzunlikdagi ikki bir xil bo‘lak','Two uniform runs of equal length',1300,
'Ikkilik s satridagi shunday uzluksiz bo‘laklarni sanangki, ular 0…01…1 yoki 1…10…0 ko‘rinishida bo‘lsin va ikkala qism uzunligi teng hamda musbat bo‘lsin. Har bir qism faqat bitta turdagi belgidan iborat. Bir xil matn turli pozitsiyalarda uchrasa, alohida sanaladi. Masalan, 0101 butunicha mos emas, chunki unda belgilar bir martadan ortiq almashadi.',
'Count contiguous substrings of s made of a positive run of one bit followed by an equally long run of the opposite bit. Thus only forms 0…01…1 and 1…10…0 qualify, with each part uniform and both part lengths equal. Equal texts at different positions count separately. The whole string 0101 does not qualify because it changes bit more than once.',
r'''string s;cin>>s;int last=0,cur=1;long long ans=0;for(int i=1;i<(int)s.size();++i)if(s[i]==s[i-1])cur++;else{ans+=min(last,cur);last=cur;cur=1;}ans+=min(last,cur);'''+OUT,('min(last,cur)','max(last,cur)','Uses the longer run rather than the shared available length.'),stringcases(['00110011','10101'],'01',200),runbalanced,[('Mos bo‘laklar uchta 01/10 jufti va uchta 0011/1100 uzunlikli bo‘lak: jami 6.','There are three qualifying length-two substrings and three qualifying length-four substrings, for six total.'),('Har bir yonma-yon juft mos, jami to‘rtta; uzunroq bo‘laklar bir necha marta almashadi.','Each of the four adjacent pairs qualifies; longer substrings change bit too often.')],cons=['1 ≤ |s| ≤ 200','s ∈ {0, 1}*'])
def superthree(t):
 ss=t.split()
 for n in range(max(map(len,ss)),sum(map(len,ss))+1):
  for w in itertools.product('ab',repeat=n):
   z=''.join(w)
   if all(x in z for x in ss):return n
cs=['ab\nba\naa\n','a\na\na\n','aba\nbab\nb\n']
cs+=['\n'.join(''.join(R.choice('ab') for _ in range(R.randint(1,4))) for _ in range(3))+'\n' for _ in range(22)]
strtask('str-shortest-superstring-of-three','Uch satrni o‘z ichiga olgan yozuv','Containing three strings',1600,
'Uchta bo‘sh bo‘lmagan a, b, c satrlari berilgan. Ularning har biri uzluksiz bo‘lak sifatida qatnashadigan eng qisqa satrning uzunligini toping. Satrlar bir-biriga ustma-ust tushishi, hatto biri boshqasining ichida bo‘lishi mumkin. Qaysi eng qisqa matn tanlangani emas, faqat uzunligi chiqariladi. Berilgan satrlar bir xil bo‘lishi ham mumkin.',
'Find the smallest length of a string containing each of the three given nonempty strings a,b,c as a contiguous substring. Their occurrences may overlap, and one input may already be contained in another. Output only the minimum length, so several different optimal texts cause no ambiguity. Input strings are allowed to be identical.',
r'''vector<string>s(3);for(auto&x:s)cin>>x;vector<int>p{0,1,2};long long ans=1000000;do{string t;for(int i:p){string u=s[i];if(t.find(u)!=string::npos)continue;int k=min(t.size(),u.size());while(k&&t.substr(t.size()-k)!=u.substr(0,k))k--;t+=u.substr(k);}ans=min(ans,(long long)t.size());}while(next_permutation(p.begin(),p.end()));'''+OUT,('if(t.find(u)!=string::npos)continue;','if(false)continue;','Does not recognize a string already contained in the current text.'),cs,superthree,[('abaa uchala ab, ba va aa satrlarini saqlaydi; uzunligi 3 bo‘lgan matn ularning hammasini sig‘dirmaydi.','abaa contains ab,ba,aa, whereas no length-three text can contain all three.'),('Bitta a harfi uchala talabni ham bir vaqtda bajaradi.','A single a satisfies all three containment requirements.')],cons=['1 ≤ |a|, |b|, |c| ≤ 30','a, b, c ∈ {a, b}*'],io_uz='Uchta qatorning har birida bittadan satr: a, b, c.',io_en='Three lines contain a,b,c respectively.')
def removal_score(t):
 s,x,y=t.split();x=int(x);y=int(y)
 @functools.lru_cache(None)
 def f(s):return max([0]+[(x if s[i:i+2]=='ab' else y)+f(s[:i]+s[i+2:]) for i in range(len(s)-1) if s[i:i+2] in ['ab','ba']])
 return f(s)
cs=[f'{s} {x} {y}\n' for s,x,y in [('abba',4,5),('aaaa',7,3),('baba',2,8),('ab',9,1)]+[(''.join(R.choice('abc') for _ in range(R.randint(1,14))),R.randint(1,10),R.randint(1,10)) for _ in range(25)]]
strtask('greedy-removing-ab-ba-for-points','Juftlarni o‘chirib ball yig‘ing','Earn points by removing pairs',1600,
's satridan ab bo‘lagini o‘chirish x ball, ba bo‘lagini o‘chirish y ball beradi. Har bir o‘chirishda uning ikki qo‘shnisi yaqinlashadi va yangi mos juft hosil bo‘lishi mumkin. Amallarni istalgan tartibda takrorlang yoki istalgan vaqtda to‘xtang. Eng ko‘p jami ballni toping. Boshqa juftlarni o‘chirishga ruxsat yo‘q; c harfi hech qachon o‘chirilmaydi.',
'Removing a contiguous ab from s earns x points, and removing ba earns y points. The remaining parts join after deletion, possibly creating new removable pairs. Repeat operations in any order and stop whenever you wish. Maximize total points. No other pair may be removed; in particular c characters always remain.',
r'''string s;long long x,y;cin>>s>>x>>y;long long ans=0;auto take=[&](char a,char b,long long score){string st;for(char c:s){if(c==b&&!st.empty()&&st.back()==a){st.pop_back();ans+=score;}else st+=c;}s=st;};if(x>=y){take('a','b',x);take('b','a',y);}else{take('b','a',y);take('a','b',x);}'''+OUT,('if(x>=y)','if(x<y)','Always gives priority to the cheaper pair.'),cs,removal_score,[('ab va ba ni bittadan o‘chirib 4+5=9 ball olish mumkin.','Remove one ab and one ba to earn 4+5=9 points.'),('Faqat a lar bor, o‘chiriladigan ab yoki ba juftligi yo‘q.','Only a’s are present, so neither removable pair occurs.')],cons=['1 ≤ |s| ≤ 100000','1 ≤ x, y ≤ 10^9','s ∈ {a, b, c}*'],io_uz='Yagona qatorda s, x va y.',io_en='The only line contains s,x,y.')
def circleones(t):
 s=t.strip();n=len(s);k=s.count('1');return min(sum(s[i]!='1' for i in [(r+j)%n for j in range(k)]) for r in range(n)) if k else 0
strtask('tp-arbitrary-swaps-group-ones-circle','Doiradagi birlarni birlashtiring','Group ones around a circle',1400,
'Ikkilik s satri doira bo‘ylab joylashgan, birinchi va oxirgi pozitsiyalar ham qo‘shni. Bir amalda istalgan ikkita pozitsiyaning belgilarini almashtirish mumkin; ularning qo‘shni bo‘lishi shart emas. Barcha 1 lar bitta uzluksiz doiraviy bo‘lakda turishi uchun eng kam amallar sonini toping. Birorta 1 yo‘q yoki faqat bitta bo‘lsa, javob 0.',
'A binary string is arranged on a circle, making its first and last positions neighbours. In one operation swap the characters in any two positions; adjacency is not required. Minimize swaps needed to put every one in a single contiguous circular block. If there are zero or one ones, the answer is zero.',
r'''string s;cin>>s;int n=s.size(),k=count(s.begin(),s.end(),'1');long long ans=k;for(int r=0;r<n;++r){int z=0;for(int j=0;j<k;++j)z+=s[(r+j)%n]=='0';ans=min(ans,1LL*z);}'''+OUT,('(r+j)%n','min(r+j,n-1)','Does not wrap around at the end of the circle.'),stringcases(['10001','10100'],'01',200),circleones,[('Ikki 1 doirada allaqachon qo‘shni: ular oxirgi va birinchi pozitsiyalarda turadi.','The two ones are already neighbours across the last-to-first boundary.'),('O‘rtadagi 0 bilan ikkinchi 1 ni almashtirib, birlar yonma-yon qilinadi.','Swap the zero between the ones with the second one, grouping both in one operation.')],cons=['1 ≤ |s| ≤ 200','s ∈ {0, 1}*'])
def stars(t):
 d={0}
 for c in t.strip():
  e=set()
  for v in d:
   if c in '(*':e.add(v+1)
   if c in ')*' and v:e.add(v-1)
   if c=='*':e.add(v)
  d=e
 return int(0 in d)
strtask('str-star-parentheses-feasibility','Yulduzchali qavslar','Parentheses with flexible stars',1400,
's satri (, ) va * belgilaridan iborat. Har bir yulduzchani mustaqil ravishda ochuvchi qavs, yopuvchi qavs yoki bo‘sh yozuv bilan almashtiring. Natija to‘g‘ri qavslar ketma-ketligi bo‘lishi mumkinligini aniqlang: har prefiksda ochuvchi qavslar kam bo‘lmasin va umumiy sonlar teng bo‘lsin. Mumkin bo‘lsa 1, aks holda 0 chiqaring. Bo‘sh yakuniy satr ham to‘g‘ri hisoblanadi.',
'Replace each star in s independently by an opening parenthesis, a closing parenthesis, or the empty string. Decide whether the result can be balanced: every prefix has at least as many openings as closings, and the total counts agree. Print one if possible and zero otherwise. The empty resulting string is also balanced.',
r'''string s;cin>>s;int low=0,high=0;bool ok=true;for(char c:s){if(c=='('){low++;high++;}else if(c==')'){low--;high--;}else{low--;high++;}if(high<0)ok=false;low=max(0,low);}long long ans=ok&&low==0;'''+OUT,('else{low--;high++;}','else{low--;high--;}','Forces every star to be a closing parenthesis.'),stringcases(['(*))','(*('],'()*',200),stars,[('Yulduzchani ( bilan almashtirsak (()) to‘g‘ri ketma-ketlik hosil bo‘ladi.','Replacing the star by an opening parenthesis gives the balanced sequence (()).'),('Oxirgi ochuvchi qavsdan keyin hech narsa qolmaydi; uni yopib bo‘lmaydi.','The final opening parenthesis has no following character that could close it.')],cons=['1 ≤ |s| ≤ 200','s ∈ {(, ), *}*'])
def happy(t):
 n,k=ints(t)
 if k>3*2**(n-1):return '-1'
 def gen(prefix):
  if len(prefix)==n:yield prefix;return
  for c in 'abc':
   if not prefix or prefix[-1]!=c:yield from gen(prefix+c)
 return next(itertools.islice(gen(''),k-1,None))
cs=[f'{n} {k}\n' for n,k in [(3,9),(1,4),(1,1),(20,1),(20,2000000)]+[(n,R.randint(1,100)) for n in [R.randint(1,7) for _ in range(25)]]]
strtask('bt-kth-no-equal-neighbours-word','Qo‘shnilari har xil k-yozuv','The k-th word with unequal neighbours',1500,
'Faqat a, b, c harflaridan iborat, uzunligi n va har ikki yonma-yon belgisi har xil bo‘lgan satrlarni lug‘aviy tartibda joylashtiring. a<b<c tartib ishlatiladi. 1 dan sanalgan k-o‘rindagi satrni chiqaring yoki yetarlicha satr bo‘lmasa -1 chiqaring. Birinchi va oxirgi belgilar yonma-yon hisoblanmaydi; n=1 uchun uchala bir harfli yozuv ham mos.',
'List strings of length n over a,b,c whose neighbouring characters are always different, in lexicographic order a<b<c. Output the string in one-based position k, or -1 if the list is too short. The first and last positions are not neighbours. For n=1, all three single-letter strings qualify.',
r'''int n;long long k;cin>>n>>k;string ans;if(k>3*(1LL<<(n-1)))ans="-1";else for(int i=0;i<n;++i)for(char c:{'a','b','c'})if(ans.empty()||ans.back()!=c){long long ways=1LL<<(n-i-1);if(k>ways)k-=ways;else{ans+=c;break;}}cout<<ans<<'\n';''',('k>ways','k>=ways','Skips the last word of a lexicographic block.'),cs,happy,[('Boshlanishlar aba,abc,aca,acb,bab,bac,bca,bcb,cab; to‘qqizinchi yozuv cab.','The first nine words are aba,abc,aca,acb,bab,bac,bca,bcb,cab; choose cab.'),('Bir belgili mos yozuvlar faqat a,b,c; to‘rtinchi o‘rin yo‘q.','Only a,b,c have length one, so no fourth word exists.')],cons=['1 ≤ n ≤ 20','1 ≤ k ≤ 10^9'],io_uz='Yagona qatorda n va k.',io_en='The only line contains n and k.')
def swapsalternate(t):
 s=t.strip();vals=[]
 for start in [0,1]:
  target=''.join(str((i+start)%2) for i in range(len(s)))
  if target.count('1')==s.count('1'):vals.append(sum(a!=b for a,b in zip(s,target))//2)
 return min(vals,default=-1)
strtask('str-min-arbitrary-swaps-to-alternate','Bitlarni almashtirib almashinuv','Alternate using arbitrary swaps',1400,
'Ikkilik s satrida bitta amal istalgan ikki pozitsiyadagi belgilarni almashtirishdan iborat. Yonma-yon belgilar har xil bo‘ladigan satr hosil qilish uchun eng kam amallar sonini toping. Pozitsiyalar qo‘shni bo‘lishi shart emas, lekin belgining o‘zini 0 dan 1 ga almashtirish mumkin emas. Buning iloji bo‘lmasa -1 chiqaring; 0 va 1 lar soni amallarda saqlanadi.',
'An operation swaps the characters in any two positions of the binary string s. Find the fewest operations needed to make neighbouring characters different. The positions need not be adjacent, but directly flipping a bit is forbidden. Print -1 if no such string can be formed. Swaps preserve the number of zeroes and ones.',
r'''string s;cin>>s;int n=s.size(),ones=count(s.begin(),s.end(),'1');long long ans=n+1;for(int start=0;start<2;++start){int need=0,bad=0;for(int i=0;i<n;++i){int x=(i+start)%2;need+=x;bad+=(s[i]-48!=x);}if(need==ones)ans=min(ans,1LL*bad/2);}if(ans==n+1)ans=-1;'''+OUT,('1LL*bad/2','1LL*bad','Counts each required swap twice.'),stringcases(['111000','1110'],'01',200),swapsalternate,[('Ikkinchi va beshinchi pozitsiyalarni almashtirsak 101010 hosil bo‘ladi: bir amal.','Swapping positions two and five gives 101010 in one operation.'),('Uchta 1 va bitta 0 bor, ular yonma-yon turmasdan to‘rt pozitsiyaga sig‘maydi.','Three ones and one zero cannot occupy four positions without equal neighbours.')],cons=['1 ≤ |s| ≤ 200','s ∈ {0, 1}*'])
# 1005–1014: array intervals, circular order and constrained edits.
def circularsum(t):
 a=ar(t);n=len(a);return max(sum(a[(i+k)%n] for k in range(length)) for i in range(n) for length in range(1,n+1))
arrtask('dp-maximum-circular-subarray-sum','Doiraviy bo‘lakning eng katta yig‘indisi','Maximum circular subarray sum','dynamic-programming',1400,
'Massivning oxiridan boshiga davom etishga ruxsat berilgan uzluksiz doiraviy bo‘lagini tanlang. Uzunlik kamida 1 va ko‘pi bilan n bo‘lsin, hech bir pozitsiya ikki marta olinmaydi. Tanlangan elementlar yig‘indisining eng katta qiymatini toping. Hamma qiymat manfiy bo‘lsa ham bo‘sh tanlovga ruxsat berilmaydi.',
'Choose a contiguous circular subarray, allowing a wrap from the last entry to the first. Its length is at least one and at most n, so no position may be selected twice. Maximize the sum of its entries. The selection must remain nonempty even when every array value is negative.',
r'''long long total=0,mx=a[0],mn=a[0],hi=0,lo=0;for(auto x:a){total+=x;hi=max(x,hi+x);mx=max(mx,hi);lo=min(x,lo+x);mn=min(mn,lo);}long long ans=mx<0?mx:max(mx,total-mn);''',('mx<0?mx:max(mx,total-mn)','max(mx,total-mn)','Allows the empty wraparound selection for all-negative input.'),circularsum,[[5,-3,5],[-3,-2,-5]],-8,9,100)
P[-1]['sampleNotesUz']=['Oxirgi 5 dan birinchi 5 ga o‘tish yig‘indisi 10; −3 olinmaydi.','Eng yaxshi bo‘sh bo‘lmagan bo‘lak yagona −2 dan iborat.'];P[-1]['sampleNotesEn']=['Wrap from the last five to the first five, summing to ten and omitting minus three.','The best nonempty subarray is the singleton minus two.']
def rotateweight(t):
 a=ar(t);return max(sum(i*x for i,x in enumerate(a[r:]+a[:r])) for r in range(len(a)))
arrtask('array-max-weighted-rotation','Aylantirishning vaznli bahosi','The score of a rotation','programming-basics',1200,
'Massivni istalgan miqdor chapga siklik aylantiring. Hosil bo‘lgan b massivining bahosi 0·b_1 + 1·b_2 + … + (n−1)·b_n ga teng. Eng katta bahoni toping. Elementlar o‘zaro nisbiy doiraviy tartibini saqlaydi; istalgan permutatsiya qilish mumkin emas. Hech aylantirmaslik ham ruxsat etiladi.',
'Cyclically rotate the array to the left by any amount. For the resulting array b, define its score as 0·b_1+1·b_2+…+(n−1)·b_n. Find the greatest score. Rotations preserve the circular relative order, so arbitrary permutations are forbidden. Choosing a rotation by zero positions is allowed.',
r'''long long s=accumulate(a.begin(),a.end(),0LL),v=0;for(int i=0;i<n;++i)v+=i*a[i];long long ans=v;for(int i=0;i<n-1;++i){v=v-s+n*a[i];ans=max(ans,v);}''',('v=v-s+n*a[i]','v=v+s-n*a[i]','Uses the wrong direction in the rotation update.'),rotateweight,[[4,3,2,6],[-1,-2]],-9,9,200)
P[-1]['sampleNotesUz']=['[3,2,6,4] aylantirishining bahosi 0+2+12+12=26, bu eng katta baho.','[-2,−1] tartibi −1 baho beradi, dastlabki tartib esa −2.'];P[-1]['sampleNotesEn']=['The rotation [3,2,6,4] scores 0+2+12+12=26, which is maximal.','The rotation [-2,-1] scores minus one, better than the original score minus two.']
def products(t):
 a=ar(t);return ' '.join(str(math.prod(a[:i]+a[i+1:])%1000000007) for i in range(len(a)))
arrtask('array-product-excluding-self-mod','O‘zidan boshqa ko‘paytma','Products excluding the current entry','programming-basics',1300,
'Har bir i uchun i-pozitsiyadan boshqa barcha elementlar ko‘paytmasini 10^9+7 ga bo‘lgandagi qoldiqni toping. Javoblarni dastlabki pozitsiyalar tartibida bitta qatorda chiqaring. Nollar bo‘lishi mumkin va ular ko‘paytmada odatdagidek qatnashadi. Bitta elementli massivda bo‘sh ko‘paytma 1 deb belgilanadi.',
'For every position i, compute the product of all entries except the entry at i, modulo 10^9+7. Print the n answers in the original position order on one line. Zero entries are permitted and participate normally. For a one-entry array the empty product is defined as one.',
r'''const long long M=1000000007;vector<long long>p(n+1,1),s(n+1,1);for(int i=0;i<n;++i)p[i+1]=p[i]*a[i]%M;for(int i=n-1;i>=0;--i)s[i]=s[i+1]*a[i]%M;string ans;for(int i=0;i<n;++i){if(i)ans+=' ';ans+=to_string(p[i]*s[i+1]%M);}''',('p[i]*s[i+1]','p[i+1]*s[i+1]','Includes the current element in its own product.'),products,[[1,2,3,4],[0,2,3]],0,10,200)
P[-1]['sampleNotesUz']=['Birinchi natija 2·3·4=24; qolganlari 12,8,6.','0 turgan pozitsiyaga 2·3=6, qolgan ikki pozitsiyaga esa 0 chiqadi.'];P[-1]['sampleNotesEn']=['The first product is 2·3·4=24, followed by 12,8,6.','Excluding zero gives six; the other two products still include zero.']
def majority(t):
 a=ar(t);return sum(max(collections.Counter(a[i:j]).values())*2>j-i for i in range(len(a)) for j in range(i+1,len(a)+1))
arrtask('array-count-subarrays-with-majority','Bo‘lakdagi qat’iy ko‘pchilik','A strict majority in a subarray','data-structures',1300,
'Biror qiymat bo‘lak elementlarining yarmidan qat’iy ko‘pini tashkil etsa, u bo‘lakda ko‘pchilik deyiladi. Ko‘pchilikka ega uzluksiz bo‘laklar sonini toping. Qaysi qiymat ko‘pchilik bo‘lishi oldindan berilmaydi va turli bo‘laklarda turlicha bo‘lishi mumkin. Teng ikkiga bo‘linish yetarli emas; bitta elementli bo‘lak doim mos.',
'A value is a strict majority in a subarray when it appears in more than half of its positions. Count subarrays having such a value. The majority value is not specified in advance and may differ between subarrays. A half-and-half tie does not qualify, while every singleton subarray qualifies.',
r'''long long ans=0;for(int l=0;l<n;++l){map<long long,int>c;int best=0;for(int r=l;r<n;++r){best=max(best,++c[a[r]]);ans+=(2*best>r-l+1);}}''',('2*best>r-l+1','2*best>=r-l+1','Accepts a value occupying exactly half the subarray.'),majority,[[1,2,1],[1,2]],0,5,150)
P[-1]['sampleNotesUz']=['Uchta yakka bo‘lak va butun [1,2,1] mos: jami 4.','Faqat ikkita yakka bo‘lak mos; [1,2] da qat’iy ko‘pchilik yo‘q.'];P[-1]['sampleNotesEn']=['The three singletons and the full [1,2,1] qualify, giving four.','Only the two singleton subarrays qualify; [1,2] has no strict majority.']
def remove_mod(t):
 a,p=arrk(t);S=sum(a);return min([j-i for i in range(len(a)+1) for j in range(i,len(a)+1) if j-i<len(a) and (S-sum(a[i:j]))%p==0],default=-1)
arrktask('prefix-smallest-removal-for-divisible-total','Yig‘indini k ga bo‘linadigan qiling','Remove a short interval for divisibility',1500,
'Ko‘pi bilan bitta uzluksiz bo‘lakni o‘chirib tashlang, shunda qolgan elementlar yig‘indisi k ga bo‘linsin. Barcha elementlarni o‘chirish taqiqlangan, lekin hech narsa o‘chirmaslik mumkin. Eng kam nechta element o‘chirilishini toping yoki mumkin bo‘lmasa -1 chiqaring. Qolgan yig‘indi 0 bo‘lsa, u ham k ga bo‘linadi.',
'Remove at most one contiguous interval so that the sum of the remaining entries is divisible by k. Removing the whole array is forbidden, but removing nothing is allowed. Minimize the number of removed entries, or output -1 if impossible. A remaining sum of zero is divisible by k.',
r'''long long S=accumulate(a.begin(),a.end(),0LL),need=(S%k+k)%k,ans=n;map<long long,int>last;last[0]=-1;long long cur=0;if(need==0)ans=0;for(int i=0;i<n;++i){cur=((cur+a[i])%k+k)%k;long long want=(cur-need+k)%k;if(last.count(want))ans=min(ans,1LL*i-last[want]);last[cur]=i;}if(ans==n)ans=-1;''',('if(ans==n)ans=-1','if(ans>n)ans=-1','Allows deleting the entire array.'),remove_mod,[([3,1,4,2],6),([1,2],4)],lo=0,hi=9,limit=150,klo=2,khi=15)
P[-1]['sampleNotesUz']=['4 ni o‘chirsak 3+1+2=6 qoladi; bitta element yetarli.','Faqat butun massivni o‘chirish 4 ga bo‘linadigan yig‘indi beradi, bu esa taqiqlangan.'];P[-1]['sampleNotesEn']=['Deleting four leaves 3+1+2=6, so one deletion suffices.','Only deleting the whole array yields divisibility by four, and that is forbidden.']
arrtask('array-max-value-and-index-distance','Qiymat va indeks masofasi','Value distance plus index distance','foundations',1200,
'Istalgan ikkita i va j pozitsiyani tanlab, |a_i−a_j|+|i−j| ifodasini maksimal qiling. Absolyut qiymat ayirmaning modulidir. Bir xil pozitsiyani ikki marta tanlash ham ruxsat etiladi va u 0 baho beradi. Faqat eng katta qiymatni chiqaring; uni beradigan pozitsiyalar juftligini chiqarish shart emas.',
'Choose any positions i and j and maximize |a_i−a_j|+|i−j|. Absolute value means the nonnegative magnitude of the difference. Selecting the same position twice is permitted and gives score zero. Output only the greatest score, not the pair of indices attaining it.',
r'''long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<n;++j)ans=max(ans,llabs(a[i]-a[j])+llabs(i-j));''',('+llabs(i-j)','+0','Ignores the distance between positions.'),lambda t:max(abs(x-y)+abs(i-j) for i,x in enumerate(ar(t)) for j,y in enumerate(ar(t))),[[1,3,-1],[5]],-9,9,200)
P[-1]['sampleNotesUz']=['2 va 3-pozitsiyalar: |3−(−1)|+|2−3|=5.','Faqat (1,1) tanlovi mavjud; ikkala ayirma ham 0.'];P[-1]['sampleNotesEn']=['Positions two and three give |3−(-1)|+|2−3|=5.','Only pair (1,1) exists and both differences are zero.']
# Two arrays: swaps are allowed only between entries at the same index.
def twostrict(t):
 v=ints(t);n=v[0];a=v[1:n+1];b=v[n+1:];best=n+1
 for mask in range(1<<n):
  aa=[b[i] if mask>>i&1 else a[i] for i in range(n)];bb=[a[i] if mask>>i&1 else b[i] for i in range(n)]
  if all(x<y for x,y in zip(aa,aa[1:])) and all(x<y for x,y in zip(bb,bb[1:])):best=min(best,mask.bit_count())
 return best if best<=n else -1
cs=[]
for a,b in [([1,3,5,4],[1,2,3,7]),([1,1],[1,1]),([3],[7])]+[([R.randint(0,12) for _ in range(n)],[R.randint(0,12) for _ in range(n)]) for n in [R.randint(1,9) for _ in range(24)]]:
 cs.append(str(len(a))+'\n'+' '.join(map(str,a))+'\n'+' '.join(map(str,b))+'\n')
add('dp-swaps-for-two-increasing-arrays','Ikkala massiv ham o‘ssin','Make both arrays strictly increasing','dynamic-programming',1600,
'Bir xil uzunlikdagi a va b massivlari berilgan. i-pozitsiyada a_i bilan b_i ni almashtirish mumkin, har bir shunday almashish 1 amal turadi. Ikkala massiv ham qat’iy o‘suvchi bo‘lishi uchun eng kam amallar sonini toping. Turli indeksdagi elementlarni almashtirish mumkin emas. Ikkalasini bir vaqtda tartibli qilishning iloji bo‘lmasa -1 chiqaring.',
'Two arrays a and b have equal length. For a chosen index i, swapping a_i with b_i costs one operation. Find the fewest operations making both arrays strictly increasing. Entries at different indices cannot be exchanged. Output -1 if both arrays cannot be made strictly increasing simultaneously.',
'Birinchi qatorda n. Ikkinchi qatorda a, uchinchi qatorda b elementlari.','The first line contains n, followed by one line for a and one for b.',['1 ≤ n ≤ 100000','0 ≤ a_i, b_i ≤ 10^9'],
r'''int n;cin>>n;vector<long long>a(n),b(n);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;int keep=0,sw=1,INF=1000000000;for(int i=1;i<n;++i){int nk=INF,ns=INF;if(a[i]>a[i-1]&&b[i]>b[i-1]){nk=min(nk,keep);ns=min(ns,sw+1);}if(a[i]>b[i-1]&&b[i]>a[i-1]){nk=min(nk,sw);ns=min(ns,keep+1);}keep=nk;sw=ns;}long long ans=min(keep,sw);if(ans>=INF)ans=-1;'''+OUT,('a[i]>a[i-1]&&b[i]>b[i-1]','a[i]>=a[i-1]&&b[i]>=b[i-1]','Accepts equal neighbours instead of strict increases.'),cs,twostrict,[('4-pozitsiyada 4 va 7 ni almashtirish [1,3,5,7] hamda [1,2,3,4] beradi.','Swap the fourth entries to obtain [1,3,5,7] and [1,2,3,4].'),('Barcha qiymatlar 1; har qanday almashishdan keyin ham qat’iy o‘sish yo‘q.','Every value is one, so no swap can create strict increases.')])
def continuous(t):
 a=ar(t);n=len(a);vals=set(a);return min(n-sum(x in vals for x in range(start,start+n)) for start in range(min(a)-n,max(a)+1))
arrtask('sort-min-replacements-for-consecutive-set','Ketma-ket sonlar to‘plami','Replace into consecutive distinct values','sorting',1500,
'Bitta amalda istalgan elementni istalgan butun songa almashtiring. Oxirida barcha n qiymat turli bo‘lsin va ularning eng kattasi bilan eng kichigi ayirmasi n−1 ga teng bo‘lsin. Eng kam almashtirishlar sonini toping. Elementlarning massivdagi tartibi talab qilinmaydi; shart faqat hosil bo‘lgan qiymatlar to‘plamiga qo‘yiladi.',
'In one operation replace any entry by any integer. Require all n final values to be distinct and the difference between their maximum and minimum to equal n−1. Find the fewest replacements. The array itself need not be sorted; only its resulting set of values must consist of n consecutive integers.',
r'''sort(a.begin(),a.end());a.erase(unique(a.begin(),a.end()),a.end());int m=a.size(),r=0;long long ans=n;for(int l=0;l<m;++l){while(r<m&&a[r]-a[l]<n)r++;ans=min(ans,1LL*n-(r-l));}''',('a.erase(unique(a.begin(),a.end()),a.end());','','Treats duplicate values as separate consecutive values already preserved.'),continuous,[[4,2,5,3],[1,2,3,5,6]],-5,9,150)
P[-1]['sampleNotesUz']=['Qiymatlar allaqachon {2,3,4,5}, almashtirish kerak emas.','6 ni 4 ga almashtirish {1,2,3,4,5} to‘plamini beradi.'];P[-1]['sampleNotesEn']=['The values already form {2,3,4,5}, so no replacement is required.','Replace six with four to obtain the set {1,2,3,4,5}.']
arrtask('hash-ordered-three-sum-equals-fourth','Uch sonning yig‘indisi to‘rtinchisi','Three earlier entries sum to a fourth','data-structures',1500,
'i<j<k<l va a_i+a_j+a_k=a_l shartlarni bajaradigan indekslar to‘rtliklari sonini toping. Barcha to‘rtta pozitsiya turli va ko‘rsatilgan tartibda bo‘lishi kerak. Qiymatlar takrorlanishi yoki manfiy bo‘lishi mumkin. Bir xil qiymatli, lekin indekslari turlicha bo‘lgan tanlovlar alohida sanaladi.',
'Count quadruples of indices i<j<k<l satisfying a_i+a_j+a_k=a_l. All four positions must be distinct and in the specified order. Values may repeat or be negative. Selections with equal values but different index quadruples count separately.',
r'''long long ans=0;map<long long,long long>pairs;for(int k=2;k<n-1;++k){for(int i=0;i<k-1;++i)pairs[a[i]+a[k-1]]++;for(int l=k+1;l<n;++l)ans+=pairs[a[l]-a[k]];}''',('a[l]-a[k]','a[l]+a[k]','Moves the third term to the wrong side of the equality.'),lambda t:sum(a[i]+a[j]+a[k]==a[l] for a in [ar(t)] for i,j,k,l in itertools.combinations(range(len(a)),4)),[[1,2,3,6],[1,1,1,3,3]],-5,9,60)
P[-1]['sampleNotesUz']=['Yagona to‘rtlik (1,2,3,4): 1+2+3=6.','Birinchi uchta 1 dan keyin istalgan bitta 3 olinadi, ikkita tanlov bor.'];P[-1]['sampleNotesEn']=['The sole quadruple is (1,2,3,4), with 1+2+3=6.','Choose the first three ones and either of the two later threes, giving two choices.']
def splitsorted(t):
 a=ar(t)
 @functools.lru_cache(None)
 def partitions(x,lo=1):
  out=[]
  for y in range(lo,x+1):
   if y==x:out.append((y,))
   else:out.extend((y,)+tail for tail in partitions(x-y,y))
  return tuple(out)
 d={0:0}
 for x in a:
  e={}
  for last,cost in d.items():
   for p in partitions(x):
    if p[0]>=last:e[p[-1]]=min(e.get(p[-1],10**9),cost+len(p)-1)
  d=e
 return min(d.values())
arrtask('greedy-min-splits-for-nondecreasing-array','Bo‘lib tartiblang','Split entries into sorted pieces','greedy',1700,
'Bir amalda x elementni yig‘indisi x bo‘lgan ikkita musbat butun son bilan almashtiring. Yangi ikkita son x turgan joyga istalgan tartibda yoziladi; ular keyin yana bo‘linishi mumkin. Yakuniy massiv kamaymaydigan bo‘lishi uchun eng kam amallar sonini toping. Boshlang‘ich elementlarni shunchaki joyidan ko‘chirish yoki o‘chirish ruxsat etilmaydi.',
'In one operation replace an entry x by two positive integers summing to x. The two new entries occupy its position in either order and may themselves be split later. Find the fewest operations making the entire resulting array nondecreasing. Moving or deleting original entries without splitting them is forbidden.',
r'''long long ans=0,bound=a.back();for(int i=n-2;i>=0;--i){long long k=(a[i]+bound-1)/bound;ans+=k-1;bound=a[i]/k;}''',('(a[i]+bound-1)/bound','max(1LL,a[i]/bound)','Rounds the required number of pieces down instead of up.'),splitsorted,[[3,9,3],[1,2,3]],1,9,100)
P[-1]['sampleNotesUz']=['9 ni 3,3,3 ga ajratish ikki amal turadi; [3,3,3,3,3] hosil bo‘ladi.','Massiv allaqachon kamaymaydigan, birorta amal kerak emas.'];P[-1]['sampleNotesEn']=['Split nine into three,three,three using two operations, yielding five threes.','The array is already nondecreasing, so no operation is needed.']

# Graph authoring helpers.
def graphcase(n,edges,extra=''):return f'{n} {len(edges)}'+(' '+extra if extra else '')+'\n'+''.join(' '.join(map(str,e))+'\n' for e in edges)
def graphs(directed=False,maxn=8):
    cs=[graphcase(3,[(1,2),(2,3)]),graphcase(3,[(1,2),(2,3),(3,1)]),graphcase(1,[]),graphcase(4,[]),graphcase(4,[(1,2),(3,4)]),graphcase(4,[(1,2),(1,3),(2,3),(3,4)])]
    for _ in range(24):
        n=R.randint(1,maxn);es=[(i,j) for i in range(1,n+1) for j in range(1,n+1) if i!=j and (directed or i<j) and R.random()<.3];cs.append(graphcase(n,es))
    return cs
def parsegraph(t):
    v=ints(t);n,m=v[:2];return n,[tuple(v[i:i+2]) for i in range(2,2+2*m,2)]
def graphadd(slug,uz,en,rating,du,de,body,mutation,oracle,directed=False,maxn=8,cases=None):
    add(slug,uz,en,'graphs',rating,('n ta cho‘qqili yo‘naltirilgan graf berilgan. ' if directed else 'n ta cho‘qqili yo‘naltirilmagan graf berilgan. ')+du+' Cho‘qqilar 1 dan n gacha raqamlangan. O‘ziga ketuvchi yoki takroriy qirralar yo‘q; graf bog‘langan bo‘lishi shart emas.',
('You are given a directed graph on n vertices. ' if directed else 'You are given an undirected graph on n vertices. ')+de+' Vertices are numbered 1 through n. There are no self-loops or repeated edges, and the graph is not necessarily connected.',
'Birinchi qatorda n va m. Keyingi m ta qatorda qirraning u va v uchlari beriladi.','The first line contains n and m. Each of the next m lines contains an edge u v.',[f'1 ≤ n ≤ {maxn}',f'0 ≤ m ≤ n(n−1)'+('' if directed else '/2'),'1 ≤ u, v ≤ n; u ≠ v'],GIN+('}' if directed else 'g[v].push_back(u);}')+body+OUT,mutation,cases or graphs(directed,maxn),oracle)
GIN='int n,m;cin>>n>>m;vector<vector<int>>g(n);vector<pair<int,int>>es;for(int i=0;i<m;++i){int u,v;cin>>u>>v;--u;--v;es.emplace_back(u,v);g[u].push_back(v);'
# 1015–1024: graph reachability, timings and path coverings.
def netidle(t):
 v=ints(t);n,m=v[:2];pat=v[2:2+n];g=[[] for _ in range(n)]
 for i in range(m):a,b=v[2+n+2*i:4+n+2*i];g[a-1].append(b-1);g[b-1].append(a-1)
 d=[-1]*n;d[0]=0;q=collections.deque([0])
 while q:
  u=q.popleft()
  for w in g[u]:
   if d[w]<0:d[w]=d[u]+1;q.append(w)
 last=0
 for u in range(1,n):
  for send in range(0,2*d[u],pat[u]):last=max(last,send+2*d[u])
 return last+1
cs=[]
for n,es,pat in [(3,[(1,2),(2,3)],[0,2,1]),(2,[(1,2)],[0,10])]+[(n,[(i,R.randint(1,i-1)) for i in range(2,n+1)],[0]+[R.randint(1,10) for _ in range(n-1)]) for n in [R.randint(2,12) for _ in range(25)]]:
 cs.append(f'{n} {len(es)}\n'+' '.join(map(str,pat))+'\n'+''.join(f'{u} {w}\n' for u,w in es))
add('graph-network-first-idle-second','Tarmoq qachon tinchiydi','When the network becomes idle','graphs',1600,
'Bog‘langan yo‘naltirilmagan tarmoqda 1-cho‘qqi server. Qolgan har bir cho‘qqi 0 vaqtda xabar yuboradi; javob olmaguncha p_i vaqt oralig‘ida qayta yuboradi. Har qirra bir birlik vaqt oladi, xabar va javob eng qisqa yo‘ldan yuradi. Javob aynan t vaqtda kelsa, o‘sha vaqtda yangi xabar yuborilmaydi. Barcha yuborilgan javoblar kelib bo‘lgan va hech qayerda xabar qolmagan birinchi butun soniya boshlanishini toping; kelish tugagan soniyadan keyingi soniya kerak.',
'In a connected undirected network, vertex one is a server. Every other vertex sends a message at time zero and resends every p_i time units until receiving its first reply. Edges take one unit of time; messages and replies use shortest paths with no queueing. A reply received exactly at a resend time prevents that resend. Find the first integer second beginning strictly after every reply to every sent message has arrived.',
'Birinchi qatorda n,m. Ikkinchi qatorda p_1…p_n, bunda p_1=0. Keyingi m qatorda qirralar.','The first line contains n,m; the second contains p_1…p_n with p_1=0. The next m lines contain edges.',['2 ≤ n ≤ 100000','n−1 ≤ m ≤ 200000','1 ≤ p_i ≤ 10^9 (i>1)'],
r'''int n,m;cin>>n>>m;vector<long long>p(n);for(auto&x:p)cin>>x;vector<vector<int>>g(n);while(m--){int u,v;cin>>u>>v;g[u-1].push_back(v-1);g[v-1].push_back(u-1);}vector<int>d(n,-1);queue<int>q;d[0]=0;q.push(0);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}long long ans=0;for(int u=1;u<n;++u){long long trip=2LL*d[u];ans=max(ans,(trip-1)/p[u]*p[u]+trip+1);}'''+OUT,('(trip-1)/p[u]','trip/p[u]','Resends at the same instant the first reply arrives.'),cs,netidle,[('3-cho‘qqi 0,1,2,3 vaqtlarda yuboradi, oxirgi javob 7 da keladi; 8-soniya boshida tarmoq bo‘sh.','Vertex three sends at times 0,1,2,3; its last reply arrives at seven, so second eight is the first idle second.'),('Yagona xabarning javobi 2 da keladi, qayta yuborish talab qilinmaydi; javob 3.','The only reply arrives at time two without a resend; the first idle second is three.')])
def buses(t):
 lines=t.strip().splitlines();n,S,T=map(int,lines[0].split());routes=[set(map(int,l.split()[1:])) for l in lines[1:]]
 d={S:0};q=collections.deque([S]);used=set()
 while q:
  u=q.popleft()
  if u==T:return d[u]
  for i,r in enumerate(routes):
   if i not in used and u in r:
    used.add(i)
    for w in r:
     if w not in d:d[w]=d[u]+1;q.append(w)
 return -1
cs=['2 1 6\n3 1 2 7\n3 3 6 7\n','1 5 5\n2 1 2\n','1 1 9\n2 1 2\n']
for _ in range(25):
 n=R.randint(1,8);rr=[R.sample(range(1,16),R.randint(1,6)) for _ in range(n)];cs.append(f'{n} {R.randint(1,15)} {R.randint(1,15)}\n'+''.join(str(len(r))+' '+' '.join(map(str,r))+'\n' for r in rr))
add('graph-minimum-bus-boardings','Eng kam avtobus almashish','The fewest bus boardings','graphs',1500,
'Har bir avtobus yo‘nalishi undagi bekatlar ro‘yxati bilan berilgan; avtobus o‘z yo‘nalishida cheksiz aylanadi. Bir yo‘nalishdagi istalgan bekatdan uning boshqa istalgan bekatiga bitta avtobusga chiqish orqali borish mumkin. S dan T ga yetish uchun kamida nechta avtobusga chiqish kerakligini toping. Bir bekatda yo‘nalish almashtirish mumkin. S=T bo‘lsa 0, yo‘l yo‘q bo‘lsa -1 chiqaring.',
'Each bus repeatedly visits all stops on its listed route. Boarding one route lets you travel between any two stops on that route without another boarding. Find the fewest bus boardings needed to travel from S to T. You may transfer between routes at a shared stop. Output zero when S=T and -1 when no journey exists.',
'Birinchi qatorda yo‘nalishlar soni n va S,T. Har keyingi qatorda k va yo‘nalishning k ta turli bekati.','The first line contains n,S,T. Each of the next n lines contains k followed by the k distinct stops of a route.',['1 ≤ n ≤ 200','1 ≤ k ≤ 200','1 ≤ S,T,stop ≤ 10^6'],
r'''int n,S,T;cin>>n>>S>>T;vector<vector<int>>r(n);map<int,vector<int>>at;for(int i=0;i<n;++i){int k;cin>>k;r[i].resize(k);for(int&x:r[i]){cin>>x;at[x].push_back(i);}}map<int,int>d;d[S]=0;queue<int>q;q.push(S);vector<bool>used(n);long long ans=-1;while(!q.empty()){int u=q.front();q.pop();if(u==T){ans=d[u];break;}for(int i:at[u])if(!used[i]){used[i]=true;for(int v:r[i])if(!d.count(v)){d[v]=d[u]+1;q.push(v);}}}'''+OUT,('d[v]=d[u]+1','d[v]=d[u]','Does not charge for boarding a route.'),cs,buses,[('1 dan birinchi avtobusda 7 ga, keyin ikkinchisida 6 ga: jami 2 chiqish.','Take the first bus from one to seven, then the second to six: two boardings.'),('Boshlanish va manzil ikkalasi ham 5; hech avtobusga chiqilmaydi.','Both endpoints are stop five, so no bus is needed.')])
def closure(n,es):
 d=[[i==j for j in range(n)] for i in range(n)]
 for u,v in es:d[u-1][v-1]=True
 for k in range(n):
  for i in range(n):
   for j in range(n):d[i][j]|=d[i][k] and d[k][j]
 return d
def minstarts(t):
 n,es=parsegraph(t);d=closure(n,es)
 return min(mask.bit_count() for mask in range(1,1<<n) if all(any(mask>>u&1 and d[u][v] for u in range(n)) for v in range(n)))
graphadd('graph-fewest-starts-reach-every-vertex','Barcha cho‘qqilarga yetadigan boshlanishlar','Starting points reaching every vertex',1700,
'Bir nechta boshlang‘ich cho‘qqi tanlang. Grafning har bir cho‘qqisiga tanlangan boshlanishlardan kamida bittasidan yo‘nalishlar bo‘ylab yetib borish mumkin bo‘lsin. Kerakli boshlanishlar sonining eng kichik qiymatini toping. Boshlanish o‘ziga hech qirra yurmasdan ham yetadi. Grafda sikllar bo‘lishi mumkin, yangi qirra qo‘shilmaydi.',
'Select starting vertices so that every vertex is reachable from at least one selected start by following edge directions. Minimize the number of selected starts. A start reaches itself without traversing an edge. Cycles may exist, and no new edges may be added. Only the minimum number of starts is required.',
r'''vector<vector<bool>>d(n,vector<bool>(n));for(int i=0;i<n;++i)d[i][i]=true;for(auto [u,v]:es)d[u][v]=true;for(int k=0;k<n;++k)for(int i=0;i<n;++i)for(int j=0;j<n;++j)d[i][j]=d[i][j]||(d[i][k]&&d[k][j]);vector<int>c(n,-1);int cnt=0;for(int u=0;u<n;++u)if(c[u]<0){for(int v=0;v<n;++v)if(d[u][v]&&d[v][u])c[v]=cnt;cnt++;}vector<int>in(cnt);for(auto [u,v]:es)if(c[u]!=c[v])in[c[v]]=1;long long ans=count(in.begin(),in.end(),0);''',('c[u]!=c[v]','true','Treats an edge within a strongly connected component as an incoming edge.'),minstarts,True,maxn=12)
P[-1]['sampleNotesUz']=['1 ni tanlash yetarli, chunki 1→2→3 mavjud.','Siklning istalgan bitta cho‘qqisidan uchalasiga ham yetish mumkin.'];P[-1]['sampleNotesEn']=['Choose vertex one; the walk 1→2→3 reaches all vertices.','Any one vertex of the cycle reaches all three vertices.']
def visitall(t):
 n,es=parsegraph(t);d=[[0 if i==j else 1000 for j in range(n)] for i in range(n)]
 for u,v in es:d[u-1][v-1]=d[v-1][u-1]=1
 for k in range(n):
  for i in range(n):
   for j in range(n):d[i][j]=min(d[i][j],d[i][k]+d[k][j])
 best=min(sum(d[u][v] for u,v in zip(p,p[1:])) for p in itertools.permutations(range(n)))
 return best if best<1000 else -1
graphadd('graph-shortest-walk-visiting-all','Barcha cho‘qqilarni ko‘rib chiqing','A shortest walk visiting every vertex',1800,
'Istalgan cho‘qqidan boshlanib, barcha cho‘qqilarga kamida bir martadan kiradigan yurishning eng kichik uzunligini toping. Cho‘qqi va qirralarga qayta kirish mumkin, oxirida boshlanishga qaytish shart emas. Uzunlik yurilgan qirralar sonidir. Bunday yurish bo‘lmasa -1 chiqaring. Bitta cho‘qqili grafda hech yurmasdan talab bajariladi.',
'Find the length of a shortest walk visiting every vertex at least once. You may start and finish anywhere, revisit vertices and edges, and need not return to your start. Length counts traversed edges. Print -1 if no such walk exists. A one-vertex graph can be covered without traversing an edge.',
r'''int full=(1<<n)-1;vector<vector<int>>d(1<<n,vector<int>(n,-1));queue<pair<int,int>>q;for(int u=0;u<n;++u){d[1<<u][u]=0;q.emplace(1<<u,u);}long long ans=-1;while(!q.empty()){auto [mask,u]=q.front();q.pop();if(mask==full){ans=d[mask][u];break;}for(int v:g[u]){int nm=mask|1<<v;if(d[nm][v]<0){d[nm][v]=d[mask][u]+1;q.emplace(nm,v);}}}''',('d[1<<u][u]=0','d[1<<u][u]=1','Counts the starting vertex as a traversed edge.'),visitall,maxn=8)
P[-1]['sampleNotesUz']=['1→2→3 yurishi ikki qirra bilan barcha cho‘qqilarni qamrab oladi.','Uchburchakda istalgan ketma-ket ikki qirra uchala cho‘qqini qamrab oladi.'];P[-1]['sampleNotesEn']=['The walk 1→2→3 covers every vertex with two edges.','Two consecutive triangle edges suffice to visit all three vertices.']
def boomerangs(t):
 n,es=parsegraph(t);d=[[0 if i==j else 1000 for j in range(n)] for i in range(n)]
 for u,v in es:d[u-1][v-1]=d[v-1][u-1]=1
 for k in range(n):
  for i in range(n):
   for j in range(n):d[i][j]=min(d[i][j],d[i][k]+d[k][j])
 return sum(d[u][v]==d[u][w]<1000 for u,v,w in itertools.permutations(range(n),3))
graphadd('graph-ordered-equidistant-triples','Bir xil masofadagi uchliklar','Ordered equidistant triples',1500,
'Turli u,v,w cho‘qqilaridan iborat tartiblangan uchliklarni sanang: u dan v gacha va u dan w gacha eng qisqa masofalar teng va ikkisi ham mavjud bo‘lsin. Masofa qirralar soni bilan o‘lchanadi. (u,v,w) va (u,w,v) alohida tanlovlar hisoblanadi. Bog‘lanmagan cho‘qqilar orasidagi cheksiz masofalar teng deb olinmaydi.',
'Count ordered triples of distinct vertices u,v,w for which the shortest distances from u to v and from u to w are equal and finite. Distances count edges. The triples (u,v,w) and (u,w,v) are different choices. Two unreachable vertices do not qualify merely because both distances would be infinite.',
r'''long long ans=0;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}map<int,int>c;for(int u=0;u<n;++u)if(u!=s&&d[u]>=0)c[d[u]]++;for(auto [dist,k]:c)ans+=1LL*k*(k-1);}''',('k*(k-1)','k*(k-1)/2','Counts the last two vertices as an unordered pair.'),boomerangs,maxn=8)
P[-1]['sampleNotesUz']=['Markaz 2 uchun (2,1,3) va (2,3,1) mos, boshqa markazlarda mos juft yo‘q.','Har bir markaz qolgan ikki cho‘qqidan bir birlik uzoqlikda; 3·2=6 uchlik.'];P[-1]['sampleNotesEn']=['Only centre two qualifies, with triples (2,1,3) and (2,3,1).','Each centre is distance one from the other two vertices, giving 3·2=6 triples.']
def reversetree(t):
 n,es=parsegraph(t);E=set(es);g=[[] for _ in range(n)]
 for u,v in es:g[u-1].append(v-1);g[v-1].append(u-1)
 def go(u,p):return sum(((u+1,v+1) in E)+go(v,u) for v in g[u] if v!=p)
 return go(0,-1)
cs=[graphcase(3,[(1,2),(3,2)]),graphcase(3,[(2,1),(3,2)]),graphcase(1,[])]
for _ in range(25):
 n=R.randint(1,30);ee=[(i,R.randint(1,i-1)) for i in range(2,n+1)];ee=[(v,u) if R.randint(0,1) else (u,v) for u,v in ee];cs.append(graphcase(n,ee))
graphadd('tree-reversals-so-all-reach-root','Hamma ildizga bora olsin','Reverse edges towards the root',1400,
'Qirralar yo‘nalishi olib tashlansa daraxt hosil bo‘ladi. Ayrim qirralarni teskari yo‘naltirib, har bir cho‘qqidan 1 ga yo‘naltirilgan yo‘l mavjud bo‘lishini ta’minlang. Eng kam nechta qirrani teskari qilish kerakligini toping. 1-cho‘qqidan boshqalarga yetish talab etilmaydi; barcha yo‘llar aynan unga qarab borishi kerak.',
'Ignoring edge directions produces a tree. Reverse as few edges as possible so that every vertex has a directed path to vertex one. It is not required that vertex one reach the others: all required routes lead towards vertex one. Output only the minimum number of reversed edges.',
r'''vector<vector<pair<int,int>>>a(n);for(auto [u,v]:es){a[u].emplace_back(v,1);a[v].emplace_back(u,0);}long long ans=0;function<void(int,int)>dfs=[&](int u,int p){for(auto [v,c]:a[u])if(v!=p){ans+=c;dfs(v,u);}};dfs(0,-1);''',('a[u].emplace_back(v,1);a[v].emplace_back(u,0)','a[u].emplace_back(v,0);a[v].emplace_back(u,1)','Makes every vertex reachable from the root instead of able to reach it.'),reversetree,True,maxn=100,cases=cs)
P[-1]['constraintList'][1]='m = n−1';P[-1]['constraintListUz'][1]='m = n−1';P[-1]['statementEn']+=' The graph has exactly n−1 edges.';P[-1]['statementUz']+=' Grafda aynan n−1 ta qirra bor.'
P[-1]['sampleNotesUz']=['Faqat 1→2 ni 2→1 qilish kerak; 3→2 allaqachon to‘g‘ri yo‘nalgan.','2→1 va 3→2 orqali barcha cho‘qqilar 1 ga bora oladi; amal kerak emas.'];P[-1]['sampleNotesEn']=['Reverse only 1→2 to 2→1; edge 3→2 already points towards the root.','The edges 2→1 and 3→2 already let every vertex reach one.']
def dags():
 cs=[graphcase(3,[(1,2),(2,3),(1,3)]),graphcase(3,[(1,2),(1,3)]),graphcase(1,[]),graphcase(4,[])]
 for _ in range(25):
  n=R.randint(1,8);order=list(range(1,n+1));R.shuffle(order);es=[(order[i],order[j]) for i in range(n) for j in range(i+1,n) if R.random()<.35];cs.append(graphcase(n,es))
 return cs
def reduction(t):
 n,es=parsegraph(t);target=closure(n,es);edges=es.copy()
 for e in es:
  trial=edges.copy();trial.remove(e)
  if closure(n,trial)==target:edges=trial
 return len(edges)
graphadd('graph-dag-min-reachability-edge-set','Yetib borishni saqlang','Preserve all reachability',1800,
'Graf yo‘naltirilgan va siklsiz. Qirralarning ayrimlarini o‘chirishingiz mumkin, lekin har bir u,v juftligi uchun u dan v ga yetib borish imkoniyati dastlabki graf bilan aynan bir xil qolishi shart. Qolishi kerak bo‘lgan qirralarning eng kam sonini toping. Yangi qirra qo‘shish yoki yo‘nalishni o‘zgartirish mumkin emas.',
'The directed graph is acyclic. Remove edges while preserving reachability for every ordered pair of vertices: u must reach v afterwards if and only if it did originally. Find the fewest edges that need to remain. Adding edges or reversing their directions is forbidden.',
r'''long long ans=0;for(auto [a,b]:es){vector<bool>vis(n);queue<int>q;q.push(a);vis[a]=true;while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){if(u==a&&v==b)continue;if(!vis[v]){vis[v]=true;q.push(v);}}}if(!vis[b])ans++;}''',('if(!vis[b])','if(vis[b])','Counts removable edges rather than edges that must remain.'),reduction,True,maxn=100,cases=dags())
P[-1]['statementUz']+=' Grafda yo‘naltirilgan sikl yo‘q.';P[-1]['statementEn']+=' No directed cycle exists.';P[-1]['sampleNotesUz']=['1→3 ni olib tashlash mumkin, chunki 1→2→3 yo‘li saqlanadi; ikki qirra qoladi.','Ikkala qirra ham kerak, birini olib tashlash o‘sha bargga yetishni yo‘qotadi.'];P[-1]['sampleNotesEn']=['Remove 1→3 because 1→2→3 remains; keep two edges.','Both edges are needed, since removing either loses reachability to that leaf.']
# A rooted directed tree plus one extra edge, with last valid deletion as tie break.
def redundant(t):
 n,es=parsegraph(t);best=-1
 for ban in range(len(es)):
  parent=[-1]*n;ok=True
  for i,(u,v) in enumerate(es):
   if i==ban:continue
   if parent[v-1]>=0:ok=False;break
   parent[v-1]=u-1
  roots=[i for i in range(n) if parent[i]<0]
  if not ok or len(roots)!=1:continue
  for start in range(n):
   seen=set();x=start
   while x>=0 and x not in seen:seen.add(x);x=parent[x]
   if x>=0:ok=False;break
  if ok:best=ban+1
 return best
cs=[graphcase(3,[(1,2),(1,3),(2,3)]),graphcase(3,[(1,2),(2,3),(3,1)]),graphcase(2,[(1,2),(2,1)])]
for _ in range(25):
 n=R.randint(2,10);es=[(R.randint(1,v-1),v) for v in range(2,n+1)];choices=[(u,v) for u in range(1,n+1) for v in range(1,n+1) if u!=v and (u,v) not in es];es.append(R.choice(choices));R.shuffle(es);cs.append(graphcase(n,es))
graphadd('graph-last-edge-removal-for-arborescence','Oxirgi mos ortiqcha qirra','The last removable extra edge',1700,
'Graf ildizli yo‘naltirilgan daraxtga bitta qo‘shimcha qirra qo‘shib olingan. Bitta qirrani olib tashlab, yana ildizli daraxt hosil qiling: yagona ildizning kirish darajasi 0, qolganlarning 1 va ildizdan hammasiga yo‘l bor. Bir nechta qirra mos bo‘lsa, kirishdagi tartib raqami eng kattasini tanlang. Javob qirraning 1 dan sanalgan tartib raqamidir.',
'The graph was formed by adding one extra edge to a rooted directed tree. Delete one edge to obtain a rooted directed tree again: exactly one root has indegree zero, every other vertex has indegree one, and the root reaches all vertices. If several deletions work, choose the edge occurring latest in the input. Output its one-based input position.',
r'''long long ans=-1;for(int ban=0;ban<m;++ban){vector<int>in(n);vector<vector<int>>a(n);for(int i=0;i<m;++i)if(i!=ban){auto [u,v]=es[i];in[v]++;a[u].push_back(v);}int root=-1;bool ok=true;for(int i=0;i<n;++i)if(in[i]==0){if(root>=0)ok=false;root=i;}else if(in[i]!=1)ok=false;if(root<0)continue;vector<bool>vis(n);queue<int>q;q.push(root);vis[root]=true;while(!q.empty()){int u=q.front();q.pop();for(int v:a[u])if(!vis[v]){vis[v]=true;q.push(v);}}if(ok&&count(vis.begin(),vis.end(),true)==n)ans=ban+1;}''',('ans=ban+1','{ans=ban+1;break;}','Chooses the earliest valid edge instead of the latest.'),redundant,True,maxn=100,cases=cs)
P[-1]['constraintList'][0]='2 ≤ n ≤ 100';P[-1]['constraintListUz'][0]='2 ≤ n ≤ 100';P[-1]['constraintList'][1]='m = n';P[-1]['constraintListUz'][1]='m = n';P[-1]['sampleNotesUz']=['2-qirrani ham, 3-qirrani ham o‘chirish mumkin; eng oxirgisi 3.','Siklning istalgan qirrasi o‘chirilsa ildizli yo‘l qoladi; eng oxirgi qirra 3.'];P[-1]['sampleNotesEn']=['Either edge two or edge three can be removed; choose the later position three.','Removing any cycle edge gives a rooted path; choose the last edge, position three.']
def evenpaths(t):
 n,es=parsegraph(t);g=[[] for _ in range(n)]
 for u,v in es:g[u-1].append(v-1)
 def f(u,parity):return int(parity==0) if u==n-1 else sum(f(v,1-parity) for v in g[u])%1000000007
 return f(0,0)
graphadd('graph-dag-even-length-path-count','Juft uzunlikdagi yo‘llar','Even-length paths in a DAG',1500,
'Graf yo‘naltirilgan va siklsiz. 1-cho‘qqidan n-cho‘qqiga yuradigan, qirralar soni juft bo‘lgan yo‘llar sonini 10^9+7 modulida toping. Yo‘llar qirralar ketma-ketligi bilan farqlanadi. n=1 bo‘lsa uzunligi 0 bo‘lgan bo‘sh yo‘l ham bitta hisoblanadi. Manzilga umuman yetib bo‘lmasa, javob 0 bo‘ladi.',
'The directed graph is acyclic. Count paths from vertex one to vertex n containing an even number of edges, modulo 10^9+7. Paths differ by their edge sequences. When n=1, the empty path of length zero counts once. If the destination is unreachable, the answer is zero.',
r'''const long long M=1000000007;vector<int>in(n);for(auto [u,v]:es)in[v]++;queue<int>q;for(int u=0;u<n;++u)if(!in[u])q.push(u);vector<array<long long,2>>d(n);d[0][0]=1;while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){for(int b=0;b<2;++b)d[v][1-b]=(d[v][1-b]+d[u][b])%M;if(--in[v]==0)q.push(v);}}long long ans=d[n-1][0];''',('ans=d[n-1][0]','ans=d[n-1][1]','Counts odd-length rather than even-length paths.'),evenpaths,True,maxn=100,cases=dags())
P[-1]['sampleNotesUz']=['1→2→3 ikki qirrali yo‘l mos; 1→3 bitta qirrali bo‘lib olinmaydi.','1 dan 3 ga faqat bitta qirra bilan boriladi; juft uzunlikdagi yo‘l yo‘q.'];P[-1]['sampleNotesEn']=['The two-edge path 1→2→3 qualifies; the one-edge path 1→3 does not.','The only path from one to three uses one edge, so none has even length.']
def pathcover(t):
 n,es=parsegraph(t);g=[[] for _ in range(n)]
 for u,v in es:g[u-1].append(v-1)
 masks=set()
 def f(u,m):
  masks.add(m)
  for v in g[u]:f(v,m|1<<v)
 for u in range(n):f(u,1<<u)
 dp=[n+1]*(1<<n);dp[0]=0
 for mask in range(1,1<<n):
  first=mask&-mask
  dp[mask]=min([dp[mask^p]+1 for p in masks if p&first and p&mask==p])
 return dp[-1]
graphadd('graph-minimum-vertex-disjoint-path-cover','Cho‘qqilarni yo‘llarga ajrating','Cover vertices with disjoint paths',1900,
'Graf yo‘naltirilgan va siklsiz. Barcha cho‘qqilarni bir nechta yo‘naltirilgan yo‘lga ajrating: har bir cho‘qqi aynan bitta yo‘lga kirishi kerak, yo‘llar cho‘qqi bo‘yicha kesishmaydi. Bitta cho‘qqi ham yo‘l bo‘lishi mumkin. Eng kam nechta yo‘l kerakligini toping. Yo‘ldagi ketma-ket cho‘qqilar orasida bevosita qirra bo‘lishi shart, yangi qirra qo‘shilmaydi.',
'Partition every vertex of the directed acyclic graph into directed paths. Each vertex must belong to exactly one path, so the paths are vertex-disjoint. A single vertex may form a path. Minimize the number of paths. Consecutive vertices within a path must have a direct edge; adding edges is forbidden.',
r'''vector<int>match(n,-1);function<bool(int,vector<int>&)>go=[&](int u,vector<int>&vis){for(int v:g[u])if(!vis[v]){vis[v]=1;if(match[v]<0||go(match[v],vis)){match[v]=u;return true;}}return false;};int used=0;for(int u=0;u<n;++u){vector<int>vis(n);used+=go(u,vis);}long long ans=n-used;''',('ans=n-used','ans=used','Reports the matching size rather than the minimum path count.'),pathcover,True,maxn=100,cases=dags())
P[-1]['sampleNotesUz']=['1→2→3 yagona yo‘li barcha cho‘qqilarni qoplaydi.','1 faqat bitta yo‘lga kirishi mumkin; masalan 1→2 va alohida 3, jami 2 yo‘l.'];P[-1]['sampleNotesEn']=['The single path 1→2→3 covers every vertex.','Vertex one can lie in only one path; use 1→2 and singleton three, giving two paths.']

# Tree authoring helpers.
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
def treeadd(slug,uz,en,rating,du,de,body,mutation,oracle,valhi=9,k=False,maxn=12,cases=None):
    add(slug,uz,en,'trees',rating,'n ta cho‘qqili daraxt va har bir cho‘qqiga yozilgan a_i qiymati berilgan. '+du+' Daraxt bog‘langan, siklsiz va yo‘naltirilmagan. Cho‘qqilar 1 dan raqamlanadi; yo‘l uzunligi qirralar sonidir.',
'You are given a tree on n vertices, with value a_i at vertex i. '+de+' The tree is connected, undirected and has no cycles. Vertices are numbered from one, and path lengths count edges.',
('Birinchi qatorda n va k. ' if k else 'Birinchi qatorda n. ')+'Ikkinchi qatorda n ta a_i. Keyingi n−1 qatorda qirralar u v beriladi.',
('The first line contains n and k. ' if k else 'The first line contains n. ')+'The second contains n vertex values; the next n−1 lines contain edges u v.',[f'1 ≤ n ≤ {maxn}',f'0 ≤ a_i ≤ {valhi}']+(['0 ≤ k ≤ n'] if k else []),
(TKIN if k else TIN)+body+OUT,mutation,cases or treecases(valhi,k,maxn),oracle)
def paths(g,start):
    res=[]
    def go(u,p,path):
        res.append(path+[u])
        for v in g[u]:
            if v!=p:go(v,u,path+[u])
    go(start,-1,[]);return res
TIN='int n;cin>>n;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;--u;--v;g[u].push_back(v);g[v].push_back(u);}'
TKIN=TIN.replace("cin>>n;","int k;cin>>n>>k;")
# 1025–1034: rooted trees, connected choices and repeated edge operations.
def leafcut(t):
 n,a,g,_=pt(t);pa=[-1]*n;order=[0]
 for u in order:
  for v in g[u]:
   if v!=pa[u]:pa[v]=u;order.append(v)
 leaves=[u for u in range(1,n) if len(g[u])==1];best=10**9
 for mask in range(1<<(n-1)):
  cut={u for u in range(1,n) if mask>>(u-1)&1};seen={0};stack=[0]
  while stack:
   u=stack.pop()
   for v in g[u]:
    if v not in seen and not (pa[v]==u and v in cut or pa[u]==v and u in cut):seen.add(v);stack.append(v)
  if not any(v in seen for v in leaves):best=min(best,sum(a[u] for u in cut))
 return best
cs=[treedata(3,[0,5,2],[(1,2),(2,3)]),treedata(4,[0,4,1,3],[(1,2),(1,3),(1,4)])]+treecases(9,maxn=12)
treeadd('tree-min-cost-separate-all-leaves','Ildizni barglardan ajrating','Separate the root from every leaf',1700,
'Ildiz 1-cho‘qqi. u≠1 uchun u ni ota-onasiga ulovchi qirrani kesish narxi a_u; a_1 ishlatilmaydi. Ildizdan dastlabki barcha boshqa barglarga yo‘l qolmasligi uchun ayrim qirralarni kesing va umumiy xarajatni minimal qiling. Barglar dastlabki daraxtdagi ildizdan boshqa darajasi 1 cho‘qqilaridir. n=1 bo‘lsa, ajratiladigan barg yo‘q va xarajat 0.',
'Root the tree at vertex one. Cutting the edge between u≠1 and its parent costs a_u; a_1 is unused. Disconnect the root from every original non-root leaf at minimum total cost. A target leaf has degree one in the original tree and is not the root. If n=1, there is no target leaf and the cost is zero.',
r'''const long long INF=1000000000;function<long long(int,int)>dfs=[&](int u,int p){if(p>=0&&g[u].size()==1)return INF;long long s=0;for(int v:g[u])if(v!=p)s+=min(a[v],dfs(v,u));return s;};long long ans=dfs(0,-1);''',('min(a[v],dfs(v,u))','a[v]+dfs(v,u)','Pays for both cutting an edge and separating below it.'),leafcut,maxn=12,cases=cs)
P[-1]['sampleNotesUz']=['2−3 qirrasini narxi 2 ga kesish yagona bargga yo‘lni uzadi.','Uchala barg ildizga bevosita ulangan; narxlar 4+1+3=8.'];P[-1]['sampleNotesEn']=['Cut edge 2–3 for cost two to disconnect the only target leaf.','All three leaves connect directly to the root; their edge costs sum to 4+1+3=8.']
cs=[treedata(3,[1,1,1],[(1,2),(2,3)]),treedata(4,[1,1,1,1],[(1,2),(1,3),(1,4)])]+treecases(9,maxn=70)
treeadd('tree-weighted-ceil-half-distance-sum','Har ikki qadamga bitta baho','Distances charged per two steps',1500,
'Har bir turli tartiblanmagan u,v juftlik uchun a_u·a_v·ceil(dist(u,v)/2) qiymatini hisoblang va barchasini yig‘ing. ceil(x) yuqoriga qarab eng yaqin butun songa yaxlitlashdir, masalan masofalar 1 va 2 ikkalasi ham 1 ga, masofa 3 esa 2 ga aylanadi. Natijani modul olmasdan chiqaring. Bir cho‘qqili daraxtda yig‘indi 0.',
'For each unordered pair of distinct vertices u,v, take a_u·a_v·ceil(dist(u,v)/2) and sum these values. Ceiling rounds upwards to an integer: distances one and two both contribute a distance factor of one, while distance three contributes two. Output the exact total without a modulus. A one-vertex tree has total zero.',
r'''long long ans=0;for(int s=0;s<n;++s){vector<int>d(n,-1);queue<int>q;d[s]=0;q.push(s);while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}for(int v=s+1;v<n;++v)ans+=a[s]*a[v]*((d[v]+1)/2);}''',('(d[v]+1)/2','d[v]/2','Rounds odd distances down instead of up.'),lambda t:sum(a[u]*a[v]*((d[u][v]+1)//2) for n,a,g,k in [pt(t)] for d in [tdist(g)] for u in range(n) for v in range(u+1,n)),maxn=70,cases=cs)
P[-1]['sampleNotesUz']=['Uch juftlikning masofalari 1,2,1; yaxlitlangan omillar hammasi 1, yig‘indi 3.','To‘rtta cho‘qqining olti juftligida masofalar 1 yoki 2; har biri 1 beradi.'];P[-1]['sampleNotesEn']=['The three pair distances are 1,2,1; each rounded factor is one, giving three.','All six pairs have distance one or two, so each contributes one.']
def sumpaths(t):
 n,a,g,k=pt(t,True);return sum(sum(a[u] for u in path)==k for s in range(n) for path in paths(g,s) if path[-1]>=s)
cs=[treedata(3,[1,2,1],[(1,2),(2,3)],3),treedata(4,[0,0,0,0],[(1,2),(1,3),(1,4)],0)]+treecases(9,k=True,maxn=70)
treeadd('tree-count-vertex-paths-target-sum','Yig‘indisi k bo‘lgan daraxt yo‘llari','Tree paths with target vertex sum',1600,
'Oddiy yo‘lning bahosi undagi barcha cho‘qqilar a_i qiymatlari yig‘indisi, ikkala uchi ham hisoblanadi. Bahosi aynan k bo‘lgan yo‘llar sonini toping. Yo‘l va uning teskari tartibi bitta sanaladi. Bir cho‘qqidan iborat yo‘l ham olinadi; qirra qiymati berilmagan va yig‘indiga faqat cho‘qqilar kiradi.',
'The score of a simple path is the sum of its vertex values, including both endpoints. Count paths scoring exactly k. A path and its reversal are one choice. Singleton paths are allowed. No edge values are supplied; only the values stored at vertices contribute to a path score.',
r'''long long ans=0;for(int s=0;s<n;++s){function<void(int,int,long long)>dfs=[&](int u,int p,long long sum){sum+=a[u];if(u>=s&&sum==k)ans++;for(int v:g[u])if(v!=p)dfs(v,u,sum);};dfs(s,-1,0);}''',('u>=s&&sum==k','u>s&&sum==k','Excludes singleton paths.'),sumpaths,k=True,maxn=70,cases=cs)
P[-1]['sampleNotesUz']=['Faqat 1−2 va 2−3 yo‘llari 3 yig‘indi beradi; butun yo‘l 4.','Barcha qiymatlar 0; 4 yakka yo‘l va 6 turli uchli yo‘l, jami 10.'];P[-1]['sampleNotesEn']=['Only paths 1–2 and 2–3 sum to three; the full path sums to four.','All values are zero, giving four singleton paths and six distinct-endpoint paths: ten.']
def connectedexact(t):
 n,a,g,k=pt(t,True)
 if k==0:return 0
 best=-1
 for c in itertools.combinations(range(n),k):
  C=set(c);seen={c[0]};stack=[c[0]]
  while stack:
   for v in g[stack.pop()]:
    if v in C and v not in seen:seen.add(v);stack.append(v)
  if len(seen)==k:best=max(best,sum(a[u] for u in c))
 return best
cs=[treedata(3,[5,1,4],[(1,2),(2,3)],2),treedata(4,[1,5,4,3],[(1,2),(1,3),(1,4)],2)]+treecases(9,k=True,maxn=14)
treeadd('bt-best-connected-k-vertex-weight','Aynan k ta bog‘langan cho‘qqi','Exactly k connected vertices',1600,
'Aynan k ta cho‘qqi tanlang; ularning hosil qilgan qism-grafi bog‘langan bo‘lsin. Tanlangan a_i qiymatlar yig‘indisini maksimal qiling. Barcha qiymatlar manfiy emas, lekin ko‘proq cho‘qqi olishga ruxsat yo‘q. k=0 uchun bo‘sh tanlovning bahosi 0 deb belgilanadi. Qolgan holatlarda tanlangan to‘plam bo‘sh emas va bitta cho‘qqi ham bog‘langan hisoblanadi.',
'Choose exactly k vertices whose induced subgraph is connected, maximizing the sum of their values. Values are nonnegative, but selecting more than k vertices is forbidden. For k=0 the empty choice is defined to score zero. Otherwise the choice is nonempty, and a singleton is considered connected.',
r'''long long ans=k==0?0:-1;for(int mask=1;mask<(1<<n);++mask)if(__builtin_popcount((unsigned)mask)==k){long long sum=0;int edges=0;for(int u=0;u<n;++u)if(mask>>u&1){sum+=a[u];for(int v:g[u])edges+=(mask>>v&1);}if(edges==2*(k-1))ans=max(ans,sum);}''',('edges==2*(k-1)','edges>=0','Allows disconnected selections.'),connectedexact,k=True,maxn=14,cases=cs)
P[-1]['sampleNotesUz']=['{1,2} yig‘indisi 6, {2,3} yig‘indisi 5; {1,3} esa bog‘lanmagan.','Ildiz va 2-cho‘qqi eng katta 1+5=6 yig‘indi beradi.'];P[-1]['sampleNotesEn']=['{1,2} sums to six and {2,3} to five; {1,3} is disconnected.','The root and vertex two yield the best connected sum 1+5=6.']
def median3(t):
 lines=t.strip().splitlines();n,q=map(int,lines[0].split());g=[[] for _ in range(n)]
 for line in lines[1:n]:
  u,v=ints(line);g[u-1].append(v-1);g[v-1].append(u-1)
 out=[]
 for line in lines[n:]:
  x,y,z=[v-1 for v in ints(line)]
  pxy=set(next(p for p in paths(g,x) if p[-1]==y));pyz=set(next(p for p in paths(g,y) if p[-1]==z));pzx=set(next(p for p in paths(g,z) if p[-1]==x));out.append(str(next(iter(pxy&pyz&pzx))+1))
 return '\n'.join(out)
cs=['4 2\n1 2\n2 3\n2 4\n1 3 4\n1 1 4\n','1 1\n1 1 1\n']
for _ in range(24):
 n=R.randint(1,15);es=[(i,R.randint(1,i-1)) for i in range(2,n+1)];qq=[tuple(R.randint(1,n) for _ in range(3)) for _ in range(5)];cs.append(f'{n} {len(qq)}\n'+''.join(f'{u} {v}\n' for u,v in es)+''.join(f'{x} {y} {z}\n' for x,y,z in qq))
add('tree-median-of-three-vertices','Uch yo‘lning umumiy cho‘qqisi','The meeting point of three tree paths','trees',1600,
'Daraxt va uchta x,y,z cho‘qqidan iborat so‘rovlar berilgan. x−y, y−z va z−x oddiy yo‘llarining uchalasida ham yotadigan yagona cho‘qqini toping. Yo‘l o‘z uchlarini ham saqlaydi. So‘rovdagi cho‘qqilar takrorlanishi mumkin; x=y bo‘lsa, x−y yo‘li faqat x dan iborat. Har bir so‘rov javobini alohida qatorda cho‘qqi raqami sifatida chiqaring.',
'For each query x,y,z on a tree, find the unique vertex belonging to all three simple paths x–y, y–z and z–x. A path includes its endpoints. Query vertices may repeat; if x=y, the path x–y contains only x. Output the vertex number on a separate line for each query.',
'Birinchi qatorda n,q. Keyingi n−1 qatorda qirralar, keyin q qatorda x,y,z.','The first line contains n,q; then n−1 edges, followed by q triples x,y,z.',['1 ≤ n ≤ 200','1 ≤ q ≤ 10000','1 ≤ x,y,z ≤ n'],
r'''int n,q;cin>>n>>q;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;g[u-1].push_back(v-1);g[v-1].push_back(u-1);}vector<vector<int>>d(n,vector<int>(n,-1));for(int s=0;s<n;++s){queue<int>todo;d[s][s]=0;todo.push(s);while(!todo.empty()){int u=todo.front();todo.pop();for(int v:g[u])if(d[s][v]<0){d[s][v]=d[s][u]+1;todo.push(v);}}}while(q--){int x,y,z;cin>>x>>y>>z;--x;--y;--z;for(int u=0;u<n;++u)if(d[x][u]+d[u][y]==d[x][y]&&d[y][u]+d[u][z]==d[y][z]&&d[z][u]+d[u][x]==d[z][x]){cout<<u+1<<'\n';break;}}''',('&&d[z][u]+d[u][x]==d[z][x]','','Checks only two of the three paths.'),cs,median3,[('1−3,3−4,4−1 uchala yo‘l ham 2 dan o‘tadi. Ikkinchi so‘rovdagi 1−1 yo‘li javobni 1 ga majbur qiladi.','All three paths in the first query contain vertex two. In the second query, path 1–1 forces answer one.'),('Yagona cho‘qqi barcha yo‘llarning o‘zidir.','The only vertex belongs to every queried path.')])
def triple_xor(t):
 n,a,g,_=pt(t);es=[(u,v) for u in range(n) for v in g[u] if u<v];ans=0
 for e1,e2 in itertools.combinations(es,2):
  bans={e1,e2};seen=set();vals=[]
  for s in range(n):
   if s in seen:continue
   st=[s];seen.add(s);x=0
   while st:
    u=st.pop();x^=a[u]
    for v in g[u]:
     if v not in seen and tuple(sorted((u,v))) not in bans:seen.add(v);st.append(v)
   vals.append(x)
  ans+=len(set(vals))==1
 return ans
cs=[treedata(3,[1,1,1],[(1,2),(2,3)]),treedata(3,[1,2,3],[(1,2),(2,3)])]+treecases(7,maxn=18)
treeadd('tree-two-cuts-three-equal-xors','Ikki kesishdan keyin teng XOR','Three equal XOR components',1700,
'Aynan ikkita turli qirrani o‘chirib, daraxtni uch komponentga ajrating. Har bir komponent bahosi undagi a_i sonlar bitli XOR natijasi. Uchala baho teng bo‘ladigan qirralar juftlari sonini toping. Qirralar jufti tartiblanmagan, bir xil ikkita qirrani boshqa tartibda kesish yangi tanlov bermaydi. Ikkitadan kam qirra bo‘lsa, javob 0.',
'Remove exactly two distinct edges to split the tree into three components. A component scores the bitwise XOR of its vertex values. Count unordered pairs of edges producing three equal component scores. Removing the same two edges in the opposite order is not a new choice. If fewer than two edges exist, output zero.',
r'''vector<pair<int,int>>es;for(int u=0;u<n;++u)for(int v:g[u])if(u<v)es.emplace_back(u,v);long long ans=0;for(int i=0;i<(int)es.size();++i)for(int j=i+1;j<(int)es.size();++j){vector<bool>seen(n);vector<long long>vals;for(int s=0;s<n;++s)if(!seen[s]){long long value=0;vector<int>st{s};seen[s]=true;while(!st.empty()){int u=st.back();st.pop_back();value^=a[u];for(int v:g[u]){auto e=make_pair(min(u,v),max(u,v));if(e==es[i]||e==es[j])continue;if(!seen[v]){seen[v]=true;st.push_back(v);}}}vals.push_back(value);}ans+=(vals[0]==vals[1]&&vals[1]==vals[2]);}''',('vals[0]==vals[1]&&vals[1]==vals[2]','vals[0]==vals[1]','Compares only two of the three component scores.'),triple_xor,valhi=7,maxn=18,cases=cs)
P[-1]['sampleNotesUz']=['Ikkala qirrani kesish uchta alohida 1 beradi; yagona juftlik mos.','Yagona kesish juftligi baholarni 1,2,3 qiladi; ular teng emas.'];P[-1]['sampleNotesEn']=['Removing both edges leaves three singleton ones, so the only pair qualifies.','The only possible pair produces scores one,two,three, which are unequal.']
def ancestorcolour(t):
 n,a,g,k=pt(t,True)
 if k==0:return 0
 return sum(len(path)>k and a[path[-1]]==a[path[-k-1]] for path in paths(g,0))
cs=[treedata(3,[1,2,1],[(1,2),(2,3)],2),treedata(4,[1,1,1,1],[(1,2),(1,3),(1,4)],1)]+treecases(3,k=True,maxn=70)
treeadd('tree-equal-colour-ancestor-distance-k','Bir rangli ajdod masofasi','A same-colour ancestor k edges away',1400,
'Ildiz 1-cho‘qqi, a_i esa cho‘qqining rangi. u cho‘qqi v ning qat’iy ajdodi, u dan v gacha masofa aynan k va ranglari teng bo‘lgan (u,v) juftlari sonini toping. Qat’iy ajdod cho‘qqining o‘zi emas; shuning uchun k=0 uchun javob 0. Bir xil masofadagi yon shoxlardagi cho‘qqilar ajdod-avlod bo‘lmasa olinmaydi.',
'Root the tree at vertex one and interpret a_i as a colour. Count pairs (u,v) where u is a strict ancestor of v, their distance is exactly k, and their colours agree. A vertex is not its own strict ancestor, so k=0 has answer zero. Equal-distance vertices in different branches do not qualify unless one is an ancestor of the other.',
r'''long long ans=0;vector<int>path;function<void(int,int)>dfs=[&](int u,int p){if(k>0&&(int)path.size()>=k&&a[u]==a[path[path.size()-k]])ans++;path.push_back(u);for(int v:g[u])if(v!=p)dfs(v,u);path.pop_back();};dfs(0,-1);''',('if(k>0&&(int)path.size()>=k&&a[u]==a[path[path.size()-k]])','if(k==0||((int)path.size()>=k&&a[u]==a[path[path.size()-k]]))','Treats each vertex as its own strict ancestor at distance zero.'),ancestorcolour,valhi=3,k=True,maxn=70,cases=cs)
P[-1]['sampleNotesUz']=['Faqat (1,3) jufti masofa 2 va bir xil 1 rangga ega.','Ildiz va uchta barg orasidagi juftlar masofa 1 hamda ranglari teng: 3 juft.'];P[-1]['sampleNotesEn']=['Only pair (1,3) has distance two and equal colour one.','Each of the three root–leaf pairs has distance one and matching colours.']
def subtree_mex(t):
 n,a,g,_=pt(t);pa=[-1]*n;order=[0]
 for u in order:
  for v in g[u]:
   if v!=pa[u]:pa[v]=u;order.append(v)
 ans=0
 for u in range(n):
  vals=set()
  for v in range(n):
   x=v
   while x>=0 and x!=u:x=pa[x]
   if x==u:vals.add(a[v])
  mex=0
  while mex in vals:mex+=1
  ans+=mex
 return ans
cs=[treedata(3,[0,1,0],[(1,2),(2,3)]),treedata(4,[1,2,0,0],[(1,2),(1,3),(1,4)])]+treecases(8,maxn=70)
treeadd('tree-sum-subtree-mex-values','Qism-daraxt MEX qiymatlari','The sum of subtree MEX values',1600,
'Ildiz 1-cho‘qqi. Har bir cho‘qqining qism-daraxtidagi qiymatlar to‘plami uchun MEX ni hisoblang: bu to‘plamda uchramaydigan eng kichik manfiy bo‘lmagan butun son. Takroriy qiymatlar faqat mavjudlikka ta’sir qiladi, alohida o‘rin egallamaydi. Barcha cho‘qqilarning MEX qiymatlari yig‘indisini chiqaring; cho‘qqining o‘zi ham o‘z qism-daraxtiga kiradi.',
'Root the tree at vertex one. For every vertex take the MEX of the set of values in its subtree: the smallest nonnegative integer absent from that set. Repeated values affect only membership, not the number of occupied integers. Sum all subtree MEX values. Each vertex belongs to its own subtree.',
r'''long long ans=0;function<set<long long>(int,int)>dfs=[&](int u,int p){set<long long>s;s.insert(a[u]);for(int v:g[u])if(v!=p){auto t=dfs(v,u);s.insert(t.begin(),t.end());}int mex=0;while(s.count(mex))mex++;ans+=mex;return s;};dfs(0,-1);''',('int mex=0','int mex=1','Searches for a missing positive integer instead of a nonnegative one.'),subtree_mex,valhi=8,maxn=70,cases=cs)
P[-1]['sampleNotesUz']=['Qism-daraxtlar MEX qiymatlari tartib bilan 2,2,1; yig‘indi 5.','Ildiz MEX qiymati 3, barglarniki 0,1,1; yig‘indi 5.'];P[-1]['sampleNotesEn']=['The subtree MEX values are two,two,one, summing to five.','The root MEX is three and leaf MEX values are zero,one,one, summing to five.']
def edge_xor_sum(t):
 n,a,g,k=pt(t,True);es=[(u,v) for u in range(n) for v in g[u] if u<v];best=0
 for mask in range(1<<len(es)):
  b=a.copy()
  for j,(u,v) in enumerate(es):
   if mask>>j&1:b[u]^=k;b[v]^=k
  best=max(best,sum(b))
 return best
cs=[treedata(3,[1,2,1],[(1,2),(2,3)],3),treedata(1,[1],[],1)]+treecases(9,k=True,maxn=12)
treeadd('tree-max-vertex-sum-edge-xor-operations','Qirralar orqali XOR amallari','XOR operations on edge endpoints',1800,
'Bitta amalda istalgan qirraning ikkala uchidagi qiymatni k bilan bitli XOR qilasiz. Amallarni istalgan marta, hatto umuman bajarmaslik mumkin. Yakunda barcha cho‘qqilar qiymatlari yig‘indisini maksimal qiling. Bir amalda faqat bitta uchni o‘zgartirish mumkin emas; ikkala uch bir vaqtda o‘zgaradi. Bir qirrani qayta ishlatishga ruxsat etiladi.',
'In one operation choose an edge and replace both endpoint values by their bitwise XOR with k. Perform any number of operations, including none, and maximize the final sum of vertex values. Changing only one endpoint is forbidden; the two endpoints always change together. An edge may be used repeatedly.',
r'''long long even=0,odd=LLONG_MIN/4;for(long long x:a){long long ne=max(even+x,odd+(x^k)),no=max(odd+x,even+(x^k));even=ne;odd=no;}long long ans=even;''',('ans=even','ans=max(even,odd)','Allows flipping an odd number of vertices, which edge operations cannot achieve.'),edge_xor_sum,k=True,maxn=12,cases=cs)
P[-1]['sampleNotesUz']=['Ikkala qirrada bir martadan amal qilish birinchi va uchinchi qiymatni 2 ga o‘zgartiradi; yig‘indi 6.','Qirra yo‘q, hech qanday amal mumkin emas; qiymat 1 bo‘lib qoladi.'];P[-1]['sampleNotesEn']=['Use each edge once: the first and third values become two, giving total six.','There is no edge, so no operation can change the value one.']
def kthsubtree(t):
 v=ints(t);n,q=v[:2];a=v[2:n+2];off=n+2;g=[[] for _ in range(n)]
 for i in range(n-1):u,w=v[off+2*i:off+2*i+2];g[u-1].append(w-1);g[w-1].append(u-1)
 pa=[-1]*n;order=[0]
 for u in order:
  for w in g[u]:
   if w!=pa[u]:pa[w]=u;order.append(w)
 out=[];off+=2*(n-1)
 for i in range(q):
  u,k=v[off+2*i:off+2*i+2];u-=1;values=[]
  for w in range(n):
   z=w
   while z>=0 and z!=u:z=pa[z]
   if z==u:values.append(a[w])
  values.sort();out.append(str(values[k-1] if k<=len(values) else -1))
 return '\n'.join(out)
cs=['4 3\n5 2 7 1\n1 2\n1 3\n2 4\n2 2\n1 3\n3 2\n','1 2\n9\n1 1\n1 2\n']
for _ in range(24):
 n=R.randint(1,15);a=[R.randint(0,20) for _ in range(n)];es=[(i,R.randint(1,i-1)) for i in range(2,n+1)];qq=[(R.randint(1,n),R.randint(1,n+1)) for _ in range(5)];cs.append(f'{n} {len(qq)}\n'+' '.join(map(str,a))+'\n'+''.join(f'{u} {w}\n' for u,w in es)+''.join(f'{u} {k}\n' for u,k in qq))
add('tree-kth-smallest-subtree-value','Qism-daraxtdagi k-kichik qiymat','The k-th smallest subtree value','trees',1600,
'Ildizi 1 bo‘lgan daraxtda har bir cho‘qqiga qiymat yozilgan. Har bir (u,k) so‘rov uchun u qism-daraxtidagi barcha qiymatlarni o‘sish tartibida joylashtiring va 1 dan sanalgan k-o‘rindagisini chiqaring. Takroriy qiymatlar alohida cho‘qqilarga tegishli bo‘lsa qayta sanaladi. Qism-daraxtda k tadan kam cho‘qqi bo‘lsa -1 chiqaring. So‘rovlar qiymatlarni o‘zgartirmaydi.',
'For each query (u,k) on a tree rooted at vertex one, sort all values in the subtree of u and output the value in one-based position k. Equal values on different vertices occupy separate positions. Print -1 if the subtree contains fewer than k vertices. Queries do not modify values, and a subtree includes its root vertex.',
'Birinchi qatorda n,q, ikkinchi qatorda n ta qiymat. Keyin n−1 qirra, so‘ng q qatorda u,k.','The first line contains n,q, followed by n vertex values, n−1 edges, and q queries u,k.',['1 ≤ n,q ≤ 1000','0 ≤ a_i ≤ 10^9','1 ≤ u ≤ n','1 ≤ k ≤ n+1'],
r'''int n,q;cin>>n>>q;vector<long long>a(n);for(auto&x:a)cin>>x;vector<vector<int>>g(n);for(int i=1;i<n;++i){int u,v;cin>>u>>v;g[u-1].push_back(v-1);g[v-1].push_back(u-1);}vector<int>tin(n),tout(n),order;function<void(int,int)>dfs=[&](int u,int p){tin[u]=order.size();order.push_back(u);for(int v:g[u])if(v!=p)dfs(v,u);tout[u]=order.size();};dfs(0,-1);while(q--){int u,k;cin>>u>>k;--u;vector<long long>b;for(int i=tin[u];i<tout[u];++i)b.push_back(a[order[i]]);sort(b.begin(),b.end());cout<<(k<=(int)b.size()?b[k-1]:-1)<<'\n';}''',('sort(b.begin(),b.end())','sort(b.rbegin(),b.rend())','Returns the k-th largest instead of the k-th smallest value.'),cs,kthsubtree,[('2 qism-daraxtida [1,2], butun daraxtda [1,2,5,7]; 3 qism-daraxtida faqat bitta qiymat bor.','Subtree two has sorted values [1,2], the whole tree [1,2,5,7], and subtree three has only one value.'),('Bitta qiymat 9 birinchi o‘rinda, ikkinchi o‘rin mavjud emas.','The single value nine occupies position one; there is no position two.')])
# 1035–1044: interval costs, sequence alignment and finite-state choices.
def optimalbst(t):
 a=ar(t)
 @functools.lru_cache(None)
 def f(l,r):return min([f(l,k-1)+f(k+1,r)+sum(a[l:r+1]) for k in range(l,r+1)],default=0)
 return f(0,len(a)-1)
arrtask('dp-optimal-successful-search-tree','Qidirish daraxtining eng kichik narxi','An optimal search tree','dynamic-programming',1700,
'Elementlar o‘sish tartibidagi n ta turli kalitning qidirilish chastotalaridir. Kalitlardan ikkilik qidirish daraxti tuzing: chapdagi kalitlar kichik, o‘ngdagilar katta. Chuqurlik ildiz uchun 1 dan boshlanadi. Umumiy narx har kalit chastotasi bilan uning chuqurligi ko‘paytmalari yig‘indisi. Eng kichik narxni toping; chastotasi 0 bo‘lgan kalit ham daraxtda turishi shart.',
'The entries are search frequencies of n distinct keys in increasing key order. Build a binary search tree containing all keys, with smaller keys to the left and larger keys to the right. Depth is one at the root. Minimize the sum of each frequency times its key depth. Keys with frequency zero must still be included.',
r'''vector<long long>p(n+1);for(int i=0;i<n;++i)p[i+1]=p[i]+a[i];vector<vector<long long>>d(n,vector<long long>(n));for(int len=1;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;d[l][r]=LLONG_MAX;for(int k=l;k<=r;++k)d[l][r]=min(d[l][r],(k>l?d[l][k-1]:0)+(k<r?d[k+1][r]:0)+p[r+1]-p[l]);}long long ans=d[0][n-1];''',('+p[r+1]-p[l]','+a[l]','Charges only the leftmost frequency when increasing subtree depth.'),optimalbst,[[3,1,4],[5]],0,9,70)
P[-1]['sampleNotesUz']=['Uchinchi kalitni ildiz, birinchisini chap farzand va ikkinchisini uning o‘ng farzandi qilsak 4·1+3·2+1·3=13.','Yagona kalit ildizda chuqurligi 1: narx 5.'];P[-1]['sampleNotesEn']=['Use key three at depth one, key one at depth two, and key two at depth three: 4+6+3=13.','The single key has depth one and cost five.']
def palchanges(t):
 s,k=t.split();k=int(k)
 if k>len(s):return -1
 def cost(a):return sum(a[i]!=a[-i-1] for i in range(len(a)//2))
 return min(sum(cost(s[l:r]) for l,r in zip((0,)+cuts,cuts+(len(s),))) for cuts in itertools.combinations(range(1,len(s)),k-1))
cs=[f'{s} {k}\n' for s,k in [('abc',2),('aabbc',3),('a',1),('abc',4)]+[(''.join(R.choice('abc') for _ in range(n)),R.randint(1,n+1)) for n in [R.randint(1,13) for _ in range(24)]]]
add('dp-change-into-k-palindrome-pieces','k ta palindrom uchun o‘zgartirish','Change into k palindrome pieces','dynamic-programming',1700,
's satrining ayrim belgilarini istalgan kichik lotin harfiga almashtirishingiz mumkin; har bir pozitsiyani o‘zgartirish 1 turadi. So‘ng butun satrni aynan k ta bo‘sh bo‘lmagan uzluksiz palindrom bo‘lakka ajrating. Eng kam umumiy o‘zgartirishlar sonini toping. Belgilarni qo‘shish yoki o‘chirish mumkin emas. k uzunlikdan katta bo‘lsa -1 chiqaring.',
'Change characters of s to lowercase letters, costing one per changed position. Then partition the whole string into exactly k nonempty contiguous palindromes. Find the minimum total number of changed positions. Insertion and deletion are forbidden. Print -1 if k exceeds the string length.',
'Yagona qatorda s va k.','The only line contains s and k.',['1 ≤ |s| ≤ 100','1 ≤ k ≤ |s|+1','s ∈ {a,b,c}*'],
r'''string s;int k;cin>>s>>k;int n=s.size(),INF=1000000000;vector<vector<int>>cost(n,vector<int>(n));for(int len=2;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;cost[l][r]=(s[l]!=s[r])+(len>2?cost[l+1][r-1]:0);}vector<vector<int>>d(k+1,vector<int>(n+1,INF));d[0][0]=0;for(int b=1;b<=k;++b)for(int i=b;i<=n;++i)for(int j=b-1;j<i;++j)d[b][i]=min(d[b][i],d[b-1][j]+cost[j][i-1]);long long ans=d[k][n]>=INF?-1:d[k][n];'''+OUT,('(s[l]!=s[r])','(s[l]==s[r])','Pays for matching rather than mismatching mirrored letters.'),cs,palchanges,[('a | bc ajratishida c ni b ga o‘zgartirib ikkita palindrom olinadi; nol o‘zgartirish yetmaydi.','Split a | bc and change c to b; zero changes cannot create two palindrome pieces.'),('aa | bb | c allaqachon uchta palindromdan iborat.','The split aa | bb | c already consists of three palindromes.')])
def interleavings(t):
 a,b,c=t.split()
 if len(c)!=len(a)+len(b):return 0
 ans=0
 for choose in itertools.combinations(range(len(c)),len(a)):
  S=set(choose)
  if ''.join(c[i] for i in range(len(c)) if i in S)==a and ''.join(c[i] for i in range(len(c)) if i not in S)==b:ans+=1
 return ans%1000000007
cs=['ab\ncd\nacbd\n','aa\naa\naaaa\n','ab\ncd\nabdc\n']
for _ in range(24):
 a=''.join(R.choice('abc') for _ in range(R.randint(1,5)));b=''.join(R.choice('abc') for _ in range(R.randint(1,5)));labels=[0]*len(a)+[1]*len(b);R.shuffle(labels);idx=[0,0];c=''
 for j in labels:c+=(a if j==0 else b)[idx[j]];idx[j]+=1
 if R.random()<.3:c=c[:-1]+R.choice('abc')
 cs.append(a+'\n'+b+'\n'+c+'\n')
add('dp-count-interleavings-to-target','Ikki satrni aralashtirish yo‘llari','Ways to interleave into a target','dynamic-programming',1600,
'a, b va c satrlari berilgan. Har qadamda a yoki b ning hali olinmagan birinchi belgisini olib, natijaga yozing. Ikkala satrning hamma belgilaridan foydalanib aynan c ni hosil qiladigan manba-tanlash ketma-ketliklari sonini toping. Belgilar teng bo‘lsa ham a dan yoki b dan tanlash boshqa hisoblanadi. Har manba ichidagi tartib saqlanadi. Javobni 10^9+7 modulida chiqaring.',
'Build c by repeatedly taking the next unused character from either a or b, preserving order within each source and using every source character. Count source-choice sequences producing exactly c, modulo 10^9+7. Taking equal characters from different sources counts as different choices. If c cannot be formed, output zero.',
'Uch qatorda mos ravishda a,b,c satrlari.','Three lines contain a,b,c respectively.',['1 ≤ |a|,|b| ≤ 100','1 ≤ |c| ≤ 200','a,b,c: kichik lotin harflari / lowercase Latin letters'],
r'''string a,b,c;cin>>a>>b>>c;const long long M=1000000007;int n=a.size(),m=b.size();long long ans=0;if((int)c.size()==n+m){vector<vector<long long>>d(n+1,vector<long long>(m+1));d[0][0]=1;for(int i=0;i<=n;++i)for(int j=0;j<=m;++j){if(i<n&&a[i]==c[i+j])d[i+1][j]=(d[i+1][j]+d[i][j])%M;if(j<m&&b[j]==c[i+j])d[i][j+1]=(d[i][j+1]+d[i][j])%M;}ans=d[n][m];}'''+OUT,('ans=d[n][m]','ans=(d[n][m]>0)','Counts existence instead of all equal-character source choices.'),cs,interleavings,[('Manba tartibi a,b,a,b bo‘lib acbd ni beradi, boshqa tartib mos kelmaydi.','The only source order is a,b,a,b, producing acbd.'),('To‘rtta pozitsiyadan istalgan ikkitasini a manbasiga berish mumkin: 6 tanlov.','Choose any two of the four positions for source a, giving six choices.')])
def blockwords(t):
 L,H,A,B=ints(t);ans=0
 for n in range(L,H+1):
  for word in itertools.product('01',repeat=n):
   runs=[(k,len(list(g))) for k,g in itertools.groupby(word)]
   if all(length%(A if bit=='0' else B)==0 for bit,length in runs):ans+=1
 return ans%1000000007
cs=[f'{l} {h} {a} {b}\n' for l,h,a,b in [(1,3,1,1),(2,3,2,3),(0,0,2,1),(0,5,2,2)]+[(l,R.randint(l,12),R.randint(1,5),R.randint(1,5)) for l in [R.randint(0,8) for _ in range(22)]]]
add('dp-count-binary-words-fixed-blocks','Bir xil uzunlikdagi bloklardan yozuv','Words built from fixed blocks','dynamic-programming',1500,
'Bo‘sh satrdan boshlang. Istalgan qadamda oxiriga aynan A ta 0 yoki aynan B ta 1 qo‘shish mumkin. Uzunligi L dan H gacha bo‘lgan nechta turli ikkilik satr hosil qilish mumkinligini 10^9+7 modulida toping. Matnlari teng natijalar bir marta sanaladi. Chegaralar ham olinadi; L=0 bo‘lsa bo‘sh satr ham bitta natija hisoblanadi.',
'Start with an empty string and repeatedly append either exactly A zeroes or exactly B ones. Count distinct resulting binary strings with lengths between L and H inclusive, modulo 10^9+7. Equal texts count only once. When L=0 the empty string also contributes one result. Both block lengths are positive.',
'Yagona qatorda L,H,A,B.','The only line contains L,H,A,B.',['0 ≤ L ≤ H ≤ 100000','1 ≤ A,B ≤ 100000'],
r'''int L,H,A,B;cin>>L>>H>>A>>B;const long long M=1000000007;vector<long long>d(H+1);d[0]=1;for(int n=1;n<=H;++n){if(n>=A)d[n]=(d[n]+d[n-A])%M;if(n>=B)d[n]=(d[n]+d[n-B])%M;}long long ans=0;for(int n=L;n<=H;++n)ans=(ans+d[n])%M;'''+OUT,('int n=L;n<=H','int n=max(1,L);n<=H','Omits the empty string when its length is permitted.'),cs,blockwords,[('A=B=1 da uzunliklari 1,2,3 bo‘lgan barcha yozuvlar olinadi: 2+4+8=14.','With both block lengths one, all words of lengths one,two,three qualify: 2+4+8=14.'),('Mos yozuvlar faqat 00 va 111; 2 ta.','Only 00 and 111 have allowed lengths, giving two words.')])
def stockk(t):
 a,k=arrk(t)
 @functools.lru_cache(None)
 def f(day,holding,left):
  if day==len(a):return -10**9 if holding else 0
  best=f(day+1,holding,left)
  if holding and left:best=max(best,a[day]+f(day+1,0,left-1))
  if not holding and left:best=max(best,-a[day]+f(day+1,1,left))
  return best
 return f(0,0,k)
arrktask('dp-stock-at-most-k-completed-trades','Ko‘pi bilan k ta savdo','At most k completed trades',1700,
'Elementlar aksiyaning kunlik narxlari. Ko‘pi bilan k ta xarid-sotuv juftligini bajarish mumkin: avval xarid, undan keyingi kunda sotuv. Bir vaqtda ko‘pi bilan bitta aksiya saqlanadi va bir kunda ko‘pi bilan bitta amal qilinadi. Eng katta jami foydani toping. Oxirida sotilmagan aksiya qolmasin; hech savdo qilmaslik ham ruxsat etilgan.',
'Entries are daily share prices. Complete at most k trades, each buying once and selling on a later day. Hold at most one share at a time and perform at most one action per day. Maximize total profit, ending without a share. Making no trade is allowed, so the answer cannot be negative.',
r'''const long long NEG=LLONG_MIN/4;vector<long long>cash(k+1,NEG),hold(k+1,NEG);cash[0]=0;for(long long p:a){auto nc=cash,nh=hold;for(int t=0;t<=k;++t){if(t<k)nh[t]=max(nh[t],cash[t]-p);if(t>0)nc[t]=max(nc[t],hold[t-1]+p);}cash=nc;hold=nh;}long long ans=*max_element(cash.begin(),cash.end());''',('if(t<k)','if(t<=k)','unused boundary change'),stockk,[([3,2,6,5,0,3],2),([7,6,4,3,1],2)],lo=0,hi=20,limit=100,klo=0,khi=5)
p=P[-1];p['topic']='dynamic-programming';p['wrong']=[p['sol'].replace('if(t>0)nc[t]=max(nc[t],hold[t-1]+p)','if(t>0)nc[t]=max(nc[t],hold[t-1]-p)')];p['wrongNote']='Subtracts the price when selling instead of receiving it.'
p['sampleNotesUz']=['2 ga olib 6 ga sotish 4 foyda, 0 ga olib 3 ga sotish 3 foyda: jami 7.','Narxlar faqat pasayadi; savdo qilmaslik 0 foyda beradi.'];p['sampleNotesEn']=['Buy at two and sell at six for four, then buy at zero and sell at three for three: seven total.','Prices only fall, so choose no trade and profit zero.']
def tickets(t):
 v=ints(t);n=v[0];cost=v[1:4];days=v[4:]
 @functools.lru_cache(None)
 def f(i):
  if i==n:return 0
  best=10**18
  for dur,c in zip([1,7,30],cost):
   j=i
   while j<n and days[j]<days[i]+dur:j+=1
   best=min(best,c+f(j))
  return best
 return f(0)
cs=['6 2 7 15\n1 4 6 7 8 20\n','1 2 7 15\n1\n']
for _ in range(24):
 days=sorted(R.sample(range(1,61),R.randint(1,20)));cs.append(f'{len(days)} '+' '.join(str(R.randint(1,30)) for _ in range(3))+'\n'+' '.join(map(str,days))+'\n')
add('dp-min-cost-travel-passes','Safar kunlari uchun chiptalar','Travel passes for selected days','dynamic-programming',1500,
'Bir yilning qaysi kunlari safarga chiqishingiz ro‘yxati o‘sish tartibida berilgan. Chipta xarid qilingan kundan boshlab 1,7 yoki 30 ta ketma-ket kalendar kunni qoplaydi; uch narx mos ravishda berilgan. Barcha safar kunlarini qoplash uchun eng kam xarajatni toping. Safar bo‘lmagan kunlarga ham amal qilishi mumkin. 7 kunlik chipta d kuni olinsa d dan d+6 gacha qoplaydi.',
'A sorted list specifies the days of a year on which you travel. A pass bought on day d covers one,seven,or thirty consecutive calendar days starting at d, at the three supplied prices. Minimize the cost of covering every travel day. Coverage may include nontravel days. A seven-day pass starting at d covers d through d+6 inclusive.',
'Birinchi qatorda n va 1,7,30 kunlik chiptalarning narxlari. Ikkinchi qatorda n ta turli safar kuni.','The first line contains n and the prices of 1-,7-,30-day passes. The second contains n distinct travel days in increasing order.',['1 ≤ n ≤ 365','1 ≤ day_i ≤ 365','1 ≤ cost_1,cost_7,cost_30 ≤ 10^9'],
r'''int n;long long c[3];cin>>n>>c[0]>>c[1]>>c[2];set<int>days;for(int i=0;i<n;++i){int x;cin>>x;days.insert(x);}int dur[3]={1,7,30};vector<long long>d(366);for(int i=1;i<=365;++i){d[i]=d[i-1];if(days.count(i)){d[i]=LLONG_MAX;for(int j=0;j<3;++j)d[i]=min(d[i],d[max(0,i-dur[j])]+c[j]);}}long long ans=d[365];'''+OUT,('i-dur[j]','i-dur[j]+1','Counts a pass as covering one fewer calendar day.'),cs,tickets,[('1 va 20-kunlar uchun ikki bir kunlik chipta, 4…10 uchun bitta yetti kunlik: 2+2+7=11.','Buy one-day passes for days one and twenty and a seven-day pass covering four through ten: 2+2+7=11.'),('Yagona safar kuniga narxi 2 bo‘lgan bir kunlik chipta yetarli.','One travel day needs only the one-day pass costing two.')])
def turngrid(t):
 v=ints(t);n,m,K=v[:3];a=[v[3+i*m:3+(i+1)*m] for i in range(n)];ans=10**18
 def f(i,j,prev,cost):
  nonlocal ans
  if i==n-1 and j==m-1:ans=min(ans,cost);return
  for di,dj,d in [(1,0,0),(0,1,1)]:
   x,y=i+di,j+dj
   if x<n and y<m:f(x,y,d,cost+a[x][y]+(K if prev>=0 and prev!=d else 0))
 f(0,0,-1,a[0][0]);return ans
cs=['2 2 5\n1 1\n1 1\n','1 3 9\n1 2 3\n']
for _ in range(24):
 n,m=R.randint(1,6),R.randint(1,6);cs.append(f'{n} {m} {R.randint(0,10)}\n'+''.join(' '.join(str(R.randint(0,9)) for _ in range(m))+'\n' for i in range(n)))
add('dp-grid-path-with-turn-penalty','Burilish narxi bor yo‘l','A path with a turn penalty','dynamic-programming',1600,
'n×m jadvalning yuqori chapidan pastki o‘ngiga faqat o‘ngga yoki pastga yuring. Har kirilgan katakning qiymati, shu jumladan boshlang‘ich va oxirgi katak, xarajatga qo‘shiladi. Yo‘nalish ketma-ket ikki qadam orasida o‘zgarsa qo‘shimcha K to‘lanadi. Birinchi qadam burilish emas. Eng kichik jami xarajatni toping; bir katakli jadvalda faqat uning qiymati to‘lanadi.',
'Travel from the top-left to the bottom-right cell, moving only right or down. Pay the value of every visited cell, including the starting and ending cells. Add penalty K whenever the direction changes between consecutive moves. The first move is not a turn. Minimize the total cost; a one-cell grid costs only its cell value.',
'Birinchi qatorda n,m,K; keyingi n qatorda m tadan katak qiymati.','The first line contains n,m,K. The next n lines contain m cell values each.',['1 ≤ n,m ≤ 200','0 ≤ K ≤ 10^9','0 ≤ a_i,j ≤ 10^9'],
r'''int n,m;long long K;cin>>n>>m>>K;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;const long long INF=4000000000000000000LL;vector<vector<array<long long,2>>>d(n,vector<array<long long,2>>(m,array<long long,2>{INF,INF}));d[0][0][0]=d[0][0][1]=a[0][0];for(int i=0;i<n;++i)for(int j=0;j<m;++j)for(int prev=0;prev<2;++prev){if(i+1<n)d[i+1][j][0]=min(d[i+1][j][0],d[i][j][prev]+a[i+1][j]+(prev!=0?K:0));if(j+1<m)d[i][j+1][1]=min(d[i][j+1][1],d[i][j][prev]+a[i][j+1]+(prev!=1?K:0));}long long ans=min(d[n-1][m-1][0],d[n-1][m-1][1]);'''+OUT,('(prev!=0?K:0)','K','Charges every downward move as a turn, including the first.'),cs,turngrid,[('Har qanday yo‘l uch katak va bitta burilishdan iborat: 1+1+1+5=8.','Every route visits three cells and turns once: 1+1+1+5=8.'),('Ikki qadam ham o‘ngga; burilish yo‘q, xarajat 1+2+3=6.','Both moves go right without a turn, costing 1+2+3=6.')])
def dotproduct(t):
 v=ints(t);n,m=v[:2];a=v[2:n+2];b=v[n+2:];best=-10**18
 for k in range(1,min(n,m)+1):
  for aa in itertools.combinations(a,k):
   for bb in itertools.combinations(b,k):best=max(best,sum(x*y for x,y in zip(aa,bb)))
 return best
cs=['4 3\n2 1 -2 5\n3 0 -6\n','2 2\n-1 -1\n1 1\n']
for _ in range(24):
 n,m=R.randint(1,7),R.randint(1,7);cs.append(f'{n} {m}\n'+' '.join(str(R.randint(-5,5)) for _ in range(n))+'\n'+' '.join(str(R.randint(-5,5)) for _ in range(m))+'\n')
add('dp-maximum-nonempty-subsequence-dot-product','Bo‘sh bo‘lmagan skalyar ko‘paytma','A nonempty subsequence dot product','dynamic-programming',1800,
'a va b massivlaridan bir xil musbat uzunlikdagi qism-ketma-ketliklar tanlang. Har birida dastlabki tartib saqlanadi. Mos o‘rindagi sonlar ko‘paytmalarining yig‘indisini maksimal qiling. Hech narsa tanlamaslik taqiqlangan, shuning uchun eng katta javob manfiy bo‘lishi ham mumkin. Qism-ketma-ketliklar uzluksiz bo‘lishi shart emas.',
'Choose subsequences of the same positive length from arrays a and b, preserving order within each. Maximize the sum of products of their corresponding entries. Empty choices are forbidden, so the greatest answer may be negative. The chosen subsequences need not be contiguous in either original array.',
'Birinchi qatorda n,m. Ikkinchi qatorda a ning n elementi, uchinchi qatorda b ning m elementi.','The first line contains n,m; the second contains n entries of a and the third m entries of b.',['1 ≤ n,m ≤ 300','−1000 ≤ a_i,b_i ≤ 1000'],
r'''int n,m;cin>>n>>m;vector<long long>a(n),b(m);for(auto&x:a)cin>>x;for(auto&x:b)cin>>x;const long long NEG=LLONG_MIN/4;vector<vector<long long>>d(n+1,vector<long long>(m+1,NEG));for(int i=1;i<=n;++i)for(int j=1;j<=m;++j)d[i][j]=max({d[i-1][j],d[i][j-1],a[i-1]*b[j-1]+max(0LL,d[i-1][j-1])});long long ans=d[n][m];'''+OUT,('long long ans=d[n][m]','long long ans=max(0LL,d[n][m])','Allows choosing two empty subsequences.'),cs,dotproduct,[('[2,−2] va [3,−6] tanlovi 2·3+(−2)·(−6)=18 beradi.','Choose [2,-2] and [3,-6] to obtain 2·3+(-2)·(-6)=18.'),('Kamida bitta juft tanlash kerak; bir juft −1 beradi, ikkita juft −2 bo‘ladi.','At least one pair must be chosen: one pair scores minus one, while two score minus two.')])
def covercost(t):
 v=ints(t);L,n=v[:2];segs=[v[2+3*i:5+3*i] for i in range(n)];best=10**18
 for mask in range(1<<n):
  chosen=sorted(segs[i] for i in range(n) if mask>>i&1);reach=0;cost=0
  for l,r,c in chosen:
   if l>reach:break
   reach=max(reach,r);cost+=c
  if reach==L:best=min(best,cost)
 return best if best<10**18 else -1
cs=['10 3\n0 6 4\n4 10 5\n0 10 12\n','5 2\n0 2 1\n3 5 1\n']
for _ in range(24):
 L=R.randint(1,20);n=R.randint(1,10);segs=[]
 for i in range(n):
  l=R.randint(0,L-1);r=R.randint(l+1,L);segs.append((l,r,R.randint(1,20)))
 cs.append(f'{L} {n}\n'+''.join(f'{l} {r} {c}\n' for l,r,c in segs))
add('dp-minimum-cost-continuous-segment-cover','Kesmani eng arzon qoplash','The cheapest continuous cover','dynamic-programming',1700,
'0 dan L gacha butun haqiqiy kesmani qoplash kerak. Har bir berilgan [l_i,r_i] oraliqni c_i narxga ko‘pi bilan bir marta tanlash mumkin. Tanlangan oraliqlar birlashmasi [0,L] ning har bir nuqtasini qoplasin; faqat butun koordinatali nuqtalarni qoplash yetarli emas. Eng kichik jami narxni toping yoki mumkin bo‘lmasa -1 chiqaring. Oraliqlar chegarada tegishi ruxsat etiladi.',
'Cover every real point of [0,L] by choosing supplied closed intervals [l_i,r_i], each available once at cost c_i. Covering only integer-coordinate points is insufficient: there must be no gap anywhere in the segment. Minimize total cost, or print -1 if no complete cover exists. Intervals may touch at a shared endpoint.',
'Birinchi qatorda L va n. Keyingi n qatorda l_i,r_i,c_i.','The first line contains L,n. The next n lines contain l_i,r_i,c_i.',['1 ≤ L ≤ 200','1 ≤ n ≤ 10000','0 ≤ l_i < r_i ≤ L','1 ≤ c_i ≤ 10^9'],
r'''int L,n;cin>>L>>n;vector<tuple<int,int,long long>>a(n);for(auto&[l,r,c]:a)cin>>l>>r>>c;const long long INF=4000000000000000000LL;vector<long long>d(L+1,INF);d[0]=0;for(int x=0;x<=L;++x)for(auto [l,r,c]:a)if(l<=x&&x<r)d[r]=min(d[r],d[x]+c);long long ans=d[L]==INF?-1:d[L];'''+OUT,('l<=x&&x<r','l<x&&x<r','Rejects an interval starting exactly at the covered boundary.'),cs,covercost,[('[0,6] va [4,10] kesmalarini tanlash 4+5=9 turadi, bitta katta oraliq narxi 12.','Choose [0,6] and [4,10] for cost 4+5=9, cheaper than the full interval costing twelve.'),('(2,3) oralig‘idagi haqiqiy nuqtalar qoplanmaydi; to‘liq qoplash yo‘q.','Real points strictly between two and three remain uncovered, so no complete cover exists.')])
def leafproduct(t):
 a=ar(t)
 @functools.lru_cache(None)
 def f(l,r):return min([f(l,k)+f(k+1,r)+max(a[l:k+1])*max(a[k+1:r+1]) for k in range(l,r)],default=0)
 return f(0,len(a)-1)
arrtask('dp-minimum-product-cost-leaf-tree','Barglari berilgan daraxt narxi','A tree with prescribed leaves','dynamic-programming',1800,
'Massiv qiymatlari to‘liq ikkilik daraxt barglarining chapdan o‘ngga tartibini belgilaydi. Har ichki cho‘qqining aynan ikkita farzandi bor va bahosi chap qismidagi eng katta barg qiymati bilan o‘ng qismidagi eng katta barg qiymati ko‘paytmasidir. Barcha ichki cho‘qqilar baholari yig‘indisini minimal qiling. Bitta barg bo‘lsa ichki cho‘qqi yo‘q va narx 0.',
'The entries prescribe the left-to-right leaf order of a full binary tree, where each internal vertex has exactly two children. An internal vertex scores the greatest leaf value in its left subtree times the greatest leaf value in its right subtree. Minimize the sum of all internal scores. A single-leaf tree has no internal vertex and costs zero.',
r'''vector<vector<long long>>mx(n,vector<long long>(n)),d=mx;for(int l=0;l<n;++l)for(int r=l;r<n;++r)mx[l][r]=r==l?a[r]:max(mx[l][r-1],a[r]);for(int len=2;len<=n;++len)for(int l=0;l+len<=n;++l){int r=l+len-1;d[l][r]=LLONG_MAX;for(int k=l;k<r;++k)d[l][r]=min(d[l][r],d[l][k]+d[k+1][r]+mx[l][k]*mx[k+1][r]);}long long ans=d[0][n-1];''',('mx[l][k]*mx[k+1][r]','a[k]*a[k+1]','Uses the two boundary leaves rather than subtree maxima.'),leafproduct,[[6,2,4],[4,11]],1,15,70)
P[-1]['sampleNotesUz']=['Avval 2 va 4 barglar birlashmasi 8, keyin 6 bilan birlashish 24 beradi; jami 32.','Yagona ichki cho‘qqi bahosi 4·11=44.'];P[-1]['sampleNotesEn']=['Combine leaves two and four for eight, then join with six for twenty-four: total thirty-two.','The only internal vertex scores 4·11=44.']
# 1045–1054: resource scheduling, ratio optimization and monotone answers.
def weeks(t):
 a=tuple(ar(t))
 @functools.lru_cache(None)
 def f(a,last):
  best=0
  for i,v in enumerate(a):
   if v and i!=last:
    b=list(a);b[i]-=1;best=max(best,1+f(tuple(b),i))
  return best
 return f(a,-1)
cs=arrs([[1,2,3],[5,2,1]],0,4,5)
# Exhaustive scheduling is confined to five projects; larger cases use known totals later.
cs=[s for s in cs if ints(s)[0]<=5 and sum(ar(s))<=18]
arrtask('greedy-most-weeks-distinct-project-neighbours','Ketma-ket bir loyihada ishlamang','Avoid repeating a project next week','greedy',1400,
'Har bir element alohida loyihada qolgan bosqichlar sonidir. Har hafta istalgan loyihaning bitta bosqichini bajarasiz, ammo ketma-ket ikki haftada bir loyihani tanlay olmaysiz. Eng ko‘p nechta hafta ishlash mumkinligini toping. Bosqichlarni tugatmay to‘xtash mumkin; ishlash davri ichida bo‘sh hafta qo‘yish ruxsat etilmaydi.',
'Each entry is the number of remaining milestones in a separate project. Complete one milestone per week, never choosing the same project in consecutive weeks. Maximize the number of weeks worked. You may stop with unfinished milestones, but cannot insert idle weeks into the working period.',
r'''long long total=accumulate(a.begin(),a.end(),0LL),mx=*max_element(a.begin(),a.end());long long ans=min(total,2*(total-mx)+1);''',('2*(total-mx)+1','2*(total-mx)','Omits the final week on the dominant project.'),lambda t:0,[[1],[1]],0,4,5)
p=P[-1];p['constraintList']=['1 ≤ n ≤ 100000','0 ≤ a_i ≤ 10^9'];p['constraintListUz']=p['constraintList'].copy();p['sampleInputs']=[arrkcase([1,2,3],0).replace('3 0','3',1),arrkcase([5,2,1],0).replace('3 0','3',1)];p['testInputs']=list(dict.fromkeys(p['sampleInputs']+cs));p['oracleOutputs']=[str(weeks(s))+'\n' for s in p['testInputs']];p['expect']=p['oracleOutputs'][:2];p['sampleNotesUz']=['3,2,3,1,3,2 loyiha tartibi barcha olti bosqichni bajaradi.','1-loyihadan 4 ta, qolganlardan jami 3 ta bosqichni navbatlashtirib 7 hafta ishlash mumkin.'];p['sampleNotesEn']=['The project order 3,2,3,1,3,2 completes all six milestones.','Alternate four milestones from project one with the three milestones from other projects, working seven weeks.']
def adjacentones(t):
 s,k=t.split();k=int(k);p=[i for i,c in enumerate(s) if c=='1']
 return min(sum(abs(pos-(start+i)) for i,pos in enumerate(c)) for c in itertools.combinations(p,k) for start in range(len(s)-k+1))
cs=['1001001 2\n','111 2\n','10101 3\n']
for _ in range(25):
 n=R.randint(1,14);s=''.join(R.choice('01') for _ in range(n))
 if '1' not in s:s='1'+s[1:]
 cs.append(f'{s} {R.randint(1,s.count("1"))}\n')
add('greedy-min-adjacent-swaps-k-ones','k ta birni yonma-yon qiling','Group k ones with adjacent swaps','greedy',1900,
'Ikkilik s satri va k berilgan, satrda kamida k ta 1 borligi kafolatlangan. Bir amalda faqat yonma-yon ikki belgini almashtirish mumkin. Natijada kamida k ta 1 ketma-ket turishi uchun eng kam amallar sonini toping. Qolgan 1 lar istalgan joyda qolishi mumkin. Satr oddiy qator: oxiridan boshiga o‘tish yoki uzoq pozitsiyalarni bitta amalda almashtirish ruxsat etilmaydi.',
'Given a binary string containing at least k ones, swap adjacent characters to create a run of at least k consecutive ones using as few swaps as possible. Other ones may remain elsewhere. The string is a line, not a circle: wrapping around or swapping distant positions in one operation is forbidden.',
'Yagona qatorda s va k.','The only line contains s and k.',['1 ≤ |s| ≤ 100000','1 ≤ k ≤ number of ones in s','s ∈ {0,1}*'],
r'''string s;int k;cin>>s>>k;vector<long long>p;for(int i=0;i<(int)s.size();++i)if(s[i]=='1')p.push_back(i-(int)p.size());int m=p.size();vector<long long>sum(m+1);for(int i=0;i<m;++i)sum[i+1]=sum[i]+p[i];long long ans=LLONG_MAX;for(int l=0;l+k<=m;++l){int r=l+k-1,mid=(l+r)/2;long long c=p[mid]*(mid-l)-(sum[mid]-sum[l])+(sum[r+1]-sum[mid+1])-p[mid]*(r-mid);ans=min(ans,c);}'''+OUT,('i-(int)p.size()','i','Does not account for the consecutive positions inside the target block.'),cs,adjacentones,[('1 va 4-pozitsiyadagi birlarni yonma-yon keltirish ikki almashish talab qiladi.','The ones at positions one and four can be brought together in two adjacent swaps.'),('Satrda allaqachon ikki 1 yonma-yon turibdi; javob 0.','At least two ones are already consecutive, so no swap is needed.')])
def worstmoney(t):
 v=ints(t);n=v[0];a=[v[1+2*i:3+2*i] for i in range(n)];worst=0
 for order in itertools.permutations(a):
  balance=0;need=0
  for cost,back in order:need=max(need,cost-balance);balance+=back-cost
  worst=max(worst,need)
 return worst
cs=['3\n2 1\n5 0\n4 2\n','2\n3 4\n0 2\n']
for _ in range(22):
 n=R.randint(1,7);cs.append(str(n)+'\n'+''.join(f'{R.randint(0,12)} {R.randint(0,12)}\n' for _ in range(n)))
add('greedy-money-guaranteed-for-every-order','Har qanday tartib uchun mablag‘','Enough money in every order','greedy',1700,
'Har bir bitimni bajarishda avval cost_i to‘laysiz, keyin cashback_i qaytarib olasiz. To‘lashdan oldin mablag‘ cost_i dan kam bo‘lmasligi kerak. Bitimlar siz tanlamaydigan istalgan tartibda bir martadan bajariladi. Qaysi tartib berilishidan qat’i nazar, barcha bitimlarni tugatishga kafolat beradigan eng kichik boshlang‘ich mablag‘ni toping. Yaxshi tartibni tanlash emas, har qanday tartibga tayyor bo‘lish talab qilinadi.',
'For transaction i, first pay cost_i and then receive cashback_i. You must have at least cost_i before paying. Every transaction is performed once in an arbitrary order that you do not control. Find the smallest initial amount guaranteeing completion in every possible order, rather than only in a favourable chosen order.',
'Birinchi qatorda n, keyingi n qatorda cost_i va cashback_i.','The first line contains n. Each of the next n lines contains cost_i and cashback_i.',['1 ≤ n ≤ 100000','0 ≤ cost_i,cashback_i ≤ 10^9'],
r'''int n;cin>>n;long long loss=0,extra=0;while(n--){long long c,b;cin>>c>>b;loss+=max(0LL,c-b);extra=max(extra,min(c,b));}long long ans=loss+extra;'''+OUT,('extra=max(extra,min(c,b))','extra=max(extra,max(c,b))','Reserves the larger transaction value instead of the amount needed beyond total losses.'),cs,worstmoney,[('Jami yo‘qotish 8. 2-bitim,1-bitim,3-bitim tartibida boshlang‘ich 10 kerak; u barcha tartiblarga ham yetadi.','Total losses are eight. Order 2,1,3 requires ten initially, and ten suffices in every order.'),('Birinchi bitim darhol kelishi mumkin, shuning uchun kamida 3 kerak; bitimlar mablag‘ni kamaytirmaydi.','The cost-three transaction may come first, so at least three is required; neither transaction reduces the balance.')])
def targetinsert(t):
 v=ints(t);n,m=v[:2];target=v[2:n+2];a=v[n+2:];d=[[0]*(m+1) for _ in range(n+1)]
 for i in range(1,n+1):
  for j in range(1,m+1):d[i][j]=d[i-1][j-1]+1 if target[i-1]==a[j-1] else max(d[i-1][j],d[i][j-1])
 return n-d[n][m]
cs=['3 5\n5 1 3\n9 4 2 3 4\n','2 2\n1 2\n1 2\n','2 2\n1 2\n1 1\n']
for _ in range(25):
 target=R.sample(range(1,20),R.randint(1,10));a=[R.randint(1,20) for _ in range(R.randint(1,15))];cs.append(f'{len(target)} {len(a)}\n'+' '.join(map(str,target))+'\n'+' '.join(map(str,a))+'\n')
add('greedy-insertions-to-contain-target-subsequence','Maqsad qism-ketma-ketligini kiriting','Insert to contain the target subsequence','binary-search',1800,
'Barcha qiymatlari turli bo‘lgan target massivi va a massivi berilgan. a ning istalgan joyiga yangi butun son qo‘shish mumkin, har qo‘shish 1 amal. target a ning qism-ketma-ketligiga aylanishi uchun eng kam amallar sonini toping. Mavjud elementlar o‘chirilmaydi va tartibi saqlanadi. target elementlari ketma-ket turishi shart emas; a da takroriy qiymatlar bo‘lishi mumkin.',
'Given target with distinct values and an array a, insert integers anywhere into a, costing one operation per insertion. Minimize insertions needed to make target a subsequence of the resulting a. Existing entries cannot be deleted or reordered. Target entries need not occupy consecutive positions, and a may contain duplicates.',
'Birinchi qatorda n,m. Ikkinchi qatorda target ning n elementi, uchinchi qatorda a ning m elementi.','The first line contains n,m, then n entries of target and m entries of a.',['1 ≤ n,m ≤ 100000','1 ≤ target_i,a_i ≤ 10^9','target_i values are distinct / qiymatlar turli'],
r'''int n,m;cin>>n>>m;map<int,int>pos;for(int i=0;i<n;++i){int x;cin>>x;pos[x]=i;}vector<int>tail;while(m--){int x;cin>>x;if(!pos.count(x))continue;int v=pos[x];auto it=lower_bound(tail.begin(),tail.end(),v);if(it==tail.end())tail.push_back(v);else *it=v;}long long ans=n-(int)tail.size();'''+OUT,('lower_bound(tail.begin(),tail.end(),v)','upper_bound(tail.begin(),tail.end(),v)','Allows repeated target indices to extend the preserved subsequence.'),cs,targetinsert,[('Mavjud 3 ni saqlab, undan oldin 5 va 1 qo‘shish yetarli: ikki amal.','Preserve the existing three and insert five and one before it, using two operations.'),('target allaqachon a bilan teng, qo‘shish kerak emas.','The target already equals a, requiring no insertion.')])
from fractions import Fraction
def hire(t):
 v=ints(t);n,k=v[:2];q=v[2:n+2];w=v[n+2:];return min(max(Fraction(w[i],q[i]) for i in c)*sum(q[i] for i in c) for c in itertools.combinations(range(n),k))
def hireout(t):
 f=hire(t);return f'{f.numerator}/{f.denominator}'
cs=['3 2\n10 20 5\n70 50 30\n','2 1\n3 1\n6 3\n']
for _ in range(25):
 n=R.randint(1,9);cs.append(f'{n} {R.randint(1,n)}\n'+' '.join(str(R.randint(1,20)) for _ in range(n))+'\n'+' '.join(str(R.randint(1,100)) for _ in range(n))+'\n')
add('greedy-proportional-worker-pay-fraction','Ishchilarga mutanosib to‘lov','Proportional worker pay','greedy',1900,
'Har ishchining sifati q_i va talab qiladigan eng kam ish haqi w_i berilgan. Aynan k ishchini yollang. Yollanganlarning to‘lovi sifatlariga mutanosib bo‘lsin: bitta umumiy r koeffitsiyent bilan r·q_i to‘lanadi va bu w_i dan kam emas. Eng kichik jami to‘lovni qisqartirilgan musbat kasr numerator/denominator ko‘rinishida chiqaring. Butun natija uchun maxraj 1 bo‘lsin; haqiqiy to‘lovlar butun bo‘lishi shart emas.',
'Hire exactly k workers, where worker i has quality q_i and minimum wage w_i. Pay each hired worker r·q_i for one common rate r, with r·q_i≥w_i for every hire. Minimize total pay. Output the exact result as a reduced positive fraction numerator/denominator, using denominator one for integer results. Payments need not be integers.',
'Birinchi qatorda n,k. Ikkinchi qatorda q_i, uchinchi qatorda w_i.','The first line contains n,k; the second qualities and the third minimum wages.',['1 ≤ k ≤ n ≤ 10000','1 ≤ q_i,w_i ≤ 10000'],
r'''int n,k;cin>>n>>k;vector<pair<long long,long long>>a(n);for(auto&x:a)cin>>x.first;for(auto&x:a)cin>>x.second;sort(a.begin(),a.end(),[](auto x,auto y){return x.second*y.first<y.second*x.first;});priority_queue<long long>q;long long sum=0,num=LLONG_MAX,den=1;for(auto [quality,wage]:a){sum+=quality;q.push(quality);if((int)q.size()>k){sum-=q.top();q.pop();}if((int)q.size()==k){long long nn=sum*wage,dd=quality;if(num==LLONG_MAX||nn*den<num*dd){num=nn;den=dd;}}}long long g=gcd(num,den);cout<<num/g<<'/'<<den/g<<'\n';''',('priority_queue<long long>q','priority_queue<long long,vector<long long>,greater<long long>>q','Discards the smallest quality instead of the largest.'),cs,hireout,[('1 va 3-ishchi uchun r=7, sifatlar yig‘indisi 15; jami 105/1.','Hire workers one and three at rate seven, with quality total fifteen, for 105/1.'),('Ikkinchi ishchi yolg‘iz yollansa eng kam haq 3, natija 3/1.','Hiring only the second worker costs three, giving 3/1.')])
def runtime(t):
 v=ints(t);n,m=v[:2];a=tuple(sorted(v[2:]))
 @functools.lru_cache(None)
 def f(state):
  live=[i for i,x in enumerate(state) if x]
  if len(live)<n:return 0
  best=0
  for c in itertools.combinations(live,n):
   b=list(state)
   for i in c:b[i]-=1
   best=max(best,1+f(tuple(sorted(b))))
  return best
 return f(a)
cs=['2 3\n3 3 3\n','2 2\n1 1\n']
for _ in range(24):
 m=R.randint(1,5);n=R.randint(1,min(3,m));cs.append(f'{n} {m}\n'+' '.join(str(R.randint(1,4)) for _ in range(m))+'\n')
add('bs-maximum-simultaneous-computer-runtime','Kompyuterlar bir vaqtda ishlasin','Simultaneous computer runtime','binary-search',1700,
'n ta kompyuter va m ta batareya bor, m≥n. Batareyaning quvvati uning qancha butun daqiqa ishlashiga teng. Har daqiqada har kompyuterga bittadan batareya kerak va bir batareya bir vaqtda ikki kompyuterni ta’minlay olmaydi. Daqiqalar chegarasida batareyalarni bepul almashtirish mumkin, qayta quvvatlash yo‘q. Barcha n kompyuterni bir vaqtda uzluksiz eng ko‘p nechta butun daqiqa ishlatish mumkinligini toping.',
'Run n computers simultaneously using m batteries, m≥n. A battery lasts for its stated number of whole minutes. During each minute every computer needs one battery, and a battery cannot power two computers at once. Batteries may be swapped freely at minute boundaries, without recharging. Maximize the integer duration for which all computers can run continuously.',
'Birinchi qatorda n,m. Ikkinchi qatorda m ta batareya quvvati.','The first line contains n,m; the second contains m battery capacities.',['1 ≤ n ≤ m ≤ 100000','1 ≤ capacity_i ≤ 10^9'],
r'''int n,m;cin>>n>>m;vector<long long>a(m);for(auto&x:a)cin>>x;long long l=0,r=accumulate(a.begin(),a.end(),0LL)/n;while(l<r){long long mid=(l+r+1)/2,sum=0;for(auto x:a)sum+=min(x,mid);if(sum>=mid*n)l=mid;else r=mid-1;}long long ans=l;'''+OUT,('sum>=mid*n','sum>mid*n','Rejects exact coverage of the requested runtime.'),cs,runtime,[('Uchta 3 daqiqalik batareyani aylantirib ikki kompyuterni 4 daqiqa ishlatish mumkin; 5 uchun quvvat yetmaydi.','Rotate the three batteries to run both computers for four minutes; five minutes would need more total energy.'),('Har kompyuterga bitta bir daqiqalik batareya beriladi; jami vaqt 1.','Give each computer one one-minute battery, for runtime one.')])
def rested(t):
 v=ints(t);n,goal=v[:2];events=[]
 for i in range(n):
  speed,batch,rest=v[2+3*i:5+3*i]
  for item in range(1,goal+1):events.append(item*speed+((item-1)//batch)*rest)
 return sorted(events)[goal-1]
cs=['2 5\n1 2 3\n2 1 1\n','1 3\n2 3 4\n']
for _ in range(25):
 n=R.randint(1,5);cs.append(f'{n} {R.randint(1,30)}\n'+''.join(f'{R.randint(1,6)} {R.randint(1,5)} {R.randint(0,10)}\n' for _ in range(n)))
add('bs-production-machines-with-batch-rests','Dam oladigan ishlab chiqaruvchilar','Machines with batch rests','binary-search',1700,
'n ta mashina bir vaqtda 0 vaqtda ish boshlaydi. i-mashina har buyumga t_i vaqt sarflaydi; ketma-ket b_i buyumdan keyin r_i vaqt dam oladi va shu siklni takrorlaydi. Kamida M ta buyum tayyor bo‘ladigan eng kichik butun vaqtni toping. Buyum tugashi bilan hisoblanadi; oxirgi buyumdan keyingi damni kutish shart emas. Mashinalar bir-biridan mustaqil ishlaydi.',
'All n machines start at time zero. Machine i takes t_i time per item, rests r_i time units after every b_i consecutive items, then repeats. Find the earliest integer time at which at least M items are completed in total. Count an item as soon as it finishes, without waiting for the following rest. Machines operate independently.',
'Birinchi qatorda n,M. Keyingi n qatorda t_i,b_i,r_i.','The first line contains n,M. The next n lines contain t_i,b_i,r_i.',['1 ≤ n ≤ 100000','1 ≤ M ≤ 10^9','1 ≤ t_i,b_i ≤ 10^6','0 ≤ r_i ≤ 10^9'],
r'''int n;long long goal;cin>>n>>goal;vector<array<long long,3>>a(n);for(auto&x:a)cin>>x[0]>>x[1]>>x[2];auto ok=[&](long long T){long long total=0;for(auto x:a){long long t=x[0],b=x[1],r=x[2],cycle=t*b+r;total+=T/cycle*b+min(b,T%cycle/t);if(total>=goal)return true;}return false;};long long l=0,r=1;while(!ok(r))r*=2;while(l<r){long long m=(l+r)/2;if(ok(m))r=m;else l=m+1;}long long ans=l;'''+OUT,('min(b,T%cycle/t)','T%cycle/t','Counts extra production during the rest portion of a cycle.'),cs,rested,[('Birinchi mashina 1,2,6 da, ikkinchisi 2,5 da buyum beradi; beshinchisi 6 vaqtda tayyor.','The first machine completes at one,two,six and the second at two,five; the fifth item is ready at six.'),('Uchinchi buyum 6 da tugaydi, undan keyingi damni kutish shart emas.','The third item finishes at six; its subsequent rest need not be waited out.')])
def watering(t):
 initial=tuple(sorted(ar(t)));limit=max(initial)+2;q=collections.deque([(initial,0)]);seen={(initial,0)}
 while q:
  state,day=q.popleft()
  if state[0]==state[-1]:return day
  inc=1 if day%2==0 else 2
  successors=[state]
  for i,x in enumerate(state):
   if x+inc<=limit:
    b=list(state);b[i]+=inc;successors.append(tuple(sorted(b)))
  for st in successors:
   key=(st,(day+1)%2)
   if key not in seen:seen.add(key);q.append((st,day+1))
cs=arrs([[1,2,4],[5,5]],1,5,4);cs=[s for s in cs if ints(s)[0]<=4]
arrtask('bs-equal-heights-odd-even-watering','Toq va juft kunlarda sug‘oring','Watering on odd and even days','binary-search',1900,
'Toq raqamli kunlarda istalgan bitta daraxtni 1 birlik, juft kunlarda esa 2 birlik o‘stirishingiz mumkin. Har kuni amalni tashlab ketish ham mumkin. Eng kam nechta kun ichida barcha daraxt balandliklarini tenglashtirish mumkinligini toping. 1-kun toq kundir, balandlik kamaytirilmaydi. Bitta kunda bir nechta daraxtga amal qilish yoki toq kunda 2 birlik o‘stirish mumkin emas.',
'On an odd-numbered day you may increase one tree height by one, and on an even-numbered day by two. Skipping a day is allowed. Find the fewest elapsed days needed to make all heights equal. Day one is odd. Heights cannot decrease, and you cannot act on multiple trees in one day or change the permitted daily increase.',
r'''long long mx=*max_element(a.begin(),a.end()),ans=LLONG_MAX;for(long long H:{mx,mx+1}){auto ok=[&](long long days){long long ones=0,twos=0;for(auto x:a){ones+=(H-x)%2;twos+=(H-x)/2;}return ones+2*max(0LL,twos-days/2)<=(days+1)/2;};long long l=0,r=1;while(!ok(r))r*=2;while(l<r){long long m=(l+r)/2;if(ok(m))r=m;else l=m+1;}ans=min(ans,l);}''',('ones+2*max(0LL,twos-days/2)','ones+max(0LL,twos-days/2)','Replaces a missing two-unit action with only one one-unit day.'),lambda t:0,[[1],[1]],1,5,4)
p=P[-1];p['testInputs']=cs;p['oracleOutputs']=[str(watering(s))+'\n' for s in cs];p['sampleInputs']=cs[:2];p['expect']=p['oracleOutputs'][:2];p['constraintList']=['1 ≤ n ≤ 100000','1 ≤ a_i ≤ 10^9'];p['constraintListUz']=p['constraintList'].copy();p['sampleNotesUz']=['1-kuni birinchi daraxtni 1, 2-kuni ikkinchisini 2, 4-kuni birinchisini 2 o‘stiring: 4,4,4.','Ikkala balandlik allaqachon teng, javob 0.'];p['sampleNotesEn']=['Increase tree one by one on day one, tree two by two on day two, then tree one by two on day four.','The heights are already equal, so zero days are needed.']
def race(t):
 v=ints(t);n,N,C=v[:3];tires=[tuple(v[3+2*i:5+2*i]) for i in range(n)]
 @functools.lru_cache(None)
 def f(left,last,streak):
  if left==0:return 0
  options=[]
  if last>=0:options.append(tires[last][0]*tires[last][1]**streak+f(left-1,last,streak+1))
  for i,(first,r) in enumerate(tires):options.append((C if last>=0 else 0)+first+f(left-1,i,1))
  return min(options)
 return f(N,-1,0)
cs=['2 4 5\n2 3\n3 4\n','1 3 0\n1 2\n']
for _ in range(24):
 n=R.randint(1,4);cs.append(f'{n} {R.randint(1,10)} {R.randint(0,15)}\n'+''.join(f'{R.randint(1,10)} {R.randint(2,4)}\n' for _ in range(n)))
add('dp-race-tires-changing-cost','Shinalarni qachon almashtirish','When to change racing tyres','dynamic-programming',1900,
'Har bir shina turi uchun f_i,r_i berilgan. Yangi shu turdagi shina ketma-ket j-lapda f_i·r_i^(j−1) vaqt sarflaydi. Ikki lap orasida shinani yangi istalgan turga almashtirish C vaqt turadi va eskirishni qayta boshlaydi. Har turdan cheksiz yangi shina bor. Aynan N lapni eng qisqa vaqtda tugating. Birinchi shina bepul o‘rnatiladi, oxirgi lapdan keyin almashtirish kerak emas.',
'A fresh tyre of type i takes f_i·r_i^(j−1) time on its j-th consecutive lap. Between laps you may pay C to replace it with a fresh tyre of any type, restarting wear. Fresh tyres of every type are unlimited. Minimize the time for exactly N laps. The first tyre is installed free, and no change after the final lap is needed.',
'Birinchi qatorda turlar soni n, laplar soni N va C. Keyingi n qatorda f_i,r_i.','The first line contains the number of types n, lap count N and change cost C. The next n lines contain f_i,r_i.',['1 ≤ n ≤ 1000','1 ≤ N ≤ 1000','1 ≤ f_i ≤ 100000','2 ≤ r_i ≤ 10','0 ≤ C ≤ 100000'],
r'''int n,N;long long C;cin>>n>>N>>C;vector<pair<long long,long long>>a(n);long long fresh=LLONG_MAX;for(auto&[f,r]:a){cin>>f>>r;fresh=min(fresh,f);}const long long INF=4000000000000000000LL;vector<long long>best(N+1,INF);int longest=0;for(auto [f,r]:a){long long lap=f,sum=0;for(int len=1;len<=N;++len){if(len>1&&lap>fresh+C)break;sum+=lap;best[len]=min(best[len],sum);longest=max(longest,len);if(lap>(fresh+C)/r&&len>=1)break;lap*=r;}}vector<long long>d(N+1,INF);d[0]=0;for(int i=1;i<=N;++i)for(int len=1;len<=min(i,longest);++len)d[i]=min(d[i],d[i-len]+best[len]+(i==len?0:C));long long ans=d[N];'''+OUT,('(i==len?0:C)','C','Charges a tyre change before the first lap.'),cs,race,[('Birinchi turda 2+6 vaqtli ikki lap, almashtirish 5, yana 2+6: jami 21.','Do two laps on type one for 2+6, change for five, then repeat 2+6: twenty-one.'),('Almashtirish bepul; har lapga yangi shina bilan bittadan vaqt sarflanadi, jami 3.','Changes are free, so use a fresh tyre each lap for total time three.')])
def beauty(t):
 v=ints(t);n,q=v[:2];a=[v[2+2*i:4+2*i] for i in range(n)];bud=v[2+2*n:];return '\n'.join(str(max([0]+[b for p,b in a if p<=x])) for x in bud)
cs=['3 3\n2 5\n1 2\n3 4\n0 2 3\n','1 2\n5 0\n5 4\n']
for _ in range(25):
 n=R.randint(1,15);q=5;cs.append(f'{n} {q}\n'+''.join(f'{R.randint(0,20)} {R.randint(0,30)}\n' for i in range(n))+' '.join(str(R.randint(0,25)) for i in range(q))+'\n')
add('bs-item-max-beauty-with-budget','Byudjet ichidagi eng chiroyli buyum','The most beautiful affordable item','binary-search',1400,
'Har bir buyumning narxi p_i va chiroylilik bahosi b_i berilgan. Har bir x byudjet so‘rovi uchun ko‘pi bilan bitta buyum tanlab, narxi x dan oshmaydiganlar ichidagi eng katta bahoni chiqaring. Hech bir buyum mos kelmasa javob 0. Har bir so‘rov mustaqil: avvalgi tanlov buyumni sotib yubormaydi. Aynan byudjetga teng narx ham ruxsat etiladi.',
'Each item has price p_i and beauty b_i. For every budget x, choose at most one item and output the greatest beauty among items priced at most x. Output zero when no item is affordable. Queries are independent and do not remove items from stock. An item priced exactly at the budget is affordable.',
'Birinchi qatorda n,q. Keyingi n qatorda narx va baho. Oxirgi qatorda q ta byudjet.','The first line contains n,q. The next n lines contain price,beauty. The last line contains q budgets.',['1 ≤ n,q ≤ 100000','0 ≤ p_i,b_i,x ≤ 10^9'],
r'''int n,q;cin>>n>>q;vector<pair<long long,long long>>a(n);for(auto&[p,b]:a)cin>>p>>b;sort(a.begin(),a.end());vector<long long>price(n),best(n);for(int i=0;i<n;++i){price[i]=a[i].first;best[i]=max(i?best[i-1]:0LL,a[i].second);}while(q--){long long x;cin>>x;int i=upper_bound(price.begin(),price.end(),x)-price.begin()-1;cout<<(i>=0?best[i]:0)<<'\n';}''',('upper_bound(price.begin(),price.end(),x)','lower_bound(price.begin(),price.end(),x)','Rejects prices exactly equal to the budget.'),cs,beauty,[('Byudjetlar 0,2,3 uchun eng katta baholar 0,5,5; eng qimmat buyum har doim eng chiroyli emas.','Budgets zero,two,three yield beauties zero,five,five; the most expensive item is not necessarily best.'),('Mavjud buyum bahosi 0, shuning uchun ikkala so‘rovga ham 0.','The only item has beauty zero, so both queries return zero.')])
# 1055–1064: binary grids and exact integer geometry.
def matrixinput(a):return f'{len(a)} {len(a[0])}\n'+''.join(' '.join(map(str,row))+'\n' for row in a)
def matrixparse(t):
 v=ints(t);n,m=v[:2];return [v[2+i*m:2+(i+1)*m] for i in range(n)]
def matrixcases(samples,hi=1,limit=5):return [matrixinput(a) for a in samples+[[[0]],[[hi]],[[hi]*4],[[0] for _ in range(4)]]+[[[R.randint(0,hi) for _ in range(m)] for _ in range(n)] for n,m in [(R.randint(1,limit),R.randint(1,limit)) for _ in range(24)]]]
MIN='int n,m;cin>>n>>m;vector<vector<int>>a(n,vector<int>(m));for(auto&r:a)for(auto&x:r)cin>>x;'
def matadd(slug,uz,en,topic,rating,du,de,body,mut,cases,oracle,notes,cons=None):
 add(slug,uz,en,topic,rating,'n×m jadval berilgan. '+du+' Kataklar 1 dan raqamlangan qator va ustunlar orqali belgilanadi. Jadvalning tashqarisidagi kataklar mavjud emas.',
'You are given an n by m grid. '+de+' Cells are identified by one-based row and column numbers. Positions outside the given grid do not exist.',
'Birinchi qatorda n,m. Keyingi n qatorda m tadan katak qiymati.','The first line contains n,m. Each of the next n lines contains m cell values.',cons or ['1 ≤ n,m ≤ 100','a_i,j ∈ {0,1}'],MIN+body+OUT,mut,cases,oracle,notes)
def farwater(t):
 a=matrixparse(t);land=[(i,j) for i,row in enumerate(a) for j,x in enumerate(row) if x];water=[(i,j) for i,row in enumerate(a) for j,x in enumerate(row) if not x]
 return max(min(abs(i-x)+abs(j-y) for x,y in land) for i,j in water) if land and water else -1
matadd('grid-farthest-water-from-land','Quruqlikdan eng uzoq suv','Water furthest from land','graphs',1400,
'1 quruqlik, 0 suv. Har suv katagi uchun eng yaqin quruqlikkacha eng qisqa to‘rt yo‘nalishli masofani oling va shu masofalar orasidagi eng kattasini toping. Istalgan katakdan o‘tish mumkin, to‘siq yo‘q. Masofa qadamlar sonidir. Quruqlik yoki suv umuman bo‘lmasa -1 chiqaring.',
'One means land and zero means water. For every water cell take its shortest four-directional distance to land, then output the greatest such distance. Any cell may be crossed; there are no blocked cells. Distance counts steps. Print -1 if the grid has no land or no water.',
r'''vector<vector<int>>d(n,vector<int>(m,-1));queue<pair<int,int>>q;int land=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]){d[i][j]=0;q.emplace(i,j);land++;}long long ans=-1;if(land&&land<n*m){int dx[]={1,-1,0,0},dy[]={0,0,1,-1};while(!q.empty()){auto [i,j]=q.front();q.pop();for(int z=0;z<4;++z){int x=i+dx[z],y=j+dy[z];if(x>=0&&x<n&&y>=0&&y<m&&d[x][y]<0){d[x][y]=d[i][j]+1;ans=max(ans,1LL*d[x][y]);q.emplace(x,y);}}}}''',('d[x][y]=d[i][j]+1','d[x][y]=d[i][j]+2','Charges two units for a single grid step.'),matrixcases([[[1,0,1],[0,0,0],[1,0,1]],[[1,1],[1,1]]]),farwater,[('Markaziy suv katagidan har bir burchakdagi quruqlikkacha 2 qadam; boshqa suvlar yaqinroq.','The centre water cell is two steps from the corner land cells; other water cells are nearer.'),('Hamma katak quruqlik, suv katagi yo‘q; javob −1.','Every cell is land, so no water cell exists and the answer is minus one.')])
def islands(a):
 n=len(a);m=len(a[0]);seen=set();ans=0
 for i in range(n):
  for j in range(m):
   if not a[i][j] or (i,j) in seen:continue
   ans+=1;stack=[(i,j)];seen.add((i,j))
   while stack:
    x,y=stack.pop()
    for u,v in [(x+1,y),(x-1,y),(x,y+1),(x,y-1)]:
     if 0<=u<n and 0<=v<m and a[u][v] and (u,v) not in seen:seen.add((u,v));stack.append((u,v))
 return ans
def disconnect(t):
 a=matrixparse(t);ones=[(i,j) for i,row in enumerate(a) for j,x in enumerate(row) if x]
 for k in range(len(ones)+1):
  for cut in itertools.combinations(ones,k):
   b=[r.copy() for r in a]
   for i,j in cut:b[i][j]=0
   if islands(b)!=1:return k
matadd('grid-min-removals-stop-single-island','Yagona orolni buzish','Stop having exactly one island','graphs',1800,
'1 kataklar quruqlik, 0 suv. Orol — to‘rt yo‘nalish orqali bog‘langan maksimal quruqlik komponenti. Bir amalda bitta 1 ni 0 ga aylantiring. Orollar soni aynan 1 bo‘lmasligi uchun eng kam amallar sonini toping. Natijada 0 ta orol ham ruxsat etiladi; dastlab orollar soni 1 bo‘lmasa, hech amal kerak emas.',
'One cells are land and zero cells water. An island is a maximal four-directionally connected land component. In one operation change a land cell to water. Minimize operations until the island count is not exactly one. Zero islands is an acceptable result; if the original count is already different from one, no operation is needed.',
r'''auto components=[&](){vector<vector<bool>>seen(n,vector<bool>(m));int cnt=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]&&!seen[i][j]){cnt++;queue<pair<int,int>>q;q.emplace(i,j);seen[i][j]=true;while(!q.empty()){auto [x,y]=q.front();q.pop();for(auto [u,v]:vector<pair<int,int>>{{x+1,y},{x-1,y},{x,y+1},{x,y-1}})if(u>=0&&u<n&&v>=0&&v<m&&a[u][v]&&!seen[u][v]){seen[u][v]=true;q.emplace(u,v);}}}return cnt;};long long ans=components()!=1?0:2;if(ans)for(int i=0;i<n;++i)for(int j=0;j<m;++j)if(a[i][j]){a[i][j]=0;if(components()!=1)ans=1;a[i][j]=1;}''',('components()!=1','components()>1','Does not accept removing all land to leave zero islands.'),matrixcases([[[1,1],[1,1]],[[1,0,1]]],limit=4),disconnect,[('Bitta katak o‘chirilsa qolgan uchta hali bog‘langan; qarama-qarshi ikki burchakni olib tashlash ikki orol beradi.','Removing one cell leaves the other three connected; removing two opposite corners leaves two islands.'),('Dastlab ikkita alohida orol bor; javob 0.','There are already two separate islands, so no operation is required.')],cons=['1 ≤ n,m ≤ 12','a_i,j ∈ {0,1}'])
def incpaths(t):
 a=matrixparse(t);n=len(a);m=len(a[0])
 def f(i,j):return 1+sum(f(x,y) for x,y in [(i+1,j),(i-1,j),(i,j+1),(i,j-1)] if 0<=x<n and 0<=y<m and a[x][y]>a[i][j])
 return sum(f(i,j) for i in range(n) for j in range(m))%1000000007
matadd('dp-count-increasing-grid-paths','O‘suvchi jadval yo‘llari soni','Count increasing grid paths','dynamic-programming',1700,
'Kataklardan tuzilgan, har qadamda to‘rt yon qo‘shnidan biriga o‘tadigan va qiymatlari qat’iy o‘sadigan bo‘sh bo‘lmagan yo‘llarni sanang. Boshlanish va tugash istalgan katakda. Bitta katakdan iborat yo‘l ham hisoblanadi. Yo‘llar kataklar tartibi bilan farqlanadi; bir xil qiymatli qo‘shniga o‘tish mumkin emas. Javobni 10^9+7 modulida chiqaring.',
'Count nonempty paths that move between four-directionally adjacent cells and have strictly increasing values at every step. They may start and finish anywhere. A singleton cell is also a path. Paths differ by their ordered cell sequences; moving to an equal-valued neighbour is forbidden. Output the count modulo 10^9+7.',
r'''const long long M=1000000007;vector<vector<long long>>d(n,vector<long long>(m,-1));function<long long(int,int)>f=[&](int i,int j){if(d[i][j]>=0)return d[i][j];long long ans=1;for(auto [x,y]:vector<pair<int,int>>{{i+1,j},{i-1,j},{i,j+1},{i,j-1}})if(x>=0&&x<n&&y>=0&&y<m&&a[x][y]>a[i][j])ans=(ans+f(x,y))%M;return d[i][j]=ans;};long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<m;++j)ans=(ans+f(i,j))%M;''',('long long ans=1','long long ans=0','Forgets every singleton path.'),matrixcases([[[1,1],[3,4]],[[2]]],hi=9,limit=4),incpaths,[('4 ta bir katakli, 3 ta ikki katakli va 1 ta uch katakli yo‘l bor: jami 8.','There are four singleton paths, three two-cell paths and one three-cell path, totalling eight.'),('Yagona katakning o‘zi bitta o‘suvchi yo‘l hisoblanadi.','The only cell itself forms one increasing path.')],cons=['1 ≤ n,m ≤ 100','0 ≤ a_i,j ≤ 10^9'])
def magic(t):
 a=matrixparse(t);n=len(a);m=len(a[0]);ans=0
 for i in range(n-2):
  for j in range(m-2):
   b=[row[j:j+3] for row in a[i:i+3]]
   if sorted(sum(b,[]))!=list(range(1,10)):continue
   lines=[sum(r) for r in b]+[sum(b[x][y] for x in range(3)) for y in range(3)]+[sum(b[x][x] for x in range(3)),sum(b[x][2-x] for x in range(3))]
   ans+=len(set(lines))==1
 return ans
matadd('grid-count-three-by-three-magic-squares','3×3 sehrli kvadratlar','Three-by-three magic squares','foundations',1300,
'3×3 uzluksiz kvadrat bo‘laklar orasidan 1 dan 9 gacha har bir son aynan bir martadan qatnashadigan va barcha uch qator, uch ustun hamda ikkala diagonal yig‘indilari teng bo‘lganlarini sanang. Jadvaldagi boshqa kataklar ahamiyatsiz. Bo‘laklar joylashgan yuqori chap katagi bilan farqlanadi; jadval o‘lchami 3 dan kichik bo‘lsa javob 0.',
'Count contiguous 3×3 blocks containing each integer one through nine exactly once, with equal sums in all three rows, all three columns and both diagonals. Cells outside a candidate block do not matter. Placements differ by their top-left cells. If a grid dimension is smaller than three, the answer is zero.',
r'''long long ans=0;for(int i=0;i+2<n;++i)for(int j=0;j+2<m;++j){set<int>s;for(int x=0;x<3;++x)for(int y=0;y<3;++y)s.insert(a[i+x][j+y]);bool ok=s.size()==9&&*s.begin()==1&&*s.rbegin()==9;for(int x=0;x<3;++x){int row=0,col=0;for(int y=0;y<3;++y){row+=a[i+x][j+y];col+=a[i+y][j+x];}ok=ok&&row==15&&col==15;}ok=ok&&(a[i][j]+a[i+1][j+1]+a[i+2][j+2]==15)&&(a[i][j+2]+a[i+1][j+1]+a[i+2][j]==15);ans+=ok;}''',('s.size()==9&&*s.begin()==1&&*s.rbegin()==9','true','Ignores the requirement that all digits one through nine appear exactly once.'),matrixcases([[[4,3,8,4],[9,5,1,9],[2,7,6,2]],[[5,5,5],[5,5,5],[5,5,5]]],hi=9,limit=5),magic,[('Chapdagi 3×3 bo‘lakda barcha sakkiz yig‘indi 15; o‘ngdagida diagonallar mos emas.','The left block has all eight sums equal to fifteen; the right block fails its diagonals.'),('Yig‘indilar teng bo‘lsa ham 5 takrorlangan, 1…9 talabi bajarilmaydi.','Although the sums agree, repeated fives violate the one-through-nine requirement.')],cons=['1 ≤ n,m ≤ 100','0 ≤ a_i,j ≤ 15'])
def maxrectangle(t):
 a=matrixparse(t);n=len(a);m=len(a[0]);return max([0]+[(r-l+1)*(y-x+1) for l in range(n) for r in range(l,n) for x in range(m) for y in range(x,m) if all(a[i][j] for i in range(l,r+1) for j in range(x,y+1))])
matadd('stack-largest-all-one-grid-rectangle','Eng katta birli to‘rtburchak','The largest all-one rectangle','data-structures',1800,
'Barcha kataklari 1 bo‘lgan, tomonlari jadval chegaralariga parallel to‘rtburchak kataklar bo‘lagining eng katta yuzini toping. Yuza kataklar soni bilan o‘lchanadi. Kvadrat bo‘lishi shart emas, eni yoki bo‘yi 1 bo‘lishi mumkin. Birorta 1 bo‘lmasa 0 chiqaring; tanlangan bo‘lak ichida birorta ham 0 bo‘lishiga ruxsat berilmaydi.',
'Find the greatest area of an axis-aligned rectangular block consisting entirely of one cells. Area is the number of selected cells. The rectangle need not be square; width or height one is allowed. Output zero when there is no one-cell. No zero may lie anywhere inside the selected rectangle.',
r'''vector<int>h(m+1);long long ans=0;for(int i=0;i<n;++i){for(int j=0;j<m;++j)h[j]=a[i][j]?h[j]+1:0;vector<int>st;for(int j=0;j<=m;++j){while(!st.empty()&&h[st.back()]>h[j]){int k=st.back();st.pop_back();int left=st.empty()?-1:st.back();ans=max(ans,1LL*h[k]*(j-left-1));}st.push_back(j);}}''',('(j-left-1)','(j-left)','Uses a rectangle one column too wide.'),matrixcases([[[1,0,1,0,0],[1,0,1,1,1],[1,1,1,1,1],[1,0,0,1,0]],[[0]]],limit=5),maxrectangle,[('2 va 3-qatorlar, 3…5-ustunlar 2×3 to‘rtburchak beradi; yuza 6.','Rows two through three and columns three through five form a 2×3 rectangle of area six.'),('Yagona katak 0, mos to‘rtburchak yo‘q.','The only cell is zero, so no all-one rectangle exists.')])
def pointdistance(t):
 v=ints(t);n,D=v[:2];a=list(zip(v[2::2],v[3::2]));return sum((x-u)**2+(y-w)**2==D*D for (x,y),(u,w) in itertools.combinations(a,2))
cs=['3 5\n0 0\n3 4\n0 5\n','2 0\n1 1\n1 1\n']
for _ in range(25):
 a=[(R.randint(-5,5),R.randint(-5,5)) for i in range(R.randint(1,20))];cs.append(f'{len(a)} {R.randint(0,10)}\n'+''.join(f'{x} {y}\n' for x,y in a))
add('geo-count-point-pairs-exact-distance','Masofasi aynan D bo‘lgan juftlar','Pairs at exact distance D','geometry',1200,
'Tekislikda n ta raqamlangan nuqta va manfiy bo‘lmagan D berilgan. Evklid masofasi aynan D bo‘lgan turli indeksli tartiblanmagan nuqtalar juftlarini sanang. Koordinatalari teng nuqtalar alohida indekslarda kelishi mumkin; D=0 bo‘lsa bunday juftlar hisoblanadi. Yaqinlashtirib emas, aniq tenglik talab qilinadi. Har bir juft bir marta olinadi.',
'Count unordered pairs of distinct point indices whose Euclidean distance is exactly the nonnegative integer D. Separate indices may have identical coordinates, and such pairs qualify when D=0. Equality is exact rather than approximate. Each unordered pair is counted once, regardless of endpoint order.',
'Birinchi qatorda n,D. Keyingi n qatorda x_i,y_i.','The first line contains n,D. The next n lines contain point coordinates.',['1 ≤ n ≤ 1000','0 ≤ D ≤ 10^6','−10^6 ≤ x_i,y_i ≤ 10^6'],
r'''int n;long long D;cin>>n>>D;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=0;for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){long long dx=a[i].first-a[j].first,dy=a[i].second-a[j].second;ans+=(dx*dx+dy*dy==D*D);}'''+OUT,('dx*dx+dy*dy==D*D','llabs(dx)+llabs(dy)==D','Uses Manhattan distance instead of Euclidean distance.'),cs,pointdistance,[('(0,0) bilan (3,4) va (0,0) bilan (0,5) juftlari masofasi 5: jami 2.','Pairs from (0,0) to (3,4) and to (0,5) each have distance five, giving two.'),('Indekslar turli, koordinatalar teng; masofa 0 bo‘lgan bitta juft bor.','Distinct indices at equal coordinates form one pair at distance zero.')])
def unionperimeter(t):
 v=ints(t);n=v[0];cells=set()
 for i in range(n):
  x1,y1,x2,y2=v[1+4*i:5+4*i];cells|={(x,y) for x in range(x1,x2) for y in range(y1,y2)}
 return sum((x+dx,y+dy) not in cells for x,y in cells for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)])
cs=['2\n0 0 1 1\n1 0 2 1\n','2\n0 0 2 2\n0 0 2 2\n']
for _ in range(24):
 n=R.randint(1,7);rect=[]
 for i in range(n):
  x,y=R.randint(-5,4),R.randint(-5,4);rect.append((x,y,R.randint(x+1,6),R.randint(y+1,6)))
 cs.append(str(n)+'\n'+''.join(' '.join(map(str,r))+'\n' for r in rect))
add('geo-union-of-rectangles-perimeter','To‘rtburchaklar birlashmasi chegarasi','The perimeter of a rectangle union','geometry',2000,
'Tomonlari koordinata o‘qlariga parallel n ta yopiq to‘rtburchak berilgan. Ular birlashmasining tashqi va ichki bo‘shliqlar bilan tutash barcha chegaralari umumiy uzunligini toping. Ustma-ust tushgan maydon ichidagi qirralar hisoblanmaydi. Umumiy qirra bo‘ylab yonma-yon turgan ikki to‘rtburchak orasidagi chegara ham olinmaydi; faqat burchakda tegish chegaralar uzunligini kamaytirmaydi.',
'Find the total boundary length of the union of axis-aligned rectangles, including boundaries around any holes. Edges inside overlapping covered regions do not count. A shared edge between adjacent rectangles is not part of the union boundary, while touching at a corner does not reduce boundary length. Rectangles may overlap or coincide.',
'Birinchi qatorda n. Keyingi n qatorda x_1,y_1,x_2,y_2, bunda x_1<x_2 va y_1<y_2.','The first line contains n. The next n lines contain x_1,y_1,x_2,y_2 with x_1<x_2 and y_1<y_2.',['1 ≤ n ≤ 200','−10^9 ≤ coordinates ≤ 10^9'],
r'''int n;cin>>n;vector<array<long long,4>>a(n);vector<long long>xs,ys;for(auto&r:a){cin>>r[0]>>r[1]>>r[2]>>r[3];xs.push_back(r[0]);xs.push_back(r[2]);ys.push_back(r[1]);ys.push_back(r[3]);}sort(xs.begin(),xs.end());xs.erase(unique(xs.begin(),xs.end()),xs.end());sort(ys.begin(),ys.end());ys.erase(unique(ys.begin(),ys.end()),ys.end());int X=xs.size(),Y=ys.size();vector<vector<int>>d(X+1,vector<int>(Y+1));for(auto r:a){int l=lower_bound(xs.begin(),xs.end(),r[0])-xs.begin(),rr=lower_bound(xs.begin(),xs.end(),r[2])-xs.begin(),b=lower_bound(ys.begin(),ys.end(),r[1])-ys.begin(),t=lower_bound(ys.begin(),ys.end(),r[3])-ys.begin();d[l][b]++;d[rr][b]--;d[l][t]--;d[rr][t]++;}for(int i=0;i<X;++i)for(int j=0;j<Y;++j)d[i][j]+=(i?d[i-1][j]:0)+(j?d[i][j-1]:0)-(i&&j?d[i-1][j-1]:0);long long ans=0;for(int i=0;i+1<X;++i)for(int j=0;j+1<Y;++j)if(d[i][j]>0){if(i==0||d[i-1][j]==0)ans+=ys[j+1]-ys[j];if(i+1==X-1||d[i+1][j]==0)ans+=ys[j+1]-ys[j];if(j==0||d[i][j-1]==0)ans+=xs[i+1]-xs[i];if(j+1==Y-1||d[i][j+1]==0)ans+=xs[i+1]-xs[i];}'''+OUT,('if(d[i][j]>0)','if(d[i][j]==1)','Loses boundary segments of regions covered by more than one rectangle.'),cs,unionperimeter,[('Yonma-yon ikki birlik kvadrat 2×1 shakl bo‘lib, perimetri 6.','The adjacent unit squares form a 2×1 rectangle with perimeter six.'),('Ikki bir xil 2×2 to‘rtburchak bir marta qoplanadi; perimetr 8.','Coincident 2×2 rectangles have union perimeter eight, counted once.')])
def minbox(t):
 v=ints(t);a=list(zip(v[1::2],v[2::2]));n=len(a);best=10**30
 for k in range(min(2,n-1)+1):
  for cut in itertools.combinations(range(n),k):
   b=[p for i,p in enumerate(a) if i not in cut];best=min(best,(max(x for x,y in b)-min(x for x,y in b))*(max(y for x,y in b)-min(y for x,y in b)))
 return best
cs=['5\n0 0\n0 2\n3 0\n3 2\n100 100\n','3\n0 0\n1 2\n2 0\n']
for _ in range(25):
 a=R.sample([(x,y) for x in range(-5,6) for y in range(-5,6)],R.randint(1,20));cs.append(str(len(a))+'\n'+''.join(f'{x} {y}\n' for x,y in a))
add('geo-min-bounding-area-remove-two-points','Ikki nuqtani olib kichik quti','A smaller box after two removals','geometry',1500,
'Turli koordinatali nuqtalardan ko‘pi bilan ikkitasini olib tashlang, lekin kamida bitta nuqta qolsin. Qolganlarini ichiga yoki chegarasiga oladigan eng kichik o‘qlarga parallel to‘rtburchak yuzini minimal qiling. Nol eni yoki nol bo‘yi ruxsat etiladi va yuza 0 bo‘ladi. Nuqtalarni surish mumkin emas; hech narsa olib tashlamaslik ham mumkin.',
'Remove at most two distinct points while leaving at least one point. Minimize the area of the smallest axis-aligned rectangle containing all remaining points on or inside its boundary. Zero width or height is allowed and gives area zero. Points cannot be moved, and removing none is permitted.',
'Birinchi qatorda n, keyingi n qatorda x_i,y_i.','The first line contains n. The next n lines contain x_i,y_i.',['1 ≤ n ≤ 100','−10^9 ≤ x_i,y_i ≤ 10^9','Nuqtalar turli / points are distinct'],
r'''int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=LLONG_MAX;for(int b=-1;b<n;++b)for(int c=-1;c<n;++c){if(b>=0&&c>=0&&c<=b)continue;long long lx=LLONG_MAX,ly=lx,rx=LLONG_MIN,ry=rx;int remain=0;for(int i=0;i<n;++i)if(i!=b&&i!=c){remain++;lx=min(lx,a[i].first);rx=max(rx,a[i].first);ly=min(ly,a[i].second);ry=max(ry,a[i].second);}if(remain)ans=min(ans,(rx-lx)*(ry-ly));}'''+OUT,('(rx-lx)*(ry-ly)','2*(rx-lx+ry-ly)','Minimizes perimeter instead of area.'),cs,minbox,[('(100,100) va qolgan to‘rtta burchakdan bittasini olib tashlash bilan 3×2 chegaraviy quti qoladi; yuza 6.','Remove (100,100) and one other corner, leaving a 3×2 bounding box of area six.'),('Ikkita nuqtani olib tashlab bitta nuqta qoldirish mumkin; yuza 0.','Remove two points and retain a singleton, whose bounding area is zero.')])
def righttriangles(t):
 v=ints(t);a=list(zip(v[1::2],v[2::2]));ans=0
 for pts in itertools.combinations(a,3):
  d=sorted((x-u)**2+(y-v)**2 for (x,y),(u,v) in itertools.combinations(pts,2));ans+=d[0]>0 and d[0]+d[1]==d[2]
 return ans
cs=['4\n0 0\n1 0\n0 1\n1 1\n','3\n0 0\n1 1\n2 2\n']
for _ in range(25):
 a=R.sample([(x,y) for x in range(-5,6) for y in range(-5,6)],R.randint(1,18));cs.append(str(len(a))+'\n'+''.join(f'{x} {y}\n' for x,y in a))
add('geo-count-general-right-triangles','Istalgan yo‘nalishdagi to‘g‘ri uchburchaklar','Right triangles in any orientation','geometry',1600,
'Berilgan turli nuqtalardan uchta tanlab, to‘g‘ri burchakli uchburchak hosil bo‘ladigan tartiblanmagan tanlovlar sonini toping. Uchburchak tomonlari o‘qlarga parallel bo‘lishi shart emas. Bitta to‘g‘ri burchak 90 daraja; kollinear uch nuqta uchburchak hosil qilmaydi. Har bir uch nuqtali to‘plam bir martagina sanaladi, uchlarini boshqa tartibda yozish yangi tanlov emas.',
'Choose three distinct supplied points and count unordered choices forming a right triangle. Its sides need not be parallel to the coordinate axes. A right angle is ninety degrees, and three collinear points do not form a triangle. Count each three-point set once; changing the order of its vertices does not create another choice.',
'Birinchi qatorda n, keyingi n qatorda x_i,y_i.','The first line contains n. The next n lines contain x_i,y_i.',['1 ≤ n ≤ 200','−10^6 ≤ x_i,y_i ≤ 10^6','Nuqtalar turli / points are distinct'],
r'''int n;cin>>n;vector<pair<long long,long long>>a(n);for(auto&[x,y]:a)cin>>x>>y;long long ans=0;for(int u=0;u<n;++u)for(int v=0;v<n;++v)if(v!=u)for(int w=v+1;w<n;++w)if(w!=u){long long x=a[v].first-a[u].first,y=a[v].second-a[u].second,p=a[w].first-a[u].first,q=a[w].second-a[u].second;ans+=(x*p+y*q==0);}'''+OUT,('x*p+y*q==0','x*q-y*p==0','Checks collinearity instead of perpendicularity.'),cs,righttriangles,[('Kvadratning istalgan uchta burchagi to‘g‘ri uchburchak beradi: 4 tanlov.','Any three corners of the square form a right triangle, giving four choices.'),('Uchala nuqta bir to‘g‘ri chiziqda; uchburchak yo‘q.','All three points are collinear and do not form a triangle.')])
def quarterturns(t):
 v=ints(t);n=v[0];a=set(zip(v[1:1+2*n:2],v[2:1+2*n:2]));b=set(zip(v[1+2*n::2],v[2+2*n::2]))
 for k in range(4):
  if a==b:return k
  a={(-y,x) for x,y in a}
 return -1
cs=['2\n1 0\n0 2\n0 1\n-2 0\n','1\n1 1\n2 2\n']
for _ in range(25):
 n=R.randint(1,15);a=set(R.sample([(x,y) for x in range(-5,6) for y in range(-5,6)],n));b=a.copy()
 for k in range(R.randint(0,3)):b={(-y,x) for x,y in b}
 if R.random()<.25:b={(x+1,y+1) for x,y in b}
 cs.append(str(n)+'\n'+''.join(f'{x} {y}\n' for x,y in sorted(a))+''.join(f'{x} {y}\n' for x,y in sorted(b)))
add('geo-quarter-turn-set-matching','Nuqtalar to‘plamini chorak burang','Match a set by quarter turns','geometry',1300,
'Ikkita n tadan turli nuqtalar to‘plami A va B berilgan. A ning barcha nuqtalarini koordinata boshi atrofida soatga teskari 90 darajaga k marta aylantiring. A aynan B bilan tenglashadigan eng kichik k∈{0,1,2,3} ni toping, yoki imkonsiz bo‘lsa -1 chiqaring. Nuqtalarning ro‘yxatdagi tartibi ahamiyatsiz. Surish va akslantirish mumkin emas.',
'Rotate every point of set A counterclockwise around the origin by ninety degrees k times. Find the smallest k in {0,1,2,3} making A equal to set B, or output -1 if impossible. Both sets contain n distinct points, and list order is irrelevant. Translations and reflections are forbidden.',
'Birinchi qatorda n. Keyingi n qatorda A, so‘ng n qatorda B nuqtalari.','The first line contains n. The next n lines contain A, followed by n lines containing B.',['1 ≤ n ≤ 100000','−10^9 ≤ coordinates ≤ 10^9','Har bir to‘plamda nuqtalar turli / distinct within each set'],
r'''int n;cin>>n;set<pair<long long,long long>>a,b;for(int i=0;i<n;++i){long long x,y;cin>>x>>y;a.emplace(x,y);}for(int i=0;i<n;++i){long long x,y;cin>>x>>y;b.emplace(x,y);}long long ans=-1;for(int k=0;k<4;++k){if(a==b){ans=k;break;}set<pair<long long,long long>>next;for(auto [x,y]:a)next.emplace(-y,x);a=next;}'''+OUT,('next.emplace(-y,x)','next.emplace(y,-x)','Rotates clockwise instead of counterclockwise.'),cs,quarterturns,[('(1,0)→(0,1) va (0,2)→(−2,0), bitta soatga teskari burilish yetarli.','One counterclockwise quarter turn sends (1,0) to (0,1) and (0,2) to (-2,0).'),('Burilish nuqtaning koordinata boshigacha masofasini o‘zgartirmaydi; bu ikki nuqta tenglasha olmaydi.','Rotation preserves distance to the origin, so these two points cannot match.')])
# 1065–1074: subsets, bit operations and exact combinatorial objects.
def gcdonesubsets(t):
 counts={0:1}
 for x in ar(t):
  nxt=counts.copy()
  for g,c in counts.items():gg=math.gcd(g,x);nxt[gg]=nxt.get(gg,0)+c
  counts=nxt
 return counts.get(1,0)
arrtask('bt-count-subsets-gcd-one','EKUB qiymati 1 bo‘lgan tanlovlar','Subsets with gcd one','backtracking',1500,
'Bo‘sh bo‘lmagan pozitsiyalar qism-to‘plamlarini tanlang. Tanlangan barcha sonlarning eng katta umumiy bo‘luvchisi 1 bo‘ladigan tanlovlar sonini toping. Bir xil qiymatlar turli pozitsiyalarda bo‘lsa, ular alohida tanlov hisoblanadi. Bitta elementli tanlov ham mumkin, lekin uning qiymati aynan 1 bo‘lgandagina shart bajariladi. Bo‘sh tanlov sanalmaydi.',
'Count nonempty subsets of positions whose selected values have greatest common divisor one. Equal values at different positions produce distinct selections. Singleton subsets are permitted but qualify only when their sole value is one. The empty selection is not counted, and all supplied values are positive.',
r'''long long ans=0;for(int mask=1;mask<(1<<n);++mask){long long g=0;for(int i=0;i<n;++i)if(mask>>i&1)g=gcd(g,a[i]);ans+=(g==1);}''',('g==1','g>1','Counts subsets with a common factor instead of gcd one.'),gcdonesubsets,[[2,3,4],[1,1]],1,20,18)
P[-1]['sampleNotesUz']=['Mos tanlovlar {2,3}, {3,4} va uchala qiymat: jami 3.','Ikkita yakka tanlov va ikkalasini olish mos: 3 tanlov.'];P[-1]['sampleNotesEn']=['The qualifying selections are {2,3}, {3,4} and all three entries, giving three.','Both singleton selections and the two-position selection qualify, giving three.']
def minxorsubset(t):
 a,k=arrk(t)
 for count in range(len(a)+1):
  for c in itertools.combinations(a,count):
   if functools.reduce(int.__xor__,c,0)==k:return count
 return -1
arrktask('dp-minimum-subset-size-xor-target','Maqsad XOR uchun eng kam element','The smallest subset for a target XOR',1600,
'Ayrim pozitsiyalarni tanlab, qiymatlarining bitli XOR natijasini aynan k qiling. Tanlangan elementlar sonini minimal qiling yoki bunday tanlov bo‘lmasa -1 chiqaring. Har pozitsiya ko‘pi bilan bir marta olinadi. Bo‘sh tanlovga ruxsat etiladi va uning XOR qiymati 0, shu sababli k=0 uchun javob 0 bo‘ladi.',
'Select positions whose bitwise XOR equals k, minimizing the number selected. Each position can be used at most once. Output -1 if the target is unattainable. The empty subset is permitted and has XOR zero, so k=0 always has answer zero. Equal values at different positions remain separate available entries.',
r'''const int INF=1000000;vector<int>d(1024,INF);d[0]=0;for(int x:a){auto e=d;for(int v=0;v<1024;++v)e[v^x]=min(e[v^x],d[v]+1);d=e;}long long ans=d[k]>=INF?-1:d[k];''',('e[v^x]','e[v|x]','Uses OR to update a state intended to store XOR.'),minxorsubset,[([1,2,3],3),([2,4],1)],lo=0,hi=31,limit=18,klo=0,khi=31)
P[-1]['topic']='dynamic-programming';P[-1]['sampleNotesUz']=['Yagona 3 ni olish kifoya, 1 va 2 ni birga olish ko‘proq element talab qiladi.','2 va 4 dan XOR qiymatlari faqat 0,2,4,6; 1 hosil bo‘lmaydi.'];P[-1]['sampleNotesEn']=['The singleton three suffices; taking one and two uses more entries.','The only attainable XOR values are zero,two,four,six, so one is impossible.']
def twoxors(t):
 a=ar(t);n=len(a);best=-1
 for boundary in range(1,n):
  left=max(functools.reduce(int.__xor__,a[l:r],0) for l in range(boundary) for r in range(l+1,boundary+1));right=max(functools.reduce(int.__xor__,a[l:r],0) for l in range(boundary,n) for r in range(l+1,n+1));best=max(best,left+right)
 return best
arrtask('bit-max-sum-two-disjoint-subarray-xors','Ikki ajralgan bo‘lakning XOR bahosi','Two disjoint subarray XOR scores','data-structures',1700,
'Ikkita bo‘sh bo‘lmagan, pozitsiyalari kesishmaydigan uzluksiz bo‘lak tanlang. Har bir bo‘lakning bahosi undagi elementlarning bitli XOR natijasidir. Ikkala bahoning oddiy arifmetik yig‘indisini maksimal qiling; baholarning o‘ziga XOR qo‘llanmaydi. Bo‘laklar orasida ishlatilmagan elementlar qolishi mumkin. n=1 bo‘lsa ikkita bo‘lak tanlab bo‘lmaydi, -1 chiqaring.',
'Choose two nonempty contiguous subarrays sharing no position. Each scores the bitwise XOR of its entries. Maximize the ordinary arithmetic sum of their scores; do not XOR the two scores together. Unselected entries may lie between the subarrays. For n=1, output -1 because two nonempty disjoint subarrays cannot be chosen.',
r'''vector<long long>pre(n+1),suf(n+1);for(int r=0;r<n;++r){long long x=0,best=0;for(int l=r;l>=0;--l){x^=a[l];best=max(best,x);}pre[r+1]=max(pre[r],best);}for(int l=n-1;l>=0;--l){long long x=0,best=0;for(int r=l;r<n;++r){x^=a[r];best=max(best,x);}suf[l]=max(suf[l+1],best);}long long ans=-1;for(int b=1;b<n;++b)ans=max(ans,pre[b]+suf[b]);''',('pre[b]+suf[b]','pre[b+1]+suf[b]','Allows the two selected subarrays to overlap at the boundary.'),twoxors,[[1,2,3],[7,7]],0,31,40,cons=['1 ≤ n ≤ 2000','0 ≤ a_i ≤ 10^9'])
P[-1]['sampleNotesUz']=['[1,2] XOR qiymati 3 va oxirgi [3] bahosi 3: yig‘indi 6.','Har bir 7 alohida bo‘lak bo‘lsa 7+7=14, bo‘laklar kesishmaydi.'];P[-1]['sampleNotesEn']=['Subarray [1,2] has XOR three and singleton [3] has XOR three, summing to six.','Choose the two singleton sevens for score 7+7=14.']
scalar('bit-and-over-inclusive-integer-range','Oraliqning umumiy AND qiymati','AND over an integer range',1400,
'L va R manfiy bo‘lmagan butun sonlari berilgan. L,L+1,…,R sonlarining barchasiga bitli AND qo‘llash natijasini toping. Natijaning biti faqat oraliqdagi har bir sonda o‘sha bit 1 bo‘lgandagina 1 bo‘ladi. Ikkala chegara ham olinadi; L=R bo‘lsa javob L ning o‘zi. Natija o‘nlik butun son sifatida chiqariladi.',
'Compute the bitwise AND of every integer in the inclusive range L,L+1,…,R. A result bit is one only if that bit is one in every number in the range. Both endpoints participate. When L=R the answer is L itself. Output the result as a decimal integer rather than a binary representation.',
['0 ≤ L ≤ R ≤ 10^9'],r'''long long L,R;cin>>L>>R;int shift=0;while(L<R){L>>=1;R>>=1;shift++;}long long ans=L<<shift;''',('L<<shift','L','Forgets to restore the common prefix to its original bit positions.'),[f'{l} {r}\n' for l,r in [(5,7),(0,0),(8,8),(0,1000)]+[(l,l+R.randint(0,1000)) for l in [R.randint(0,100000) for _ in range(25)]]],lambda t:functools.reduce(int.__and__,range(ints(t)[0],ints(t)[1]+1)),[('5 AND 6 AND 7 = 101₂ AND 110₂ AND 111₂ = 100₂, ya’ni 4.','Five AND six AND seven equals binary 100, or four.'),('Oraliqda faqat 0 mavjud, natija 0.','The range contains only zero, so the result is zero.')],io_uz='Yagona qatorda L va R.',io_en='The only line contains L and R.')
def orflips(t):
 a,b,c=ints(t);ans=0
 for bit in range(31):
  x,y,z=(a>>bit)&1,(b>>bit)&1,(c>>bit)&1;ans+=min((u!=x)+(v!=y) for u,v in itertools.product([0,1],repeat=2) if u|v==z)
 return ans
scalar('bit-minimum-flips-to-or-target','OR natijasi uchun bitlarni o‘zgartiring','Flip bits to match an OR target',1200,
'a,b,c manfiy bo‘lmagan butun sonlari berilgan. Bir amalda a yoki b dagi bitta bitni o‘zgartiring: 0 ni 1 yoki 1 ni 0 qiling. (a OR b)=c bo‘lishi uchun eng kam amallar sonini toping. c o‘zgarmaydi, amallar istalgan bit pozitsiyasida bajarilishi mumkin. Bir pozitsiyada a va b ning ikkalasini o‘zgartirish ikkita amal hisoblanadi.',
'In one operation flip one bit of either nonnegative integer a or b. Find the fewest flips required to make their bitwise OR equal the fixed target c. A flip changes zero to one or one to zero. Any bit position may be chosen, but flipping the corresponding bit in both a and b costs two operations, not one.',
['0 ≤ a,b,c ≤ 10^9'],r'''unsigned long long a,b,c;cin>>a>>b>>c;long long ans=__builtin_popcountll((a|b)^c)+__builtin_popcountll(a&b&~c);''',('+__builtin_popcountll(a&b&~c)','','Forgets the second flip needed when both operands have an unwanted one.'),[f'{a} {b} {c}\n' for a,b,c in [(2,6,5),(1,2,3),(0,0,0),(7,7,0)]+[(R.randint(0,1000),R.randint(0,1000),R.randint(0,1000)) for _ in range(25)]],orflips,[('Eng kichik bitda bitta 1 yaratish va o‘rta bitda ikkala 1 ni o‘chirish kerak: 1+2=3.','Create a one in the lowest bit, and clear both ones in the middle bit: 1+2=3 flips.'),('1 OR 2 allaqachon 3 ga teng, o‘zgartirish talab qilinmaydi.','One OR two already equals three, so no flip is needed.')],io_uz='Yagona qatorda a,b,c.',io_en='The only line contains a,b,c.')
def permutationcycles(t):
 n,k=ints(t)
 if n<=8:
  ans=0
  for p in itertools.permutations(range(n)):
   seen=set();c=0
   for u in range(n):
    if u in seen:continue
    c+=1
    while u not in seen:seen.add(u);u=p[u]
   ans+=c==k
  return ans
 poly=[1]
 for v in range(n):
  out=[0]*(len(poly)+1)
  for j,x in enumerate(poly):out[j]=(out[j]+x*v)%1000000007;out[j+1]=(out[j+1]+x)%1000000007
  poly=out
 return poly[k] if k<len(poly) else 0
scalar('math-permutations-exact-cycle-count','Permutatsiyadagi sikllar soni','Permutations with exactly k cycles',1800,
'1 dan n gacha sonlarning permutatsiyasini u→p_u yo‘naltirilgan graf sifatida qarang. Har bir cho‘qqining bitta kirish va bitta chiqish qirrasi bor, graf o‘zaro ajralgan sikllarga bo‘linadi. Aynan k ta sikl hosil qiladigan permutatsiyalar sonini 10^9+7 modulida toping. O‘ziga ketuvchi qirra ham bitta sikl; n=0 uchun yagona bo‘sh permutatsiyada 0 sikl bor.',
'View a permutation as directed edges u→p_u on labels one through n. Every vertex has one incoming and one outgoing edge, so the graph consists of disjoint cycles. Count permutations with exactly k cycles, modulo 10^9+7. A fixed point is a one-vertex cycle. For n=0 the unique empty permutation has zero cycles.',
['0 ≤ n ≤ 100','0 ≤ k ≤ n+1'],r'''int n,k;cin>>n>>k;const long long M=1000000007;vector<long long>d(max(n,k)+2);d[0]=1;for(int i=1;i<=n;++i){auto e=d;fill(e.begin(),e.end(),0);for(int j=1;j<=i;++j)e[j]=(d[j-1]+(i-1)*d[j])%M;d=e;}long long ans=d[k];''',('(i-1)*d[j]','i*d[j]','Adds one nonexistent insertion position to an existing cycle.'),[f'{n} {k}\n' for n,k in [(3,2),(3,0),(0,0),(0,1),(100,50)]+[(n,R.randint(0,n+1)) for n in [R.randint(1,7) for _ in range(24)]]],permutationcycles,[('Bitta ikki cho‘qqili sikl va bitta qo‘zg‘almas nuqtani tanlashning 3 usuli bor.','Choose which two labels form a two-cycle and leave the third fixed, giving three permutations.'),('Bo‘sh bo‘lmagan permutatsiyada kamida bitta sikl bor, 0 sikl mumkin emas.','A nonempty permutation has at least one cycle, so zero cycles is impossible.')],io_uz='Yagona qatorda n,k.',io_en='The only line contains n,k.')
def boundedpartitions(t):
 n,K=ints(t)
 def f(i,sizes):
  if i==n:return 1
  ans=f(i+1,sizes+[1])
  for j,size in enumerate(sizes):
   if size<K:
    ss=sizes.copy();ss[j]+=1;ans+=f(i+1,ss)
  return ans
 return f(0,[])%1000000007
scalar('math-set-partitions-bounded-group-size','Guruhlarning eng katta o‘lchami','Set partitions with bounded groups',1800,
'1 dan n gacha raqamlangan elementlarni bo‘sh bo‘lmagan guruhlarga ajrating, har guruhda ko‘pi bilan K ta element bo‘lsin. Har element aynan bir guruhga kiradi. Guruhlar tartiblanmagan va ichki tartib ham ahamiyatsiz: faqat qaysi elementlar birga ekanligi hisoblanadi. Nechta turli ajratish borligini 10^9+7 modulida toping. n=0 uchun yagona bo‘sh ajratish olinadi.',
'Partition n labelled elements into nonempty groups of size at most K. Every element belongs to exactly one group. Neither group order nor order within a group matters: only which elements belong together distinguishes partitions. Count partitions modulo 10^9+7. For n=0, the empty partition is counted once.',
['0 ≤ n ≤ 200','1 ≤ K ≤ 200'],r'''int n,K;cin>>n>>K;const long long M=1000000007;vector<vector<long long>>C(n+1,vector<long long>(n+1));for(int i=0;i<=n;++i){C[i][0]=C[i][i]=1;for(int j=1;j<i;++j)C[i][j]=(C[i-1][j-1]+C[i-1][j])%M;}vector<long long>d(n+1);d[0]=1;for(int i=1;i<=n;++i)for(int size=1;size<=min(i,K);++size)d[i]=(d[i]+C[i-1][size-1]*d[i-size])%M;long long ans=d[n];''',('C[i-1][size-1]','C[i][size]','Counts choices without fixing the group containing the smallest remaining label.'),[f'{n} {k}\n' for n,k in [(3,2),(3,1),(0,1),(1,3)]+[(R.randint(1,8),R.randint(1,8)) for _ in range(24)]],boundedpartitions,[('Uchta yakka guruhli ajratish va bitta juftlikli uch ajratish: jami 4.','There is one all-singleton partition and three choices for one pair, giving four.'),('K=1 bo‘lganda har element alohida guruhda; yagona ajratish.','With K=1 every element forms its own group, giving one partition.')],io_uz='Yagona qatorda n,K.',io_en='The only line contains n,K.')
def partialqueens(t):
 n,k=ints(t)
 if k>n:return 0
 ans=0
 for rows in itertools.combinations(range(n),k):
  for cols in itertools.permutations(range(n),k):
   if len({r-c for r,c in zip(rows,cols)})==k and len({r+c for r,c in zip(rows,cols)})==k:ans+=1
 return ans
scalar('bt-k-nonattacking-queens','Aynan k ta farzin joylashtiring','Place exactly k nonattacking queens',1700,
'n×n shaxmat taxtasiga aynan k ta farzin qo‘ying. Hech ikkisi bitta qator, ustun yoki diagonalda turmasin. Har xil band kataklar to‘plamlari boshqa joylashtirish hisoblanadi; farzinlar o‘zaro farqlanmaydi. Qatorlarda farzin bo‘lmasligi mumkin, aylantirish va akslantirish orqali hosil bo‘lgan turli kataklar to‘plamlari alohida sanaladi. k=0 uchun bitta bo‘sh joylashtirish bor.',
'Place exactly k indistinguishable queens on an n×n chessboard so that no two share a row,column or diagonal. Placements differ by occupied cell sets; rotations and reflections are counted separately when their occupied sets differ. Rows may remain empty. For k=0, the empty placement counts once.',
['1 ≤ n ≤ 8','0 ≤ k ≤ n+1'],r'''int n,k;cin>>n>>k;long long ans=0;function<void(int,int,int,int,int)>dfs=[&](int row,int placed,int col,int d1,int d2){if(placed==k){ans++;return;}if(row==n||placed+n-row<k)return;dfs(row+1,placed,col,d1,d2);for(int c=0;c<n;++c)if(!(col>>c&1)&&!(d1>>(row-c+n)&1)&&!(d2>>(row+c)&1))dfs(row+1,placed+1,col|1<<c,d1|1<<(row-c+n),d2|1<<(row+c));};dfs(0,0,0,0,0);''',('&&!(d2>>(row+c)&1)','','Ignores one diagonal direction.'),[f'{n} {k}\n' for n,k in [(2,1),(3,2),(1,0),(8,8)]+[(n,R.randint(0,n+1)) for n in [R.randint(1,5) for _ in range(24)]]],partialqueens,[('Bitta farzin taxtaning istalgan to‘rtta katagida turishi mumkin.','A single queen may occupy any of the four cells.'),('3×3 taxtada ikkita farzin uchun sakkizta hujum qilmaydigan kataklar jufti bor.','A 3×3 board has eight nonattacking two-cell queen placements.')],io_uz='Yagona qatorda n,k.',io_en='The only line contains n,k.')
def kthdyck(t):
 n,k=ints(t)
 if k>math.comb(2*n,n)//(n+1):return '-1'
 def gen(s,o,c):
  if c==n:yield s;return
  if o<n:yield from gen(s+'(',o+1,c)
  if c<o:yield from gen(s+')',o,c+1)
 return next(itertools.islice(gen('',0,0),k-1,None))
add('bt-kth-balanced-parenthesis-sequence','k-o‘rindagi to‘g‘ri qavslar','The k-th balanced parenthesis sequence','backtracking',1700,
'n juft qavsdan iborat barcha to‘g‘ri qavslar ketma-ketliklarini lug‘aviy tartibda joylashtiring: ( belgisi ) dan oldin turadi. 1 dan sanalgan k-o‘rindagi yozuvni chiqaring yoki bunday o‘rin bo‘lmasa -1 chiqaring. To‘g‘ri ketma-ketlikda har prefiksning balansi manfiy emas va yakunda 0; balans ochuvchi va yopuvchi qavslar soni ayirmasidir.',
'List all balanced parenthesis sequences of n pairs in lexicographic order, with opening parenthesis before closing parenthesis. Output the sequence in one-based position k, or -1 if that position does not exist. A sequence is balanced when every prefix has nonnegative opening-minus-closing count and the final count is zero.',
'Yagona qatorda n,k.','The only line contains n,k.',['1 ≤ n ≤ 30','1 ≤ k ≤ 10^18'],
r'''int n;long long k;cin>>n>>k;long long d[31][31]={};d[0][0]=1;for(int c=0;c<=n;++c)for(int o=0;o<=c;++o)if(o||c){if(o)d[o][c]+=d[o-1][c];if(c>o)d[o][c]+=d[o][c-1];}string ans;if(k>d[n][n])ans="-1";else{int o=n,c=n;while(c){long long left=o?d[o-1][c]:0;if(o&&k<=left){ans+='(';o--;}else{k-=left;ans+=')';c--;}}}cout<<ans<<'\n';''',('k<=left','k<left','Skips the last sequence beginning with an opening parenthesis at a branch.'),[f'{n} {k}\n' for n,k in [(3,4),(1,2),(1,1),(30,1),(30,1000000000000000000)]+[(R.randint(1,7),R.randint(1,50)) for _ in range(24)]],kthdyck,[('Tartib ((())),(()()),(())(),()(()),()()(); to‘rtinchi yozuv ()(()).','The order is ((())),(()()),(())(),()(()),()()(); choose the fourth sequence ()(()).'),('Bir juft uchun faqat () mavjud; ikkinchi o‘rin yo‘q.','One pair permits only (), so there is no second sequence.')])
def exactdepth(t):
 n,K=ints(t)
 if n==0:return int(K==0)
 def f(o,c,best):
  if c==n:return int(best==K)
  ans=0
  if o<n:ans+=f(o+1,c,max(best,o+1-c))
  if c<o:ans+=f(o,c+1,best)
  return ans
 return f(0,0,0)
scalar('dp-balanced-sequences-exact-maximum-depth','Eng katta ichma-ichlik aynan K','Maximum bracket depth exactly K',1800,
'n juftdan iborat to‘g‘ri qavslar ketma-ketliklari orasida eng katta balansi aynan K bo‘lganlarini sanang. Balans prefiksdagi ochuvchi qavslar sonidan yopuvchilar sonini ayirishdir; u manfiy bo‘lmaydi va yakunda 0. Eng katta balans qavslar ichma-ichligi chuqurligidir. Javobni 10^9+7 modulida chiqaring; n=0 uchun bo‘sh yozuv chuqurligi 0.',
'Count balanced parenthesis sequences of n pairs whose greatest prefix balance is exactly K. Balance is opening count minus closing count; it never becomes negative and ends at zero. The greatest balance is the maximum nesting depth. Output the count modulo 10^9+7. For n=0, the empty sequence has depth zero.',
['0 ≤ n ≤ 100','0 ≤ K ≤ n+1'],r'''int n,K;cin>>n>>K;const long long M=1000000007;auto bounded=[&](int limit){if(limit<0)return 0LL;vector<long long>d(n+1);d[0]=1;for(int pos=0;pos<2*n;++pos){vector<long long>e(n+1);for(int b=0;b<=min(n,limit);++b){if(b+1<=min(n,limit))e[b+1]=(e[b+1]+d[b])%M;if(b)e[b-1]=(e[b-1]+d[b])%M;}d=e;}return d[0];};long long ans=(bounded(K)-bounded(K-1)+M)%M;''',('bounded(K)-bounded(K-1)+M','bounded(K)+M','Counts depth at most K rather than exactly K.'),[f'{n} {k}\n' for n,k in [(3,2),(2,1),(0,0),(0,1)]+[(n,R.randint(0,n+1)) for n in [R.randint(1,8) for _ in range(24)]]],exactdepth,[('Chuqurligi 2 bo‘lganlar (()()),(())(),()(()): jami 3.','The depth-two sequences are (()()),(())(),()(()), giving three.'),('()() chuqurligi 1, (()) chuqurligi 2; faqat birinchisi mos.','()() has depth one and (()) depth two, so only the first qualifies.')],io_uz='Yagona qatorda n,K.',io_en='The only line contains n,K.')
# 1075–1084: compressed states, multi-string DP and minimum-cost flow.
def sumsubgcd(t):
 a=ar(t);ans=0
 for i in range(len(a)):
  g=0
  for x in a[i:]:g=math.gcd(g,x);ans+=g
 return ans
arrtask('adv-sum-of-all-subarray-gcds','Barcha bo‘laklar EKUB yig‘indisi','The sum of every subarray GCD','advanced-cp',1800,
'Har bir bo‘sh bo‘lmagan uzluksiz bo‘lak uchun uning barcha qiymatlarining eng katta umumiy bo‘luvchisini hisoblang. Shu baholarning umumiy yig‘indisini toping. Bo‘laklar chegaralari bilan farqlanadi; takroriy baholar qayta qo‘shiladi. Faqat nollardan iborat bo‘lak uchun EKUB 0 deb olinadi. Javobni modul olmasdan butun son ko‘rinishida chiqaring.',
'For every nonempty contiguous subarray, take the greatest common divisor of all its entries. Find the sum of these scores. Subarrays differ by boundaries, so equal scores are included repeatedly. The gcd of an all-zero subarray is defined as zero. Output the exact integer total without a modulus.',
r'''long long ans=0;vector<pair<long long,long long>>cur;for(long long x:a){vector<pair<long long,long long>>next;next.emplace_back(x,1);for(auto [g,c]:cur){long long ng=gcd(g,x);if(next.back().first==ng)next.back().second+=c;else next.emplace_back(ng,c);}cur=next;for(auto [g,c]:cur)ans+=g*c;}''',('ans+=g*c','ans+=g','Counts distinct gcd states rather than every subarray producing each state.'),sumsubgcd,[[2,4,6],[0,0]],0,20,150,cons=['1 ≤ n ≤ 100000','0 ≤ a_i ≤ 10^9'])
P[-1]['sampleNotesUz']=['Yakka bo‘laklar 2+4+6, ikki elementlilar 2+2, uch elementli 2: jami 18.','Uchala bo‘lakning ham EKUB qiymati 0; umumiy yig‘indi 0.'];P[-1]['sampleNotesEn']=['Singleton scores sum to twelve, two-entry scores to four, and the full array scores two: eighteen total.','All three subarrays have gcd zero, so the total is zero.']
def kthxor(t):
 a,k=arrk(t);scores=sorted(functools.reduce(int.__xor__,a[i:j],0) for i in range(len(a)) for j in range(i+1,len(a)+1));return scores[k-1] if k<=len(scores) else -1
cs=[arrkcase(a,k) for a,k in [([1,2,3],4),([0,0],3),([7],2)]+[([R.randint(0,31) for _ in range(n)],R.randint(1,n*(n+1)//2+1)) for n in [R.randint(1,20) for _ in range(25)]]]
add('adv-kth-smallest-subarray-xor','Bo‘laklar XOR tartibidagi k-qiymat','The k-th subarray XOR score','data-structures',1600,
'Barcha bo‘sh bo‘lmagan uzluksiz bo‘laklarning bitli XOR qiymatlarini ro‘yxatga yozib, kamaymaydigan tartibda saralang. 1 dan sanalgan k-o‘rindagi qiymatni chiqaring. Qiymatlari teng bo‘lgan turli bo‘laklar ro‘yxatda alohida o‘rin egallaydi. k bo‘laklar umumiy sonidan katta bo‘lsa -1 chiqaring. Elementlar manfiy emas, ro‘yxatdagi baholar ham shunday.',
'List the bitwise XOR scores of all nonempty contiguous subarrays and sort the list in nondecreasing order. Output its one-based k-th entry, keeping duplicate scores from different subarrays as separate entries. Print -1 if k exceeds the total number of subarrays. Array entries and XOR scores are nonnegative.',
'Birinchi qatorda n,k. Ikkinchi qatorda n ta element.','The first line contains n,k. The second contains the n array entries.',['1 ≤ n ≤ 1000','1 ≤ k ≤ n(n+1)/2+1','0 ≤ a_i ≤ 10^9'],
r'''int n;long long k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;vector<long long>v;for(int l=0;l<n;++l){long long x=0;for(int r=l;r<n;++r){x^=a[r];v.push_back(x);}}sort(v.begin(),v.end());long long ans=k<=(long long)v.size()?v[k-1]:-1;'''+OUT,('sort(v.begin(),v.end());','sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());','Removes duplicate scores even when their subarrays are different.'),cs,kthxor,[('Saralangan XOR qiymatlari 0,1,1,2,3,3; to‘rtinchisi 2.','The sorted XOR scores are 0,1,1,2,3,3, so the fourth is two.'),('Uchta turli bo‘lakning har biri 0 beradi; uchinchi o‘rinda ham 0.','All three distinct subarrays score zero, including the third list entry.')])
def boundedrect(t):
 v=ints(t);n,m,K=v[:3];a=[v[3+i*m:3+(i+1)*m] for i in range(n)];vals=[]
 for l in range(n):
  for r in range(l,n):
   for x in range(m):
    for y in range(x,m):
     s=sum(a[i][j] for i in range(l,r+1) for j in range(x,y+1))
     if s<=K:vals.append(s)
 return max(vals) if vals else 'NONE'
cs=['2 3 2\n1 0 1\n0 -2 3\n','1 1 4\n5\n']
for _ in range(25):
 n,m=R.randint(1,5),R.randint(1,5);cs.append(f'{n} {m} {R.randint(-10,10)}\n'+''.join(' '.join(str(R.randint(-5,5)) for _ in range(m))+'\n' for i in range(n)))
add('adv-maximum-rectangle-sum-not-above-k','K dan oshmaydigan eng katta yig‘indi','The largest rectangle sum at most K','advanced-cp',1900,
'Manfiy qiymatlar ham bo‘lishi mumkin bo‘lgan jadvaldan bo‘sh bo‘lmagan o‘qlarga parallel to‘rtburchak kataklar bo‘lagini tanlang. Uning elementlari yig‘indisi K dan oshmasin va imkon qadar katta bo‘lsin. Eng katta shu yig‘indini chiqaring; hech qanday bo‘lak shartni bajarmasa NONE yozing. Manfiy javob ham ruxsat etiladi, bo‘sh bo‘lakning 0 yig‘indisi esa olinmaydi.',
'Choose a nonempty axis-aligned rectangular block from an integer grid, possibly containing negative values. Maximize its sum subject to that sum being at most K. Output the greatest admissible sum, or the literal NONE if no block qualifies. Negative answers are allowed, but an empty zero-sum block is forbidden.',
'Birinchi qatorda n,m,K, keyingi n qatorda m tadan butun son.','The first line contains n,m,K. Each of the next n lines contains m integers.',['1 ≤ n,m ≤ 50','−10^9 ≤ K,a_i,j ≤ 10^9'],
r'''int n,m;long long K;cin>>n>>m>>K;vector<vector<long long>>a(n,vector<long long>(m));for(auto&r:a)for(auto&x:r)cin>>x;long long best=LLONG_MIN;for(int top=0;top<n;++top){vector<long long>sum(m);for(int bottom=top;bottom<n;++bottom){for(int j=0;j<m;++j)sum[j]+=a[bottom][j];set<long long>prefix{0};long long s=0;for(auto x:sum){s+=x;auto it=prefix.lower_bound(s-K);if(it!=prefix.end())best=max(best,s-*it);prefix.insert(s);}}}if(best==LLONG_MIN)cout<<"NONE\n";else cout<<best<<'\n';''',('prefix.lower_bound(s-K)','prefix.upper_bound(s-K)','Rejects a rectangle whose sum is exactly K.'),cs,boundedrect,[('Yuqori qatorning yig‘indisi 2 bo‘lib chegaraga aynan teng; bundan katta ruxsat etilgan natija yo‘q.','The top row sums to two, exactly the bound; no greater admissible sum exists.'),('Yagona bo‘lak yig‘indisi 5>4, shuning uchun NONE.','The only block sums to five, exceeding four, so print NONE.')])
def uncommon(t):
 s,t=t.split()
 for k in range(1,len(s)+1):
  for inds in itertools.combinations(range(len(s)),k):
   word=''.join(s[i] for i in inds);it=iter(t)
   if not all(any(x==c for x in it) for c in word):return k
 return -1
cs=['ab\na\n','abc\nabc\n']
for _ in range(25):cs.append(''.join(R.choice('abc') for _ in range(R.randint(1,12)))+'\n'+''.join(R.choice('abc') for _ in range(R.randint(1,12)))+'\n')
add('dp-shortest-uncommon-subsequence','Ikkinchisida yo‘q qism-ketma-ketlik','A shortest uncommon subsequence','dynamic-programming',1800,
's va t satrlari berilgan. s dan belgilar o‘chirib, t ning qism-ketma-ketligi bo‘lmagan eng qisqa bo‘sh bo‘lmagan yozuvni toping. Har ikkala satr uchun qism-ketma-ketlik belgilar tartibini saqlaydi, uzluksiz bo‘lishi shart emas. Faqat eng kichik uzunlikni chiqaring; bunday yozuv umuman yo‘q bo‘lsa -1 chiqaring. Belgilarni almashtirish yoki yangi harf qo‘shish mumkin emas.',
'Choose a nonempty subsequence of s that is not a subsequence of t, minimizing its length. A subsequence preserves character order but need not be contiguous. Output only the minimum length, or -1 if no such subsequence exists. You may delete characters of s, but cannot replace them or insert new ones.',
'Birinchi qatorda s, ikkinchi qatorda t.','The first line contains s; the second contains t.',['1 ≤ |s|,|t| ≤ 100','s,t ∈ {a,b,c}*'],
r'''string s,t;cin>>s>>t;int n=s.size(),m=t.size(),INF=1000000;vector<vector<int>>d(n+1,vector<int>(m+1,INF));for(int i=n-1;i>=0;--i){d[i][m]=1;for(int j=m-1;j>=0;--j){int p=j;while(p<m&&t[p]!=s[i])p++;d[i][j]=min(d[i+1][j],p==m?1:1+d[i+1][p+1]);}}long long ans=d[0][0]>=INF?-1:d[0][0];'''+OUT,('p==m?1','p==m?0','Treats a missing character as an empty length-zero witness.'),cs,uncommon,[('b ni tanlash kifoya: u s da bor, t=a ichida yo‘q.','Choose b: it appears in s but cannot be a subsequence of t=a.'),('s=t bo‘lsa s ning har bir qism-ketma-ketligi t ning ham qism-ketma-ketligi.','When s=t, every subsequence of s is also a subsequence of t.')])
def arithcount(t):
 a=ar(t);ans=0
 for k in range(3,len(a)+1):
  for c in itertools.combinations(a,k):ans+=len({y-x for x,y in zip(c,c[1:])})==1
 return ans%1000000007
arrtask('dp-count-arithmetic-subsequences','Arifmetik qism-ketma-ketliklar soni','Count arithmetic subsequences','dynamic-programming',1900,
'Kamida uchta pozitsiyadan iborat qism-ketma-ketlik tanlang. Tanlangan qiymatlarning har ikki ketma-keti ayirmasi bir xil bo‘lsin; ayirma manfiy yoki 0 bo‘lishi ham mumkin. Shunday tanlovlar sonini 10^9+7 modulida toping. Tanlovlar indekslar bilan farqlanadi, takroriy qiymatlar alohida pozitsiyalarda sanaladi. Tanlangan pozitsiyalar yonma-yon turishi shart emas.',
'Count subsequences of at least three positions whose consecutive value differences are all equal, modulo 10^9+7. The common difference may be negative or zero. Selections differ by their chosen positions, including equal values at distinct positions. Selected indices need not be adjacent in the original array.',
r'''const long long M=1000000007;vector<map<long long,long long>>d(n);long long ans=0;for(int i=0;i<n;++i)for(int j=0;j<i;++j){long long diff=a[i]-a[j],ways=d[j][diff];ans=(ans+ways)%M;d[i][diff]=(d[i][diff]+ways+1)%M;}''',('ans=(ans+ways)%M','ans=(ans+ways+1)%M','Counts two-element subsequences as arithmetic answers.'),arithcount,[[2,4,6,8,10],[7,7,7,7]],-9,9,15,cons=['1 ≤ n ≤ 1000','−10^9 ≤ a_i ≤ 10^9'])
P[-1]['sampleNotesUz']=['Besh element orasida 4 ta uchlik, 2 ta to‘rtlik va butun beshlik mos: jami 7.','To‘rtta teng qiymatdan istalgan 3 tasini yoki barchasini tanlash mumkin: 4+1=5.'];P[-1]['sampleNotesEn']=['There are four valid triples,two valid quadruples,and the full five entries, giving seven.','Choose any three of the four equal entries or all four, giving 4+1=5.']
def workloads(t):
 a,k=arrk(t);n=len(a);sums=[0]*(1<<n)
 for mask in range(1,1<<n):bit=mask&-mask;sums[mask]=sums[mask^bit]+a[bit.bit_length()-1]
 @functools.lru_cache(None)
 def f(mask,workers):
  if not mask:return 0
  if workers==1:return sums[mask]
  best=sums[mask];sub=mask
  while sub:
   best=min(best,max(sums[sub],f(mask^sub,workers-1)));sub=(sub-1)&mask
  return best
 return f((1<<n)-1,min(k,n))
cs=[arrkcase(a,k) for a,k in [([3,2,3],3),([1,2,4,7,8],2),([5],2)]+[([R.randint(1,10) for _ in range(n)],R.randint(1,min(n+1,4))) for n in [R.randint(1,8) for _ in range(24)]]]
add('bt-minimize-largest-worker-load','Eng og‘ir ish yukini kamaytiring','Minimize the largest worker load','backtracking',1800,
'n ta bo‘linmaydigan ishning davomiyligi va k ishchi berilgan. Har ish aynan bitta ishchiga biriktiriladi, bir ishchi o‘z ishlarini ketma-ket bajaradi. Ishchilar bir vaqtda boshlaydi. Eng katta jami ish yuki imkon qadar kichik bo‘lsin. Ba’zi ishchilar bo‘sh qolishi mumkin; ishlarni bo‘lib yuborish yoki ishchilar orasida ko‘chirish hisoblanmaydi, faqat yakuniy taqsimot tanlanadi.',
'Assign each of n indivisible jobs to one of k workers. Each worker performs their assigned jobs sequentially and all workers start together. Minimize the greatest total assigned duration. Workers may remain idle. Jobs cannot be split; only the final assignment matters, not the order of jobs within a worker.',
'Birinchi qatorda n,k. Ikkinchi qatorda n ta ish davomiyligi.','The first line contains n,k; the second contains the n job durations.',['1 ≤ n ≤ 12','1 ≤ k ≤ n+1','1 ≤ duration_i ≤ 10^6'],
r'''int n,k;cin>>n>>k;vector<long long>a(n);for(auto&x:a)cin>>x;k=min(k,n);sort(a.rbegin(),a.rend());vector<long long>load(k);long long ans=accumulate(a.begin(),a.end(),0LL);function<void(int)>dfs=[&](int i){if(i==n){ans=min(ans,*max_element(load.begin(),load.end()));return;}set<long long>seen;for(int w=0;w<k;++w)if(!seen.count(load[w])&&load[w]+a[i]<ans){seen.insert(load[w]);load[w]+=a[i];dfs(i+1);load[w]-=a[i];}};dfs(0);'''+OUT,('ans=min(ans,*max_element(load.begin(),load.end()))','ans=min(ans,*min_element(load.begin(),load.end()))','Minimizes the least-loaded worker instead of the bottleneck.'),cs,workloads,[('Har bir ishni alohida ishchiga bering: yuklar 3,2,3 va eng kattasi 3.','Assign one job to each worker, giving loads three,two,three and maximum three.'),('[8,2,1] va [7,4] guruhlari ikkala ishchiga ham 11 yuk beradi.','Groups [8,2,1] and [7,4] give load eleven to each worker.')])
def splitpenalty(t):
 a,k=arrk(t);best=10**9;n=len(a)
 for mask in range(1<<(n-1)):
  total=0;start=0
  for i in range(n):
   if i==n-1 or mask>>i&1:
    c=collections.Counter(a[start:i+1]);total+=k+sum(v for v in c.values() if v>=2);start=i+1
  best=min(best,total)
 return best
arrktask('dp-split-array-with-duplicate-penalty','Takrorlar uchun bo‘lak jarimasi','A duplicate penalty in every piece',1800,
'Massivni bo‘sh bo‘lmagan uzluksiz bo‘laklarga to‘liq ajrating. Har bo‘lak narxi k va unda kamida ikki marta uchragan qiymatlarning barcha uchrashlari soni yig‘indisiga teng. Aynan bir marta uchragan qiymatlar jarimaga qo‘shilmaydi. Eng kichik jami narxni toping. Masalan, [1,1,1,2,3,3] uchun takrorlar jarimasi 3+2=5.',
'Partition the entire array into nonempty contiguous pieces. A piece costs k plus the total number of occurrences belonging to values appearing at least twice in that piece. Values appearing only once add no penalty. Minimize the sum of piece costs. For example, [1,1,1,2,3,3] has duplicate penalty 3+2=5.',
r'''vector<long long>d(n+1,LLONG_MAX/4);d[0]=0;for(int r=1;r<=n;++r){map<long long,int>c;int penalty=0;for(int l=r-1;l>=0;--l){int z=++c[a[l]];if(z==2)penalty+=2;else if(z>2)penalty++;d[r]=min(d[r],d[l]+k+penalty);}}long long ans=d[n];''',('if(z==2)penalty+=2','if(z==2)penalty++','Counts only extra copies instead of all occurrences of a repeated value.'),splitpenalty,[([1,2,1,2,1,3,3],2),([1,2,3],5)],lo=0,hi=5,limit=15,klo=1,khi=8)
P[-1]['topic']='dynamic-programming';P[-1]['sampleNotesUz']=['[1,2] | [1,2] | [1,3] | [3] ajratishida jarima yo‘q va 4·2=8 narx.','Bitta bo‘lakda takrorlar yo‘q; narx 5, bo‘lish esa qo‘shimcha k talab qiladi.'];P[-1]['sampleNotesEn']=['The split [1,2] | [1,2] | [1,3] | [3] has no penalties and costs 4·2=8.','The whole array has no repeats and costs five; extra pieces would add more base costs.']
def commonpal(t):
 s,t=t.split();words={''}
 for c in s:words|={w+c for w in words}
 best=0
 for w in words:
  if w!=w[::-1] or len(w)<=best:continue
  it=iter(t)
  if all(any(x==c for x in it) for c in w):best=len(w)
 return best
cs=['bbab\nbabb\n','a\nb\n']
for _ in range(24):cs.append(''.join(R.choice('abc') for _ in range(R.randint(1,11)))+'\n'+''.join(R.choice('abc') for _ in range(R.randint(1,11)))+'\n')
add('adv-longest-common-palindromic-subsequence','Ikkalasida ham bor palindrom','A palindrome common to both strings','advanced-cp',2000,
's va t ning ikkalasida ham qism-ketma-ketlik sifatida uchraydigan eng uzun palindrom yozuv uzunligini toping. Har bir satr ichida tanlangan belgilar tartibi saqlanadi, ammo uzluksiz bo‘lishi shart emas. Bir xil palindromni har satrning turli indekslaridan olish mumkin. Bo‘sh yozuvga ham ruxsat etiladi, shu sababli umumiy harf bo‘lmasa javob 0.',
'Find the greatest length of a palindrome occurring as a subsequence of both s and t. Chosen characters preserve order within each source but need not be contiguous. The same palindrome may use unrelated index positions in the two sources. The empty word is allowed, so strings with no common character have answer zero.',
'Birinchi qatorda s, ikkinchi qatorda t.','The first line contains s; the second contains t.',['1 ≤ |s|,|t| ≤ 20','s,t ∈ {a,b,c}*'],
r'''string s,t;cin>>s>>t;static int memo[21][21][21][21];memset(memo,-1,sizeof(memo));function<int(int,int,int,int)>f=[&](int l,int r,int x,int y){if(l>r||x>y)return 0;int&ans=memo[l][r][x][y];if(ans>=0)return ans;if(l==r){ans=0;for(int j=x;j<=y;++j)ans|=t[j]==s[l];return ans;}if(x==y){ans=0;for(int i=l;i<=r;++i)ans|=s[i]==t[x];return ans;}ans=max({f(l+1,r,x,y),f(l,r-1,x,y),f(l,r,x+1,y),f(l,r,x,y-1)});if(s[l]==s[r]&&s[l]==t[x]&&t[x]==t[y])ans=max(ans,2+f(l+1,r-1,x+1,y-1));return ans;};long long ans=f(0,s.size()-1,0,t.size()-1);'''+OUT,('2+f(l+1,r-1,x+1,y-1)','1+f(l+1,r-1,x+1,y-1)','Counts a matching pair of endpoints as a single character.'),cs,commonpal,[('bbb ikkala satrning ham qism-ketma-ketligi va palindrom; uzunligi 3.','bbb is a palindromic subsequence of both strings and has length three.'),('Umumiy harf yo‘q, faqat bo‘sh yozuv umumiy; uzunligi 0.','There is no common character, so only the empty palindrome is common.')])
def avoidpatterns(t):
 lines=t.strip().splitlines();n,m=map(int,lines[0].split());bad=lines[1:]
 return sum(not any(p in ''.join(word) for p in bad) for word in itertools.product('ab',repeat=n))%1000000007
cs=['3 1\naa\n','2 2\na\nb\n','2 2\na\nbab\n','0 1\na\n']
for _ in range(24):
 pats=list(dict.fromkeys(''.join(R.choice('ab') for _ in range(R.randint(1,4))) for i in range(R.randint(1,5))));cs.append(f'{R.randint(0,11)} {len(pats)}\n'+'\n'.join(pats)+'\n')
add('adv-count-binary-words-avoiding-patterns','Bir nechta taqiqlangan bo‘lak','Avoid several forbidden patterns','advanced-cp',2100,
'a va b harflaridan iborat uzunligi n bo‘lgan satrlarni qarang. Berilgan m ta bo‘sh bo‘lmagan naqshning birortasi ham uzluksiz bo‘lak sifatida uchramaydigan satrlar sonini toping. Naqshlar bir-birining ichida bo‘lishi yoki ustma-ust uchrashi mumkin; istalgan bitta uchrash ham satrni yaroqsiz qiladi. Javobni 10^9+7 modulida chiqaring. n=0 bo‘lsa yagona bo‘sh satr mos.',
'Count words of length n over a,b containing none of the supplied nonempty forbidden patterns as a contiguous substring. Patterns may contain one another or overlap, but even one forbidden occurrence invalidates a word. Output the count modulo 10^9+7. For n=0, the unique empty word qualifies.',
'Birinchi qatorda n,m. Keyingi m qatorda bittadan naqsh.','The first line contains n,m. Each of the next m lines contains a forbidden pattern.',['0 ≤ n ≤ 1000','1 ≤ m ≤ 20','1 ≤ |pattern_i| ≤ 20','pattern_i ∈ {a,b}*'],
r'''int n,m;cin>>n>>m;struct Node{int next[2]{-1,-1};int link=0;bool bad=false;};vector<Node>tr(1);while(m--){string s;cin>>s;int u=0;for(char c:s){int b=c-'a';if(tr[u].next[b]<0){tr[u].next[b]=tr.size();tr.emplace_back();}u=tr[u].next[b];}tr[u].bad=true;}queue<int>q;for(int b=0;b<2;++b){int v=tr[0].next[b];if(v<0)tr[0].next[b]=0;else q.push(v);}while(!q.empty()){int u=q.front();q.pop();tr[u].bad=tr[u].bad||tr[tr[u].link].bad;for(int b=0;b<2;++b){int v=tr[u].next[b];if(v<0)tr[u].next[b]=tr[tr[u].link].next[b];else{tr[v].link=tr[tr[u].link].next[b];q.push(v);}}}const long long M=1000000007;vector<long long>d(tr.size());d[0]=1;for(int i=0;i<n;++i){vector<long long>e(tr.size());for(int u=0;u<(int)tr.size();++u)if(!tr[u].bad)for(int b=0;b<2;++b){int v=tr[u].next[b];if(!tr[v].bad)e[v]=(e[v]+d[u])%M;}d=e;}long long ans=accumulate(d.begin(),d.end(),0LL)%M;'''+OUT,('tr[u].bad=tr[u].bad||tr[tr[u].link].bad;','','Ignores forbidden suffixes inherited through failure links.'),cs,avoidpatterns,[('Mos yozuvlar bbb,bba,bab,abb,aba; aa saqlaydiganlar olinmaydi.','The valid words are bbb,bba,bab,abb,aba; words containing aa are excluded.'),('Har qanday ikki belgili yozuv a yoki b naqshini saqlaydi; javob 0.','Every length-two word contains a or b, so no word qualifies.')])
def mincostflow(t):
 v=ints(t);n,m,S,T,F=v[:5];es=[v[5+4*i:9+4*i] for i in range(m)];best=10**18
 for flows in itertools.product(*(range(cap+1) for u,w,cap,cost in es)):
  bal=[0]*n;price=0
  for f,(u,w,cap,cost) in zip(flows,es):bal[u-1]-=f;bal[w-1]+=f;price+=f*cost
  target=[0]*n;target[S-1]=-F;target[T-1]=F
  if bal==target:best=min(best,price)
 return best if best<10**18 else -1
cs=['3 3 1 3 2\n1 2 2 1\n2 3 2 2\n1 3 1 10\n','2 1 1 2 2\n1 2 1 3\n','2 0 1 2 0\n']
for _ in range(22):
 n=R.randint(2,6);pairs=R.sample([(u,w) for u in range(1,n+1) for w in range(1,n+1) if u!=w],R.randint(0,min(7,n*(n-1))));es=[(u,w,R.randint(1,3),R.randint(0,7)) for u,w in pairs];cs.append(f'{n} {len(es)} 1 {n} {R.randint(0,4)}\n'+''.join(f'{u} {w} {cap} {cost}\n' for u,w,cap,cost in es))
add('adv-minimum-cost-fixed-integer-flow','Belgilangan oqimning eng arzon narxi','The cost of a fixed integer flow','advanced-cp',2200,
'Yo‘naltirilgan tarmoqning har bir qirrasida sig‘im va bitta oqim birligining narxi berilgan. S dan T ga aynan F birlik butun oqim yuboring. Har qirradagi oqim 0 dan sig‘imgacha, qolgan barcha cho‘qqilarda kirgan va chiqqan oqim teng bo‘lsin. Oqim·narx ko‘paytmalari yig‘indisini minimal qiling. F birlikni yuborish imkonsiz bo‘lsa -1, F=0 bo‘lsa 0 chiqaring; barcha dastlabki narxlar manfiy emas.',
'Send exactly F units of integer flow from S to T in a directed capacitated network. Edge flows must lie between zero and capacity; every other vertex conserves flow. Minimize the sum of edge flow times its unit cost. Original costs are nonnegative. Output -1 if F units cannot be sent, and zero when F=0.',
'Birinchi qatorda n,m,S,T,F. Keyingi m qatorda u,v,capacity,cost.','The first line contains n,m,S,T,F. The next m lines contain u,v,capacity,cost.',['2 ≤ n ≤ 40','0 ≤ m ≤ 100','1 ≤ S,T ≤ n; S ≠ T','0 ≤ F ≤ 1000','1 ≤ capacity ≤ 1000; 0 ≤ cost ≤ 10^6','Takroriy qirra va o‘ziga qirra yo‘q / no duplicates or self-loops'],
r'''int n,m,S,T,F;cin>>n>>m>>S>>T>>F;--S;--T;struct Edge{int v,rev,cap;long long cost;};vector<vector<Edge>>g(n);auto add=[&](int u,int v,int cap,long long cost){int a=g[u].size(),b=g[v].size();g[u].push_back({v,b,cap,cost});g[v].push_back({u,a,0,-cost});};while(m--){int u,v,cap;long long cost;cin>>u>>v>>cap>>cost;add(u-1,v-1,cap,cost);}long long ans=0;int sent=0;const long long INF=4000000000000000000LL;while(sent<F){vector<long long>d(n,INF);vector<int>pv(n),pe(n),in(n);queue<int>q;d[S]=0;q.push(S);in[S]=1;while(!q.empty()){int u=q.front();q.pop();in[u]=0;for(int i=0;i<(int)g[u].size();++i){auto e=g[u][i];if(e.cap>0&&d[e.v]>d[u]+e.cost){d[e.v]=d[u]+e.cost;pv[e.v]=u;pe[e.v]=i;if(!in[e.v]){in[e.v]=1;q.push(e.v);}}}}if(d[T]==INF){ans=-1;break;}int push=F-sent;for(int v=T;v!=S;v=pv[v])push=min(push,g[pv[v]][pe[v]].cap);for(int v=T;v!=S;v=pv[v]){auto&e=g[pv[v]][pe[v]];e.cap-=push;g[v][e.rev].cap+=push;}sent+=push;ans+=d[T]*push;}'''+OUT,('ans+=d[T]*push','ans+=d[T]','Pays for one unit on an augmentation that sends several units.'),cs,mincostflow,[('1→2→3 yo‘li bo‘ylab ikkita birlikning har biri 1+2=3 turadi; jami 6.','Send two units along 1→2→3, each costing 1+2=3, for total six.'),('Yagona qirra sig‘imi 1, lekin 2 birlik talab qilingan; −1 chiqadi.','The only edge has capacity one but two units are required, so output minus one.')])
assert len(P)==100,len(P)
# Full-bound cases use exact independent totals instead of another copy of the solver.
by={p['judge']:p for p in P}
def known(key,stdin,answer):
 p=by[key]
 if stdin not in p['testInputs']:p['testInputs'].append(stdin);p['oracleOutputs'].append(str(answer)+'\n')
# Keep the ticket near miss terminating and isolate the inclusive coverage boundary.
p=by['dp-min-cost-travel-passes'];p['wrong']=[p['sol'].replace('dur[3]={1,7,30}','dur[3]={1,6,29}')];p['wrongNote']='Makes the seven- and thirty-day passes cover one day too few.'
known(p['judge'],'2 2 3 100\n1 7\n',3)
known('adv-sum-of-all-subarray-gcds','100000\n'+'1000000000 '*100000+'\n',100000*100001//2*1000000000)
known('dp-count-arithmetic-subsequences','1000\n'+'0 '*1000+'\n',(pow(2,1000,1000000007)-1-1000-1000*999//2)%1000000007)
known('greedy-most-weeks-distinct-project-neighbours','100000\n'+'1000000000 '*100000+'\n',100000000000000)
known('greedy-proportional-worker-pay-fraction','10000 10000\n'+'10000 '*10000+'\n'+'10000 '*10000+'\n','100000000/1')
known('bs-maximum-simultaneous-computer-runtime','50000 100000\n'+'1000000000 '*100000+'\n',2000000000)
known('bs-production-machines-with-batch-rests','1 1000\n1000000 1 1000000000\n',1000000000000)
known('bit-and-over-inclusive-integer-range','0 1000000000\n',0)
known('bt-kth-balanced-parenthesis-sequence',f'30 {math.comb(60,30)//31}\n','()'*30)
known('adv-count-binary-words-avoiding-patterns','1000 1\na\n',1)
known('adv-count-binary-words-avoiding-patterns','1000 2\na\nb\n',0)
known('dp-count-increasing-grid-paths','100 100\n'+('1 '*100+'\n')*100,10000)
known('stack-largest-all-one-grid-rectangle','100 100\n'+('1 '*100+'\n')*100,10000)
known('tree-max-vertex-sum-edge-xor-operations','1 1\n0\n',0)
known('tree-median-of-three-vertices','4 1\n4 1\n4 2\n4 3\n1 2 3\n',4)
# Query responses have one answer per line; product lists use one line of n entries.
for p in P:
 if any('\n' in out.strip() for out in p['expect']):
  p['outputUz']='Har bir so‘rov javobini kirish tartibida alohida qatorda chiqaring.'
  p['outputEn']='Print one answer per query on a separate line, in input order.'
p=by['array-product-excluding-self-mod'];p['outputUz']='1 dan n gacha pozitsiyalar uchun n ta qoldiqni bitta qatorda probel bilan ajratib chiqaring.';p['outputEn']='Print n space-separated residues for positions 1 through n, on one line.'
p=by['greedy-proportional-worker-pay-fraction'];p['outputUz']='Qisqartirilgan numerator/denominator kasrini bitta qatorda chiqaring.';p['outputEn']='Print the reduced fraction numerator/denominator on one line.'
# Spell out the sixth-character parenthesis strings unambiguously in notes.
p=by['bt-kth-balanced-parenthesis-sequence'];p['sampleNotesUz'][0]='Tartib: ((())), (()()), (())(), ()(()), ()()(). To‘rtinchi yozuvning olti belgisi: (, ), (, (, ), ).';p['sampleNotesEn'][0]='The fourth sequence has the six characters: opening, closing, opening, opening, closing, closing; its text is ()(()).'
p=by['dp-balanced-sequences-exact-maximum-depth'];p['sampleNotesUz'][0]='Mos yozuvlar (()()), (())() va ()(()). Har birining eng katta balansi 2, jami 3.';p['sampleNotesEn'][0]='The valid sequences are (()()), (())() and ()(()). Each reaches balance two and never three.'
assert len(P)==100 and len({p['judge'] for p in P})==100
assert all(len(p['sampleInputs'])==2 for p in P)
assert all(not any('applying the conditions' in x for x in p['sampleNotesEn']) for p in P)
# Keep prose constraints in their respective language; identifiers and formulas stay shared.
constraint_words={
 '1 ≤ k ≤ number of ones in s':('1 ≤ k ≤ number of ones in s','1 ≤ k ≤ s dagi 1 belgilar soni'),
 'target_i values are distinct / qiymatlar turli':('All target_i values are distinct.','target_i qiymatlari o‘zaro turli.'),
 'Nuqtalar turli / points are distinct':('All points are distinct.','Nuqtalar o‘zaro turli.'),
 'Har bir to‘plamda nuqtalar turli / distinct within each set':('Points within each set are distinct.','Har bir to‘plamdagi nuqtalar o‘zaro turli.'),
 'Takroriy qirra va o‘ziga qirra yo‘q / no duplicates or self-loops':('There are no duplicate edges or self-loops.','Takroriy qirralar yoki o‘ziga ketuvchi qirralar yo‘q.'),
 'a,b,c: kichik lotin harflari / lowercase Latin letters':('a,b,c contain lowercase Latin letters.','a,b,c kichik lotin harflaridan iborat.'),
}
for p in P:
 for i,text in enumerate(p['constraintList']):
  if text in constraint_words:p['constraintList'][i],p['constraintListUz'][i]=constraint_words[text]
  elif 'coordinates' in text:p['constraintListUz'][i]=text.replace('coordinates','koordinatalar')
import argparse
parser=argparse.ArgumentParser(description='Regenerate the 100 AlgoYo‘l tasks 985–1084 and their independent answer oracles.')
parser.add_argument('--output-dir',type=pathlib.Path,default=pathlib.Path(__file__).resolve().parent)
args=parser.parse_args();args.output_dir.mkdir(parents=True,exist_ok=True)
for offset in range(0,100,10):
 path=args.output_dir/f'batch-{985+offset}.mjs'
 path.write_text('// Original AlgoYo‘l tasks, with independent Python answer oracles.\nexport default '+json.dumps(P[offset:offset+10],ensure_ascii=False,indent=2)+';\n')
print('Authored 100 problems: 985–1084. Application bank unchanged.',flush=True)
