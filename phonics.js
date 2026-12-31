window.PhUI=(()=>{

'use strict';
const bank=window.PhBank, extras=window.PhExtra, keyFor=(m,n)=>`phonic-${m}-${n}`;
const has=(m,n)=>stars.has(keyFor(m,n));
const tally=(s,m)=>s.words.filter(w=>has(m,w.name)).length;
const score=s=>tally(s,'clip')+tally(s,'map');
const points=()=>bank.reduce((a,s)=>a+score(s),0),bonus=()=>extras.filter(w=>has('map',w.name)).length;
let set,mode,word,turn=0,current=null;
const buffers=new Map();
function stop(){++turn;if(current)current();current=null;voicing=false;mix()}
function play(src){
 stop();const id=turn;
 voicing=true;mix();
 return new Promise(resolve=>{
  let output,player,ended=false,limit;
  const finish=(success=true)=>{
   if(ended)return;ended=true;clearTimeout(limit);
   if(output){output.onended=null;try{output.stop()}catch{}output.disconnect()}
   if(player){player.onended=null;player.onerror=null;player.pause()}
   if(turn===id){current=null;voicing=false;mix()}
   resolve(success);
  };
  current=()=>finish(false);
  const path='phonics/audio/'+src+'.mp3';
  function error(){if(!ended){toast('Please tap again to hear the sound.');finish(false)}}
  function fallback(){
   if(ended)return;
   player=new Audio(path);player.onended=()=>finish();player.onerror=error;player.play().catch(error);
  }
  limit=setTimeout(error,8500);
  try{
   ctx??=new (window.AudioContext||window.webkitAudioContext)();
   if(!buffers.has(path)){
    const data=fetch(path).then(r=>{if(!r.ok)throw Error('audio');return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b));
    buffers.set(path,data);
   }
   Promise.all([buffers.get(path),ctx.state==='running'?true:ctx.resume()]).then(([b])=>{
    if(ended||id!==turn)return;
    output=ctx.createBufferSource();output.buffer=b;output.connect(ctx.destination);
    output.onended=()=>finish();output.start();
   }).catch(()=>{buffers.delete(path);fallback()});
  }catch{fallback()}
 });
}
const sound=ipa=>play(PhSounds[ipa]),say=name=>play(name);
function count(){
 const value=points()+bonus(),b=$('#progressBtn');
 if(b){b.innerHTML=star+value;b.setAttribute('aria-label',`Phonics progress, ${value} stars`)}
 if(!set)return;
 const badge=$('#phStat');
 if(badge)badge.innerHTML=`<span class="meter"><i style="width:${points()*100/88}%"></i></span>${points()} of 88 ${star}`;
 for(const s of bank){
  const a=$(`[data-ph-set="${s.id}"]`);if(!a)continue;
  a.classList.toggle('phAll',score(s)===8);
  a.setAttribute('aria-label',`${s.label} as in ${s.words[0].name}, ${score(s)} of 8 stars`);
 }
 const m=$('#phSum');if(m)m.innerHTML=star+` ${mode==="map"&&extras.includes(word)?bonus():tally(set,mode)} / 4`;
}
function win(type,name){fx('yes');if(!has(type,name))save(keyFor(type,name));count()}
const mapURL=(s,w)=>`#phonics/${s.id}/map/${w.name}`;
function openMap(s,w){location.hash=mapURL(s,w)}
function progress(){
 panel(`<div class="win">${star}<h2>Phonics · My progress</h2><p>${points()} of 88 stars · ${bonus()} of 4 bonus stars</p></div>
 <p class="subtle">Earn a star when you clip a picture or build a word. Try four bonus words in Word Mapper.</p>
 <div class="progressList">${bank.map(s=>`<a href="#phonics/${s.id}/${tally(s,'clip')<4?'clip':'map'}"><span>${s.label} · ${s.unit}</span><span>${score(s)}/8 ${star}</span></a>`).join('')}</div>
 <div class="phExtras">${extras.map(w=>`<a class="more" href="${mapURL(set,w)}">${has('map',w.name)?star:icon('sparkles')}${w.name}</a>`).join('')}</div>
 <p class="subtle">${storageOK?'Stars are saved in this browser.':'Stars last until you close this page.'}</p>`+
  (points()+bonus()?`<button class="more reset">${icon('rotate-ccw')}Reset Phonics stars</button>`:''));
 if($('.reset'))$('.reset').onclick=()=>{
  panel(`<h2>Reset Phonics stars?</h2><p>Stars from your other units will stay here.</p><div class="row"><button class="btn white" id="phKeep">Keep stars</button><button class="btn" id="phReset">Reset stars</button></div>`);
  $('#phKeep').onclick=progress;
  $('#phReset').onclick=()=>{
   stars=new Set([...stars].filter(k=>!String(k).startsWith('phonic-')));
   try{localStorage.setItem(key,JSON.stringify([...stars]))}catch{storageOK=false}
   dialog.close();window.dispatchEvent(new Event('hashchange'));
  }
 }
}
function guide(){
 panel(`<h2>Phonics · Teacher’s guide</h2><p>Super Minds Student’s Book 1 · Map of the book, pages 2–3</p>
 <div class="phExtras">${printButton('My_English_Buddy_Phonics','Pupil cards')}${printButton('My_English_Buddy_Phonics_Teacher','Guide & answers')}</div>
 <section class="notes"><article><h3>Blend & Clip</h3><p>Tap each coloured dot and echo the sound. Tap the two black dots to join the beginning and the rest of the word. Slide a finger along the arrow, say the word and tap the matching picture to clip it. Print single-sided and cut along the dotted lines to play with real pegs.</p></article>
 <article><h3>Word Mapper</h3><p>Choose a word or search the 48-word bank. Tap a tile to hear that sound. Watch the animated mouth, model it yourself and let pupils echo you. Press Blend, then Build it. Stars mark completed tasks. Listen to each child to check pronunciation.</p></article>
 <article><h3>Teaching notes</h3><p>Start with the five short vowels. Contrast the two sounds in <b>sp</b> and <b>st</b> with the single long vowel in <b>ee</b> and <b>ea</b> here. The focus is hard <b>g</b>, as in <b>goat</b>. Model the short, quiet endings of stop sounds without adding a vowel. The animations are simplified visual prompts. The practice words and synthetic audio are classroom examples.</p></article>
 ${bank.map(s=>`<article><h3>${s.label} · ${s.unit}</h3><p>${s.words.map(w=>w.name).join(' · ')}</p>${printButton('ph-'+s.id,'Print '+s.label+' set')}</article>`).join('')}</section>`);
}
const peg=()=>`<svg class="phPeg" viewBox="0 0 34 96" aria-hidden="true"><path fill="#e6a054" stroke="#98562d" stroke-width="2" d="M3 4L23 2L31 9L30 93L22 94L3 87Z"/><path fill="#ffe1a3" stroke="#ae6536" stroke-width="2" d="M3 4H24L23 87H3Z"/><path d="M8 9L7 52M19 16L18 36M15 64L15 81" stroke="#e7af62" stroke-width="2" stroke-linecap="round"/><path d="M3 54L23 55L30 60V68L23 64L3 63Z" fill="#d78943"/><path d="M2 57H23L31 62M2 60H23L31 65" stroke="#625149" stroke-width="2.5"/><path d="M2 58H23" stroke="#ddd8b8" stroke-width="1.6"/><circle cx="27" cy="49" r="5" fill="#f9da86" stroke="#635039" stroke-width="2.5"/></svg>`;


function strip(w,index){
 const n=w.name,join=/^(sp|st|tr)/.test(n)?2:1;
 const colours=['green',...w.tiles.slice(1,-1).map((_,i)=>['yellow','sky','lilac'][i]),'red'];
 const parts=[w.tiles.slice(0,join).join(''),w.tiles.slice(join).join('')];
 const pair=w.right?[w.other,n]:[n,w.other];
 return `<div class="phCard phTint${index}" data-ph-word="${n}" role="group" aria-label="${n}">
 <div class="phSounds" style="--n:${w.tiles.length}">${w.tiles.map((t,j)=>`<button class="phSeg" data-part="${j}" aria-label="Play sound ${j+1}, ${t}"><b>${t}</b><i class="phDot ${colours[j]}"></i></button>`).join('')}</div>
 <div class="phParts">${parts.map((t,j)=>`<button class="phSeg" data-split="${j}" aria-label="Play part ${j+1}, ${t}"><b>${t}</b><i class="phDot"></i></button>`).join('')}</div>
 <button class="phFull" aria-label="Read ${n}"><b>${n}</b><svg viewBox="0 0 126 30" aria-hidden="true"><circle cx="61" cy="8" r="7"/><path d="M6 21H119M110 14L120 21L110 28" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></button>
 <div class="phPics">${pair.map((name,i)=>`<button class="phPick" data-choice="${i}" aria-label="Clip ${name}" aria-pressed="false"><img draggable="false" alt="" src="phonics/${name}.webp">${peg()}<i>${icon('check')}</i></button>`).join('')}</div>
 </div>`;
}
function clip(){
 return `<div class="phTask">
 <div class="phInstr"><div class="phMini">${peg()}</div><span id="phLive" aria-live="polite">Tap the dots. Read the word. Clip the picture!</span>
 <button class="more" id="phTry" aria-label="Play again">${icon('rotate-ccw')}<span>Play again</span></button></div>
 <div class="phPlank"><div class="phCols"><span>Sounds</span><span>Two parts</span><span>Whole word</span><span>Pick a picture</span></div>${set.words.map(strip).join('')}</div>
 </div>`;
}
function mountClip(){
 const live=$('#phLive'),rows=$$('.phCard'),done=new Set();
 let token=0;
 function resetAudio(){
  ++token;stop();
  $$('.phCard .phOn').forEach(b=>b.classList.remove('phOn'));
 }
 function indicate(btn,src){
  resetAudio();const t=token;btn.classList.add('phOn');
  play(src).then(()=>setTimeout(()=>{if(t===token)btn.classList.remove('phOn')},185));
 }
 function place(row,pick){
  $$('.phPick',row).forEach(p=>{p.classList.remove('phBad');p.setAttribute('aria-pressed',String(p===pick))});
  row.classList.add('phDone');done.add(row);
 }
 function info(){live.textContent=done.size===4?'All four clipped! Say each word again.':'Tap the dots. Read the word. Clip the picture!'}
 rows.forEach((row,k)=>{
  const w=set.words[k],n=w.name,full=$('.phFull',row);
  const pair=$$('.phPick',row);
  $$('[data-part]',row).forEach((b,i)=>{b.onclick=()=>indicate(b,PhSounds[w.ipa[i]])});
  $$('[data-split]',row).forEach((b,i)=>{b.onclick=()=>indicate(b,i?'tail-'+n:/^(sp|st|tr)/.test(n)?'start-'+n:PhSounds[w.ipa[0]])});
  full.onclick=()=>indicate(full,n);
  let slide=false;
  full.onpointerdown=e=>{if(e.button===0){slide=true;full.setPointerCapture(e.pointerId)}};
  full.onpointermove=e=>{
   if(!slide)return;
   const r=full.getBoundingClientRect();
   full.style.setProperty('--travel',`${Math.min(100,Math.max(0,(e.clientX-r.left)*100/r.width))}%`);
  };
  full.onlostpointercapture=()=>{slide=false;full.style.removeProperty('--travel')};
  if(has('clip',n))place(row,pair[Number(w.right)]);
  pair.forEach((b,i)=>{
   b.onclick=()=>{
    resetAudio();
    if(Boolean(i)!==w.right){
     if(done.has(row)){indicate(full,n);return}
     b.classList.remove('phBad');void b.offsetWidth;b.classList.add('phBad');
     live.textContent='Listen to “'+n+'”. Try the other picture.';if(live.getBoundingClientRect().top<0)toast(live.textContent);
     fx('no');indicate(full,n);return;
    }
    place(row,b);win('clip',n);
    live.textContent=done.size===4?'All four clipped! Try Word Mapper next.':`Yes, ${n}! You clipped ${done.size} of 4.`;
    if(live.getBoundingClientRect().top<0)toast(live.textContent);
    const id=token;setTimeout(()=>{if(id===token)indicate(full,n)},230);
   }
  });
 });
 info();
 $('#phTry').onclick=()=>{
  resetAudio();done.clear();fx('tap');info();
  rows.forEach(r=>{
   r.classList.remove('phDone');
   $$('.phPick',r).forEach(b=>{b.setAttribute('aria-pressed','false');b.classList.remove('phBad')});
  })
 };
 return resetAudio;
}


const pictures='hat pen fish dog sun hand spoon star goat bee leaf'.split(' ');
const colours=['#ffdfe6','#ffedb4','#cdf4ff','#e1e3ff','#fee3bd','#c4f6e4','#ffdeed','#ffecad','#c3edf8','#dbe5ff','#d7f6cd'];
function render(ref,part,target){
 const lastY=window.scrollY,fromMap=!!$('.wm2');
 set=bank.find(s=>s.id===ref)||bank[0];
 mode=part==='map'?'map':'clip';
 word=[...set.words,...extras].find(w=>w.name===target)||set.words.find(w=>!has('map',w.name))||set.words[0];
 const map=mode==='map',ix=bank.indexOf(set),next=bank[(ix+1)%bank.length],previous=bank[(ix+bank.length-1)%bank.length];
 const clipUrl='#phonics/'+set.id+'/clip',mapperUrl=mapURL(set,word);
 const isBonus=map&&extras.includes(word),model=isBonus?word:set.words[0],which=isBonus?word.tiles[word.focus[0]]:set.label;
 selectUnit([1,2,3,4,5,6,7,7,8,9,9][ix]);topbar('home');
 $('#progressBtn').onclick=progress;
 $('footer>span').textContent='My English Buddy Year 2   ·   Phonics';
 document.title='Phonics · '+(isBonus?word.name:set.label)+' | My English Buddy Year 2 by Mr.Asnawi Romly';
 app.innerHTML=`${unitBar('home',true)}
 <section class="hero phHero">
  <div class="unitLine"><span class="pill">${icon('book-open')}Pages 2–3</span></div>
  <h1>Phonics</h1>${skillRow('LSRW')}
  <div class="phCTAs"><a class="btn" href="${clipUrl}">${icon('play')}Blend & Clip</a>
   <a class="btn lilac" href="${mapperUrl}">${icon('audio-lines')}Word Mapper</a></div>
 </section>
 <section id="phSoundbox">
  <div class="sectionBar"><h2 class="secTitle">${titleIcons.lessons}Choose a sound</h2><button class="stat" id="phStat" aria-label="Show Phonics progress"></button></div>
  <div class="phMenu">${bank.map((s,i)=>`<a href="#phonics/${s.id}/${mode}" data-ph-set="${s.id}" ${s===set?'aria-current="step"':''} style="--tile:${colours[i]}"><img src="phonics/${pictures[i]}.webp" alt=""><span>${s.label}</span>${star}</a>`).join('')}</div>
 </section>
 <section class="phArea" id="phPlay">
  <div class="phTitle">
   <div class="phLesson"><button class="phHear" aria-label="Listen to ${which} in ${model.name}">${icon('volume-2')}${which}</button><div><h2>${isBonus?'Bonus words':set.unit}</h2><span id="phSum"></span></div></div>
   <div class="phModes">
    <a href="${clipUrl}" ${!map?'aria-current="page"':''}>${icon('pointer')}Blend & Clip</a>
    <a href="${mapperUrl}" ${map?'aria-current="page"':''}>${icon('audio-lines')}Word Mapper</a>
   </div>
   ${isBonus?printButton('My_English_Buddy_Phonics_Teacher','Guide PDF'):printButton('ph-'+set.id,'Print set')}
  </div>
  ${map?PhMap.render(set,word):clip()}
  <div class="phFoot"><a class="more" href="#phonics/${previous.id}/${mode}">${icon('chevron-left')}Previous · ${previous.id}</a>
   <button class="more" id="phGuide">${icon('graduation-cap')}Teacher’s guide</button>
   <a class="more" href="#phonics/${next.id}/${mode}">Next · ${next.id}${icon('chevron-right')}</a></div>
 </section>`;
 count();$('#phGuide').onclick=guide;$('#phStat').onclick=progress;
 const focus=$('.phHear');
 let focusToken=0;
 const cancelSound=()=>{focusToken++;focus.classList.remove('phListening')};
 $('#phPlay').addEventListener('click',e=>{if(!focus.contains(e.target))cancelSound()},true);
 focus.onclick=async()=>{
  const token=++focusToken;
  if(map)PhMap.stopPlayback?.();
  focus.classList.add('phListening');
  const eg=model;
  for(const i of eg.focus){
   if(!await sound(eg.ipa[i])||token!==focusToken)return;
   await new Promise(r=>setTimeout(r,135));
   if(token!==focusToken)return;
  }
  await say(eg.name);
  if(token===focusToken)cancelSound();
 };
 if(map)PhMap.mount(set,word);
 const dispose=map?()=>PhMap.stop():mountClip();
 clean=()=>{cancelSound();dispose();stop()};
 const jump=(element)=>$(element)?.scrollIntoView({block:'start'});
 $$('.phCTAs a,.phModes a,.phMenu a').forEach(a=>{
  a.addEventListener('click',()=>{if(a.hash===location.hash)jump('#phPlay')});
 });
 if(!ref)window.scrollTo(0,0);
 else if(map&&fromMap&&target&&lastY>$('#phSoundbox').offsetTop)jump('#phPlay');
 else if(innerWidth<705||target)jump('#phPlay');
 else jump('#phSoundbox');
}
return {active:false,count,guide,render,win,has,openMap,stop,sound,say};

})();
