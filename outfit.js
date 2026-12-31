'use strict';
/* Unit 7. Reading the bus scene and acting out the four sticker cards. */
const outfitPages=(()=>{
 const script=[
"Naomi is wearing a black skirt.",
"James is wearing a red hat.",
"David is wearing a blue and red sweater.",
"Oscar is wearing a blue cap.",
"Amy is wearing a blue skirt and red socks.",
"Hannah is wearing green socks and black trainers.",
"I’m wearing a green sweater and a red hat.",
"I’m wearing a yellow cap and a blue skirt.",
"I’m wearing a blue sweater and a black skirt.",
"I’m wearing a black cap and blue trousers.",
"I’m wearing a white hat and a black jacket.",
"I’m wearing a green hat and a black skirt.",
"James is wearing a black cap.",
"David is wearing a green sweater.",
"Oscar is wearing a white hat.",
"Hannah is wearing green trainers.",
"Is Tom riding a pony?",
"Is Emma playing the piano?",
"Is Kylie eating a banana?",
"Is Fred playing football?",
"No, I think he’s riding a bike.",
"Yes, I think she’s playing the piano.",
"No, I think she’s eating an apple.",
"Yes, I think he’s playing football.",
"She’s wearing a yellow T-shirt. She’s eating an apple.",
"He’s wearing a blue helmet. He’s riding a bike.",
"He’s wearing blue trousers. He’s playing football.",
"She’s wearing a purple sweater. She’s playing the piano.",
"Who am I?"
];
 const names=['Naomi','James','David','Oscar','Amy','Hannah'],stars=['Tom','Emma','Kylie','Fred'];
 const task=(mode,title,icon,skill,properties)=>({kind:'outfit7',mode,title,icon,skill,...properties});
 const page=(page,title,focus,tip,...tasks)=>({page,title,skills:'LSRW',focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const edits=[1,2,3,5];
 const acts=['riding a bike','playing the piano','eating an apple','playing football'];
 const clothes=['a blue helmet, a green jacket, black trousers and red shoes','a purple sweater and a black skirt','a yellow T-shirt','a red and yellow sweater and blue trousers'];
 const sample=stars.map((name,j)=>[name+' is wearing '+clothes[j]+'.',(j===0||j===3?'He':'She')+' is '+acts[j]+'.']);
 const corrections=script.slice(0,6);edits.forEach((j,k)=>corrections[j]=script[k+12]);
 return [
  page(88,'At the school bus','Find six children by their clothes. Read each sentence and check both the colour and the item.',
   'Point to the name on each hat. Give a clue, then let partners find the child. For sentences with “and”, check both parts. Amy has red socks and blue shoes. Hannah’s trainers are green.',
   task('find','Who is it?','headphones','LS',{names,cues:script.slice(6,12),keys:[2,4,0,1,3,5],hints:['Find a red hat.','Look for a yellow cap.','Look for a blue sweater.','Look for a black cap.','Find a white hat.','Find a green hat.']}),
   task('check','Yes or no?','book-open','RS',{names,cues:script.slice(0,6),keys:[1,0,0,0,1,0],corrections,hints:['Look just below her sweater.','Look at his cap.','Check the colour of his sweater.','Look at his hat.','Look at the skirt and the socks.','Look at her trainers.']}),
   task('fix','Fix the words','puzzle','RW',{names:edits.map(j=>names[j]),cues:edits.map(j=>script[j]),corrections:script.slice(12,16),options:[['a black cap','a blue cap','a yellow cap'],['a green sweater','a red sweater','a black sweater'],['a white hat','a black hat','a green hat'],['green trainers','red trainers','blue trainers']]}),
   task('colour','Write a colour','pencil','RW',{names,attrs:['skirt','cap','sweater','hat','skirt','trainers'],keys:['black','black','green','white','blue','green'],cues:corrections})),
  page(89,'Guess the action','Ask about the shadows. Match each sticker, write about the clothes and act out an action.',
   'Show the shadows before the stickers. Invite a guess with “I think”. Use the four new clues twice. Model two sentences about Tom. For the mime, hide the picture before the partner guesses. Pupils can also act with their hands.',
   task('shadows','Ask & guess','message-circle','LS',{names:stars,verbs:['ride','play','eat','play'],cues:script.slice(16,20),answers:script.slice(20,24),others:['Yes, I think he’s riding a pony.','No, I think she’s playing football.','Yes, I think she’s eating a banana.','No, I think he’s playing the piano.'],hints:['Look at the wheels.','Look at her fingers.','Look at the green fruit.','Look at the ball.']}),
   task('stickers','Listen & stick','headphones','LS',{names:stars,cues:script.slice(24,28),keys:[2,0,3,1],hints:['Find the fruit.','Find the helmet.','Look for a ball.','Find the piano.']}),
   task('write','My two lines','pencil','RW',{names:stars,sample,clothes,acts}),
   task('mime','Mime & guess','hand','LS',{names:stars,acts,moves:['Hold the handlebars. Pedal with your feet.','Sit tall. Tap the keys with your fingers.','Hold the fruit. Take a big pretend bite.','Look at the ball. Pretend to kick it.'],prompt:script[28]}))
 ];
})();

function mountOutfit7(host,t,api){
 const {speak,icon,fx,done}=api;
 const get=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s)),by=k=>get('[data-of="'+k+'"]');
 const img=(key,alt='')=>'<img alt="'+alt+'" src="art/of7-'+key+'.webp" draggable="false">';
 const button=(k,text,cls='white',extra='')=>'<button type="button" class="btn '+cls+'" data-of="'+k+'" '+extra+'>'+text+'</button>';
 const row=content=>'<div class="row of7-row">'+content+'</div>';
 const hear=label=>button('hear',icon('volume-2')+label,'lilac');
 const listen=()=>row(hear('Listen')+button('show',icon('eye')+'Show words'))+'<p hidden class="of7-bubble">'+t.cues[i]+'</p>';
 const card=(j,label,extra='')=>'<button type="button" class="of7-card" data-j="'+j+'" '+extra+'>'+label+'</button>';
 const set=(items,cls='')=>'<div class="of7-cards '+cls+'">'+items.join('')+'</div>';
 const panel=(image,content)=>'<div class="of7-panel">'+image+'<div>'+content+'</div></div>';
 const list=t.names.map((_,j)=>j),order=t.mode==='mime'?shuffle(list):list;
 let i=0,selected=-1;
 const count=t.mode==='write'?2:list.length;
 function message(s,kind=''){
  const node=get('.feedback');node.textContent=s;node.className='feedback '+kind;
  if(kind)fx(kind==='correct'?'yes':'no');
 }
 function win(s,voice){
  by('next').disabled=false;
  message(s,'correct');
  if(voice)speak(voice)
 }
 function show(unit,title,help,html){
  host.innerHTML='<div class="of7"><div class="kicker count">'+unit+' '+(i+1)+' of '+count+'</div><h2>'+title+'</h2><p class="subtle">'+help+'</p>'+html+'<p class="feedback" role="status"></p>'+row(button('next',i===count-1?icon('check')+'Finish':'Next','','disabled'))+'</div>';
  if(by('hear'))by('hear').onclick=()=>speak(t.cues[i]);
  if(by('show'))by('show').onclick=()=>{get('.of7-bubble').hidden=false;by('show').disabled=true};
  by('next').onclick=()=>{
   quiet();if(++i===count)return done();
   draw();if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start'})
  };
 }
 function choose(key,correct,hint){
  const cards=all('[data-j]');
  cards.forEach(b=>b.onclick=()=>{
   if(+b.dataset.j!==key){b.disabled=true;b.classList.add('of7-try');message(hint,'retry');return}
   cards.forEach(node=>node.disabled=true);b.classList.add('of7-ok');correct(b)
  });
 }
 function find(){
  const key=t.keys[i];
  show('Clue','Who is speaking?','Listen for two clues. Tap a child. Say the name.',
    listen()+set(list.map(j=>card(j,img(t.names[j])+t.names[j])),'of7-children'));
  choose(key,()=>win(t.names[key]+'! '+t.cues[i],t.cues[i]),t.hints[i]);speak(t.cues[i]);
 }
 function check(){
  const key=t.keys[i],phrase=t.corrections[i];
  show('Sentence','Is it true?','Read the sentence. Check every word. Say yes or no.',
   panel(img(t.names[i],t.names[i]),t.cues[i]+row(hear('Listen')))+set([card(1,'Yes'),card(0,'No')]));
  choose(key,()=>win((key?'Yes! ':'No. ')+phrase,phrase),t.hints[i])
 }
 function fix(){
  const start=t.names[i]+' is wearing ',end=t.cues[i].slice(start.length,-1);
  show('Change','Can you fix it?','Read the mistake. Choose the right words. Say the new sentence.',
   panel(img(t.names[i],t.names[i]),'<span>'+start+'<del>'+end+'</del>.</span><div class="of7-new">'+start+' ______.</div>')+
   set(shuffle([0,1,2]).map(j=>card(j,t.options[i][j])))+row(button('hear',icon('volume-2')+'Hear my answer','lilac','disabled')));
  choose(0,()=>{
   get('.of7-new').textContent=t.corrections[i];by('hear').disabled=false;
   by('hear').onclick=()=>speak(t.corrections[i]);win('Your turn. Read the new sentence aloud.',t.corrections[i])
  },'Check the colour of the '+t.options[i][0].split(' ').pop()+'.')
 }
 function colour(){
  const key=t.keys[i],label=t.names[i]+'’s '+t.attrs[i];
  show('Colour','What colour is it?','Write the colour. Use the word bank if you need help.',
   panel(img(t.names[i],t.names[i]),label+'<input aria-label="Colour" maxlength="12" type="text" autocomplete="off" spellcheck="false" placeholder="Write here">'+row(button('check','Check','')+button('bank',icon('lightbulb')+'Word bank')))+
   '<div hidden class="of7-bank">'+set(['red','green','black','yellow','white','blue'].map((word,j)=>card(j,word)))+'</div>');
  const field=get('input');
  by('bank').onclick=()=>{get('.of7-bank').hidden=false;by('bank').disabled=true};
  field.onkeydown=e=>{if(e.key==='Enter')by('check').click()};
  all('[data-j]').forEach(b=>b.onclick=()=>{field.value=b.textContent;message('Read your word. Tap Check.')});
  by('check').onclick=()=>{
   const s=field.value.trim().toLowerCase();if(!s)return message('Write a word or open the word bank.');
   if(s!==key)return message('Look again. The word starts with “'+key[0]+'”.','retry');
   field.value=key;field.disabled=true;get('.of7-bank').hidden=true;by('bank').disabled=true;by('check').disabled=true;
   win(t.cues[i],t.cues[i])
  }
 }
 function shadows(){
  const name=t.names[i];
  show('Shadow','What do you think?','Ask the question. Guess out loud. Look at the sticker to check.',
   panel(img(name+'-shadow',name+' • '+t.verbs[i]),t.cues[i]+row(hear('Listen')+button('reveal',icon('eye')+'See sticker')))+
   '<div hidden class="of7-replies"><p>Choose the reply. Say it to a friend.</p>'+set(shuffle([card(0,t.answers[i]),card(1,t.others[i])]))+'</div>');
  by('reveal').onclick=()=>{
   by('reveal').disabled=true;get('.of7-panel img').src='art/of7-'+name+'.webp';get('.of7-replies').hidden=false
  };
  choose(0,()=>win(t.answers[i],t.answers[i]),t.hints[i])
 }
 function stickers(){
  const key=t.keys[i],name=t.names[key];
  const tray=list.map(j=>'<div class="of7-stamp">'+img(t.names[j]+(t.keys.slice(0,i).includes(j)?'':'-shadow'))+t.names[j]+'</div>');
  const choices=[1,3,0,2].map((j,k)=>card(j,img(t.names[j],'Sticker '+'ABCD'[k]),t.keys.slice(0,i).includes(j)?'disabled':''));
  show('Sticker','Listen and stick.','Listen for clothes and an action. Tap the matching sticker.',
   set(tray,'of7-tray')+listen()+set(choices,'of7-choices'));
  choose(key,()=>{
   const stamp=all('.of7-stamp')[key];stamp.innerHTML=img(name)+name;stamp.classList.add('of7-ok');
   win(name+'! '+t.cues[i])
  },t.hints[i]);speak(t.cues[i])
 }
 function write(){
  if(selected<0){
    host.innerHTML='<div class="of7"><h2>Choose a person.</h2><p class="subtle">Write about the clothes. Then write about the action.</p>'+
      set(list.map(j=>card(j,img(j===0?'bike':t.names[j])+t.names[j])),'of7-pick')+'</div>';
    all('[data-j]').forEach(b=>b.onclick=()=>{selected=+b.dataset.j;write()});return
  }
  const k=selected,s=t.sample[k][i],words=s.split(' '),name=t.names[k],art=k===0?'bike':name;
  let cursor=0;
  show('Sentence',i?'What is '+name+' doing?':'What is '+name+' wearing?','Tap the words in order. Read your sentence to a friend.',
   panel(img(art,name),'<div class="of7-words" aria-live="polite">'+words.map(()=>'<span>…</span>').join('')+'</div>')+
   set(shuffle(words.map((word,j)=>card(j,word))),'of7-pieces')+row(button('model',icon('lightbulb')+'Show model')+button('reset',icon('rotate-ccw')+'Start over'))+
   '<p hidden class="of7-bubble">'+s+'</p>');
  by('model').onclick=()=>{by('model').disabled=true;get('.of7-bubble').hidden=false};
  by('reset').onclick=write;
  all('[data-j]').forEach(b=>b.onclick=()=>{
   if(b.textContent!==words[cursor])return message('Try “'+words[cursor]+'” next.','retry');
   b.disabled=true;const slot=all('.of7-words span')[cursor++];slot.textContent=b.textContent;slot.classList.add('of7-in');
   if(cursor===words.length){by('reset').disabled=true;win(t.sample[k].slice(0,i+1).join(' '),s)}
   else{message('');fx('tap')}
  })
 }
 function mime(){
  const k=order[i],name=t.names[k];
  show('Turn','My secret action','Player 2, look away. Player 1, read your card and hide it.',
    panel(img(name,'Your action'),t.moves[k])+
    row(button('hide',icon('eye-off')+'Hide my card','lilac'))+'<div class="of7-guess" hidden><h3>Who am I?</h3><p>Act it out. Ask a friend to choose a name.</p>'+
    set(list.map(j=>card(j,'You’re '+t.names[j]+'!')))+row(button('clue','Show a clue'))+'</div>');
  by('hide').onclick=()=>{
    get('.of7-panel').hidden=true;by('hide').hidden=true;get('.of7-guess').hidden=false;speak(t.prompt)
  };
  by('clue').onclick=()=>{by('clue').disabled=true;get('.of7-panel').hidden=false};
  choose(k,()=>{
    get('.of7-panel').hidden=false;by('clue').disabled=true;
    win('You’re '+name+'! You’re '+t.acts[k]+'. '+(i<count-1?'Swap roles.':'Well done!'))
  },'Try the action again. Ask for a clue.')
 }
 const draw=({find,check,fix,colour,shadows,stickers,write,mime})[t.mode];
 draw()
}

