/* At School · original colour activities for pages 17–21. */
(()=>{'use strict';
const paints={red:'#f0494d',yellow:'#ffd334',blue:'#2182ee',purple:'#9857db',green:'#26b862',orange:'#ff8c21',pink:'#fa88b8',black:'#23304a',white:'#fff',grey:'#9ca6b4','light blue':'#91daff'};
const primary=['red','yellow','blue'],secondary=['purple','green','orange'],six=[...primary,...secondary];
const objects={
  ruler:['red',7],pencil:['yellow',2],book:['blue',3],pen:['purple',0],bag:['green',5],'pencil case':['orange',null]
};
const grid=['book','pencil','bag','pencil','pen','book','ruler','bag','pencil'];
const memory=[
 ['How many school things are there?',['6','9','8'],'9','There are nine school things.'],
 ['How many books are there?',['2','3','1'],'2','There are two books.'],
 ['What colour are the pencils?',['blue','red','yellow'],'yellow','The pencils are yellow.'],
 ['What colour is the ruler?',['green','red','yellow'],'red','The ruler is red.'],
 ['How many bags are there?',['1','3','2'],'2','There are two bags.'],
 ['What colour is the pen?',['purple','orange','blue'],'purple','The pen is purple.']
];
const recipes=[['red','blue','purple'],['yellow','blue','green'],['red','yellow','orange'],['white','red','pink'],['white','black','grey'],['white','blue','light blue']];
const result=pair=>pair.length===2?recipes.find(([a,b])=>pair.includes(a)&&pair.includes(b))?.[2]:null;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const dot=c=>`<span class="pa-dot" aria-hidden="true" style="--swatch:${paints[c]}"></span>`;
const tag=(round,total)=>`<span class="pa-stage">${round} of ${total}</span>`;
const textButton=(action,content,cls='',extra='')=>`<button type="button" class="pa-btn ${cls}" data-pa="${action}" ${extra}>${content}</button>`;
const live=(msg='',style='')=>`<div class="pa-msg ${style}" role="status">${msg}</div>`;
const sentence=(name)=>`The ${name} is ${objects[name][0]}.`;
function picture(name){
 const [colour,n]=objects[name];
 if(n!==null)return `<img class="pa-object" alt="${colour} ${name}" draggable="false" src="art/o${n}.webp">`;
 return `<svg viewBox="0 0 144 104" class="pa-object" role="img" aria-label="orange pencil case">
 <defs>
 <linearGradient id="pa-orange" x2="0.15" y2="1"><stop stop-color="#ffbf56"/><stop offset=".55" stop-color="#ff8724"/><stop offset="1" stop-color="#ef5f11"/></linearGradient>
 </defs>
 <ellipse cx="71" cy="89" rx="59" ry="6" fill="#263f5e" opacity=".13"/>
 <g transform="rotate(-8 72 52)" stroke="#994314" stroke-width="2" stroke-linejoin="round">
 <path d="M9 35Q8 20 26 20H114Q130 20 133 34L137 69Q138 83 121 83H26Q9 83 9 69Z" fill="#e36414"/>
 <rect x="8" y="25" width="118" height="58" rx="15" fill="url(#pa-orange)"/>
 <path d="M9 42H125" stroke="#a84400" stroke-width="8"/><path d="M11 42H124" stroke="#ffc27c" stroke-width="4" stroke-dasharray="2 2"/>
 <path d="M18 33Q19 30 27 30H108" stroke="#ffe3a1" fill="none" stroke-width="4" stroke-linecap="round"/>
 <rect x="102" y="39" rx="3" height="8" width="12" fill="#dde3f0" stroke="#43546b"/>
 <path d="M106 44L100 59Q104 66 111 60L109 45Z" fill="#d6e2ed" stroke="#485569"/>
 <rect x="30" y="51" width="46" height="24" rx="7" fill="#fff9e9" stroke="#af531c" stroke-dasharray="3 2"/>
 <path d="M53 54L56 60L62 60L57 65L59 71L53 68L47 71L49 65L44 60L50 60Z" fill="#ffd52b" stroke="#dd8f16" stroke-width="1.3"/>
 </g></svg>`;
}
function jar(c){
 const fill=paints[c];
 return `<svg viewBox="0 0 112 106" aria-hidden="true" class="pa-jar">
 <defs><linearGradient id="pa-shine-${c}"><stop stop-color="#294872" stop-opacity=".18"/><stop offset=".2" stop-color="#fff" stop-opacity=".12"/><stop offset=".75" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#122640" stop-opacity=".29"/></linearGradient></defs>
 <ellipse cx="56" cy="96" rx="46" ry="6" fill="#193953" opacity=".12"/>
 <g stroke="#234d70" stroke-width="2.8" stroke-linejoin="round">
 <path d="M23 20L18 28Q14 31 15 44L18 83Q19 96 55 96Q93 96 94 83L97 44Q98 31 94 28L89 20Z" fill="#e7f5ff"/>
 <path d="M15 43Q55 55 97 43L94 83Q93 96 55 96Q19 96 18 83Z" fill="${fill}"/>
 <path d="M15 43Q55 55 97 43L94 83Q93 96 55 96Q19 96 18 83Z" fill="url(#pa-shine-${c})" stroke="none"/>
 <path d="M17 16Q55 1 95 16V24Q57 36 17 24Z" fill="#bdd6ed"/>
 <ellipse cx="56" cy="16" rx="39" ry="10.5" fill="#f4fbff"/>
 <ellipse cx="56" cy="16" rx="32" ry="6.9" fill="${fill}" stroke-width="1.4"/>
 <path d="M63 23Q75 24 82 20L81 38C80 47 70 46 70 38L70 31Q70 28 64 28C58 28 58 24 63 23Z" fill="${fill}" stroke-width="1.9"/>
 </g>
 <g fill="${c==='black'?'#fff':'#173551'}">
 <ellipse cx="42" cy="66" rx="3" ry="4.5"/><ellipse cx="70" cy="66" rx="3" ry="4.5"/>
 <path d="M49 72Q56 82 63 72" stroke="${c==='black'?'#fff':'#173551'}" stroke-width="3" fill="none" stroke-linecap="round"/>
 </g>
 <g fill="#ffb5a9" opacity=".85"><ellipse cx="34" cy="73" rx="5.5" ry="3"/><ellipse cx="78" cy="73" rx="5.5" ry="3"/></g>
 <path d="M23 37L26 67" stroke="white" stroke-width="6" stroke-linecap="round" opacity=".6"/></svg>`;
}
function drop(c){
 return `<span class="pa-drop${c?' pa-full':''}">${c?`<svg viewBox="0 0 114 85" aria-hidden="true"><path d="M12 36C1 9 30 4 48 13C66 22 69-1 86 8C101 15 84 32 100 39C120 51 108 68 91 66C75 64 81 86 60 81C44 77 41 62 24 69C3 78-2 53 10 48Q15 43 12 36Z" fill="${paints[c]}" stroke="${c==='white'?'#a5c7dc':'#2941582a'}" stroke-width="2"/><path d="M21 31Q18 16 37 21" stroke="#fff" stroke-opacity=".68" stroke-width="7" stroke-linecap="round" fill="none"/></svg>`:'<span class="pa-unknown">?</span>'}<b>${c||' '}</b></span>`;
}
function mixer(box,tint,api){
 const goals=recipes.slice(tint?3:0,tint?6:3),jars=tint?['blue','red','black']:primary;
 let index=0,chosen=[],answer='',success=false;
 const ingredients=()=>tint?['white',...chosen]:chosen;
 const render=()=>{
  const goal=goals[index][2],pair=ingredients();
  const message=answer?`${cap(pair[0])} and ${pair[1]} make ${answer}.`:'';
  const hint=success?'Say the colours aloud.':answer?`Try again. We want ${goal}.`:tint?'Add one colour to white. Then mix.':'Choose two different paints. Then mix.';
  box.innerHTML=`<div class="pa-line"><h3>${success?'You made':'Make'} ${dot(goal)} ${goal}${success?'!':''}</h3>${tag(index+1,3)}
    ${textButton('hear',api.icon('volume-2')+'Listen','pa-blue')}</div>
    ${live(hint,answer?(success?'pa-ok':'pa-try'):'')}
    <div class="pa-jars">${jars.map(c=>textButton('jar',jar(c)+`<span>${c}</span>`+(chosen.includes(c)?`<i>${api.icon('check')}</i>`:''),'pa-pick',`aria-pressed="${chosen.includes(c)}" data-colour="${c}" ${success?'disabled':''}`)).join('')}</div>
    <div class="pa-tray">${drop(pair[0])}<span>+</span>${drop(pair[1])}<span>=</span>${drop(answer)}</div>
    <div class="pa-sum ${success?'pa-ok':answer?'pa-try':''}" aria-live="polite">${message}</div>
    <div class="pa-line">${success?textButton('advance',(index===2?'Finish':'Next colour')+api.icon(index===2?'check':'chevron-right'),'pa-main'):textButton('reset',api.icon('rotate-ccw')+'Clear','',!chosen.length?'disabled':'')+textButton('mix',api.icon('palette')+'Mix!','pa-main',pair.length!==2||answer?'disabled':'')}</div>`;
  return message;
 };
 render();
 return (action,btn)=>{
  if(action==='hear')return api.speak(answer?`${cap(ingredients()[0])} and ${ingredients()[1]} make ${answer}.`:`Make ${goals[index][2]}.`);
  if(action==='advance'&&success){
   if(++index===3)return api.done();
   chosen=[];answer='';success=false;
  }else if(success)return;
  else if(action==='jar'){
   const c=btn.dataset.colour;
   if(answer||tint)chosen=[c];
   else if(chosen.includes(c))chosen=chosen.filter(x=>x!==c);
   else chosen=[...chosen.slice(-1),c];
   answer='';api.speak(c);
  }else if(action==='reset'){chosen=[];answer='';api.fx('tap');}
  else if(action==='mix'){
   answer=result(ingredients());
   if(!answer)return;
   success=answer===goals[index][2];api.fx(success?'yes':'no');
  }else return;
  const msg=render();
  if(msg)api.speak(msg);
  if(action==='mix')return success?'[data-pa=advance]':'[data-pa=jar]';
  if(action==='jar')return `[data-colour="${btn.dataset.colour}"]`;
  return '[data-pa=jar]';
 };
}
function poster(box,api){
 const bank=['bag','ruler','pen','book','pencil case','pencil'], placed=[[],[]];
 let selected='',hint='',feedback='',last='';
 function panel(g){
  const name=g?'Secondary':'Primary';
  return `<section class="pa-half"><h4>${name} colours</h4><div class="pa-spaces">${[0,1,2].map(i=>{
   const item=placed[g][i];
   return item?textButton('label',picture(item)+`<span>${objects[item][0]}<br>${item}</span>`,'pa-stuck',`data-item="${item}" aria-label="Hear ${objects[item][0]} ${item}"`):textButton('stick',api.icon('plus'),'pa-space',`data-group="${g}" aria-label="Place in ${name} colours"`);
  }).join('')}</div></section>`;
 }
 function render(){
  const count=placed.flat().length,finished=count===6;
  box.innerHTML=`<div class="pa-line"><h3>Colours at school</h3>${tag(count,6)}</div>
  ${live(hint||(finished?'Tap a picture and read its label aloud.':selected?`Where does the ${selected} go? Tap + to place it.`:'Choose a picture. Put it in the right colour group.'),feedback)}
  ${finished?'':`<div class="pa-bank">${bank.map(item=>textButton('select',picture(item)+`<span>${item}</span>`,'pa-tile',`data-item="${item}" aria-pressed="${item===selected}" ${placed.flat().includes(item)?'disabled':''}`)).join('')}</div>`}
  <div class="pa-poster">${panel(0)}${panel(1)}</div>
  <div class="pa-line">${last?textButton('hear',api.icon('volume-2')+sentence(last),'pa-blue'):''}${finished?textButton('finish',api.icon('check')+'I read the labels!','pa-main'):''}</div>`;
 }
 render();
 return (action,btn)=>{
  hint='';feedback='';
  const item=btn.dataset.item;
  if(action==='select'){
   selected=item;last='';api.speak(item);
  }else if(action==='stick'){
   const g=Number(btn.dataset.group);
   if(!selected){hint='Choose a picture first.';feedback='pa-try';}
   else if((g?secondary:primary).includes(objects[selected][0])){
    placed[g].push(selected);last=selected;selected='';api.fx('yes');
    hint=placed.flat().length===6?'Show a friend. Tap each picture and say its label.':'Well done! Choose another picture.';
    feedback='pa-ok';api.speak(sentence(last));
   }else{
    api.fx('no');feedback='pa-try';hint=`${cap(objects[selected][0])} is a ${g?'primary':'secondary'} colour. Try the other group.`;
   }
  }else if(action==='label')return api.speak(sentence(item));
  else if(action==='hear')return api.speak(sentence(last));
  else if(action==='finish'&&placed.flat().length===6)return api.done();
  render();
  if(action==='select')return `[data-item="${item}"]`;
  return feedback==='pa-try'&&selected?`[data-group="${1-Number(btn.dataset.group)}"]`:'[data-pa=select]:enabled, [data-pa=label]';
 };
}
function count(box,api){
 let round=0,visible=true,correct=false,tried=new Set();
 function render(){
  const [question,choices,solution,model]=memory[round];
  box.innerHTML=`<div class="pa-line"><h3>${visible?'Look, count and remember':question}</h3>${tag(round+1,memory.length)}
    ${visible?'':textButton('hear',api.icon('volume-2')+'Listen','pa-blue')}</div>
   ${visible?`<div class="pa-memory">${grid.map(item=>textButton('object',picture(item),'',`data-item="${item}"`)).join('')}</div>
   ${live('Tap a school thing to hear its colour.')}
   <div class="pa-line">${textButton('hide',api.icon('eye-off')+'Hide the pictures','pa-main')}</div>`:
   `<div class="pa-answers">${choices.map(c=>textButton('choose',(paints[c]?dot(c):'')+c+(correct&&c===solution?api.icon('check'):''),correct&&c===solution?'pa-right':'',`data-choice="${c}" ${correct||tried.has(c)?'disabled':''}`)).join('')}</div>
   ${live(correct?model:tried.size?'Have another go. You can look again.':'Think of the pictures. Choose one answer.',correct?'pa-ok':tried.size?'pa-try':'')}
   <div class="pa-line">${correct?textButton('advance',(round===memory.length-1?'Finish':'Next question')+api.icon(round===memory.length-1?'check':'chevron-right'),'pa-main'):textButton('peek',api.icon('eye')+'Look again')}</div>`}`;
 }
 render();
 return (action,btn)=>{
  const [q,,solution,model]=memory[round];
  if(action==='object')return api.speak(sentence(btn.dataset.item));
  if(action==='hear')return api.speak(correct?model:q);
  if(action==='hide'){visible=false;api.speak(q);}
  else if(action==='peek'){visible=true;api.fx('tap');}
  else if(action==='choose'){
   correct=btn.dataset.choice===solution;
   if(correct){api.fx('yes');api.speak(model);}
   else{tried.add(btn.dataset.choice);api.fx('no');}
  }else if(action==='advance'&&correct){
   if(++round===memory.length)return api.done();
   tried.clear();correct=false;api.speak(memory[round][0]);
  }else return;
  render();
  return visible?'[data-pa=hide]':correct?'[data-pa=advance]':'[data-pa=choose]:enabled';
 };
}
const pattern=`<svg viewBox="0 0 1050 660" aria-hidden="true" class="pa-guide" fill="none" stroke="#b8cada" stroke-width="6" stroke-dasharray="12 13" stroke-linejoin="round" stroke-linecap="round">
 <path d="M445 103C445 14 605 14 605 103M478 90C478 44 572 44 572 90M289 178C124 149 217 585 269 574M761 178C926 149 833 585 781 574"/>
 <path d="M268 331C268 149 330 84 525 84S782 149 782 331V526Q782 613 693 613H357Q268 613 268 526Z"/>
 <path d="M310 340C310 192 353 132 525 132S740 192 740 340M717 223L739 283L760 274L724 221Z"/>
 <rect x="338" y="335" width="374" height="221" rx="56"/>
 <path d="M341 414H709M651 414L644 467H671L663 414M525 165L543 208L591 212L555 245L566 290L525 265L484 290L495 245L459 212L507 208Z"/>
 </svg>`;
function compareColours(used,bag,words){
 const a=used.find(x=>primary.includes(x)),b=used.find(x=>secondary.includes(x));
 if(!bag)return a&&b?{ok:true,line:`I used ${a} and ${b}.`,help:'Show a friend. Say the sentence.'}:{help:!a&&!b?'Use one primary and one secondary colour.':`Add a ${a?'secondary':'primary'} colour.`};
 if(used.length<2)return {help:used.length?'Add one more colour.':'Draw your bag in two colours.'};
 if(words.some(c=>c&&!used.includes(c)))return {help:'Check the two colours in your drawing.'};
 if(words[0]&&words[0]===words[1])return {help:'Choose two different words.'};
 if(!words.every(Boolean))return {help:'Choose the colour words to finish the sentence.'};
 return {ok:true,line:`This is my bag. It is ${words[0]} and ${words[1]}.`,help:'Show a friend. Read your sentences aloud.'};
}
function draw(box,bag,api,signal){
 const colours=bag?[...six,'pink','black']:six;
 let current=bag?'green':'blue',size=bag?14:34,strokes=[],saved=[],active=null,pointer=null,words=['',''],state={};
 const swatches=list=>list.map(c=>textButton('colour',dot(c)+c,'pa-ink',`data-colour="${c}" aria-pressed="${current===c}"`)).join('');
 const blank=i=>`<select data-word="${i}" aria-label="${i?'Second':'First'} colour"><option value="">____</option>${colours.map(c=>`<option>${c}</option>`).join('')}</select>`;
 box.innerHTML=`<h3>${bag?'Draw and describe your bag':'Paint a picture'}</h3>
 ${live('')}
 <div class="pa-studio">
  <div class="pa-colours">${bag?`<div class="pa-inks pa-eight">${swatches(colours)}</div>`:`<h4>Primary colours</h4><div class="pa-inks">${swatches(primary)}</div><h4>Secondary colours</h4><div class="pa-inks">${swatches(secondary)}</div>`}</div>
  <div class="pa-paper">
   <div class="pa-page">${bag?pattern:''}<canvas width="1050" height="660" aria-label="${bag?'Draw a bag':'Draw a picture'}. Use a finger or a mouse, or press Space to start and stop drawing with the arrow keys." tabindex="0"></canvas><i class="pa-pen" hidden></i></div>
   <div class="pa-line pa-tools">
    ${[14,34].map(w=>textButton('size',`<i style="width:${w/2}px"></i>${w===14?'Thin':'Thick'}`,'',`aria-pressed="${size===w}" data-size="${w}"`)).join('')}
    ${textButton('undo',api.icon('undo-2')+'Undo')}
    ${textButton('clear',api.icon('eraser')+'Clear')}
    ${bag?textButton('guide',api.icon('eye')+'Guide','','aria-pressed="true"'):''}
   </div>
  </div>
  <div class="pa-say">
   <div class="pa-frame">${bag?`This is my bag.<br>It is ${blank(0)} and ${blank(1)}.`:'I used ___ and ___.'}</div>
   <div class="pa-line">${textButton('read',api.icon('volume-2')+'Listen','pa-blue')}${textButton('finish',api.icon('check')+'I said it!','pa-main')}</div>
  </div>
 </div>`;
 const $=q=>box.querySelector(q),canvas=$('canvas'),ctx=canvas.getContext('2d'),spot=$('.pa-pen');
 const all=q=>Array.from(box.querySelectorAll(q));
 let cursor=[525,330],keyboard=false;
 function used(){return [...new Set(strokes.map(s=>s.colour))];}
 function message(text,mode=''){
  $('.pa-msg').className='pa-msg '+mode;
  $('.pa-msg').textContent=text;
 }
 function update(){
  const list=used();
  if(bag&&list.length===2&&!list.includes(current))current=list[0];
  state=compareColours(list,bag,words);
  message(state.help,state.ok?'pa-ok':'');
  if(!bag)$('.pa-frame').textContent=state.line||`I used ${list.find(x=>primary.includes(x))||'___'} and ${list.find(x=>secondary.includes(x))||'___'}.`;
  all('[data-pa=colour]').forEach(btn=>{
   btn.setAttribute('aria-pressed',btn.dataset.colour===current);
   btn.classList.toggle('pa-used',list.includes(btn.dataset.colour));
  });
  all('[data-pa=size]').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.size)===size));
  $('[data-pa=undo]').disabled=!strokes.length&&!saved.length;
  $('[data-pa=clear]').disabled=!strokes.length;
  $('[data-pa=read]').disabled=!state.ok;
  $('[data-pa=finish]').disabled=!state.ok;
  spot.style.background=paints[current];
 }
 function line(s,p,q){
  ctx.lineWidth=s.width;ctx.strokeStyle=paints[s.colour];ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.stroke();
 }
 function point(s,p){
  ctx.fillStyle=paints[s.colour];ctx.beginPath();ctx.arc(...p,s.width/2,0,Math.PI*2);ctx.fill();
 }
 function repaint(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(const s of strokes){
   point(s,s.path[0]);
   for(let i=1;i<s.path.length;i++)line(s,s.path[i-1],s.path[i]);
  }
 }
 function begin(pos,id){
  if(active)return;
  active={colour:current,width:size,path:[pos]};pointer=id;
  point(active,pos);
 }
 function move(pos){
  if(!active)return;
  line(active,active.path.at(-1),pos);active.path.push(pos);
 }
 function end(){
  if(!active)return;
  strokes.push(active);active=null;pointer=null;
  update();
 }
 function coords(e){
  const r=canvas.getBoundingClientRect();
  return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height];
 }
 function showCursor(){
  spot.hidden=false;
  spot.style.left=cursor[0]/canvas.width*100+'%';
  spot.style.top=cursor[1]/canvas.height*100+'%';
  spot.style.width=size/canvas.width*100+'%';
  spot.classList.toggle('pa-touching',keyboard);
 }
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||active)return;
  e.preventDefault();spot.hidden=true;canvas.setPointerCapture(e.pointerId);
  begin(coords(e),e.pointerId);
 },{signal});
 canvas.addEventListener('pointermove',e=>{if(e.pointerId===pointer)move(coords(e));},{signal});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{
  if(e.pointerId!==pointer)return;
  if(type==='pointerup')move(coords(e));
  end();
 },{signal});
 canvas.addEventListener('focus',()=>{if(!active)showCursor();},{signal});
 canvas.addEventListener('blur',()=>{if(keyboard)end();keyboard=false;spot.hidden=true;},{signal});
 canvas.addEventListener('keydown',event=>{
  if(pointer!==null&&pointer!=='keys')return;
  const step=event.shiftKey?30:10;
  const moves={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]};
  if(event.code==='Space'){
   event.preventDefault();
   if(event.repeat)return;
   keyboard=!keyboard;
   if(keyboard)begin([...cursor],'keys');else end();
  }else if(moves[event.key]){
   event.preventDefault();
   cursor=cursor.map((v,i)=>Math.max(0,Math.min(v+moves[event.key][i],i?canvas.height:canvas.width)));
   if(keyboard)move([...cursor]);
  }else return;
  showCursor();
 },{signal});
 box.addEventListener('change',e=>{
  if(!e.target.matches('[data-word]'))return;
  words[Number(e.target.dataset.word)]=e.target.value;
  update();
  if(e.target.value)api.speak(e.target.value);
 },{signal});
 update();
 return (action,btn)=>{
  if(active)return;
  if(action==='colour'){
   const colour=btn.dataset.colour;
   if(bag&&used().length===2&&!used().includes(colour)){
    api.fx('no');message('Use two colours. Undo a colour or clear the bag to change it.','pa-try');return;
   }
   current=colour;api.speak(current);
  }else if(action==='size'){size=Number(btn.dataset.size);api.fx('tap');}
  else if(action==='undo'){
   if(strokes.length)strokes.pop();else{strokes=saved;saved=[];}
   repaint();api.fx('tap');
  }else if(action==='clear'){
   saved=strokes;strokes=[];repaint();api.fx('tap');
   words=['',''];all('[data-word]').forEach(el=>el.value='');
  }else if(action==='guide'){
   const guide=$('.pa-guide');
   guide.toggleAttribute('hidden');
   btn.setAttribute('aria-pressed',!guide.hasAttribute('hidden'));
   btn.innerHTML=api.icon(guide.hasAttribute('hidden')?'eye-off':'eye')+'Guide';
  }else if(action==='read'&&state.ok)return api.speak(state.line);
  else if(action==='finish'&&state.ok)return api.done();
  update();
 };
}
window.mountPalette=function(host,task,api){
 const life=new AbortController(),{signal}=life;
 host.innerHTML='<div class="pa"></div>';
 const box=host.querySelector('.pa');
 const kind=task.kind;
 const handle=kind==='poster'?poster(box,api):kind==='count'?count(box,api):kind==='mix'||kind==='tint'?mixer(box,kind==='tint',api):draw(box,kind==='drawBag',api,signal);
 box.addEventListener('click',e=>{
  const btn=e.target.closest('[data-pa]');
  if(!btn||btn.disabled)return;
  const focus=handle(btn.dataset.pa,btn);
  if(typeof focus==='string'&&e.detail===0&&!signal.aborted)box.querySelector(focus)?.focus({preventScroll:true});
 },{signal});
 return ()=>life.abort();
};
})();

