'use strict';
/* The old house · picture clues for the bedrooms and street. */
const houseRoomsPages=(()=>{
 const speech=[
"There’s a frog on my balloons.",
"There are four frogs in my yellow bedroom.",
"There are two frogs. One is in my bed.",
"There are five frogs. One is in a rocket.",
"There’s a frog in the bed.",
"There are two frogs in the room.",
"There’s a cat on the sofa.",
"There are four cats in the room.",
"There’s a frog on the balloons.",
"There are two cats on the table.",
"There’s a cat on a red sofa. There’s a monster with a tie.",
"There are three cats. There’s a picture of a man.",
"There’s a cat on a green chair. There’s a monster with one eye.",
"There are four cats. There are two pictures.",
"There’s a table. There are two cats on it.",
"There are two cats. There’s a monster in the TV.",
"Is there a park?",
"Are there any bikes?",
"Are there any dogs?",
"How many ducks are there?",
"Is there a plane?",
"Are there any rats?",
"How many cars are there?",
"How many bikes are there?",
"Is there a cake?",
"Are there any kites?",
"Are there any pears?",
"Is there a go-kart?",
"Yes, there is.",
"No, there isn’t.",
"Yes, there are.",
"No, there aren’t."
]
 ;
 const task=(mode,title,icon,skill,props)=>({kind:'rooms6',mode,title,icon,skill,...props});
 const page=(page,title,focus,tip,...tasks)=>({page,title,skills:'LSRW',focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const lines=speech.slice(4,10),grammarPictures=['room1','room1','scene3','scene1','room3','scene4'];
 const pick=indices=>indices.map(i=>speech[i]);
 const buildOrder=[4,5,2,3,0,1];
 const countQuestions=[speech[22],speech[23],speech[19],'How many balls are there?','How many houses are there?'];
 // Identical viewBox to rm6-park. The numbered markers appear after checking.
 const locations=[
   [[115,253],[165,307],[258,243],[411,252]],
   [[35,254],[311,187],[840,162]],
   [[502,48],[528,32],[551,19],[576,10],[526,61],[547,71],[569,81]],
   [[65,212],[790,305]],
   [[101,115],[180,115],[250,115],[328,115],[401,115]]
 ];
 const questionCues=pick([20,21,22,23,24,25]);
 const parkAnswers=[...speech.slice(28),'There are four cars.','There are three bikes.','There are seven ducks.',
   'There are five ducks.','There are six ducks.','There are two cars.','There are three cars.','There are two bikes.','There are four bikes.'];
 const labels=['plane','rat','car','bike','cake','kite','pear','kart'];
 return [
  page(71,'Monster bedrooms','Match four monsters to rooms. Use “There’s” for one and “There are” for more than one.',
   'Read the new clues in monster order. Count the tiny frogs, even the ones in the pictures. For the six scenes, let pairs describe the cats first. Ask which detail makes the picture unique.',
   task('beds','Listen & match','headphones','LS',{cues:speech.slice(0,4),keys:[2,3,0,1],hints:['Find the balloons.','Look for a yellow wall.','Check the window and the bed.','Find the red rocket.']}),
   task('grammar','One or more?','book-open','RS',{cues:[0,1,3,2,5,4].map(i=>lines[i]),art:[0,1,3,2,5,4].map(i=>grammarPictures[i])}),
   task('guess','Which room?','search','LS',{cues:speech.slice(10,16),keys:[3,6,2,1,4,5],hints:['Look for a striped tie.','Look for a picture of a man and three cats.','Find one big eye.','Count the pictures on the wall.','What is on the table?','Look inside the TV.']}),
   task('build','Build & say','puzzle','WS',{cues:buildOrder.map(i=>lines[i]),art:buildOrder.map(i=>grammarPictures[i])})),
  page(73,'At the park','Ask about a busy street. Use “Is there”, “Are there” and “How many” when you talk about the picture.',
   'Start on the left of the picture. Point to the chef carrying a cake and the bike near the lamp post. Count the ducks in two groups. Model the short answers. Let partners take both roles.',
   task('stick','Answer stickers','headphones','LS',{cues:speech.slice(16,20),keys:[0,2,3,6],sets:[[0,1],[2,3],[2,3],[7,8,6]],answers:parkAnswers,hints:['Read the green sign.','Look near the trees.','Look for dogs, not cats.','Count the birds in the sky.']}),
   task('starts','Start a question','pencil','RW',{cues:questionCues,keys:[0,1,2,2,0,1],prompts:['Is there','Are there','How many'],art:['plane','rat','car','bike','cake','kite']}),
   task('count','Count & tell','hand','RS',{cues:countQuestions,places:locations,labels:['cars','bikes','ducks','balls','houses'],numbers:['one','two','three','four','five','six','seven','eight'],hints:['Look on both sides of the road.','Check the path by the first house, too.','Count the two rows of birds.','Look on both sides of the gate.','Count the colourful front doors.']}),
   task('chat','Ask a friend','mic','LS',{cues:pick([20,21,22,23,24,25,26,27]),keys:[0,3,4,5,0,2,3,1],art:labels,answers:parkAnswers,sets:[[0,1,2],[3,2,1],[9,10,4],[11,12,5],[1,0,2],[2,0,3],[1,3,2],[0,1,3]],hints:['Look in the sky.','Rats or cats?','Count the pink, green, blue and black cars.','Check next to the lamp post.','What is the chef holding?','Look above the trees.','Look at the tree branches.','Check the wheels. Are those bikes or go-karts?']}))
 ];
})();

function mountRooms6(host,t,api){
 const {speak,done,icon,fx}=api;
 const $=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s)),get=id=>$('[data-rm="'+id+'"]');
 const img=(key,alt='')=>'<img draggable="false" src="art/rm6-'+key+'.webp" alt="'+alt+'">';
 const btn=(id,text,cls='white',extra='')=>'<button type="button" data-rm="'+id+'" class="btn '+cls+'" '+extra+'>'+text+'</button>';
 const row=s=>'<div class="row rm6-line">'+s+'</div>';
 const small=(id,label,ico='volume-2')=>btn(id,icon(ico)+label,id==='hear'?'lilac':'white');
 const card=(index,html,cls='')=>'<button type="button" class="rm6-card '+cls+'" data-answer="'+index+'">'+html+'</button>';
 const choices=(indices,prop,cl='')=>'<div class="rm6-options '+cl+'">'+indices.map(x=>card(x,prop(x))).join('')+'</div>';
 const n=t.cues.length;
 let i=0;
 function note(text,kind=''){
  const fb=$('.feedback');fb.className='feedback '+kind;fb.textContent=text;
  if(kind)fx(kind==='correct'?'yes':'no');
 }
 function show(label,title,hint,body){
  const final=i===n-1;
  host.innerHTML='<div class="rm6"><div class="kicker count">'+label+' '+(i+1)+' of '+n+'</div><h2>'+title+'</h2><p class="subtle">'+hint+'</p>'+body+
    '<p class="feedback" role="status"></p>'+row(btn('next',final?icon('check')+'Finish':'Next','','disabled'))+'</div>';
  get('next').onclick=()=>{
   quiet();
   if(++i===n)return done();
   draw();
   if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start'});
  };
  if(get('hear'))get('hear').onclick=()=>speak(t.cues[i]);
  if(get('hint'))get('hint').onclick=()=>{
    const b=get('hint');b.closest('.rm6-line').insertAdjacentHTML('afterend','<p class="rm6-copy">'+t.cues[i]+'</p>');b.disabled=true
  };
 }
 function success(text,voice){
  if(get('hint'))get('hint').disabled=true;
  note(text,'correct');get('next').disabled=false;
  if(voice)speak(voice)
 }
 function choose(key,ok,hint){
  const pool=all('[data-answer]');
  pool.forEach(b=>b.onclick=()=>{
   if(+b.dataset.answer!==key){b.classList.add('rm6-try');b.disabled=true;note(hint,'retry');return}
   pool.forEach(x=>x.disabled=true);b.classList.add('rm6-ok');ok(b);
  });
 }
 function beds(){
  const letter=j=>'abcd'[j];
  const bar=t.keys.map((x,k)=>'<span class="'+(k===i?'rm6-now':'')+'">'+img('mon'+(k+1),'Monster '+(k+1))+'<b>'+(k<i?letter(x):k===i?'?':'·')+'</b></span>').join('');
  show('Monster','Which bedroom is mine?','Listen for frogs. Tap the bedroom. Say its letter.',
   '<div class="rm6-monsters">'+bar+'</div>'+row(small('hear','Listen')+small('hint','Show words','eye'))+
   choices([0,1,2,3],j=>img('room'+(j+1),'Bedroom '+letter(j)),'rm6-beds'));
  const options=all('[data-answer]');
  t.keys.slice(0,i).forEach((key,j)=>{const tile=options[key];tile.disabled=true;tile.classList.add('rm6-matched');tile.insertAdjacentHTML('beforeend',img('mon'+(j+1),'Monster '+(j+1)))});
  choose(t.keys[i],b=>{
    b.classList.add('rm6-matched');b.insertAdjacentHTML('beforeend',img('mon'+(i+1),'Monster '+(i+1)));
    $('.rm6-now b').textContent=letter(t.keys[i]);
    success('Bedroom '+letter(t.keys[i])+'! '+t.cues[i],t.cues[i])
  },t.hints[i]);
  speak(t.cues[i])
 }
 function grammar(){
  const line=t.cues[i],single=line.startsWith('There’s');
  show('Picture','Which words fit?','Choose the beginning. Say the whole sentence.',
   '<div class="rm6-caption">'+img(t.art[i],'Look at the frogs or cats')+'<div>_____ '+line.replace(/^There(?:’s| are) /,'')+'</div></div>'+
   choices([0,1],k=>['There’s','There are'][k])+row(small('hear','Hear the sentence')));
  choose(single?0:1,()=>success(line,line),single?'There is only one. Say “There’s”.':'More than one! Try “There are”.')
 }
 function guess(){
  show('Clue','Which picture is it?','Listen to both clues. Pick a picture. Tell a friend what you see.',
   row(small('hear','Listen')+small('hint','Show words','eye'))+
   choices([1,2,3,4,5,6],j=>img('scene'+j,'Picture '+j),'rm6-scenes'));
  choose(t.keys[i],()=>success('Picture '+t.keys[i]+'! '+t.cues[i]),t.hints[i]);
  speak(t.cues[i])
 }
 function build(){
  const phrase=t.cues[i],parts=phrase.split(' '),order=shuffle(parts.map((a,j)=>j));
  if(order.every((v,j)=>v===j))order.push(order.shift());
  show('Sentence','Make the sentence.','Listen. Tap the words in order. Say the sentence.',
   '<div class="rm6-caption">'+img(t.art[i],'Look at the picture')+'<div class="rm6-slots" aria-live="polite">'+parts.map(()=>'<span>…</span>').join('')+'</div></div>'+
   choices(order,j=>parts[j],'rm6-words')+row(small('hear','Listen')+small('reset','Start over','rotate-ccw')));
  const slots=all('.rm6-slots span');
  let cursor=0;
  all('[data-answer]').forEach(b=>b.onclick=()=>{
   const choice=parts[+b.dataset.answer];
   if(choice!==parts[cursor]){note('Try “'+parts[cursor]+'” next.','retry');return}
   slots[cursor].textContent=choice;slots[cursor].classList.add('rm6-in');cursor++;b.disabled=true;
   if(cursor===parts.length){get('reset').disabled=true;success('Well done! '+phrase,phrase)}
   else{fx('tap');note('')}
  });
  get('reset').onclick=()=>build();speak(phrase)
 }
 function park(){
  return '<div class="rm6-pan"><div class="rm6-map">'+img('park','The street and park from page 73')+'</div></div>';
 }
 function zoom(){
  const b=get('zoom'),pan=$('.rm6-pan');
  b.onclick=()=>{
   const big=pan.classList.toggle('rm6-big');
   b.innerHTML=icon(big?'minus':'plus')+(big?'Fit picture':'Zoom in');
   b.setAttribute('aria-pressed',String(big));
   if(!big)pan.scrollLeft=0
  }
 }
 function street(){
  const chat=t.mode==='chat',phrase=t.cues[i],key=t.keys[i];
  const prompt=chat?'<div class="rm6-question">'+img(t.art[i],'Picture '+(i+1))+'<span>'+phrase+'</span></div>':'<div class="rm6-stickers">'+t.keys.map((k,j)=>'<span class="'+(j===i?'rm6-now':'')+'">'+(j<i?t.answers[k]:j+1)+'</span>').join('')+'</div>';
  show(chat?'Card':'Question',chat?'Ask a friend.':'Which sticker fits?',chat?'Read the question in pairs. Choose the reply. Swap roles.':'Listen. Look at the street and the park. Choose an answer.',
   park()+prompt+row(small('hear',chat?'Hear the question':'Listen')+(chat?'':small('hint','Show words','eye'))+small('zoom','Zoom in','plus'))+
   choices(shuffle(t.sets[i]),j=>t.answers[j])+ (chat?row(btn('reply',icon('volume-2')+'Hear the reply','white','disabled')):''));
  zoom();choose(key,()=>{
   if(chat){get('reply').disabled=false;get('reply').onclick=()=>speak(t.answers[key])}
   else $('.rm6-now').textContent=t.answers[key];
   success(chat?'Now swap roles. '+t.answers[key]:phrase+' '+t.answers[key],t.answers[key])
  },t.hints[i]);
  if(!chat)speak(phrase)
 }
 function starts(){
  const phrase=t.cues[i],key=t.keys[i],rest=phrase.slice(t.prompts[key].length);
  show('Question','Start the question.','Read the last words. Choose the correct beginning.',
   '<div class="rm6-caption">'+img(t.art[i],'Look at the picture')+'<div>_____ '+rest.trim()+'</div></div>'+
   choices([0,1,2],j=>t.prompts[j])+row(small('hear','Hear the question')));
  choose(key,()=>success(phrase+' Ask a friend.',phrase),['Look for “a”. Ask about one thing.','Look for “any”. Ask about more than one.','You need a number. Ask “How many”.'][key])
 }
 function countPark(){
  const points=t.places[i],number=points.length,phrase='There are '+t.numbers[number-1]+' '+t.labels[i]+'.';
  show('Count',t.cues[i],'Count in the picture. Choose a number, then say the answer.',
   park()+row(small('hear','Listen')+small('zoom','Zoom in','plus'))+choices([1,2,3,4,5,6,7,8],j=>j,'rm6-numbers'));
  zoom();choose(number,()=>{
    $('.rm6-map').insertAdjacentHTML('beforeend',points.map(([x,y],j)=>'<b style="left:'+(x/925*100)+'%;top:'+(y/339*100)+'%">'+(j+1)+'</b>').join(''));
    success(phrase,phrase)
  },t.hints[i]);
 }
 const draw=({beds,grammar,guess,build,stick:street,starts,count:countPark,chat:street})[t.mode];draw();
}
