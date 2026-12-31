
'use strict';
function mountPet(host,t,api){
 const {fx,icon,done,speak}=api;
 let i=0;
 const one=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
 const pic=(s,a='')=>`<img src="art/${s}.webp" alt="${a}" draggable="false">`;
 const frame=(n,unit,title,help,body,last='Finish')=>{
  host.innerHTML=`<section class="ps">${count(i,n,unit)}<h2>${title}</h2><p class="subtle">${help}</p>${body}<p role="status" class="feedback"></p><div class="row controls"><button class="btn" id="petNext" disabled>${i===n-1?icon('check')+last:'Next'+icon('chevron-right')}</button></div></section>`;
  one('#petNext').onclick=()=>{quiet();if(++i===n)done();else draw()}
 };
 const unlock=(text,sound)=>{
   const msg=one('.feedback');msg.textContent=text;msg.className='feedback correct';
   one('#petNext').disabled=false;fx('yes');if(sound)speak(sound)
 };
 const retry=text=>{const msg=one('.feedback');msg.className='feedback retry';msg.textContent=text;fx('no')};
 function options(ans,ok,fail){
  const list=all('[data-ans]');list.forEach(b=>b.onclick=()=>{
   if(b.dataset.ans!==String(ans)){b.classList.add('psNo');b.disabled=true;retry(fail);return}
   list.forEach(e=>e.disabled=true);b.classList.add('psOk');ok(b)
  })
 }
 const buttons=opts=>`<div class="row psOpt">${shuffle(opts).map(s=>`<button class="btn white" data-ans="${s}">${s}</button>`).join('')}</div>`;
 function opinion(){
  const w=t.words[i],plural=w+'s';
  frame(t.words.length,'Animal',`Do you like ${plural}?`,'Choose your own answer. Listen and say the sentence.',`<div class="psBig">${pic('pet-'+w,w)}</div><div class="row psOpt"><button class="btn white" id="psYes">${icon('smile')}I like ${plural}.</button><button class="btn white" id="psNo">${icon('x')}I don’t like ${plural}.</button></div>`);
  all('.psOpt button').forEach((b,j)=>b.onclick=()=>{
   all('.psOpt button').forEach(e=>e.classList.toggle('psOk',e===b));
   unlock('Now ask a friend. “What about you?”',b.textContent.trim())
  })
 }
 function poster(){
  const groups=['cats, dogs, rats, ducks and lizards','cats, dogs, rats, ducks and frogs','cats, dogs, rats, lizards and spiders'];
  const pair=[['lizard','frog'],['spider','rat'],['duck','dog']];
  const match=i<3,k=i-3;
  frame(6,'Clue',match?'Which picture matches?':'Which animal is missing?',match?'Read the invitation. Tap the picture with all five animals.':'Look closely. Which animal is NOT in the picture?',match?`<div class="psBanner"><strong>Pet show</strong><p>Come and see the ${groups[i]}!</p></div><div class="psGroup">${[0,1,2].map(n=>`<button class="psPoster" data-ans="${n}">${pic('poster'+n)}Picture ${n+1}</button>`).join('')}</div>`:`<div class="psBig">${pic('poster'+k,'Picture '+(k+1))}</div>${buttons(pair[k])}`);
  const correct=match?[1,0,2][i]:pair[k][0];
  options(correct,()=>unlock(match?'Great! Point to each animal and say its name.':'Right! There is no '+correct+' here.',match?null:correct),match?'Read the last two animal names again.':'Can you see that one? Try again.')
 }
 const picks=[];
 function card(){
  const available=i===2?picks.slice(0,2):petWords.filter(w=>!picks.includes(w));
  const view=()=>`<div class="psBanner psNote"><strong>My pet show</strong>
   <p>I like ${picks[0]?picks[0]+'s':'____'} and ${picks[1]?picks[1]+'s':'____'}.</p>
   <p>${picks[2]?cap(picks[2])+'s':'____'} are my favourite!</p><p>I don’t like ${picks[3]?picks[3]+'s':'____'}.</p></div>`;
  if(i===4){
   const lines=[`I like ${picks[0]}s and ${picks[1]}s.`,`${cap(picks[2])}s are my favourite!`,`I don’t like ${picks[3]}s.`];
   frame(5,'Step','Write your pet card.','Type each line. You can also use the word buttons below it.',`<div class="psWrite">${lines.map((s,k)=>`<div class="psWriting">${pic('pet-'+picks[[0,2,3][k]])}<div><label for="psField${k}">${s}</label><input id="psField${k}" autocomplete="off" maxlength="68" spellcheck="false"><div>${s.split(' ').map(w=>`<button class="psKey">${w}</button>`).join('')}<button class="psClear" aria-label="Clear line ${k+1}">${icon('rotate-ccw')}</button></div></div></div>`).join('')}</div><button class="btn white" id="psRetry">Change my animals</button>`,'I read it!');
   const check=()=>{
    let good=0;
    all('.psWriting input').forEach((input,j)=>{
     const right=input.value.trim().replace(/'/g,'’').replace(/\s+/g,' ')===lines[j];
     input.classList.toggle('psOKLine',right);if(right)good++
    });
    one('#petNext').disabled=good<3;
    if(good===3)unlock('Good writing! Read your three lines to a friend.');else one('.feedback').textContent=good+' of 3 lines ready. Check capitals, spaces and punctuation.'
   };
   all('.psWriting').forEach(el=>{
     const input=el.querySelector('input');input.oninput=check;
     el.querySelectorAll('.psKey').forEach(b=>b.onclick=()=>{input.value=[input.value.trim(),b.textContent].filter(Boolean).join(' ');check()});
     el.querySelector('.psClear').onclick=()=>{input.value='';check()}
   });
   one('#psRetry').onclick=()=>{picks.length=0;i=0;card()};return
  }
  frame(5,'Step',['Choose an animal you like.','Choose another animal you like.','Which is your favourite?','Choose an animal you don’t like.'][i],'Tap a picture to complete the card. You can change your choice.',`<div class="psCardPreview">${view()}</div><div class="psBank">${available.map(w=>`<button class="psPoster">${pic('pet-'+w)}${w}s</button>`).join('')}</div>`);
  all('.psBank button').forEach((b,n)=>b.onclick=()=>{
   picks[i]=available[n];all('.psBank button').forEach(e=>e.classList.toggle('psOk',e===b));
   one('.psCardPreview').innerHTML=view();unlock('Say the new words aloud.',available[n]+'s')
  })
 }
 function spot(){
  const [cx,cy,rx,ry,opts,question,why,voice]=[
   [45,48,26,30,['crocodile','giraffe','tiger'],'What is in the water?','The crocodile is green. The water is green too.','crocodile'],
   [53,44,28,42,['spider','duck','rat'],'What is on the pale stone?','The spider is pale like the stone.','spider'],
   [46,59,23,37,['frog','cat','snake'],'What is on the leaf?','The frog is brown. The leaf is brown too.','frog'],
   [47,64,34,29,['two','six','three'],'How many eyes can you see?','Two eyes! The skin is the colour of the sand.','two']
  ][i];
  const prompt=['Look for eyes in the green water.','Look for long, thin legs.','Look for a tiny brown animal.','Look for eyes in the sand.'][i];
  frame(4,'Photo','Find the hidden animal.',prompt+' Tap the animal or choose Show me.',`<button id="psPhoto" aria-label="Find the animal. Use arrow keys to move and Enter to select.">${pic('hide'+i)}<span hidden></span></button><button class="btn white" id="psReveal">${icon('eye')}Show me</button><div id="psIdentify" hidden><h3>${question}</h3>${buttons(opts)}</div>`);
  const photo=one('#psPhoto'),ring=one('#psPhoto span');let x=50,y=50;
  function reveal(){
   photo.disabled=true;one('#psReveal').hidden=true;one('#psIdentify').hidden=false;
   ring.hidden=false;ring.style.cssText=`left:${cx}%;top:${cy}%;width:${rx*1.86}%;height:${ry*1.9}%;border-color:#ffdf4a`;
   one('.feedback').textContent='';options(opts[0],()=>unlock(why,i===0||i===2?why:voice),'Look inside the yellow circle. Try again.')
  }
  photo.onkeydown=e=>{
   if(!e.key.startsWith('Arrow'))return;
   e.preventDefault();x=Math.min(96,Math.max(4,x+(e.key==='ArrowRight'?5:e.key==='ArrowLeft'?-5:0)));y=Math.min(96,Math.max(4,y+(e.key==='ArrowDown'?5:e.key==='ArrowUp'?-5:0)));
   ring.hidden=false;ring.style.cssText=`left:${x}%;top:${y}%`
  };
  photo.onclick=e=>{const b=photo.getBoundingClientRect();if(e.detail){x=100*(e.clientX-b.left)/b.width;y=100*(e.clientY-b.top)/b.height}
   if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1.14)reveal();else retry(prompt+' Try again.')
  };one('#psReveal').onclick=reveal
 }
 function mime(){
  const line=t.lines[i],actions=['Cup a hand behind your ear.','Pretend to walk to the door.','Turn an imaginary handle.','Point under an imaginary tree.','Pretend to lift a toy dog.','Give the toy a gentle hug.'];
  frame(6,t.partner?'Clue':'Action',t.partner?'Direct a friend.':'Listen and act it out.',t.partner?'Use a toy animal or a paper cut-out. Tell a friend where to put it.':'Use a toy dog. Mime the action, then check the picture.',`<div class="row psOpt">${listenBtn()}<button id="psSee" class="btn white">${icon('eye')}Check the picture</button></div><div class="psStage"><div class="psQuestion">${icon(t.partner?'users-round':'ear')}<p>Listen first.</p></div></div>`,t.partner?'We said it!':'I did it!');
  one('#listen').onclick=()=>speak(line);
  one('#psSee').onclick=()=>{
    one('.psStage').innerHTML=`${pic(t.pics[i])}<b>${line}</b>`;one('#psSee').disabled=true;
    unlock(t.partner?'Check the position. Now swap roles.':actions[i],line)
  };
  speak(line)
 }
 function order(){
  const permutation=[5,0,1,4,3,2];
  frame(6,'Step','What happens next?','Read the six lines. Tap the one that matches the picture.',`<div class="psStory">${pic(t.pics[i],'Story picture '+(i+1))}<div>${permutation.map(k=>`<button class="psStep" data-ans="${k}" ${k<i?'disabled':''}><span>${k<i?k+1:'?'}</span>${t.lines[k]}</button>`).join('')}</div></div><div class="row">${listenBtn('Hear a clue')}</div>`);
  one('#listen').onclick=()=>speak(t.lines[i]);options(i,b=>{b.querySelector('span').textContent=i+1;unlock('That’s step '+(i+1)+'! Say it again.',t.lines[i])},'Look at the boy. What is he doing?')
 }
 const draw={opinions:opinion,poster,card,spot,mime,order}[t.mode];draw()
}

