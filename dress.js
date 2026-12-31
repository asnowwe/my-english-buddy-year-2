'use strict';
ICONS.shirt='<path d="M8 3a4 4 0 0 0 8 0l6 3-2 6-3-1v10H7V11l-3 1-2-6z"/>';
const gdWords=['jeans','sweater','jacket','skirt','shorts','cap','shoes','socks','T-shirt','trousers'];
const gdLooks=['a brown cap','a red T-shirt','a blue jacket','grey trousers','black socks','red shoes','a green jacket','a yellow T-shirt','a pink cap','black trousers','purple socks','yellow shoes','a grey cap','a blue T-shirt','a brown jacket','blue trousers','red socks','green shoes'];
const gdLines=['This hat is pink.','These shoes are red.','This jacket is blue.','This T-shirt is yellow.','This sweater is purple.','These shorts are red.','This jacket is green.','These shoes are pink.'];
const gdScene=[
 ['My cap isn’t here.','Oh no!'],['Look! Gary’s wearing my cap.','Are you sure?','Maybe Gary has got the same cap.'],
 ['Stop! That’s my cap, Gary.','No, it’s my cap.'],['Get my cap, please.','No problem.'],['Hey!'],['Thanks.'],
 ['Oh no! That’s my cap!'],['I’m very sorry, Gary.','It’s OK.']
];
speechLines.push(...gdScene);
storyNotes.push('It is Favourite Clothes Day. Whisper looks for his cap.','Whisper sees Gary in a blue cap. His friends are not sure whose cap it is.','Gary says the cap is his.','Whisper asks a bird to help him.','The bird flies off with Gary’s cap.','Whisper thanks the bird.','Whisper finds his own cap under a chair.','He gives Gary his cap back and says sorry.');
const dressLessons=(()=>{
 const task=(kind,title,icon,skill,extra)=>({kind,title,icon,skill,...extra});
 const pg=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const q=(ask,opts,pic='',sound='',hint='')=>({ask,opts:opts.split('|'),pic,sound,hint});
 const quiz=(title,skill,lead,items)=>task('pick',title,skill[0]==='L'?'headphones':'circle-help',skill,{lead,items});
 const custom=(title,icon,skill,mode,d)=>task('dress7',title,icon,skill,{mode,...d});
 const build=(title,phrases)=>task('build',title,'puzzle','RW',{phrases});
 const chant=(title,lines)=>task('chant',title,'music-2','LS',{lines});
 const tour=[5,8,0,7,3,6,2,9,4,1],colour=[3,6,1,4,2,7,5,0],model=[8,7,6,9,10,5];
 const spoken=[['socks','sun|shoes|hat'],['six','skirt|sheep|fish'],['spiders','snake|shop|cap'],['stop','school|top|chop'],['sandwiches','sweater|jam|hand'],['stairs','sand|shirt|hat']];
 return [
 pg(82,'Clothes','LSRW','Name ten items of clothing. Follow the clues, clap a short rhyme and trace each word.','Start with two items. Say a word and let pupils point. Add two more each time. Draw attention to the capital T and the hyphen in T-shirt.',
  custom('Open the wardrobe','shirt','LS','closet',{order:tour,cues:tour.map(i=>'Find the '+gdWords[i]+'.')}),
  chant('Ready to go',['Tap your cap. One, two, three!','Shake your jacket. Look at me!','Wiggle your toes in socks of blue.','Tie your shoes. I’m ready. Are you?']),
  quiz('Name the clothes','RS','Look at each picture. Choose the word and say it aloud.',[7,0,8,3,2,6,9,1,5,4].map(i=>q('What can you see?',[gdWords[i],gdWords[(i+3)%10],gdWords[(i+6)%10]].join('|'),'gd-v'+i))),
  task('trace','Trace the clothes','pencil','W',{words:gdWords})),
 garmentPages[0],
 pg(84,'Cats and colours','LSRW','Clap a rhyme about two cats. Match the colours and say a sentence with this or these.','Point to one hat, then to a pair of shoes. Model “This hat is pink” and “These shoes are red”. Ask pairs to swap roles. Use the new spoken verse for rhythm practice.',
  chant('Catch that hat!',['Two little cats on a washing day.','A pink hat blows away, away!','Red shoes run across the grass.','Catch that hat as it flies past!']),
  custom('Find the colours','headphones','LS','colour',{order:colour,cues:colour.map(i=>gdLines[i])}),
  quiz('This or these?','RS','Choose a word. Say the whole sentence.',[1,0,6,5,4,7,3,2].map(i=>q(gdLines[i].replace(/^\w+/,'___'),gdLines[i].startsWith('These')?'These|This':'This|These','gd-c'+i))),
  build('Colour sentences',[0,1,2,3,5,6].map(i=>gdLines[i]))),
 garmentPages[1],
 pg(86,'The cap','RLS','Follow pictures 1 to 6. Retell what happened and practise asking before taking something.','Pause after picture 3. Ask whose cap it might be. Have pupils point to evidence before they answer. In the role-play, two friends try a kinder way to solve a mix-up.',
  task('story','Read along','book-open','RL',{first:59,last:64}),
  quiz('Story clues','R','Choose the answer. Show a friend the clue in the picture.',[
   q('What is Whisper looking for?','A cap|A coat|A bag','s59'),q('Who is wearing a blue cap?','Gary|Flash|Misty','s60'),q('What does Gary say?','It’s my cap.|It’s my bag.|It’s my coat.','s61'),q('Who does Whisper ask for help?','A bird|A cat|A dog','s62'),q('How does the bird carry the cap?','In its beak|On its back|On its head','s63'),q('What does Whisper say to the bird?','Thanks.|I’m sorry.|Stop!','s64')]),
  task('week','Story order','list-ordered','R',{mode:'sequence',first:59,events:['Whisper cannot find his cap.','He sees Gary in a blue cap.','Gary says the cap is his.','Whisper asks a bird for help.','The bird takes the cap.','Whisper thanks the bird.']}),
  task('say','Ask first','mic','LS',{lead:'Try a new scene. Whisper picks up a friend’s cap by mistake.',items:[[1,'Is this your cap?'],[0,'Yes, it is.'],[1,'I’m sorry.'],[0,'It’s OK.'],[1,'Here you are.'],[0,'Thank you.']],pics:['gd-v5','gd-v5','gd-v5','gd-v5','gd-v5','gd-v5']})),
 pg(87,'Saying sorry','RLS','Read the ending. Match speech to a picture and listen for the first sound in six.','Point to both caps in picture 7. Ask how Gary feels before and after the apology. Hold the /s/ in socks. Round the lips for the first sound in shoes and compare.',
  task('story','The ending','book-open','RL',{first:65,last:66}),
  quiz('What can I say?','RS','Read the clue. Choose the words that fit. Say them to a partner.',[
   q('My ball is in the tree. I need help.','Can you get my ball?|I like my cap.','gd-ball'),q('I see my cap under the chair.','That’s my cap!|It’s in a tree.','s65'),q('I took your cap by mistake.','I’m sorry.|It’s my turn.','s66'),q('My friend says sorry.','It’s OK.|Go away!','s66'),q('A friend helps me.','Thank you.|Stop!','s64'),q('I find a cap. I want to check.','Is this your cap?|Give it to me!','gd-v5')]),
  quiz('Who says it?','LR','Listen and follow the speech bubble. Choose the speaker.',[[2,0,'Whisper|Gary|Misty'],[2,1,'Gary|Flash|Whisper'],[3,1,'The bird|Whisper|Gary'],[5,0,'Whisper|Gary|The bird'],[7,0,'Whisper|Flash|Gary'],[7,1,'Gary|Whisper|Misty']].map(([i,j,o])=>q('Who says this?',o,'s'+(59+i),gdScene[i][j]))),
  quiz('The s sound','LS','Listen for /s/ at the start. Pick the word with the same first sound.',spoken.map(([s,opts])=>q('Listen to “'+s+'”.',opts,'',s)))),
 ...outfitPages,...textilePages,
 pg(93,'The dressing game','LSRW','Play a clothes trail. Spell the words, ask a friend about clothes and choose a complete outfit.','Use the colours on the clothes, not the backgrounds. On the trail, each spin moves one to three spaces. Read the final outfit to a partner. Invite a second outfit with different colours.',
  custom('Clothes trail','gamepad-2','LS','trail',{cues:gdLooks}),
  task('home6','Missing letters','pencil','RW',{mode:'spell',words:gdWords,pics:gdWords.map((w,i)=>'gd-v'+i),gaps:[2,3,3,2,3,1,2,2,4,4]}),
  quiz('Ask a friend','RS','Choose the missing word. Ask a friend and listen to the answer.',[8,5,10,6,9,7].map(i=>q('Do you like ___ '+gdLooks[i].split(' ').at(-1)+'?',i===5||i===10||i===9?'these|this':'this|these','gd-b'+i))),
  custom('My outfit','swatch-book','WS','model',{order:model,cues:model.map(i=>'I’m wearing '+gdLooks[i]+'.')}))
 ]})();
const dressGames=friendGames.map((g,i)=>({...g,key:'dress-'+g.key,type:g.key,page:82+i*3,skills:['L','LR','LR','R'][i],sub:['Catch the clothes','The missing cap','Who am I?','Material match'][i],rounds:[
 [8,0,4,5,1,7,3,2,6,9].map(j=>['Which word can you hear?',gdWords[j],gdWords[j],gdWords[(j+1)%10],gdWords[(j+5)%10]]),
 [['Is she wearing a hat? Yes, she ___.','is','are','am'],['Who can’t find his cap?','Whisper','Gary','Flash'],['What colour is the cap?','blue','red','pink'],['Who takes the cap from Gary?','a bird','a dog','a cat'],['Where is Whisper’s own cap?','under a chair','in a box','on a bed'],['Which word starts like six?','socks','shoes','hat']],
 [['Who is wearing a yellow cap on page 88?','Amy','Naomi','James'],['Who is wearing a green hat?','Hannah','Oscar','David'],['Who is riding a bike?','Tom','Emma','Kylie'],['Who is eating an apple?','Kylie','Fred','Tom'],['Who is playing the piano?','Emma','Kylie','Fred'],['What is Fred playing?','football','tennis','hockey']],
 [['Where does cotton come from?','plants','cows','sheep'],['What can we get from sheep?','wool','cotton','silk'],['Which material is strong?','leather','paper','ice'],['Which material keeps us warm?','wool','ice','glass'],['Where does the fly land at the end?','on his nose','on his jeans','on his cap'],['Do you like ___ shoes?','these','this','a']]
 ][i].map(row=>i?[row[0],row[0].replace('___','...'),...row.slice(1)]:row)}));
