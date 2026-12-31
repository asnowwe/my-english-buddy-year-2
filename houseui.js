'use strict';
function mountHome6(host,t,api){
 const {speak,icon,fx,done}=api,one=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
 let i=0,visited=new Set(),learn=t.mode==='map',marks=[],showText=false;
 const image=(name,alt='')=>'<img src="art/'+name+'.webp" alt="'+alt+'" draggable="false">';
 const listen='<button class="btn" data-say>'+icon('volume-2')+'Listen</button>';
 const status=(s,type='')=>{const el=one('.feedback');el.textContent=s;el.className='feedback '+type};
 const buttons=(a,active=-1)=>a.map((v,k)=>'<button type="button" class="ohTile" data-k="'+k+'"'+(active===k?' aria-pressed="true"':'')+'>'+v+'</button>').join('');
 const allChoices=fn=>all('[data-k]').forEach(b=>b.onclick=()=>fn(+b.dataset.k,b));
 function template(count,title,help,body,next,act){
  quiet();
  host.innerHTML='<section class="ohStage"><span class="kicker count">'+count+'</span><h2>'+title+'</h2><p class="subtle">'+help+'</p>'+body+'<p class="feedback" role="status"></p><div class="row"><button class="btn" data-next disabled>'+next+icon('chevron-right')+'</button></div></section>';
  one('[data-next]').onclick=act;
 }
 const enable=()=>one('[data-next]').disabled=false;
 const play=(n,arr)=>{let j=n, key=++queue;const say=()=>{if(key!==queue||j>=arr.length)return;const at=j++;all('.ohLine').forEach((r,k)=>r.classList.toggle('ohActive',k===at));speak(arr[at],()=>{if(key!==queue)return;all('.ohLine').forEach(r=>r.classList.remove('ohActive'));say()})};say()};
 let queue=0;
 function puzzle(){
  const map=t.mode==='map',n=t.order.length,win=t.order[i],prefix=map?'oh-r':'oh-a',label=map?ohRooms:ohAnimals;
  const cards=label.map((w,k)=>image(prefix+k,'')+'<span>'+(map?(learn||visited.has(k)?w:'Room '+(k+1)):(marks[k]?marks[k]+' · '+w:w))+'</span>');
  const counter=()=>learn?visited.size+' of 8 places':'Clue '+(i+1)+' of '+n;
  const control=learn?'':'<div class="row ohTools">'+listen+'<button class="btn white" data-reveal>'+icon('eye')+(showText?'Hide words':'Show words')+'</button></div><p class="ohScript"'+(showText?'':' hidden')+'>'+t.cues[i]+'</p>';
  template(counter(),learn?'Explore the old house.':map?'Where is it?':'Which animal can you hear?',learn?'Tap all eight places. Listen and say each word.':map?'Listen and tap the right part of the house.':'Listen and choose a picture. The number shows when you heard it.',control+'<div class="'+(map?'ohHouse':'ohZoo')+'">'+buttons(cards)+'</div>',learn?'Let’s practise':i===n-1?'Finish':'Next',()=>{if(learn){learn=false;visited.clear()}else if(++i===n){done();return}puzzle()});
  if(learn){
   allChoices((k,b)=>{visited.add(k);b.classList.add('ohYes');speak(label[k]);one('.count').textContent=counter();status(visited.size===8?'Ready! Find each place without its name.':'Say it! '+label[k],'correct');if(visited.size===8)enable()});
   return;
  }
  one('[data-say]').onclick=()=>speak(t.cues[i]);one('[data-reveal]').onclick=e=>{showText=!showText;one('.ohScript').hidden=!showText;e.currentTarget.innerHTML=icon('eye')+(showText?'Hide words':'Show words')};
  all('[data-k]').forEach((b,k)=>{if(visited.has(k)){b.classList.add('ohYes');b.disabled=true}});
  allChoices((k,b)=>{
   if(k!==win){b.classList.add('ohNo');b.disabled=true;fx('no');status(map?'Listen again. Try another room.':'Try again. Listen for the animal.','retry');return}
   fx('yes');visited.add(k);marks[k]=i+1;
   b.classList.add('ohYes');b.querySelector('span').textContent=(map?'':marks[k]+' · ')+label[k];
   all('[data-k]').forEach(x=>x.disabled=true);enable();status(map?'Yes! Say it aloud. '+label[k]:'Yes! '+t.cues[i],'correct');speak(t.cues[i]);
  });speak(t.cues[i])
 }
 function spell(){
  const w=t.words[i],pos=t.gaps[i],part=w[pos],choices=shuffle([part,...[...'aeiostlnrh'].filter(s=>s!==part).slice(i%6,i%6+2)]);
  template('Word '+(i+1)+' of '+t.words.length,'Which letter is missing?','Say the word. Tap a letter to complete it.','<div class="ohPrompt">'+image(t.pics[i],'Clue for word '+(i+1))+listen+'</div><div class="ohMissing">'+w.slice(0,pos)+'<strong>_</strong>'+w.slice(pos+1)+'</div><div class="ohLetters">'+buttons(choices)+'</div>',i===t.words.length-1?'Finish':'Next',()=>++i===t.words.length?done():spell());
  one('[data-say]').onclick=()=>speak(w);
  allChoices((k,b)=>{
   if(choices[k]!==part){b.disabled=true;b.classList.add('ohNo');fx('no');status('Almost. Listen to the whole word.','retry');return}
   b.classList.add('ohYes');one('.ohMissing strong').textContent=part;fx('yes');speak(w);all('[data-k]').forEach(x=>x.disabled=true);status('Well done! Spell '+w+' aloud.','correct');enable()
  })
 }
 const chosen=[];
 function report(){
  if(i<2){
   const opts=i?[2,5]:[0,1,3,4],group=i?'There are':'There is';
   template('Sentence '+(i+1)+' of 2','Who lives in your house?',i?'Choose a group of animals and a place. Make a sentence.':'Choose one animal and a place. Make a sentence.','<div class="ohChoices">'+buttons(opts.map(k=>image('oh-a'+k)+ohAnimals[k]))+'</div><div class="ohFill"><select aria-label="There is or there are"><option value="">There …</option><option>There is</option><option>There are</option></select> <span id="ohWhat">'+(i?'…':'a …')+'</span> in the <select aria-label="Choose a place"><option value="">…</option>'+ohHomes.map(x=>'<option>'+x+'</option>').join('')+'</select>.</div><div class="row"><button class="btn lilac" data-check>'+icon('check')+'Check</button></div>',i?'My report':'Next',()=>{i++;report()});
   let id=-1;
   allChoices((k,b)=>{id=opts[k];all('[data-k]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));one('#ohWhat').textContent=(i?'':'a ')+ohAnimals[id];speak(ohAnimals[id])});
   one('[data-check]').onclick=()=>{
    const [g,p]=all('select');if(id<0||!g.value||!p.value){status('Pick an animal, a sentence starter and a place.','retry');return}
    if(g.value!==group){status(i?'More than one. Try “There are”.':'Only one. Try “There is”.','retry');fx('no');return}
    const s=group+' '+one('#ohWhat').textContent+' in the '+p.value+'.';chosen.push({id,s});fx('yes');speak(s);status(s,'correct');all('[data-k],select,[data-check]').forEach(x=>x.disabled=true);enable()
   };return
  }
  let lines=[t.cues[0],chosen[0].s,chosen[1].s,t.cues[3]];
  template('My report','Read it to a friend.','Listen once. Read all four lines aloud, then ask your friend a question.','<div class="ohSummary"><div>'+chosen.map(v=>image('oh-a'+v.id,ohAnimals[v.id])).join('')+'</div><div>'+lines.map(x=>'<button class="ohLine">'+icon('volume-2')+x+'</button>').join('')+'</div></div><div class="row ohTools">'+listen+'<button class="btn white" data-told>'+icon('mic')+'I read it!</button></div><p class="subtle">Ask a friend. “Is there a cat in your house?”</p>','Finish',done);
  all('.ohLine').forEach((x,k)=>x.onclick=()=>{queue++;all('.ohLine').forEach(r=>r.classList.remove('ohActive'));speak(lines[k])});one('[data-say]').onclick=()=>play(0,lines);
  one('[data-told]').onclick=()=>{fx('yes');enable();status('You did it! Remember to listen to your friend, too.','correct')};
 }
 ({map:puzzle,animals:puzzle,spell,report})[t.mode]();
 return ()=>{queue++;quiet()}
}
