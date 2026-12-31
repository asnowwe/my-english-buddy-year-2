
'use strict';
const units=[
 {title:'Friends',label:'Friends',ic:'users-round',prefix:'friends-',pages:friendLessons,games:friendGames,book:'Friends'},
 {title:'At School',label:'At School',ic:'school',prefix:'school-',pages:schoolLessons,games:schoolGames,book:'At_School'},
 {title:'Let’s play!',label:'Let’s play!',ic:'gamepad-2',prefix:'toys-',pages:letsPlayLessons,games:letsPlayGames,book:'Lets_Play'},
 {title:'Pet show',label:'Pet show',ic:'paw',prefix:'pets-',pages:petLessons,games:petGames,book:'Pet_Show'},
 {title:'Lunchtime',label:'Lunchtime',ic:'utensils',prefix:'lunch-',pages:lunchLessons,games:lunchGames,book:'Lunchtime'},
 {title:'Free time',label:'Free time',ic:'alarm-clock',prefix:'free-',pages:freeLessons,games:freeGames,book:'Free_Time'},
 {title:'The old house',label:'The old house',ic:'house',prefix:'house-',pages:houseLessons,games:houseGames,book:'The_Old_House'},
 {title:'Get dressed!',label:'Get dressed!',ic:'shirt',prefix:'dress-',pages:dressLessons,games:dressGames,book:'Get_Dressed'},
 {title:'The robot',label:'The robot',ic:'robot',prefix:'robot-',pages:robotLessons,games:robotGames,book:'The_Robot'},
 {title:'At the beach',label:'At the beach',ic:'beach',prefix:'',pages:beachLessons,games:beachGames,book:'At_the_Beach'}
];
let group=9,isSchool=true,isToys=false,isPet=false,isLunch=false,isFree=false,isHouse=false,isDress=false,isRobot=false,isBeach=true,lessons,games,unitTitle,range,total;
function selectUnit(num){
 group=num; isBeach=num===9; isRobot=num===8; isDress=num===7; isHouse=num===6; isFree=num===5; isLunch=num===4; isPet=num===3; isToys=num===2; isSchool=num!==0;
 const u=units[num]; lessons=u.pages;games=u.games;unitTitle=u.title;
 range=lessons[0].page+'–'+lessons.at(-1).page;total=lessons.length*4+games.length;
 document.querySelector('footer>span').textContent='My English Buddy Year 2   ·   '+unitTitle;
}
const inUnit=k=>games.some(g=>g.key===k)||lessons.some(p=>String(k).startsWith(p.page+'-'));
const earnedStars=()=>[...stars].filter(inUnit).length;
const urlFor=(route='home')=>units[group].prefix+route;
const relatedGame=n=>games[isSchool?Math.floor((n-lessons[0].page)/3):n-6];
const printButton=(file,label='Print PDF')=>`<a target="_blank" rel="noopener" href="print/${file}.pdf" class="pdfbtn">${icon('printer')}${label}</a>`;
function unitBar(tab='home',phonics=false){
 const links=units.map((u,i)=>'<a href="#'+u.prefix+tab+'" '+(!phonics&&i===group?'aria-current="page"':'')+'>'+icon(u.ic)+u.label+'</a>').join('');
 const extra='<a href="#phonics" '+(phonics?'aria-current="page"':'')+'>'+icon('audio-lines')+'Phonics</a>';
 return '<div class="unitSwitch"><div class="unitChoices">'+links+extra+'</div>'+printButton('My_English_Buddy_'+(phonics?'Phonics':units[group].book),phonics?'<span>Phonics PDF</span>':'<span>Unit PDF</span>')+'</div>';
}
function playCues(t){
 const script=t.tasks.map(task=>{
  let words=task.cues;
  if(isLunch&&task.kind==='silly'&&task.audio)words=task.audio;
  if(task.kind==='park'&&task.audio)words=task.audio;
  if(task.kind==='pet'&&task.mode==='mime')words=task.lines;
  if((isPet||isLunch||isFree||isHouse||isDress||isRobot||isBeach)&&task.kind==='chant')words=task.lines;
  if(task.kind==='toyListen') words=task.order.map(i=>task.audio[i]);
  if(task.kind==='toyNames') words=task.clues;
  if(task.kind==='imagine') words=task.lines;
  if(task.kind==='pick'&&task.items.every(q=>q.sound))words=task.items.map(q=>q.sound);
  return words?'<p><b>'+task.title+' · Read aloud</b><br>'+words.join(' / ')+'</p>':'';
 }).join('');
 const quizzes=t.tasks.filter(t=>t.kind==='pick');
 return script+(quizzes.length?'<details><summary>Check the quiz answers</summary>'+quizzes.map(a=>'<p><b>'+a.title+'</b><br>'+a.items.map((q,i)=>(i+1)+'. '+q.opts[0]).join(' · ')+'</p>').join('')+'</details>':'');
}
function teacherCues(page){
 const t=lessons.find(p=>p.page===page);
 if(isToys||isPet||isLunch||isFree||isHouse||isDress||isRobot||isBeach)return playCues(t);
 const script=({
 6:'Hear & find — B, D, E, G, I, J, P, Q, V, W, Y, Z.',
 7:'Balloon pop — purple, blue, red, green, yellow, orange. Hats 1 to 4 — yellow, blue, green, red.',
 9:'Who said it? Read the five expressions in order. Use picture 7 for the first question about age.',
 10:'Listen & find — '+classroom.join(', ')+'. Read the same nine words for Missing letters.',
 11:'Name it — Is it a pen? Yes, it is. / What’s this? It’s a book. / Is it a ruler? Yes, it is. / What’s this? It’s a pencil.',
 13:'Listen & fill — '+schoolLessons[3].tasks[0].items.map(v=>v.sound).join(' '),
 15:'Short a — rat, hat, bag, bat, mat, cat.',
 16:'Desk detective — '+[2,4,1,0,3].map(i=>deskClues[i]).join(' ')+' For Who is it? Read the same clues in the order Sam, Fred, Kim, Mia, Jane.',
 20:'Listen & act — '+commands.join(' ')
 })[page];
 return (script?`<p><b>Read aloud for the handout</b><br>${script}</p>`:'')+(t?.tasks.some(x=>x.kind==='pick')?`<details><summary>Check the quiz answers</summary>${t.tasks.filter(x=>x.kind==='pick').map(x=>`<p><b>${x.title}</b><br>${x.items.map((v,i)=>(i+1)+'. '+(v.opts[0][0]==='@'?['Put the book in the bag','Pull out the ruler','Hand over the pencil','Lift the flap'][i]:v.opts[0])).join(' · ')}</p>`).join('')}</details>`:'');
}
function numberedRow(){return `<div class="numberedPics">${numberObjects.map((n,i)=>`<div><span>${i+1}</span><img alt="Object ${i+1}" src="art/o${n}.webp"></div>`).join('')}</div>`}
function pickTask(host,t,api){
 let i=0;
 let cue=0; let firstScore=0;
 function dialogue(){
  quiet(); const [ask,reply,answer]=t.dialogues[cue],pool=[3,7,2,0],last=cue===t.dialogues.length-1;
  host.innerHTML=count(cue,4,'Conversation')+'<h2>Which school thing is it?</h2><p class="subtle">Listen to both lines. Tap the picture to give it a number.</p><div class="row quizListen">'+listenBtn('Listen')+'<button class="btn white" id="showLines">'+icon('eye')+'Show words</button></div><p class="dialCopy" hidden>'+ask+' &nbsp; '+reply+'</p><div class="pickRow dial">'+pool.map(n=>{
   const num=t.dialogues.findIndex(a=>a[2]===n);
   return '<button aria-label="'+classroom[n]+'" class="pickBtn '+(num<cue?'correct" disabled':'"')+'><img alt="" src="art/o'+n+'.webp"><span>'+(num<cue?num+1:'?')+'</span></button>'}).join('')+'</div><p class="feedback" role="status"></p><div class="row">'+nextBtn()+'</div>';
  const next=$('#next',host),fb=$('.feedback',host),btns=$$('.dial button',host),copy=$('.dialCopy',host);
  next.disabled=true;
  $('#listen',host).onclick=()=>speak(ask,()=>speak(reply));
  $('#showLines',host).onclick=e=>{copy.hidden=!copy.hidden;e.currentTarget.innerHTML=icon(copy.hidden?'eye':'eye-off')+(copy.hidden?'Show words':'Hide words')};
  btns.forEach((btn,n)=>btn.onclick=()=>{
   if(pool[n]!==answer){fx('no');btn.classList.add('retry');btn.disabled=true;fb.textContent='Try again. Tap Listen for both lines.';return}
   btns.forEach(b=>b.disabled=true);btn.classList.add('correct');$('span',btn).textContent=cue+1;
   fb.textContent='Yes! It’s a '+classroom[answer]+'.';next.disabled=false;fx('yes');speak(classroom[answer]);
  });
  next.onclick=()=>{if(last)draw();else{cue++;dialogue()}};
 }
 function draw(){
  quiet();const item=t.items[i],{ask,opts,pic,sound,hint}=item,ans=opts[0],pictures=ans.startsWith('@'),last=i===t.items.length-1;
  let tries=0;
  const clue=pic==='numbered'?numberedRow():pic.startsWith('paint:')?`<div class="blobpaint" style="background:${painted[pic.slice(6)]}"></div>`:pic?`<img class="scClue" alt="Picture for question ${i+1}" src="art/${pic}.webp">`:'';
  const order=shuffle(opts);
  const compare=activePage===30&&pic.startsWith('miss');
  const proof=compare?'<div class="toyCompare"><figure><img src="art/tangram.webp" alt="Complete puzzle"><figcaption>All seven pieces</figcaption></figure><figure>'+clue+'<figcaption>What is missing?</figcaption></figure></div>':clue;
  host.innerHTML=`${count(i,t.items.length)}<h2 class="${activePage===10||(isPet||isLunch||isFree||isHouse||isDress||isRobot||isBeach||isToys)&&ask.includes('_')&&ask.length<16?'spellGap':''}">${ask}</h2><p class="subtle">${t.lead}</p>${proof}<div class="row quizListen">${listenBtn()}</div>
  <div class="pickRow">${order.map((s,j)=>`<button class="pickBtn">${pictures?`<img src="art/${s.slice(1)}.webp" alt="Picture ${j+1}">`:s}</button>`).join('')}</div>
  <p class="feedback" role="status"></p><div class="row">${nextBtn(last)}</div>`;
  const next=$('#next',host),choices=$$('.pickBtn',host),fb=$('.feedback',host);next.disabled=true;
  if(isBeach&&activePage===117&&t.title==='Listen for clues'){
    const extra=document.createElement('button');extra.className='btn white';extra.textContent='Show words';const s=document.createElement('p');s.className='bcMsg';s.textContent=sound;s.hidden=true;
    extra.onclick=()=>{s.hidden=!s.hidden;extra.textContent=s.hidden?'Show words':'Hide words'};
    $('.quizListen',host).append(extra);$('.quizListen',host).after(s)
  }
  if(isRobot&&t.title==='The g sound'){
   const bar=document.createElement('div');bar.className='row gdCompare';
   bar.innerHTML='<b>Compare</b>'+['goat','cat'].map(w=>'<button aria-label="Listen to '+w+'" class="btn white">'+icon('volume-2')+w+'</button>').join('');
   bar.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>speak(k?'cat':'goat'));
   $('.quizListen',host).after(bar);
  }
  if(isDress&&t.title==='The s sound'){
   const help=document.createElement('div');help.className='row gdCompare';
   help.innerHTML='<b>Compare</b>'+['socks','shoes'].map((word,k)=>'<button class="btn white">'+icon('volume-2')+'<img alt="" src="art/gd-v'+(7-k)+'.webp">'+word+'</button>').join('');
   help.querySelectorAll('button').forEach((b,k)=>{const w=k?'shoes':'socks';b.setAttribute('aria-label','Listen to '+w);b.onclick=()=>speak(w)});
   $('.quizListen',host).after(help);
  }
  $('#listen',host).onclick=()=>speak(sound||(isFree||isHouse||isDress||isRobot||isBeach?ask.replace('___',' ... '):ask));
  choices.forEach((b,j)=>b.onclick=()=>{
    if(order[j]!==ans){tries++;fx('no');b.classList.add('retry');b.disabled=true;fb.textContent=(tries>1&&hint)?hint:'Good try. Look again or tap Listen.';return}
    fx('yes');b.classList.add('correct');choices.forEach(x=>x.disabled=true);
    const full=(activePage===10||((isPet||isLunch||isFree||isHouse||isDress||isRobot||isBeach||isToys)&&ask.includes('_')&&sound))?sound:pictures?ask:ans;
    if(activePage===39&&t.title==='Short i'&&last){fb.textContent='Say it aloud. Tim and Kim sit with six little fish.';next.disabled=false;speak('Tim and Kim sit with six little fish.');return}
    if(activePage===27&&t.title==='Short e'&&last){fb.textContent='Say it aloud. Ken and his ten red pens.';next.disabled=false;speak('Ken and his ten red pens.');return}
    if(activePage===51&&t.title==='Short o'&&last){fb.textContent='Say it aloud. Polly stops at the shop for a hot dog.';next.disabled=false;speak('Polly stops at the shop for a hot dog.');return}
    if(isLunch&&activePage===47){const text=ask.replace('___',ans);fb.textContent='Well done! '+text;next.disabled=false;speak(text);return}
    if(activePage===63&&t.title==='Short u'&&last){const echo='Mum jumps in the mud with the ducks.';fb.textContent='Say it aloud. '+echo;next.disabled=false;speak(echo);return}
    if(isBeach&&activePage===117){
     if(!tries)firstScore++;const line=ask.includes('___')?ask.replace('___',ans):ans;
     fb.textContent='Well done! '+line+(last?'  •  First try score '+firstScore+' / '+t.items.length:'');next.disabled=false;
     if(speechFiles[line])speak(line);else if(sound&&speechFiles[sound])speak(sound);return
    }
    if(isRobot&&t.title==='The g sound'&&last){const echo='Greg’s got a big bag and a green go-kart.';fb.textContent='Say it aloud. '+echo;next.disabled=false;speak(echo);return}
    if(isDress&&t.title==='The s sound'&&last){const echo='Six spiders stop for sandwiches on the stairs.';fb.textContent='Say it aloud. '+echo;next.disabled=false;speak(echo);return}
    if(isHouse&&t.title==='The h sound'&&last){const echo='Harry’s hall is full of hats.';fb.textContent='Say it aloud. '+echo;next.disabled=false;speak(echo);return}
    if(isFree||isHouse||isDress||isRobot||isBeach){const line=ask.includes('___')?ask.replace('___',ans):ans;fb.textContent='Well done! '+line;next.disabled=false;
      if(speechFiles[line])speak(line);else if(sound&&speechFiles[sound])speak(sound);return}
    if(isPet||isLunch){fb.textContent='Well done! '+(t.title==='Listen for likes'?sound:full);next.disabled=false;
     const spoken=(isLunch&&ask.includes('___')?ans:sound)||ans;
     if(speechFiles[spoken])speak(spoken);
     return}
    fb.textContent=activePage===15&&t.title==='Short a'&&last?'Say it aloud. A fat rat in a black bag.':'Well done! '+full;next.disabled=false;speak(full);
  });
  next.onclick=()=>{if(last)api.done();else{i++;draw()}}
 }
 if(t.dialogues)dialogue();else draw();
}
function echoChant(host,t,api){
 const heard=new Set(); let timer,playing=false,index=0,gen=0;
 host.innerHTML=`${count(0,t.lines.length,'Line')}<h2>Listen, clap and repeat!</h2><p class="subtle">Tap a line or play all four. Echo each line in the pause.</p>
 <div class="chantGrid"><img src="art/p${activePage}.webp" alt="Lesson picture"><div>${t.lines.map((s,i)=>`<button class="chantLine">${icon('volume-2')}<span>${s}</span></button>`).join('')}</div></div>
 <div class="row"><button id="sing" class="btn lilac"></button><button class="btn" id="sung" disabled>${icon('check')}I said it!</button></div>`;
 const lines=$$('.chantLine',host),play=$('#sing',host),finish=$('#sung',host);
 const update=()=>{play.innerHTML=playing?icon('pause')+'Pause':icon('music-2')+(index?'Continue':'Play all');finish.disabled=heard.size<t.lines.length};
 function stop(){gen++;clearTimeout(timer);playing=false;backing=false;quiet();lines.forEach(l=>l.classList.remove('singing'));update()}
 function run(j,chain){
   const turn=++gen;index=j;playing=true;update();
   $('.kicker',host).textContent=`Line ${j+1} of ${t.lines.length}`;lines[j].classList.add('singing');
   speak(t.lines[j],()=>{if(gen!==turn)return;heard.add(j);lines[j].classList.add('heard');lines[j].classList.remove('singing');index=(j+1)%4;update();
     if(chain&&j<3)timer=setTimeout(()=>run(j+1,true),1900);else stop()})
 }
 lines.forEach((l,i)=>l.onclick=()=>{stop();run(i,false)});
 play.onclick=()=>{if(playing)return stop();backing=true;mix();run(index,true)};
 finish.onclick=api.done;update();return stop;
}

