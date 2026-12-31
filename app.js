
'use strict';
const $=(s,el=document)=>el.querySelector(s),$$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const app=$('#app'),music=$('#music'),dialog=$('#dialog'),header=$('#header');
const icon=(name)=>`<svg class="ico ${name}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||ICONS.sparkles}</svg>`;
const star='<svg viewBox="0 0 36 36" class="gold" aria-hidden="true"><path d="M16 3Q18 0 20 3L24 11L33 12Q36 13 34 16L27 23L29 32Q29 35 26 34L18 30L9 34Q6 35 7 31L8.5 23L2 16Q0 13 3 12L12 11Z" fill="#ffce26" stroke="#f7a00c" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 14L17 6M6 16L9 15" stroke="#fff5a9" stroke-width="3" stroke-linecap="round"/></svg>';
const titleIcons={lessons:`<svg viewBox="0 0 42 40" aria-hidden="true" stroke-linejoin="round"><path d="M2 9Q12 5 21 10Q31 5 40 9V35Q30 32 21 37Q12 32 2 35Z" fill="#126bc0" stroke="#126bc0" stroke-width="3"/><path d="M4 5Q14 3 21 9Q28 3 38 5V30Q28 29 21 34Q13 29 4 30Z" fill="#def4ff" stroke="#2599ed" stroke-width="2.5"/><path d="M21 9V33M8 12Q12 12 16 14M8 18Q12 18 16 20M26 14Q30 12 34 12M26 20Q30 18 34 18" stroke="#2486d8" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M28 5V17L31 14L34 16V4" fill="#ff9231"/></svg>`,games:`<svg viewBox="0 0 42 40" aria-hidden="true"><path d="M3 18Q5 6 14 8Q21 10 28 8Q37 6 39 18L41 30Q40 39 33 34L27 28H15L9 34Q1 39 1 30Z" fill="#9162e7" stroke="#6444b6" stroke-width="2" stroke-linejoin="round"/><path d="M12 15V23M8 19H16" stroke="white" stroke-width="3.5" stroke-linecap="round"/><circle cx="27" cy="21" r="2.6" fill="#ffdb5e"/><circle cx="32" cy="16" r="2.6" fill="#53efc0"/></svg>`};
const key='meb2-friends-v1',getProgress=()=>{try{return new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{return new Set()}};
let stars=getProgress(),activePage=6,clean=null,voiceID=0,audioClip=null,ctx,musicOn=false,backing=false,voicing=false,recording=false,toastTimer,storageOK=true;
function save(k){stars.add(k);try{localStorage.setItem(key,JSON.stringify([...stars]))}catch{storageOK=false}updateCount()}
function pageScore(n){return [0,1,2,3].filter(i=>stars.has(`${n}-${i}`)).length}
function firstOpen(p){return Math.max(0,p.tasks.findIndex((_,i)=>!stars.has(`${p.page}-${i}`)))}
function shuffle(list){const a=list.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const cap=s=>s[0].toUpperCase()+s.slice(1);
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('open');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('open'),3100)}
function fx(kind){
 try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;
 o.type='sine';o.frequency.value=kind==='yes'?680:kind==='no'?260:490;
 o.frequency.exponentialRampToValueAtTime(kind==='no'?160:kind==='yes'?1130:630,t+.11);g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.0001,t+(kind==='tap'?.08:.28));o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.3)}catch{}
}
function mix(){
 music.volume=recording?0:voicing?(backing?.105:.036):.185;
 if((musicOn||backing)&&!document.hidden&&!recording){if(music.paused)music.play().catch(()=>{})}else music.pause();
 const btn=$('#musicBtn');if(btn){btn.classList.toggle('on',musicOn||backing);btn.setAttribute('aria-pressed',musicOn||backing);btn.title=(musicOn||backing)?'Turn music off':'Turn music on';btn.setAttribute('aria-label',btn.title)}
}
function quiet(){voiceID++;if(audioClip){audioClip.pause();audioClip=null}window.speechSynthesis?.cancel();voicing=false;mix()}
function speak(s,after,speed=1){
 quiet();if(!s)return after?.();let id=voiceID,ended=false;
 voicing=true;mix();
 function end(){if(id!==voiceID||ended)return;ended=true;voicing=false;audioClip=null;mix();after?.()}
 function fallback(){
  if(id!==voiceID)return;
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){toast('Read with your teacher: '+s);setTimeout(end,1000);return}
  let u=new SpeechSynthesisUtterance(s==='Z'?'zed':s==='A'?'ay':s);
  u.lang='en-GB';u.rate=.84*speed;const voice=window.speechSynthesis.getVoices().find(v=>v.lang==='en-GB');if(voice)u.voice=voice;
  u.onend=end;u.onerror=()=>{if(id===voiceID){toast('Read aloud together: '+s);end()}};window.speechSynthesis.speak(u)
 }
 const path=speechFiles[s]||speechFiles[s.replaceAll("’","'")]||speechFiles[s.replaceAll("'","’")];if(!path)return fallback();
 const a=audioClip=new Audio('media/'+path);a.playbackRate=speed;a.onended=end;a.play().catch(fallback)
}
document.addEventListener('visibilitychange',()=>{mix()});
function skillRow(str,mode='chip'){return `<div class="skills">${[...str].map(k=>`<span class="${mode} ${k}">${icon(skills[k][1])}${skills[k][0]}</span>`).join('')}</div>`}
function updateCount(){if(PhUI.active)return PhUI.count();const b=$('#progressBtn');if(b){b.innerHTML=star+earnedStars();b.setAttribute('aria-label',`My progress, ${earnedStars()} of ${total} stars`)}}
function topbar(tab){
 header.innerHTML=`<div class="wrap bar"><a class="brand" href="#${urlFor()}" aria-label="My English Buddy Year 2 by Mr.Asnawi Romly"><img alt="" src="art/buddy.svg"><span><span class="logoWords"><span>My English <b>Buddy</b></span> <span class="year">Year 2</span></span><small>by Mr.Asnawi Romly</small></span></a>
 <nav aria-label="Main">${[['home','house'],['lessons','book-open'],['games','gamepad-2']].map(([name,ic])=>`<a href="#${urlFor(name)}" class="navLink${tab===name?' current':''}" ${tab===name?'aria-current="page"':''}>${icon(ic)}${cap(name)}</a>`).join('')}</nav>
 <div class="barEnd"><button id="musicBtn" class="tool">${icon('music-2')}</button><button id="progressBtn" class="starCount" title="My progress"></button></div></div>`;
 updateCount();mix();$('#musicBtn').onclick=()=>{musicOn=!(musicOn||backing);backing=false;mix();toast(musicOn?'Music on':'Music off')};$('#progressBtn').onclick=progress;
}
function panel(content){
 $('#dialogBody').innerHTML=`<button class="closeDialog tool" aria-label="Close">${icon('x')}</button>${content}`;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$('.closeDialog').onclick=()=>dialog.close()
}
dialog.onclick=e=>{if(e.target===dialog||e.target.closest('a'))dialog.close()};
function progress(){
 panel(`<div class="win">${star}<h2>${unitTitle} · My progress</h2><p>${earnedStars()} of ${total} stars</p></div><div class="progressList">${lessons.map(p=>`<a href="#page/${p.page}/${firstOpen(p)}"><span>${p.page} · ${p.title}</span><span>${pageScore(p.page)}/4 ${star}</span></a>`).join('')}<a href="#${urlFor('games')}"><span>Game zone</span><span>${games.filter(g=>stars.has(g.key)).length}/4 ${star}</span></a></div><p class="subtle">${storageOK?'Stars are saved in this browser.':'Stars last until you close this page.'} Earn one for each activity and game.</p>`+
 (earnedStars()?`<button class="more reset">${icon('rotate-ccw')}Reset progress</button>`:''));
 if($('.reset'))$('.reset').onclick=()=>{panel(`<h2>Reset all stars?</h2><p>This will clear the stars earned for ${unitTitle} in this browser.</p><div class="row"><button class="btn white" id="cancelReset">Keep stars</button><button class="btn" id="resetNow">Reset stars</button></div>`);$('#cancelReset').onclick=progress;$('#resetNow').onclick=()=>{stars=new Set([...stars].filter(s=>!inUnit(s)));try{localStorage.setItem(key,JSON.stringify([...stars]))}catch{}dialog.close();render()}}
}
function guide(){if(PhUI.active)return PhUI.guide();
 panel(`<h2>Teacher’s guide</h2><p>${unitTitle} · Super Minds Student’s Book 1, printed pages ${range}</p>${printButton(isBeach?"My_English_Buddy_At_the_Beach_Teacher":isRobot?"My_English_Buddy_The_Robot_Teacher":isDress?"My_English_Buddy_Get_Dressed_Teacher":isHouse?"My_English_Buddy_The_Old_House_Teacher":isFree?"My_English_Buddy_Free_Time_Teacher":isLunch?"My_English_Buddy_Lunchtime_Teacher":isPet?"My_English_Buddy_Pet_Show_Teacher":isToys?"My_English_Buddy_Lets_Play_Teacher":"My_English_Buddy_Teacher","Scripts & answers PDF")}<section class="notes">
 ${lessons.map(p=>`<article><h3>${p.page} · ${p.title}</h3>${skillRow(p.skills,'xs')}<p>${p.focus} ${p.tip}</p>${teacherCues(p.page)}<a class="more" href="#page/${p.page}/0">Open page ${p.page}</a></article>`).join('')}</section>
 <p><b>Listen and speak</b></p><p>These are new recordings and an original backing track. ${isBeach?'Use the new practice scripts for this unit. Pages 106 and 108 use original spoken rhymes. Some prompts use the English voice on your device. For group work, read the scripts twice and pause after each clue.':isRobot?'Use the new spoken rhymes on pages 94 and 96. The listening chart, interviews and robot pet have new practice scripts. Some lines use the English voice on your device. If no voice is available, read the printed lines twice, pausing for an answer.':isDress?'Use the new spoken rhymes on pages 82 and 84. Pages 85 and 89 use new listening clues. Some tasks, including the rhymes, use your device’s English voice. If the device has no voice, read the script twice, pausing for an answer.':isHouse?'Pages 70 and 72 have new spoken rhymes. Listening tasks use fresh classroom examples. Some lines and personal answers use the English voice on your device. If there is no voice, read the words in the teacher’s guide.':isFree?'Pages 58 and 60 use new spoken rhymes. The interviews and listening checks on pages 59, 61, 64 and 67 use new practice scripts. A few prompts use your device’s English voice. Read the script aloud if a voice is unavailable.':isLunch?'Pages 46 and 48 use original spoken rhymes. The listening checks, shopping list and imagination prompts use new scripts. For the full scripts, answer key and dice game, open the PDF.':isPet?'Pages 34 and 36 use original spoken chants. The prize results and park clues are new practice scripts. Use the PDF for scripts and suggested answers. Please use toy animals for acting.':isToys?'Pages 22 and 24 use new spoken chants. Page 32 uses an original guided listening script. Use the teacher PDF for all listening cues and the printed answers.':isSchool?'The chants on pages 10 and 12 are new spoken rhymes. Use real objects to support each phrase.':'The four practice colours on page 7 follow the paths in the book.'}</p><p><b>Paper games</b></p>${games.map(g=>`<p>${g.title} — ${g.rounds.map(r=>r[2]).join(', ')}.</p>`).join('')}<p></p><p>Speaking is self-checked. Children can repeat with a partner or record a short clip to compare. The clip stays on this device and is discarded when they leave the activity. Additional speech uses the browser’s English voice.</p>
 <p><b>Stars</b></p><p>Give pupils time to try again. One star means a task was completed. It does not measure pronunciation. Start a fresh session for another group by resetting stars.</p>
 <p class="subtle">Story panels and portraits from the supplied Super Minds Student’s Book 1 by Herbert Puchta, Günter Gerngross and Peter Lewis-Jones, © Cambridge University Press 2012.</p>`)
}
$('#guide').onclick=guide;
function cards(isGame=false){
 return `<div class="cardGrid ${isGame?'games':''}">${(isGame?games:lessons).map((p,i)=>{
 const earned=isGame?stars.has(p.key):pageScore(p.page)===4;
 return `<a class="card" href="${isGame?'#play/'+p.key:'#page/'+p.page+'/'+firstOpen(p)}">
 <div class="cover"><img src="art/${isGame?'game-'+(p.type||p.key):'p'+p.page}.webp" alt="">${!isGame?`<span class="pageNo">Page ${p.page}</span>`:''}${earned?`<span class="mark" aria-label="Completed">${star}</span>`:isGame?`<span class="pageNo">${icon('play')}</span>`:''}</div>
 <div class="cardInfo"><h3>${p.title}</h3><div class="caption">${isGame?p.sub:`${p.skills.slice(0,2).split('').map(s=>`<span class="xs ${s}">${icon(skills[s][1])}${skills[s][0]}</span>`).join('')}`}</div></div></a>`}).join('')}</div>`
}
function home(){
 let next=lessons.find(x=>pageScore(x.page)<4),n=lessons.filter(p=>pageScore(p.page)===4).length,started=lessons.some(p=>pageScore(p.page)>0);
 app.innerHTML=`${unitBar()}<section class="hero ${isBeach?'beachHero':isRobot?'robotHero':isDress?'dressHero':isHouse?'houseHero':isFree?'freeHero':isLunch?'lunchHero':isPet?'petHero':isToys?'toyHero':isSchool?'schoolHero':''}"><div class="unitLine"><span class="pill">${icon('book-open')}Pages ${range}</span></div><h1>${unitTitle}</h1>${skillRow('LSRW')}<a class="btn cta" href="#page/${next?.page||lessons[0].page}/${next?firstOpen(next):0}">${icon('play')}${!started?'Start learning':next?'Continue learning':'Practise again'}</a></section>
 <section><div class="sectionBar"><h2 class="secTitle">${titleIcons.lessons}My lessons</h2><button class="stat" id="progressLink"><span class="meter"><i style="width:${n*100/lessons.length}%"></i></span>${n} of ${lessons.length} complete</button></div>${cards()}</section>
 <section><div class="sectionBar"><h2 class="secTitle">${titleIcons.games}Game zone</h2><a class="more" href="#${urlFor('games')}">All games${icon('chevron-right')}</a></div>${cards(true)}</section>`;
 $('#progressLink').onclick=progress
}
function indexView(isGame){
 app.innerHTML=`${unitBar(isGame?'games':'lessons')}<div class="sectionBar"><h1 class="secTitle">${isGame?titleIcons.games+'Game zone':titleIcons.lessons+'My lessons'}</h1><button class="more" id="guide2" aria-label="Open teacher’s guide">${icon('graduation-cap')}Teacher’s guide</button></div>
 <div class="indexList">${(isGame?games:lessons).map(p=>`<section class="lessonRow"><a class="rowImage" aria-label="Open ${p.title}" href="${isGame?'#play/'+p.key:'#page/'+p.page+'/'+firstOpen(p)}"><img src="art/${isGame?'game-'+(p.type||p.key):'p'+p.page}.webp" alt=""></a>
 <div><div class="rowName"><span class="kicker">${isGame&&isSchool?"Pages "+p.page+"–"+(p.page+2):"Page "+p.page}</span><h2>${p.title}</h2></div>${skillRow(p.skills,'xs')}<p>${isGame?p.sub+' · '+p.detail:p.focus}</p>
 <div class="linkList">${isGame?`<a class="btn" href="#play/${p.key}">${stars.has(p.key)?star:icon('play')}${stars.has(p.key)?'Play again':'Play'}</a>${printButton('game-'+p.key)}`:p.tasks.map((t,i)=>`<a class="taskLink" href="#page/${p.page}/${i}">${stars.has(`${p.page}-${i}`)?star:icon(t.icon)}${t.title}</a>`).join('')}${isGame?'':printButton('page-'+p.page,'Page PDF')}</div></div></section>`).join('')}</div>`;$('#guide2').onclick=guide
}



function cleanup(){
 let old=clean;clean=null;if(old)old();backing=false;quiet()
}
function doneScreen(p,i,isGame=false){
 if(!$('#work'))return;
 cleanup();
 const k=isGame?p.key:`${p.page}-${i}`,again=stars.has(k);
 save(k);fx('yes');
 const more=!isGame&&pageScore(p.page)<4;
 const next=more?(p.tasks.findIndex((_,j)=>j>i&&!stars.has(`${p.page}-${j}`))):-1;
 let nextUrl=isGame?urlFor('games'):more?`page/${p.page}/${next<0?firstOpen(p):next}`:`play/${relatedGame(p.page).key}`;
 const nextLabel=isGame?'Game zone':more?'Next activity':'Play '+relatedGame(p.page).title;
 app.innerHTML=`<section class="finished win"><div class="shine">${star}</div><h1>${earnedStars()===total?`All ${total} stars!`:more||isGame?'Well done!':'Page complete!'}</h1>
 <p>${again?'Great practice!':`You earned a star for ${isGame?p.title:p.tasks[i].title}.`}</p><p class="subtle">${earnedStars()} of ${total} stars collected</p>
 <div class="row"><button class="btn white" id="replay">${icon('rotate-ccw')}Try again</button><a class="btn" href="#${nextUrl}">${icon(!more?'gamepad-2':'play')}${nextLabel}</a></div>
 ${!more&&!isGame&&p.page<lessons.at(-1).page?`<a class="more" href="#page/${p.page+1}/${firstOpen(lessons.find(l=>l.page===p.page+1))}">Go to page ${p.page+1}</a>`:''}
 <a href="#${urlFor()}" class="more">${icon('house')}Back home</a></section>`;
 $('#replay').onclick=render;window.scrollTo(0,0)
}
function render(){
 cleanup();if(dialog.open)dialog.close();
 const [raw,ref,part]=location.hash.slice(1).split('/');
 PhUI.active=raw==='phonics';
 if(PhUI.active){PhUI.render(ref,part,location.hash.split('/')[3]);return}
 const route=raw.replace(/^(friends|school|toys|pets|lunch|free|house|dress|robot)-/,'');
 selectUnit(route==='page'?(+ref<10?0:+ref<22?1:+ref<34?2:+ref<46?3:+ref<58?4:+ref<70?5:+ref<82?6:+ref<94?7:+ref<106?8:9):route==='play'?(ref?.startsWith('beach-')?9:ref?.startsWith('robot-')?8:ref?.startsWith('dress-')?7:ref?.startsWith('house-')?6:ref?.startsWith('free-')?5:ref?.startsWith('lunch-')?4:ref?.startsWith('pets-')?3:ref?.startsWith('toys-')?2:ref?.startsWith('school-')?1:0):raw.startsWith('friends-')?0:raw.startsWith('school-')?1:raw.startsWith('toys-')?2:raw.startsWith('pets-')?3:raw.startsWith('lunch-')?4:raw.startsWith('free-')?5:raw.startsWith('house-')?6:raw.startsWith('dress-')?7:raw.startsWith('robot-')?8:9);
 const lesson=lessons.find(p=>p.page===+ref),game=games.find(g=>g.key===ref);
 const tab=route==='play'?'games':route==='page'?'lessons':['lessons','games'].includes(route)?route:'home';
 topbar(tab);
 window.scrollTo(0,0);
 if(route==='play'&&game){
  app.innerHTML=`<section class="workArea"><div class="row subRow"><a class="more" href="#${urlFor('games')}">${icon('chevron-left')}Game zone</a><a class="more" href="#page/${game.page}/0">${isSchool?"Pages "+game.page+"–"+(game.page+2):"Page "+game.page+" lesson"}</a>${printButton("game-"+game.key)}</div><div class="taskTop"><h1 class="secTitle">${titleIcons.games}${game.title}</h1>${skillRow(game.skills)}</div><div class="board gamebox" id="work"></div></section>`;
  const rounds=shuffle(game.rounds).map(([prompt,say,a,b,c])=>({prompt,say,answer:a,options:shuffle([a,b,c])}));
  clean=mountGame($('#work'),game.type||game.key,rounds,{speak,fx,finish:()=>doneScreen(game,0,true)})
 }else if(route==='page'&&lesson){
  activePage=lesson.page;const i=/^[0-3]$/.test(part)?+part:0,t=lesson.tasks[i];
  app.innerHTML=`<section class="workArea"><div class="row subRow"><a class="more" href="#${urlFor('lessons')}">${icon('chevron-left')}All lessons</a><div class="pages ${isSchool?'schoolPages':''}">${lessons.map(l=>`<a class="${l===lesson?'sel':''}" href="#page/${l.page}/${firstOpen(l)}" aria-label="Page ${l.page}">${l.page}</a>`).join('')}</div>${printButton('p'+lesson.page+'-'+(i+1))}</div>
  <div class="taskTop"><div class="rowName"><span class="kicker">Page ${lesson.page}</span><h1>${lesson.title}</h1></div>${skillRow(t.skill)}</div>
  <div class="tabs">${lesson.tasks.map((x,j)=>`<a href="#page/${lesson.page}/${j}" ${i===j?'aria-current="step"':''}>${stars.has(`${lesson.page}-${j}`)?star:icon(x.icon)}${x.title}</a>`).join('')}</div>
  <div class="board" id="work"></div>
  <div class="subRow row footNav"><a class="more" href="#play/${relatedGame(lesson.page).key}">${icon('gamepad-2')}${relatedGame(lesson.page).title}</a><button class="more" id="tips">${icon('lightbulb')}Teacher tip</button></div></section>`;
  $('#tips').onclick=()=>panel(`<h2>Page ${lesson.page}</h2><p>${lesson.focus}</p><p>${lesson.tip}</p>${teacherCues(lesson.page)}${printButton("page-"+lesson.page,"Print page "+lesson.page)}`);
  const api={speak,fx,icon,toast,music:on=>{backing=on;mix()},done:()=>doneScreen(lesson,i)},host=$('#work');
  const map={shore9:mountShore9,invite9:mountInvite9,weather9:mountWeather9,beach9:mountBeach9,able8:mountAble8,creature8:mountCreature8,skeleton8:mountSkeleton8,robot8:mountRobot8,garment7:mountGarment7,outfit7:mountOutfit7,textile7:mountTextile7,dress7:mountDress7,rooms6:mountRooms6,home6:mountHome6,count6:mountCount6,habitat6:mountHabitat6,week:mountWeek,mark5:mountMark,survey:mountSurvey,poster5:mountPoster5,lunch:mountLunch,market:mountMarket,lunchGame:mountLunchGame,shopping:mountShopping,silly:mountSilly,park:mountPark,posPlay:mountPositions,pet:mountPet,toyListen:mountToyListen,toyNames:mountToyNames,imagine:mountImagine,toyDraw:mountCreate,spellBoard:mountCreate,tanPieces:mountTangram,tanBuild:mountTangram,tanPicture:mountTangram,tanCreate:mountTangram,pick:pickTask,chant:echoChant,objectBoard:mountSchoolPlay,sortDesks:mountSchoolPlay,deskDetective:mountSchoolPlay,actions:mountSchoolPlay,actionOrder:mountSchoolPlay,drawBag:mountPalette,art:mountPalette,mix:mountPalette,tint:mountPalette,poster:mountPalette,count:mountPalette,abc:letterBoard,listen:questions,gaps:questions,quiz:questions,match:questions,build:buildWords,say:repeatTalk,story:readStory,hats:mountHats,lines:mountHats,trace:mountStudio};
  clean=map[t.kind](host,t,api)
 }else if(route==='lessons'||route==='games')indexView(route==='games');else home();
 document.title=(route==='page'&&lesson?`Page ${lesson.page} · ${lesson.title} | `:route==='play'&&game?game.title+' | ':'')+'My English Buddy Year 2 by Mr.Asnawi Romly';
}
function letterBoard(host,t,api){
 let timer,run=false,step=0,seen=new Set(),stopped=false;
 host.innerHTML=`<h2>Listen and say the alphabet</h2><p class="subtle">Tap a letter or play the A–Z chant. Say each letter out loud.</p>
 <div class="alphabet">${alphabet.map((l,i)=>`<button data-l="${l}" class="tile tint${i%5}" aria-label="Letter ${l}">${l}</button>`).join('')}</div>
 <div class="row controls"><button id="chant" class="btn lilac"></button><button id="sayDone" class="btn" disabled>${icon('check')}I said it!</button></div><p class="feedback" role="status" id="heard"></p>`;
 const a=$('#chant'),b=$('#sayDone'),letters=$$('.tile',host);
 function status(){b.disabled=seen.size<5;$('#heard').textContent=seen.size===26?'All 26 letters!':seen.size>=5?`${seen.size} of 26 letters. Keep going or finish.`:`Hear ${5-seen.size} more ${seen.size===4?'letter':'letters'} to earn a star.`;a.innerHTML=icon(run?'pause':'music-2')+(run?'Pause':step?'Continue chant':'Play A–Z chant')}
 function stop(){clearTimeout(timer);run=false;backing=false;quiet();status()}
 function play(i,auto){
  if(stopped)return;letters.forEach(el=>el.classList.remove('hi'));letters[i].classList.add('hi','heard');seen.add(i);status();
  speak(alphabet[i],()=>{if(!auto||stopped||!run)return;step=i+1;
   if(step===26){step=0;stop();fx('yes');return}
   timer=setTimeout(()=>play(step,true),[6,13,18,22].includes(i)?760:340)
  })
 }
 a.onclick=()=>{if(run)return stop();run=true;backing=true;mix();play(step,true)};
 letters.forEach((el,i)=>el.onclick=()=>{stop();step=0;play(i,false)});
 b.onclick=api.done;status();return()=>{stopped=true;clearTimeout(timer)}
}
const nextBtn=(last=false)=>`<button class="btn" id="next">${icon(last?'check':'play')}${last?'Finish':'Next'}</button>`;
const listenBtn=(text='Listen')=>`<button class="btn lilac" id="listen">${icon('volume-2')}${text}</button>`;
const face=(name)=>`<img src="art/k${friends.indexOf(name)}.webp" alt="">`;
const count=(i,n,label='Question')=>`<div class="kicker count">${label} ${i+1} of ${n}</div>`;
function questions(host,t,api){
 const ballon=t.sub==='balloons',hear=t.kind==='listen',gap=t.kind==='gaps',match=t.kind==='match';
 let round=0,locked=false,tries=0,tot=t.words?.length||t.items?.length||(gap?7:5),seen=[];
 const ranges=['ABC','EFG','HIJ','LMN','PQR','UVW','XYZ'];
 function present(){
  locked=false;tries=0;
  let prompt,ans,options,say,pic=0,lead='',heading='',extra='',hint='';
  if(hear){
   ans=t.words[round];say=ans;prompt=ballon?'Listen and pop the balloon.':'Which letter do you hear?';
   options=ballon?shuffle(colours):shuffle([ans,...shuffle(alphabet.filter(l=>l!==ans)).slice(0,3)]);
   if(ballon)extra='Say the colour after you hear it.';
   hint='Look for '+ans+'.'
  }else if(gap){
   const s=ranges[round];ans=s[1];options=shuffle([ans,alphabet[alphabet.indexOf(ans)+2]||'W',alphabet[(alphabet.indexOf(ans)+4)%26]]);
   prompt='Find the missing letter.';lead=`<div class="row gapLine"><span>${s[0]}</span><span class="blank">?</span><span>${s[2]}</span></div>`;
   hint=`Say ${s[0]}, ${ans}, ${s[2]}.`
  }else if(match){
   const order=[2,0,4,3,1],who=order[round];ans=friends[who];say=bubbleLines[round];
   prompt=`Who says this in picture ${[2,3,6,7,8][round]}?`;
   lead=`<div class="bubble">${round+1}. ${say}</div>`;options=friends;hint=`Look at picture ${[2,3,6,7,8][round]} again. Find ${ans}.`;
   extra='Match each speech bubble to a friend.'
  }else{
   const [p,a,b,c,n]=t.items[round];prompt=p;ans=a;options=shuffle([a,b,c]);say=p;pic=n;
   if(pic)lead=`<img class="clue" src="art/s${n}.webp" alt="Picture ${n} from the story">`;
   hint=pic?storyNotes[n-1]:'Choose the kind invitation.'
  }
  const showFaces=match||(t.kind==='quiz'&&pic);
  host.innerHTML=`${count(round,tot)}<h2>${prompt}</h2>${extra?`<p class="subtle">${extra}</p>`:''}
   ${lead}${say?`<div class="row quizListen">${listenBtn('Listen')}</div>`:''}
   <div class="choices ${ballon?'balloons':showFaces?'faceChoices':''}">${options.map((opt,i)=>`<button class="option ${ballon?'balloon '+opt:''}${hear&&!ballon||gap?' bigLetter':''}" data-value="${opt}" ${ballon?`aria-label="${cap(opt)} balloon"`:''}>${ballon?'<span class="orb"></span>':showFaces?face(opt):''}${ballon?'':opt}${match&&seen.includes(opt)?`<b>${seen.indexOf(opt)+1}</b>`:''}</button>`).join('')}</div>
   <p class="feedback" role="status">${match?'Look at the speech bubble and tap the speaker.':hear?'Play the sound as often as you like.':''}</p>
   <div class="row answerNav" hidden>${nextBtn(round+1===tot)}</div>`;
  if(say)$('#listen').onclick=()=>speak(say);
  if(hear||match)speak(say);
  const feedback=$('.feedback',host);
  for(const o of $$('.option',host))o.onclick=()=>{
   if(locked)return;
   if(o.dataset.value!==ans){
    tries++;o.classList.remove('wrong');void o.offsetWidth;o.classList.add('wrong');fx('no');
    feedback.className='feedback retry';feedback.textContent=tries<2?'Good try! Have another go.':hint;return
   }
   locked=true;seen.push(ans);o.classList.remove('wrong');o.classList.add('right');fx('yes');
   if(hear||gap)speak(ans);
   if(gap)$('.blank',host).textContent=ans;
   if(match&&!$('b',o))o.insertAdjacentHTML('beforeend',`<b>${round+1}</b>`);
   feedback.className='feedback correct';feedback.textContent=ballon?`Pop! It’s ${ans}.`:match?`Yes! Number ${round+1} is ${ans}.`:`Well done! ${ans}`;
   $('.answerNav',host).hidden=false;$('#next').focus({preventScroll:true});
   $('#next').onclick=()=>{if(++round===tot)api.done();else present()}
  }
 }
 present()
}


function readStory(host,t,api){
 let n=t.first,timer;
 function draw(){
  clearTimeout(timer);quiet();const lines=speechLines[n-1],last=n===t.last;
  host.innerHTML=`<div class="storyHead"><span class="kicker count">Picture ${n>=75?n-74:n>=67?n-66:n>=59?n-58:n>=51?n-50:n>=43?n-42:n>=35?n-34:n>=27?n-26:n>=19?n-18:n>10?n-10:n} · ${n-t.first+1} of ${t.last-t.first+1}</span><h2>${t.first>=75?"The top of the hill":t.first>=67?"The problem":t.first>=59?"The cap":t.first>=51?"At the house":t.first>=43?"We’re lost!":t.first>=35?"The pizza":t.first>=27?(t.first===27?"The spider":"A big surprise"):t.first>=19?(t.first===19?"The go-kart race":"The winner"):t.first>10?(t.first===11?'Watch out, Flash!':'My bag!'):t.first===1?'Meet the Super Friends':'Tabby’s secret'}</h2></div>
  <div class="storybody"><img class="scene" alt="${storyNotes[n-1]}" src="art/s${n}.webp">
  <div class="speech"><p>${storyNotes[n-1]}</p>${lines.map((s,i)=>`<button class="lineRead">${icon('volume-2')}<span>${s}</span></button>`).join('')}
  <span class="subtle">Tap a line. Listen and repeat.</span></div></div>
  <div class="row controls"><button class="btn white" ${n===t.first?'disabled':''} id="back">Back</button>${listenBtn('Read aloud')}${nextBtn(last)}</div>
  <div class="dots">${Array.from({length:t.last-t.first+1},(_,i)=>`<i class="${i<=n-t.first?'on':''}"></i>`).join('')}</div>`;
  const els=$$('.lineRead',host);
  function read(j,chain=false){
   clearTimeout(timer);els.forEach(el=>el.classList.remove('reading'));els[j].classList.add('reading');
   speak(lines[j],()=>{els[j].classList.remove('reading');if(chain&&j<lines.length-1)timer=setTimeout(()=>read(j+1,true),380)})
  }
  els.forEach((e,i)=>e.onclick=()=>read(i));$('#listen').onclick=()=>read(0,true);
  $('#back').onclick=()=>{if(n>t.first){n--;draw()}};
  $('#next').onclick=()=>{if(last)api.done();else{n++;draw()}}
 }
 draw();return()=>clearTimeout(timer)
}
function buildWords(host,t,api){
 let i=0;
 function draw(){
  const phrase=t.phrases[i],parts=phrase.split(' ');let scrambled=shuffle(parts);if(scrambled.join(' ')===phrase)scrambled.push(scrambled.shift());
  const chosen=[];
  host.innerHTML=`${count(i,t.phrases.length,'Sentence')}<h2>Put the words in order.</h2><p class="subtle">Listen, then tap each word. Tap again to take it back.</p>
  ${(isRobot||isBeach)&&t.pics?.[i]?'<img class="rbBuildPic" src="art/'+t.pics[i]+'.webp" alt="Picture clue">':''}<div class="row quizListen">${listenBtn()}</div><div class="slots"></div><div class="bank">${scrambled.map((w,j)=>`<button class="wordBlock">${w}</button>`).join('')}</div>
  <p class="feedback" role="status"></p><div class="row controls"><button class="btn white" id="undo">${icon('rotate-ccw')}Start over</button><button id="check" class="btn">${icon('check')}Check</button></div>`;
  $('#listen').onclick=()=>speak(phrase);
  const blocks=$$('.wordBlock',host);
  function update(){
   $('#check').disabled=chosen.length!==parts.length;$('#undo').disabled=!chosen.length;
   $('.feedback',host).textContent='';
   blocks.forEach((e,j)=>{e.disabled=chosen.includes(j);e.onclick=()=>{chosen.push(j);fx('tap');update()}});
   $('.slots',host).innerHTML=parts.map((w,j)=>chosen[j]!=null?`<button class="wordBlock placed">${scrambled[chosen[j]]}</button>`:'<span class="emptyBlock"></span>').join('');
   $$('.placed',host).forEach((e,j)=>e.onclick=()=>{chosen.splice(j,1);update()})
  }
  $('#undo').onclick=()=>{chosen.length=0;update()};
  $('#check').onclick=()=>{
   if(chosen.map(j=>scrambled[j]).join(' ')===phrase){
    fx('yes');speak(phrase);$('.feedback',host).className='feedback correct';$('.feedback',host).textContent='Yes! Now say the sentence.';
    $$('.placed',host).forEach(el=>el.disabled=true);
    $('.controls',host).innerHTML=nextBtn(i+1===t.phrases.length);$('#next').onclick=()=>{++i===t.phrases.length?api.done():draw()}
   }else{
    fx('no');const idx=chosen.findIndex((v,j)=>scrambled[v]!==parts[j]);$('.feedback',host).className='feedback retry';$('.feedback',host).textContent=`Try “${parts[idx]}” in space ${idx+1}.`;speak(phrase)
   }
  };update();speak(phrase)
 }
 draw()
}
function repeatTalk(host,t,api){
 let i=0,stream=null,rec=null,url=null,timer=0,alive=true,seq=0;
 function clear(){
  seq++;clearTimeout(timer);if(rec&&rec.state==='recording')rec.stop();stream?.getTracks().forEach(tr=>tr.stop());stream=null;rec=null;
  $('.myVoice',host)?.pause();if(url)URL.revokeObjectURL(url);url=null;recording=false;mix()
 }
 function draw(){
  clear();quiet();
  const [k,s]=t.items[i];
  host.innerHTML=`${count(i,t.items.length,'Line')}<h2>${activePage===8?'Listen and repeat.':'Speak with a friend.'}</h2><p class="subtle">${t.lead?t.lead:activePage===8?'Pretend you are the character.':'Take turns. Try your own name and age, too.'}</p>
  ${t.pics?.[i]?'<img class=partnerToy src="art/'+t.pics[i]+'.webp" alt="Picture clue">':activePage===17?numberedRow():activePage===28?'<img class=partnerClue src=art/check'+[1,1,2,2,4,4][i]+'.webp alt=Toy>':activePage===23?'<img class=partnerToy src=art/'+(i<6?'t7':'t1')+'.webp alt=Toy>':''}<div class="actor"><div>${k===-1?'<img src="art/man.webp" alt="">':face(friends[k])}<b>${k===-1?'Man':friends[k]}</b></div><div class="bubble">${s}</div></div>
  <div class="row controls">${listenBtn()}<button class="btn white" id="record">${icon('mic')}Record me</button></div>
  <audio class="myVoice" hidden controls></audio>
  <p class="feedback" role="status">Recording is optional. You can also speak to a partner.</p>
  <div class="row"><button id="said" class="btn">${icon('check')}I said it!</button></div>`;
  const msg=$('.feedback',host),button=$('#record'),player=$('.myVoice',host);
  $('#listen').onclick=()=>{player.pause();speak(s)};
  player.onplay=()=>{quiet();recording=true;mix()};player.onpause=()=>{recording=false;mix()};
  button.onclick=async()=>{
   if(rec?.state==='recording'){rec.stop();return}
   clear();quiet();
   const id=seq;button.disabled=true;player.hidden=true;
   try{
    const input=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
    if(!alive||seq!==id){input.getTracks().forEach(t=>t.stop());return}
    stream=input;const r=rec=new MediaRecorder(input),buffers=[];
    r.ondataavailable=e=>{if(e.data.size)buffers.push(e.data)};
    r.onstop=()=>{
     if(!alive||seq!==id)return;clearTimeout(timer);
     stream.getTracks().forEach(tr=>tr.stop());recording=false;mix();
     button.innerHTML=icon('mic')+'Record again';$('#listen').disabled=false;
     if(!buffers.length){msg.textContent='Please try again or speak to a friend.';return}
     url=URL.createObjectURL(new Blob(buffers,{type:r.mimeType}));player.src=url;player.hidden=false;msg.textContent='Play your voice. Does it sound like the example?'
    };
    recording=true;mix();r.start();button.disabled=false;$('#listen').disabled=true;
    msg.textContent='Speak now. Tap Stop when you finish.';button.innerHTML=icon('pause')+'Stop';timer=setTimeout(()=>{if(r.state==='recording')r.stop()},8000)
   }catch{if(alive&&seq===id){clear();button.disabled=false;msg.textContent='The microphone is unavailable. Say the line to a friend, then tap “I said it!”.'}}
  };
  $('#said').onclick=()=>{++i===t.items.length?api.done():draw()};speak(s)
 }
 draw();return()=>{alive=false;clear()}
}
window.addEventListener('hashchange',render);
window.addEventListener('pagehide',cleanup);
window.addEventListener('pageshow',e=>{if(e.persisted)render()});
render()


