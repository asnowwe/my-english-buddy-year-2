'use strict';
let rbTheme=0;
function mountRobot8(host,t,api){
 const {icon,speak,done,fx}=api,one=s=>host.querySelector(s),all=s=>[...host.querySelectorAll(s)],seen=new Set(),marks=[];
 const image=(id,alt='')=>'<img draggable="false" src="art/rb-'+id+'.webp" alt="'+alt+'">';
 const button=(key,text,ic='',white=false)=>'<button class="btn'+(white?' white':'')+'" data-rb="'+key+'">'+(ic?icon(ic):'')+text+'</button>';
 const by=k=>one('[data-rb="'+k+'"]');
 const row=s=>'<div class="row rbTools">'+s+'</div>';
 const status=(str,good=true)=>{const x=one('.feedback');x.className='feedback '+(good?'correct':'retry');x.textContent=str};
 const ok=()=>by('next').disabled=false;
 let i=0,explore=true,assist=false,alive=true;
 const stage=(kicker,title,hint,body,label,fn)=>{
  quiet();host.innerHTML='<section class="rbStage"><span class="kicker count">'+kicker+'</span><h2>'+title+'</h2><p class="subtle">'+hint+'</p>'+body+'<p role="status" class="feedback"></p><div class="row">'+button('next',label,'chevron-right')+'</div></section>';
  by('next').onclick=fn;by('next').disabled=true
 };
 const again=(fn,n)=>()=>{if(++i===n)done();else fn()};
 const check=(v,correct,b,wrong)=>{if(v===correct){fx('yes');b.classList.add('rbYes');return true}fx('no');b.disabled=true;b.classList.add('rbNo');status(wrong,false);return false};
 const choices=(vals,cl='')=>'<div class="rbChoices '+cl+'">'+vals.map((v,k)=>'<button class="rbTile" data-r="'+k+'">'+v+'</button>').join('')+'</div>';
 const wire=f=>all('[data-r]').forEach(b=>b.onclick=()=>f(+b.dataset.r,b));
 const lock=()=>all('[data-r]').forEach(b=>b.disabled=true);
 const coords=[[26,101],[26,232],[494,386],[26,328],[494,458],[26,425],[26,554],[494,531]];
 const diagram=(active=-1,theme=0,show=false)=>'<div class="rbDiagram">'+image('robo'+theme,'Robot with eight numbered parts')+coords.map(([x,y],k)=>'<button data-body="'+k+'" style="left:'+x/5.2+'%;top:'+y/5.9+'%" aria-label="Number '+(k+1)+'" class="rbDot '+(show&&seen.has(k)?'rbSeen ':'')+(active===k?'rbActive':'')+'">'+(k+1)+'</button>').join('')+'</div>';
 const dots=f=>all('[data-body]').forEach(b=>b.onclick=()=>f(+b.dataset.body,b));
 const list=(numbered=true)=>'<div class="rbMiniList">'+rbBody.map((v,k)=>'<span data-l="'+k+'"><b>'+(k+1)+'</b> '+(numbered?v:'…')+'</span>').join('')+'</div>';
 function point(){
  const win=t.order[i],cue=t.cues[i],count=()=>explore?seen.size+' of 8 parts':'Clue '+(i+1)+' of 8';
  const side=explore?'<h3>My body</h3>'+list(true):row(button('hear','Listen','volume-2')+button('words',assist?'Hide words':'Show words','eye',true))+'<p class="rbScript"'+(assist?'':' hidden')+'>'+cue+'</p>'+list(false);
  stage(count(),explore?'Meet your robot!':'Find the body part.',explore?'Tap each number. Point to the same part of your body and say its name.':'Listen. Tap a number on the robot, then say the word.','<div class="rbPair">'+diagram(-1,0,true)+'<div>'+side+'</div></div>',explore?'Let’s practise':i===7?'Finish':'Next',()=>{if(explore){explore=false;seen.clear();point()}else again(point,8)()});
  if(!explore){
   by('hear').onclick=()=>speak(cue);by('words').onclick=e=>{assist=!assist;one('.rbScript').hidden=!assist;e.currentTarget.innerHTML=icon('eye')+(assist?'Hide words':'Show words')};
   seen.forEach(k=>{one('[data-l="'+k+'"]').innerHTML='<b>'+(k+1)+'</b> '+rbBody[k];one('[data-body="'+k+'"]').disabled=true});
   speak(cue)
  }
  dots((k,b)=>{
   if(!explore&&!check(k,win,b,'Try again. Follow the line from the number.'))return;
   seen.add(k);b.classList.add('rbSeen');one('.count').textContent=count();
   let text=one('[data-l="'+k+'"]');text.innerHTML='<b>'+(k+1)+'</b> '+rbBody[k];text.classList.add('rbYes');
   all('[data-body]').forEach(x=>{x.classList.toggle('rbActive',b===x);if(!explore)x.disabled=true});
   if(seen.size===8||!explore)ok();status('Say it aloud. '+rbBody[k]);
   const model=rbBody[k];speak(speechFiles[model]?model:'Find the '+model+'.')
  })
 }
 function animals(){
  const win=t.order[i],cue=t.cues[i];
  const card=rbAnimals.map((s,k)=>image('a'+k,s)+'<b>'+s+'</b><small>'+(explore?rbActions[k]:seen.has(k)?marks[k]+' · '+rbActions[k]:'?')+'</small>');
  const count=()=>explore?seen.size+' of 6 animals':'Clue '+(i+1)+' of 6';
  const help=explore?'Tap all six pictures. Say each name and mime its action.':'Listen. Tap the animal that does this action in our game.';
  const sound=explore?'':row(button('hear','Listen','volume-2')+button('show','Read clue','eye',true))+'<p class="rbScript" hidden>'+cue+'</p>';
  stage(count(),explore?'Meet the animals.':'Who am I?',help,sound+choices(card,'rbAnimals'),explore?'Guess the animal':i===5?'Finish':'Next',()=>{if(explore){explore=false;seen.clear();animals()}else again(animals,6)()});
  if(!explore){by('hear').onclick=()=>speak(cue);by('show').onclick=()=>one('.rbScript').hidden=false;seen.forEach(k=>{let b=one('[data-r="'+k+'"]');b.disabled=true;b.classList.add('rbYes')});speak(cue)}
  wire((k,b)=>{
   if(!explore&&!check(k,win,b,'Think of the action. Try another picture.'))return;
   seen.add(k);b.classList.add('rbYes');one('.count').textContent=count();
   let line=rbAnimals[k]+' can '+rbActions[k]+'.';status(line);
   if(explore){speak(rbAnimals[k],()=>{if(alive)speak(rbActions[k])});if(seen.size===6)ok()}
   else{marks[k]=i+1;b.querySelector('small').textContent=(i+1)+' · '+rbActions[k];lock();speak(rbAnimals[k]);ok()}
  })
 }
 function reverse(){
  const last=i===5,answer=last?'Yes, I can.':t.words[i],scrambled=last?'Nac I sey.':[...answer].reverse().join('');
  const pool=shuffle(last?['Yes, I can.','No, I can’t.','I can run.']:[...scrambled]),used=[];
  stage('Message '+(i+1)+' of 6',last?'What did the robot mean?':'Read it backwards!',last?'Read the whole message backwards. Choose the robot’s answer.':'Look from right to left. Tap the letters to make a word.','<div class="rbBack">'+image('back','Robot')+'<div><div class="rbStrange">'+scrambled+'</div>'+(last?'':'<div class="rbSlots"></div>')+'</div></div>'+choices(pool,last?'':'rbLetters')+(last?'':row(button('undo','Undo','undo-2',true)+button('reset','Start over','rotate-ccw',true)+button('hint','Hint','lightbulb',true))),last?'Finish':'Next',again(reverse,6));
  const win=()=>{lock();all('.rbTools button').forEach(b=>b.disabled=true);speak(answer);ok();status('You fixed the message! '+answer)};
  if(last){wire((k,b)=>{if(check(pool[k],answer,b,'Start with the last letter of “sey”.'))win()});return}
  const show=()=>{one('.rbSlots').textContent=Array.from(answer,(_,j)=>j<used.length?pool[used[j]]:'_').join(' ');by('undo').disabled=by('reset').disabled=!used.length};
  by('hint').onclick=()=>status('The next letter is '+answer[used.length]+'. Look from the right.');
  by('reset').onclick=reverse;by('undo').onclick=()=>{const b=one('[data-r="'+used.pop()+'"]');b.disabled=false;b.classList.remove('rbYes');show();status('')};
  wire((k,b)=>{if(pool[k]!==answer[used.length]){fx('no');status('Try the next letter from the right.',false);return}used.push(k);b.classList.add('rbYes');b.disabled=true;fx('yes');show();status('');if(used.length===pool.length)win()});show()
 }
 function steps(){
  const order=[3,1,4,0,2];
  stage('Step '+(i+1)+' of 5','What comes '+(i?'next':'first')+'?','Put the five instructions in order. Use the photos to help you.','<div class="rbPlan"><div>'+['step0','step1','pair'].map(p=>image(p)).join('')+'</div>'+choices(order.map(k=>'<b>'+(k<i?k+1:'?')+'</b> '+t.steps[k]),'rbSteps')+'</div>',i===4?'Finish':'Next',again(steps,5));
  all('[data-r]').forEach((b,k)=>{if(order[k]<i){b.disabled=true;b.classList.add('rbYes')}});
  wire((k,b)=>{if(!check(order[k],i,b,'Think about what you need to do first.'))return;lock();speak(t.steps[i]);b.querySelector('b').textContent=i+1;status('Step '+(i+1)+'. '+t.steps[i]);ok()})
 }
 function savePoster(){
  const img=one('.rbDiagram img');if(!img.naturalWidth){status('The picture is loading. Try again.',false);return}
  const cv=document.createElement('canvas');cv.width=1180;cv.height=1440;const ctx=cv.getContext('2d');
  const primary=['#007f78','#744ab0','#c63949'][rbTheme];
  ctx.fillStyle='#fff';ctx.fillRect(0,0,1180,1440);ctx.strokeStyle=primary;ctx.lineWidth=10;ctx.strokeRect(32,32,1116,1376);
  ctx.textAlign='center';ctx.fillStyle=primary;ctx.font='bold 88px sans-serif';ctx.fillText('Our body',590,161);
  ctx.drawImage(img,208,194,764,867);
  ctx.font='bold 40px sans-serif';ctx.fillStyle='#153758';rbBody.forEach((w,k)=>ctx.fillText((k+1)+'   '+w,186+269*(k%4),1150+Math.floor(k/4)*93));
  ctx.font='bold 30px sans-serif';ctx.fillStyle=primary;ctx.fillText('My English Buddy Year 2   •   Mr. Asnawi Romly',590,1351);
  const link=document.createElement('a');link.download='Our-body.png';link.href=cv.toDataURL('image/png');link.click()
 }
 function poster(){
  let target=rbBody.findIndex((_,k)=>!seen.has(k)),end=target===-1;
  const themes=['Teal','Purple','Red'].map((w,k)=>'<button data-theme="'+k+'" aria-pressed="'+(k===rbTheme)+'" class="rbTheme">'+w+'</button>').join('');
  const pool=shuffle(rbBody.map((_,k)=>k).filter(k=>!seen.has(k)));
  const body=end?list(true)+row(button('save','Save poster','download')):'<h3>Number <strong>'+(target+1)+'</strong> is …</h3>'+choices(pool.map(k=>rbBody[k]),'rbLabels');
  stage('Poster · '+seen.size+' of 8','Our body',end?'Your labels are ready. Choose a colour, save your poster and share it with a friend.':'Choose a robot colour. Match each glowing number to its label. You can tap any number first.','<div class="rbPair">'+diagram(target,rbTheme,true)+'<div>'+row(themes)+body+'</div></div>','Finish',done);
  all('[data-theme]').forEach(b=>b.onclick=()=>{rbTheme=+b.dataset.theme;one('.rbDiagram img').src='art/rb-robo'+rbTheme+'.webp';all('[data-theme]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
  dots((k,b)=>{
   if(seen.has(k)){speak(rbBody[k]);status('Number '+(k+1)+' is '+rbBody[k]+'.');return}
   target=k;one('h3 strong').textContent=k+1;all('[data-body]').forEach(x=>x.classList.toggle('rbActive',b===x));all('[data-r]').forEach(x=>{x.disabled=false;x.classList.remove('rbNo')});status('')
  });
  if(end){by('save').onclick=savePoster;ok();return}
  wire((k,b)=>{if(!check(pool[k],target,b,'Follow the line on your robot and try another word.'))return;seen.add(target);let word=rbBody[target];poster();status('Label added. '+word);speak(word)})
 }
 function talk(){
  const line=t.cues[i];
  stage('Line '+(i+1)+' of 8','Present your poster.','Listen first. Tap the glowing number, point to the body part and say the sentence.','<div class="rbPair">'+diagram(i,rbTheme)+'<div><h3>'+line+'</h3>'+row(button('hear','Listen','volume-2')+button('said','I said it!','mic',true))+'</div></div>',i===7?'Finish':'Next',again(talk,8));
  by('said').disabled=true;by('hear').onclick=()=>speak(line);speak(line);
  dots((k,b)=>{if(k!==i){fx('no');status('Look for number '+(i+1)+'.',false);return}b.classList.add('rbSeen');speak(line);status('Your turn. '+line);by('said').disabled=false});
  by('said').onclick=()=>{fx('yes');status('Great! Ask a friend to repeat the line.');ok()}
 }
 function memory(){
  const item=t.items[i];
  if(explore){stage('Memory game','Look closely.','What are the children wearing? Look at their arms, hands and hair. Then hide the picture.',image('poster','Our body poster with two children'),'Hide and play',()=>{explore=false;memory()});ok();return}
  const options=shuffle(item.opts);
  stage('Question '+(i+1)+' of 8',item.ask,'Choose from memory. Take another look if you need to.',row(button('hear','Listen','volume-2')+button('peek','Peek','eye',true))+'<div class="rbPeek" hidden>'+image('poster','Our body poster')+'</div>'+choices(options),i===7?'Finish':'Next',again(memory,8));
  by('hear').onclick=()=>speak(item.ask);by('peek').onclick=e=>{let el=one('.rbPeek');el.hidden=!el.hidden;e.currentTarget.innerHTML=icon('eye')+(el.hidden?'Peek':'Hide')};
  wire((k,b)=>{if(!check(options[k],item.opts[0],b,'Try again. Tap Peek to check.'))return;lock();status('Yes! '+options[k]);one('.rbPeek').hidden=false;by('peek').disabled=true;ok();speak(options[k])})
 }
 ({point,animals,reverse,steps,poster,talk,memory})[t.mode]();
 return ()=>{alive=false;quiet()}
}
