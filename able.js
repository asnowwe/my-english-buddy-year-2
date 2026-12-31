'use strict';
const ablePages=(()=>{
 const lines=[
 "I can’t touch my toes.",
 "I can’t skip.",
 "I can’t stand on one leg.",
 "I can touch my toes.",
 "I can skip.",
 "I can stand on one leg.",
 "She can skip.",
 "He can’t skip.",
 "play tennis",
 "play the piano",
 "ride a horse",
 "ride a bike",
 "swim",
 "dance",
 "Can you play tennis?",
 "Can you play the piano?",
 "Can you ride a horse?",
 "Can you ride a bike?",
 "Can you swim?",
 "Can you dance?",
 "Yes, I can.",
 "No, I can’t.",
 "Sophie can play tennis.",
 "Sophie can’t play the piano.",
 "Sophie can’t ride a horse.",
 "Sophie can ride a bike.",
 "Sophie can swim.",
 "Sophie can’t dance.",
 "Tom can’t play tennis.",
 "Tom can play the piano.",
 "Tom can ride a horse.",
 "Tom can’t ride a bike.",
 "Tom can’t swim.",
 "Tom can dance."
];
 const task=(mode,title,icon,skill,props)=>({kind:'able8',mode,title,icon,skill,...props});
 const page=(page,title,focus,tip,...tasks)=>({page,title,focus,tip,skills:'LSRW',tasks:tasks.map(t=>({...t,page}))});
 const by=ids=>ids.map(k=>lines[k]);
 const verbs=['touch my toes','skip','stand on one leg'];
 const audible=[1,5,3,2,4,0],stickers=[0,1,2,1,2,0];
 const grammar=[['m1','Misty','She',true,'skip'],['hero0','Thunder','He',false,'touch his toes'],['m0','Misty','She',true,'touch her toes'],['hero2','Flash','She',false,'stand on one leg'],['hero1','Whisper','He',false,'skip'],['m2','Misty','She',true,'stand on one leg']];
 const acts=lines.slice(8,14),questions=lines.slice(14,20),replies=lines.slice(20,22);
 const grid=lines.slice(22),names=['Sophie','Tom'],exchange=[4,9,11,1,8,6],mime=[3,5,1,4,2,0];
 return [
 page(95,'What can Misty do?','Listen for can and can’t. Match Misty’s stickers. Talk about what you can do.',
   'Show how the three friends try an action. Compare each friend with Misty. Say “I can skip” and “I can’t skip” slowly. Stress the last sound in can’t. Pupils can point or mime from their seats.',
   task('hear','Can or can’t?','headphones','LS',{ids:audible,cues:by(audible),verbs}),
   task('stick','Misty’s stickers','book-open','RS',{keys:stickers,cues:by([3,4,5]).concat(['She can skip.','She can stand on one leg.','She can touch her toes.'])}),
   task('grammar','He or she?','puzzle','RW',{grammar,cues:grammar.map(a=>a[2]+' '+(a[3]?'can':'can’t')+' '+a[4]+'.')}),
   task('me','Anna, Pete and me','mic','WS',{verbs,cues:['Anna can skip.','Pete can’t skip.'].concat(by([3,4,5])),negative:by([0,1,2])})),
 page(97,'Can you …?','Name six activities. Listen to Sophie and Tom, make questions and play a mime game.',
   'Use the new practice script for the chart. Read each line twice and point to the next box. In pairs, one pupil pretends to be Sophie or Tom. The partner asks a question. Swap roles for the action game.',
   task('name','Name the action','book-open','RS',{acts,cues:acts}),
   task('chart','Listen & mark','headphones','LR',{acts,cues:grid,names,keys:grid.map(s=>Number(s.includes('can’t')))}),
   task('ask','Build a question','puzzle','WS',{acts,replies,names,ids:exchange,cues:exchange.map(j=>questions[j%6]),keys:exchange.map(j=>Number(grid[j].includes('can’t')))}),
   task('mime','Mime & guess','gamepad-2','LS',{acts,questions,replies,ids:mime,cues:mime.map(j=>questions[j]),clues:['Swing an imaginary racket.','Move your fingers over pretend keys.','Hold the reins and bounce gently.','Hold the handlebars. Move your feet.','Move your arms through pretend water.','Move to a beat.']})
 )]
})();
function mountAble8(host,t,api){
 const {icon,speak,done,fx}=api;
 const one=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s)),get=id=>one('[data-ab="'+id+'"]');
 const image=(key,alt='')=>'<img src="art/ab8-'+key+'.webp" alt="'+alt+'" draggable="false">';
 const btn=(id,s,cls='white',off=false)=>'<button type="button" class="btn '+cls+'" data-ab="'+id+'"'+(off?' disabled':'')+'>'+s+'</button>';
 const bar=s=>'<div class="row ab8-row">'+s+'</div>';
 const hear=(hint=false)=>bar(btn('listen',icon('volume-2')+'Listen','lilac')+(hint?btn('show',icon('eye')+'Show words'):''));
 const pic=(key,s)=>'<div class="ab8-pair">'+image(key)+'<div>'+s+'</div></div>';
 const opts=(ids,f,extra='')=>'<div class="ab8-options '+extra+'">'+ids.map(k=>'<button type="button" class="ab8-option" data-abpick="'+k+'">'+f(k)+'</button>').join('')+'</div>';
 const choices=(labels,extra='')=>opts(labels.map((_,j)=>j),j=>labels[j],extra);
 const say=t.cues,answers=[],total=say.length,yesNo=['can','can’t'];
 let i=0;
 const feedback=(s,cls='')=>{let x=one('.feedback');x.className='feedback '+cls;x.textContent=s;if(cls)fx(cls==='correct'?'yes':'no')};
 const correct=(s,voice)=>{feedback(s,'correct');get('next').disabled=false;if(voice)speak(voice)};
 function frame(unit,title,sub,body){
  host.innerHTML='<div class="ab8"><span class="count kicker">'+unit+' '+(i+1)+' of '+total+'</span><h2>'+title+'</h2><p class="subtle">'+sub+'</p>'+body+'<div class="feedback" role="status"></div>'+bar(btn('next',i+1===total?icon('check')+'Finish':'Next','','disabled'))+'</div>';
  get('next').onclick=()=>{quiet();if(++i===total)return done();draw();if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start'})};
  if(get('listen'))get('listen').onclick=()=>speak(say[i]);
  if(get('show'))get('show').onclick=()=>{get('show').closest('.ab8-row').insertAdjacentHTML('afterend','<p class="ab8-script">'+say[i]+'</p>');get('show').disabled=true}
 }
 function test(target,hint,fn,sel='[data-abpick]'){
  const pool=all(sel);
  pool.forEach(b=>b.onclick=()=>{
   let k=+b.dataset.abpick;
   if(target!==null&&k!==target){b.classList.add('ab8-no');b.disabled=true;feedback(hint,'retry');return}
   pool.forEach(z=>z.disabled=true);b.classList.add('ab8-yes');fn(k,b)
  })
 }
 function listen(){
  const id=t.ids[i],person=id<3?['Thunder','Whisper','Flash'][id]:'Misty',action=id%3;
  frame('Voice','Can or can’t?','Listen. Choose the missing word. Say the line with your friend.',
    pic((id<3?'hero':'m')+action,'<small>'+person+'</small>I <b>____</b> '+t.verbs[action]+'.')+hear(true)+choices(yesNo));
  test(+(id<3),'Listen again. Does the speaker say the last sound in “can’t”?',k=>{
   one('.ab8-pair b').textContent=yesNo[k];correct(say[i],say[i])
  });speak(say[i])
 }
 function stick(){
  const key=t.keys[i],second=i>=3,order=second?[1,0,2]:[2,0,1];
  const strip=t.keys.slice(second?3:0,second?6:3).map((k,j)=>'<span class="'+(i%3===j?'ab8-now':'')+'">'+(j<i%3?image('m'+k):j+1)+'</span>').join('');
  frame('Sticker',second?'Talk about Misty.':'Be Misty!','Read the line. Tap the sticker that matches it. Then say the line.',
   '<div class="ab8-strip">'+strip+'</div><p class="ab8-script">'+say[i]+'</p>'+opts(order,k=>image('m'+k,'Sticker '+(order.indexOf(k)+1)),'ab8-stickers')+hear());
  test(key,['Look for her hands near her feet.','Look for the skipping rope.','Look for one foot off the ground and arms out.'][key],()=>{
   one('.ab8-now').innerHTML=image('m'+key);correct(say[i],say[i])
  })
 }
 function grammar(){
  const [art,name,person,can,action]=t.grammar[i];
  frame('Sentence','He or she?','Choose he or she. A tick means can. A cross means can’t.',
    pic(art,'<small>'+name+' &nbsp; '+(can?'✓':'✗')+'</small><span class="ab8-slot">___</span> <span class="ab8-slot">___</span> '+action+'.')+
    choices(['He','She'],'ab8-who')+choices(yesNo,'ab8-how')+hear());
  const slots=all('.ab8-slot'),how=all('.ab8-how [data-abpick]');how.forEach(b=>b.disabled=true);
  test(+(person==='She'),'Use “'+person+'” for '+name+'. Try again.',()=>{
    slots[0].textContent=person;fx('tap');feedback('Now choose can or can’t.');how.forEach(b=>b.disabled=false)
  },'.ab8-who [data-abpick]');
  test(+!can,'Look at the sign next to '+name+'.',k=>{slots[1].textContent=yesNo[k];correct(say[i],say[i])},'.ab8-how [data-abpick]')
 }
 function me(){
  const first=i<2;
  frame('Line',first?'Look at the rope.':'What about you?',first?'Look at the picture. Pick a word to finish the sentence.':'Choose your own answer. Say the sentence aloud. Both answers are OK.',
   pic(first?['anna','pete'][i]:'m'+(i-2),(first?['Anna','Pete'][i]:'I')+' <b>____</b> '+(first?'skip':t.verbs[i-2])+'.')+choices(yesNo)+'<div class="ab8-report"></div>');
  test(first?i:null,first?(i?'The rope is around Pete’s feet.':'Anna jumps over the rope.'):'',k=>{
    let line=first||!k?say[i]:t.negative[i-2];answers.push(line);one('.ab8-pair b').textContent=yesNo[k];
    if(i===total-1){
     one('.ab8-report').innerHTML=answers.slice(2).map((s,j)=>btn('line'+j,icon('volume-2')+s)).join('');
     answers.slice(2).forEach((s,j)=>get('line'+j).onclick=()=>speak(s))
    }
    correct(i===total-1?'Read your three lines to a friend.':line,line)
  })
 }
 function name(){
  const ids=shuffle([i,(i+2)%6,(i+3)%6]);
  frame('Picture','What can you do?','Look at the picture. Pick the action. Then say “I can …”.',
   '<div class="ab8-solo">'+image('a'+i,'Activity '+(i+1))+'</div>'+opts(ids,k=>t.acts[k])+hear());
  test(i,['Find the racket and ball.','Find the black and white keys.','Look for the saddle.','Think of two wheels.','Look at the goggles and towel.','Look at the ballet shoes.'][i],()=>correct('I can '+say[i]+'.',say[i]))
 }
 function chart(){
  const person=t.names[Math.floor(i/6)],activity=i%6;
  frame('Box','Listen and mark.','Listen to the sentence. Put a tick or a cross in the yellow box.',
   '<div class="ab8-table"><span></span>'+t.acts.map((a,j)=>image('a'+j,a)).join('')+t.names.map((n,j)=>'<b>'+image(n.toLowerCase())+n+'</b>'+t.acts.map((_,k)=>{const pos=j*6+k;return '<span class="'+(pos===i?'ab8-active':'')+'">'+(pos<i?(t.keys[pos]?'✗':'✓'):pos===i?'?':'')+'</span>'}).join('')).join('')+'</div>'+
   '<p class="ab8-script">'+person+' &nbsp; • &nbsp; '+t.acts[activity]+'</p>'+hear(true)+choices(['✓ &nbsp; can','✗ &nbsp; can’t']));
  test(t.keys[i],'Listen for can or can’t. Try “Show words” if you need help.',k=>{
   one('.ab8-active').textContent=k?'✗':'✓';correct(say[i],say[i])
  });speak(say[i])
 }
 function ask(){
  const id=t.ids[i],person=t.names[Math.floor(id/6)],q=say[i],key=t.keys[i],parts=q.split(' '),ids=shuffle(parts.map((_,k)=>k));
  if(ids.every((v,j)=>v===j))ids.push(ids.shift());
  frame('Question','Ask '+person+'.','Put the words in order. Then answer as '+person+'. Use the tick or cross.',
   pic('a'+(id%6),'<small>'+person+' &nbsp; '+(key?'✗':'✓')+'</small><div class="ab8-fragments">'+parts.map(()=>'<span>…</span>').join('')+'</div>')+
   opts(ids,k=>parts[k],'ab8-words')+hear()+choices(t.replies,'ab8-answer'));
  let pos=0;const reply=all('.ab8-answer [data-abpick]'),slots=all('.ab8-fragments span');
  reply.forEach(b=>b.disabled=true);
  all('.ab8-words [data-abpick]').forEach(b=>b.onclick=()=>{
   if(+b.dataset.abpick!==pos){feedback('Try “'+parts[pos]+'” next.','retry');return}
   b.disabled=true;slots[pos].textContent=parts[pos++];fx('tap');feedback('');
   if(pos===parts.length){speak(q);reply.forEach(b=>b.disabled=false);feedback('Now answer as '+person+'.')}
  });
  test(key,'Check the sign. A tick means yes. A cross means no.',k=>correct(q+' '+t.replies[k],t.replies[k]),'.ab8-answer [data-abpick]')
 }
 function mime(){
  const id=t.ids[i],group=shuffle([id,(id+1)%6,(id+4)%6]);
  frame('Mime','Can you guess?','Mime the clue or watch your partner. Pick the right question. Ask it and listen to the answer.',
    '<div class="ab8-script">'+t.clues[id]+'</div>'+opts(group,k=>t.questions[k],'ab8-questions')+'<div class="ab8-reveal"></div>');
  test(id,'Try the action again. Think about what your hands are doing.',()=>{
    fx('yes');speak(say[i]);feedback('Choose the answer your partner gives you.');
    one('.ab8-reveal').innerHTML=pic('a'+id,say[i])+choices(t.replies,'ab8-personal');
    test(null,'',k=>correct('Your partner said “'+t.replies[k]+'” Swap roles.',t.replies[k]),'.ab8-personal [data-abpick]')
  })
 }
 const draw=({hear:listen,stick,grammar,me,name,chart,ask,mime})[t.mode];draw();return ()=>quiet()
}
