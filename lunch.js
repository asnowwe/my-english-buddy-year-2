
'use strict';
const lunchWords=['banana','cake','cheese sandwich','apple','pizza','sausage','chicken','steak','peas','carrots'];
const foodArt=name=>'food-'+name.replaceAll(' ','-');
const pizzaLines=[
 ['Where’s Misty?'],['Mmm. Pizza. My favourite!'],['Look at Misty!','Hey! That isn’t fair.'],
 ['Pizza, please.','Sorry, we haven’t got pizza.'],['OK. Sausages and peas, please.'],['Here you are.','Thank you.'],
 ['Look!','A new pizza. Nice and hot.','Fantastic!'],['What have you got?','We’ve got pizza. Nice and hot!']
];
speechLines.push(...pizzaLines);
storyNotes.push('Three friends wait in the lunch queue. One friend is missing.','Misty spots her favourite food.','Misty moves to the front. The other children are unhappy.','There is no pizza left.','Misty chooses a different lunch.','The cook gives Misty her tray.','A hot pizza arrives. The friends have waited for their turn.','Look closely at all four lunches. Who has got pizza?');
const lunchLessons=(()=>{
 const task=(kind,title,icon,skill,extra={})=>({kind,title,icon,skill,...extra});
 const page=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const q=(ask,answers,pic='',sound='',hint='')=>({ask,opts:answers.split('|'),pic,sound,hint});
 const quiz=(title,skills,lead,items)=>task('pick',title,skills[0]==='L'?'headphones':'circle-help',skills,{lead,items});
 const say=(title,lead,lines,pics=[])=>task('say',title,'mic','LS',{lead,items:lines.map((x,i)=>Array.isArray(x)?x:[i%2,x]),pics});
 const put=(phrases,title='Build a sentence')=>task('build',title,'puzzle','RW',{phrases});
 const listen=(title,lead,pics,audio,order,words=[],captions=[])=>task('toyListen',title,'headphones',words.length?'LS':'L',{lead,pics,audio,order,words,captions});
 const lunch=(title,icon,skill,mode,extra={})=>task('lunch',title,icon,skill,{mode,...extra});
 const chant=(title,lines)=>task('chant',title,'music-2','LS',{lines});
 const lines=['I’ve got a sandwich and an apple.','I’ve got a sandwich and a banana.','I’ve got pizza and a banana.','I’ve got pizza and an apple.'];
 const no=['I haven’t got a banana.','I haven’t got an apple.','I haven’t got a sandwich.','I haven’t got pizza.'];
 const boxes={lines,no,ids:[2,3,0,1]};
 const pairs=['Put the chicken with the cake.','Put the banana on the cheese.','Pour the milk on the peas.','Pour the juice on the sausage.','Put the apple in the sandwich.','Put the carrots on the pizza.'];
 const first=['chicken','banana','milk','juice','apple','carrots'],second=['cake','cheese','peas','sausage','sandwich','pizza'];
 const stock=['apples','orange juice','bananas','cheese','chicken','sausages','milk','peas','carrots','pizza'];
 const ask=s=>'Have we got any '+s+'?';
 const yes='Yes, we have.',none='No, we haven’t.';
 const claims=['I’ve got eleven sausages in my basket.','I’ve got fourteen apples in my basket.','I haven’t got any bananas in my basket.','I’ve got chicken in my basket.','I’ve got a cheese sandwich in my basket.','I’ve got twelve carrots in my basket.'];
 return [
 page(46,'Food at the canteen','LSRW','Listen to ten food words. Clap a rhyme, fill in letters and trace each word.','Let pupils point to the counter on page 46. Say each word slowly, then at normal speed. Finish with “I like …” and “I don’t like …”.',
  listen('Listen & find','Tap each food. Listen, point and say its name.',lunchWords.map(foodArt),lunchWords,[4,0,7,3,9,1,8,2,6,5],lunchWords),
  chant('Lunch bell chant',['Ring the bell, it’s time to eat!','Peas are green and carrots are sweet.','Pass the chicken, slice the cake.','What a tasty lunch we make!']),
  quiz('Missing letters','LR','Say the food word. Choose the missing letter.',[['b_nana','a|e|i'],['ca_e','k|c|t'],['cheese sandwi_h','c|s|t'],['ap_le','p|b|t'],['pi_za','z|s|t'],['sau_age','s|z|c'],['chi_ken','c|k|h'],['st_ak','e|i|a'],['pe_s','a|e|o'],['car_ots','r|t|o']].map(([w,o],i)=>q(w,o,foodArt(lunchWords[i]),lunchWords[i]))),
  task('trace','Trace food words','pencil','W',{words:lunchWords})),
 page(47,'What’s in my lunchbox?','RSLW','Read four clues and match the lunchboxes. Use I’ve got and I haven’t got to find a lunch buddy.','Read one clue at a time. Point to the fruit first, then the sandwich or pizza. Let pupils pack a pretend lunch and listen for “Me too!”',
  lunch('Match the boxes','book-open','RL','boxes',{...boxes,cues:lines}),
  quiz('Got or haven’t got?','R','Look inside this lunchbox. Finish the sentence.',[
   q('___ got an apple.','I’ve|I haven’t','meal2'),q('___ got a sandwich.','I haven’t|I’ve','meal1'),q('___ got pizza.','I’ve|I haven’t','meal0'),q('___ got an apple.','I haven’t|I’ve','meal3'),q('___ got a banana.','I’ve|I haven’t','meal3'),q('___ got pizza.','I haven’t|I’ve','meal2')]),
  put([lines[0],no[0],lines[2],no[1],lines[3],no[2]],'Build my lunch'),
  lunch('Find a buddy','users-round','LS','buddy',boxes)),
 page(48,'A silly kitchen','LSRW','Echo a kitchen rhyme. Listen to six funny combinations and match the food.','Use a steady four-beat clap. Pause after each line. Show both foods in a pair and point to the page 48 pictures. The rhyme and spoken instructions are original practice.',
  chant('Kitchen rhyme',['Apple sandwich, crunch with me!','Milk on peas? Oh dear, oh me!','Juice on sausages, carrots on a slice.','Bananas on cheese and chicken cake twice!']),
  listen('Listen & match','Listen for two foods. Pick the second food in each clue.',second.map(foodArt),pairs,[4,2,3,5,1,0]),
  quiz('In, on or with?','LR','Listen to the kitchen clue. Fill the gap with one word.',[
   ['Chicken ___ the cake.','with|under|in'],['A banana ___ the cheese.','on|under|in'],['Milk ___ the peas.','on|in|under'],['Juice ___ the sausage.','on|under|in'],['An apple ___ the sandwich.','in|under|on'],['Carrots ___ the pizza.','on|in|under']].map(([s,o],i)=>q(s,o,foodArt(first[i]),pairs[i]))),
  lunch('Kitchen challenge','puzzle','RSW','mix',{first,second,pairs})),
 page(49,'Have we got any?','LSRW','Listen for foods we have and foods we haven’t got. Look inside a fridge and ask a partner.','Read each of the two clues twice without showing the fridge. For the next activity use the fridge at the bottom of page 49. Check that pupils give the whole short answer.',
  lunch('Tick or cross','headphones','L','stock',{cues:['We’ve got apples and bananas. We haven’t got any orange juice.','We’ve got cheese and sausages. We haven’t got any chicken.'],foods:['green apple','orange juice','banana','cheese','chicken','sausage'],labels:stock.slice(0,6)}),
  lunch('Fridge detective','search','RL','fridge',{foods:stock,answers:[1,0,1,1,0,1,1,0,1,0],cues:stock.map(ask)}),
  put([ask('cheese'),yes,ask('chicken'),none,ask('sausages'),ask('orange juice')],'Build questions'),
  say('Ask a friend','Take turns. Ask the question, then answer it.',[ask('milk'),yes,ask('peas'),none,ask('carrots'),yes,ask('pizza'),none],['food-milk','fridge','food-peas','fridge','food-carrots','fridge','food-pizza','fridge'])),
 page(50,'The pizza','RLS','Read pictures 1–6. Follow Misty in the lunch queue. Ask politely for food and think about fairness.','Pause at picture 3. Ask why the children are unhappy. Role-play the scene again with Misty waiting her turn. Let two pupils act as the customer and the cook.',
  task('story','Read along','book-open','RL',{first:35,last:40}),
  quiz('Story check','R','Use pictures 1 to 6. Choose one answer.',[
   q('Where are the friends?','In a lunch queue|At the park|In a shop','s35'),q('What is Misty’s favourite food?','Pizza|Cheese|Cake','s36'),q('Who goes to the front?','Misty|Flash|Thunder','s37'),q('What has the cook run out of?','Pizza|Peas|Sausages','s38'),q('What does Misty ask for next?','Sausages and peas|Chicken and rice|Cake and juice','s39'),q('What does she say at the end?','Thank you.|Hello!|I’m sorry.','s40')]),
  say('Order politely','Misty orders lunch. Whisper plays the cook. Swap roles.',[pizzaLines[3][0],pizzaLines[3][1],pizzaLines[4][0],pizzaLines[5][0],pizzaLines[5][1]],['s38','s38','s39','s40','s40']),
  quiz('Wait your turn','RS','What is fair or polite? Say your answer aloud.',[
   q('You join a queue. Where do you stand?','At the back|At the front|In the middle'),q('A friend is in front. What do you do?','Wait my turn|Push past|Shout'),q('You go first by mistake. What do you say?','I’m sorry.|Hurry up!|Go away!'),q('Ask for some pizza.','Pizza, please.|Give me pizza!|I’m first!'),q('The cook gives you lunch. What do you say?','Thank you.|No pizza!|Me first!'),q('A new pupil is unsure. What can you say?','Join the line here.|You can’t eat.|Go home!')])),
 page(51,'A hot surprise','RLS','Read pictures 7 and 8. Check all four trays. Find each speaker and hear the short o in hot.','Zoom in on the trays. Point to each item before ticking. Say hot, shop and dog with a short o. End with the line about Polly. Accept local differences in pronunciation.',
  task('story','The ending','book-open','RL',{first:41,last:42}),
  lunch('Whose lunch?','search','RL','trays',{cues:['I’ve got pizza.','I’ve got an apple.','I’ve got a sausage.','I’ve got peas.','I’ve got a banana.'],matrix:[[0,1,1,1],[0,1,0,1],[1,0,0,0],[1,1,0,0],[1,0,1,0]]}),
  quiz('Who says it?','LR','Listen to the line. Who says it in the story?',[[3,1,'The cook|Misty|Flash'],[3,0,'Misty|The cook|Whisper'],[4,0,'Misty|The cook|Thunder'],[5,0,'The cook|Flash|Misty'],[5,1,'Misty|The cook|Thunder'],[7,0,'Misty|The cook|Flash'],[7,1,'The three friends|Misty|The cook']].map(([i,j,o])=>q('Who says this line?',o,'s'+(35+i),pizzaLines[i][j]))),
  quiz('Short o','LS','Listen. Find the word with the same vowel sound.',[['hot','dog|cat|feet'],['shop','stop|ship|sheep'],['box','fox|bag|bike'],['dog','log|duck|cake'],['frog','shop|fish|train'],['stop','pot|sit|pen']].map(([w,o])=>q('Listen to “'+w+'”.',o,'',w)))),
 shoppingPage,
 page(53,'In my basket','RSLW','Count the food in three baskets. Decide if six sentences are true. Make and describe your own basket.','Point to each basket. Count in rows before reading the statements. In pairs, one pupil describes a basket while the other draws it. Compare the two pictures.',
  lunch('Read & check','book-open','RL','claims',{cues:claims,answers:[0,1,0,1,0,1],facts:['Mark has got twelve sausages.','Tony has got fourteen apples.','Lynn has got bananas.','Mark has got chicken.','Tony has got a cake and apples.','Lynn has got twelve carrots.']}),
  quiz('Look and count','R','Look closely. Count in rows or find the odd food.',[
   q('How many sausages has Mark got?','twelve|eleven|ten','mark'),q('How many apples has Tony got?','fourteen|twelve|fifteen','tony'),q('What fruit has Lynn got?','Bananas|Apples|Oranges','lynn'),q('What is beside the apples?','A cake|A pizza|A steak','tony'),q('Who has got a sandwich here?','Mark|Lynn|Tony','mark'),q('How many carrots has Lynn got?','twelve|eleven|thirteen','lynn')]),
  lunch('My basket','pencil','WS','basket',{foods:['apples','bananas','sausages','carrots','cakes','eggs'],art:['apple','banana','sausage','carrots','cupcake','eggs'],cues:['I’ve got ten cakes in my basket.']}),
  lunch('Listen to a friend','mic','LS','guess',{cues:['I’ve got chicken in my basket.','I’ve got fourteen apples in my basket.','I’ve got twelve carrots in my basket.','I’ve got ten cakes in my basket.'],ids:[[0,2],[1],[2],[3]]})),
 ...marketLessons,
 sillyPage,lunchGamePage
 ]})();
const lunchGames=friendGames.map((g,i)=>({...g,key:'lunch-'+g.key,type:g.key,page:46+i*3,skills:['L','LR','LR','R'][i],sub:['Catch a food word','The pizza quiz','At the market','Pack a lunchbox'][i],rounds:[
 lunchWords.map((x,j)=>['Which word can you hear?',x,x,lunchWords[(j+3)%10],lunchWords[(j+6)%10]]),
 [['Have we got any milk? Yes, we ___.','have','do','are'],['Who goes to the front of the queue?','Misty','Flash','Thunder'],['What does Misty want first?','Pizza','A banana','Peas'],['The new pizza is nice and ___.','hot','cold','wet'],['Join the queue and wait your ___.','turn','food','pizza'],['Which word rhymes with shop?','stop','ship','sheep']].map(([a,...b])=>[a,a,...b]),
 [['Which number comes after twelve?','thirteen','twenty','eleven'],['Which word means 18?','eighteen','eight','nineteen'],['What has Tony got?','apples','carrots','chicken'],['Which one is a fruit?','pear','onion','corn'],['What is green?','broccoli','milk','bread'],['Which word means 20?','twenty','twelve','ten']].map(([a,...b])=>[a,a,...b]),
 [['Where do onions grow?','in the ground','on trees','in a box'],['What grows on a palm tree?','coconuts','peas','carrots'],['Pick a drink.','milk','cheese','bread'],['Finish the word. sandwi_h','c','t','s'],['Pick a vegetable.','corn','banana','apple'],['I’ve got ___ apple.','an','a','two']].map(([a,...b])=>[a,a,...b])
][i]}));

