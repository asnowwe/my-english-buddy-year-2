'use strict';
const ohRooms=['bathroom','bedroom','living room','hall','dining room','kitchen','stairs','cellar'];
const ohAnimals=['cat','spider','crocodiles','snake','lizard','tigers'];
const ohHomes=['living room','kitchen','bathroom','cellar','bedroom','garden'];
const ohScene=[
 ['There’s the old house. Let’s go in.','Go in? No way!'],['OK. Let me go in. Wait for me here.','Careful, Misty.'],
 ['The stairs to the cellar! How many are there?'],['It’s cold here. What’s this?'],['Yuck! Big spiders!'],['Wow! Big rats!'],
 ['There’s no problem. You can come in.','Misty, where are you?'],['Here I am.','Help!','Aagh!']
];
speechLines.push(...ohScene);
storyNotes.push('The friends spot an old house. Misty wants to go in.','Misty walks towards the house on her own.','Misty counts the steps to the cellar.','A black cat is on the cold stairs.','Misty sees spiders all around her.','Big rats run across the sacks.','Misty calls out. Her friends can hear her.','Misty appears behind her friends. They run away!');
const houseLessons=(()=>{
 const task=(kind,title,icon,skill,extra)=>({kind,title,icon,skill,...extra});
 const pg=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const q=(ask,opts,pic='',sound='',hint='')=>({ask,opts:opts.split('|'),pic,sound,hint});
 const quiz=(title,skill,lead,items)=>task('pick',title,skill[0]==='L'?'headphones':'circle-help',skill,{lead,items});
 const custom=(title,icon,skill,mode,d)=>task('home6',title,icon,skill,{mode,...d});
 const build=(title,phrases)=>task('build',title,'puzzle','RW',{phrases});
 const chant=(title,lines)=>task('chant',title,'music-2','LS',{lines});
 const tour=[5,2,7,1,6,4,0,3],animals=[4,2,5,3,0,1];
 const zoo=['A cat is in the living room.','A spider is in the kitchen.','Seven crocodiles are in the bathroom.','A snake is in the cellar.','A lizard is in the bedroom.','Lots of tigers are in the garden.'];
 const riddles=['Where do you have a bath?','Where do you sleep?','Where do you watch TV?','Where do you hang your coat?','Where do you eat dinner?','Where do you cook?','What do you climb?','Which room is under the house?'];
 const soundSets=[['hat','hen|ten|pen'],['help','hand|sand|and'],['house','horse|mouse|cat'],['hall','hot|pot|ball'],['hair','head|bed|chair'],['hippo','hat|fish|rat']];
 return [
 pg(70,'Inside the house','LSRW','Name eight parts of the house. Point, listen, clap and trace the room names.','Open each room together. Let pupils give a clue about what they can do there. Accept other places where their family eats or watches TV. The rhyme uses new words.',
  custom('Explore & find','house','LS','map',{order:tour,cues:tour.map(i=>ohRooms[i])}),
  chant('Tiptoe chant',['Peek in the kitchen. What can you see?','Two little cups and a pot of tea.','Tiptoe through the hall. Count to three.','Look on the stairs. A cat can see me!']),
  quiz('Which room?','LR','Use the picture and the clue. Say the name of the place.',[1,5,0,2,4,6,7,3].map(i=>q(riddles[i],[ohRooms[i],ohRooms[(i+2)%8],ohRooms[(i+5)%8]].join('|'),'oh-r'+i,riddles[i]))),
  task('trace','Room words','pencil','W',{words:ohRooms})),
 houseRoomsPages[0],
 pg(72,'Animals at home','LSRW','Listen for six animals, put the pictures in order and tell a partner where they are.','Give each group an animal. Ask them to stand up when they hear its name. The listening order and spoken verse are new. Use one finger for is and two for are.',
  custom('Listen & number','headphones','LS','animals',{order:animals,cues:animals.map(i=>zoo[i])}),
  quiz('Find my room','RS','Look at the animal picture. Finish the sentence and say it aloud.',[3,1,4,2,5,0].map(i=>q(zoo[i].replace(ohHomes[i],'___'),[ohHomes[i],ohHomes[(i+2)%6],ohHomes[(i+4)%6]].join('|'),'oh-a'+i,zoo[i]))),
  build('Build a sentence',['There is a cat in the living room.','There is a spider in the kitchen.','There are seven crocodiles in the bathroom.','There is a snake in the cellar.','There is a lizard in the bedroom.','There are tigers in the garden.']),
  chant('Move & echo',['Stretch like a cat. Curl up tight.','Creep like a spider, left and right.','Slither like a snake along the floor.','Roar like a tiger at the door!'])),
 houseRoomsPages[1],
 pg(74,'At the house','RLS','Read pictures 1 to 6. Order the story and practise looking after a friend.','Ask pupils to predict what is below the stairs. In real life, stay outside an unfamiliar building and ask a trusted adult. Model a kinder choice in pairs.',
  task('story','Read along','book-open','RL',{first:51,last:56}),
  quiz('Story clues','R','Point to the picture that shows the answer.',[
   q('Who wants to go in?','Misty|Whisper|Thunder','s51'),q('What does Misty ask her friends to do?','Wait outside|Run away|Open the door','s52'),q('Where do the stairs go?','To the cellar|To a shop|To the garden','s53'),q('How does it feel on the stairs?','Cold|Hot|Warm','s54'),q('How many spiders can you see?','Seven|Six|Three','s55'),q('What runs across the sacks?','Rats|Cats|Lizards','s56')]),
  task('week','Story order','list-ordered','R',{mode:'sequence',first:51,events:['The friends see a house.','Misty goes in alone.','She finds the stairs.','She sees a black cat.','She sees spiders.','She sees big rats.']}),
  task('say','Stay together','mic','LS',{lead:'Try a new ending. Ask for help and keep a friend safe.',items:[[0,'Wait for me here.'],[1,'Careful, Misty.'],[1,'Are you OK?'],[0,'I’m here.'],[1,'Let’s stay together.'],[0,'Let’s ask an adult.']],pics:['s52','s52','s57','s58','s51','p74']})),
 pg(75,'Here I am!','RLS','Read the ending, describe a picture with there is or there are, and listen for the first sound in hat.','Point to each speech bubble. Contrast a thought bubble with speech. Hold a hand in front of the mouth to feel the breath in /h/. Finish with Harry’s hall is full of hats.',
  task('story','The ending','book-open','RL',{first:57,last:58}),
  quiz('In the picture','RS','Choose the correct words. Say the whole sentence.',[
  q('___ an old house.','There’s|There are','s51'),q('___ three friends waiting.','There are|There’s','s52'),q('___ eight stairs.','There are|There’s','s53'),q('___ a black cat.','There’s|There are','s54'),q('___ seven spiders.','There are|There’s','s55'),q('___ lots of rats.','There are|There’s','s56')]),
  quiz('Who says it?','LR','Listen to the line. Follow the bubble to the speaker.',[[0,0,'Misty|Flash|Whisper'],[1,1,'Whisper|Misty|Thunder'],[4,0,'Misty|Flash|Thunder'],[6,0,'Misty|Thunder|Whisper'],[7,0,'Misty|Flash|Whisper'],[7,1,'Whisper|Thunder|Misty']].map(([i,j,o])=>q('Who says or thinks this?',o,'s'+(51+i),ohScene[i][j]))),
  quiz('The h sound','LS','Listen for /h/ at the start. Pick the word with the same first sound.',soundSets.map(([s,opts])=>q('Listen to “'+s+'”.',opts,'',s)))),
 ...houseCountPages,...houseHabitatPages,
 pg(81,'Quiz time','RLSW','Review house words, grammar, sounds, the story and habitats. Make a short report at the end.','Let each pupil answer the eight picture questions first. Revisit page 74 for the nine rats and page 72 for the lizard. Rehearse the report in pairs. Accept original sentences.',
  quiz('Picture quiz','R','Look carefully. Choose one answer for each question.',[
   q('Which room is this?','dining room|hall|cellar','oh-dine'),q('There ___ three bedrooms.','are|is|am','oh-little'),q('Where is the lizard on page 72?','bedroom|kitchen|hall','oh-a4'),q('How many cats are in this bag?','Four|Two|Three','oh-cats'),q('Who goes into the old house alone?','Misty|Whisper|Thunder','s52'),q('How many rats can you see?','Nine|Seven|Eight','s56','', 'Point to each nose. Look for the two rats in the middle.'),q('Which word starts with a different sound?','shoe|hat|help','oh-hats'),q('Where do you find coral?','ocean|jungle|mountains','ha6-6')]),
  custom('Fix the words','pencil','RW','spell',{words:['kitchen','cellar','stairs','spider','camel','penguin','desert','bedroom'],pics:['oh-r5','oh-r7','oh-r6','oh-a1','ha6-12','ha6-17','ha6-3','oh-r1'],gaps:[2,1,3,2,1,4,1,3]}),
  quiz('Ask & answer','LS','Listen to each question. Use the picture to find the answer. Say it again.',[
   q('Is there a cat?','Yes, there is.|No, there isn’t.','s54','Is there a cat?'),q('Are there any spiders?','Yes, there are.|No, there aren’t.','s55','Are there any spiders?'),q('Is there a frog in this bag?','No, there isn’t.|Yes, there is.','oh-cats','Is there a frog in this bag?'),q('How many cats are there?','Four|Three|Five','oh-cats','How many cats are there?'),q('Where do you find a camel?','In the desert|In the ocean|In the jungle','ha6-12','Where do you find a camel?'),q('Which animal lives in the jungle?','A tiger|A polar bear|A camel','ha6-2','Which animal lives in the jungle?')]),
  custom('My report','book-open','WS','report',{cues:['This is my house.','There is a cat in the living room.','There are tigers in the garden.','I like my house.']}))
 ]})();
const houseGames=friendGames.map((g,i)=>({...g,key:'house-'+g.key,type:g.key,page:70+i*3,skills:['L','LR','LR','R'][i],sub:['Catch a room','The mystery house','Count and find','Habitat hunt'][i],rounds:[
 [3,5,2,0,4,7,1,6].map(j=>['Which word can you hear?',ohRooms[j],ohRooms[j],ohRooms[(j+1)%8],ohRooms[(j+5)%8]]),
 [['How many cars are by the park?','four','two','six'],['Who goes inside the house?','Misty','Flash','Thunder'],['What is on the stairs?','a cat','a duck','a toy'],['Which room is below the stairs?','cellar','hall','kitchen'],['Who calls for help?','Whisper','Flash','Misty'],['Which word starts like hat?','hall','ball','cat']],
 [['How many cats are in picture A on page 76?','seven','five','two'],['Which word means 15?','fifteen','fifty','five'],['There ___ three bedrooms.','are','is','be'],['There ___ a kitchen.','is','are','am'],['Where do you find coral?','ocean','desert','jungle'],['What covers the ground in the desert picture?','sand','snow','ice']],
 [['Which animal lives in the desert?','camel','penguin','shark'],['Which animal lives in the ocean?','shark','parrot','tiger'],['Which animal lives in the Arctic?','polar bear','camel','parrot'],['Where can you find a tiger?','jungle','ocean','polar region'],['Is there a garden? Yes, there ___.','is','are','do'],['How many windows ___ there?','are','is','do']]
 ][i].map(row=>i?[row[0],row[0].replace('___','...'),...row.slice(1)]:row)}));

