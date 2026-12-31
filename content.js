// Week 1 lessons and questions. The lesson text is written fresh from the NCERT Class 5 books' topics; `pages` are the printed page numbers.
// Section: h heading, p paragraphs, mr Marathi help, f figure name (figures.js).
// Question types: mcq (o: right answer first), fill (a: accepted answers), match (p: pairs), cross (w: word, clue),
// order (i: items in the right order), sort (b: two groups, i: item and group), jumble (a: word). s = section index, e = explanation.
const SUBJECTS={
 m:{mr:'गणित',book:'Maths Mela'},
 e:{mr:'इंग्रजी',book:'Santoor'},
 w:{mr:'आपलं जग',book:'Our Wondrous World'},
 a:{mr:'कला',book:'Bansuri'},
 p:{mr:'खेळ व योग',book:'Khel Yoga'}
};
const WEEKS=[[['m1','e1'],['w1','m2'],['e2','w2'],['m3','a1'],['w3','e3'],['m4','p1'],['rev-m','rev-x']]];

const ONES='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS=',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
function numName(n){
 if(n<20)return ONES[n];
 if(n<100)return TENS[n/10|0]+(n%10?'-'+ONES[n%10]:'');
 if(n<1000)return ONES[n/100|0]+' hundred'+(n%100?' '+numName(n%100):'');
 return numName(n/1000|0)+' thousand'+(n%1000?' '+numName(n%1000):'');
}
const fmt=n=>String(n).replace(/\B(?=(\d{3})+$)/g,',');
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const cap1=s=>s[0].toUpperCase()+s.slice(1);
const PLACES=['Ones','Tens','Hundreds','Thousands','Ten Thousands'];
function distinctDigits(n){const d=[1,2,3,4,5,6,7,8,9].sort(()=>Math.random()-.5).slice(0,n);return +d.join('')}
function uniq(right,others){const o=[right];for(const x of others)if(!o.includes(x)&&o.length<4)o.push(x);return o}

const CAPS={
m1:{t:'Reading and writing 5-digit numbers',mrT:'5 अंकी संख्या वाचणे आणि लिहिणे',pages:'1–4',s:[
 {h:'People have always travelled',f:'travel',p:['Thousands of years ago people went on foot or rode on animals. They built boats to cross rivers, lakes and seas. Boats were probably the first transport humans made, long before the bullock cart.','Today there are so many vehicles that we need <b>big numbers</b> to count them. So let us learn to read and write numbers beyond 9,999.'],mr:'पूर्वी लोक पायी, प्राण्यांवर किंवा होडीतून प्रवास करायचे. आता वाहनं इतकी आहेत की मोजायला मोठ्या संख्या लागतात.'},
 {h:'Ten thousands make a new place',f:'pv',p:['Count in thousands: 1,000, 2,000, 3,000 … 9,000. Add one more thousand and you reach <b>10,000</b>, ten thousand.','Every place is <b>10 times</b> the place on its right. 10 ones make 1 ten. 10 tens make 1 hundred. 10 hundreds make 1 thousand. 10 thousands make 1 <b>ten thousand (TTh)</b>.','Change the digits below and watch the number and its name change.'],mr:'प्रत्येक स्थान उजवीकडच्या स्थानाच्या 10 पट असतं. 10 हजार मिळून एक दशहजार (TTh) होतो. खालचे अंक बदलून बघ.'},
 {h:'How to read a 5-digit number',p:['Put a <b>comma</b> after the thousands. It splits the number into two easy parts.','<b>45,867</b>: read the part before the comma, “forty-five thousand”. Then read the rest, “eight hundred sixty-seven”.','If a place has nothing in it, write <b>0</b> there. Ten thousand twenty-four is <b>10,024</b>, not 1,024. The zero keeps the hundreds place.'],mr:'स्वल्पविरामाच्या आधीचा भाग “thousand” म्हणून वाच, मग उरलेला भाग वाच. रिकाम्या स्थानी 0 लिहायला विसरू नको.'},
 {h:'Breaking a number into places',p:['We can open up a number to see what each digit is worth.','9,123 = 9 Thousands + 1 Hundred + 2 Tens + 3 Ones.','13,520 = 1 Ten Thousand + 3 Thousands + 5 Hundreds + 2 Tens + 0 Ones.','The digit 5 in 13,520 is worth <b>500</b>, because it sits in the hundreds place.'],mr:'अंकाची किंमत त्याच्या जागेवर ठरते. 13,520 मधला 5 शतकाच्या जागी आहे, म्हणून त्याची किंमत 500.'}],
 act:'Ask at home how many kilometres your vehicle, or a neighbour’s, has run. Write the number with a comma and in words.',
 q:[
 {t:'mcq',s:0,q:'Which was probably the first form of transport made by humans?',o:['Boat','Bullock cart','Train','Car'],e:'Boats came long before bullock carts.'},
 {t:'fill',s:1,q:'9,000 + 1,000 = ___',a:['10000'],e:'One more thousand after 9,000 makes ten thousand, 10,000.'},
 {t:'fill',s:1,q:'10 Hundreds = ___ Thousand',a:['1','one'],e:'10 × 100 = 1,000, which is 1 thousand.'},
 {t:'match',s:1,q:'Match the equal amounts.',p:[['10 Ones','1 Ten'],['10 Tens','1 Hundred'],['10 Hundreds','1 Thousand'],['10 Thousands','1 Ten Thousand']],e:'Each place is 10 times the one on its right.'},
 {t:'match',s:2,q:'Match each number with its name.',p:[['10,001','Ten thousand one'],['10,010','Ten thousand ten'],['10,100','Ten thousand one hundred'],['11,000','Eleven thousand']],e:'Look at which place the 1 is sitting in.'},
 {t:'cross',s:2,q:'Number-word crossword',w:[['FORTY','4 tens'],['TEN','10 ones make one of these'],['ZERO','Digit written in an empty place'],['FIFTY','5 tens']],e:'Forty has no “u” in it.'},
 {t:'cross',s:1,q:'Place value crossword',w:[['HUNDRED','10 tens'],['TEN','10 ones'],['ONES','The place on the far right'],['DIGIT','Any one of 0 to 9']],e:'Ones, tens, hundreds, thousands, ten thousands.'},
 {t:'order',s:1,q:'Tap the places from smallest to biggest.',i:['Ones','Tens','Hundreds','Thousands','Ten Thousands'],e:'Each step is 10 times bigger.'},
 {t:'jumble',s:2,q:'Unscramble: the number name for 1,000 is “one ___”.',a:'THOUSAND',e:'1,000 is one thousand.'},
 {t:'sort',s:2,q:'Is it a 4-digit or a 5-digit number?',b:['4-digit','5-digit'],i:[['9,990',0],['10,002',1],['45,867',1],['8,045',0]],e:'Count every digit, zeros too. The comma is not a digit.'},
 {g:()=>{const n=rnd(10,99)*1000+rnd(0,999);return{t:'fill',s:2,q:`Write in digits: ${cap1(numName(n))} = ___`,a:[String(n)],e:`It is ${fmt(n)}.`}}},
 {g:()=>{const n=distinctDigits(5),s=String(n),i=rnd(1,4),v=s[i]*10**(4-i);return{t:'mcq',s:3,q:`In ${fmt(n)}, what is the digit ${s[i]} worth?`,o:uniq(fmt(v),[1,10,100,1000,10000].map(k=>fmt(s[i]*k))),e:`${s[i]} is in the ${PLACES[4-i]} place, so it is worth ${fmt(v)}.`}}},
 {g:()=>{const d=[rnd(1,9),rnd(0,9),rnd(1,9),rnd(0,9),rnd(1,9)],n=+d.join('');return{t:'fill',s:3,q:`${d[0]} Ten Thousand + ${d[1]} Thousands + ${d[2]} Hundreds + ${d[3]} Tens + ${d[4]} Ones = ___`,a:[String(n)],e:`Put each digit in its place: ${fmt(n)}.`}}},
 {g:()=>{const a=rnd(1,9),n=a*10000+rnd(1,9)*10+rnd(1,9),w=cap1(numName(n));return{t:'mcq',s:2,q:`How do we read ${fmt(n)}?`,o:uniq(w,[cap1(numName(a*1000+n%100)),cap1(numName(a*10000+n%100*10)),cap1(numName(a*10000+1000+n%100))]),e:`${fmt(n)} is ${numName(n)}.`}}}
 ]},

m2:{t:'Number patterns, comparing and digit swap',mrT:'संख्यांचे क्रम, तुलना आणि अंकांची अदलाबदल',pages:'5–7',s:[
 {h:'Find the jump, then continue',f:'jump',p:['In a number pattern the same jump repeats. To find the jump, subtract a number from the next one.','1,050, 2,100, 3,150, 4,200 … The jump is 2,100 − 1,050 = <b>1,050</b>. So the next number is 5,250.','A pattern can also go down. In 73,005, 72,005, 71,005 the jump is 1,000 less each time.'],mr:'दोन शेजारच्या संख्यांची वजाबाकी कर. तो फरक म्हणजे “उडी”. तीच उडी पुढे चालू ठेव.'},
 {h:'Digits first, then compare',p:['Which is bigger, 9,990 or 49,014? A student said 9,990, because 9 is more than 4. That is <b>not</b> right.','Count the digits first. 9,990 has 4 digits and 49,014 has 5. The number with <b>more digits is bigger</b>.','If both have the same number of digits, compare from the <b>left</b>. 40,473 and 40,347: ten thousands are the same, thousands are the same, then 4 hundreds is more than 3 hundreds. So 40,473 is bigger.'],mr:'आधी अंक मोज. जास्त अंक म्हणजे मोठी संख्या. अंक सारखेच असतील तर डावीकडून एकेक अंक तपास.'},
 {h:'Numbers on a line',f:'nline',p:['On a number line, numbers grow as you go right. The number further to the right is always bigger.','<b>Increasing order</b> means smallest first. <b>Decreasing order</b> means biggest first.'],mr:'संख्यारेषेवर उजवीकडे जाताना संख्या मोठी होते. Increasing म्हणजे चढता क्रम, decreasing म्हणजे उतरता क्रम.'},
 {h:'Digit swap',p:['Swap two digits and the number changes. In 1,478, swap 7 and 4 to get 1,748.','To make a number <b>as big as possible</b>, bring the biggest digit to the front. In 48,247, swap the first 4 with 8 to get <b>84,247</b>.','To make it <b>as small as possible</b>, bring the smallest digit to the front: swap the first 4 with 2 to get <b>28,447</b>.'],mr:'सर्वात मोठी संख्या हवी तर मोठा अंक पुढे आण. सर्वात लहान हवी तर लहान अंक पुढे आण (पण 0 नाही).'}],
 act:'Write any 5-digit number. Swap two digits to make it bigger, then swap two to make it smaller. Show someone at home.',
 q:[
 {t:'mcq',s:1,q:'Which number is greater, 9,990 or 49,014?',o:['49,014','9,990','They are equal'],e:'49,014 has 5 digits. 9,990 has only 4.'},
 {t:'fill',s:3,q:'Swap two digits of 48,247 to make the biggest number you can: ___',a:['84247'],e:'Bring 8 to the front: 84,247.'},
 {t:'fill',s:3,q:'Swap 1 and 3 in 10,593. The new number is ___',a:['30591'],e:'1 and 3 change places: 30,591.'},
 {t:'match',s:1,q:'Match each number with its name.',p:[['50,005','Fifty thousand five'],['45,045','Forty-five thousand forty-five'],['26,050','Twenty-six thousand fifty'],['81,200','Eighty-one thousand two hundred']],e:'Read up to the comma, say “thousand”, then read the rest.'},
 {t:'match',s:0,q:'Match each pattern with its jump.',p:[['5,501, 6,401, 7,301','+900'],['10,100, 10,200, 10,300','+100'],['10,794, 10,796, 10,798','+2'],['82,350, 83,350, 84,350','+1,000']],e:'Subtract the first number from the second.'},
 {t:'cross',s:2,q:'Comparing-words crossword',w:[['GREATER','Bigger than'],['LESS','Smaller than'],['EQUAL','Exactly the same'],['LEFT','Side to start comparing from']],e:'Start from the left and compare digit by digit.'},
 {t:'cross',s:0,q:'Pattern crossword',w:[['PATTERN','Numbers that follow a rule'],['JUMP','The step from one number to the next'],['NEXT','The number that comes after'],['ORDER','Increasing or decreasing ___']],e:'Find the jump and you know the pattern.'},
 {t:'order',s:2,q:'Tap in increasing order (smallest first).',i:['18,926','34,407','34,740','40,347','47,340'],e:'18,926 is smallest. Then compare thousands and hundreds.'},
 {t:'order',s:2,q:'Tap in decreasing order (biggest first).',i:['74,430','73,404','40,473','40,347'],e:'Both 70-thousands come first; 74 thousand beats 73 thousand.'},
 {t:'sort',s:2,q:'Is it less than or more than 50,000?',b:['Less','More'],i:[['49,900',0],['50,005',1],['9,999',0],['73,404',1]],e:'50,005 is just 5 more than 50,000.'},
 {t:'jumble',s:2,q:'Unscramble: the opposite of increasing is ___.',a:'DECREASING',e:'Decreasing order goes from biggest to smallest.'},
 {g:()=>{const j=[10,20,100,900,1000][rnd(0,4)],a=rnd(10000,70000);return{t:'fill',s:0,q:`${fmt(a)}, ${fmt(a+j)}, ${fmt(a+2*j)}, ___`,a:[String(a+3*j)],e:`The jump is ${fmt(j)}, so the next number is ${fmt(a+3*j)}.`}}},
 {g:()=>{const j=[10,100,1000][rnd(0,2)],a=rnd(20000,90000);return{t:'fill',s:0,q:`${fmt(a)}, ${fmt(a-j)}, ${fmt(a-2*j)}, ___`,a:[String(a-3*j)],e:`It goes down by ${fmt(j)} each time: ${fmt(a-3*j)}.`}}},
 {g:()=>{const h=rnd(10,89)*1000,x=rnd(1,8),a=h+x*100+rnd(10,99),b=h+(x+1)*100+rnd(10,99),c=h/10+rnd(1,99);const o=[a,b,Math.round(c)];return{t:'mcq',s:1,q:'Which is the greatest?',o:uniq(fmt(b),[fmt(o[0]),fmt(o[2])]),e:`Same thousands, so compare hundreds: ${fmt(b)} is greatest.`}}},
 {g:()=>{const n=rnd(20,99)*1000+rnd(1,99);return{t:'fill',s:1,q:`Write in digits: ${cap1(numName(n))} = ___`,a:[String(n)],e:`It is ${fmt(n)}. Do not forget the zeros.`}}}
 ]},

m3:{t:'Nearest ten, hundred and thousand',mrT:'जवळचे दशक, शतक आणि हजार',pages:'7–10',s:[
 {h:'The hungry rabbit',f:'rd',p:['A rabbit sits at 2,346 and its food is on the tens on both sides, 2,340 and 2,350. Which is closer?','To 2,340 it needs 6 jumps. To 2,350 it needs only 4. So the <b>nearest ten</b> of 2,346 is <b>2,350</b>.','Move the rabbit below and see where it should go.'],mr:'ससा 2,346 वर आहे. 2,350 फक्त 4 उड्या दूर आहे, म्हणून ते जवळचं दशक. खाली ससा हलवून बघ.'},
 {h:'Nearest hundred and thousand',p:['The same idea works for bigger steps. 2,346 lies between 2,300 and 2,400. It is 46 away from 2,300 and 54 away from 2,400. The <b>nearest hundred</b> is <b>2,300</b>.','It also lies between 2,000 and 3,000. The <b>nearest thousand</b> is <b>2,000</b>.','<b>Quick trick:</b> look at the digit just to the right. For the nearest hundred, look at the tens digit. 0 to 4 goes down, 6 to 9 goes up. For a 5, check which side is really closer.'],mr:'जवळचं शतक हवं तर दशकाचा अंक बघ. 0 ते 4 असेल तर मागे, 6 ते 9 असेल तर पुढे.'},
 {h:'How far in one hour?',f:'speed',p:['Different ways to travel cover different distances in an hour. The chart shows the most a person usually covers, in kilometres.','An aircraft is far off this chart, at 750 to 920 km in an hour. A spacecraft goes at least 28,000 km!'],mr:'आलेखात एका तासात जास्तीत जास्त किती किमी जाता येतं ते दाखवलं आहे. सर्वात लांब पट्टी रेल्वेची आहे.'},
 {h:'Distance and vehicles',p:['A cyclist covers 15 km every hour. In 4 hours she covers 15 × 4 = <b>60 km</b>.','A school has 461 girls and 439 boys, 900 children in all. If a minibus takes 25, they need 900 ÷ 25 = <b>36</b> minibuses.','Sometimes children are left over. 10 children in cars of 4: two cars take 8, and 2 children still need a car. So <b>3 cars</b> are needed.'],mr:'अंतर = एका तासाचं अंतर × तास. काही मुलं उरली तर त्यांच्यासाठी आणखी एक गाडी लागते.'}],
 act:'Find the nearest ten, hundred and thousand of 5,789 in your notebook. Draw a small number line for each.',
 q:[
 {t:'match',s:1,q:'The number is 3,176. Match each “nearest” to its answer.',p:[['Nearest ten','3,180'],['Nearest hundred','3,200'],['Nearest thousand','3,000'],['The number itself','3,176']],e:'76 is closer to 100 than to 0, but 176 is closer to 0 than to 1,000.'},
 {t:'match',s:2,q:'Match the transport with the distance in one hour.',p:[['On foot','3–5 km'],['Cycle','12–20 km'],['Motorbike','40–60 km'],['Aircraft','750–920 km']],e:'Aircraft are far faster than anything on the road.'},
 {t:'cross',s:2,q:'Travel crossword',w:[['TRAIN','Runs on rails'],['CYCLE','Two wheels and pedals'],['BOAT','Crosses a river'],['CAMEL','Animal used in deserts']],e:'All of these help people travel.'},
 {t:'cross',s:1,q:'Rounding crossword',w:[['NEAREST','Closest'],['RABBIT','The hungry animal on the number line'],['TEN','2,350 is the nearest ___ of 2,346'],['STEP','One small move on the line']],e:'Nearest means the one with the fewest jumps.'},
 {t:'order',s:2,q:'Tap from slowest to fastest.',i:['On foot','Cycle','Motorbike','Aircraft','Spacecraft'],e:'5, 20, 60, 920 and 28,000 km in an hour.'},
 {t:'sort',s:0,q:'Is the nearest ten 40 or 50?',b:['40','50'],i:[['43',0],['47',1],['38',0],['52',1]],e:'Count the jumps to 40 and to 50.'},
 {t:'fill',s:3,q:'A cyclist covers 15 km in 1 hour. In 4 hours she covers ___ km.',a:['60'],e:'15 × 4 = 60 km.'},
 {t:'fill',s:3,q:'10 children, 4 in each car. Cars needed: ___',a:['3','three'],e:'2 cars take 8 children. The other 2 need one more car.'},
 {t:'mcq',s:2,q:'In the chart, which covers the most distance in an hour?',o:['Train','Ship','Motorbike','Horse'],e:'A train can cover up to 160 km.'},
 {t:'jumble',s:2,q:'Unscramble: it travels to outer space.',a:'SPACECRAFT',e:'A spacecraft goes at least 28,000 km in an hour.'},
 {g:()=>{let n;do n=rnd(1001,9899);while(n%10==5||n%10==0);const r=Math.round(n/10)*10;return{t:'fill',s:0,q:`The nearest ten of ${fmt(n)} is ___`,a:[String(r)],e:`${fmt(r)} is only ${Math.abs(r-n)} away.`}}},
 {g:()=>{let n;do n=rnd(1001,9399);while(n%100==50||n%100==0);const r=Math.round(n/100)*100,l=Math.floor(n/100)*100;return{t:'mcq',s:1,q:`What is the nearest hundred of ${fmt(n)}?`,o:uniq(fmt(r),[fmt(l),fmt(l+100),fmt(Math.round(n/1000)*1000),fmt(l+200)]),e:`It lies between ${fmt(l)} and ${fmt(l+100)}. ${fmt(r)} is closer.`}}},
 {g:()=>{let n;do n=rnd(1001,9499);while(n%1000==500||n%1000==0);const r=Math.round(n/1000)*1000;return{t:'fill',s:1,q:`The nearest thousand of ${fmt(n)} is ___`,a:[String(r)],e:`${fmt(r)} is ${fmt(Math.abs(r-n))} away.`}}},
 {g:()=>{const a=[2,3,4,5,6,10][rnd(0,5)],b=rnd(5,12);return{t:'fill',s:3,q:`${a*b} children are going on a trip. Each vehicle takes ${a}. Vehicles needed: ___`,a:[String(b)],e:`${a*b} ÷ ${a} = ${b}.`}}}
 ]},

m4:{t:'Number puzzles and chapter 1 practice',mrT:'संख्यांची कोडी आणि धडा 1 चा सराव',pages:'11–16',s:[
 {h:'Lion, sheep and grass',f:'river',p:['A boatman must take a lion, a sheep and a bundle of grass across a river. The boat holds him and <b>one</b> of them at a time.','If he leaves the lion with the sheep, the lion eats the sheep. If he leaves the sheep with the grass, the sheep eats the grass. Can you take all three across safely?'],mr:'नावाड्याला सिंह, मेंढी आणि गवत पलीकडे न्यायचं आहे. एका वेळी एकच नेता येतं. मार्ग शोध! इशारा: आणलेली वस्तू परतही नेता येते.'},
 {h:'The puzzle that always ends in 9',f:'nine',p:['Pick two different digits, say 3 and 7. Make two numbers, 73 and 37. Subtract: 73 − 37 = 36. Now do the same with 3 and 6. Keep going until one digit is left. It is always <b>9</b>!','<b>Why?</b> Each answer is 9 times the difference of the digits. 7 − 3 = 4, and 4 × 9 = 36. So if you want the answer 27, choose digits that differ by 3.'],mr:'उत्तर नेहमी (अंकांमधला फरक × 9) असतं. 7 − 3 = 4, म्हणून 4 × 9 = 36. शेवटी नेहमी 9 उरतो.'},
 {h:'Expanded form and regrouping',p:['<b>Expanded form</b> shows what each digit is worth. 10,304 = 10,000 + 300 + 4. Skip the places that have zero.','The same number can be grouped in many ways. 983 = 9 Hundreds + 8 Tens + 3 Ones, and also <b>90 Tens + 83 Ones</b>.','<b>With money:</b> how many ₹10 notes are in ₹7,934? 793 notes make ₹7,930, and ₹4 is left. How many ₹100 notes? 79.'],mr:'विस्तारित रूपात प्रत्येक अंकाची किंमत लिहितात. ₹7,934 मध्ये ₹100 च्या 79 नोटा, ₹10 च्या 793 नोटा.'},
 {h:'The king’s horses',f:'horses',p:['A king had 20 horses in a square stable. One was stolen, but the caretaker showed 5 horses on each side and said 5 × 4 = 20.','The trick is in the <b>corners</b>. A horse in a corner is counted twice, once for each side it stands on. So the total is less than 20!','The picture shows 18 horses with 5 on every side. Count them one by one.'],mr:'कोपऱ्यातला घोडा दोन बाजूंमध्ये मोजला जातो, म्हणून 5 × 4 = 20 चुकीचं ठरतं. चित्रात खरे घोडे 18 आहेत.'}],
 act:'Use 18 small stones and arrange them in a square with 5 on each side. Then try it with 17.',
 q:[
 {t:'order',s:0,q:'Tap the first four trips of the boatman in order.',i:['Take the sheep across','Come back alone','Take the lion across','Bring the sheep back'],e:'The sheep must never be left with the lion or the grass, so it rides back.'},
 {t:'mcq',s:0,q:'Which two are safe together without the boatman?',o:['Lion and grass','Lion and sheep','Sheep and grass'],e:'A lion does not eat grass.'},
 {t:'fill',s:1,q:'81 − 18 = ___',a:['63'],e:'8 − 1 = 7, and 7 × 9 = 63.'},
 {t:'fill',s:1,q:'Whatever two digits you start with, the puzzle ends in ___',a:['9','nine'],e:'Every answer is a multiple of 9, and the last one is 9.'},
 {t:'mcq',s:1,q:'Which digits give a difference of 27?',o:['5 and 2','7 and 3','9 and 1','4 and 5'],e:'The digits must differ by 3, because 3 × 9 = 27.'},
 {t:'mcq',s:3,q:'Why was the caretaker’s count of 20 wrong?',o:['Corner horses were counted twice','He forgot one side','The horses were moving','A side had 6 horses'],e:'Each corner belongs to two sides.'},
 {t:'match',s:2,q:'Match the number with its expanded form.',p:[['8,062','8,000 + 60 + 2'],['9,980','9,000 + 900 + 80'],['10,304','10,000 + 300 + 4'],['23,004','20,000 + 3,000 + 4']],e:'Skip the places that hold zero.'},
 {t:'match',s:2,q:'How many notes are in ₹65,342?',p:[['₹10 notes','6,534'],['₹100 notes','653'],['₹1,000 bundles','65'],['₹500 notes','130']],e:'Two ₹500 notes make a thousand, so 65 × 2 = 130.'},
 {t:'cross',s:0,q:'Puzzle crossword',w:[['SHEEP','It eats the grass'],['HORSE','The king loved this animal'],['LION','It would eat the sheep'],['CORNER','Two sides meet here']],e:'All from the chapter’s puzzles.'},
 {t:'cross',s:3,q:'The king’s stable crossword',w:[['STABLE','Horses live here'],['THIEF','He stole a horse'],['SQUARE','Shape with four equal sides'],['KING','He owned 20 horses']],e:'The stable was square, so it had four corners.'},
 {t:'order',s:2,q:'Tap the bike prices in ascending order.',i:['₹39,999','₹49,900','₹89,999','₹90,000','₹94,983'],e:'₹89,999 is just ₹1 less than ₹90,000.'},
 {t:'sort',s:1,q:'Do the digits give 36 or 45?',b:['36','45'],i:[['7 and 3',0],['6 and 1',1],['9 and 5',0],['8 and 3',1]],e:'A difference of 4 gives 36, a difference of 5 gives 45.'},
 {g:()=>{const a=rnd(3,9),b=rnd(1,a-1);return{t:'fill',s:1,q:`Digits ${a} and ${b}: ${a}${b} − ${b}${a} = ___`,a:[String(9*(a-b))],e:`${a} − ${b} = ${a-b}, and ${a-b} × 9 = ${9*(a-b)}.`}}},
 {g:()=>{const n=rnd(2001,9899);return{t:'fill',s:2,q:`How many ₹100 notes are there in ₹${fmt(n)}? ___`,a:[String(n/100|0)],e:`${n/100|0} notes make ₹${fmt((n/100|0)*100)}.`}}},
 {g:()=>{const h=rnd(2,9),t=rnd(1,9),o=rnd(1,9),n=h*100+t*10+o;return{t:'fill',s:2,q:`${n} = ${h*10} Tens + ___ Ones`,a:[String(t*10+o)],e:`${h*10} Tens is ${h*100}, so ${t*10+o} ones are left.`}}}
 ]},

e1:{t:'Papa’s Spectacles',mrT:'कविता, नवीन शब्द आणि क्रम',pages:'1–3',s:[
 {h:'What happens in the poem',f:'papa',p:['First read the poem aloud on <b>page 1 of your Santoor book</b>. Then read this retelling.','Papa has lost his only pair of spectacles. Without them he cannot read the newspaper, watch TV or cut vegetables. He checks his pockets, looks under his chair and searches near the window. He looks everywhere.','His child asks him to stop, walks up close and tells him the answer. The spectacles are right there, <b>on his head</b>!'],mr:'आधी पुस्तकातली कविता मोठ्याने वाच. बाबांचा चष्मा हरवतो. ते सगळीकडे शोधतात, पण चष्मा त्यांच्या डोक्यावरच असतो!'},
 {h:'New words',f:'words',p:['<b>Spectacles</b>: glasses that help us see clearly.','<b>Pair</b>: two things that go together.','<b>Glanced</b>: looked quickly.','<b>Searching</b>: looking carefully to find something.','<b>Misplaced</b>: put somewhere and then forgotten.'],mr:'spectacles = चष्मा, pair = जोडी, glanced = पटकन बघितलं, searching = शोधत आहे, misplaced = ठेवलं पण विसरलं.'},
 {h:'Smallest to biggest',p:['<b>Ascending order</b> means going up: start with the smallest or lightest and end with the biggest or heaviest.','Clothes: handkerchief, towel, bedsheet, sari.','Animals: squirrel, rabbit, ox, elephant.','Numbers written in words can be ordered too: fourteen, twenty-nine, forty-seven, ninety-one.'],mr:'Ascending म्हणजे चढता क्रम: सर्वात लहान आधी, सर्वात मोठं शेवटी.'},
 {h:'Saying thank you',p:['When something is lost, someone often helps us find it. Showing that we are thankful is called <b>gratitude</b>.','You can say: “Thank you for helping me find my bottle.” Or: “I am grateful for your help.”'],mr:'मदत करणाऱ्याचे आभार मान. Gratitude म्हणजे कृतज्ञता.'}],
 act:'List three things that often get lost at home, and who finds them. Write a thank-you line for that person.',
 q:[
 {t:'mcq',s:0,q:'What is Papa searching for?',o:['His spectacles','His newspaper','His keys','His chair'],e:'He has lost his only pair of spectacles.'},
 {t:'mcq',s:0,q:'Where are the spectacles at last?',o:['On his head','Under the chair','In his pocket','Near the window'],e:'They were on his head all the time!'},
 {t:'mcq',s:0,q:'Which of these can Papa not do without his spectacles?',o:['Read the newspaper','Walk','Talk','Sleep'],e:'He needs them to see small letters clearly.'},
 {t:'fill',s:0,q:'Papa looked under his ___.',a:['chair'],e:'He glanced under his chair.'},
 {t:'fill',s:1,q:'Two things that go together make a ___.',a:['pair'],e:'A pair is two of something.'},
 {t:'fill',s:3,q:'Complete the line: “___ you for helping me.”',a:['thank'],e:'Thank you shows gratitude.'},
 {t:'match',s:1,q:'Match the word with its meaning.',p:[['glanced','looked quickly'],['searching','trying to find'],['pair','a set of two'],['misplaced','put somewhere and forgot']],e:'Read the New words part again if you mixed these up.'},
 {t:'match',s:0,q:'Match the place with what Papa did there.',p:[['Pockets','checked inside'],['Chair','glanced under'],['Window','searched near'],['Head','found them on it']],e:'Pockets, chair, window and then, at last, his head.'},
 {t:'cross',s:1,q:'Papa’s crossword',w:[['SPECTACLES','Papa lost these'],['PAIR','Set of two'],['CHAIR','Papa looked under it'],['HEAD','They were on his ___']],e:'Spectacles is spelt s-p-e-c-t-a-c-l-e-s.'},
 {t:'cross',s:0,q:'At home crossword',w:[['WINDOW','Papa searched near it'],['POCKET','You keep small things in it'],['PAPER','News is printed on it'],['DOOR','You open it to enter a room']],e:'Papa searched near the window and in his pockets.'},
 {t:'order',s:2,q:'Tap from lightest to heaviest.',i:['Cherry','Strawberry','Apple','Watermelon'],e:'A cherry is lightest and a watermelon is heaviest.'},
 {t:'order',s:2,q:'Tap from smallest to biggest.',i:['Squirrel','Rabbit','Ox','Elephant'],e:'That is ascending order.'},
 {t:'order',s:0,q:'Put the story in order.',i:['Papa loses his spectacles','He searches everywhere','His child says stop','They are found on his head'],e:'Lost, searched, stopped, found.'},
 {t:'jumble',s:1,q:'Unscramble: looked quickly.',a:'GLANCED',e:'Glanced means looked quickly.'},
 {t:'jumble',s:2,q:'Unscramble: ___ order goes from smallest to biggest.',a:'ASCENDING',e:'Ascending means going up.'},
 {t:'mcq',s:3,q:'Which word means being thankful?',o:['Gratitude','Anger','Hurry','Doubt'],e:'Gratitude is the feeling of being thankful.'}
 ]},

e2:{t:'A pair of, spelling and prepositions',mrT:'जोडी, अचूक स्पेलिंग आणि prepositions',pages:'4–6',s:[
 {h:'“A pair of …”',f:'pairs',p:['We say <b>a pair of</b> for two things that are used together: a pair of shoes, a pair of socks, a pair of earrings.','We also use it for one thing that has two joined parts: a pair of scissors, a pair of trousers, a pair of spectacles.','Do not say “a pair of umbrella”. One umbrella has no partner!'],mr:'दोन गोष्टी एकत्र वापरतात तेव्हा “a pair of” म्हणतात. कात्री आणि पँट एकच असते, पण तिला दोन भाग असतात, म्हणून तिथेही चालतं.'},
 {h:'Spell it right',p:['Some words are tricky. Break them into parts and say each part.','<b>veg-e-ta-bles</b> · <b>spec-ta-cles</b> · <b>bal-loon</b> (two l, two o) · <b>el-e-phant</b> (ph sounds like f) · <b>car-pen-ter</b>','For <b>receive</b>, remember: after c, write <b>e before i</b>. The head of a school is the princi<b>pal</b>. Think: the principal is your <b>pal</b>.'],mr:'अवघड शब्द तुकड्यांत तोडून म्हण: bal-loon, veg-e-ta-bles. receive मध्ये c नंतर ei येतं.'},
 {h:'Prepositions show place and time',f:'prep',p:['A <b>preposition</b> tells us where or when.','<b>in</b> the box · <b>on</b> the table · <b>above</b> the bed (higher, not touching) · <b>around</b> the house (on all sides) · <b>among</b> the newspapers (in the middle of many).','For time: wash your hands <b>before</b> eating, and brush your teeth <b>after</b> dinner.'],mr:'in = आत, on = वर (टेकलेलं), above = वर (न टेकता), around = सभोवती, among = अनेकांमध्ये, before = आधी, after = नंतर.'}],
 act:'Hide a small toy. Write three clues using in, on, under, above or among, and ask someone to find it.',
 q:[
 {t:'mcq',s:0,q:'Which one is correct?',o:['a pair of scissors','a pair of umbrella','a pair of nose','a pair of sun'],e:'Scissors have two joined blades.'},
 {t:'fill',s:0,q:'I wear a pair of ___ on my feet before I put on my shoes. (5 letters)',a:['socks'],e:'Socks come as a pair, one for each foot.'},
 {t:'mcq',s:1,q:'Which spelling is correct?',o:['vegetables','vegatables','veggetables','vegitables'],e:'veg-e-ta-bles.'},
 {t:'mcq',s:1,q:'Which spelling is correct?',o:['receive','recieve','raceive','receeve'],e:'After c, e comes before i.'},
 {t:'fill',s:1,q:'Correct the spelling: baloon → ___',a:['balloon'],e:'Two l and two o: balloon.'},
 {t:'fill',s:2,q:'The book is ___ the table. (it is touching the top)',a:['on'],e:'On means touching the surface.'},
 {t:'fill',s:2,q:'Wash your hands ___ eating. (not after)',a:['before'],e:'First wash, then eat.'},
 {t:'mcq',s:2,q:'We found the letter ___ a pile of old newspapers.',o:['among','before','after','above it'],e:'Among means in the middle of many things.'},
 {t:'match',s:2,q:'Match the preposition with its meaning.',p:[['around','on all sides of'],['among','in the middle of many'],['above','higher, not touching'],['before','earlier than']],e:'Look at the pictures again if you mixed these up.'},
 {t:'match',s:0,q:'Match the pair with where you wear or use it.',p:[['a pair of gloves','hands'],['a pair of shoes','feet'],['a pair of earrings','ears'],['a pair of spectacles','eyes']],e:'We have two of each!'},
 {t:'cross',s:1,q:'Spelling crossword',w:[['ELEPHANT','Biggest land animal'],['WATER','We drink it'],['FRUIT','Apple or mango'],['HOUSE','We live in it']],e:'Fruit is f-r-u-i-t.'},
 {t:'cross',s:2,q:'Preposition crossword',w:[['AROUND','On all sides'],['AFTER','Opposite of before'],['ABOVE','Higher than'],['UNDER','Below']],e:'All four are prepositions.'},
 {t:'sort',s:2,q:'Does it tell where or when?',b:['Where','When'],i:[['on the shelf',0],['after lunch',1],['before sunset',1],['above the door',0]],e:'Before and after are about time here.'},
 {t:'sort',s:1,q:'Is the spelling right or wrong?',b:['Right','Wrong'],i:[['carpenter',0],['elefant',1],['principal',0],['spactacles',1]],e:'elephant and spectacles are the right spellings.'},
 {t:'jumble',s:1,q:'Unscramble: he makes things from wood.',a:'CARPENTER',e:'car-pen-ter.'},
 {t:'order',s:2,q:'Tap the words to make a sentence.',i:['The cat','is sleeping','under','the old chair.'],e:'The cat is sleeping under the old chair.'}
 ]},

e3:{t:'Opposites, sounds and story writing',mrT:'विरुद्धार्थी शब्द, उच्चार आणि गोष्ट लिहिणे',pages:'7–10',s:[
 {h:'Opposites',f:'opp',p:['Opposites are words with reversed meanings.','near – far · big – small · new – old · slow – fast · inside – outside · bright – dark · happy – sad · yes – no · bought – sold.','Learning words in opposite pairs helps you remember two words at once.'],mr:'विरुद्धार्थी शब्द जोडीने पाठ कर: near – far, slow – fast, bought – sold.'},
 {h:'Same sound, different spelling',p:['Some words sound the same but have different spellings and meanings.','<b>sun</b> (in the sky) and <b>son</b> (a boy child) · <b>deer</b> (an animal) and <b>dear</b> (loved) · <b>knot</b> (in a rope) and <b>not</b> · <b>hair</b> and <b>hare</b> · <b>ate</b> and <b>eight</b>.','Other pairs look alike but sound different, such as <b>bed – bad</b> and <b>fill – feel</b>. Say them slowly and listen.'],mr:'sun आणि son चा उच्चार सारखाच, पण अर्थ वेगळा. bed आणि bad चा उच्चार मात्र वेगळा आहे.'},
 {h:'Turn a poem into a story',p:['You can tell the poem as a story. Use the <b>present tense</b> if it is happening now.','“Today my father <b>is</b> unhappy. He <b>looks</b> for his spectacles. I <b>tell</b> him to stop.”','If it already happened, use the <b>past tense</b>: “One day my father <b>lost</b> his spectacles. He <b>looked</b> everywhere.”','Choose one tense and stay with it until the end.'],mr:'गोष्ट आत्ता घडत असेल तर present tense (looks, tells). घडून गेली असेल तर past tense (looked, told). मध्येच बदलू नको.'},
 {h:'A riddle for you',f:'onion',p:['I bring it home from the market. When I cut it, my eyes fill with tears, but I am not sad. What is it?','It is an <b>onion</b>! A riddle gives clues and lets the listener guess.'],mr:'कोडं: बाजारातून आणतो, कापलं की डोळ्यांत पाणी येतं. उत्तर: कांदा (onion).'}],
 act:'Write the story of Papa’s Spectacles in 5 or 6 sentences. Begin with “Today, my father is unhappy.”',
 q:[
 {t:'fill',s:0,q:'The opposite of “near” is ___.',a:['far'],e:'Near and far are opposites.'},
 {t:'fill',s:0,q:'A snail is slow. A cheetah is ___.',a:['fast','quick'],e:'The opposite of slow is fast.'},
 {t:'mcq',s:0,q:'What is the opposite of “bought”?',o:['sold','brought','buy','told'],e:'One person bought it, the other person sold it.'},
 {t:'mcq',s:1,q:'The ___ is shining in the sky.',o:['sun','son','soon','sum'],e:'Sun is in the sky. A son is a boy child.'},
 {t:'mcq',s:1,q:'Which pair sounds different?',o:['bed – bad','sun – son','deer – dear','hair – hare'],e:'Bed and bad have different vowel sounds.'},
 {t:'fill',s:1,q:'It sounds like “eight”: I ___ an apple yesterday.',a:['ate'],e:'Ate is the past tense of eat.'},
 {t:'fill',s:2,q:'Change to past tense: He looks. → He ___.',a:['looked'],e:'Add -ed: looked.'},
 {t:'mcq',s:2,q:'Which sentence is in the present tense?',o:['He searches the room.','He searched the room.','He lost his pen.','I told him.'],e:'Searches is happening now.'},
 {t:'fill',s:3,q:'You cut me and your eyes water. I am an ___.',a:['onion'],e:'Cutting an onion brings tears.'},
 {t:'match',s:0,q:'Match the opposites.',p:[['bright','dark'],['inside','outside'],['new','old'],['happy','sad']],e:'Learn them as pairs.'},
 {t:'match',s:1,q:'Match the words that sound the same.',p:[['knot','not'],['deer','dear'],['hair','hare'],['heal','heel']],e:'Same sound, different spelling and meaning.'},
 {t:'cross',s:0,q:'Opposites crossword',w:[['OUTSIDE','Opposite of inside'],['SMALL','Opposite of big'],['DARK','Opposite of bright'],['OLD','Opposite of new']],e:'Every answer is an opposite.'},
 {t:'cross',s:1,q:'Sounds crossword',w:[['EIGHT','Sounds like ate'],['HARE','Sounds like hair'],['DEAR','Sounds like deer'],['HEAL','Sounds like heel']],e:'These sound the same as their clue word.'},
 {t:'sort',s:2,q:'Present tense or past tense?',b:['Present','Past'],i:[['looks',0],['lost',1],['tells',0],['walked',1]],e:'Lost and walked have already happened.'},
 {t:'order',s:2,q:'Tap the words to make a sentence.',i:['Today','my father','is looking for','his spectacles.'],e:'Today my father is looking for his spectacles.'},
 {t:'jumble',s:0,q:'Unscramble: opposite of inside.',a:'OUTSIDE',e:'out + side.'}
 ]},

w1:{t:'Water: sources and forms',mrT:'पाण्याचे स्रोत आणि रूपं',pages:'3–6',s:[
 {h:'So much water, so little to drink',f:'spoon',p:['Most of the Earth is covered with water. But almost all of it is <b>salty</b> sea water. Only a little is <b>freshwater</b>.','Imagine all the Earth’s water in a 200 ml glass. The freshwater would be about <b>5 ml</b>, just one teaspoon!','People, animals, birds and plants need freshwater. We use it for drinking, for growing crops and for our daily work.'],mr:'पृथ्वीवरचं सगळं पाणी एका ग्लासात मावलं असं समज. त्यातलं गोडं पाणी फक्त एक चमचाभर असेल!'},
 {h:'Sea water is useful too',p:['We cannot drink sea water because it is too salty. But fish and many other animals live in it, and we get <b>salt</b> from it.','In the <b>salt pans of Gujarat</b>, sea water is left to dry in the sun. The water goes away and the salt stays behind.'],mr:'समुद्राचं पाणी पिता येत नाही, पण त्यापासून मीठ मिळतं. गुजरातच्या मिठागरांत पाणी उन्हात वाळवतात.'},
 {h:'Where freshwater comes from',p:['Rivers, lakes, ponds, wells, rain, glaciers and ice all hold freshwater.','<b>Wular Lake</b> in Jammu and Kashmir is one of the largest freshwater lakes in Asia. In Rajasthan people build <b>johads</b>, small earthen dams that catch rainwater.'],mr:'नद्या, तलाव, विहिरी, पाऊस आणि बर्फ हे गोड्या पाण्याचे स्रोत. राजस्थानात पावसाचं पाणी साठवायला जोहड बांधतात.'},
 {h:'Three forms of water',f:'forms',p:['Water can be a <b>solid</b> (ice, snow), a <b>liquid</b> (rain, tap water) or a gas called <b>water vapour</b>.','Heat melts ice into water. More heat turns water into vapour. Cooling turns vapour back into drops.','Put ice in a steel glass and drops appear on the <b>outside</b>. They come from water vapour in the air, which cools when it touches the cold glass.'],mr:'पाण्याची तीन रूपं: स्थायू (बर्फ), द्रव (पाणी), वायू (वाफ). थंड ग्लासाबाहेरचे थेंब हवेतल्या वाफेचे असतात.'}],
 act:'Put ice in a steel glass and watch it for 10 minutes. Draw what you see outside the glass and inside it.',
 q:[
 {t:'mcq',s:0,q:'If all water on Earth were in a 200 ml glass, freshwater would fill about …',o:['one teaspoon','half the glass','the whole glass','three spoons of salt'],e:'Only about 5 ml, one teaspoon.'},
 {t:'fill',s:0,q:'Most of the water on Earth is ___, so we cannot drink it.',a:['salty','salt','saline'],e:'Sea water is salty.'},
 {t:'mcq',s:1,q:'What do we collect from the salt pans of Gujarat?',o:['Salt','Ice','Fish','Sand'],e:'Sea water dries in the sun and leaves salt.'},
 {t:'fill',s:2,q:'Small earthen dams that store rainwater in Rajasthan are called ___.',a:['johads','johad'],e:'Johads collect rainwater.'},
 {t:'mcq',s:2,q:'Wular Lake is in …',o:['Jammu and Kashmir','Rajasthan','Gujarat','Kerala'],e:'It is one of the largest freshwater lakes in Asia.'},
 {t:'fill',s:3,q:'Water in its solid form is called ___.',a:['ice','snow'],e:'Ice is solid water.'},
 {t:'mcq',s:3,q:'Drops form outside a glass of ice. Where do they come from?',o:['Water vapour in the air','A hole in the glass','The melting ice inside','The table'],e:'Vapour in the air cools on the cold glass.'},
 {t:'fill',s:3,q:'When we heat ice, it ___ into water.',a:['melts','melt','changes','turns'],e:'Heat melts ice.'},
 {t:'match',s:3,q:'Match the example with its form.',p:[['Ice cube','Solid'],['Rain','Liquid'],['Steam from a kettle','Gas'],['Heat on ice','Melting']],e:'Solid, liquid and gas are the three forms.'},
 {t:'match',s:2,q:'Match the name with what it is.',p:[['Wular','Large freshwater lake'],['Johad','Small rainwater dam'],['Salt pan','Flat land where sea water dries'],['Ocean','Huge body of salty water']],e:'Three of these are about India’s water.'},
 {t:'cross',s:2,q:'Water sources crossword',w:[['RIVER','It flows to the sea'],['LAKE','Water with land all around'],['WELL','Dug in the ground for water'],['GLACIER','River of ice']],e:'All four hold freshwater.'},
 {t:'cross',s:3,q:'Forms of water crossword',w:[['VAPOUR','Water as a gas'],['SOLID','Form of ice'],['LIQUID','Form of rain'],['RAIN','It falls from clouds']],e:'Solid, liquid, vapour.'},
 {t:'sort',s:2,q:'Freshwater or salt water?',b:['Fresh','Salt'],i:[['River',0],['Ocean',1],['Well',0],['Sea',1]],e:'Seas and oceans are salty.'},
 {t:'order',s:3,q:'Keep heating! Tap the changes in order.',i:['Solid ice','Ice melting','Liquid water','Water boiling','Water vapour'],e:'Solid to liquid to gas.'},
 {t:'jumble',s:0,q:'Unscramble: water that we can use for drinking and crops.',a:'FRESHWATER',e:'Fresh + water.'}
 ]},

w2:{t:'The water cycle and groundwater',mrT:'जलचक्र आणि भूजल',pages:'7–9',s:[
 {h:'The water cycle',f:'cycle',p:['The Sun heats water in rivers and seas. The water turns into <b>water vapour</b> and rises into the air.','High up it is cold. The vapour cools and becomes tiny drops, and the drops gather into <b>clouds</b>.','The water falls as <b>rain, snow or hail</b>. It flows back to rivers, lakes and seas. Then it all begins again. This never-ending journey is the <b>water cycle</b>.'],mr:'सूर्याच्या उष्णतेने पाण्याची वाफ होते, वर जाऊन थंड होते, ढग बनतात, पाऊस पडतो आणि पाणी परत नदी-समुद्रात जातं. हेच जलचक्र.'},
 {h:'A water cycle in a bag',p:['Fill one-third of a clear bag with coloured water, seal it tightly and leave it in the sun. After a few hours you see drops inside the bag.','The Sun’s heat turned some water into vapour. The vapour cooled on the bag, became drops and slid down. It is a tiny water cycle!'],mr:'पिशवीतलं पाणी उन्हाने तापतं, वाफ होते, थंड होऊन थेंब बनतात आणि खाली येतात.'},
 {h:'Water under our feet',f:'ground',p:['Some rainwater soaks into the soil and sinks through layers of soil and rock. The water stored deep below is called <b>groundwater</b>.','We bring it up with <b>wells, borewells, tube wells and handpumps</b>.'],mr:'जमिनीत मुरलेलं आणि खोल साठलेलं पाणी म्हणजे भूजल. ते विहीर, बोअरवेल आणि हातपंपाने वर काढतात.'},
 {h:'Helping water go back',p:['Filling up groundwater again is called <b>recharge</b>. Rain can soak into a lawn or bare soil, but not through a concrete road. So in cities with a lot of cement, groundwater is not refilled easily.','We can help with <b>soak pits, ponds, human-made lakes</b> and more <b>trees</b>.'],mr:'सिमेंटमधून पाणी मुरत नाही. शोषखड्डे, तळी आणि झाडं यांमुळे पाणी परत जमिनीत जातं.'}],
 act:'Half fill a glass with soil and pour water in slowly with a spoon. Where does the water go? Draw it.',
 q:[
 {t:'order',s:0,q:'Tap the water cycle in order, starting with the Sun.',i:['Sun heats the sea','Water vapour rises','Clouds form','Rain falls','Rivers flow to the sea'],e:'And then it starts all over again.'},
 {t:'fill',s:0,q:'The never-ending journey of water in nature is called the water ___.',a:['cycle'],e:'The water cycle.'},
 {t:'mcq',s:0,q:'What gives the heat that starts the water cycle?',o:['The Sun','The Moon','Clouds','Wind'],e:'The Sun’s heat turns water into vapour.'},
 {t:'fill',s:0,q:'When water vapour cools, tiny drops gather to form ___.',a:['clouds','cloud'],e:'Clouds are made of tiny drops.'},
 {t:'mcq',s:1,q:'Why do drops form inside the sealed bag?',o:['Vapour cools on the bag','The bag has a hole','Rain gets in','The colour melts'],e:'Warm vapour touches the cooler bag and turns into drops.'},
 {t:'fill',s:2,q:'Water stored deep below the ground is called ___.',a:['groundwater','ground water'],e:'Groundwater collects below the soil.'},
 {t:'mcq',s:2,q:'Which one brings up groundwater?',o:['Handpump','Umbrella','Ship','Cloud'],e:'Wells, borewells and handpumps draw it up.'},
 {t:'mcq',s:3,q:'Which surface lets the most rainwater soak in?',o:['Green lawn','Concrete road','Tiled floor','Cement yard'],e:'Open soil and grass let water seep down.'},
 {t:'match',s:0,q:'Match the word with its meaning.',p:[['Vapour','Water as a gas'],['Rain','Drops falling from clouds'],['Hail','Balls of ice from clouds'],['Snow','Soft white flakes']],e:'Rain, snow and hail all fall from clouds.'},
 {t:'match',s:3,q:'Match each with what it does.',p:[['Soak pit','Lets rain sink into the ground'],['Concrete','Stops rain from soaking in'],['Borewell','Pulls groundwater up'],['The Sun','Turns water into vapour']],e:'Some help groundwater, some use it.'},
 {t:'cross',s:0,q:'Water cycle crossword',w:[['CLOUD','White or grey, made of tiny drops'],['OCEAN','Biggest store of water'],['VAPOUR','Water in the air as a gas'],['SNOW','Falls in very cold places']],e:'All are parts of the water cycle.'},
 {t:'cross',s:2,q:'Underground crossword',w:[['GROUND','Rain soaks into it'],['WELL','Dug to reach water'],['WATER','Handpumps bring it up'],['SOIL','Top layer where plants grow']],e:'Water sinks through soil and rock.'},
 {t:'sort',s:3,q:'Does it help groundwater recharge?',b:['Helps','Does not'],i:[['Pond',0],['Cement road',1],['Trees',0],['Paved yard',1]],e:'Open areas help. Cement blocks the water.'},
 {t:'jumble',s:3,q:'Unscramble: filling groundwater up again.',a:'RECHARGE',e:'Recharge means to fill again.'},
 {t:'fill',s:1,q:'We leave the bag of coloured water in the ___ so that it heats up.',a:['sun','sunlight','sunshine'],e:'The Sun heats the water.'}
 ]},

w3:{t:'Surface water and the rivers of India',mrT:'भूपृष्ठावरील पाणी आणि भारतातल्या नद्या',pages:'10–13',s:[
 {h:'From mountain to sea',f:'riverpic',p:['Rivers, lakes and ponds are <b>surface water</b>. We can see them on top of the land.','A river often begins high in the <b>mountains</b>, from a glacier or a spring. It drops down as a waterfall, flows through a valley, and may fill a lake on its way to the <b>sea</b>.'],mr:'नदी बहुतेक वेळा डोंगरात उगम पावते, दरीतून वाहते आणि शेवटी समुद्राला मिळते.'},
 {h:'Water follows the slope',p:['Crumple a sheet of newspaper, lay another sheet over it and pour mustard seeds on the highest fold. The seeds roll <b>down</b> the slopes, spread out and gather in the hollows.','Rivers do the same. Water always flows from <b>high to low</b>, and bends where the land bends. Slowly, flowing water also changes the shape of the land.'],mr:'पाणी नेहमी उंचावरून खाली वाहतं. जमिनीचा उतार जिकडे, तिकडे नदी जाते.'},
 {h:'Two seas, many rivers',f:'seas',p:['The land of India slopes in different directions, so rivers go to different seas.','The <b>Ganga, Godavari, Krishna, Mahanadi and Kaveri</b> flow east to the <b>Bay of Bengal</b>. The <b>Narmada and Tapi</b> flow west to the <b>Arabian Sea</b>.'],mr:'गंगा, गोदावरी, कृष्णा पूर्वेला बंगालच्या उपसागराला मिळतात. नर्मदा आणि तापी पश्चिमेला अरबी समुद्राला.'},
 {h:'A river that never meets the sea',p:['The <b>Luni</b> begins in the <b>Aravalli Range</b> in Rajasthan. It does not reach any sea. It ends in the marshy land of the <b>Rann of Kutch</b> in Gujarat.','Saving water matters everywhere. <b>Hiware Bazar</b>, a village in Maharashtra, became known for storing rainwater and using it with care.'],mr:'लुणी नदी समुद्राला मिळत नाही, कच्छच्या रणात संपते. महाराष्ट्रातलं हिवरे बाजार पाणी साठवण्यासाठी प्रसिद्ध आहे.'}],
 act:'Which river is closest to your home? Ask an elder where it starts and which sea it reaches.',
 q:[
 {t:'sort',s:2,q:'Which sea does the river reach?',b:['Bay of Bengal','Arabian Sea'],i:[['Godavari',0],['Narmada',1],['Ganga',0],['Tapi',1]],e:'Narmada and Tapi flow west. Ganga and Godavari flow east.'},
 {t:'order',s:0,q:'Follow the river. Tap from start to end.',i:['Glacier','Waterfall','Valley','Sea'],e:'From high mountains down to the sea.'},
 {t:'fill',s:1,q:'Water always flows from high land to ___ land.',a:['low','lower'],e:'It follows the slope down.'},
 {t:'mcq',s:0,q:'Which of these is surface water?',o:['A lake','Water vapour','Groundwater','A cloud'],e:'A lake lies on top of the land.'},
 {t:'mcq',s:1,q:'In the newspaper activity, what do the mustard seeds stand for?',o:['Water','Mountains','Fish','Rain clouds'],e:'They roll down like water down a slope.'},
 {t:'mcq',s:3,q:'Which river ends in the Rann of Kutch?',o:['Luni','Ganga','Krishna','Godavari'],e:'The Luni does not reach a sea.'},
 {t:'fill',s:3,q:'The Luni begins in the ___ Range in Rajasthan.',a:['aravalli','aravali','aravallis'],e:'The Aravalli Range.'},
 {t:'fill',s:2,q:'The Narmada flows into the ___ Sea.',a:['arabian'],e:'Narmada flows west to the Arabian Sea.'},
 {t:'mcq',s:3,q:'Hiware Bazar in Maharashtra is known for …',o:['saving water','a tall statue','salt pans','a glacier'],e:'The village stores rainwater and uses it carefully.'},
 {t:'match',s:3,q:'Match the place with its fact.',p:[['Luni','Does not reach a sea'],['Hiware Bazar','Village that saves water'],['Aravalli','Mountain range in Rajasthan'],['Bay of Bengal','Godavari ends here']],e:'All four are in the lesson.'},
 {t:'match',s:0,q:'Match the word with its meaning.',p:[['Glacier','Slow river of ice'],['Waterfall','Water dropping from a height'],['Valley','Low land between hills'],['Lake','Water with land around it']],e:'A river can pass all of these.'},
 {t:'cross',s:2,q:'Rivers crossword',w:[['GODAVARI','Long river that flows east through Maharashtra'],['GANGA','Flows across the northern plains'],['NARMADA','Flows west to the Arabian Sea'],['TAPI','Another river that flows west']],e:'Two flow east and two flow west.'},
 {t:'cross',s:0,q:'Landforms crossword',w:[['MOUNTAIN','Where many rivers begin'],['VALLEY','Low land between hills'],['DESERT','Dry sandy land'],['LAKE','Still water with land around it']],e:'A river can shape many of these.'},
 {t:'jumble',s:0,q:'Unscramble: water dropping from a height.',a:'WATERFALL',e:'Water + fall.'},
 {t:'sort',s:0,q:'Surface water or groundwater?',b:['Surface','Ground'],i:[['River',0],['Borewell water',1],['Pond',0],['Handpump water',1]],e:'Borewells and handpumps reach below the ground.'}
 ]},

a1:{t:'Objects on the move: draw a vehicle',mrT:'वाहनं आणि स्वप्नातलं वाहन',pages:'4–12',s:[
 {h:'See the shapes',f:'shapes',p:['Choose a vehicle you like and look at it slowly. A bus is mostly a <b>rectangle</b>. Wheels are <b>circles</b>. A boat’s sail is a <b>triangle</b>.','Draw the big shapes lightly first. Then add doors, windows, lights and a number plate.'],mr:'वाहनातले आकार ओळख: बस म्हणजे आयत, चाक म्हणजे वर्तुळ. आधी मोठे आकार हलक्या हाताने काढ, मग बारकावे.'},
 {h:'Add a shadow',f:'shadow',p:['A shadow makes a drawing look real. It falls on the side <b>away from the light</b>. If the Sun is on the left, the shadow falls on the right.','Then colour the vehicle in your own style and add a road safety message, such as “Wear a helmet”.'],mr:'सावली प्रकाशाच्या विरुद्ध बाजूला पडते. सूर्य डावीकडे असेल तर सावली उजवीकडे.'},
 {h:'Patterns from parts',p:['Pictures have parts too, just like a bicycle has a bell, a pedal and a seat. The parts of a picture are called <b>visual elements</b>: line, shape, form, colour, space and texture.','Pick two or three vehicle parts and repeat them to make a <b>pattern</b>.'],mr:'रेषा, आकार, रंग, पोत हे चित्राचे घटक. घंटी, पेडल असे 2–3 भाग पुन्हा पुन्हा काढून नक्षी बनव.'},
 {h:'Dream vehicle and bus stop',p:['Would your dream vehicle fly, sail or roll? Who would ride in it? Draw a <b>sketch</b> first. Then build a model from old cardboard, bottle caps and matchboxes. <b>Ask an adult</b> to help with scissors.','You can also design a better bus stop. Give it a roof for shade, benches, and a <b>ramp</b> so that a person in a wheelchair can get in easily.'],mr:'आधी कच्चं चित्र (sketch), मग जुन्या पुठ्ठ्याचं मॉडेल. कात्री वापरताना मोठ्यांची मदत घे. बस थांब्यावर छप्पर, बाक आणि रॅम्प हवा.'}],
 act:'Draw your vehicle with its shadow and one road safety line. This drawing is the main work of this capsule, so take your time.',
 q:[
 {t:'mcq',s:0,q:'Which shape is a wheel?',o:['Circle','Triangle','Square','Rectangle'],e:'Wheels are round so that they can roll.'},
 {t:'fill',s:0,q:'The body of a bus looks most like a ___.',a:['rectangle','cuboid'],e:'A long box looks like a rectangle from the side.'},
 {t:'mcq',s:1,q:'The Sun is on the left of a car. Where does its shadow fall?',o:['On the right','On the left','On the Sun','There is no shadow'],e:'A shadow falls away from the light.'},
 {t:'fill',s:1,q:'On a two-wheeler, always wear a ___ to protect your head.',a:['helmet'],e:'A helmet protects your head.'},
 {t:'mcq',s:2,q:'Which of these is a visual element?',o:['Colour','Petrol','Ticket','Horn sound'],e:'Line, shape, colour and texture are visual elements.'},
 {t:'fill',s:2,q:'When we repeat shapes again and again we make a ___.',a:['pattern','design'],e:'Repeating parts makes a pattern.'},
 {t:'mcq',s:3,q:'What helps a person in a wheelchair at a bus stop?',o:['A ramp','High steps','A narrow gate','A tall wall'],e:'A ramp is a gentle slope with no steps.'},
 {t:'fill',s:3,q:'A quick first drawing of an idea is called a ___.',a:['sketch'],e:'Sketch first, then build the model.'},
 {t:'match',s:0,q:'Match the part with its shape.',p:[['Wheel','Circle'],['Bus window','Square'],['Boat sail','Triangle'],['Truck body','Rectangle']],e:'Look for simple shapes first.'},
 {t:'match',s:3,q:'Match the scrap with the part you could make.',p:[['Bottle caps','Wheels'],['Matchbox','Body of a small car'],['Waste fabric','Seat cover'],['Stick','Axle or pole']],e:'Old things can become a new model.'},
 {t:'cross',s:2,q:'Bicycle parts crossword',w:[['PEDAL','You push it with your foot'],['WHEEL','It turns round and round'],['BELL','Ring it to warn people'],['SEAT','You sit on it']],e:'These parts can also make a pattern.'},
 {t:'cross',s:1,q:'Artist’s crossword',w:[['SHADOW','Dark shape away from the light'],['COLOUR','Red, blue or green'],['LINE','Drawn with one stroke'],['SHAPE','Circle or triangle']],e:'These all help you draw.'},
 {t:'order',s:3,q:'Tap the steps to make a model.',i:['Think of an idea','Draw a sketch','Build with scrap','Paint and decorate'],e:'Idea, sketch, build, decorate.'},
 {t:'sort',s:3,q:'Does it move on land or on water?',b:['Land','Water'],i:[['Auto rickshaw',0],['Boat',1],['Truck',0],['Ship',1]],e:'Think of where you have seen each one.'},
 {t:'jumble',s:0,q:'Unscramble: any machine that carries people or things.',a:'VEHICLE',e:'v-e-h-i-c-l-e.'}
 ]},

p1:{t:'Throwing and catching',mrT:'फेकणे आणि झेलणे',pages:'10–17',s:[
 {h:'How to throw',f:'throw',p:['Throwing uses your arms, shoulders and upper body. These are <b>big muscles</b>, so throwing is a gross motor skill. Writing and drawing use small muscles, so they are fine motor skills.','<b>1.</b> Hold the ball firmly with your fingers spread. Stand with your legs apart and look at the target. <b>2.</b> Run 3 or 4 steps. <b>3.</b> Swing your arm back and twist your waist. <b>4.</b> Bring your arm forward and let go. Let the arm keep moving smoothly.'],mr:'चेंडू घट्ट धर, लक्ष्याकडे बघ, 3–4 पावलं धाव, हात मागे ने, मग पुढे आणून सोड.'},
 {h:'How to catch',f:'catch',p:['Keep your <b>eyes on the ball</b>. Run to where it will land. Join your hands to make a <b>cup</b>. Let the ball come in softly, and pull your hands back a little to slow it down.','For a high ball, bend your knees slightly, make the cup above your head and bring the ball down to your body.'],mr:'नजर चेंडूवर ठेव. हातांचा कप कर. चेंडू हातात आला की हात थोडे मागे घे, म्हणजे तो उसळणार नाही.'},
 {h:'Game: Hush Hush Throw',p:['Stand in a circle with one <b>defender</b> in the middle. Throw a soft ball to each other <b>without a sound or a signal</b>. Nobody may hold the ball for more than <b>3 seconds</b>.','If the defender stops the ball, the thrower becomes the new defender. This game trains quick thinking.'],mr:'गोल करा, मधे एक बचावपटू. आवाज न करता चेंडू फेका. 3 सेकंदांपेक्षा जास्त वेळ चेंडू धरायचा नाही.'},
 {h:'Game: Count and Rep',p:['You need a wall and a ball. Start at 9 and count down to 1, with a new challenge each time. For example: 9 underarm throws and catches, 8 overarm, 7 throwing with the right hand and catching with the left, then 6 the other way round.','Did you know? The human body has <b>206 bones</b>. They give it shape and support.'],mr:'भिंतीवर चेंडू टाकून झेल: 9 वेळा खालून, 8 वेळा वरून, 7 वेळा उजव्याने फेकून डाव्याने झेल. आपल्या शरीरात 206 हाडं असतात.'}],
 act:'Play Count and Rep with a soft ball for 10 minutes in an open place. Note which number was the hardest.',
 q:[
 {t:'order',s:0,q:'Tap the steps of a throw in order.',i:['Hold the ball and look at the target','Run 3 or 4 steps','Swing the arm back','Bring the arm forward and release'],e:'Hold, run, swing back, release.'},
 {t:'order',s:1,q:'Tap the steps of a catch in order.',i:['Watch the ball','Run to where it will land','Make a cup with your hands','Pull the hands back softly'],e:'Watch, run, cup, pull back.'},
 {t:'mcq',s:1,q:'Where should your eyes be when you catch?',o:['On the ball','On your feet','On your friend','Closed'],e:'Keep your eyes on the ball all the way.'},
 {t:'fill',s:1,q:'To catch, join your hands in the shape of a ___.',a:['cup','bowl'],e:'A cup holds the ball safely.'},
 {t:'mcq',s:1,q:'Why do we pull our hands back a little while catching?',o:['To slow the ball down','To throw it again','To look nice','To rest'],e:'It softens the force of the ball.'},
 {t:'fill',s:2,q:'In Hush Hush Throw you may hold the ball for at most ___ seconds.',a:['3','three'],e:'Not more than 3 seconds.'},
 {t:'mcq',s:2,q:'In Hush Hush Throw, what happens if the defender stops the ball?',o:['The thrower becomes the defender','The game ends','The ball is thrown away','Everyone sits down'],e:'Then the game goes on.'},
 {t:'fill',s:3,q:'The human body has ___ bones.',a:['206'],e:'206 bones give the body its shape.'},
 {t:'mcq',s:3,q:'In Count and Rep, for count 9 you throw …',o:['underarm','with your foot','with eyes closed','over the wall'],e:'9 underarm throws and catches.'},
 {t:'match',s:2,q:'Match the game word with its meaning.',p:[['Defender','Tries to stop the ball'],['Target','What you aim at'],['Grip','How you hold the ball'],['Thrower','Sends the ball']],e:'These words are used in many games.'},
 {t:'match',s:3,q:'Match the count with the challenge.',p:[['9','Underarm throws'],['8','Overarm throws'],['7','Right hand throws, left catches'],['6','Left hand throws, right catches']],e:'The count tells you how many times.'},
 {t:'sort',s:0,q:'Big muscles or small muscles?',b:['Big','Small'],i:[['Jumping',0],['Writing',1],['Kicking',0],['Drawing',1]],e:'Big muscles: gross motor. Small muscles: fine motor.'},
 {t:'cross',s:0,q:'Ball games crossword',w:[['THROW','Send the ball through the air'],['CATCH','Hold the ball as it comes'],['WAIST','You twist it while throwing'],['BALL','You throw it']],e:'Throw, catch, repeat!'},
 {t:'cross',s:1,q:'Body crossword',w:[['SHOULDER','Joins your arm to your body'],['HANDS','Make a cup with them'],['KNEES','Bend them for a high catch'],['EYES','Keep them on the ball']],e:'Your whole body helps in a catch.'},
 {t:'jumble',s:0,q:'Unscramble: what you aim at.',a:'TARGET',e:'Look at the target before you throw.'}
 ]}
};
const frac=s=>String(s).replace(/(\d+|\?)\/(\d+|\?)/g,'<span class="fr" role="img" aria-label="$1/$2"><i>$1</i><i>$2</i></span>');
