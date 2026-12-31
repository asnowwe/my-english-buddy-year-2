'use strict';
ICONS.beach='<path d="M2 12a10 10 0 0 1 19.7-2.4L2 12Zm10-1-1.3-8.8M6 11.5Q6 5 10.7 2.2 16 4 17.6 10M12 11l1.2 8.6M3 21q5-2 10-1t8 0"/>';
const bcPanels=[
 ['A race?','Yes! Let’s go.'],
 ['Bye. See you at the top of the hill!'],
 ['A race is not a good idea.','I can walk up the hill, but I can’t run!','Just wait and see.'],
 ['What’s that? Oh no!'],
 ['This is the end of the race. We can’t get to the top of the hill.'],
 ['Let me try.','Thanks, Thunder.'],
 ['Now you can race to the top, Flash!','No. Let’s go together. That’s more fun!'],
 ['What a good idea!','Yes!']
];
speechLines.push(...bcPanels);
storyNotes.push('The four friends are at the beach. Flash wants to race.','Flash runs up the hill. She is very fast!','Whisper does not like the idea. Misty can walk up the hill.','Oh dear! Flash sees a big rock in her way.','Flash pushes the rock. It does not move.','Thunder offers to help. What can he do?','Thunder lifts the rock. Flash decides to stay with her friends.','The four friends hold hands. They go up the hill together.');
const bcPhotos=['run','sand','shell','fish','pic','swim','group'].map(v=>'bc-'+v);
const bcPhotoCues=["Four friends arrive at the beach.","Two children are swimming.","Let’s take a photo.","Two friends are running together.","Two children look for shells.","A boy is fishing with a net.","Two boys play in the sand."];
const bcSounds=['beach','pet','teeth','fish','sea','hill','clean','bed','cheese','red','feet','green'];
const bcListen=["I need a camera.","I need a bucket and some sand.","I need a brush and some paint.","I can see a koala.","It’s cold and snowing in Scotland.","I have two books. They’re in a bag.","A big rock is in the way.","I have a cone. It’s cold and sweet."];
const beachLessons=(()=>{
 const task=(kind,title,icon,skill,d)=>({kind,title,icon,skill,...d});
 const pg=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const q=(ask,opts,pic='',sound='',hint='')=>({ask,opts:opts.split('|'),pic,sound,hint});
 const quiz=(title,skill,lead,items)=>task('pick',title,skill.startsWith('L')?'headphones':'circle-help',skill,{lead,items});
 const custom=(title,icon,skill,mode,d)=>task('beach9',title,icon,skill,{mode,...d});
 const story=(title,first,last)=>task('story',title,'book-open','RL',{first,last});
 const who=(frame,n,opts)=>q('Who says this?',opts,'s'+(75+frame),bcPanels[frame][n]);
 const quiz9=[
 q('Let’s ___ a sandcastle.','make|take|eat','bc-castle','Let’s make a sandcastle.'),
 q('Let’s ___.','paint a picture|play the guitar|swim in the sea','bc-paint','Let’s paint a picture.'),
 q('Where ___ the ice cream?','is|are|am','p116','Where’s the ice cream?'),
 q('Who wants to race up the hill?','Flash|Whisper|Thunder','bc-people'),
 q('Who finishes the race together?','All four friends|Only Thunder|Only Flash','bc-team'),
 q('Which word has a different vowel sound?','pet|cheese|beach','','','Say the words. Which one has no long ee sound?'),
 q('Where do koalas live in the wild?','Australia|Canada|the UK','bc-koala'),
 q('What’s the weather like?','It’s cloudy.|It’s hot.|It’s sunny.','bc-cloud','What’s the weather like?')];
 return [
 shorePages[0],invitePages[0],
 pg(108,'Beach day','LSRW','Match seven holiday scenes to new spoken clues. Echo a rhyme and suggest an activity.','Point to a photo. Mime an action and have children finish “Let’s …”. The spoken rhyme and the listening order are new for this lesson. Let partners change the last reply.',
 custom('Listen & number','headphones','LS','album',{pics:bcPhotos,cues:bcPhotoCues,order:[6,5,4,0,2,3,1]}),
 task('chant','A star in the sand','music-2','LS',{lines:["The sun is up. My hat is blue.","I draw a star. You draw one too.","A wave rolls in and wipes it clean.","Now draw the biggest star you’ve seen!"]}),
 task('build','Let’s go!','puzzle','RW',{phrases:['Let’s take a photo.','Let’s look for shells.','Let’s swim in the sea.','Let’s play in the sand.','Let’s catch a fish.','Let’s run together.'],pics:[4,2,5,1,3,0].map(k=>bcPhotos[k])}),
 task('say','Beach partners','mic','LS',{lead:'Say each line. Swap roles. Try your own idea at the end.',items:[[0,'Let’s look for shells.'],[1,'Good idea.'],[1,'Let’s catch a fish.'],[0,'I’m not sure.'],[0,'Let’s take a photo.'],[1,'Good idea.']],pics:[2,2,3,3,4,4].map(k=>bcPhotos[k])})),
 invitePages[1],
 pg(110,'The top of the hill','RLS','Read pictures 1 to 6. Follow the race and notice how friends offer help.','Point to the speech bubbles. Ask who is ahead and why the race stops. Pause before the ending and invite a prediction. Act out the conversation with a partner.',
 story('Read along',75,80),
 quiz('Race clues','R','Read the picture. Choose one answer.',[
 q('Where are the four friends?','At the beach|At school|In a shop','s75'),q('Who runs ahead?','Flash|Misty|Whisper','s76'),q('What can Misty do?','Walk up the hill|Fly|Run up the hill','s77'),q('What is in the way?','A big rock|A bike|A boat','s78'),q('Can Flash move the rock?','No, she can’t.|Yes, she can.|Yes, he can.','s79'),q('Who offers to help?','Thunder|Misty|Whisper','s80')]),
 task('week','Story order','list-ordered','R',{mode:'sequence',first:75,events:['The friends talk about a race.','Flash runs up the hill.','Misty says she can walk.','Flash sees a big rock.','Flash pushes the rock.','Thunder offers to help.']}),
 task('say','Helping hands','mic','LS',{lead:'Act out a new ending with a friend. Offer help and say thank you.',items:[[0,'Wait for me, please.'],[1,'Let’s walk together.'],[2,'What’s that? Oh no!'],[3,'Let me try.'],[2,'Thanks, Thunder.'],[1,'We’re a team!']],pics:['s77','s77','s78','s80','s80','s82']})),
 pg(111,'Better together','RLSW','Read the ending, identify speakers and listen for the long ee sound in beach and teeth.','Talk about modesty. Flash is fast, but she chooses to stay with her friends. Invite pupils to show how to include someone. Stretch the vowel in see, then compare it with pet and fish.',
 story('The ending',81,82),
 quiz('Who am I?','RW','Read the clue and choose a name. Write it on your sheet.',[
 q('I wear blue. I lift the rock.','Thunder|Misty|Whisper','s81'),q('I wear red. I don’t like the idea of a race.','Whisper|Flash|Misty','s77'),q('I can walk up the hill, but I can’t run.','Misty|Thunder|Flash','s77'),q('I’m fast. I want to go with my friends.','Flash|Misty|Whisper','s81')]),
 quiz('Who says it?','LR','Listen. Check the speech bubble, then choose a friend.',[
 who(2,2,'Thunder|Whisper|Flash'),who(0,1,'Flash|Misty|Whisper'),who(2,0,'Whisper|Thunder|Flash'),who(2,1,'Misty|Flash|Whisper'),who(5,1,'Flash|Misty|Whisper'),who(7,0,'Misty|Thunder|Flash')]),
 custom('The ee sound','headphones','LS','sounds',{cues:bcSounds,yes:[0,2,4,6,8,10,11],echo:'Jean keeps her teeth really clean.'})),
 weatherPages[0],shorePages[1],weatherPages[1],weatherPages[2],invitePages[2],
 pg(117,'Quiz time','RLSW','Revisit all eight quiz points. Listen for clues, rebuild sentences and share a holiday plan.','Ask pupils to try the first quiz before using hints. Have pairs read their holiday plans. Ask one more question about a place, the weather or a beach activity. Encourage pupils to save their plan.',
 quiz('Beach quiz','R','Choose one answer. Tell a partner how you know.',quiz9),
 quiz('Listen for clues','LR','Listen to a clue. Choose what it describes.',[
 'take a photo|read a book|catch a fish','make a sandcastle|listen to music|read a book','paint a picture|swim|look for shells','Australia|Canada|the UK','It’s snowing.|It’s sunny.|It’s hot.','Where are they?|Where is it?|Who is she?','the hill race|the weather diary|the toy box','ice cream|a shell|a cap'
 ].map((opts,k)=>q(k===5?'Ask about both books.':'Clue '+(k+1)+' of 8',opts,'',bcListen[k]))),
 task('build','Fix the sentences','puzzle','RW',{phrases:['Let’s make a sandcastle.','Where are the kites?','They’re in the toy box.','Where’s the shell?','It’s on the sandcastle.','It’s cloudy in Italy.'],pics:['bc-castle','in9-k1','in9-k1','in9-s0','in9-s0','bc-cloud']}),
 custom('My holiday plan','beach','WS','plan',{steps:[
  ['Choose a place.','I want to go to',['Malaysia','Australia','Canada','the UK']],
  ['How is the weather?','It’s',['sunny','hot','cloudy','windy']],
  ['Pick something to bring.','I’ve got',['a camera','a bucket','a kite','a book']],
  ['Where is it?','It’s',['in my bag','under my chair','next to me','on my towel']],
  ['What shall we do?','Let’s',['take a photo','make a sandcastle','read a book','look for shells']],
  ['What does your friend say?','',['Good idea!','Let’s do it!','Yes, please!','That sounds fun!']]
 ]}))
 ]})();
const beachGames=friendGames.map((g,i)=>({...g,key:'beach-'+g.key,type:g.key,page:106+i*3,skills:['L','LR','R','R'][i],sub:['Beach actions','Up the hill','Holiday places','Quiz time'][i],rounds:[
 [3,7,5,2,1,4,6,0].map(k=>{const a=["catch a fish","paint a picture","eat ice cream","take a photo","listen to music","look for shells","read a book","make a sandcastle"];const v=['fish','picture','ice cream','photo','music','shells','book','sandcastle'];return ['Which word did you hear?',a[k],v[k],v[(k+2)%8],v[(k+5)%8]]}),
 [['Where ___ the books?','are','is','am'],['Where ___ the shell?','is','are','am'],['Who runs ahead?','Flash','Whisper','Misty'],['Who lifts the rock?','Thunder','Flash','Misty'],['What blocks the path?','rock','bike','bus'],['Which word rhymes with see?','tree','bed','fish']],
 [['Which place has koalas?','Australia','Canada','the UK'],['Tower Bridge is in ...','the UK','Canada','Australia'],['Which place has a lake in our text?','Canada','the UK','Australia'],['A boat sails on the ...','sea','sand','hill'],['It’s raining. Take ...','an umbrella','a guitar','a book'],['What falls when it’s snowing?','snow','rain','leaves']],
 [['Daisy writes about ...','snow','sun','rain'],['What does the child ride to the beach?','bike','horse','bus'],['What does the child trip over?','helmet','rock','ball'],['Let’s ___ a photo.','take','make','paint'],['Let’s ___ a sandcastle.','make','read','take'],['Which word sounds like beach in the middle?','teeth','pet','cat']]
 ][i].map(row=>i?[row[0],row[0].replace('___','...'),...row.slice(1)]:row)}));
