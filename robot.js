'use strict';
ICONS.robot='<rect x="4" y="7" width="16" height="14" rx="4"/><path d="M12 7V3h-2M2 12v4M22 12v4M9 12v1M15 12v1M9 17h6"/>';
const rbBody=['head','arm','fingers','hand','knee','leg','toes','foot'];
const rbAnimals=['Larry Lizard','Bella Bird','Dan Dolphin','Kate Kangaroo','Lucy Ladybird','Charlie Cheetah'];
const rbActions=['dance','sing','swim','jump up high','crawl and fly','run fast'];
const rbStory=[
 ['Give me the right leg and the left arm.','Here’s the right leg.','Here’s the left arm.'],
 ['And now the head, please.','Here’s the head.'],
 ['Batteries! We haven’t got batteries.','No problem.'],['Here you are.','Thank you.'],
 ['Robot, can you speak?','Nac I sey.'],['We’ve got a problem.','It can’t speak.','Let me try something.'],
 ['What are you doing?','Robot, can you speak now?','Yes, I can.'],['Thank you, Misty.','Well done, Misty.']
];
speechLines.push(...rbStory);
storyNotes.push('The friends put the robot together. Thunder asks for two parts.','Whisper passes the head to Thunder.','The friends need batteries. Flash goes to get some.','Flash gives the batteries to Thunder.','The robot says something strange. Listen carefully.','Misty has an idea.','Misty changes something. The robot can speak now!','The friends thank Misty. They solved the problem together.');
const robotLessons=(()=>{
 const task=(kind,title,icon,skill,extra)=>({kind,title,icon,skill,...extra});
 const pg=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const q=(ask,opts,pic='',sound='',hint='')=>({ask,opts:opts.split('|'),pic,sound,hint});
 const quiz=(title,skill,lead,items)=>task('pick',title,skill.startsWith('L')?'headphones':'circle-help',skill,{lead,items});
 const custom=(title,icon,skill,mode,d)=>task('robot8',title,icon,skill,{mode,...d});
 const chant=(title,lines)=>task('chant',title,'music-2','LS',{lines});
 const bodyOrder=[3,0,6,4,2,7,1,5],animals=[1,2,3,5,0,4],pronoun=k=>[1,3,4].includes(k)?'She':'He';
 const phonics=[['go','goat|coat|toe'],['green','grass|tree|red'],['garden','gate|cake|cat'],['girl','game|name|jam'],['go-kart','guitar|car|kite'],['gorilla','grapes|crab|orange']];
 const own=rbBody.map((s,k)=>([2,6].includes(k)?'These are my ':'This is my ')+s+'.');
 return [
 pg(94,'The body','LSRW','Point to eight body parts. Listen to a robot rhyme and trace each new word.','Start with head and hand. Model each action slowly. Pupils can point to the robot instead of moving. Contrast one foot with two feet, and one finger with five fingers.',
  custom('Meet the robot','robot','LS','point',{order:bodyOrder,cues:bodyOrder.map(i=>'Find the '+rbBody[i]+'.')}),
  chant('Wake up, robot!',['Wake up, robot! Nod your head.','Wave one hand. The light turns red.','Bend your knees and count to four.','Tap one foot upon the floor.']),
  quiz('Name the part','RS','Follow the red question mark to the yellow part. Say the whole sentence.',[4,2,3,1,7,0,5,6].map(i=>q(own[i].replace(rbBody[i],'___'),[rbBody[i],rbBody[(i+3)%8],rbBody[(i+5)%8]].join('|'),'rb-part'+i,own[i]))),
  task('trace','Body words','pencil','W',{words:rbBody})),
 ablePages[0],
 pg(96,'Animal actions','LSRW','Listen for clues, find six animals and describe what each one can do.','Look at all six portraits. Mime the special action of each character before the listening round. Use the new four-line rhyme. In this activity the lizard dances and the ladybird can crawl and fly.',
  custom('Who am I?','headphones','LS','animals',{order:animals,cues:animals.map(i=>'I can '+rbActions[i]+'.')}),
  chant('By the sea',['A little bird sings in a tree.','A dolphin splashes in the sea.','A spotted cat runs past my shoe.','Who can hop? A kangaroo!']),
  quiz('What can I do?','RS','Choose this character’s action from the listening game. Read the full line.',[3,0,5,1,4,2].map(i=>q(rbAnimals[i]+' can ___.',[i,(i+1)%6,(i+3)%6].map(k=>rbActions[k]).join('|'),'rb-a'+i,pronoun(i)+' can '+rbActions[i]+'.'))),
  task('build','He or she?','puzzle','RW',{phrases:animals.map(i=>pronoun(i)+' can '+rbActions[i]+'.'),pics:animals.map(i=>'rb-a'+i)})),
 ablePages[1],
 pg(98,'The problem','RLS','Read pictures 1 to 6, retell the story and practise helping a teammate.','Follow each speech bubble. Pause at picture 5. The robot is speaking backwards. Let pupils predict the problem. Act out a second conversation using paper body parts as props.',
  task('story','Read along','book-open','RL',{first:67,last:72}),
  quiz('Story clues','R','Look at the picture and read the speech bubbles. Choose the answer.',[
   q('Which leg does Thunder ask for?','The right leg|The left leg|Both legs','s67'),q('What part comes next?','The head|The foot|The hand','s68'),q('What is missing?','Batteries|Shoes|A box','s69'),q('Who brings the batteries?','Flash|Misty|Whisper','s70'),q('What does Thunder ask the robot to do?','Speak|Dance|Run','s71'),q('Who wants to try something?','Misty|Flash|Thunder','s72')]),
  task('week','Story order','list-ordered','R',{mode:'sequence',first:67,events:['Thunder asks for a leg and an arm.','Whisper gives him the head.','They need batteries.','Flash brings the batteries.','The robot speaks backwards.','Misty has an idea.']}),
  task('say','Team talk','mic','LS',{lead:'Pretend to build a robot together. Say each line and swap roles.',items:[[1,'Can I help?'],[3,'Yes, please.'],[1,'Here’s the right leg.'],[3,'Thank you.'],[1,'Here’s the head.'],[3,'We did it!']],pics:['s67','s67','s67','s68','s68','s74']})),
 pg(99,'Robot talk','RLSW','Read the ending. Solve five backwards words and practise the first sound in go.','After reading, follow the letters in koob from right to left. Apply the same idea to the robot’s strange reply in picture 5. Compare /g/ in goat with /k/ in cat.',
  task('story','The ending','book-open','RL',{first:73,last:74}),
  custom('Backwards words','repeat-2','RW','reverse',{words:['book','arms','foot','bike','swim'],cues:['book','arms','foot','bike','swim','Yes, I can.']}),
  quiz('Who says it?','LR','Listen. Use the speech bubble to find the speaker.',[[0,0,'Thunder|Whisper|Misty'],[1,1,'Whisper|Misty|Flash'],[2,1,'Flash|Whisper|Thunder'],[4,0,'Thunder|The robot|Misty'],[5,2,'Misty|Flash|Whisper'],[6,2,'The robot|Misty|Thunder']].map(([i,j,opts])=>q('Who says this?',opts,'s'+(67+i),rbStory[i][j]))),
  quiz('The g sound','LS','Listen for /g/ at the start. Choose a word with the same first sound.',phonics.map(([w,opts])=>q('Listen to “'+w+'”.',opts,'',w)))),
 creaturePages[0],creaturePages[1],...skeletonPages,creaturePages[2],
 pg(105,'Our body','RLSW','Plan and make a labelled poster, present it to a partner and play a memory game.','Model a title, a picture and a label. The finished robot poster can be saved. For the memory game, give pupils time to study the two children on the book poster. Let them look again if needed.',
  custom('Plan the poster','list-ordered','R','steps',{steps:['Write the title “Our body”.','Find pictures of body parts.','Cut out the pictures.','Stick them on the poster.','Label the parts and share.']}),
  custom('Make a poster','palette','RW','poster',{words:rbBody}),
  custom('Show and tell','mic','LS','talk',{cues:own}),
  custom('Memory game','eye','RS','memory',{items:[
   q('How many children are on the poster?','Two|Three|Four'),q('Who is on the left?','The boy|The girl'),q('What shape is on the boy’s T-shirt?','A circle|A square|A triangle'),q('What is the girl wearing?','A skirt|Shorts|Jeans'),q('How many plaits has the girl got?','Two|One|Three'),q('Where are the girl’s hands?','On her hips|On her head|On her knees'),q('Which word comes after Our?','Body|School|Robot'),q('Whose arms are pointing up?','The boy’s|The girl’s')]}))
 ]})();
const robotGames=friendGames.map((g,i)=>({...g,key:'robot-'+g.key,type:g.key,page:94+i*3,skills:['L','LR','R','R'][i],sub:['Find a body part','Robot repair','Funny animals','Bones and body'][i],rounds:[
 [4,1,2,0,5,3,7,6].map(j=>['Which part can you hear?','Find the '+rbBody[j]+'.',rbBody[j],rbBody[(j+1)%8],rbBody[(j+5)%8]]),
 [['Can you dance? Yes, I ___.','can','do','am'],['What does Flash bring?','batteries','shoes','a bag'],['Who helps the robot speak?','Misty','Flash','Whisper'],['What is “koob” backwards?','book','boot','ball'],['What is “toof” backwards?','foot','food','toes'],['Which word starts like go?','game','cat','jump']],
 [['Can Patch swim in our listening game?','yes','no','not told'],['What can the Octo do?','dance','drive','sing'],['How many legs has the Klump got?','six','five','two'],['How many feet has the Dook got?','ten','five','two'],['Which animal has four wings?','Zak','Dook','Octo'],['Which animal has a long neck?','giraffe','frog','rat']],
 [['Which part is between your shoulder and hand?','arm','foot','head'],['How many main bones are in one arm?','three','two','one'],['What is a skeleton made of?','bones','wool','paper'],['Where are your toes?','on your feet','on your hands','on your head'],['One foot, two ___.','feet','foot','foots'],['A robot pet with a beak and wings is a ___.','bird','cat','dog']]
 ][i].map(row=>i?[row[0],row[0].replace('___','...'),...row.slice(1)]:row)}));
