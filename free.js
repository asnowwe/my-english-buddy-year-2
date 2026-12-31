
'use strict';
const ftDays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const ftThings=['go swimming','play ball','play computer games','play football','sing','play hide-and-seek','watch TV','ride my bike','play with toys','play with friends','sleep','read books'];
const ftPhotos='swim ball computer football sing hide tv bike toys friends sleep read'.split(' ').map(x=>'week-'+x);
const lakeLines=[
 ['Where’s the lake?','I don’t know.','We’re lost.'],['I’ve got an idea.','What?'],['Wait and see.','This isn’t much fun.'],
 ['Rabbit, we’re lost. Where’s the lake?','Come with me.'],['Thank you very much.','Here you are, rabbit.'],['Yippee!','Watch out!'],
 ['Are you OK, rabbit?'],['Now, I’m lost.','Now, he’s lost!']
];
speechLines.push(...lakeLines);
storyNotes.push('The four friends are in the woods. They can’t find the lake.','Whisper thinks of a way to get help.','The friends wait by a hole. What might come out?','Whisper asks a rabbit for help. The rabbit knows the way.','At the lake, Thunder offers the rabbit a carrot.','The rabbit is excited. He jumps up and bumps his head.','The friends check on the rabbit.','Now the rabbit needs help! What could the friends do?');
const freeLessons=(()=>{
 const task=(kind,title,icon,skill,extra={})=>({kind,title,icon,skill,...extra});
 const page=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const q=(ask,answers,pic='',sound='',hint='')=>({ask,opts:answers.split('|'),pic,sound,hint});
 const quiz=(title,skills,lead,items)=>task('pick',title,skills[0]==='L'?'headphones':'circle-help',skills,{lead,items});
 const say=(title,lead,lines,pics=[])=>task('say',title,'mic','LS',{lead,items:lines.map((x,i)=>Array.isArray(x)?x:[i%2,x]),pics});
 const put=(phrases,title='Build a sentence')=>task('build',title,'puzzle','RW',{phrases});
 const week=(title,icon,skill,mode,extra={})=>task('week',title,icon,skill,{mode,...extra});
 const chant=(title,lines)=>task('chant',title,'music-2','LS',{lines});
 const order=[3,5,1,0,6,4,2],kids=['Sandra','Pat','Maria','Oliver','Bill'],days=[0,5,4,1,3],things=[0,3,4,7,2];
 const lines=things.map((a,i)=>`I ${ftThings[a]} on ${ftDays[days[i]]}s.`);
 const qs=['watch TV','play computer games','go swimming','play football','read books','ride your bike'].map(s=>`Do you ${s} at the weekend?`);
 const answers=['Yes, I do.','No, I don’t.'];
 const clues=['At the weekend I watch TV. I don’t play computer games.','I go swimming at the weekend. I don’t play football.','I read books at the weekend. I don’t ride my bike.'];
 const schedule=[[0],[1],[2,3],[4],[5],[6]],acts=[0,1,2,3,4,5];
 return [
 page(58,'Days of the week','LSRW','Learn the seven days. Read the school noticeboard, clap the beat and trace the names.','Start with today. Point to the school days, the football match and the lake trip. Ask pupils which day comes before and after today. Day names begin with a capital letter.',
  week('Listen & find','headphones','LS','days',{order,cues:order.map(n=>ftDays[n])}),
  chant('Seven-day chant',['Monday, Tuesday, clap with me!','Wednesday, Thursday, tap your knee.','Friday ends our school week here.','Saturday, Sunday, give a cheer!']),
  quiz('This week','R','Read the noticeboard. Choose a day or a number.',[
   q('Which day comes after Monday?','Tuesday|Friday|Thursday','ft-week'),q('Which day comes before Thursday?','Wednesday|Friday|Tuesday','ft-week'),
   q('How many school days are there?','Five|Six|Seven','ft-week'),q('What is the last school day?','Friday|Saturday|Sunday','ft-week'),q('When is the football match?','Saturday|Wednesday|Sunday','ft-week'),q('When is the trip to the lake?','Sunday|Monday|Saturday','ft-week'),q('Which day comes after Sunday?','Monday|Saturday|Tuesday','ft-week')]),
  task('trace','Trace the days','pencil','W',{words:ftDays})),
 page(59,'Free time activities','LSRW','Match five children to their activities. Use on with a day to talk about a routine.','Play each new clue twice. Let pupils listen for a name and an activity first, then a day. Model the final s in Mondays. Swap partners for the last activity.',
  week('Listen & stick','headphones','LR','stickers',{kids,days,things,cues:kids.map((x,i)=>`I’m ${x}. ${lines[i]}`)}),
  quiz('Go, play or ride?','LR','Choose a word. Listen and check the sentence.',[
   q('I ___ swimming on Mondays.','go|play|ride','week-swim',lines[0]),q('I ___ football on Saturdays.','play|ride|go','week-football',lines[1]),
   q('I ___ my bike on Tuesdays.','ride|go|play','week-bike',lines[3]),q('I play computer games ___ Thursdays.','on|in|at','week-computer',lines[4]),
   q('I ___ on Fridays.','sing|play|ride','week-sing',lines[2]),q('I ___ ball on Wednesdays.','play|go|ride','week-ball','I play ball on Wednesdays.'),q('I play hide-and-seek ___ Sundays.','on|in|to','week-hide','I play hide-and-seek on Sundays.')]),
  put([lines[0],lines[3],'I play ball on Wednesdays.',lines[4],lines[2],lines[1],'I play hide-and-seek on Sundays.'],'Build the week'),
  say('What about you?','Listen and repeat. Change one activity to make it true for you.',[[0,lines[0]],[0,'What about you?'],[1,'I play ball on Mondays.'],[1,lines[3]],[1,'What about you?'],[0,'I sing on Tuesdays.']],['week-swim','week-swim','week-ball','week-bike','week-bike','week-sing'])),
 page(60,'A busy week','LSRW','Follow an action rhyme. Match each picture to its day and listen for six activities.','Use the activity pairs on page 60. Play computer games belongs to both Wednesday and Thursday. The rhyme is a new spoken practice verse. Use a clap for each day.',
  chant('Clap & move',['Splash on Monday, bounce on Tuesday!','Games on Wednesday and Thursday too.','Kick on Friday, sing on Saturday!','Sunday comes. I’ll hide from you!']),
  week('Which day?','layout-grid','RS','pairs',{schedule,order:[3,0,5,1,4,2],cues:ftDays}),
  task('toyListen','Hear the action','headphones','LS',{lead:'Listen to an action. Find its picture. Mime the action and say it.',pics:ftPhotos.slice(0,6),audio:ftThings.slice(0,6),order:[5,1,4,2,0,3],words:[],captions:[]}),
  quiz('Rhyme detective','RW','Think about the week on page 60. Complete each sentence.',[
   q('On Mondays we go ___.','swimming|sing|football','week-swim'),q('On Tuesdays we play ___.','ball|hide-and-seek|football','week-ball'),
   q('On Wednesday and Thursday we play ___.','computer games|football|ball','week-computer'),q('On Fridays we play ___.','football|ball|hide-and-seek','week-football'),
   q('We sing on ___.','Saturdays|Mondays|Tuesdays','week-sing'),q('We play hide-and-seek on ___.','Sundays|Fridays|Wednesdays','week-hide') ])),
 page(61,'At the weekend','LSRW','Listen for yes or no. Ask Do you …? and play a guessing game.','In the listening activity each clue covers two questions. Repeat each clue. Ask for a full short answer. During the game, take turns asking and guessing from the four profiles.',
  quiz('Listen & circle','L','Listen to the child. Choose the short answer.',qs.map((s,i)=>q(s,i%2?'No, I don’t.|Yes, I do.':'Yes, I do.|No, I don’t.',ftPhotos[[6,2,0,3,11,7][i]],clues[i>>1]))),
  put([qs[0],answers[0],qs[1],answers[1],qs[2],qs[5]],'Build questions'),
  say('Ask & answer','Ask your partner. Echo the example, then give your own answer.',qs.slice(0,4).flatMap((s,i)=>[s,answers[i%2]]),[6,6,2,2,0,0,3,3].map(i=>ftPhotos[i])),
  week('Guess who','users-round','LS','mystery',{questions:qs.slice(0,4),names:['Mia','Tom','Kai','Sue'],rows:[[1,0,1,0],[0,1,1,0],[0,1,0,1],[1,0,0,1]],order:[2,3,1,0],cues:qs.slice(0,4)})),
 page(62,'We’re lost!','RLS','Read pictures 1 to 6. Find the lake with the friends and learn how to ask for help.','Pause before picture 4. Ask what might come out of the hole. Ask why Thunder offers the rabbit a carrot. Practise asking a teacher for help politely.',
  task('story','Read along','book-open','RL',{first:43,last:48}),
  quiz('Story check','R','Read the story. Point to the part that helps you.',[
   q('What are the friends looking for?','A lake|A school|A football','s43'),q('Who has an idea?','Whisper|Misty|Flash','s44'),q('Where do they wait?','By a hole|In a boat|At a shop','s45'),q('Who shows them the way?','A rabbit|A duck|A dog','s46'),q('What does Thunder give the rabbit?','A carrot|A cake|A ball','s47'),q('What does the rabbit hit?','A branch|A bag|A door','s48')]),
  week('Story order','list-ordered','R','sequence',{events:['The friends are lost.','Whisper has an idea.','The friends wait by a hole.','A rabbit shows the way.','Thunder gives the rabbit a carrot.','The rabbit hits a branch.']}),
  say('Ask for help','Whisper asks for help. Flash plays a helpful guide. Swap parts.',[[1,'I’m lost.'],[2,'Are you OK?'],[1,'Can you help me, please?'],[1,'Where’s the lake?'],[2,'Come with me.'],[1,'Thank you very much.']],['ft-week','s49','s46','ft-lake','s46','s47'])),
 page(63,'Are you OK?','RLS','Finish the story. Choose caring words, identify speakers and listen for the short u sound.','Use pictures 7 and 8 to discuss how the rabbit feels. Point to the seesaw and ask what a friend could say. End by echoing the line about Mum and the ducks.',
  task('story','The ending','book-open','RL',{first:49,last:50}),
  quiz('What can I say?','RS','Read each situation. Choose and say a helpful line.',[
   q('Your friend falls off the seesaw.','Are you OK?|Here you are.|I’m lost.','ft-see'),q('You can’t find the way.','I’m lost.|Here you are.|Thank you.','s43'),q('You know the way. Invite your friends.','Come with me.|I’m lost.|Here you are.','s46'),q('You give a carrot to the rabbit.','Here you are.|Watch out!|I’m lost.','s47'),q('A friend is about to hit a branch.','Watch out!|Here you are.|Come with me.','s48'),q('Someone helps you find the lake.','Thank you very much.|I don’t know.|Wait and see.','ft-lake')]),
  quiz('Who says it?','LR','Listen. Look at the speech bubble. Choose the speaker.',[[2,1,'Thunder|Whisper|Flash'],[0,0,'Misty|Flash|Thunder'],[1,0,'Whisper|Thunder|Misty'],[3,1,'The rabbit|Whisper|Misty'],[4,1,'Thunder|Flash|Whisper'],[6,0,'Whisper|The rabbit|Misty'],[7,0,'The rabbit|Thunder|Flash']].map(([i,j,options])=>q('Who says this line?',options,'s'+(43+i),lakeLines[i][j]))),
  quiz('Short u','LS','Listen for the short u in Mum. Pick the word with the same vowel sound.',[['Mum','sun|red|fish'],['jump','bus|jet|box'],['mud','cup|cat|dog'],['duck','run|hat|kite'],['sun','fun|fan|fox'],['bus','bug|big|bag']].map(([w,o])=>q('Listen to “'+w+'”.',o,'',w)))),
 ...markLessons,...surveyLessons,...posterLessons
 ]})();


const freeGames=friendGames.map((g,i)=>({...g,key:'free-'+g.key,type:g.key,page:58+i*3,skills:['L','LR','LR','R'][i],sub:['Catch a day','Help the rabbit','My perfect week','After-school challenge'][i],rounds:[
 ftDays.map((w,j)=>['Which day can you hear?',w,w,ftDays[(j+3)%7],ftDays[(j+5)%7]]),
 [['Do you watch TV? Yes, I ___.','do','am','have'],['Where do the friends want to go?','the lake','school','the shop'],['Who asks the rabbit for help?','Whisper','Misty','Flash'],['What does the rabbit get?','a carrot','a pear','a cake'],['Your friend falls. What do you ask?','Are you OK?','Is it red?','Are you six?'],['What rhymes with sun?','fun','fan','fish']].map(([a,...b])=>[a,a,...b]),
 [['In our recording, who is Mark’s brother?','Ben','Bill','Pat'],['How many days does Mark go swimming?','two','one','six'],['In the poem, when do I ride my bike?','Tuesdays','Mondays','Fridays'],['In the poem, when do I play with toys?','Thursdays','Fridays','Sundays'],['Which activity is a sport?','badminton','watching TV','reading'],['Which is a fruit?','an apple','milk','a pencil']].map(([a,...b])=>[a,a,...b]),
 [['Four hours goes in which group?','3–4','1–2','5–6'],['What is in the piano?','a cat','a dog','a duck'],['What do you cover in the story?','your ears','your eyes','your feet'],['Which day comes before Sunday?','Saturday','Monday','Tuesday'],['I ___ my bike on Fridays.','ride','play','go'],['I play football ___ Tuesdays.','on','in','at']].map(([a,...b])=>[a,a,...b])
][i]}));

