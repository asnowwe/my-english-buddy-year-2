
'use strict';
const posterLessons=(()=>{
 const steps=['Sit down at the piano.','Start playing the piano.','Oh no! Cover your ears.','Open the piano.','Look! Your cat is in the piano.','Put it on the floor.'];
 const asks=[
   ['Where do you sit?','At the piano','At a desk'],
   ['What do you start doing?','Playing the piano','Reading a book'],
   ['What do you cover?','Your ears','Your eyes'],
   ['What do you open?','The piano','The door'],
   ['What is inside?','A cat','A duck'],
   ['Where do you put the cat?','On the floor','On the piano']
 ];
 const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 // Picture, sentence, verb, alternative verb
 const stickers=[
   ['swim','I go swimming.','go','read'],
   ['football','I play football.','play','ride'],
   ['computer','I play computer games.','play','sing'],
   ['bike','I ride my bike.','ride','go'],
   ['sing','I sing.','sing','read'],
   ['read','I read books.','read','ride'],
   ['friends','I play with my friends.','play','watch'],
   ['ball','I play ball.','play','watch'],
   ['hide','I play hide-and-seek.','play','ride'],
   ['toys','I play with toys.','play','read'],
   ['tv','I watch TV.','watch','go'],
   ['sleep','I sleep.','sleep','sing']
 ];
 const mimes=['Start riding your bike.','Start swimming.','Start playing football.','Start singing.','Start reading a book.','Start playing ball.'];
 const question='What day of the week is it?',rounds=[1,4,3,6,0,2,5];
 const task=(mode,title,skill,icon,extra)=>({kind:'poster5',mode,title,skill,icon,...extra});
 const lesson=(page,title,focus,tip,...tasks)=>({page,title,skills:page===68?'LSR':'WSRL',focus,tip,tasks:tasks.map(t=>({...t,page}))});
 return [
  lesson(68,'The piano story','Listen to six actions. Mime the story, put the pictures and sentences in order and act out a friend’s clue.',
   'Use an imaginary piano and a toy cat. Play one cue at a time. Repeat with gestures, then hide the words. Ask why the girl covers her ears. For the mime game, swap the speaker and actor after three turns.',
   task('act','Listen & act','LS','headphones',{cues:steps,asks}),
   task('pictures','Order pictures','L','layout-grid',{cues:steps,order:[2,4,5,3,0,1]}),
   task('read','Read & order','RS','book-open',{steps,order:[2,1,0,5,3,4]}),
   task('mime','Mime game','LS','users-round',{stickers,cues:mimes,art:[3,0,1,4,5,7]})),
  lesson(69,'Our week','Write the seven days. Choose activity pictures and make a poster. Ask a friend to guess the day.',
   'Start on Monday. Take turns choosing pictures. A day can be imagined. Keep this tab open to use the completed poster for the guessing game. For paper work, print Activities 2 and 3 on separate sheets. Cut out the pictures and stick one beside each day.',
   task('days','Day labels','LW','pencil',{days,cues:days}),
   task('stickers','Sticker hunt','RS','puzzle',{stickers}),
   task('design','Make a poster','RSW','brush',{stickers,days}),
   task('guess','Guess the day','LS','message-circle',{stickers,days,question,rounds,cues:rounds.map(i=>stickers[i][1]+' '+question)}))
 ];
})();

let freeTimePoster=[];
function mountPoster5(host,t,api){
 'use strict';
 const {done,speak,icon,fx}=api;
 const one=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
 const ctl=id=>one(`[data-p5="${id}"]`),bind=(id,fn)=>ctl(id).onclick=fn;
 const btn=(id,label,sty='white',attr='')=>`<button type="button" class="btn ${sty}" data-p5="${id}" ${attr}>${label}</button>`;
 const row=s=>`<div class="row po5row">${s}</div>`;
 const audio=(label='Listen')=>btn('hear',icon('volume-2')+label,'lilac');
 const hint=(line)=>row(audio()+btn('hint',icon('eye')+'Show words'))+`<p class="po5hint" hidden>${line}</p>`;
 const flag=(i,n,label='Step')=>`${label} ${i+1} of ${n}`;
 const msg=(s,state='')=>{
  const el=one('.feedback');el.textContent=s;el.className='feedback '+state;
  if(state)fx(state==='correct'?'yes':'no')
 };
 const pic=(key,alt='')=>`<img src="art/${key}.webp" alt="${alt}" draggable="false">`;
 const still=(n)=>pic('piano-'+(n+1));
 const art=n=>pic('week-'+t.stickers[n][0]);
 const recorded=line=>{
  const action=line.slice(2,-1).replace('with my friends','with friends');
  return typeof speechFiles==='object'&&!speechFiles[line]&&speechFiles[action]?action:line
 };
 const show=(badge,head,sub,body,label='Next')=>{
  host.innerHTML=`<section class="po5"><div class="kicker count">${badge}</div><h2>${head}</h2><p class="subtle">${sub}</p>${body}<p class="feedback" role="status"></p>${row(btn('next',icon(label==='Next'?'play':'check')+label,'','disabled'))}</section>`;
 };
 function listenTo(line,callback){
  bind('hear',()=>{speak(line);callback?.()});
  if(ctl('hint'))bind('hint',()=>{
   const target=one('.po5hint');target.hidden=!target.hidden;ctl('hint').innerHTML=icon('eye')+(target.hidden?'Show words':'Hide words');
   if(!target.hidden)callback?.()
  });
 }
 const ready=fn=>{ctl('next').disabled=false;bind('next',fn)};
 let i=0;
 const advance=(len,fn)=>ready(()=>{quiet();if(++i===len)done();else fn()});
 const options=(labels,cls='')=>`<div class="po5choices ${cls}">${labels.map((x,j)=>`<button class="po5opt" data-answer="${j}">${x}</button>`).join('')}</div>`;
 function answers(key,ok,tryAgain){
  const buttons=all('[data-answer]');
  buttons.forEach((button,n)=>button.onclick=()=>{
   if(typeof key==='function'?!key(n):n!==key){button.classList.add('po5bad');button.disabled=true;msg(tryAgain,'retry');return}
   buttons.forEach(b=>b.disabled=true);button.classList.add('po5right');ok()
  })
 }
 function act(){
  const line=t.cues[i], [ask,right,other]=t.asks[i],choices=shuffle([right,other]);
  show(flag(i,6),'Listen. Act it out!','Pretend to be the girl. Say the line and do the action.',
   `<div class="po5focus"><div class="po5scene">${still(i)}<span>${i+1}</span></div><div>${hint(line)}<h3>${ask}</h3>${options(choices)}</div></div>`,i===5?'Finish':'Next');
  listenTo(line);
  answers(choices.indexOf(right),()=>{msg(line,'correct');speak(line);advance(6,act)},'Try again. Look at the picture and listen.')
 }
 function order(){
  const reading=t.mode==='read',line=(reading?t.steps:t.cues)[i];
  const tiles=t.order.map((n,k)=>`<button class="po5cell ${n<i?'po5placed':''}" data-number="${n}" ${n<i?'disabled':''} ${reading?'':`aria-label="Picture ${String.fromCharCode(65+k)}"`}>${reading?t.steps[n]:still(n)}<span>${n<i?n+1:reading?'':String.fromCharCode(65+k)}</span></button>`).join('');
  const intro=reading?`<div class="po5reading"><div class="po5scene">${still(i)}<span>${i+1}</span></div><div class="po5lines">${tiles}</div></div>`:hint(line)+`<div class="po5pics">${tiles}</div>`;
  show(flag(i,6),reading?'Which sentence comes next?':'Number the pictures.',
   reading?'Look at the picture. Choose the matching sentence and read it aloud.':'Listen to the story. Choose one picture for each step.',intro,i===5?'Finish':'Next');
  if(!reading)listenTo(line);
  const tilesEl=all('[data-number]');
  tilesEl.forEach(b=>b.onclick=()=>{
   if(+b.dataset.number!==i){
    b.classList.add('po5bad');b.disabled=true;msg(reading?'Look at the picture. Try a different sentence.':'Listen again. Which action can you see?','retry');return
   }
   b.classList.add('po5placed');b.querySelector('span').textContent=i+1;
   tilesEl.forEach(a=>{a.disabled=true;a.classList.remove('po5bad')});
   msg(line,'correct');speak(line);advance(6,order)
  })
 }
 function mime(){
  const line=t.cues[i],right=t.art[i],choices=shuffle([right,t.art[(i+2)%6],t.art[(i+4)%6]]);
  show(flag(i,6,'Turn'),'Can you mime it?',i<3?'You listen and act. Your friend chooses a picture.':'Swap roles. Your friend acts and you choose.',
   hint(line)+options(choices.map((n,k)=>art(n)+`<span>${String.fromCharCode(65+k)}</span>`),'po5three')+`<p class="subtle">Playing alone? Listen and point to the picture.</p>`,i===5?'Finish':'Next');
  listenTo(line);
  answers(choices.indexOf(right),()=>{msg(line,'correct');speak(line);advance(6,mime)},'Watch the mime again or listen for the action.')
 }
 function days(){
  const day=t.days[i],before=i?t.days[i-1]:'Start',after=i<6?t.days[i+1]:'End';
  show(flag(i,7,'Label'),'Write the day.','Listen and type the missing day. Start with a capital letter.',
   `<div class="po5labels"><span>${before}</span><b>${day[0]}${'_'.repeat(day.length-1)}</b><span>${after}</span></div>`+
   hint(day)+`<form class="row po5row"><input type="text" aria-label="Day ${i+1}" autocomplete="off" spellcheck="false" autocapitalize="words" maxlength="18" placeholder="Write here"><button class="btn">Check</button></form>`,i===6?'Finish':'Next');
  listenTo(day);
  const input=one('input'),form=one('form');
  form.onsubmit=e=>{
   e.preventDefault();
   const answer=input.value.trim();
   if(answer!==day){
    msg(answer.toLowerCase()===day.toLowerCase()?`Use a capital ${day[0]}. Check the other letters too.`:`Try again. It begins with ${day[0]} and ends in day.`,'retry');
    input.focus();return
   }
   input.value=day;input.disabled=true;one('form button').disabled=true;
   one('.po5labels b').textContent=day;msg('Well done! Say '+day+'.','correct');speak(day);advance(7,days)
  }
 }
 function stickers(){
  const [,line,right,other]=t.stickers[i],choices=shuffle([right,other]);
  show(flag(i,t.stickers.length,'Sticker'),'Which word fits?','Look at the sticker. Complete the sentence and say it to a friend.',
   `<div class="po5focus"><div class="po5stamp">${art(i)}</div><div><h3>${line.replace(' '+right,' ___')}</h3>${options(choices)}${row(audio('Hear a clue'))}</div></div>`,i===t.stickers.length-1?'Finish':'Next');
  listenTo(recorded(line));
  answers(choices.indexOf(right),()=>{one('.po5focus h3').textContent=line;msg('Read it aloud. '+line,'correct');speak(recorded(line));advance(t.stickers.length,stickers)},'Look again or listen for the action word.')
 }
 function design(){
  let week=freeTimePoster.length?freeTimePoster.slice():Array(7).fill(-1);
  let chosen=week.includes(-1)?week.indexOf(-1):0;
  function render(){
   const n=week.filter(x=>x>=0).length,full=n===7;
   const lines=t.days.map((day,j)=>{
    const id=week[j];
    return `<button class="po5slot tint${j%5}" aria-pressed="${j===chosen}" data-day="${j}"><b>${day}</b>${id<0?'<span>+</span>':art(id)}<span>${id<0?'Choose a sticker':t.stickers[id][1]}</span></button>`
   }).join('');
   const tray=t.stickers.map(([key,line],j)=>`<button class="po5pick" data-pick="${j}" aria-label="${line}" aria-pressed="${week[chosen]===j}">${art(j)}<span>${line.slice(2,-1)}</span></button>`).join('');
   show(n+' of 7 days','Our week','Choose a day. Tap a sticker to fill the space. You can change it.',
    `<div class="po5editor"><div class="po5sheet">${lines}</div><div><h3>A sticker for ${t.days[chosen]}</h3><div class="po5tray">${tray}</div></div></div>`+
    (full?'<p class="po5print">My English Buddy Year 2 · by Mr. Asnawi Romly</p>'+row(btn('read',icon('volume-2')+'Read '+t.days[chosen])+btn('print',icon('printer')+'Print my poster')):''),'Use my poster');
   all('[data-day]').forEach((b,j)=>b.onclick=()=>{chosen=j;fx('tap');render()});
   all('[data-pick]').forEach((b,j)=>b.onclick=()=>{
    week[chosen]=j;
    const left=week.indexOf(-1);
    if(left!==-1)chosen=left;
    fx('tap');speak(recorded(t.stickers[j][1]));render()
   });
   if(full){
    freeTimePoster=week.slice();
    bind('read',()=>speak(t.days[chosen],()=>speak(recorded(t.stickers[week[chosen]][1]))));
    bind('print',()=>window.print());
    msg('Your poster is ready. Read it with a friend.');ready(done)
   }
  }
  render()
 }
 let own=freeTimePoster.length===7;
 function guess(){
  const week=own?freeTimePoster:[0,1,2,3,4,5,6],right=week[t.rounds[i]],line=t.stickers[right][1];
  const cue=`${line} ${t.question}`;
  const labels=week.map((id,j)=>art(id)+`<span>${t.days[j]}</span>`);
  const swap=freeTimePoster.length===7?row(btn('swap',own?'Use the sample poster':'Use my poster')):'';
  const duplicate=week.filter(x=>x===right).length>1;
  show(flag(i,7,'Clue'),own?'Your poster':'Our week',duplicate?'Pick any day that matches. Say the answer.':'Listen and pick the day. Say the answer to a friend.',
   hint(cue)+options(labels,'po5guess')+swap,i===6?'Finish':'Next');
  if(ctl('swap'))bind('swap',()=>{quiet();i=0;own=!own;guess()});
  bind('hear',()=>speak(recorded(line),()=>speak(t.question)));
  bind('hint',()=>{const x=one('.po5hint');x.hidden=!x.hidden;ctl('hint').textContent=x.hidden?'Show words':'Hide words'});
  answers(j=>week[j]===right,()=>{
   const j=+one('.po5right').dataset.answer;
   msg(`It’s ${t.days[j]}. Now swap roles.`,'correct');speak(t.days[j]);advance(7,guess)
  },'Listen again. Find the picture that matches the words.')
 }
 ({act,pictures:order,read:order,mime,days,stickers,design,guess})[t.mode]()
}

