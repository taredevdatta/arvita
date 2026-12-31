// Week 8
addWeek(8);
const weave=(rows,x,y,z)=>rows.map((r,j)=>[...r].map((c,i)=>`<rect x="${x+i*z}" y="${y+j*z}" width="${z}" height="${z}" fill="${c=='o'?'#f28a1c':'#8fb6ff'}" stroke="${K}" stroke-width="1.5"/>`).join('')).join('');
const reg=(cx,cy,r,n,rot,f)=>`<polygon points="${[...Array(n)].map((_,i)=>{const a=(rot+i*360/n)*Math.PI/180;return(cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1)}).join(' ')}" fill="${f}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
cap('m29','Weaving mats and patterns','चटया विणणे, विणीचे आकृतिबंध','92–93',[
S('Over and under',['A mat is woven with strips. One set goes up and down. The other set goes across: <b>over</b> one strip, <b>under</b> the next.','<b>Row 1:</b> 1 under, 1 over, repeat. <b>Row 2:</b> 1 over, 1 under, repeat. The second row is the opposite of the first, so the mat holds together.'],'एक पट्टी वरून, एक खालून. दुसरी ओळ पहिल्याच्या उलट, म्हणून चटई घट्ट बसते.',()=>svg('Woven mat with one over one under pattern',170,`${weave(['uououou','ouououo','uououou','ouououo','uououou'],110,8,26)}<rect x="40" y="150" width="16" height="14" fill="#f28a1c"/>${tx(64,162,'over',{a:'start',z:14})}<rect x="250" y="150" width="16" height="14" fill="#8fb6ff"/>${tx(274,162,'under',{a:'start',z:14})}`,'#fff')),
S('A new rule, a new design',['Row 1: <b>2 over, 1 under</b>, repeat. Row 2: 2 under, 1 over, repeat. Now you see longer orange blocks.','The part that repeats is called the <b>unit</b> of the pattern. In “2 over, 1 under” the unit is 3 strips long.'],'2 over, 1 under: दर 3 पट्ट्यांनी नक्षी परत येते. परत येणारा भाग म्हणजे unit.',()=>svg('Woven mat with two over one under pattern',150,`${weave(['oouoouoou','uuouuouuo','oouoouoou','uuouuouuo'],70,14,28)}${tx(200,146,'unit = 3 strips',{z:15})}`,'#fff')),
S('Which strip comes next?',['In “2 over, 1 under”, what is the 10th strip? 10 ÷ 3 = 3 units and 1 left. The 1st strip of the unit is <b>over</b>, so the 10th is over.','Division helps you to jump ahead without counting every strip!'],'10 ÷ 3 = 3 बाकी 1, म्हणजे unit मधली पहिली पट्टी: over.'),
S('Make a paper mat',['Fold a 30 cm × 20 cm paper, cut slits at equal gaps, and leave 3 cm uncut at the top. Weave 8 coloured strips of 3 cm through it.','Eight strips of 3 cm cover 8 × 3 = <b>24 cm</b>.'],'कागदाला समान अंतरावर चिरा पाड, 3 सेमी वर सोड, मग रंगीत पट्ट्या विण. 8 × 3 = 24 सेमी.')],
'Weave a small paper mat with your own rule. Write the rule for Row 1 and Row 2.',[
G(()=>{const n=rnd(10,29),r=n%3;return mc(2,`Pattern: 2 over, 1 under, repeat. Strip number ${n} is …`,[r==0?'under':'over',r==0?'over':'under','cut'],`${n} ÷ 3 leaves ${r}. The unit is over, over, under.`)}),
G(()=>{const n=rnd(5,12),w=rnd(2,5);return fl(3,`${n} strips, each ${w} cm wide, side by side cover ___ cm.`,n*w,`${n} × ${w}`)}),
G(()=>{const n=rnd(11,40);return mc(0,`Pattern: 1 under, 1 over, repeat. Strip number ${n} is …`,[n%2?'under':'over',n%2?'over':'under','missing'],`${n} is ${n%2?'odd, like the 1st':'even, like the 2nd'} strip.`)}),
fl(1,'Row 1 is “2 over, 1 under”. The unit is ___ strips long.','3','2 + 1 = 3'),
fl(0,'Row 1 begins with “1 under”. To hold the mat, Row 2 begins with 1 ___.','over','It is the opposite.'),
mc(1,'Row 1: 3 over, 2 under, repeat. How long is the unit?',['5','3','2','6'],'3 + 2 = 5'),
fl(2,'In “1 over, 3 under” the unit has 4 strips. In 20 strips the unit comes ___ times.','5','20 ÷ 4 = 5'),
mc(3,'Why do we leave 3 cm uncut at the top of the paper?',['So that the strips stay joined','To write our name','To save colour','To make it shorter'],'Without it the paper falls apart.'),
ma(1,'Match the rule with the length of its unit.',[['1 over, 1 under','2'],['2 over, 1 under','3'],['2 over, 2 under','4'],['4 over, 1 under','5']],'Add the two numbers.'),
ma(0,'Match Row 1 with its opposite row.',[['1 over, 1 under','1 under, 1 over'],['2 over, 1 under','2 under, 1 over'],['3 over, 2 under','3 under, 2 over'],['1 over, 3 under','1 under, 3 over']],'Swap over and under.'),
or(3,'Make a paper mat in order.',['Fold the paper','Cut the slits','Open the paper','Weave the strips','Fold the ends behind'],'Do not cut to the edge.'),
so(2,'Pattern “over, over, under”: over or under?',['Over','Under'],['1st strip','2nd strip','4th strip'],['3rd strip','6th strip','9th strip'],'Multiples of 3 are under.'),
ju(0,'Unscramble: to make cloth or a mat by crossing strips.','WEAVE','Over and under, again and again.'),
cr(0,'Weaving crossword',[["OVER","Above the strip"],["UNDER","Below the strip"],["STRIP","A long thin piece of paper"],["ROW","A line that goes across"]],'Look for weaving at home.')],
{r:[['Unit ची लांबी','2 over, 1 under → unit = 2 + 1 = 3'],['n वी पट्टी','divide n by the unit; look at the remainder']]});

cap('e22','What a Tank!: answers and short forms','प्रश्नोत्तरं आणि contractions','68–69',[
S('Answer with the words of the question',['“How are the tanks in Punjab made?” → “<b>The tanks in Punjab are made</b> with steel rods and concrete.”','Use the words of the question first and then add the new information.'],'उत्तर लिहिताना प्रश्नातलेच शब्द आधी घे, मग माहिती जोड.'),
S('Short forms',['When we talk we join two words. An <b>apostrophe</b> (’) stands where letters are left out: do not → <b>don’t</b>, is not → <b>isn’t</b>, cannot → <b>can’t</b>.','These are called <b>contractions</b>.'],'do not → don’t. गाळलेल्या अक्षराच्या जागी apostrophe (’) येतो.',tab('Contractions',[['Long form','Short form'],['do not','don’t'],['is not','isn’t'],['are not','aren’t'],['cannot','can’t'],['did not','didn’t'],['could not','couldn’t']])),
S('I’m, she’s, they’ll',['I am → <b>I’m</b>, she is → <b>she’s</b>, they are → <b>they’re</b>, we will → <b>we’ll</b>.','Careful! will not → <b>won’t</b>. The word changes a little.'],'I’m = I am, they’re = they are, we’ll = we will. will not चं won’t होतं.'),
S('When to use them',['Use short forms in talk, in stories and in letters to friends. In an exam answer or a formal letter write the <b>long form</b>.','“Tina <b>isn’t</b> happy because she <b>can’t</b> go out to play.”'],'बोलताना आणि मित्राच्या पत्रात short form; परीक्षेत किंवा औपचारिक पत्रात पूर्ण रूप.')],
'Listen to people at home speaking English on TV for five minutes. Write down three short forms you hear.',[
fl(1,'do not = ___ (short form)','don’t|don\'t|dont','The apostrophe stands for o.'),
fl(1,'is not = ___ (short form)','isn’t|isn\'t|isnt','isn’t'),
mc(1,'What is the short form of “cannot”?',['can’t','cann’t','ca’nt','cant’'],'Two letters n and o are left out.'),
mc(2,'What is the short form of “will not”?',['won’t','willn’t','wo’nt','wiln’t'],'This one changes its spelling.'),
fl(2,'“They’re” is the short form of they ___.','are','They’re late = they are late.'),
fl(2,'We’ll win! Here we’ll = we ___.','will','We will win.'),
mc(3,'Where should you write the long form?',['In a formal letter','In a joke','In a chat with a friend','In a story'],'Long forms are more formal.'),
mc(0,'Choose the best answer: “What do we use a water tank for?”',['We use a water tank to store water.','Water.','Yes, we do.','It is big.'],'It uses the words of the question.'),
fl(0,'“Where is Punjab?” → “Punjab is in the north___ of India.”','west|western part','It is next to Rajasthan and Haryana.'),
ma(1,'Match the long and short forms.',[['did not','didn’t'],['could not','couldn’t'],['would not','wouldn’t'],['are not','aren’t']],'n’t = not'),
ma(2,'Match these short forms.',[['I’m','I am'],['she’s','she is'],['we’ve','we have'],['it’ll','it will']],'’m, ’s, ’ve, ’ll'),
so(3,'Right or wrong spelling?',['Right','Wrong'],['don’t','she’s','I’m'],['do’nt','ca’nt','the’re'],'The apostrophe takes the place of the lost letters.'),
or(0,'Tap the parts to make a full answer.',['The tanks in Punjab','are made','with steel rods','and concrete.'],'Question words first.'),
cr(0,'Answer crossword',[["SHORT","Don’t is the … form of do not"],["NOT","The n’t in isn’t means this"],["STORE","A tank is used to … water"],["STEEL","The frame is made of it"]],'Say it short, write it long.')]);

cap('w22','Our national symbols','राष्ट्रीय चिन्हं','82–84',[
S('The National Emblem',['Our emblem comes from the lion pillar of Emperor Ashoka at Sarnath. Four lions stand back to back, but in a picture we see <b>three</b>.','The lions show strength, courage and confidence. Below them is the Ashoka Chakra, and the words <b>Satyameva Jayate</b>: truth alone wins.'],'राजमुद्रा सारनाथच्या अशोकस्तंभावरून. सिंह चार, पण चित्रात तीन दिसतात. सत्यमेव जयते.'),
S('Tiger, peacock, lotus, mango',['National animal: <b>tiger</b>. National bird: <b>peacock</b>. National flower: <b>lotus</b>. National fruit: <b>mango</b>. National tree: <b>banyan</b>.','National aquatic animal: Ganges river dolphin.'],'वाघ, मोर, कमळ, आंबा, वड आणि गंगेतला डॉल्फिन.',cards('National symbols',[['🐅','animal|tiger'],['🦚','bird|peacock'],['🪷','flower|lotus'],['🥭','fruit|mango'],['🌳','tree|banyan'],['🐬','aquatic|dolphin']])),
S('Lions of Gir',['About 150 years ago only a few dozen lions were left in India. People protected them. Now several hundred live in the wild in the <b>Gir</b> region of Gujarat.','This shows that animals can be saved when we care.'],'गुजरातच्या गीरमध्ये सिंह वाचवले गेले. आता शेकडो सिंह आहेत.'),
S('Symbols of a state',['States have symbols too. Maharashtra: state animal is the <b>giant squirrel</b> (shekru), state bird the yellow-footed green pigeon (hariyal), state flower <b>jarul</b> (taman).','A good symbol is simple and says something true about the place.'],'महाराष्ट्र: राज्य प्राणी शेकरू, राज्य पक्षी हरियाल, राज्य फूल तामण (जारूल), राज्य वृक्ष आंबा.',tab('Symbols of Maharashtra',[['Symbol','Name'],['animal','giant squirrel (शेकरू)'],['bird','green pigeon (हरियाल)'],['flower','jarul (तामण)'],['tree','mango (आंबा)']]))],
'Design a symbol for your family or class. Use one animal, one colour and one word.',[
mc(0,'How many lions can we see in a picture of the emblem?',['3','1','2','6'],'The fourth is behind them.'),
fl(0,'“Satyameva ___” means truth alone wins.','Jayate','It is written below the emblem.'),
mc(1,'I have a crown and dance in the rain. Who am I?',['Peacock','Tiger','Dolphin','Parrot'],'It is our national bird.'),
fl(1,'Our national flower is the ___.','lotus','It grows in water.'),
fl(1,'Our national tree is the ___.','banyan','Its roots hang down from the branches.'),
mc(2,'Where do Asiatic lions live in the wild in India?',['Gir in Gujarat','Sundarbans','Ladakh','Kerala'],'They were nearly lost.'),
fl(2,'The number of lions went ___ because people protected them. (up / down)','up','From a few dozen to several hundred.'),
mc(3,'Which is the state animal of Maharashtra?',['Giant squirrel','Lion','Camel','Elephant'],'We call it shekru.'),
ma(1,'Match the symbol with its kind.',[['tiger','national animal'],['mango','national fruit'],['peacock','national bird'],['river dolphin','national aquatic animal']],'Our proud symbols.'),
ma(3,'Match the Maharashtra symbol.',[['animal','shekru'],['bird','hariyal'],['flower','taman'],['tree','mango']],'Find them near you.'),
so(0,'On the emblem or not?',['On the emblem','Not on it'],['lions','a chakra','Satyameva Jayate'],['a peacock','a train','a lotus pond'],'Look at a coin or a note.'),
or(2,'Put the lion story in order.',['Lions lived in many places','They were hunted','Only a few dozen were left','People protected them','Now several hundred live in Gir'],'A story with a happy turn.'),
ju(0,'Unscramble: the emperor whose lion pillar became our emblem.','ASHOKA','He asked people to live in peace.'),
cr(1,'Symbols crossword',[["TIGER","Orange with black stripes"],["LOTUS","A pink flower in water"],["MANGO","The king of fruits"],["LION","It roars in Gir"]],'Symbols tell who we are.')]);

cap('m30','Tiles that fit: tessellation','फरशांची रचना, tessellation','94–96',[
S('No gaps, no overlaps',['Tiles on a floor fit together with no gaps and no overlaps. When a shape can cover a floor like this, we say it <b>tessellates</b>.','Bathroom walls, bricks and honeycombs all show tessellation.'],'फरशा मोकळी जागा न सोडता आणि एकमेकांवर न चढता बसल्या की त्याला tessellation म्हणतात.',()=>svg('Tessellation with triangles, squares and hexagons',150,`${[0,1,2,3].map(j=>[0,1,2,3,4].map(i=>{const x=16+i*20,y=14+j*24,up=(i+j)%2;return poly(up?`${x},${y+24} ${x+40},${y+24} ${x+20},${y}`:`${x},${y} ${x+40},${y} ${x+20},${y+24}`,up?SUN:BLU)}).join('')).join('')}${grid(156,14,4,4,24,(c,r)=>(c+r)%2?RED:'#fff')}${[0,1,2].map(j=>[0,1].map(i=>reg(304+i*42+(j%2)*21,32+j*36,24,6,30,(i+j)%2?GRN:'#ffe27a')).join('')).join('')}${tx(76,142,'triangles',{z:14})}${tx(204,142,'squares',{z:14})}${tx(326,146,'hexagons',{z:14})}`,'#fff')),
S('Regular shapes',['A <b>regular</b> shape has all sides equal and all angles equal: an equilateral triangle, a square, a regular pentagon (5), hexagon (6) and octagon (8).'],'सगळ्या बाजू आणि सगळे कोन समान असलेला आकार म्हणजे regular.',()=>svg('Regular pentagon, hexagon and octagon',130,`${[[70,5,-90,'5 pentagon',SUN],[200,6,0,'6 hexagon',GRN],[330,8,22.5,'8 octagon',RED]].map(([x,n,r,t,c])=>reg(x,54,40,n,r,c)+tx(x,120,t,{z:15})).join('')}`,'#fff')),
S('How many meet at a point?',['Around one point: <b>6</b> equilateral triangles, <b>4</b> squares, or <b>3</b> regular hexagons fit exactly.','3 regular pentagons leave a gap, and 4 do not fit. So regular pentagons do <b>not</b> tessellate. Regular octagons also leave gaps.'],'एका बिंदूभोवती 6 त्रिकोण, 4 चौरस किंवा 3 षटकोन बसतात. पंचकोन आणि अष्टकोन बसत नाहीत.'),
S('Two shapes together',['Octagons leave small square gaps. Fill them with <b>squares</b>, and the floor is complete! Many old Indian floors and jaali windows use two or more shapes.'],'अष्टकोनांमधल्या फटीत चौरस बसतात. दोन आकार मिळूनही रचना पूर्ण होते.')],
'Look for floor or wall tiles around you. Draw one pattern and name the shapes.',[
mc(0,'What does “tessellate” mean?',['Fit together with no gaps and no overlaps','Break into pieces','Roll on the floor','Have a curved side'],'Like floor tiles.'),
fl(2,'___ squares fit around one point.','4|four','Four square corners.'),
fl(2,'___ equilateral triangles fit around one point.','6|six','Try it with paper cut-outs.'),
fl(1,'A shape with 6 sides is called a ___.','hexagon','Like a cell of a honeycomb.'),
mc(1,'How many sides does an octagon have?',['8','6','5','10'],'Think of an octopus with 8 arms.'),
mc(2,'Which regular shape does NOT tessellate alone?',['Pentagon','Square','Hexagon','Triangle'],'Three pentagons leave a gap.'),
mc(3,'Which shape fills the gaps between regular octagons?',['Square','Circle','Pentagon','Star'],'Octagon and square make a famous floor.'),
G(()=>{const [n,s,p]=pick([['triangles',3,6],['squares',4,4],['hexagons',6,3]]);const k=rnd(2,9);return fl(1,`${k} separate ${n} have ___ sides in all.`,k*s,`${k} × ${s}`)}),
ma(1,'Match the shape with its number of sides.',[['pentagon','5'],['hexagon','6'],['octagon','8'],['square','4']],'Count the corners too.'),
ma(2,'Match the shape with how many fit around a point.',[['equilateral triangle','6'],['square','4'],['regular hexagon','3'],['regular pentagon','does not fit']],'No gaps allowed.'),
so(2,'Does it tessellate alone? (regular shapes)',['Yes','No'],['triangle','square','hexagon'],['pentagon','octagon','circle'],'Only three regular shapes can do it.'),
or(1,'Order by number of sides, fewest first.',['triangle','square','pentagon','hexagon','octagon'],'3, 4, 5, 6, 8'),
ju(1,'Unscramble: having all sides and all angles equal.','REGULAR','A square is a regular shape.'),
cr(0,'Tile crossword',[["TILE","It covers a floor"],["GAP","An empty space between tiles"],["SQUARE","4 equal sides and 4 right angles"],["SIDE","A triangle has three"]],'Bees make hexagons!')],
{r:[['एका बिंदूभोवती','6 triangles, 4 squares, 3 hexagons'],['न बसणारे','regular pentagon, regular octagon'],['बाजू','pentagon 5, hexagon 6, octagon 8']]});

cap('e23','Exclamations and animal families','exclamatory sentences, प्राण्यांची कुटुंबं','70–72',[
S('Strong feelings!',['An <b>exclamatory sentence</b> shows a strong feeling: joy, surprise, fear or sadness. It ends with an <b>exclamation mark (!)</b>.','“Hurrah! We won the match!” “Wow, what a tank!” “Oh no! I forgot my bag!”'],'आनंद, आश्चर्य, भीती अशी तीव्र भावना आणि शेवटी !',cards('Words of feeling',[['🥳','Hurrah!|joy'],['😮','Wow!|surprise'],['😣','Ouch!|pain'],['😢','Alas!|sadness']])),
S('What a … ! How … !',['Use <b>What a</b> with a noun: “What a big tank!” Use <b>How</b> with an adjective: “How big!” “How lovely the garden is!”'],'What a + नाम: What a tank! How + विशेषण: How big!'),
S('Animal families',['Many animals have different names for the male, the female and the young one.','lion – lioness – <b>cub</b>, tiger – tigress – cub, bull – cow – <b>calf</b>, rooster – hen – <b>chick</b>, stallion – mare – <b>foal</b>.'],'नर, मादी आणि पिल्लू यांची वेगळी नावं: lion, lioness, cub; bull, cow, calf.',tab('Animal families',[['Male','Female','Young'],['lion','lioness','cub'],['bull','cow','calf'],['rooster','hen','chick'],['stallion','mare','foal']])),
S('Three marks',['<b>.</b> tells: It is raining. <b>?</b> asks: Is it raining? <b>!</b> shows feeling: It’s raining at last!'],'. = सांगणं, ? = विचारणं, ! = भावना.')],
'Say “What a tank!” in four ways: happy, scared, bored and surprised. Ask someone to guess the feeling.',[
mc(0,'Which sentence is exclamatory?',['What a beautiful peacock!','Where is the peacock?','The peacock is blue.','Look for the peacock.'],'It shows a strong feeling.'),
fl(0,'“___! We won the match!” A shout of joy.','Hurrah|Hooray|Hurray|Yay','A happy word.'),
mc(0,'What does “Ouch!” show?',['Pain','Joy','Hunger','Sleep'],'You say it when you are hurt.'),
fl(1,'___ a clever parrot! (Use What or How)','What','What a + noun.'),
fl(1,'___ sweet this mango is! (Use What or How)','How','How + adjective.'),
fl(2,'The young one of a cow is a ___.','calf','More than one: calves.'),
mc(2,'What is a female horse called?',['mare','hen','lioness','doe'],'Stallion, mare, foal.'),
mc(3,'Which mark fits: “Can you swim” ',['?','!','.',','],'It is a question.'),
ma(2,'Match the animal with its young one.',[['lion','cub'],['hen','chick'],['horse','foal'],['cow','calf']],'Baby animals have special names.'),
ma(0,'Match the word with the feeling.',[['Wow!','surprise'],['Hurrah!','joy'],['Alas!','sadness'],['Ouch!','pain']],'One word can say it all.'),
so(3,'Which mark comes at the end?',['!','?'],['What a surprise','How lovely it is','Oh no'],['Where is my cap','Who are you'],'Feeling or question?'),
so(2,'Male or female?',['Male','Female'],['bull','rooster','stallion'],['mare','hen','tigress'],'Animal families have three names.'),
or(1,'Tap the words to make an exclamation.',['What','a','wonderful','surprise!'],'What a + adjective + noun!'),
cr(2,'Animal family crossword',[["CALF","A young cow"],["CUB","A young lion"],["BULL","A male cow"],["FOAL","A young horse"]],'Wow, what a family!')]);

cap('w23','Languages, clothes and art','भाषा, पोशाख आणि कला','84–89',[
S('Many languages',['More than a <b>thousand</b> languages are spoken in India. Mango is <b>amba</b> in Marathi, <b>aam</b> in Hindi, <b>keri</b> in Gujarati (for a raw one) and <b>mampalam</b> in Tamil.','Learn to say “thank you” in three languages. It opens many doors!'],'भारतात हजारहून जास्त भाषा बोलल्या जातात. आंबा = आम = माम्पळम.'),
S('A garden and a forest',['A garden has a few kinds of plants and needs care every day. A <b>forest</b> has hundreds of kinds and looks after itself.','In the same way <b>diversity</b>, many different kinds of people and customs, makes our country strong and beautiful.'],'जंगलात विविधता असते म्हणून ते मजबूत असतं. तसंच विविधतेमुळे आपला देश मजबूत.'),
S('What is on your head?',['In Rajasthan men wear a bright <b>saafa</b> or pagri. In Himachal Pradesh people wear a round topi. In Maharashtra we know the <b>pheta</b> and the white Gandhi topi.','A <b>helmet</b> is headgear too. It is a must on a two-wheeler.'],'राजस्थानचा साफा, हिमाचली टोपी, महाराष्ट्राचा फेटा. हेल्मेटही शिरस्त्राणच!',cards('Headgear',[['👳','saafa|Rajasthan'],['🎩','topi|Himachal'],['⛑️','helmet|safety'],['👒','sun hat|shade']])),
S('Drums and dances',['Every region has its own drum: <b>dholki</b> and <b>dhol</b> in Maharashtra, <b>mridangam</b> in the south, <b>khol</b> in the east.','Dances: Lavani (Maharashtra), Garba (Gujarat), Bhangra (Punjab), Bihu (Assam), Bharatanatyam (Tamil Nadu), Kathakali (Kerala).'],'प्रत्येक भागाचं वाद्य आणि नृत्य वेगळं: लावणी, गरबा, भांगडा, बिहू.',tab('Dances and states',[['Dance','State'],['Lavani','Maharashtra'],['Garba','Gujarat'],['Bhangra','Punjab'],['Bihu','Assam'],['Kathakali','Kerala']]))],
'Ask three people how to say “water” or “mother” in their language. Make a small table.',[
mc(0,'About how many languages are spoken in India?',['More than a thousand','Two','Ten','Only one'],'And each has its own songs and stories.'),
fl(0,'The Marathi word “amba” and the Hindi word “aam” both mean ___.','mango','The king of fruits.'),
mc(1,'Why is a forest strong?',['It has many kinds of living things','It is quiet','Someone waters it daily','It has only one kind of tree'],'They help each other.'),
fl(1,'Having many different kinds is called ___.','diversity','It makes a country strong.'),
mc(2,'What is a saafa?',['A turban','A shoe','A drum','A sweet'],'It is bright and long.'),
fl(2,'On a scooter your headgear must be a ___.','helmet','It is a rule and it saves lives.'),
mc(3,'Which dance comes from Punjab?',['Bhangra','Bihu','Garba','Lavani'],'It is full of energy.'),
fl(3,'Lavani is a dance of ___.','Maharashtra','It is danced to the dholki.'),
ma(3,'Match the dance with its state.',[['Garba','Gujarat'],['Bihu','Assam'],['Kathakali','Kerala'],['Lavani','Maharashtra']],'Find them on a map.'),
ma(2,'Match the headgear with its place or use.',[['pheta','Maharashtra'],['saafa','Rajasthan'],['round topi','Himachal Pradesh'],['helmet','two-wheeler']],'Headgear tells a story.'),
so(1,'Garden or forest?',['Garden','Forest'],['needs watering','few kinds of plants'],['looks after itself','wild animals live there','hundreds of kinds of plants'],'Which one is more diverse?'),
or(0,'Order how you can learn a word in a new language.',['Listen to a speaker','Say it slowly','Use it in a sentence','Teach it to a friend'],'Listening comes first.'),
ju(3,'Unscramble: a drum from the south used in Carnatic music. It has two sides.','MRIDANGAM','You strike both ends.'),
cr(3,'Colours of India crossword',[["DANCE","Move to music"],["DRUM","Dhol is one"],["GARBA","A dance of Gujarat"],["TURBAN","Long cloth tied on the head"]],'Many colours, one country.')]);

cap('m31','Kinds of triangles and quadrilaterals','त्रिकोण आणि चौकोनांचे प्रकार','97–99',[
S('Three kinds of triangles',['<b>Equilateral</b>: all 3 sides equal. All 3 angles are equal too. <b>Isosceles</b>: 2 sides equal, and 2 angles equal. <b>Scalene</b>: no sides equal.'],'समभुज: तिन्ही बाजू समान. समद्विभुज: दोन बाजू समान. विषमभुज: एकही बाजू समान नाही.',()=>svg('Equilateral, isosceles and scalene triangles',140,`${poly('20,104 110,104 65,26',SUN)}${poly('158,104 228,104 193,12','#8fb6ff')}${poly('262,104 388,104 296,36','#ff9d8f')}${tx(65,130,'equilateral',{z:15})}${tx(193,130,'isosceles',{z:15})}${tx(325,130,'scalene',{z:15})}`,'#fff')),
S('Fold to test',['Cut out an isosceles triangle and fold it in half. The two halves match, so two angles are equal.','Cut an equilateral triangle in half. Each half has three different sides: it is <b>scalene</b>, with one right angle.'],'समद्विभुज त्रिकोण घडी घातल्यावर दोन्ही भाग जुळतात. समभुज अर्धा कापला की विषमभुज मिळतात.'),
S('The family of four sides',['A <b>quadrilateral</b> has 4 sides. In a <b>parallelogram</b> opposite sides are equal. A parallelogram with 4 right angles is a <b>rectangle</b>.','A <b>rhombus</b> has 4 equal sides. A <b>square</b> has 4 equal sides and 4 right angles.'],'समोरासमोरच्या बाजू समान = parallelogram. त्यात चारही काटकोन = rectangle. चारही बाजू समान = rhombus.',()=>svg('Parallelogram, rectangle, rhombus and square',130,`${poly('34,84 94,84 74,34 14,34',SUN)}${poly('112,84 192,84 192,34 112,34','#8fb6ff')}${poly('250,14 282,58 250,102 218,58','#ff9d8f')}${poly('312,88 372,88 372,28 312,28','#c6ebc3')}${tx(56,120,'parallelogram',{z:13})}${tx(154,120,'rectangle',{z:13})}${tx(250,120,'rhombus',{z:13})}${tx(342,120,'square',{z:13})}`,'#fff')),
S('The kite',['A <b>kite</b> has two pairs of equal sides, and the equal sides are <b>next to</b> each other (adjacent).','In a parallelogram the equal sides are <b>opposite</b> each other.'],'kite मध्ये शेजारच्या बाजू समान; parallelogram मध्ये समोरच्या बाजू समान.',()=>svg('Kite with adjacent equal sides',150,`${poly('200,10 252,56 200,142 148,56',SUN)}${tx(238,28,'5')}${tx(162,28,'5')}${tx(242,108,'8')}${tx(158,108,'8')}`,'#d9f3ff'))],
'Cut two equal triangles from paper. Join them in different ways. Which shapes can you make?',[
G(()=>{const a=rnd(4,9),t=rnd(0,2),s=t==0?[a,a,a]:t==1?[a,a,a+2]:[a,a+1,a+2];return mc(0,`A triangle has sides ${s.join(' cm, ')} cm. It is …`,[['equilateral','isosceles','scalene'][t],['isosceles','scalene','equilateral'][t],['scalene','equilateral','isosceles'][t]],['All three sides are equal.','Two sides are equal.','No two sides are equal.'][t])}),
G(()=>{const a=rnd(4,9),b=a+rnd(2,5);return fl(2,`Two sides of a rectangle that meet are ${a} cm and ${b} cm. The side opposite the ${a} cm side is ___ cm.`,a,'Opposite sides are equal.')}),
G(()=>{const a=rnd(3,12);return fl(2,`One side of a rhombus is ${a} cm. All its sides together are ___ cm.`,4*a,`4 × ${a}`)}),
fl(0,'A triangle with all three sides equal is called ___.','equilateral','Equi = equal.'),
fl(1,'An isosceles triangle has ___ equal angles.','2|two','Fold it to check.'),
mc(1,'You cut an equilateral triangle in half through one corner. Each half is …',['scalene','equilateral','a square','a kite'],'It has three different sides.'),
mc(3,'In which shape are the equal sides next to each other, but all four are not equal?',['Kite','Rectangle','Parallelogram','Triangle'],'Adjacent = next to.'),
mc(2,'A parallelogram with four right angles is a …',['rectangle','kite','triangle','pentagon'],'A special parallelogram.'),
ma(0,'Match the triangle with its sides.',[['equilateral','6, 6, 6'],['isosceles','6, 6, 4'],['scalene','3, 4, 5'],['not a triangle','four sides']],'Count the equal sides.'),
ma(2,'Match the shape with its clue.',[['square','4 equal sides, 4 right angles'],['rhombus','4 equal sides, corners may slant'],['rectangle','4 right angles, opposite sides equal'],['kite','2 pairs of adjacent equal sides']],'Every clue counts.'),
so(2,'Always has 4 right angles or not?',['4 right angles','Not always'],['square','rectangle'],['rhombus','kite','parallelogram'],'Right angle = square corner.'),
so(1,'Isosceles or scalene?',['Isosceles','Scalene'],['5, 5, 8','7, 4, 7','9, 9, 3'],['4, 5, 6','3, 7, 8'],'Look for two equal numbers.'),
ju(3,'Unscramble: next to each other, like two sides that meet.','ADJACENT','The equal sides of a kite are like this.'),
cr(2,'Shape crossword',[["KITE","A shape that also flies"],["ANGLE","Two sides make one at a corner"],["EQUAL","The same in size"],["SIDE","A square has four"]],'Shapes are everywhere.')],
{r:[['त्रिकोण','equilateral: 3 equal sides; isosceles: 2; scalene: 0'],['चौकोन','parallelogram: opposite sides equal; rhombus: all 4 sides equal'],['आयत आणि चौरस','rectangle: 4 right angles; square: 4 right angles + 4 equal sides']]});

cap('a8','Dance: rhythm and tempo','ताल आणि लय','143–152',[
S('Rhythm: a steady beat',['<b>Rhythm</b> is a beat that comes again and again at the same gap, like a clock. Clap and count: 1, 2, 3, 4, 1, 2, 3, 4.','When the music stops, keep the beat inside you with claps or stamps.'],'ताल म्हणजे सारख्या अंतराने येणारा ठोका. टाळ्या वाजवत मोज: 1, 2, 3, 4.',()=>svg('Four equal beats repeated',110,`${[1,2,3,4,1,2,3,4].map((n,i)=>`<circle cx="${32+i*48}" cy="46" r="19" fill="${n==1?RED:'#8fb6ff'}" stroke="${K}" stroke-width="3"/>${tx(32+i*48,53,n,{c:n==1?W:K,z:20})}`).join('')}${tx(200,98,'the first beat is a little stronger',{z:15})}`,'#fff3d1')),
S('Tempo: how fast?',['<b>Tempo</b> is the speed of the beat. Walk 8 steps in 8 beats: tempo 1. Now take <b>16</b> quick steps in the same 8 beats: double tempo.','The beats are the same. Only your steps are faster.'],'लय (tempo) म्हणजे वेग. 8 ठोक्यांत 8 पावलं, मग त्याच 8 ठोक्यांत 16 पावलं: दुप्पट लय.'),
S('A foot pattern',['Try this in 8 beats: step, step, heel, stamp, step, step, heel, stamp. Feet: right, left, right, right, then left, right, left, left.','Start slowly. Speed comes with practice.'],'पाऊल, पाऊल, टाच, stamp. आधी हळू कर, मग वेग वाढव.',flow('Four beats for the feet',[['🚶','step'],['🚶','step'],['👠','heel'],['🦶','stamp']])),
S('Arms, jumps and spins',['Lift your arms slowly while you sing Sa Re Ga Ma Pa Dha Ni Sa, and bring them down as you sing it backwards. Then do it in double tempo.','Add a jump or a turn on one beat. Bend your knees when you land and keep space around you.'],'सा रे ग म म्हणत हात वर, उलट म्हणत खाली. उडीनंतर गुडघे वाकवून उतर.')],
'Choose a folk song with four beats. Make 8 beats of your own steps and teach them to someone at home.',[
mc(0,'What is rhythm?',['A steady beat','A loud voice','A dress','A stage'],'Like the tick of a clock.'),
fl(0,'We often count a simple rhythm in ___ beats: 1, 2, 3, 4.','4|four','Then we begin again.'),
mc(1,'What is tempo?',['The speed of the beat','The colour of the music','The name of a dance','The number of dancers'],'Fast or slow.'),
fl(1,'8 steps in 8 beats becomes ___ steps in double tempo.','16|sixteen','8 × 2'),
G(()=>{const n=pick([4,6,10,12]);return fl(1,`In tempo 1 you take ${n} steps in ${n} beats. In double tempo you take ___ steps in the same beats.`,2*n,`${n} × 2`)}),
mc(2,'In “step, step, heel, stamp”, what comes on beat 4?',['stamp','heel','step','jump'],'1 step, 2 step, 3 heel, 4 stamp.'),
fl(2,'Pattern: step, step, heel, stamp. On beat 7 you do a ___.','heel','7 is the same as 3 in the second round.'),
mc(3,'How should you land after a jump?',['With bent knees','With stiff legs','On your hands','With closed eyes'],'It protects your joints.'),
ma(1,'Match the word with its meaning.',[['rhythm','steady beat'],['tempo','speed'],['stamp','strike the floor with the foot'],['spin','turn round']],'Words for dancers.'),
ma(2,'Match the beat with the step.',[['beat 1 (and 2)','step'],['beat 3','heel'],['beat 4','stamp'],['beat 9','start again']],'Eight beats and then again.'),
or(3,'Order the notes.',['Sa','Re','Ga','Ma','Pa'],'Then Dha, Ni, Sa.'),
so(1,'Slow or fast tempo?',['Slow','Fast'],['a lullaby','walking in a garden'],['running steps','a lively garba','a train at full speed'],'Feel the speed.'),
ju(3,'Unscramble: the seven notes sung in order: Sa Re Ga Ma …','SARGAM','Its name comes from Sa Re Ga Ma.'),
cr(0,'Dance crossword',[["BEAT","1, 2, 3, 4: each is one"],["TEMPO","Speed of the music"],["CLAP","Hit your hands together"],["STEP","One move of the foot"]],'Feel the beat!')]);

cap('w24','Together as one, and chapter questions','एकोपा, धड्याचे प्रश्न','90–93',[
S('Threads in one cloth',['A cloth has many threads, each of its own colour. Woven together they are strong. India is like that: many languages, religions, foods and clothes, and <b>one country</b>.','We help one another in floods, at festivals and at school.'],'अनेक रंगांचे धागे मिळून एक मजबूत कापड. तसा अनेक भाषा, धर्म, सणांचा आपला एक देश.'),
S('Old and new together',['We keep our yoga, crafts and music, and we also launch <b>rockets</b>, ride fast trains and pay with a phone.','New things do not push out the old. They add new colours to the cloth.'],'जुनी परंपरा आणि नवीन तंत्रज्ञान दोन्ही सोबत: योग आणि रॉकेट!',flow('Old and new',[['🧘','yoga'],['🎶','music'],['🚀','rockets'],['📱','digital|payments']])),
S('Facts to be proud of',['India has the <b>longest written constitution</b> of any country and the second largest road network. Chandrayaan-3 was the first to land near the <b>south pole of the Moon</b>, in 2023.'],'सर्वात मोठं लिखित संविधान, जगातलं दुसरं मोठं रस्त्यांचं जाळं, चांद्रयान-3 चंद्राच्या दक्षिण ध्रुवाजवळ.',tab('Proud facts',[['What','Fact'],['Constitution','longest written'],['Roads','second largest network'],['Chandrayaan-3','near the Moon’s south pole']])),
S('Hold a cultural fair',['Make groups. Each group picks one state and shows its food, dress, dance, language and festival.','Then talk: What is <b>different</b>? What is the <b>same</b>? You will find that every state welcomes guests and loves stories.'],'प्रत्येक गट एक राज्य निवडतो. काय वेगळं, काय सारखं यावर बोला.')],
'Choose a state you would like to visit. Write its food, dress, dance and one word in its language.',[
mc(0,'What is India compared to in this lesson?',['A cloth with many threads','A stone','A single thread','An empty box'],'Many threads, one cloth.'),
fl(0,'Different threads make one strong ___.','cloth|fabric','Together we are strong.'),
mc(1,'What do new things do to our old traditions?',['Add new colours to them','Destroy them all','Nothing at all','Make them ugly'],'Both can live together.'),
fl(1,'Scientists launch ___ into space.','rockets|rocket|satellites','India has its own space centre.'),
mc(2,'Where did Chandrayaan-3 land?',['Near the south pole of the Moon','On Mars','On the Sun','In the sea'],'It was the first to do so.'),
fl(2,'India has the longest written ___ in the world.','constitution','Our book of rules.'),
mc(3,'What does each group do in the cultural fair?',['Shows the life of one state','Sells old books','Runs a race','Cleans the road'],'Food, dress, dance and language.'),
fl(3,'People of all states are different, but every state welcomes its ___.','guests|guest','Atithi devo bhava.'),
ma(2,'Match the fact.',[['longest written','constitution'],['second largest','road network'],['Moon landing','Chandrayaan-3'],['UPI','digital payment']],'Say one to your family.'),
ma(3,'Match the state with a food.',[['Gujarat','dhokla'],['Maharashtra','puran poli'],['Bihar','litti chokha'],['Tamil Nadu','pongal']],'Which one would you try first?'),
so(1,'Old tradition or new technology?',['Old tradition','New technology'],['yoga','handmade pottery','folk song'],['video call','rocket','digital payment'],'We need both.'),
or(3,'Plan the cultural fair in order.',['Make groups','Choose a state','Collect information','Set up a stall','Visit the other stalls'],'Then talk about what you learnt.'),
ju(0,'Unscramble: being together as one.','UNITY','There is strength in it.'),
cr(0,'Together crossword',[["INDIA","Our country"],["THREAD","Cloth is made from it"],["STATE","Kerala is one"],["HELP","What good neighbours do"]],'Different and together.')]);

cap('e24','Save water: speaking and listening','पाणी वाचवा: चर्चा आणि ऐकणे','73–76',[
S('Speak in a group',['When you speak in a group: speak clearly, <b>take turns</b>, and give a reason. Useful words: “I think …”, “I agree because …”, “What about …?”'],'गटात बोलताना: स्पष्ट बोल, पाळी सांभाळ, कारण सांग. “I think…”, “I agree because…”'),
S('A day without water',['Your teacher will read this story aloud. Suma wakes up and opens the tap. <b>No water!</b> She cannot brush, wash or bathe. The school asks children to bring water bottles. People wait near a tanker.','In the evening the water comes back. Suma promises never to waste it again.'],'सुमाच्या घरी दिवसभर पाणी नसतं. संध्याकाळी पाणी येतं आणि ती पाणी वाया न घालवण्याचं ठरवते.',flow('Suma’s day',[['🌅','No water|in the tap'],['🏫','School asks|for bottles'],['🚚','People wait|for a tanker'],['💧','Water|is back']])),
S('What can we do?',['Suma’s school holds a <b>Water Conservation Week</b> with posters and tree planting. Her parents agree to collect <b>rainwater</b> from the roof.','At home: use a mug to brush, close the tap, and repair leaks.'],'पावसाचं पाणी साठवणं (rainwater harvesting), मग वापरणं, गळती दुरुस्त करणं.',barsF('Water used for brushing teeth, in litres','L',[['Tap running',10],['With a mug',1]],'About. The numbers change from tap to tap.')),
S('Make a poster',['A good poster has a short <b>slogan</b>, one big picture and a few words: “Save Every Drop!” “No Water, No Life.”','If it invites people, write the <b>place</b>, <b>date</b> and <b>time</b>. Make words that end in -er: water, river, bigger, poster.'],'पोस्टरवर छोटी घोषणा, मोठं चित्र, आणि बोलवायचं असेल तर जागा, तारीख, वेळ.')],
'Make a “Save Water” poster and put it near a tap at home.',[
mc(0,'What is a polite way to agree in a group?',['“I agree because …”','“Be quiet!”','“You are wrong.”','“I will not listen.”'],'Give your reason.'),
fl(0,'In a group we take ___ to speak.','turns|turn','Everyone gets a chance.'),
mc(1,'Why was Suma surprised in the morning?',['There was no water in the tap','It was a holiday','She saw a rainbow','Her friends had come'],'The tank was empty.'),
fl(1,'People waited near a water ___ that came from another place.','tanker','A truck that carries water.'),
mc(1,'What did Suma promise?',['Never to waste water','To buy a new tap','To drink juice only','To sleep early'],'She learnt how precious it is.'),
fl(2,'Collecting rain from the roof is called ___ harvesting.','rainwater|rain water|rain','The rain fills the tank.'),
mc(2,'Which way of brushing saves the most water?',['Using a mug','Keeping the tap open','Brushing in the shower','Using a pipe'],'One mug is enough.'),
fl(3,'A short, catchy line on a poster is called a ___.','slogan','“Save Every Drop!”'),
ma(3,'Match the part of the poster with an example.',[['slogan','No Water, No Life'],['place','School ground'],['date','22 March'],['time','9 in the morning']],'22 March is World Water Day.'),
ma(2,'Match the problem with the answer.',[['tap running while brushing','use a mug'],['leaking pipe','repair it'],['rain runs off the roof','collect it in a tank'],['washing a car with a pipe','use a bucket']],'Small changes, big savings.'),
or(1,'Put Suma’s day in order.',['She finds no water','She goes to school with a bottle','Water comes back in the evening','She makes a promise'],'From morning to evening.'),
so(0,'Good group talk or not?',['Good','Not good'],['listening','giving a reason','asking a question'],['shouting','speaking all the time'],'Listening is half of speaking.'),
ju(3,'Unscramble: a big paper with a message, on the wall.','POSTER','It has a slogan and a picture.'),
cr(1,'Water crossword',[["WATER","No life without it"],["DROP","Save every …"],["TAP","Close it after use"],["RAIN","Collect it from the roof"]],'Save every drop.')]);

cap('m32','Tangram, circles and cubes','tangram, वर्तुळ, घन','99–103',[
S('Tangram: seven pieces',['A <b>tangram</b> is a square cut into <b>7</b> pieces: 5 triangles, 1 square and 1 parallelogram. You can make a cat, a boat, a house and hundreds of other shapes.','Use all the pieces, with no overlaps.'],'tangram मध्ये 7 तुकडे: 5 त्रिकोण, 1 चौरस, 1 समांतरभुज चौकोन.',()=>svg('Tangram square made of seven pieces',180,`<g transform="translate(120 10)">${poly('0,0 160,0 80,80',SUN)}${poly('0,0 80,80 0,160','#ff9d8f')}${poly('160,0 160,80 120,40','#8fb6ff')}${poly('120,40 160,80 120,120 80,80','#c6ebc3')}${poly('80,80 120,120 40,120','#e2c9ff')}${poly('160,80 160,160 80,160','#ffd0a0')}${poly('40,120 120,120 80,160 0,160','#7fd0c8')}</g>`,'#fff')),
S('Circle and rectangle',['A <b>diameter</b> goes across a circle through its centre. Draw two diameters and join the four end points. You always get a <b>rectangle</b>!','When the two diameters cross at right angles, you get a <b>square</b>.'],'वर्तुळात दोन व्यास काढून टोकं जोडली की आयत मिळतो. व्यास काटकोनात असतील तर चौरस.',()=>svg('Rectangle made by joining ends of two diameters',170,`<circle cx="200" cy="85" r="76" fill="#d9f3ff" stroke="${K}" stroke-width="3"/>${poly('136,44 264,44 264,126 136,126','#ffe27a')}${seg('M136 44L264 126M264 44L136 126',RED,3)}<circle cx="200" cy="85" r="5" fill="${K}"/>`,'#fff')),
S('Cubes in a cube',['Glue 27 small cubes into a 3 × 3 × 3 cube and paint the outside red. The <b>8</b> corner cubes have 3 red faces. The <b>12</b> edge cubes have 2. The <b>6</b> face centres have 1. The one in the <b>middle</b> has none.','Check: 8 + 12 + 6 + 1 = 27.'],'27 लहान घन: कोपरे 8 (3 लाल), कडा 12 (2 लाल), मध्य 6 (1 लाल), आतला 1 (0).',tab('Red faces on small cubes',[['Where','Red faces','How many'],['corner','3','8'],['edge','2','12'],['middle of a face','1','6'],['inside','0','1']])),
S('Faces, edges, corners',['A <b>cube</b> has 6 faces, 12 edges and 8 corners (vertices). An <b>icosahedron</b> has 20 triangle faces, and a <b>dodecahedron</b> has 12 pentagon faces.','A flat drawing that folds into a solid is a <b>net</b>.'],'घनाला 6 पृष्ठं, 12 कडा, 8 कोपरे. icosahedron ला 20, dodecahedron ला 12 पृष्ठं.')],
'Cut a tangram from a square paper and make a boat. Or make a cube from a matchbox-size net.',[
G(()=>{const n=rnd(2,9);return fl(3,`${n} separate cubes have ___ faces in all.`,6*n,`${n} × 6`)}),
G(()=>{const n=rnd(2,5);return fl(2,`A big cube with ${n} small cubes along each edge is made of ___ small cubes.`,n**3,`${n} × ${n} × ${n}`)}),
fl(0,'A tangram has ___ pieces.','7|seven','5 + 1 + 1'),
mc(0,'How many triangles are in a tangram?',['5','7','3','1'],'Two big, one middle, two small.'),
fl(1,'A line across a circle through its centre is the ___.','diameter','It is twice the radius.'),
mc(1,'Join the end points of two diameters. You always get a …',['rectangle','kite','triangle','pentagon'],'All four corners are right angles.'),
mc(2,'A painted 3 × 3 × 3 cube: how many small cubes have 3 red faces?',['8','6','12','27'],'They are the corners.'),
fl(2,'In the painted 3 × 3 × 3 cube ___ small cube has no red face.','1|one','It is hidden in the middle.'),
fl(3,'A cube has ___ edges.','12|twelve','4 on top, 4 below, 4 standing.'),
ma(3,'Match for a cube.',[['faces','6'],['edges','12'],['corners','8'],['shape of a face','square']],'Take a dice and count.'),
ma(2,'Match the small cube with its red faces.',[['corner','3'],['edge','2'],['centre of a face','1'],['inside','0']],'Think of a Rubik’s cube.'),
so(0,'Is it a piece of the tangram?',['Yes','No'],['triangle','square','parallelogram'],['circle','pentagon','kite'],'Seven pieces, three kinds.'),
or(1,'Make a rectangle in a circle.',['Draw a circle','Draw two diameters','Mark their four ends','Join the four points'],'Try it with a bowl and a scale.'),
cr(3,'Solid crossword',[["CUBE","A dice has this shape"],["FACE","A flat side of a solid"],["EDGE","Where two faces meet"],["CIRCLE","A round shape"]],'Count faces, edges and corners.')],
{r:[['घन (cube)','6 faces, 12 edges, 8 corners'],['3 × 3 × 3','27 = 8 + 12 + 6 + 1'],['व्यास','diameter = 2 × radius']]});

cap('p8','Yama, Asteya and Niyama','योग: Yama, Asteya, Niyama','118–126',[
S('Eight limbs of yoga',['Patanjali wrote the Yoga Sutras about 2,000 years ago. They describe <b>Ashtanga Yoga</b>, yoga with eight limbs. The first is <b>Yama</b>: how we behave with others. The second is <b>Niyama</b>: how we look after ourselves.'],'अष्टांग योग: आठ अंगं. यम = इतरांशी वागणूक, नियम = स्वतःची शिस्त.',tab('The eight limbs',[['','Limb'],['1','Yama'],['2','Niyama'],['3','Asana'],['4','Pranayama'],['5','Pratyahara'],['6','Dharana'],['7','Dhyana'],['8','Samadhi']])),
S('Five Yamas',['<b>Ahimsa</b>: do not hurt. <b>Satya</b>: be truthful. <b>Asteya</b>: do not steal. <b>Brahmacharya</b>: live with discipline. <b>Aparigraha</b>: do not keep more than you need.'],'अहिंसा, सत्य, अस्तेय (चोरी न करणे), ब्रह्मचर्य (संयम), अपरिग्रह (गरजेपेक्षा जास्त न ठेवणे).'),
S('Kavya and the hair clip',['Kavya finds a clip that Adya dropped and quietly keeps it. She feels <b>uneasy</b> at home, on the bus and in class. At last she tells the truth and gives it back. “I feel light now,” she says.','Taking <b>credit</b> for a friend’s idea is also against Asteya.'],'काव्या पडलेली क्लिप ठेवते पण मन अस्वस्थ होतं. खरं सांगून परत दिल्यावर हलकं वाटतं.',flow('Kavya’s story',[['🦋','Finds|a clip'],['🎒','Hides it'],['😟','Feels|uneasy'],['😊','Gives|it back']])),
S('Niyama and Swadhyaya',['The five Niyamas: Shaucha (cleanliness), Santosha (being content), Tapas (effort), <b>Swadhyaya</b> (study, and knowing yourself) and Ishvarapranidhana (offering your work to God).','For Swadhyaya keep a <b>diary</b>: When did I wake up? Did I help anyone? How can I improve?'],'शौच, संतोष, तप, स्वाध्याय, ईश्वरप्रणिधान. स्वाध्यायासाठी रोज डायरी लिही.')],
'Write a small diary for three days: one good thing you did and one thing to improve.',[
mc(0,'What does “Ashtanga” mean?',['Eight limbs','Eight books','Three paths','Five friends'],'Ashta = eight.'),
fl(0,'The first limb of Ashtanga Yoga is ___.','Yama','How we behave with others.'),
mc(1,'Asteya means …',['not stealing','not sleeping','running fast','eating less'],'In action, word and thought.'),
fl(1,'Being truthful is called ___.','Satya','Satyameva Jayate!'),
mc(2,'Why did Kavya feel uneasy?',['She kept something that was not hers','She was hungry','She lost her book','The bus was late'],'Her mind knew it was wrong.'),
fl(2,'Kavya felt light after she told the ___.','truth','That was her reward.'),
mc(2,'A friend gave you an idea for your project. What is right?',['Thank them and tell others it was their idea','Say it is yours','Hide it','Tear it up'],'Credit also belongs to its owner.'),
fl(3,'Swadhyaya means studying good books and knowing ___.','yourself|oneself|myself','A diary helps.'),
ma(1,'Match the Yama with its meaning.',[['Ahimsa','do not hurt'],['Satya','be truthful'],['Asteya','do not steal'],['Aparigraha','do not keep too much']],'Four of the five.'),
ma(3,'Match the Niyama with an example.',[['Shaucha','bathing and a clean room'],['Santosha','being happy with what you have'],['Swadhyaya','reading a good book'],['Tapas','practising every day']],'Small daily habits.'),
or(2,'Put Kavya’s story in order.',['Adya’s clip falls down','Kavya puts it into her bag','She feels uneasy for days','She tells the truth in class','She feels light and happy'],'Truth makes the heart light.'),
so(1,'Asteya or against Asteya?',['Asteya','Against it'],['asking before you borrow','returning a lost pen'],['copying a friend’s work','keeping a library book','taking fruit without asking'],'Does it belong to you?'),
ju(3,'Unscramble: a small book in which you write about your day.','DIARY','It helps you to know yourself.'),
cr(2,'Good habits crossword',[["TRUTH","Satya means this"],["DIARY","Write about your day in it"],["CLIP","Kavya found a hair …"],["RETURN","Give back"]],'Honest and happy.')]);
