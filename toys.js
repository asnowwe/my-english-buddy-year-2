
'use strict';
const toyWords=['kite','doll','monster','plane','computer game','train','car','ball','bike','go-kart'];
const toyNumbers=['one','two','three','four','five','six','seven','eight','nine','ten'];
const toyShapes=['triangle','square','circle','parallelogram','rectangle'];
const raceLines=[
 ['This is Ben from the Red team and this is Misty from the Green team!','Ha ha ha! What an ugly old go-kart!'],
 ['One, two, three, go!','Go!'],['Great, Misty!','She’s first! Stop her!'],['Help!','Oh no!','Ha ha ha! Now I’m first!'],
 ['That isn’t fair!','Just a minute.'],['Hold on, Misty!'],['Woah!','No!'],['Congratulations, Misty! You’re first!','Thank you!']
];
speechLines.push(...raceLines);
storyNotes.push('Ben and Misty are ready to race. Ben laughs at the old green go-kart.','The race begins. Ben gets a fast start.','Misty goes past Ben. He tells his team to stop her.','A boy in red plays a trick. A wheel comes off Misty’s go-kart.','The Green team helps. Thunder has a spanner.','Thunder gives Misty a push. She is back in the race!','Misty speeds past Ben. Who will win?','Misty wins the cup. Her friends cheer for her.');
const letsPlayLessons=(()=>{
 const task=(kind,title,icon,skill,extra={})=>({kind,title,icon,skill,...extra});
 const page=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const q=(ask,answers,pic='',sound='',hint='')=>({ask,opts:answers.split('|'),pic,sound,hint});
 const quiz=(title,skills,lead,items)=>task('pick',title,skills[0]==='L'?'headphones':'circle-help',skills,{lead,items});
 const say=(title,lead,lines)=>task('say',title,'mic','LS',{lead,items:lines.map((x,i)=>[i%2,x])});
 const trace=(words,title='Trace words')=>task('trace',title,'pencil','W',{words});
 const put=(phrases,title='Build a sentence')=>task('build',title,'puzzle','RW',{phrases});
 const echo=(title,lines)=>task('chant',title,'music-2','LS',{lines});
 const draw=(title,prompt)=>task('toyDraw',title,'brush','SW',{prompt});
 const soundSort=(title,lead,pics,audio,order,words=[],captions=[])=>task('toyListen',title,'headphones',words.length?'LS':'L',{lead,pics,audio,order,words,captions});
 const series=(prefix,n)=>Array.from({length:n},(_,i)=>prefix+i);
 const gaps=(arrays)=>arrays.map(([w,ans,pic,word])=>q(w,ans,pic,word));
 const names=['Dino','Beep','Nessie','Star'];
 const nameClues=['Dino is a big red monster.','Beep is a small blue car.','Nessie is a small green monster.','Star is a long red car.'];
 const imagine=['Close your eyes and imagine a train.','It is short. It is red and green.','Now imagine a big blue kite.','Open your eyes. Draw your fantastic toy.'];
 return [
page(22,'At the toy shop','LSRW','Listen for ten toy names, point to the right toys and spell them.','Let pupils say each toy name before the listening challenge. Clap on the last word of each line. Explain the space in computer game and the hyphen in go-kart.',
 soundSort('Listen & find','Tap all ten toys. Listen, point and say each word.',series('t',10),toyWords,[2,7,0,6,1,9,3,8,4,5],toyWords),
 echo('Toy shop chant',['Kite in the sky, ball on the ground.','Turn your little car around!','Ring your bell and ride your bike.','Tell me which toy you like!']),
 quiz('Fill the gaps','LR','Listen and choose the missing letter.',gaps([['k_te','i|e|o','t0','kite'],['do_l','l|t|s','t1','doll'],['mon_ter','s|z|x','t2','monster'],['pl_ne','a|u|o','t3','plane'],['computer ga_e','m|n|p','t4','computer game'],['tr_in','a|e|o','t5','train'],['c_r','a|i|u','t6','car'],['ba_l','l|r|t','t7','ball'],['bi_e','k|c|p','t8','bike'],['go-kar_','t|d|p','t9','go-kart']])),
 trace(toyWords)),
page(23,'His toy, her toy','LSRW','Match four children to toys. Ask about a name, an age and a favourite toy.','Use the four new practice clues. For the grammar examples, draw a boy called Ben with a ball and a girl called Lisa with a doll. Swap speakers after each exchange.',
 soundSort('Listen & match','Listen to a clue. Match the toy to the child.',series('child',4),['Sophie has a kite.','Alex has a train.','Olivia has a bike.','Mark has a ball.'],[1,3,0,2],[],['Sophie','Alex','Olivia','Mark']),
 quiz('His or her?','R','Ben is seven. His toy is a ball. Lisa is six. Her toy is a doll.',[
 q('Ben is a boy. What’s ___ name?','his|her|he','t7'),q('How old is Ben?','He’s seven.|She’s six.|He’s six.','t7'),q('What’s his favourite toy?','His ball.|His kite.|His bike.','t7'),q('Lisa is a girl. What’s ___ name?','her|his|she','t1'),q('How old is Lisa?','She’s six.|He’s six.|She’s seven.','t1'),q('What’s her favourite toy?','Her doll.|Her train.|Her ball.','t1')]),
 say('Ask & answer','Ask about Ben first. Then ask about Lisa. Swap roles.', ['What’s his name?','His name’s Ben.','How old is he?','He’s seven.','What’s his favourite toy?','His favourite toy’s his ball.','What’s her name?','Her name’s Lisa.','How old is she?','She’s six.','What’s her favourite toy?','Her favourite toy’s her doll.']),
 put(['What’s his name?','His name’s Ben.','How old is she?','She’s six.','What’s her favourite toy?','Her favourite toy’s her doll.'])),
page(24,'My favourite things','LSRW','Listen to a new rhythm and use clues to find Emma and Mike. Talk about toys and numbers.','Invite pupils to point to the child in racing clothes near the go-kart and the child wearing eight. Tap eight beats together. Ask for different personal answers.',
 echo('Clap & chant',['Emma, Emma, choose a toy!','Zoom in a go-kart, what a joy!','Mike, Mike, count to eight.','Clap with a friend and celebrate!']),
 quiz('Find the friends','R','Emma likes a go-kart. Mike likes eight. Look for their clues.',[
 q('Who is in white beside the go-kart?','Emma|Mike|Ben','emma'),q('What is Emma’s favourite toy?','A go-kart|A plane|A kite','emma'),q('Who is wearing number eight?','Mike|Emma|Lisa','mike'),q('What is Mike’s favourite number?','Eight|Three|Four','mike'),q('Which number is flying in the sky?','Four|Two|Eight','flykite')]),
 soundSort('Number hunt','Listen to the numbers. Tap the digit you hear.',series('digit',10),toyNumbers,[7,2,9,4,6,0,5,8,3,1]),
 say('My favourites','Ask a partner. Change the answers to your own favourites.', ['What’s your favourite toy?','My favourite toy is a go-kart.','What’s your favourite number?','My favourite number is eight.','What’s your favourite colour?','My favourite colour is red.'])),
page(25,'Describe a toy','LSRW','Hear describing words and use a or an before an adjective.','Point out the pairs of opposites. Use ugly only for the imaginary toy in this exercise. Model an old go-kart and a new go-kart before the drawing game.',
 soundSort('Listen & number','Listen and number the eight toys in order.',series('desc',8),['A long blue train.','A short red train.','A big green ball.','A small yellow ball.','An ugly purple monster.','A beautiful orange monster.','An old black go-kart.','A new pink go-kart.'],[3,7,0,5,2,1,6,4]),
 quiz('Opposites','RS','Choose the opposite word to describe the picture.',[
 q('Not short. A ___ train.','long|small|short','desc0'),q('Not long. A ___ train.','short|long|new','desc1'),q('Not small. A ___ ball.','big|small|old','desc2'),q('Not big. A ___ ball.','small|big|long','desc3'),q('The opposite of beautiful is …','ugly|long|old','desc4'),q('The opposite of ugly is …','beautiful|big|new','desc5'),q('Not new. An ___ go-kart.','old|new|small','desc6'),q('Not old. A ___ go-kart.','new|short|old','desc7')]),
 quiz('A or an?','R','Read the word after the gap. Choose a or an.',[6,0,4,5,7,2].map(n=>{let v=['long blue train','short red train','big green ball','small yellow ball','ugly purple monster','beautiful orange monster','old black go-kart','new pink go-kart'][n];return q('It’s ___ '+v+'.',n===4||n===6?'an|a':'a|an','desc'+n)})),
 draw('Draw & guess','Draw a secret toy. Ask a friend to guess its name and colour.')),
page(26,'The go-kart race','RLSW','Read the first six pictures. Find out what goes wrong and how friends can help.','Pause at picture 4 to predict what will happen next. Ask what a fair racer could do instead. Let pupils act out asking for help.',
 task('story','Read along','book-open','RL',{first:19,last:24}),
 quiz('Race clues','R','Read the pictures. Choose one answer.',[
 q('Who drives the red go-kart?','Ben|Thunder|Misty','s19'),q('Which team is Misty on?','Green|Red|Blue','s19'),q('Who is first in picture 3?','Misty|Ben|Flash','s21'),q('What comes off the green go-kart?','A wheel|A flag|A seat','s22'),q('Who has a spanner?','Thunder|Ben|Misty','s23'),q('How does Thunder help?','He pushes.|He laughs.|He runs off.','s24')]),
 quiz('Play fair','RS','Think about the race. Choose a fair and kind action.',[
 q('Ben laughs at an old go-kart. Is that kind?','No|Yes'),q('You want to win. What can you do?','Try your best.|Trip a racer.|Break a wheel.'),q('A friend shouts for help.','Get help.|Hide.|Laugh.'),q('A team cheats. What can you say?','That isn’t fair!|Well done!|Thank you.'),q('Your friend wins the race.','Say well done.|Hide the cup.|Walk away.')]),
 put(['Ben is on the Red team.','Misty is first.','That isn’t fair!','Just a minute.','Hold on, Misty!'])),
page(27,'The winner','RLSW','Finish the race story, describe three go-karts and practise the short e in pen.','Compare the three illustrations. Find the speaker in picture 1. For phonics, stretch the vowel in pen, then contrast it with the vowel in pan.',
 task('story','Race ending','book-open','RL',{first:25,last:26}),
 quiz('Look & read','R','Look for the size, the age and the speaker.',[
 q('Which go-kart is this?','A big go-kart|A small go-kart|An old go-kart','kart1'),q('Which go-kart is this?','A small go-kart|An old go-kart|A big go-kart','kart2'),q('Which go-kart is this?','An old go-kart|A small go-kart|A new go-kart','kart3'),q('Who introduces Ben and Misty?','The announcer|Thunder|Ben','s19'),q('Who wins the cup?','Misty|Ben|Whisper','s26')]),
 quiz('Short e','LS','Listen. Which word has the vowel sound in pen?', ['Ken|can|kin','ten|tin|tan','red|rod|rid','pen|pan|pin','bed|bad|bud','hen|hat|hot'].map((s,i)=>q('Find the short e sound.',s,i===0?'ken':'',s.split('|')[0]))),
 trace(['Ken','ten','red','pen','bed','hen'])),
page(28,'Look and read','RSW','Compare six statements with the pictures. Change the words that do not match.','Let pupils point to the clue before giving an answer. Notice the torn edge of the kite, the tiny boat and the shine on the new bike.',
 quiz('Tick or cross','R','Choose Yes if the sentence matches the picture. Choose No if it does not.', ['It’s a long train.','It’s a new kite.','It’s a big boat.','It’s an ugly doll.','It’s an old bike.','It’s a short train.'].map((s,i)=>q(s,[0,3,5].includes(i)?'Yes|No':'No|Yes','check'+i))),
 quiz('Fix the words','R','Choose the word that makes each sentence true.',[
 q('It’s a ___ train.','long|short','check0'),q('It’s an ___ kite.','old|new','check1'),q('It’s a ___ boat.','small|big','check2'),q('It’s an ugly ___.','doll|ball','check3'),q('It’s a ___ bike.','new|old','check4'),q('It’s a ___ train.','short|long','check5')]),
 put(['It’s a long train.','It’s an old kite.','It’s a small boat.','It’s an ugly doll.','It’s a new bike.','It’s a short train.']),
 say('Partner check','Look at pictures 2, 3 and 5. Ask and answer. Then swap roles.', ['Is it a new kite?','No, it isn’t.','Is it a small boat?','Yes, it is.','Is it an old bike?','No, it isn’t.'])),
page(29,'My favourite toy','LSRW','Listen for four toy names. Ask a partner about favourites, then write about a toy.','Read each new description twice. Match it to a toy and check the capital letter. Ask a partner to share a different preference.',
 task('toyNames','Listen & write','headphones','LW',{names,clues:nameClues}),
 say('Interview','Ask the three questions. Give your own answers on the second try.', ['What’s your favourite toy?','My favourite toy is a doll.','What’s your favourite colour?','My favourite colour is blue.','What’s your favourite number?','My favourite number is six.']),
 put(['My favourite toy is my blue doll.','My favourite colour is blue.','My favourite number is six.','It’s a big red monster.','It’s a small blue car.']),
 draw('My toy','Draw your favourite toy. Tell a friend its colour and name.')),
page(30,'Shapes and tangrams','LSRW','Name five shapes. Find which shapes belong to a tangram and spot the missing pieces.','Show a book as a rectangle. Ask children to find something round. Count the five triangles in the seven-piece tangram. Use the cut-out template on page 31.',
 soundSort('Say the shapes','Tap each shape. Listen, point and say its name.',series('geo',5),toyShapes,[2,4,0,1,3],toyShapes),
 quiz('Shape hunt','RS','Look at the tangram. Think about the shapes you can see.',[
 q('What shape is the green piece on the left?','Square|Circle|Triangle','tangram'),q('What shape is the big blue piece below?','Triangle|Square|Circle','tangram'),q('What is the blue piece at the top?','Parallelogram|Triangle|Circle','tangram'),q('Which shape is missing from this puzzle?','Circle|Triangle|Square','tangram'),q('What shape is the front of this book?','Rectangle|Circle|Triangle','o3')]),
 quiz('What’s missing?','R','Compare the full tangram with each puzzle. Find the white space.',[
 q('Which piece is missing?','Blue triangle|Green square|Red triangle','miss0'),q('Which piece is missing?','Blue parallelogram|Blue triangle|Green square','miss1'),q('Which two pieces are missing?','Square and triangle|Two triangles|Two squares','miss2'),q('Which two pieces are missing?','Two big triangles|Two small triangles|Square and triangle','miss3')]),
 trace(toyShapes)),
page(31,'Make a tangram','RSW','Count seven pieces, build the square, copy a picture and invent a new design.','Print the first activity on one side. Cut out the pieces with adult help. Keep the set to use on all four sheets. Ask pupils to name their creation.',
 task('tanPieces','Count pieces','grid-2x2','R'),task('tanBuild','Make a square','puzzle','R'),task('tanPicture','Make a boat','layout-grid','RS'),task('tanCreate','My design','brush','SW')),
page(32,'My fantastic toy','LSRW','Listen, imagine a toy, draw it and describe it in short sentences.','Read the original imagining script slowly. Pause so pupils can picture each toy. Encourage them to invent their own colours and share their drawing.',
 task('imagine','Listen & imagine','headphones','LS',{lines:imagine}),
 quiz('What did you hear?','LR','Listen to the clue again. Choose one answer.',[
 q('Which toy comes first?','A train|A car|A doll','',imagine[0]),q('Is the train long or short?','Short|Long','',imagine[1]),q('What colours are on the train?','Red and green|Red and blue|Blue and yellow','',imagine[1]),q('What is the second toy?','A kite|A bike|A train','',imagine[2]),q('What colour is the kite?','Blue|Red|Green','',imagine[2])]),
 draw('Imagine & draw','Create a fantastic toy. Choose its size and colour, then describe it.'),
 say('Show & tell','Read the model. Then show your own drawing and change the words.', ['What’s this?','This is my fantastic toy.','Is it a train?','Yes, it is.','Is it long?','No, it’s short.','What colour is it?','It’s red and green.'])),
page(33,'The spelling game','RLSW','Spell the ten numbers, classroom objects and toys on the game board.','Work from Start at the bottom right. Follow each row to the other side before going up. Take turns spelling. Include the space in pencil case and the hyphen in go-kart.',
 quiz('Number words','LR','Look at the number. Choose its spelling.',toyNumbers.map((v,i)=>q('How do you spell '+(i+1)+'?',[v,toyNumbers[(i+3)%10],toyNumbers[(i+6)%10]].join('|'),'',v))),
 quiz('Missing letters','LR','Look and listen. Choose the missing letter.',gaps([['bo_k','o|e|u','o3','book'],['pe_','n|s|t','o0','pen'],['ru_er','l|r|s','o7','ruler'],['pencil c_se','a|e|o','o8','pencil case'],['tr_in','a|i|u','t5','train'],['_ite','k|t|b','t0','kite'],['monste_','r|n|s','t2','monster'],['no_ebook','t|p|b','o4','notebook']])),
 trace(toyNumbers,'Trace numbers'),
 task('spellBoard','Play the game','gamepad-2','RW'))
]})();
const letsPlayGames=friendGames.map((g,i)=>({...g,key:'toys-'+g.key,type:g.key,page:22+i*3,skills:['L','LR','LR','R'][i],sub:['Catch the toy','Race and describe','Toys and shapes','Spelling challenge'][i],rounds:[
 toyWords.map((x,j)=>['Which toy can you hear?',x,x,toyWords[(j+2)%10],toyWords[(j+7)%10]]),
 [['The opposite of long is …','short','big','old'],['Choose the correct word. ___ old car.','An','A','His'],['Which team is Ben on?','Red','Green','Blue'],['Who wins the race?','Misty','Ben','Thunder'],['Who helps with a spanner?','Thunder','Misty','Ben'],['Which word rhymes with ten?','pen','pan','pin']].map(([a,...b])=>[a,a,...b]),
 [['Which shape has three sides?','triangle','square','circle'],['Which shape is round?','circle','square','triangle'],['Which is the opposite of big?','small','long','old'],['Which toy is a red monster?','Dino','Nessie','Beep'],['Which toy is a blue car?','Beep','Star','Dino'],['How many pieces in a tangram?','seven','six','ten']].map(([a,...b])=>[a,a,...b]),
 [['Finish the word. k_te','i','o','a'],['Finish the word. pl_ne','a','o','u'],['Spell number 8.','eight','eigth','eigt'],['Spell number 3.','three','tree','thre'],['Finish the word. go-kar_','t','d','k'],['How many triangles in a tangram?','five','four','three']].map(([a,...b])=>[a,a,...b])
][i]}));

