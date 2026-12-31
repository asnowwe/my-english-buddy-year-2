
'use strict';
speechLines.push(['Pass me the box, please.'],['Watch out!'],['I’m sorry.','It’s OK.'],['Mum! My notebook!','Here you are!'],['Thank you.','Flash, come back!'],['Here’s your pencil case.','Here’s your ruler.','Here’s your book.'],['Oh no!'],['What is it?','My bag!']);
storyNotes.push('Flash runs past a van. Two men are moving boxes.','A man calls out. Flash is running very fast!','The oranges fall. Flash stops and says sorry.','Mum brings the green notebook. Look behind the wall.','Flash runs off again. Can you spot the green bag?','Thunder, Whisper and Misty bring three school things.','Flash suddenly remembers something.','Flash runs back for her bag. Look for a tail near the bush!');
const classroom=['pen','rubber','pencil','book','notebook','bag','desk','ruler','pencil case'];
const commands=['Take out your pencil case.','Stand up.','Put the pencil case on your head.','Stretch your arms.','Turn around.','Look down and catch it.'];
const numberObjects=[5,0,8,7,1,2];
const placeNames=['Sam','Fred','Kim','Mia','Jane'];
const deskClues=['Sam has a blue book and a yellow pencil.','Fred has a red notebook and a pink rubber.','Kim has a blue book and a purple pen.','Mia has a purple pen and a pink rubber, but no book.','Jane has a red notebook and a purple pen.'];
const painted={red:'#e94d4b',yellow:'#ffce26',blue:'#277ade',green:'#3eb372',orange:'#fa8e27',purple:'#8a52c7',pink:'#ffa7cc',grey:'#9a9da5','light blue':'#95d7ff',white:'#fff',black:'#243144'};
const schoolLessons=(()=>{
const task=(kind,title,icon,skill,rest={})=>({kind,title,icon,skill,...rest});
const pick=(title,skill,lead,items)=>task('pick',title,skill[0]==='L'?'headphones':'circle-help',skill,{lead,items});
const choose=pick;
const say=(title,lead,lines)=>task('say',title,'mic','LS',{lead,items:lines.map((v,i)=>Array.isArray(v)?v:[i%2,v])});
const trace=words=>task('trace','Trace words','pencil','W',{words});
const build=(phrases,title='Build a sentence')=>task('build',title,'puzzle','RW',{phrases});
const chant=(title,lines)=>task('chant',title,'music-2','LS',{lines});
const page=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks});
const q=(ask,opts,pic='',sound='',hint='')=>({ask,opts:opts.split('|'),pic,sound,hint});
const words=classroom, obj=i=>'o'+i;
const objects=idx=>idx.map(i=>q('What’s this?', [i,(i+3)%9,(i+5)%9].map(n=>'It’s a '+words[n]+'.').join('|'),obj(i),'What’s this?'));
return [
page(10,'Classroom objects','LSRW','Find nine school things, say their names and practise spelling.','Point to real objects before showing the cards. Echo each line of the new chant and clap on “tap”. Ask a partner to hide one object and name the missing thing.',
 task('objectBoard','Listen & find','headphones','LS'),
 chant('Clap & chant',['Pen and pencil, tap, tap, tap!','Book and notebook, clap, clap, clap!','Ruler, rubber, pencil case.','Bag on my desk, all in place!']),
 choose('Missing letters','LR','Listen. Choose the missing letter.', ['p_n|e|a|u','ru_ber|b|d|p','penc_l|i|e|a','bo_k|o|a|u','note_ook|b|d|k','b_g|a|o|u','de_k|s|c|z','r_ler|u|o|e','pencil ca_e|s|c|t'].map((s,i)=>{let [w,...c]=s.split('|');return q(w,c.join('|'),obj(i),words[i],'Say the word slowly. It is '+words[i]+'.')})),
 trace(words)),
page(11,'What’s this?','LSRW','Name an object, guess what is hidden and give a short answer.','Model the two short answers. Hide an object in a cloth bag. Have partners ask “Is it a …?” and then swap roles.',
 {...choose('Name it','LR','Look at each picture. Choose the answer.',objects([7,0,2,8,1,3])),dialogues:[['Is it a pen?','Yes, it is.',0],['What’s this?','It’s a book.',3],['Is it a ruler?','Yes, it is.',7],['What’s this?','It’s a pencil.',2]]},
 choose('Yes or no?','LR','Look carefully. Is the guess right?',[[0,2],[1,1],[7,7],[8,5],[3,4],[5,5]].map(([i,j])=>q(`Is it a ${words[j]}?`,i===j?'Yes, it is.|No, it isn’t.':'No, it isn’t.|Yes, it is.',obj(i),'','Look for the '+words[i]+'.'))),
 build(['What’s this?','It’s a pencil.','Is it a pen?','No, it isn’t.','Is it a ruler?','Yes, it is.']),
 say('Guessing game','A hides a ruler. B guesses. Swap roles and hide a new object.',['What’s this?','Is it a pen?','No, it isn’t.','Is it a ruler?','Yes, it is.'])),
page(12,'The messy desk','LSR','Chant about school things and return each item to its owner by colour.','Give pupils four colour cards. For this sorting activity, Maria has red, Anna blue, Tom yellow and Joe green. Use the original spoken rhyme to practise the rhythm. Repeat with real objects.',
 chant('Desk chant',['Red pen, blue book!','What can you see? One, two, three!','A green ruler and a yellow pencil.','Bag on my desk, all in place!']),
 task('sortDesks','Tidy the desks','layout-grid','R'),
 choose('Whose is it?','R','Maria has red. Anna has blue. Tom has yellow. Joe has green.',[['red ruler','Maria|Tom|Joe'],['blue rubber','Anna|Joe|Maria'],['yellow pencil','Tom|Anna|Joe'],['green notebook','Joe|Maria|Tom'],['blue book','Anna|Tom|Joe'],['red pen','Maria|Joe|Anna'],['green ruler','Joe|Tom|Maria'],['yellow notebook','Tom|Maria|Anna']].map(([item,opts])=>q('Whose '+item+' is this?',opts,'paint:'+item.split(' ')[0]))),
 say('Ask a friend','A holds up a pen, then a ruler. B answers. Swap roles.',['Is it your pen?','No, it isn’t.','Is it your ruler?','Yes, it is.','Here you are.','Thank you.'])),
page(13,'Classroom instructions','LSRW','Follow instructions and ask for things politely.','Say the four requests without showing the objects. Let pupils mime each one. Start a chain by asking for a pen. The next pupil repeats the request with a new object.',
 choose('Listen & fill','LR','Listen. Choose the missing word.',[
 q('Sit at your ___, please.','desk|book|pen','','Sit at your desk, please.'),q('Open your ___, please.','book|desk|pen','','Open your book, please.'),q('Close your ___, please.','bag|pen|desk','','Close your bag, please.'),q('Pass me a ___, please.','pen|bag|desk','','Pass me a pen, please.')]),
 choose('Be polite','RS','Choose the best word or reply.',[
 q('Pass me a ruler, ___.','please|blue|close'),q('A friend gives you a pen. Say …','Thank you.|Open it.|Sit down.'),q('You give a friend a pencil. Say …','Here you are.|I’m four.|What’s this?'),q('Your book is shut. You want to read it.','Open it.|Close it.|Sit on it.'),q('Your bag is open. Zip it up.','Close it.|Open it.|Pass it.')]),
 build(['Sit at your desk, please.','Open your book, please.','Close your bag, please.','Pass me a pen, please.','Here you are.']),
 say('Chain game','Say the request. Your friend acts it out or replies. Then swap.',['Sit at your desk, please.','Open your book, please.','Close your bag, please.','Pass me a pen, please.','Here you are.','Thank you.'])),
page(14,'Watch out, Flash!','RLS','Follow six pictures, recall the story and practise helping a friend.','Pause after the oranges fall. Ask what Flash can say and how someone could help. In picture 6, point to each object and name the friend who brings it.',
 task('story','Read along','book-open','RL',{first:11,last:16}),
 choose('Story quiz','R','Look back at the story. Choose one answer.',[
 q('Who runs past the van?','Flash|Misty|Whisper','s11'),q('What falls on the ground?','Oranges|Books|Hats','s13'),q('What does Flash say?','I’m sorry.|Hello!|My turn.','s13'),q('What does Mum bring?','A notebook|A ruler|A rubber','s14'),q('Who brings the pencil case?','Thunder|Misty|Whisper','s16'),q('What does Whisper bring?','A ruler|A desk|A bag','s16')]),
 choose('Helping friends','RS','What would a kind friend say or do?',[
 q('Your friend is running into a box.','Watch out!|Good night!|Sit down.'),q('You knock over some fruit.','I’m sorry.|I’m four.|It’s blue.'),q('Oranges are on the ground.','Help pick them up.|Run away.|Kick them.'),q('A friend forgets a book.','Give it back.|Hide it.|Keep it.'),q('Someone helps you.','Thank you.|Go away.|Oh no!')]),
 say('Act it out','Act out the accident. Then help a friend find three things.',[[2,'I’m sorry.'],[-1,'It’s OK.'],[3,'Here’s your pencil case.'],[1,'Here’s your ruler.'],[0,'Here’s your book.'],[2,'Thank you.']])),
page(15,'My bag!','RLSW','Finish the story, find hidden details and hear the short a sound in bag.','Revisit pictures 4, 5 and 8. The worm is a trick picture. Model the vowel in cat, then compare it with pen. Ask pupils to tap once each time they hear a short a.',
 task('story','Story ending','book-open','RL',{first:17,last:18}),
 choose('Look closely','R','Use pictures 1 to 8. Which detail did you see?',[
 q('Who says “My bag!” in picture 8?','Flash|Misty|Whisper','s18'),q('Where can you see this bag?','Pictures 4 and 5|Picture 1|Picture 3','find1'),q('Where can you see this dog?','Picture 8|Picture 2|Picture 5','find2'),q('Where is this cat?','Picture 5|Picture 1|Picture 7','find3'),q('Can you see this worm in the story?','No|Yes','find4')]),
 choose('Short a','LS','Listen. Which word has the same vowel sound as cat?',['rat|red|ruler','hat|hot|hen','bag|big|book','bat|bit|bus','mat|met|mud','cat|cot|cut'].map(v=>q('Find the short a sound.',v,v.startsWith('rat')?'rat':'',v.split('|')[0],'Listen for the sound in cat.'))),
 trace(['cat','rat','hat','bag','bat','mat'])),
page(16,'Whose desk?','LRS','Listen for two clues and match five pupils with their desks.','Use the new listening script. The clues identify one desk each. Let pupils name one object and its colour before listening again. Ask which two desks have a blue book.',
 task('deskDetective','Desk detective','headphones','L'),
 choose('Spot the object','R','Look at each desk. Choose the right answer.',[
 q('Desk 1. What colour is the book?','Blue|Red|Green','desk1'),q('Desk 2. What is pink?','A rubber|A notebook|A pen','desk2'),q('Desk 3. What colour is the pen?','Purple|Red|Yellow','desk3'),q('Desk 4. What is missing?','A book|A ruler|A pencil','desk4'),q('Desk 5. What colour is the notebook?','Red|Green|Blue','desk5')]),
 choose('Who is it?','LR','Use the desk pictures. Listen for the name.',deskClues.map((s,i)=>q('Whose desk is this?',[i,(i+1)%5,(i+3)%5].map(n=>placeNames[n]).join('|'),'desk'+(i+1),s))),
 say('Describe it','Say each clue. Ask a partner to point to the right desk.',deskClues)),
page(17,'My school bag','RSLW','Read action words, ask about six school things and write about a bag.','Use the arrows to show the direction of each action. Mime put away and take out. Ask partners to describe a bag without showing it, then compare their drawings.',
 choose('Read & choose','R','Read the instruction. Choose the matching picture.',[
 q('Put away your book, please.','@q1|@q2'),q('Take out your ruler, please.','@q3|@q4'),q('Pass me a pencil, please.','@q5|@q4'),q('Open your bag, please.','@q6|@q7')]),
 choose('What’s number …?','RS','Look at the six numbered pictures. Choose an object.',numberObjects.map((v,i)=>q('What’s number '+(i+1)+'?',[v,numberObjects[(i+2)%6],numberObjects[(i+4)%6]].map(n=>words[n]).join('|'),'numbered'))),
 say('Ask & answer','Point to each numbered object. Take turns asking and answering.',numberObjects.flatMap((v,i)=>['What’s number '+(i+1)+'?','It’s a '+words[v]+'.'])),
 task('drawBag','Draw & write','pencil','W')),
page(18,'Mixing colours','RLSW','Find three primary paint colours and mix them to make three new colours.','Use red, yellow and blue paints. Ask children to predict a new colour before they mix. Use a clean brush for each pair of colours.',
 choose('Primary colours','LR','Find the primary paint colours.',[
 ...['red|yellow|blue','blue|red|yellow','yellow|blue|red'].map(s=>q('What colour is this?',s,'paint:'+s.split('|')[0],s.split('|')[0])),
 q('Which is a primary paint colour?','Yellow|Green|Purple'),q('Which group has all three?','Red, blue, yellow|Red, green, blue|Pink, purple, red')]),
 choose('Colour hunt','RS','Say the colour. Choose the matching word.',[2,3,7,5,0,1].map((n,i)=>q(`What colour is the ${words[n]}?`,['yellow|red|blue','blue|red|green','red|yellow|pink','green|blue|orange','purple|red|yellow','pink|blue|green'][i],obj(n)))),
 task('mix','Mix paint','palette','RS'),
 trace(['red','yellow','blue','purple','green','orange'])),
page(19,'Light and dark','RSW','Explore a painting, mix lighter colours and design your own picture.','Ask pupils to point to two colours in the painting. Compare a starting colour with a lighter tint. Have partners tell each other which paints they mixed.',
 choose('Look at art','RS','Look at the painting. Think about mixing paints.',[
 q('Which is a primary colour here?','Blue|Green|Purple','painting'),q('Which secondary colour can you see?','Green|Yellow|Red','painting'),q('How do you make green?','Yellow and blue|Red and yellow|Red and blue','painting'),q('How do you make orange?','Red and yellow|Blue and yellow|Blue and red','painting'),q('What makes paint lighter?','White|Black|A ruler','painting')]),
 task('tint','Add white','palette','RS'),trace(['white','black','pink','grey','light blue']),
 task('art','My painting','brush','S')),
page(20,'Listen and move','LSRW','Mime six actions, put them in order and give a partner instructions.','Use a soft, empty pencil case or mime holding one. Leave space between pupils. Model slowly, then let a partner call out the actions. Seated mime is welcome.',
 task('actions','Listen & act','headphones','LS'),task('actionOrder','Put in order','list-ordered','R'),
 build(commands,'Build commands'),say('Your turn','Read one command. Your partner can mime it. Then swap roles.',commands)),
page(21,'Colours at school','RSWL','Label a colour poster and remember how many objects you can see.','Print the poster on one side in colour so pupils can cut out the cards. Sort pictures into primary and secondary colours. Let pupils study the nine objects and cover the grid. Ask how many there are, then which colours they remember.',
 choose('Colour groups','R','Is the paint colour primary or secondary?', ['red','purple','blue','orange','yellow','green'].map((c,i)=>q('Where does '+c+' go?',i%2?'Secondary|Primary':'Primary|Secondary','paint:'+c))),
 task('poster','My poster','palette','RW'),task('count','Memory game','eye','LS'),
 build(['This is my poster.','I have a red ruler.','The book is blue.','There are two bags.','There are three pencils.','The pen is purple.'],'Write about it'))
]})();
const schoolGames=friendGames.map((g,i)=>({...g,key:'school-'+g.key,type:g.key,page:10+3*i,skills:['L','LR','R','LR'][i],sub:['Catch a school thing','Follow the clues','Paint and mix','School challenge'][i],rounds:[
 classroom.map((w,j)=>['What can you hear?',w,w,classroom[(j+2)%9],classroom[(j+5)%9]]),
 [['Sit at your ___, please.','Sit at your desk, please.','desk','pen','ruler'],['Open your ___, please.','Open your book, please.','book','pen','desk'],['Pass me a ___, please.','Pass me a pen, please.','pen','desk','bag'],['Who runs back for a bag?','Who forgets a bag?','Flash','Misty','Thunder'],['What falls to the ground?','What falls to the ground?','Oranges','Books','Hats'],['Which word sounds like cat?','cat','hat','pen','cup']],
 [['Red and blue make …','purple','green','orange'],['Yellow and blue make …','green','purple','orange'],['Red and yellow make …','orange','green','purple'],['Which is a primary paint colour?','red','green','orange'],['Which goes in a pencil case?','pen','desk','chair'],['Which object measures length?','ruler','bag','book']].map(([a,...rest])=>[a,a,...rest]),
 [['White and red make …','pink','green','black'],['White and black make …','grey','purple','orange'],['Which is a secondary colour?','purple','yellow','blue'],['What do you stretch?','arms','eyes','bag'],['Where does the pencil case go after you stand up?','Head','Desk','Bag'],['How many primary paint colours did we use?','Three','Six','Two']].map(([a,...rest])=>[a,a,...rest])
][i]}));

