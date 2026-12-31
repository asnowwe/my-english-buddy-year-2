'use strict';
const sk8Data=(()=>{
 const text=
[
"Your skeleton is made of bones.",
"People and many animals have skeletons.",
"Your skeleton helps you move.",
"You can walk, run, swim, sit and stand.",
"walk",
"run",
"swim",
"sit",
"stand",
"This is a crocodile.",
"This is a monkey.",
"This is a giraffe.",
"This is a frog.",
"This is a rat.",
"I have a very long neck.",
"I have long back legs. I can jump.",
"I have long jaws and sharp teeth.",
"I have long arms. I can climb trees.",
"I am small. I have a long, thin tail.",
"One bone goes from your shoulder to your elbow.",
"Two bones go from your elbow to your wrist.",
"There are three bones in your index finger.",
"This is the head.",
"This is the knee.",
"This is the foot.",
"This is the arm.",
"Find the head.",
"Find the chest.",
"Find the hips.",
"Find an arm.",
"Find a leg.",
"This is my skeleton."
]
 ;
 return {text,animals:['crocodile','monkey','giraffe','frog','rat'],ids:[2,4,0,1,3],hints:['Look for long jaws and a long tail.','Find the arms that reach the floor.','Find a very long neck.','Look for long, bent back legs.','Find a thin tail and a small head.'],
 pieces:[[393,0,208,322],[272,253,425,534],[360,628,310,287],[35,324,325,661],[622,318,323,703],[114,792,353,913],[474,782,216,892]],
 parts:['head','knee','foot','arm'],actions:text.slice(4,9)};
})();
const skeletonPages=(()=>{
 const h=sk8Data,v=h.text;
 const task=(mode,title,icon,skill,props)=>({kind:'skeleton8',mode,title,icon,skill,...props});
 const page=(page,title,focus,tip,...tasks)=>({page,title,skills:'LSRW',focus,tip,tasks:tasks.map(t=>({...t,page}))});
 return [
  page(102,'The skeleton','Read about bones. Name five actions and match five animals with their skeletons.',
   'Read one sentence at a time. Invite a small mime for each action. Use all five words once, including swim for the raised arm in picture 3. Look for the neck of the giraffe and the long back legs of the frog.',
   task('read','Listen & read','book-open','LR',{cues:v.slice(0,4),checks:['My skeleton is made of bones.','Only people have skeletons.','My skeleton helps me move.','I can only stand. I cannot sit.'],keys:[1,0,1,0]}),
   task('actions','Write the actions','pencil','LW',{cues:h.actions,words:h.actions}),
   task('match','Animal skeletons','puzzle','RS',{cues:v.slice(9,14),keys:h.ids,labels:h.animals}),
   task('guess','Which animal?','headphones','LS',{cues:v.slice(14,19),keys:[2,3,0,1,4],labels:h.animals})),
  page(103,'Build a skeleton','Count arm and finger bones. Name four parts of the body and put the skeleton together.',
   'Count one upper arm bone and two forearm bones, from shoulder to wrist. Use the index finger next to the thumb. Use the cut-outs on the third handout or page 127. Help pupils cut out the seven parts. Match the circles and glue to paper. Let pupils point to the model as they speak.',
   task('count','Count the bones','circle-help','RS',{cues:v.slice(19,22),checks:['How many bones go from shoulder to elbow?','How many bones go from elbow to wrist?','How many bones go from shoulder to wrist?','How many bones are in one index finger?'],keys:[1,2,3,3]}),
   task('point','Listen & point','ear','LS',{cues:[25,22,24,23].map(k=>v[k]),keys:[3,0,2,1],labels:h.parts}),
   task('pieces','Make a skeleton','puzzle','LR',{cues:[27,26,28,29,29,30,30].map(k=>v[k]),keys:[1,0,2,3,3,5,5]}),
   task('share','My little talk','mic','WS',{cues:[31,22,25,23,24,2].map(k=>v[k]),words:['skeleton','head','arm','knee','foot','move']}))
 ]
})();
function mountSkeleton8(host,t,api){
 const {done,icon,speak,fx}=api,h=sk8Data,v=h.text,one=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
 const image=(id,alt='')=>'<img draggable="false" alt="'+alt+'" src="art/sk8-'+id+'.webp">';
 const button=(id,label,ic='volume-2',white=false)=>'<button type="button" data-sk="'+id+'" class="btn '+(white?'white':'lilac')+'">'+icon(ic)+label+'</button>';
 const card=(j,html,extra='')=>'<button type="button" class="sk8-card" data-skopt="'+j+'" '+extra+'>'+html+'</button>';
 const get=k=>one('[data-sk="'+k+'"]');
 const listen=(show=false)=>'<div class="sk8-controls">'+button('listen','Listen')+(show?button('show','Show words','eye',true):'')+'</div>';
 const matched=new Set(),trial=[],n=t.keys?.length||t.words?.length;
 let i=0;
 const feedback=(s,yes)=>{one('.feedback').textContent=s;one('.feedback').className='feedback '+(yes?'correct':'retry');fx(yes?'yes':'no')};
 function unlock(s,line){
  feedback(s,true);one('.sk8-next').disabled=false;
  if(line)speak(line)
 }
 function shell(label,title,help,body,cue,auto=false,continueText=''){
  quiet();host.innerHTML='<section class="sk8"><div class="kicker count">'+label+' '+(i+1)+' of '+n+'</div><h2>'+title+'</h2><p class="subtle">'+help+'</p>'+body+'<p class="feedback" role="status"></p><div class="row"><button type="button" class="btn sk8-next" disabled>'+(continueText||(i===n-1?'Finish':'Next'))+icon(i===n-1?'check':'chevron-right')+'</button></div></section>';
  one('.sk8-next').onclick=()=>{if(++i===n){done();return}draw();if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start'})};
  if(get('listen'))get('listen').onclick=()=>speak(cue);
  if(get('show'))get('show').onclick=()=>{get('show').disabled=true;get('show').parentNode.insertAdjacentHTML('afterend','<p class="sk8-hint">'+cue+'</p>')};
  if(auto)speak(cue)
 }
 function choices(key,hint,answer,line,after){
  const cards=all('[data-skopt]');
  for(const b of cards)b.onclick=()=>{
   if(+b.dataset.skopt!==key){b.classList.add('sk8-retry');b.disabled=true;feedback(hint,false);return}
   cards.forEach(x=>x.disabled=true);b.classList.add('sk8-yes');if(get('show'))get('show').disabled=true;
   if(after)after(b);else unlock(answer,line)
  }
 }
 function read(){
  const cue=t.cues[i],key=t.keys[i];
  shell('Line','Is it true?','Listen to the blue sentence. Is the sentence below it true?',
   '<div class="sk8-line">'+image(i===1?'bone0':'move'+[4,1,1,3][i])+cue+'</div>'+listen()+'<h3>'+t.checks[i]+'</h3><div class="sk8-short">'+card(1,'Yes')+card(0,'No')+'</div>',cue,true);
  choices(key,'Listen again. Read the blue sentence.','That’s right! '+cue,cue)
 }
 function actions(){
  const cue=t.cues[i];
  shell('Picture','What can I do?','Listen and write the action. Use each word once.',
    '<p class="sk8-bank">sit   ·   walk   ·   stand   ·   swim   ·   run</p><div class="sk8-line">'+image('move'+i,'Action '+(i+1))+'<form><label>I can <input type="text" aria-label="Action word" maxlength="12" spellcheck="false" autocomplete="off" autocapitalize="none">.</label>'+
    listen(true)+'<button type="submit" class="btn">'+icon('check')+'Check</button></form></div>',cue,true);
  const field=one('input');one('form').onsubmit=e=>{
   e.preventDefault();if(field.disabled)return;
   if(field.value.toLowerCase().trim()!==cue){feedback('Try again. The first letter is '+cue[0]+'.',false);field.select();return}
   field.value=cue;field.disabled=true;one('[type=submit]').disabled=true;unlock('Great! I can '+cue+'.',cue)
  }
 }
 function pictures(){
  const mode=t.mode,key=t.keys[i],cue=t.cues[i],letters='ABCDE',labels=t.labels;
  const match=mode==='match',guess=mode==='guess';
  const focus=match?'<div class="sk8-line">'+image('animal'+i,labels[i])+'<span>'+cue+'</span></div>':listen(true);
  const grid=labels.map((x,j)=>card(j,image((match?'bone':guess?'animal':'part')+j,'Picture '+(j+1))+'<span>'+(match?letters[j]:guess?x:'Picture '+(j+1))+'</span>')).join('');
  shell(match?'Animal':'Clue',match?'Find the skeleton.':guess?'Who am I?':'Where are the bones?',match?'Look at the body. Match it to A, B, C, D or E.':guess?'Listen for a body clue. Choose an animal and say its name.':'Listen. Tap the matching picture. Point to the same part of your own body or a model.',
    focus+'<div class="sk8-grid '+(match?'sk8-match':guess?'sk8-guess':'sk8-point')+'">'+grid+'</div>'+(match?listen():''),cue,!match);
  const text=match?letters[key]+' · '+cue:guess?v[9+key]:cue;
  choices(key,match?h.hints[i]:guess?h.hints[key]:['Look for a skull.','Look for the bend in a leg.','Look for toes.','Look for three long bones.'][key],'Say it! '+text,guess?v[9+key]:cue)
 }
 function count(){
  const key=t.keys[i],cue=i===2?'One and two make three.':t.cues[i===3?2:i];
  const info=[v[19],v[20],v[19]+' '+v[20],v[21]][i];
  shell('Question','Count the bones.','Read the clue. Choose a number and give the answer aloud.',
   '<div class="sk8-line">'+image(i===3?'fingers':'part3')+'<span>'+info+'</span></div>'+listen()+'<h3>'+t.checks[i]+'</h3><div class="sk8-short">'+[1,2,3].map(x=>card(x,x)).join('')+'</div>',i===2?info:cue);
  choices(key,i===2?'Add 1 and 2.':'Find the number in the clue.',key+' · '+(i===2?'Three bones from shoulder to wrist.':info),cue)
 }
 function diagram(showAll=false){
  return '<div class="sk8-model" role="img" aria-label="'+(showAll?'Skeleton':'Your skeleton with '+matched.size+' pieces')+'">'+h.pieces.map(([x,y,w,height],j)=>{
   const on=matched.has(j)||showAll;
   return '<img alt="" src="art/sk8-cut'+j+'.webp" class="'+(on?'sk8-placed':'')+'" style="left:'+x/10+'%;top:'+y/17.5+'%;width:'+w/10+'%;height:'+height/17.5+'%">'
  }).join('')+'</div>'
 }
 function pieces(){
  const cue=t.cues[i],labels=['head','chest','hips','arm','arm','leg','leg'];
  const rack=[5,2,4,0,3,1,6].map(k=>card(k,image('cut'+k,'Piece '+(k+1)),matched.has(k)?'disabled aria-label="Placed '+labels[k]+'"':'')).join('');
  shell('Piece','Make your skeleton.','Choose a piece to add it to your model. Either matching arm or leg will fit.',
   '<div class="sk8-desk">'+diagram()+'<div><h3>'+cue+'</h3>'+listen()+'<div class="sk8-pieces">'+rack+'</div></div></div>',cue,true);
  all('[data-skopt]').forEach(b=>b.onclick=()=>{
    const k=+b.dataset.skopt,target=t.keys[i];
    if(labels[k]!==labels[target]){feedback(['Look for the eyes and teeth.','Look for the ribs.','Find the part above the legs.','Look for fingers.','','Look for toes.'][target],false);b.classList.add('sk8-retry');return}
    matched.add(k);all('[data-skopt]').forEach(x=>x.disabled=true);b.classList.add('sk8-yes');one('.sk8-model').outerHTML=diagram();
    unlock(i===n-1?'All seven pieces fit! Say “This is my skeleton.”':'Well done! You found the '+labels[k]+'.',i===n-1?v[31]:labels[k])
  })
 }
 function share(){
  const target=t.words[i],cue=t.cues[i],bits=cue.split(target);
  const art=i>0&&i<5?image('part'+[0,0,3,1,2][i]):i===0?diagram(true):image('move1');
  const bank=['foot','skeleton','move','knee','arm','head'];
  shell('Line','Tell a friend.','Choose the missing word. Then say your line and point to the picture.',
   '<div class="sk8-line sk8-share">'+art+'<div><h3>'+bits[0]+'<span class="sk8-gap">_____</span>'+bits[1]+'</h3>'+listen()+'</div></div><div class="sk8-bank-grid">'+bank.map((w,k)=>card(k,w)).join('')+'</div>',cue,false,i===n-1?'I said it! My talk':'I said it! Next');
  choices(bank.indexOf(target),'Listen for the missing word.','','',()=>{one('.sk8-gap').textContent=target;trial.push(cue);unlock('Your turn! '+cue,cue)});
  if(i===n-1){
   one('.sk8-next').onclick=()=>{
    quiet();host.innerHTML='<section class="sk8"><span class="kicker count">My little talk</span><h2>Show your skeleton.</h2><p class="subtle">Read all six lines to a friend. Tap a line to hear it.</p><div class="sk8-desk">'+diagram(true)+'<div class="sk8-recap">'+trial.map((s,k)=>button('say'+k,s,'volume-2',true)).join('')+'</div></div><div class="row">'+button('finish','I gave my talk!','check')+'</div></section>';
    trial.forEach((line,k)=>get('say'+k).onclick=()=>speak(line));get('finish').onclick=done
   }
  }
 }
 const draw=()=>({read,actions,match:pictures,guess:pictures,count,point:pictures,pieces,share})[t.mode]();
 draw();return quiet
}
