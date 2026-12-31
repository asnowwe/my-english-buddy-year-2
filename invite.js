'use strict';
const invitePages=(()=>{
 const spoken=
[
 "Let’s listen to music.",
 "Let’s paint a picture.",
 "Let’s look for shells.",
 "Let’s take a photo.",
 "Good idea.",
 "I’m not sure.",
 "Sorry, I don’t want to.",
 "Let’s play the guitar.",
 "Let’s catch a fish.",
 "Let’s eat ice cream.",
 "Let’s read a book.",
 "Let’s make a sandcastle.",
 "Let’s play football.",
 "It’s on the sandcastle.",
 "They’re in the blue and yellow toy box.",
 "It’s next to the sandcastle.",
 "They’re in the red toy box.",
 "Where’s the blue book?",
 "Where are the orange books?",
 "It’s in the green bag.",
 "They’re in the black bag.",
 "Ride to the beach.",
 "You’re hot.",
 "Stop and put your helmet on the ground.",
 "Get a big ice cream.",
 "You trip over your helmet.",
 "Goodbye ice cream!"
]
 ;
 const at=a=>a.map(i=>spoken[i]);
 const task=(mode,title,icon,skill,cues,extra={})=>({kind:'invite9',mode,title,icon,skill,cues,...extra});
 const page=(page,title,focus,tip,...tasks)=>({page,title,focus,tip,skills:'LSRW',tasks:tasks.map(t=>({...t,page}))});
 const acts=spoken.slice(7,13),replies=spoken.slice(4,7);
 const books=['blue book','orange books','red books','green books','red book','orange book'];
 const colours=['green','black','yellow','pink','orange','blue'];
 const questions=books.map(s=>(s.endsWith('s')?'Where are':'Where’s')+' the '+s+'?');
 const answers=books.map((s,i)=>(s.endsWith('s')?'They’re':'It’s')+' in the '+colours[i]+' bag.');
 const story=spoken.slice(21),cards=[4,1,5,3,2,0],order=[5,0,4,3,2,1];
 const prompts=[3,0,2,1],keys=[0,1,2,1,2,0],find=[1,4,0,2,5,3];
 const mime=[4,0,2,3,1,5];
 return [
 page(107,'Let’s make plans','Suggest an activity with Let’s. Agree, say you are unsure or say no politely.',
 'Read the four suggestions in the new listening order. Make a thumbs-up sign for yes, shrug for unsure and gently shake your head for no. Accept any of the three replies in the last role-play.',
 task('number','Listen & number','headphones','LS',at(prompts),{ids:prompts}),
 task('verbs','The missing verb','pencil','RW',spoken.slice(0,4),{verbs:['listen','paint','look','take']}),
 task('reply','Three replies','message-circle','LR',keys.map(k=>replies[k]),{acts,replies,keys}),
 task('plan','Act it out','mic','LS',acts,{replies})),
 page(109,'Where is it?','Ask where things are. Use It’s for one thing and They’re for more than one.',
 'Point to the shell and the kites first. Ask pupils to count the books before choosing an answer. Use the colour words if printing in black and white. Cover one bag and ask a partner what is inside.',
 task('spot','Listen & tick','headphones','LR',at([13,14,15,16]),{ids:[0,1,1,0],questions:['Where’s the shell?','Where are the kites?']}),
 task('pair','One or more?','puzzle','RW',questions,{answers,books}),
 task('find','Which bag?','search','LS',find.map(i=>questions[i]),{ids:find,answers,colours,books}),
 task('ask','Question game','mic','RS',questions,{answers,colours,books})),
 page(116,'Goodbye ice cream!','Listen to an action story. Put the events in order. Give instructions and mime actions.',
 'Model every action from a seated position. Pretend to pedal. Use two fingers to act out a trip. Do not let pupils fall. Ask where the girl could put her helmet to keep the path clear.',
 task('film','Watch & act','clapperboard','LS',story,{moves:['Move your fists in circles.','Fan your face.','Lift off an imaginary helmet.','Reach for a pretend cone.','Make two fingers stumble.','Look down and wave goodbye.']}),
 task('picture','Number the story','headphones','LR',story,{cards}),
 task('order','What comes next?','list-ordered','RW',story,{order}),
 task('mime','Mime & guess','gamepad-2','LS',mime.map(k=>acts[k].slice(6,7).toUpperCase()+acts[k].slice(7)),{ids:mime,clues:['Pat the sand. Make a tower.','Strum the strings.','Lick a pretend cone.','Open the pages.','Pull the line up.','Kick a pretend ball.']}))
 ]
})();
function mountInvite9(host,t,api){
 const {fx,icon,done,speak}=api;
 const one=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
 const get=k=>one('[data-in9="'+k+'"]');
 const art=(file,alt='')=>'<img draggable="false" src="art/in9-'+file+'.webp" alt="'+alt+'">';
 const btn=(k,s,ic='',cls='white')=>'<button class="btn '+cls+'" data-in9="'+k+'">'+(ic?icon(ic):'')+s+'</button>';
 const row=(body,cls='')=>'<div class="in9row '+cls+'">'+body+'</div>';
 const opts=(ids,f,cls='')=>row(ids.map(k=>'<button class="in9pick" data-ink="'+k+'">'+f(k)+'</button>').join(''),cls);
 const choices=(words,cls='')=>opts(words.map((_,k)=>k),k=>words[k],cls);
 const hear=(words=false)=>row(btn('hear','Listen','volume-2','lilac')+(words?btn('show','Show words','eye'):'')+'<div class="in9script" hidden></div>');
 const pic=(s,body)=>'<div class="in9pic">'+art(s)+'<div>'+body+'</div></div>';
 const text=s=>'<div class="in9line">'+s+'</div>';
 const n=t.cues.length,answers=[];
 let i=0;
 const cue=()=>t.cues[i];
 function msg(s,state=''){const z=one('.feedback');z.className='feedback '+state;z.textContent=s}
 function win(s,voice=''){fx('yes');msg(s,'correct');get('next').disabled=false;if(voice)speak(voice)}
 function stage(title,sub,body){
  host.innerHTML='<section class="in9"><span class="kicker count">'+(i+1)+' of '+n+'</span><h2>'+title+'</h2><p class="subtle">'+sub+'</p>'+body+'<p class="feedback" role="status"></p>'+row(btn('next',i===n-1?'Finish':'Next',i===n-1?'check':'',''))+'</section>';
  get('next').disabled=true;get('next').onclick=()=>{quiet();if(++i===n)return done();paint();if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start'})};
  if(get('hear'))get('hear').onclick=()=>speak(cue());
  if(get('show'))get('show').onclick=()=>{const s=one('.in9script');s.textContent=cue();s.hidden=!s.hidden;all('.in9bookhint').forEach(z=>z.hidden=s.hidden);get('show').innerHTML=icon('eye')+(s.hidden?'Show words':'Hide words')}
 }
 function pick(right,hint,fn,scope=''){
  const group=all(scope+' [data-ink]');
  group.forEach(b=>b.onclick=()=>{
   const k=+b.dataset.ink;
   if(right!==null&&k!==right){fx('no');b.classList.add('in9no');b.disabled=true;msg(hint,'retry');return}
   group.forEach(z=>z.disabled=true);b.classList.add('in9yes');fn(k,b)
  })
 }
 function number(){
  const film=t.mode==='picture',keys=film?[0,1,2,3,4,5]:t.ids,cards=film?t.cards:[0,1,2,3],id=keys[i];
  const tile=k=>art((film?'f':'d')+k,'Picture '+('ABCDEF'[cards.indexOf(k)]))+'<b>'+(keys.indexOf(k)<i?keys.indexOf(k)+1:'ABCDEF'[cards.indexOf(k)])+'</b>';
  stage(film?'What happens next?':'Listen to the idea.','Listen. Tap the matching picture to add number '+(i+1)+'. Then repeat the line.',hear(true)+opts(cards,tile,film?'in9film':'in9wide'));
  all('[data-ink]').forEach(b=>{if(keys.indexOf(+b.dataset.ink)<i){b.disabled=true;b.classList.add('in9past')}});
  pick(id,'Listen again. Use Show words to help.',(k,b)=>{b.querySelector('b').textContent=i+1;win(cue(),cue())});
  speak(cue())
 }
 function verbs(){
  const phrase=cue().replace(t.verbs[i],'<b>____</b>');
  stage('Finish the suggestion.','Read the line. Choose a verb and say the whole sentence.',pic('d'+i,phrase)+opts([1,3,2,0],k=>t.verbs[k])+hear());
  pick(i,['Use your ears.','Use a brush.','Use your eyes.','Use a camera.'][i],k=>{one('.in9pic b').textContent=t.verbs[k];win(cue(),cue())})
 }
 function reply(){
  stage('What does your friend say?','Read the suggestion. Listen to the reply. Does your friend say yes, maybe or no?',
   pic('a'+i,t.acts[i])+hear(true)+choices(['Yes','Maybe','No']));
  pick(t.keys[i],'“Good idea” means yes. “Not sure” means maybe. Listen again.',()=>win(cue(),cue()));speak(cue())
 }
 function plan(){
  const chunks=cue().slice(6).split(' '),first=chunks.shift(),rest=chunks.join(' ');
  const verbs=['play','catch','eat','read','make'];
  stage('Ask a friend.','Choose the verb. Read the suggestion to a friend. Tap the reply your friend gives.',
   pic('a'+i,'Let’s <b>____</b> '+rest)+choices(verbs)+hear()+'<div class="in9out"></div><div class="in9review"></div>');
  pick(verbs.indexOf(first),'Look at the picture. Tap Listen for help.',()=>{
   one('.in9pic b').textContent=first;speak(cue());msg('Choose any reply. Swap roles next time.');
   one('.in9out').innerHTML=choices(t.replies,'in9reply');
   pick(null,'',k=>{
    answers.push(k);
    if(i===n-1){
     one('.in9review').innerHTML='<h3>Our ideas</h3>'+answers.map((z,j)=>row(btn('try'+j,t.cues[j],'volume-2')+btn('rep'+j,t.replies[z],'volume-2'))).join('');
     answers.forEach((z,j)=>{get('try'+j).onclick=()=>speak(t.cues[j]);get('rep'+j).onclick=()=>speak(t.replies[z])})
    }
    win(i===n-1?'Pick a pair of lines. Read them with your friend.':t.replies[k],t.replies[k])
   },'.in9reply')
  })
 }
 function spot(){
  const key=t.ids[i];
  stage(t.questions[i%2],'Listen to the answer. Read it with Show words if you need help. Pick A or B.',
   hear(true)+opts([0,1],k=>art((i%2?'k':'s')+k,'Picture '+('AB'[k]))+'<b>'+('AB'[k])+'</b>','in9two'));
  pick(key,['Look on top.','Find two colours on the box.','Look beside the castle.','Find a red box.'][i],()=>win(cue(),cue()));speak(cue())
 }
 function pair(){
  const key=+t.books[i].endsWith('s'),q=['Where’s','Where are'],a=['It’s','They’re'];
  stage('How many books?','Choose the start of the question. Then choose the start of the answer.',
   pic('b'+i,'<b>____</b> the '+t.books[i]+'?<br><b>____</b> '+t.answers[i].split(' ').slice(1).join(' '))+choices(q,'in9q')+choices(a,'in9a')+hear());
  const slots=all('.in9pic b'),buttons=all('.in9a button');buttons.forEach(b=>b.disabled=true);
  pick(key,'One book? Use Where’s. More than one? Use Where are.',()=>{
   slots[0].textContent=q[key];speak(cue());msg('Now finish the answer.');buttons.forEach(b=>b.disabled=false)
  },'.in9q');
  pick(key,'Use It’s for one book. Use They’re for books.',()=>{
   slots[1].textContent=a[key];win(t.answers[i],t.answers[i])
  },'.in9a')
 }
 function find(){
  const target=t.ids[i];
  stage('Find the right bag.','Listen to the question. Look at the books, then tap the bag. Say the answer.',hear(true)+opts([0,1,2,3,4,5],k=>art('b'+k,'Bag '+(k+1))+'<small>'+t.colours[k]+' bag<span class="in9bookhint" hidden><br>'+t.books[k]+'</span></small>','in9bags'));
  pick(target,'Check the colour of the book and how many books there are.',()=>win(t.answers[target],t.answers[target]));speak(cue())
 }
 function ask(){
  const word=t.books[i].split(' ')[0];
  const pool=shuffle([i,(i+2)%6,(i+3)%6]);
  stage('The question game','Look at the books. Ask the question. Tap the correct answer and swap roles.',
   pic('b'+i,cue())+hear()+opts(pool,k=>t.answers[k],'in9column'));
  pick(i,'Count the '+word+' books. Now check the bag colour.',()=>win(t.answers[i],t.answers[i]))
 }
 function film(){
  stage('Act out the story.','Listen and repeat. Stay seated. Use your hands to act out each part.',
   pic('f'+i,cue())+hear()+text(t.moves[i])+row(btn('acted','I acted it out!','hand')));
  get('acted').onclick=()=>{get('acted').disabled=true;win('Well done! Say the line once more.',cue())};speak(cue())
 }
 function order(){
  stage('What comes '+(i?'next':'first')+'?','Choose the sentence for this part of the story. Read it aloud.',
   '<div class="in9step">'+art('f'+i,'Story picture '+(i+1))+'</div>'+opts(t.order,k=>'<b>'+(k<i?k+1:'?')+'</b>'+t.cues[k],'in9list')+hear());
  all('[data-ink]').forEach(b=>{if(+b.dataset.ink<i){b.disabled=true;b.classList.add('in9past')}});
  pick(i,'Use the picture. Tap Listen if you need help.',(_,b)=>{b.querySelector('b').textContent=i+1;win(cue(),cue())})
 }
 function mime(){
  const pool=shuffle([i,(i+1)%6,(i+3)%6]);
  stage('Can you guess?','Read the clue. Mime it for a friend. Ask your friend to find the instruction. Then swap roles.',
   text(t.clues[i])+opts(pool,k=>t.cues[k],'in9column')+'<div class="in9out"></div>');
  pick(i,'Watch the mime again. What is your friend doing?',()=>{
   speak(cue());one('.in9out').innerHTML=pic('a'+t.ids[i],cue())+row(btn('repeat','Listen','volume-2')+btn('swap','We swapped!','users-round'));
   msg('Give the instruction. Let your partner mime it.');
   get('repeat').onclick=()=>speak(cue());get('swap').onclick=()=>{get('swap').disabled=true;win('Great teamwork!')}
  })
 }
 const paint={number,picture:number,verbs,reply,plan,spot,pair,find,ask,film,order,mime}[t.mode];paint();return ()=>quiet()
}
