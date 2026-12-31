
'use strict';
function mountToyListen(host,t,api){
 let study=t.words.length>0,seen=new Set(),pos=0;
 const slot=new Map();
 function init(){
  let n=t.audio.length;
  const title=study?'Listen, point and say.':t.page===60?'What can you hear?':t.page===46?'Which food can you hear?':t.page===48?'What goes with it?':t.page===52?'Which number can you hear?':t.page===34?'Which animal can you hear?':t.page===40?'Who wins a prize?':t.page===42?'Which animal is it?':t.page===43?'Where can they hide?':t.page===44?'Which picture is next?':t.page===23?'Who has this toy?':t.page===24?'Which number can you hear?':t.page===25?'Which toy is it?':t.page===30?'Which shape can you hear?':'Which toy can you hear?';
  const clue=study?t.lead:t.page>=34?(t.words.length?'Tap Listen and choose the picture.':t.lead):t.page===23?'Listen to the clue. Tap the right child.':'Tap Listen. Choose the matching picture or number.';
  host.innerHTML=`<div class="kicker count" id="toyCount">${study?'0 of '+n+' words':'Clue 1 of '+n}</div><h2>${title}</h2><p class="subtle">${clue}</p>
   ${!study?`<div class="row toyControls">${listenBtn()}<button class="btn white" id="reveal">${icon('eye')}Show words</button></div><p class="wordHelp" hidden></p>`:''}
   <div class="toyTiles toyN${n} ${t.page===24?'toyDigits':''}">${t.pics.map((key,i)=>`<button class="toyTile" aria-label="${study?t.words[i]:t.captions[i]||'Picture '+(i+1)}" data-num="${i}">
   <span class="toyBadge">${study?i+1:'?'}</span>${t.page===24?`<b>${i+1}</b>`:`<img src="art/${key}.webp" alt="">`}
   <strong>${study?icon('volume-2')+t.words[i]:t.captions[i]||''}</strong></button>`).join('')}</div>
   <p class="feedback" role="status">${study?'Try all '+n+' words.':'Play the clue as often as you like.'}</p><div class="row"><button class="btn" disabled id="toyNext">${icon('play')}${study?'Let’s practise':'Next'}</button></div>`;
  const cards=$$('.toyTile',host),b=$('#toyNext',host),msg=$('.feedback',host),status=$('#toyCount',host),help=$('.wordHelp',host);
  let locked=false;
  const current=()=>t.order[pos],sound=()=>t.audio[current()];
  function restart(){
   locked=false;status.textContent=`Clue ${pos+1} of ${n}`;msg.textContent='Listen and choose.';b.disabled=true;
   b.innerHTML=pos===n-1?icon('check')+'Finish':icon('play')+'Next';
   help.hidden=true;help.textContent=sound();$('#reveal').innerHTML=icon('eye')+'Show words';
   cards.forEach((el,i)=>{el.disabled=slot.has(i);el.classList.remove('toyRetry')});
   speak(sound())
  }
  if(!study){
   $('#listen').onclick=()=>speak(sound());
   $('#reveal').onclick=e=>{help.hidden=!help.hidden;e.currentTarget.innerHTML=icon(help.hidden?'eye':'eye-off')+(help.hidden?'Show words':'Hide words')};
   restart();
  }
  cards.forEach((el,i)=>el.onclick=()=>{
    if(study){
     seen.add(i);speak(t.words[i]);el.classList.add('toyChosen');$('.toyBadge',el).innerHTML=icon('check');
     msg.textContent='Say it with me. '+t.words[i];status.textContent=seen.size+' of '+n+' words';
     if(seen.size===n){b.disabled=false;msg.textContent='Great! Try the listening challenge.'}return
    }
    if(locked)return;
    if(i!==current()){fx('no');el.classList.add('toyRetry');msg.textContent='Try again. Tap Listen or Show words.';return}
    slot.set(i,pos);locked=true;fx('yes');el.classList.add('toyChosen');$('.toyBadge',el).textContent=pos+1;
    if(t.page===23){$('.toyBadge',el).innerHTML=icon('check');$('strong',el).textContent=t.captions[i]+' · '+['kite','train','bike','ball'][i]}
    if(t.words.length)$('strong',el).textContent=t.words[i];
    msg.textContent='Well done! '+sound();b.disabled=false;speak(sound());cards.forEach(c=>c.disabled=true)
  });
  b.onclick=()=>{if(study){study=false;init()}else if(++pos===n)api.done();else restart()}
 }
 init()
}
function mountToyNames(host,t,api){
 let i=0; const names=t.names;
 function renderOne(){
   const n=names[i],last=i===3;
   host.innerHTML=`${count(i,4,'Toy')}<h2>Listen and write the name.</h2><p class="subtle">Tap the letters or type the name. Start with a capital letter.</p>
    <div class="nameOptions">${[1,0,2,3].map(k=>`<span>${names[k]}</span>`).join('')}</div>
    <img class="nameToy" src="art/named${i}.webp" alt="Toy ${i+1}">
    <div class="row">${listenBtn()}<button id="showHint" class="btn white">${icon('lightbulb')}Clue</button></div>
    <form class="toyForm"><input aria-label="Toy name" maxlength="9" autocapitalize="words" autocomplete="off" spellcheck="false" placeholder="Name"><button class="btn" id="checkName">Check</button></form>
    <div class="toyKeys">${shuffle([...n]).map(l=>`<button>${l}</button>`).join('')}<button id="nameReset" aria-label="Clear name">${icon('eraser')}</button></div>
    <p role="status" class="feedback"></p><div class="row">${nextBtn(last)}</div>`;
   const input=$('.toyForm input',host),msg=$('.feedback',host),next=$('#next',host),keys=$$('.toyKeys button:not(#nameReset)',host);
   next.hidden=true;keys.forEach(b=>b.onclick=()=>{input.value+=b.textContent;b.disabled=true;fx('tap')});
   input.oninput=()=>keys.forEach(b=>b.disabled=false);
   $('#nameReset').onclick=()=>{input.value='';input.oninput();msg.textContent=''};
   $('#listen').onclick=()=>speak(t.clues[i]);$('#showHint').onclick=()=>msg.textContent=t.clues[i];
   $('.toyForm',host).onsubmit=e=>{
     e.preventDefault();const val=input.value.trim();
     if(val!==n){fx('no');msg.textContent=val.toLowerCase()===n.toLowerCase()?'Check the capital letter.':'Start with '+n[0]+'. Listen again.';return}
     fx('yes');input.disabled=true;msg.textContent='Well done! '+t.clues[i];next.hidden=false;
     $('.toyKeys').hidden=true;$('#checkName').hidden=true
   };
   next.onclick=()=>{if(last)api.done();else{i++;renderOne()}};speak(t.clues[i]);
 }
 renderOne();
}
function mountImagine(host,t,api){
 let index=0,id=0;
 function step(){
   const stage=++id;
   host.innerHTML=`${count(index,4,'Step')}<h2>Listen and imagine.</h2><p class="subtle">Close your eyes if you like. Picture the toy before revealing it.</p>
    <div class="toyThought"><img src="art/${['t5','t5','t0','p32'][index]}.webp" alt="" hidden><div>${icon('headphones')}</div></div>
    <div class="row">${listenBtn('Play clue')}<button class="btn white" id="reveal">${icon('eye')}Show words</button></div>
    <p class="imagineLine" aria-live="polite">Think about what you hear.</p><div class="row">${nextBtn(index===3)}</div>`;
   const next=$('#next'),caption=$('.imagineLine');
   next.disabled=true;
   const show=()=>{caption.textContent=t.lines[index];next.disabled=false;$('.toyThought img').hidden=false;$('.toyThought div').hidden=true};
   $('#listen').onclick=()=>speak(t.lines[index],()=>{if(id===stage)show()});
   $('#reveal').onclick=show;
   next.onclick=()=>{if(index===3)api.done();else{index++;step()}}
 }
 step();return()=>id++
}

