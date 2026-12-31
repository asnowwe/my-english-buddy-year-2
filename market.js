
/* Lunchtime • the produce stall and the seven-day food diary */
const marketLessons=(()=>{
 const food=['broccoli','onions','green beans','mushrooms','potatoes','corn','peaches','pineapples','pears','oranges','coconuts','tomatoes'];
 const sentence=food.map((x,i)=>x[0].toUpperCase()+x.slice(1)+([0,5].includes(i)?' is':' are')+' my favourite '+(i<6?'vegetable':'fruit')+'.');
 const order=[5,8,2,7,11,4,6,0,9,1,10,3];
 const spelling=[0,3,7,10,5,2,8,11];
 const growing=[
  [1,3,'Onions grow in the ground.'],
  [10,0,'Coconuts grow on trees.'],
  [5,4,'Corn grows on a plant.'],
  [9,1,'Oranges grow on trees.'],
  [2,2,'Green beans grow on a plant.']
 ];
 const questions=[
   ['How many kinds of fruit did Mia eat on Day 1?','2','1','3'],
   ['How many kinds of vegetables did she eat on Day 2?','3','2','1'],
   ['Which day shows no fruit?','Day 4','Day 2','Day 6'],
   ['On Day 5, did she eat more fruit or more vegetables?','Fruit','Vegetables','The same'],
   ['On which day did she eat two kinds of each?','Day 6','Day 3','Day 1'],
   ['How many kinds of fruit and vegetables did she eat on Day 7 altogether?','5','2','3']
 ];
 const task=(mode,title,icon,skill,props)=>({kind:'market',mode,title,icon,skill,...props});
 const page=(page,title,focus,tip,...tasks)=>({page,title,skills:'LSRW',focus,tip,tasks:tasks.map(t=>({...t,page,food}))});
 return [
 page(54,'Fruit and veg','Learn twelve food names. Sort the food at the market and talk about your favourites.',
   'Use the groups on the market stall on page 54. Tomatoes go with the fruit. The stall groups mushrooms with vegetables. Model “Corn is …” and “Pears are …”. Pupils can work alone or take turns with a partner.',
   task('listen','Listen & find','headphones','LS',{order,cues:order.map(i=>food[i])}),
   task('sort','Market stall','layout-grid','RS',{order:[9,0,3,10,1,7,4,11,6,5,8,2]}),
   task('spell','Fix the labels','pencil','LW',{order:spelling,cues:spelling.map(i=>food[i])}),
   task('favourites','My favourites','heart','LS',{sentence,questions:['What’s your favourite fruit?','What’s your favourite vegetable?']})),
 page(55,'Where do they grow?','Match five foods to the places they grow. Read a sample diary and record your own week.',
   'Start with the two trees. Ask pupils to find the palm tree. Compare grows for corn with grow for green beans. In the diary count different kinds, not portions. Use zero for none and leave future days blank. Let pupils use an imaginary week if they prefer. Keep one diary per browser or use individual handouts on a shared device.',
   task('match','Match the photos','sprout','LS',{growing}),
   task('build','Build & say','puzzle','RW',{phrases:[1,0,4,3,2].map(n=>growing[n][2])}),
   task('read','Mia’s week','book-open','R',{sample:[[2,1],[1,3],[2,3],[0,1],[3,1],[2,2],[3,2]],questions}),
   task('diary','My food diary','pencil-line','WS',{}))
 ];
})();

function mountMarket(host,t,api){
 'use strict';
 if(t.mode==='build')return buildWords(host,t,api);
 const {done,speak,icon,fx}=api;
 const $=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
 const food=t.food,seq=n=>Array.from({length:n},(_,k)=>k);
 const foodArt=(n,alt='')=>`<img src="art/food-${food[n].replaceAll(' ','-')}.webp" alt="${alt}" draggable="false">`;
 const btn=(id,body,look='',extra='')=>`<button type="button" class="btn ${look}" data-mk="${id}" ${extra}>${body}</button>`;
 const get=id=>$(`[data-mk="${id}"]`);
 const bind=(id,fn)=>get(id).onclick=fn;
 const line=s=>`<div class="row mk-line">${s}</div>`;
 const main=(head,sub,body,tag='')=>{host.innerHTML=`<div class="mk-app">${tag?`<div class="kicker count">${tag}</div>`:''}<h2>${head}</h2><p class="subtle">${sub}</p>${body}</div>`};
 const listen=(s='Listen')=>btn('hear',icon('volume-2')+s,'lilac');
 const next=(label='Next')=>btn('next',icon(label==='Next'?'play':'check')+label,'','disabled');
 const msg=(s='')=>`<p class="feedback" role="status">${s}</p>`;
 function feedback(s,state=''){
  const el=$('.feedback');el.textContent=s;el.className='feedback '+state;
  if(state)fx(state==='correct'?'yes':'no');
 }
 function advance(callback){get('next').disabled=false;bind('next',callback)}
 const labels=['Vegetables','Fruit'];
 const kind=n=>Number(n>=6);
 const awning='<div class="mk-canopy" aria-hidden="true">'+seq(15).map(()=>'<i></i>').join('')+'</div>';
 const again=btn('show',icon('eye')+'Show word','white');
 let i=0;
 function listenAndFind(){
  const seen=new Set(),found=new Set();
  function render(study){
   const word=food[t.order[i]],last=i===11;
   main(study?'Meet the market foods.':'Which food can you hear?',study?'Tap each picture. Listen and say the word.':'Tap a picture. Say the word back to Buddy.',
    (study?'':line(listen()+again)+`<p class="mk-hint" hidden>${word}</p>`)+
    `<div class="mk-cards">${food.map((w,j)=>`<button class="mk-food ${found.has(j)?'mk-picked':''}" data-food="${j}" aria-label="${study?w:'Picture '+(j+1)}" ${found.has(j)?'disabled':''}>${foodArt(j)}${study?`<span>${w}</span>`:''}${found.has(j)?`<strong>${t.order.indexOf(j)+1}</strong>`:''}</button>`).join('')}</div>`+
    msg(study?'Try all twelve.':'You can listen again.')+line(next(study?'Start the game':last?'Finish':'Next')),
    study?'0 of 12 words':`Clue ${i+1} of 12`);
   if(!study){
    bind('hear',()=>speak(word));
    bind('show',()=>{const el=$('.mk-hint');el.hidden=!el.hidden;get('show').innerHTML=icon(el.hidden?'eye':'eye-off')+(el.hidden?'Show word':'Hide word')});
    speak(word)
   }
   all('[data-food]').forEach((b,j)=>b.onclick=()=>{
    if(study){
     seen.add(j);speak(food[j]);b.classList.add('mk-picked');
     $('.kicker').textContent=seen.size+' of 12 words';
     if(seen.size===12){feedback('All twelve! Ready to play?');advance(()=>render(false))}
     else feedback('Say it with me. '+food[j]);
     return
    }
    if(j!==t.order[i]){b.classList.add('mk-again');feedback('Listen again or tap Show word.','retry');return}
    found.add(j);b.classList.add('mk-picked');b.insertAdjacentHTML('beforeend','<strong>'+(i+1)+'</strong>');
    all('[data-food]').forEach(x=>x.disabled=true);feedback('You found it! '+word,'correct');speak(word);
    advance(()=>{if(last)done();else{i++;render(false)}})
   });
  }
  render(true)
 }
 function sort(){
  const packed=[[],[]];
  function render(){
   const n=t.order[i],last=i===11;
   function shelf(n){
    return seq(6).map(j=>`<span>${j<packed[n].length?foodArt(packed[n][j],food[packed[n][j]]):''}</span>`).join('')
   }
   main('Where does it go?','Tap a basket to put the food on the right side of the stall.',
    `<div class="mk-market">${awning}<div class="mk-offer">${foodArt(n)}<div><h3>${food[n]}</h3>${listen()}</div></div>
    <div class="mk-shelves">${labels.map((x,j)=>`<button class="mk-crate" data-bin="${j}"><span class="mk-boxes">${shelf(j)}</span><span class="mk-tag">${x}<small>${packed[j].length} / 6</small></span></button>`).join('')}</div></div>`+
    msg('Choose fruit or vegetables.')+line(next(last?'Finish':'Next')),`Food ${i+1} of 12`);
   bind('hear',()=>speak(food[n]));
   all('[data-bin]').forEach((b,j)=>b.onclick=()=>{
    if(kind(n)!==j){feedback(n===11?'Tomatoes go with the fruit in this book.':n===3?'The shop puts mushrooms with vegetables.':'Try the other basket.','retry');return}
    packed[j].push(n);b.querySelector('.mk-boxes').innerHTML=shelf(j);b.querySelector('small').textContent=packed[j].length+' / 6';
    b.classList.add('mk-full');all('[data-bin]').forEach(x=>x.disabled=true);
    feedback(last?'Well done! Six in each basket.':'Good sorting! '+food[n]+' • '+labels[j].toLowerCase(),'correct');speak(labels[j].toLowerCase());
    advance(()=>{if(last)done();else{i++;render()}})
   })
  }
  render()
 }
 function spell(){
  const n=t.order[i],word=food[n],last=i===t.order.length-1;
  const letters=shuffle(Array.from(word.replaceAll(' ','')));
  if(letters.join('')===word)letters.push(letters.shift());
  main('Fix the market label.','Type the word or tap the letters. Leave a space in green beans.',
   `<div class="mk-split"><div class="mk-special">${foodArt(n)}${listen()}</div>
    <div><input maxlength="18" id="mk-input" aria-label="Food name" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="${word.replace(/[a-z]/g,'_')}">
    <div class="mk-letters">${letters.map(s=>`<button data-char="${s}">${s}</button>`).join('')}</div>`+
    line(btn('undo',icon('undo-2')+'Undo','white')+btn('hint',icon('lightbulb')+'Hint','white'))+
    msg('Start with '+word[0]+'.')+line(btn('check',icon('check')+'Check')+next(last?'Finish':'Next'))+'</div></div>',`Label ${i+1} of ${t.order.length}`);
  const field=$('#mk-input'),tiles=all('[data-char]'),normal=()=>field.value.toLowerCase().trim().replace(/ +/g,' ');
  get('next').hidden=true;
  bind('hear',()=>speak(word));speak(word);
  function refresh(){
   const used=Array.from(normal());
   tiles.forEach((b,j)=>{const at=used.indexOf(letters[j]);b.disabled=at>=0;if(at>=0)used.splice(at,1)});
   get('undo').disabled=!field.value;get('check').disabled=!normal();feedback()
  }
  field.oninput=refresh;refresh();
  tiles.forEach((b,j)=>b.onclick=()=>{
   field.value=normal()+(word[normal().length]===' '?' ':'')+letters[j];fx('tap');refresh()
  });
  bind('undo',()=>{field.value=field.value.trimEnd().slice(0,-1);refresh()});
  bind('hint',()=>{const j=word.split('').findIndex((l,k)=>l!==normal()[k]);
   feedback(j<0?'Check the end. You need '+word.length+' characters.':word[j]===' '?'Leave a space after green.':'Start like this. '+word.slice(0,j+1));speak(word)
  });
  bind('check',()=>{
   if(normal()!==word){feedback('Try again. Tap Hint for the next letter.','retry');return}
   field.value=word;field.disabled=true;tiles.forEach(b=>b.disabled=true);
   ['undo','hint','check'].forEach(k=>get(k).disabled=true);get('check').hidden=true;
   feedback('You fixed it! '+word,'correct');speak(word);get('next').hidden=false;
   advance(()=>{if(last)done();else{i++;spell()}})
  });
  field.onkeydown=e=>{if(e.key==='Enter'&&normal())get('check').click()}
 }
 function favourites(){
  const fruit=i%2===0,last=i===3,question=t.questions[i%2],choices=seq(6).map(v=>v+(fruit?6:0));
  main(question,'Ask the question. Choose one food and say your answer.',
   line(listen('Hear the question'))+
   `<div class="mk-cards mk-picks">${choices.map(j=>`<button class="mk-food" aria-pressed="false" data-food="${j}">${foodArt(j)}<span>${food[j]}</span></button>`).join('')}</div>`+
   `<div class="mk-bubble">${msg('Choose your favourite.')}${btn('repeat',icon('volume-2')+'Hear my answer','light','disabled')}</div>`+
   line(next(last?'We said it!':'I said it!')),`${i<2?'Your turn':'Swap roles or pretend'} · ${i%2+1} of 2`);
  bind('hear',()=>speak(question));speak(question);
  all('[data-food]').forEach(b=>b.onclick=()=>{
   const j=Number(b.dataset.food),phrase=t.sentence[j];
   all('[data-food]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
   feedback(phrase);speak(phrase);get('repeat').disabled=false;bind('repeat',()=>speak(phrase));
   advance(()=>{if(last)done();else{i++;favourites()}})
  })
 }
 function match(){
  let selected=0;const found=new Set();
  const names=['palm tree','orange tree','bean plant','ground','corn plant'],colours=['#168064','#95683d','#6853c1','#2485c3','#c63776'];
  const letters='abcde';
  main('Where do they grow?','Tap a food, then tap its photo. Follow your line and say the sentence.',
   `<div class="mk-garden"><div>${t.growing.map(([k],j)=>`<button data-grow="${j}">${foodArt(k)}<span>${food[k]}</span></button>`).join('')}</div>
   <svg class="mk-paths" viewBox="0 0 100 500" preserveAspectRatio="none" aria-hidden="true"></svg>
   <div>${names.map((s,j)=>`<button data-place="${j}"><img src="art/grow-${letters[j]}.webp" alt=""><span>${s}</span></button>`).join('')}</div></div>`+
   msg('Start with the onions.')+line(listen('Listen for help')+next('Finish')),'0 of 5 pairs');
  const left=all('[data-grow]'),right=all('[data-place]');
  const select=j=>{selected=j;left.forEach((b,k)=>b.setAttribute('aria-pressed',String(j===k)));
    feedback('Where can you find '+food[t.growing[j][0]]+'?')};
  select(0);
  bind('hear',()=>speak(t.growing[selected][2]));
  left.forEach((b,j)=>b.onclick=()=>{select(j);speak(food[t.growing[j][0]])});
  right.forEach((b,j)=>b.onclick=()=>{
   const [k,answer,sentence]=t.growing[selected];
   if(found.has(selected))return;
   if(j!==answer){feedback('Look again. Tap Listen for help.','retry');return}
   const start=selected*100+50,stop=j*100+50,col=colours[selected];
   $('.mk-paths').insertAdjacentHTML('beforeend',`<path d="M0 ${start} C48 ${start} 52 ${stop} 100 ${stop}" fill="none" vector-effect="non-scaling-stroke" stroke="${col}" stroke-width="4"/>`);
   [left[selected],b].forEach(el=>{el.style.setProperty('--mk-link',col);el.disabled=true});
   left[selected].setAttribute('aria-pressed','false');found.add(selected);
   $('.kicker').textContent=found.size+' of 5 pairs';
   if(found.size===5){advance(done);get('hear').innerHTML=icon('volume-2')+'Listen again'}
   else select(left.findIndex((_,v)=>!found.has(v)));
   feedback(sentence,'correct');speak(sentence)
  })
 }
 function table(rows,active=-1){
  return `<table class="mk-week" aria-label="Kinds of fruit and vegetables by day"><thead><tr><th scope="col">Day</th>${seq(7).map(j=>`<th scope="col" ${active===j?'class="mk-now"':''}>${j+1}</th>`).join('')}</tr></thead>
   <tbody>${['Fruit','Vegetables'].map((s,k)=>`<tr><th scope="row">${s}</th>${rows.map((r,j)=>`<td ${active===j?'class="mk-now"':''}>${r[k]??'–'}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
 }
 function read(){
  const [ask,...answers]=t.questions[i],last=i===t.questions.length-1;
  main('Read Mia’s diary.','Each number shows how many different kinds Mia ate that day.',
   table(t.sample)+`<h3 class="mk-ask">${ask}</h3><div class="mk-options">${shuffle(answers).map(s=>`<button>${s}</button>`).join('')}</div>`+
   msg()+line(next(last?'Finish':'Next')),`Question ${i+1} of 6`);
  all('.mk-options button').forEach(b=>b.onclick=()=>{
   if(b.textContent!==answers[0]){
    b.disabled=true;feedback(['Find Day 1. Look at Fruit.','Find Day 2. Look at Vegetables.','Look for a zero in the Fruit row.','Look at Day 5. Which number is bigger?','Find two 2s in the same column.','Add both numbers in the last column.'][i],'retry');return
   }
   feedback('Well done! '+answers[0]+'.','correct');b.classList.add('mk-picked');
   all('.mk-options button').forEach(el=>el.disabled=true);
   advance(()=>{if(last)done();else{i++;read()}})
  })
 }
 function diary(){
  const key='meb2-lunchtime-55-week-v1';
  const blank=()=>seq(7).map(()=>[null,null]),valid=n=>n===null||(Number.isInteger(n)&&n>=0&&n<=99);
  let rows=blank(),permanent=true;
  try{const old=JSON.parse(localStorage.getItem(key));if(Array.isArray(old)&&old.length===7&&old.every(r=>Array.isArray(r)&&r.length===2&&r.every(valid)))rows=old}catch{permanent=false}
  const complete=r=>r.every(x=>x!==null);
  let day=rows.findIndex(r=>!complete(r));if(day<0)day=6;
  function persist(){
   try{localStorage.setItem(key,JSON.stringify(rows));permanent=true}catch{permanent=false}
  }
  function render(){
   main('My food diary','Choose a day. Count different kinds of fruit and vegetables. Put 0 for none.',
    `<div class="mk-days">${seq(7).map(j=>`<button data-day="${j}" aria-label="Day ${j+1}" aria-pressed="${day===j}" class="${complete(rows[j])?'mk-filled':''}"><span>Day</span>${j+1}</button>`).join('')}</div>
     <div class="mk-tracker">${['Fruit','Vegetables'].map((s,k)=>`<div><label for="mk-num${k}">${foodArt(k?5:8)}${s}</label><div><button data-dec="${k}" aria-label="One less, ${s}">−</button><input type="text" inputmode="numeric" autocomplete="off" id="mk-num${k}" maxlength="2" aria-label="Day ${day+1}, ${s}" value="${rows[day][k]??''}" placeholder="–"><button data-inc="${k}" aria-label="One more, ${s}">+</button></div></div>`).join('')}</div>
     <p class="mk-daily" aria-live="polite"></p><div class="mk-totals"></div><p class="mk-save" role="status"></p>`+
    line(btn('clear',icon('eraser')+'Clear this day','white')+btn('anon',icon('rotate-ccw')+'New week','white')+next('Finish'))+
    `<div class="mk-confirm" hidden><p></p>${line(btn('keep','Keep my diary','light')+btn('remove','Clear','white'))}</div>`);
   function update(){
    const r=rows[day],completed=rows.filter(complete).length;
    $('.mk-daily').textContent=complete(r)?'Day '+(day+1)+' · '+(r[0]+r[1])+' in all. Tell a friend what you ate.':'Enter both numbers for Day '+(day+1)+'.';
    $('.mk-totals').innerHTML=table(rows,day);
    $('.mk-save').textContent=completed+' of 7 days filled. '+(permanent?'Changes save in this browser. Come back to add more days.':'Keep a paper copy. This browser cannot save the diary.');
    all('[data-day]')[day].classList.toggle('mk-filled',complete(r));
    [0,1].forEach(k=>{all('[data-dec]')[k].disabled=!r[k];all('[data-inc]')[k].disabled=r[k]===99});
    get('next').disabled=!completed;get('clear').disabled=r.every(x=>x===null);
    get('anon').disabled=rows.every(a=>a.every(x=>x===null));
    $('.mk-confirm').hidden=true;
   }
   function edit(k,n){rows[day][k]=n;$('#mk-num'+k).value=n??'';persist();update()}
   all('[data-day]').forEach((b,j)=>b.onclick=()=>{day=j;fx('tap');render()});
   [0,1].forEach(k=>{
    const field=$('#mk-num'+k);
    field.oninput=()=>{const s=field.value.replace(/[^0-9]/g,'').slice(0,2);edit(k,s===''?null:Number(s))};
    all('[data-dec]')[k].onclick=()=>edit(k,Math.max(0,rows[day][k]-1));
    all('[data-inc]')[k].onclick=()=>edit(k,Math.min(99,(rows[day][k]??0)+1))
   });
   function confirm(allDays){
    $('.mk-confirm').hidden=false;$('.mk-confirm p').textContent=allDays?'Clear all seven days and start again?':'Clear Day '+(day+1)+'?';
    bind('keep',()=>$('.mk-confirm').hidden=true);
    bind('remove',()=>{if(allDays){rows=blank();day=0}else rows[day]=[null,null];persist();render()})
   }
   bind('clear',()=>confirm(false));bind('anon',()=>confirm(true));bind('next',done);update();
  }
  render()
 }
 const play={listen:listenAndFind,sort,spell,favourites,match,read,diary};
 play[t.mode]();
}

