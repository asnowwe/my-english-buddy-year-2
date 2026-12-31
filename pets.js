
'use strict';
const petWords=['elephant','rat','lizard','frog','spider','duck','dog','cat'];
const wildlife=['snake','crocodile','butterfly','tiger','giraffe'];
const littleDogSteps=['Listen.','Go to the door.','Open the door.','There’s a little dog under a tree.','He’s cold. Pick him up.','Hug the little dog.'];
const dogScenes=['action4','action3','action1','action5','action0','action2'];
const spiderLines=[
 ['Oh no. I don’t like spiders.','Come back, he’s beautiful. Look!'],['Touch him, Misty.','Wow!'],
 ['Look, he’s under the table.'],['He’s clever.','He’s amazing!'],['I like spiders.','They’re great.'],
 ['They like spiders! I’ve got an idea.','What?'],['My brothers and sisters are in the tree!'],['Oh no!','Aagh!']
];
speechLines.push(...spiderLines);
storyNotes.push('Whisper shows his friends a spider. Flash steps back.','Misty takes a closer look.','The friends watch the spider under the table.','The spider makes a web. The friends are amazed.','Misty and Flash change their minds.','Whisper listens to the spider. What is his idea?','The spider calls his brothers and sisters.','The friends see lots of spiders. They hide behind Whisper!');
const petLessons=(()=>{
 const task=(kind,title,icon,skill,extra={})=>({kind,title,icon,skill,...extra});
 const page=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const q=(ask,answers,pic='',sound='',hint='')=>({ask,opts:answers.split('|'),pic,sound,hint});
 const quiz=(title,skills,lead,items)=>task('pick',title,skills[0]==='L'?'headphones':'circle-help',skills,{lead,items});
 const say=(title,lead,lines,pics=[])=>task('say',title,'mic','LS',{lead,items:lines.map((x,i)=>Array.isArray(x)?x:[i%2,x]),pics});
 const trace=(words,title='Trace words')=>task('trace',title,'pencil','W',{words});
 const put=(phrases,title='Build a sentence')=>task('build',title,'puzzle','RW',{phrases});
 const sort=(title,lead,pics,audio,order,words=[],captions=[])=>task('toyListen',title,'headphones',words.length?'LS':'L',{lead,pics,audio,order,words,captions});
 const pet=(title,icon,skill,mode,extra)=>task('pet',title,icon,skill,{mode,...extra});
 const pref=['I like dogs.','I don’t like cats.','I like lizards.','I like spiders.','I like frogs.','I don’t like rats.','I like ducks.','I don’t like spiders.'];
 const prize=['Third prize goes to the dog.','Sixth prize goes to the spider.','Fourth prize goes to the rat.','Second prize goes to the duck.','Fifth prize goes to the lizard.','First prize goes to the cat.'];
 const homes=['logs','trees','leaves','tall grass'];
 const lairs=['Tigers hide in tall grass.','Lizards hide on leaves.','Birds hide in trees.','Some spiders hide under logs.'];
 return [
 page(34,'At the pet show','LSRW','Meet eight animals. Say each name, follow a rhyme and complete the spellings.','Let pupils point to each animal in the book, then try without the printed words. Invite a mime for each animal. Talk about seeing wild animals from a safe distance.',
  sort('Listen & find','Tap each animal. Listen and say the word.',petWords.map(w=>'pet-'+w),petWords,[6,3,0,5,7,2,1,4],petWords),
  task('chant','Pet show chant','music-2','LS',{lines:['At the show, what can you see?','A cat and a dog run up to me.','A little green frog jumps up high.','A duck flaps its wings. Wave goodbye!']}),
  quiz('Missing letters','LR','Say the word. Choose the missing letter.',[['ele_hant','p|f|t'],['r_t','a|e|o'],['li_ard','z|s|t'],['fr_g','o|a|u'],['sp_der','i|a|e'],['du_k','c|g|t'],['d_g','o|a|i'],['ca_','t|p|d']].map(([w,o],i)=>q(w,o,'pet-'+petWords[i],petWords[i]))),
  trace(petWords,'Trace animals')),
 ...positionLessons,
 page(37,'I like cats!','LSRW','Understand likes and dislikes. Give your opinion and ask a friend for theirs.','Practise like with a smile and don’t like with a small head shake. In the first four clues, the spider is speaking. Two new speakers share the other four opinions. Model a polite response when opinions differ.',
  quiz('Listen for likes','LS','Tap Listen. Does the speaker like this animal?',pref.map((line,i)=>q('Like or don’t like?',line.includes('don’t')?'Don’t like|Like':'Like|Don’t like','pet-'+['dog','cat','lizard','spider','frog','rat','duck','spider'][i],line))),
  pet('My choices','heart','LS','opinions',{words:petWords}),
  say('Ask a friend','Read the two parts. Swap animals and ask a friend.',[[0,'I like cats.'],[0,'What about you?'],[1,'I like cats too.'],[1,'I like spiders.'],[1,'What about you?'],[0,'I don’t like spiders.'],[0,'I like dogs.'],[0,'What about you?'],[1,'I like dogs too.']],['cat','cat','cat','spider','spider','spider','dog','dog','dog'].map(s=>'pet-'+s)),
  put(['I like dogs.','I don’t like cats.','I like lizards.','I like cats too.','What about you?','I don’t like spiders.'])),
 page(38,'The spider','RLSW','Follow the first six story pictures. Notice how the friends feel and what the spider can do.','Read with voices for the characters. Pause at the web. Ask what changes the children’s minds. Use a picture or a toy for role play. Leave real spiders alone.',
  task('story','Read along','book-open','RL',{first:27,last:32}),
  quiz('Story clues','R','Use the pictures to help you.',[
   q('Who shows the spider?','Whisper|Thunder|Misty','s27'),q('Who takes a closer look?','Misty|Tabby|Ben','s28'),
   q('Where is the spider now?','Under the table|On the bag|In the desk','s29'),q('What does he make?','A web|A desk|A kite','s30'),
   q('What does Misty like now?','Spiders|Rats|Ducks','s31'),q('Who has an idea?','The spider|Thunder|Misty','s32')]),
  quiz('Being brave','RS','Choose a safe, kind action. Explain it to a friend.',[
   q('You feel scared. What can you say?','I need help.|Go away!|You’re silly!'),q('Your friend is afraid.','Give them time.|Laugh.|Push them.'),
   q('You see a spider.','Look from far away.|Pick it up.|Pull its legs.'),q('You see a web.','Leave it alone.|Break it.|Shake it.'),
   q('Your friend tries again.','Well done!|Stop trying!|That’s silly!')]),
  put(['I don’t like spiders.','He’s clever.','He’s amazing!','I like spiders.','They’re great.'],'Story sentences')),
 page(39,'A big surprise','RLSW','Finish the story, match the speakers and hear the short i in Tim and Kim.','Check each answer by pointing to a story picture. Contrast the short vowel in sit with the long sound in kite. Let pupils tap once for every short i they hear.',
  task('story','The ending','book-open','RL',{first:33,last:34}),
  quiz('Yes or no?','R','Check each idea against the story.',[
   q('At first, Flash likes the spider.','No|Yes','s27'),q('The spider is under the table.','Yes|No','s29'),q('The friends think he is clever.','Yes|No','s30'),q('The spider has no family.','No|Yes','s33'),q('His family is in the tree.','Yes|No','s33'),q('The children all look happy at the end.','No|Yes','s34')]),
  quiz('Who says it?','LR','Listen to the line. Choose the speaker.',[
   q('“Touch him, Misty.”','Whisper|Misty|Thunder','s28','Touch him, Misty.'),q('“Wow!”','Misty|Whisper|The spider','s28','Wow!'),q('“He’s amazing!”','Thunder|Whisper|Misty','s30','He’s amazing!'),q('“I like spiders.”','Misty|Thunder|The spider','s31','I like spiders.'),q('“My brothers and sisters are in the tree!”','The spider|Flash|Whisper','s33','My brothers and sisters are in the tree!')]),
  quiz('Short i','LS','Find the short i sound in Tim. Listen and repeat.',['Tim|team|time','Kim|came|comb','him|home|ham','sit|seat|sat','six|socks|sax','fish|face|flash','big|bag|bug','pin|pen|pine'].map((s,i)=>q('Which word has a short i?',s,i<2?'timkim':'',s.split('|')[0])))),
 page(40,'Pet show posters','RLSW','Read a pet show poster, listen for prize winners and write about your favourites.','Check the five animals on the printed poster first. In the second activity, explain first to sixth using fingers. These are fresh practice results. Encourage original choices when writing.',
  pet('Read the poster','book-open','R','poster'),
  sort('Prize time','Listen to the results. Tap the winner of each prize.',['dog','spider','rat','duck','lizard','cat'].map(w=>'pet-'+w),prize,[5,3,0,2,4,1]),
  put(['I like cats.','I like ducks.','I like dogs too.','I don’t like rats.','I don’t like spiders.'],'Write in order'),
  pet('My pet card','pencil-line','WS','card')),
 parkPage,
 page(42,'Camouflage','LSR','Name five wild animals. Spot hidden animals and explain how their colours help them hide.','Point to each photo before asking for a colour. In the four close-ups, follow the outline or look for the eyes. Give pupils time to explain why matching colours make an animal hard to spot.',
  sort('Look & listen','Tap five animals. Listen and repeat their names.',wildlife.map((w,i)=>'wild'+i),wildlife,[3,0,4,1,2],wildlife),
  say('What colour?','Look at each photograph. Ask and answer. Swap roles.', ['What colour is the snake?','It’s green and black.','What colour is the tiger?','It’s orange, white and black.','What colour is the giraffe?','It’s brown and yellow.','What can you see?','I can see a butterfly.'],[0,0,3,3,4,4,2,2].map(i=>'wild'+i)),
  pet('Find the animal','eye','RS','spot'),
  quiz('Why is it hard?','RS','Look at the animal and the place. Complete the idea.',[
   q('The crocodile looks like the green ___.','water|sky|flower','hide0'),q('The pale spider is on a pale ___.','stone|flower|leaf','hide1'),q('The frog is brown. So is the ___.','leaf|water|sky','hide2'),q('The animal’s skin looks like ___.','sand|grass|snow','hide3'),q('Which colour helps a frog hide on green leaves?','Green|Red|Blue'),q('Why is the frog hard to see?','Its colours match.|It is loud.|It can jump.','hide2')])),
 page(43,'Where do they hide?','LSRW','Match animals to hiding places and design a camouflage picture for a friend.','Name the four places. Match one place to each animal in this activity. Other answers are possible in nature. In pairs, take turns to hide butterflies, count them and explain which colour is hardest to see.',
  sort('Hiding places','Tap each place, then match the words you hear.',homes.map((v,i)=>'habitat'+i),homes,[1,3,0,2],homes),
  quiz('Match the animal','LR','Listen to the clue. Choose the hiding place.',lairs.map((s,i)=>q(['Tigers hide in …','Lizards hide on …','Birds hide in …','Some spiders hide under …'][i],['tall grass|trees|logs','leaves|sand|water','trees|bags|desks','logs|flowers|clouds'][i],'pet-'+['tiger','lizard','bird','spider'][i],s))),
  ...parkArtTasks),
 page(44,'The little dog','LSRW','Listen and act out a six-step story. Put the pictures and sentences in order. Give a new clue to a partner.','Mime the actions with a toy dog. In real life, tell an adult about an unfamiliar animal and keep your distance. Let pupils take turns directing a friend with a classroom object.',
  pet('Act it out','clapperboard','LS','mime',{lines:littleDogSteps,pics:dogScenes}),
  sort('Picture order','Listen to each step. Tap the matching picture.',Array.from({length:6},(_,i)=>'action'+i),[4,2,5,1,0,3].map(i=>littleDogSteps[i]),[4,3,1,5,0,2]),
  pet('Story order','list-ordered','R','order',{lines:littleDogSteps,pics:dogScenes}),
  pet('Your turn','users-round','LS','mime',{lines:['The spider is under the book.','The frog is in the bag.','The lizard is on the bag.','The cat is under the desk.','The rat is on the book.','The spider is in the pencil case.'],pics:['pos5','pos9','pos1','pos10','pos3','pos4'],partner:true})),
 page(45,'Quiz time','RLSW','Review eight unit questions. Listen for animal names, check sounds and write tricky words.','Ask children to try the whole quiz before checking the book. For question 4, count the ducks in the picture on page 36. In the sound game, focus on the vowel, not the first letter.',
  quiz('Unit quiz','R','Read each question. Look for a picture clue.',[
   q('This is …','a lizard|a spider|a frog','final0'),q('The cat is ___ the bag.','in|on|under','final1'),q('The girl says, “I ___ rats.”','don’t like|like','final2'),
   q('How many ducks are on page 36?','eight|seven|nine','pos-ducks'),q('Whisper’s pet is …','a spider|a rat|a frog','final4'),q('Which word has a different vowel sound?','spider|Tim|him'),q('This is …','a log|a leaf|grass','final6'),q('The tiger is …','orange, white and black|red, yellow and brown|green and white','final7')]),
  quiz('Animal names','LS','Listen to the animal name. Find the word.',petWords.map((w,i)=>q('What word can you hear?',[w,petWords[(i+3)%8],petWords[(i+6)%8]].join('|'),'',w)).reverse()),
  quiz('Sound pairs','LS','Listen. Choose the word with the same vowel sound.',[['Tim','him|like|cat'],['kite','bike|sit|pen'],['fish','six|frog|duck'],['like','kite|pin|dog'],['big','sit|bag|duck'],['bike','like|log|rat']].map(([w,s])=>q('Listen to “'+w+'”.',s,'',w))),
  trace(['lizard','spider','elephant','under','frog','tiger','leaves','grass'],'Trace & review'))
 ]})();
const petGames=friendGames.map((g,i)=>({...g,key:'pets-'+g.key,type:g.key,page:34+i*3,skills:['L','LR','LR','R'][i],sub:['Catch an animal','Meet the spider','Hidden animals','Pet show challenge'][i],rounds:[
 petWords.map((x,j)=>['Which word can you hear?',x,x,petWords[(j+3)%8],petWords[(j+6)%8]]),
 [['Misty says, “I ___ spiders.”','like','likes','liking'],['Whose pet is the spider?','Whisper’s','Misty’s','Ben’s'],['The spider makes a …','web','hat','bag'],['Where is his family?','In a tree','In a bag','In a desk'],['Which word rhymes with Tim?','Kim','Tom','cat'],['Say it correctly. I ___ like rats.','don’t','doesn’t','am']].map(([a,...b])=>[a,a,...b]),
 [['Who wins first prize in our show?','cat','dog','rat'],['Where is the duck in our park?','in the pond','on the ball','in the bag'],['The cat is ___ the tree in our park.','under','in','on'],['Which animal is on a brown leaf?','frog','tiger','snake'],['What colour is the water in photo 1?','green','red','blue'],['Which animal is on the ball?','spider','cat','lizard']].map(([a,...b])=>[a,a,...b]),
 [['Finish the word. li_ard','z','s','t'],['Tigers hide in tall …','grass','water','trees'],['What is under the snowy tree?','a dog','a cat','a spider'],['What comes first in the story?','Listen.','Hug him.','Open it.'],['Pick the short i word.','fish','kite','snake'],['How many ducks are on page 36?','eight','seven','nine']].map(([a,...b])=>[a,a,...b])
][i]}));

