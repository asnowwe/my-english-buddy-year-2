
'use strict';
function mountLunch(host,t,api){
 const {speak,icon,fx,done}=api,one=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
 const pic=n=>`<img src="art/${n}.webp" alt="" draggable="false">`,audio=(label='Listen')=>`<button class="btn white" data-hear>${icon('volume-2')}${label}</button>`;
 const cards=a=>`<div class="luCards luN${a.length}">${a.join('')}</div>`;
 const buttons=(words,images=[])=>cards(words.map((s,k)=>`<button class="psPoster" data-opt="${k}">${images[k]?pic(images[k]):''}${s}</button>`));
 let i=0,pack=[],partner=-1;
 const wrap=(n,title,help,body,next='Finish',label='Round')=>{
  quiet();host.innerHTML=`<section class="ps lu">${count(i,n,label)}<h2>${title}</h2><p class="subtle">${help}</p>${body}<p class="feedback" role="status"></p><div class="row controls"><button class="btn" data-next disabled>${i+1===n?icon('check')+next:'Next'+icon('chevron-right')}</button></div></section>`;
  one('[data-next]').onclick=()=>{quiet();if(++i===n)done();else draw()}
 };
 const good=(s,line)=>{one('.feedback').className='feedback correct';one('.feedback').textContent=s;one('[data-next]').disabled=false;fx('yes');if(line)speak(line)};
 const retry=s=>{one('.feedback').className='feedback retry';one('.feedback').textContent=s;fx('no')};
 const clue=line=>`<div class="row luPlay">${audio()}<button class="btn white" data-words>${icon('eye')}Show words</button></div><div class="luScript" hidden>${line}</div>`;
 const setAudio=s=>{one('[data-hear]').onclick=()=>speak(s);if(one('[data-words]'))one('[data-words]').onclick=e=>{const r=one('.luScript');r.hidden=!r.hidden;e.currentTarget.textContent=r.hidden?'Show words':'Hide words'}};
 function check(key,yes,hint){
  const b=all('[data-opt]');b.forEach((el,k)=>el.onclick=()=>{
   if(k!==key){el.classList.add('psNo');el.disabled=true;retry(hint);return}
   b.forEach(e=>e.disabled=true);el.classList.add('psOk');yes()
  })
 }
 const checkBtn='<button class="btn lilac" data-check disabled>Check</button>';
 const kids=['kid0','kid1','kid2','kid3'];
 const boxes=()=>{
  const line=t.lines[i],extra=i===2?t.no[1]:i===3?t.no[0]:'';
  wrap(4,'Which lunchbox is mine?','Read the clue. Match both foods.',`<div class="luSpeech">${pic(kids[i])}<div><b>${line}</b>${extra?`<br>${extra}`:''}</div>${audio()}</div>`+buttons(['A','B','C','D'],['meal0','meal1','meal2','meal3']),'Finish','Child');
  one('[data-hear]').onclick=()=>speak(line,()=>{if(extra)speak(extra)});
  check(t.ids[i],()=>good('That’s my lunch! '+line,line),i<2?'Find the sandwich. Then check the fruit.':'Find the pizza. Then check the fruit.')
 };
 function buddy(){
  if(i===0){
   wrap(3,'Pack your lunch.','Choose one main food and one fruit.',`<div class="luPack">${buttons(['a sandwich','pizza'],['food-sandwich','food-pizza'])}${buttons(['an apple','a banana'],['food-apple','food-banana'])}</div>`);
   all('.luCards').forEach((row,r)=>Array.from(row.children).forEach((b,j)=>b.onclick=()=>{
    Array.from(row.children).forEach(v=>v.setAttribute('aria-pressed',v===b));pack[r]=j;
    if(pack[0]!=null&&pack[1]!=null){partner=[[0,1],[3,2]][pack[0]][pack[1]];good('Say it! '+t.lines[partner],t.lines[partner])}
    else speak(['sandwich','pizza','apple','banana'][r*2+j])
   }));return
  }
  const line=t.lines[partner],neg=t.no[[0,1,1,0][partner]];
  if(i===1){
   wrap(3,'Who has the same lunch?',line+' Listen to each child.',`<div class="luPack">${pic('meal'+t.ids[partner])}</div>`+cards(kids.map((a,j)=>`<div class="luKid">${pic(a)}<button class="btn white" data-line>${icon('volume-2')}Listen</button><button class="btn lilac" data-opt>Child ${j+1}</button></div>`)));
   all('[data-line]').forEach((b,j)=>b.onclick=()=>speak(t.lines[j]));
   check(partner,()=>good('Me too! '+line,'Me too!'),'Listen for the main food and the fruit.');return
  }
  wrap(3,'What’s missing?','Say your lunch sentence. Then pick the missing fruit.',`<div class="luSpeech">${pic('meal'+t.ids[partner])}<b>${line}</b>${audio()}</div>`+buttons(t.no.slice(0,2)),'I said it!');
  setAudio(line);check(t.no.indexOf(neg),()=>good('Now tell your partner. '+neg,neg),'Look again. Which fruit is missing?')
 }
 function mix(){
  const choices=shuffle([i,(i+3)%6,(i+1)%6]);
  wrap(6,'Finish the funny recipe.','Read the first part. Choose the last food and say the whole line.',`<div class="luSpeech">${pic(foodArt(t.first[i]))}<b>${t.pairs[i].replace('the '+t.second[i]+'.','the …')}</b></div>`+buttons(choices.map(j=>t.second[j]),choices.map(j=>foodArt(t.second[j])))+audio('Hear the recipe'),'I said it!');
  setAudio(t.pairs[i]);check(choices.indexOf(i),()=>good(t.pairs[i],t.pairs[i]),'Try listening to the full recipe.')
 }
 function fridge(){
  const question=t.cues[i],answers=['No, we haven’t.','Yes, we have.'];
  wrap(10,'Look in the fridge.','Listen to the question. Say your answer aloud.',`<div class="luSide">${pic('fridge')}<div><h3>${question}</h3>${audio()}${buttons([answers[1],answers[0]])}</div></div>`,'Finish','Question');setAudio(question);
  check(1-t.answers[i],()=>good(answers[t.answers[i]],answers[t.answers[i]]),'Check each shelf for '+t.foods[i]+'.')
 }
 
 function ticks(){
  const trays=t.mode==='trays',line=t.cues[i];
  const row=trays?t.matrix[i]:[1,0,1],names=trays?friends.slice(0,4):t.labels.slice(i*3,i*3+3);
  const controls=cards(names.map((name,j)=>`<div class="luKid">${pic(trays?'k'+j:foodArt(t.foods[j+i*3]))}<b>${name}</b><div class="luYN"><button aria-label="${name} yes">✓</button><button aria-label="${name} no">✕</button></div></div>`))+checkBtn;
  if(trays)wrap(5,'Who can say it?','Check all four trays. Tick for yes and cross for no.',`<div class="luSide luTrays">${pic('s42')}<div><h3>${line}</h3>${audio()}${controls}</div></div>`,'Finish','Sentence');
  else wrap(2,'What have we got?','Listen. Give each food a tick for yes or a cross for no.',clue(line)+controls);
  const a=names.map(()=>null),test=one('[data-check]');setAudio(line);
  all('.luYN').forEach((r,j)=>Array.from(r.children).forEach((b,k)=>b.onclick=()=>{
   a[j]=1-k;Array.from(r.children).forEach(el=>el.setAttribute('aria-pressed',b===el));test.disabled=a.includes(null);fx('tap')
  }));
  test.onclick=()=>{
   const k=a.findIndex((v,j)=>v!==row[j]);if(k!==-1){retry((trays?'Look again at the food in front of ':'Listen again for ')+names[k]+'.');if(!trays)speak(line);return}
   all('.luYN button,[data-check]').forEach(el=>el.disabled=true);good('Yes! '+names.filter((_,j)=>row[j]).join(', ')+'.',line)
  }
 }
 function claims(){
  const j=i%3,name=['Mark','Tony','Lynn'][j],line=t.cues[i];
  wrap(6,'Is the sentence true?','Read the words. Check the basket.',`<div class="luSide">${pic(name.toLowerCase())}<div><h3>${name}</h3><p class="luQuote">“${line}”</p>${audio()}${buttons(['Yes','No'])}</div></div>`,'Finish','Sentence');setAudio(line);check(1-t.answers[i],()=>good(t.facts[i]),'Read it slowly. Look at what '+name+' has got.')
 }
 function basket(){
  wrap(1,'Fill your basket.','Pick three foods. Give each a number from 2 to 20. Then describe your basket.',`<div class="luSpeech">${pic('fullbasket')}<b>${t.cues[0]}</b>${audio()}</div><div class="luShop">${t.foods.map((f,j)=>`<label>${pic(foodArt(t.art[j]))}<span>${f}</span><input aria-label="Number of ${f}" type="number" inputmode="numeric" min="2" max="20" step="1" placeholder="–"></label>`).join('')}</div><div class="luList"></div><button class="btn lilac" data-check>Show my basket</button>`,'I said it!','Basket');
  setAudio(t.cues[0]);const nums=all('input'),display=one('.luList');
  nums.forEach(b=>b.oninput=()=>{display.innerHTML='';one('[data-next]').disabled=true;one('.feedback').textContent=''});
  one('[data-check]').onclick=()=>{
   let ids=nums.map((e,j)=>e.value!==''?j:-1).filter(j=>j>=0);
   if(ids.length!==3){retry('Choose three foods. Clear any extra numbers.');return}
   if(ids.some(j=>!nums[j].checkValidity())){retry('Try whole numbers from 2 to 20.');return}
   const numbers='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '),lines=ids.map(j=>'I’ve got '+numbers[+nums[j].value]+' '+t.foods[j]+' in my basket.');
   display.innerHTML=lines.map((line,r)=>`<button class="luRead">${pic(foodArt(t.art[ids[r]]))}<span>${line}</span>${icon('volume-2')}</button>`).join('');
   all('.luRead').forEach((el,j)=>el.onclick=()=>speak(lines[j]));good('Read your three sentences to a friend.')
  }
 }
 function guess(){
  const line=t.cues[i],ids=t.ids[i],names=['Mark','Tony','Lynn','Sam'];
  wrap(4,'Whose basket is it?',i===0?'Two people have this food. Pick both baskets.':'Listen and choose one basket.',clue(line)+buttons(names,['mark','tony','lynn','fullbasket'])+(i===0?checkBtn:''),'Finish','Clue');
  setAudio(line);
  if(!i){
   const b=all('[data-opt]'),choice=new Set(),test=one('[data-check]');
   b.forEach((el,k)=>{el.setAttribute('aria-pressed','false');el.onclick=()=>{
    if(choice.has(k))choice.delete(k);else choice.add(k);fx('tap');el.setAttribute('aria-pressed',choice.has(k));test.disabled=choice.size!==2;
    one('.feedback').textContent=`${choice.size} of 2 selected. Tap again to change.`
   }});
   test.onclick=()=>{
    if(!ids.every(k=>choice.has(k))){retry('Look for chicken in two baskets.');return}
    test.disabled=true;b.forEach(el=>el.disabled=true);good('Mark and Lynn have both got chicken.')
   }
  }else check(ids[0],()=>good(names[ids[0]]+' says, “'+line+'”',line),'Listen to the number and the food again.')
 }
 function draw(){({boxes,buddy,mix,stock:ticks,fridge,trays:ticks,claims,basket,guess})[t.mode]()}
 draw()

}

