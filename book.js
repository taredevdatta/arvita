// Links to the original chapter on ncert.nic.in, maths rules, and short quotes. Each link: [chapter code, page inside that PDF, size in MB].
const BOOK={
 m1:['eemm101',1,2],m2:['eemm101',5,2],m3:['eemm101',7,2],m4:['eemm101',11,2],
 m5:['eemm102',1,2],m6:['eemm102',4,2],m7:['eemm102',6,2],m8:['eemm102',8,2],
 e1:['eesa101',1,3],e2:['eesa101',4,3],e3:['eesa101',7,3],e4:['eesa102',1,6],e5:['eesa102',5,6],e6:['eesa102',7,6],
 w1:['eeev101',3,6],w2:['eeev101',7,6],w3:['eeev101',10,6],w4:['eeev101',14,6],w5:['eeev101',18,6],w6:['eeev102',1,5],
 a1:['eebu101',4,3],a2:['eebu106',5,3],p1:['eeky101',2,15],p2:['eeky103',2,50]
};
// Weeks 3-16: found from the printed page. Per subject: file code, then [first printed page, size in MB] of every chapter.
const CH={m:['eemm1',[1,2],[17,2],[32,2],[42,2],[57,2],[70,2],[92,2],[104,2],[119,2],[136,1],[142,2],[155,1],[164,1],[171,7],[179,3]],
 e:['eesa1',[1,3],[11,6],[27,6],[41,7],[55,5],[65,5],[79,3],[91,8],[105,7],[119,9]],
 w:['eeev1',[1,6],[21,5],[38,5],[55,3],[73,6],[94,3],[112,3],[131,4],[145,5],[161,4]],
 a:['eebu1',[1,3],[13,2],[23,1],[33,1],[41,1],[51,3],[63,1],[69,3],[83,2],[92,2],[101,2],[106,2],[113,2],[124,2],[132,2],[143,2],[153,1],[158,2],[166,2]],
 p:['eeky1',[9,15],[71,9],[101,50]]};
function bookAt(c){
 if(BOOK[c])return BOOK[c];const p=parseInt(CAPS[c].pages);if(!p)return null;
 const[code,...l]=CH[c[0]];let i=0;while(l[i+1]&&l[i+1][0]<=p)i++;
 return[code+String(i+1).padStart(2,'0'),p-l[i][0]+1,l[i][1]]}
// Two lines at most from a poem or story; the full text stays on the NCERT page.
const QUOTE={
 e1:'“Papa, your spectacles<br>Are right there on your head!”',
 e4:'“… the scooter was gone … and so was the ball.”',
 w6:'“I quench your thirst and help plants grow,<br>From mountain to sea, I quietly flow.”'
};
const RULES={
 m1:[['10 ची पट','10 ones = 1 ten · 10 tens = 1 hundred · 10 hundreds = 1 thousand · 10 thousands = 1 ten thousand'],['विस्तारित रूप','45,867 = 40,000 + 5,000 + 800 + 60 + 7']],
 m2:[['क्रमातला फरक','jump = next number − this number'],['पुढची संख्या','next number = last number + jump'],['तुलना','more digits = bigger number; same digits, compare from the left']],
 m3:[['जवळचे दशक','look at the ones digit: 0 to 4 go down, 6 to 9 go up'],['जवळचे शतक','look at the last two digits: below 50 go down, above 50 go up'],['जवळचा हजार','look at the last three digits: below 500 go down, above 500 go up'],['अंतर','distance = distance in 1 hour × number of hours']],
 m4:[['अंकांची अदलाबदल','73 − 37 = (7 − 3) × 9 = 36'],['किती ₹10 च्या नोटा','7,934 = 793 × 10 + 4'],['किती ₹100 च्या नोटा','7,934 = 79 × 100 + 34']],
 m5:[['अपूर्णांक','fraction = parts taken ÷ equal parts in the whole'],['एक पूर्ण','2/2 = 3/3 = 4/4 = 5/5 = 1'],['सममूल्य','1/2 = 2/4 = 3/6 = 4/8 = 5/10']],
 m6:[['गुणून','2/5 = (2 × 2) ÷ (5 × 2) = 4/10'],['भागून','4/12 = (4 ÷ 4) ÷ (12 ÷ 4) = 1/3'],['नियम','multiply or divide the top and the bottom by the same number (not 0)']],
 m7:[['छेद सारखा','bigger numerator = bigger fraction: 2/3 &gt; 1/3'],['अंश सारखा','smaller denominator = bigger fraction: 4/5 &gt; 4/6']],
 m8:[['1 पेक्षा कमी','top &lt; bottom: 3/4 &lt; 1'],['1 एवढा','top = bottom: 9/9 = 1'],['1 पेक्षा जास्त','top &gt; bottom: 11/9 &gt; 1'],['पूर्ण आणि उरलेले','9/4: 9 ÷ 4 = 2 wholes, 1 part left = 2 1/4']]
};
function bookCard(c){
 const b=bookAt(c);if(!b)return'';
 return`<section class="book"><div><h2>पुस्तकातला मूळ धडा</h2>${QUOTE[c]?`<blockquote lang="en">${QUOTE[c]}</blockquote>`:''}<p>आधी मूळ धडा वाच: PDF मधलं <b>पान ${b[1]}</b> पासून (पुस्तकात पानं ${CAPS[c].pages}).</p></div><a class="btn line" href="https://ncert.nic.in/textbook/pdf/${b[0]}.pdf#page=${b[1]}" target="_blank" rel="noopener">NCERT चं पुस्तक उघड</a><small>ncert.nic.in वर उघडतं, इंटरनेट लागतं. फाईल सुमारे ${b[2]} MB.</small></section>`;
}
function ruleCard(c){
 return RULES[c]?`<section class="rules"><h2>सूत्रं आणि नियम</h2><dl>${RULES[c].map(r=>`<div><dt>${r[0]}</dt><dd lang="en">${frac(r[1])}</dd></div>`).join('')}</dl></section>`:'';
}
