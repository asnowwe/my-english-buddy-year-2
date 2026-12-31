'use strict';
/* Classroom listening, picture reading and the two drawing projects. */
const creaturePages=(()=>{
 const voice=
[
"Can Patch swim? Yes, he can.",
"Can Sue ride a bike? No, she can’t.",
"Can Coco stand on one leg? Yes, he can.",
"Patch can swim.",
"Patch can’t swim.",
"Sue can ride a bike.",
"Sue can’t ride a bike.",
"Coco can stand on one leg.",
"Coco can’t stand on one leg.",
"Can you play the piano?",
"Can you speak Spanish?",
"Can you ride a horse?",
"Can you play the guitar?",
"Yes, I can.",
"No, I can’t.",
"I’m an Octo. I’ve got one head, two legs and eight arms. I can dance.",
"I’m a Klump. I’ve got two heads and six legs. I can run fast, but I can’t jump.",
"I’m a Dook. I’ve got two heads, five legs and ten feet. I can jump.",
"I’m a Zak. I’ve got one head, eight legs and four wings. I can fly, but I can’t jump.",
"I’ve got eight arms.",
"I’ve got six legs.",
"I’ve got ten feet.",
"I’ve got four wings.",
"I can dance.",
"I can run fast.",
"I can jump.",
"I can fly.",
"Imagine a robot pet. It’s got a square head.",
"It’s got two big ears and four legs.",
"It’s got a long tail. The tail is blue.",
"It can dance. What can your robot pet do?",
"My robot pet is a cat.",
"Its name is Pip.",
"It’s got a long nose and big ears.",
"It’s got eight thin legs and a round body.",
"It’s got a beak and two wings.",
"It’s got four legs, whiskers and a long tail.",
"It can dance."
]
 ;
 const task=(mode,title,icon,skill,x={})=>({kind:'creature8',mode,title,icon,skill,...x});
 const page=(page,title,focus,tip,...tasks)=>({page,title,skills:'LSRW',focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const names=['Octo','Klump','Dook','Zak'],keys=[3,0,1,2],pets=['bird','spider','cat','elephant'];
 const qs=voice.slice(9,13),lines=voice.slice(3,9),lane=[5,0,2,4,1,3];
 return [
  page(100,'Can you do it?','Listen to Patch, Sue and Coco. Ask a friend about four things they can do.',
   'Read each new dialogue twice. Let pupils point to a picture and then repeat the answer. For the interview, a partner can use a nickname, an initial or a puppet. Accept honest yes and no answers.',
   task('tick','Listen & tick','headphones','LS',{cues:voice.slice(0,3),keys:[0,1,0],lines}),
   task('ability','Can or can’t?','book-open','RS',{lane,cues:lane.map(k=>lines[k])}),
   task('questions','Build a question','puzzle','WS',{cues:qs}),
   task('survey','Ask a friend','users-round','LS',{cues:qs,answers:voice.slice(13,15)})),
  page(101,'Funny animals','Match four animals with their descriptions. Count body parts. Draw a new animal and describe it.',
   'Point to a head, a leg and a foot. Contrast one foot with two feet. Help pupils underline number words before matching. Let them plan and draw an imaginary animal. Ask a partner to check the picture against the description.',
   task('match','Read & match','book-open','R',{names,keys,cues:voice.slice(15,19)}),
   task('count','Count & write','pencil','RW',{names,keys,cues:voice.slice(19,23),numbers:['eight','six','ten','four'],parts:['arms','legs','feet','wings']}),
   task('talent','What can I do?','message-circle','RS',{names,keys,cues:voice.slice(23,27),lines:voice.slice(15,19),actions:['dance','run fast','jump','fly']}),
   task('invent','Draw & describe','brush','WS')),
  page(104,'My robot pet','Imagine and draw a robot pet. Write a description. Listen to the clues and guess four pets.',
   'Read the new four-part listening script slowly. Invite pupils to imagine their own pet and draw it. Their drawing carries over to the writing task in this open tab. Encourage a made-up pet name. Let partners read their clues before showing their pictures.',
   task('imagine','Listen & imagine','headphones','LS',{cues:voice.slice(27,31),stems:['What shape is the head?','How many legs has it got?','What colour is the tail?','What can it do?'],choices:[['square','round','long'],['four','six','two'],['blue','red','green'],['dance','sleep','run']]}),
   task('paint','Draw my pet','palette','WS',{pets}),
   task('write','My pet card','pencil-line','WS',{pets,example:[voice[31],voice[28],voice[37],voice[32]]}),
   task('guess','Guess my pet','ear','LS',{pets,cues:voice.slice(33,37),keys:[3,1,0,2]}))
 ];
})();
// Retain only the two artworks and made-up descriptions while this document is open.
const cr8Art={invent:{paths:[]},pet:{paths:[]}};
function mountCreature8(host,t,api){
 const {speak,fx,icon,done}=api;
 const get=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s)),by=k=>get('[data-cr="'+k+'"]');
 const img=(name,alt='')=>'<img draggable="false" src="art/cr8-'+name+'.webp" alt="'+alt+'">';
 const button=(k,label,ic='',cls='white',extra='')=>'<button type="button" data-cr="'+k+'" class="btn '+cls+'" '+extra+'>'+(ic?icon(ic):'')+label+'</button>';
 const row=s=>'<div class="row crRow">'+s+'</div>';
 const card=(j,s)=>'<button type="button" class="crChoice" data-n="'+j+'">'+s+'</button>';
 const list=(arr,cs='')=>'<div class="crList '+cs+'">'+arr.join('')+'</div>';
 const hear=()=>button('hear','Listen','volume-2','lilac');
 const listen=()=>row(hear()+button('reveal','Show words','eye'))+'<p class="crSpeech" hidden>'+t.cues[i]+'</p>';
 const panel=(pic,s)=>'<div class="crPanel">'+pic+'<div>'+s+'</div></div>';
 const data=t.mode==='invent'?cr8Art.invent:cr8Art.pet;
 let i=0,n=t.cues?.length||1,results=[];
 const message=(s,c='')=>{const el=get('.feedback');el.className='feedback '+c;el.textContent=s;if(c)fx(c==='retry'?'no':'yes')};
 const retry=s=>message(s,'retry');
 const win=(s,voice)=>{by('next').disabled=false;message(s,'correct');if(voice)speak(voice)};
 function show(type,title,help,body,caption=null){
  quiet();
  host.innerHTML='<section class="crStage"><div class="kicker count">'+type+(n>1?' '+(i+1)+' of '+n:'')+'</div><h2>'+title+'</h2><p class="subtle">'+help+'</p>'+body+'<p class="feedback" role="status"></p>'+row(button('next',caption||(i===n-1?'Finish':'Next'),i===n-1?'check':'chevron-right','','disabled'))+'</section>';
  if(by('hear'))by('hear').onclick=()=>speak(t.cues[i]);
  if(by('reveal'))by('reveal').onclick=()=>{const el=get('.crSpeech');el.hidden=!el.hidden;by('reveal').innerHTML=icon('eye')+(el.hidden?'Show words':'Hide words')};
  by('next').onclick=()=>{quiet();if(++i===n){done();return}render();if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start'})};
 }
 function choose(key,hint,ok){
  const arr=all('[data-n]');
  arr.forEach(b=>b.onclick=()=>{
   if(+b.dataset.n!==key){b.classList.add('crTry');b.disabled=true;retry(hint);return}
   arr.forEach(x=>x.disabled=true);b.classList.add('crGood');ok(b)
  });
 }
 function tick(){
  const key=t.keys[i],q=t.cues[i].split('?')[0]+'?';
  show('Question',q,'Listen to the question and answer. Choose A or B. Repeat the answer.',
   listen()+list([0,1].map(j=>card(j,img('lane'+(2*i+j))+'<span>'+'AB'[j]+'</span>')),'crTwo'));
  choose(key,'Listen for “yes” or “no”. Look at the two pictures.',b=>{b.querySelector('span').textContent='✓ '+b.querySelector('span').textContent;const s=t.lines[2*i+key];win('Say it. '+s,s)});
  speak(t.cues[i])
 }
 function ability(){
  const picture=t.lane[i],s=t.cues[i],hint=['Look for a smile or splashes.','Is Sue on the bike?','Is Coco steady or wobbling?'][Math.floor(picture/2)];
  show('Picture','Can or can’t?','Look first. Choose a word and say the sentence.',panel(img('lane'+picture,'Picture '+(i+1)),'<p class="crPhrase">'+s.replace(/can(’t)?/,'___')+'</p>'+row(button('sound','Hear the sentence','volume-2','white','disabled')))+list([card(0,'can'),card(1,'can’t')]));
  by('sound').onclick=()=>speak(s);
  choose(picture%2,hint,()=>{get('.crPhrase').textContent=s;by('sound').disabled=false;win('Read the whole sentence aloud.',s)})
 }
 function questions(){
  const s=t.cues[i],words=s.split(' ');let at=0;
  const choices=shuffle(words.map((w,k)=>card(k,w)));
  show('Question','Can you …?','Tap the words in order. Read your question aloud.',panel(img('do'+i,'Action '+(i+1)),'<div class="crWords">'+words.map(()=>'<span>…</span>').join('')+'</div>')+list(choices)+row(hear()+button('reset','Start over','rotate-ccw')));
  by('reset').onclick=questions;
  all('[data-n]').forEach(b=>b.onclick=()=>{
   if(+b.dataset.n!==at)return retry(at===0?'Begin with a capital letter.':'Try “'+words[at]+'” next.');
   b.disabled=true;all('.crWords span')[at++].textContent=b.textContent;
   if(at===words.length){by('reset').disabled=true;win('Ask your friend. '+s,s)}else{fx('tap');message('')}
  });
 }
 function survey(){
  const s=t.cues[i];
  show('Interview','Ask a friend.','Read the question. Tap the answer you hear. You can ask a puppet, too.',
   panel(img('do'+i,'Action '+(i+1)),s+row(hear()))+'<label class="crInitial">Partner’s initials (optional)<input aria-label="Partner initials" type="text" maxlength="3" spellcheck="false" autocomplete="off"></label>'+list(t.answers.map((v,j)=>card(j,v)))+'<div class="crAnswers"></div>');
  const summaries=()=>{get('.crAnswers').innerHTML=results.map((r,j)=>'<span>'+t.cues[j]+' <b>'+r.initials+t.answers[r.reply]+'</b></span>').join('')};
  summaries();get('input').oninput=()=>{by('next').disabled=true;message('Tap the answer again.')};
  all('[data-n]').forEach(b=>b.onclick=()=>{
   const j=+b.dataset.n;const initial=get('input').value.replace(/[^a-z]/gi,'').toUpperCase();results[i]={reply:j,initials:initial?initial+' · ':''};all('[data-n]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));summaries();
   win(i===3?'Swap roles and ask again.':'Say the answer. '+t.answers[j],t.answers[j])
  })
 }
 function match(){
  show('Animal','Which animal am I?','Read about the body parts. Choose the matching picture.','<p class="crSpeech">'+t.cues[i]+'</p>'+row(hear())+list([0,1,2,3].map(j=>card(j,img('m'+j)+'Picture '+(j+1))),'crFour'));
  choose(t.keys[i],['Find eight arms.','Look for six shoes.','Count ten feet.','Look for wings.'][i],()=>win(t.names[i]+' is in picture '+(t.keys[i]+1)+'.',t.cues[i]))
 }
 function count(){
  const key=t.numbers[i],name=t.names[i],part=t.parts[i];
  show('Animal','How many '+part+'?','Count and write the number in words. You can tap a word for help.',
   panel(img('m'+t.keys[i],name),'<b>'+name+'</b><div>I’ve got <input maxlength="8" type="text" aria-label="Number in words" autocomplete="off" spellcheck="false"> '+part+'.</div>'+row(button('check','Check','check','')+button('bank','Word bank','lightbulb')))+
   '<div class="crBank" hidden>'+list(['two','four','five','six','eight','ten'].map((s,j)=>card(j,s)))+'</div>');
  const input=get('input');
  by('bank').onclick=()=>{get('.crBank').hidden=false;by('bank').disabled=true};
  all('[data-n]').forEach(b=>b.onclick=()=>{input.value=b.textContent;message('Tap Check to try your word.')});
  input.onkeydown=e=>{if(e.key==='Enter')by('check').click()};
  by('check').onclick=()=>{
   if(input.value.toLowerCase().trim()!==key)return retry('Count the '+part+'. The word starts with “'+key[0]+'”.');
   input.value=key;input.disabled=by('bank').disabled=by('check').disabled=true;get('.crBank').hidden=true;
   win(t.cues[i],t.cues[i])
  }
 }
 function talent(){
  const name=t.names[i];
  show('Creature',name+' says …','Read the description. Choose what the animal can do.',
    panel(img('m'+t.keys[i],name),t.lines[i]+row(hear()))+list(shuffle([i,(i+1)%4,(i+2)%4]).map(j=>card(j,'I can '+t.actions[j]+'.'))));
  by('hear').onclick=()=>speak(t.lines[i]);
  choose(i,'Look for “I can”. Check that it does not say “I can’t”.',()=>win('Say it as '+name+'. '+t.cues[i],t.cues[i]))
 }
 function imagine(){
  show('Clue','Picture it in your mind.','Listen to a clue about a robot pet. Choose the answer. Then repeat the clue.',
    listen()+panel(img('think','Imagine your pet'),t.stems[i])+list(shuffle([0,1,2]).map(k=>card(k,t.choices[i][k]))));
  choose(0,'Listen again for the '+['shape','number','colour','action'][i]+'.',()=>win(i===3?'Now tell a friend what your pet can do.':'Yes! '+t.cues[i],t.cues[i]));speak(t.cues[i])
 }
 function guess(){
  show('Pet','Which robot pet is it?','Listen to the clue. Choose a picture and say your own clue for a friend.',
   listen()+list(t.pets.map((p,j)=>card(j,img('pet'+j)+p)),'crFour crPets'));
  choose(t.keys[i],['Find the trunk.','Count eight legs.','Look for a beak.','Find the whiskers.'][i],()=>win('It’s '+(t.keys[i]===3?'an ':'a ')+t.pets[t.keys[i]]+'! Your turn to give a clue.'));speak(t.cues[i])
 }
 const pick=(key,what,opts)=>'<select data-key="'+key+'" aria-label="'+what+'"><option value="">'+what+'</option>'+opts.map(s=>'<option>'+s+'</option>').join('')+'</select>';
 const text=(key,what)=>'<input data-key="'+key+'" aria-label="'+what+'" placeholder="'+what+'" maxlength="14" type="text" autocomplete="off">';
 const petTypes=['a bird','a spider','a cat','an elephant','a dog','a rabbit','a fish','a dinosaur','a turtle','a mouse'];
 const actions=['dance','fly','jump','swim','run fast','sing','skip','climb','play the piano'];
 const colours=['red','blue','green','pink','purple','orange','yellow','brown','black','grey'];
 const field=k=>get('[data-key="'+k+'"]');
 function restore(){
  all('[data-key]').forEach(f=>{const k=f.dataset.key;f.value=data[k]||'';f.oninput=f.onchange=()=>{data[k]=f.value;by('next').disabled=true;message('');if(by('preview'))by('preview').hidden=true}})
 }
 function canvasView(canvas,readonly=false){
  const ctx=canvas.getContext('2d'),paths=data.paths,w=canvas.width,h=canvas.height;
  let colour='#23384d',id=null,last=null,keyboard=false,x=w/2,y=h/2;
  const mark=(s,a,b)=>{ctx.beginPath();ctx.lineWidth=s.size;ctx.lineJoin=ctx.lineCap='round';ctx.fillStyle=ctx.strokeStyle=s.colour;ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();if(a===b){ctx.beginPath();ctx.arc(...a,s.size/2,0,Math.PI*2);ctx.fill()}};
  function repaint(){
   ctx.fillStyle='#ffffff';ctx.fillRect(0,0,w,h);
   paths.forEach(s=>s.p.forEach((p,j)=>mark(s,s.p[j-1]||p,p)));
   if(keyboard){ctx.beginPath();ctx.strokeStyle='#1285c8';ctx.lineWidth=3;ctx.arc(x,y,12,0,Math.PI*2);ctx.stroke()}
   if(!readonly)by('undo').disabled=by('clear').disabled=!paths.length;
  }
  repaint();if(readonly)return;
  function start(p){
   last={colour,size:colour==='#ffffff'?36:7,p:[p]};paths.push(last);mark(last,p,p);
   by('undo').disabled=by('clear').disabled=by('save').disabled=false;by('next').disabled=true;message('')
  }
  function move(p){if(last){mark(last,last.p.at(-1),p);last.p.push(p)}}
  function point(e){const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*w/b.width,(e.clientY-b.top)*h/b.height]}
  canvas.onpointerdown=e=>{if(e.button||id!==null)return;e.preventDefault();if(keyboard){keyboard=false;repaint()}canvas.setPointerCapture(e.pointerId);id=e.pointerId;start(point(e))};
  canvas.onpointermove=e=>{if(id===e.pointerId)move(point(e))};
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(id===e.pointerId){last=null;id=null}};
  canvas.onkeydown=e=>{
   const delta={ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowRight:[1,0],ArrowDown:[0,1]}[e.key];if(!delta&&e.key!==' ')return;
   e.preventDefault();keyboard=true;
   if(delta){x=Math.min(w-4,Math.max(4,x+delta[0]*16));y=Math.min(h-4,Math.max(4,y+delta[1]*16));move([x,y])}
   else if(!e.repeat){if(last)last=null;else start([x,y])}
   repaint()
  };
  canvas.onblur=()=>{if(keyboard){last=null;keyboard=false;repaint()}};
  all('[data-ink]').forEach(b=>b.onclick=()=>{colour=b.dataset.ink;all('[data-ink]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)))});
  const update=()=>{by('next').disabled=true;by('save').disabled=!paths.length;message('');repaint()};
  by('undo').onclick=()=>{paths.pop();update()};by('clear').onclick=()=>{paths.length=0;update()};update()
 }
 function save(canvas,lines){
  const temp=document.createElement('canvas');temp.width=960;temp.height=canvas.height+68+lines.length*44;
  const ctx=temp.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,temp.width,temp.height);if(canvas.height)ctx.drawImage(canvas,0,0);
  ctx.font='bold 31px sans-serif';ctx.fillStyle='#17385d';lines.forEach((s,k)=>ctx.fillText(s,30,canvas.height+41+44*k,900));
  ctx.font='22px sans-serif';ctx.fillStyle='#077565';ctx.fillText('My English Buddy Year 2   •   Mr. Asnawi Romly',31,temp.height-17);
  const a=document.createElement('a');a.href=temp.toDataURL('image/png');a.download=t.mode==='invent'?'My-funny-animal.png':'My-robot-pet.png';a.click()
 }
 function draw(){
  const invent=t.mode==='invent',palette=['#23384d','#de4138','#ee7c31','#f5bc20','#169968','#227add','#8f52c9','#eb5599','#8a592d','#72899b','#ffffff'];
  const names=['Black','Red','Orange','Yellow','Green','Blue','Purple','Pink','Brown','Grey','Eraser'];
  const controls=palette.map((v,j)=>'<button type="button" class="crInk" data-ink="'+v+'" aria-pressed="'+(j===0)+'" style="background:'+v+'" aria-label="'+names[j]+'" title="'+names[j]+'">'+(j===10?icon('eraser'):'')+'</button>').join('');
  const tools=row(controls)+row(button('undo','Undo','undo-2')+button('clear','Clear','rotate-ccw')+button('save','Save picture','download'));
  const numbers=['one','two','three','four','five','six','seven','eight','nine','ten'];
  const what=invent?'<p>My name is '+text('name','Name')+'.</p><p>I’ve got '+pick('heads','How many heads?',numbers)+' <span data-part="heads">heads</span>.</p><p>I’ve got '+pick('legs','How many legs?',numbers)+' <span data-part="legs">legs</span>.</p><p>I’m '+pick('colour','Colour',colours)+'.</p><p>I can '+pick('action','Action',actions)+'.</p>':
  '<p>My robot pet is '+pick('type','Pet',petTypes)+'.</p><p>Draw its head and body. Add legs, wings or a tail. Give it a robot part.</p><p>Give it a name.</p><p>'+text('name','Pet name')+'</p>';
  show('Art studio',invent?'My funny animal':'My robot pet',invent?'Invent a name. Draw a funny animal. Tell a friend about it.':'Choose a pet. Draw it your way. Use your picture in the next activity.',
   '<div class="crDesk"><div><canvas aria-label="Drawing paper. Use the arrow keys to move and the space bar to start or stop drawing." tabindex="0" width="960" height="584"></canvas>'+tools+'</div><div class="crStory">'+what+row(button('read','Read my card','volume-2','lilac'))+'</div></div>');
  const canvas=get('canvas');restore();canvasView(canvas);
  if(invent)for(const k of ['heads','legs']){
   const f=field(k),change=f.onchange;f.onchange=()=>{change();get('[data-part="'+k+'"]').textContent=f.value==='one'?k.slice(0,-1):k};f.onchange()
  }
  const lines=()=>{
   if(all('[data-key]').some(e=>!e.value.trim())){retry('Fill in each box. Make up a name.');return}
   const name=data.name.trim();if(!/[A-Za-z]/.test(name)){retry('Use letters for the name.');return}
   const count=k=>data[k]+' '+(data[k]==='one'?k.slice(0,-1):k);
   return invent?['My name is '+name+'.','I’ve got '+count('heads')+' and '+count('legs')+'.','I’m '+data.colour+'.','I can '+data.action+'.']:['My robot pet is '+data.type+'.','Its name is '+name+'.']
  };
  by('read').onclick=()=>{
   const arr=lines();if(!arr)return;
   const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;let marked=0;
   for(let z=0;z<pixels.length;z+=4)if(pixels[z]<240||pixels[z+1]<240||pixels[z+2]<240)marked++;
   if(marked<350)return retry('Draw your picture first. Try a head, a body and some details.');
   win(arr.join(' '),arr.join(' '))
  };
  by('save').onclick=()=>save(canvas,all('[data-key]').every(e=>e.value.trim())?(lines()||[]):[])
 }
 function write(){
  const has=data.paths.length>0;
  const features=['two big ears and four legs','a beak and two wings','eight thin legs','four legs and a long tail','a long nose and big ears','a long tail and two fins','two wheels and a tail'];
  const phrase=(key,help,options)=>'<input data-key="'+key+'" aria-label="'+help+'" placeholder="'+help+'" type="text" autocomplete="off" maxlength="40" class="crWritePhrase"><select data-fill="'+key+'" aria-label="'+help+' word bank"><option value="">Word bank</option>'+options.map(s=>'<option>'+s+'</option>').join('')+'</select>';
  show('Writing','My pet card','Type your words or use the word banks. Read your four sentences to a friend.',
   '<div class="crDesk crWrite"><div>'+(has?'<canvas width="960" height="584" aria-label="My drawing"></canvas>':img('pet2','Example of a robot cat'))+
   row(button('example','Show an example','lightbulb'))+'<p class="crSpeech" hidden>'+t.example.join(' ')+'</p></div><div class="crStory"><p>My robot pet is '+pick('type','Pet',petTypes)+'.</p><p>It’s got '+phrase('detail','Body parts',features)+'.</p><p>It can '+phrase('action','Action',actions)+'.</p><p>Its name is '+text('name','Pet name')+'.</p>'+row(button('read','Read my card','volume-2','lilac'))+'</div></div>'+
   '<div data-cr="preview" hidden>'+row(button('save','Save my card','download'))+'</div>');
  restore();if(has)canvasView(get('canvas'),true);
  all('[data-fill]').forEach(b=>b.onchange=()=>{if(!b.value)return;const f=field(b.dataset.fill);f.value=b.value;f.oninput();b.value=''});
  const clean=k=>field(k).value.trim().replace(/[.?!]+$/,'');
  by('example').onclick=()=>{get('.crSpeech').hidden=false;by('example').disabled=true;speak(t.example.join(' '))};
  by('read').onclick=()=>{
   if(all('[data-key]').some(f=>!/[a-z]/i.test(clean(f.dataset.key))))return retry('Finish all four sentences. Give your pet a name.');
   for(const k of ['name','action','detail'])data[k]=field(k).value=clean(k);
   const arr=['My robot pet is '+data.type+'.','It’s got '+data.detail+'.','It can '+data.action+'.','Its name is '+data.name.trim()+'.'];
   let canvas=get('canvas');
   if(!has){canvas=document.createElement('canvas');canvas.width=960;canvas.height=0}
   by('preview').hidden=false;by('save').onclick=()=>save(canvas,arr);win(arr.join(' '),arr.join(' '))
  }
 }
 const render=({tick,ability,questions,survey,match,count,talent,invent:draw,imagine,paint:draw,write,guess})[t.mode];
 render();return ()=>quiet()
}
