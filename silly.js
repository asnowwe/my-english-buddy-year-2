/* Page 56, guided imagination, art, a short description and a guessing game. */
const sillyPlan=(()=>{
 const toys=['kite','doll','monster','plane','computer game','train','car','ball','bike','go-kart'];
 const options=[5,0,6,3,7,1,8,9];
 const names=['Pop','Dot','Zip'];
 const cues=['Close your eyes. Imagine a big sandwich.','Put a toy train on the bread.','Add a kite and a red car.','Open your eyes and draw your silly sandwich.'];
 const talk=['What’s in your sandwich?','I’ve got a train and a kite.','Have you got a car?','Yes, I have.','Have you got a plane?','No, I haven’t.'];
 const shop=[
  {name:'Pop',extra:6,reply:[1,3,5]},
  {name:'Dot',extra:3,reply:[1,5,3]},
  {name:'Zip',extra:7,reply:[1,5,5]}
 ];
 const order=[1,2,0];
 const clues=[
  {q:'What is big?',pics:['food-apple','food-sandwich','food-milk'],labels:['apple','sandwich','milk'],right:[1]},
  {q:'Which toy goes on the bread first?',pics:['t5','t3','t8'],labels:['train','plane','bike'],right:[0]},
  {q:'Which TWO toys come next?',pics:['t7','t0','t1','t6'],labels:['ball','kite','doll','car'],right:[1,3]},
  {q:'What do you do next?',pics:[],labels:['Pack a bag','Draw a picture','Read a book'],right:[1]}
 ];
 return {toys,options,names,cues,talk,shop,order,clues};
})();
const sillyPage=(()=>{
 const {toys,options,names,cues,talk,shop,order,clues}=sillyPlan;
 const task=(mode,title,skill,icon,extras)=>({page:56,kind:'silly',mode,title,skill,icon,toys,options,names,...extras});
 return {page:56,title:'A silly sandwich',skills:'LSRW',
   focus:'Imagine a monster’s sandwich. Draw three pretend toys inside it. Describe the picture and use clues to guess a monster.',
   tip:'These are pictures only. Say the four clues slowly with a pause after each. Pupils can invent their own version in Activity 2. Keep the tab open to use the drawing in Activity 3. In pairs, cover the last toy on each card and ask about a car and a plane.',
   tasks:[task('imagine','Listen & imagine','LS','headphones',{audio:cues,clues}),task('draw','Draw & colour','LS','brush',{audio:cues}),
    task('tell','Write & tell','WS','pencil-line',{audio:[talk[0]]}),task('guess','Ask & guess','LS','users-round',{audio:talk,shop,order})]
 };
})();

// The drawing stays in the active tab. It is never sent or saved to a server.
let sillyPicture=null;
function mountSilly(host,t,api){
 'use strict';
 const {icon,fx,done,speak}=api;
 const {toys,options,names,cues,talk,shop,order,clues}=sillyPlan;
 const zone=document.createElement('section');zone.className='sy-unit';host.replaceChildren(zone);
 const $=s=>zone.querySelector(s),all=s=>[...zone.querySelectorAll(s)];
 const button=(key,label,cl='',attr='')=>'<button type="button" data-sy="'+key+'" class="btn '+cl+'" '+attr+'>'+label+'</button>';
 const bind=(k,fn)=>{const el=$('[data-sy="'+k+'"]');if(el)el.onclick=fn};
 const row=s=>'<div class="sy-row">'+s+'</div>';
 const img=(key,alt='')=>'<img src="art/'+(Number.isInteger(key)?'t'+key:key)+'.webp" alt="'+alt+'" draggable="false">';
 const status='<p class="sy-note" role="status"></p>';
 const say=(text,wrong=false)=>{const el=$('.sy-note');el.textContent=text;el.className='sy-note '+(wrong?'sy-no':'sy-yes')};
 const title=(a,b)=>'<h2>'+a+'</h2><p class="subtle">'+b+'</p>';
 const count=(k,n)=>'<span class="kicker">'+(k+1)+' of '+n+'</span>';
 const hear=button('hear',icon('volume-2')+'Listen','lilac'),help=button('help',icon('lightbulb')+'Hint','white');
 const next=last=>button('next',(last?'Finish':'Next')+icon('chevron-right'));
 if(t.mode==='imagine'){
  let step=0;
  function present(){
   const {q,pics,labels,right}=clues[step],correct=new Set();
   zone.innerHTML=title('Listen and imagine.','Close your eyes if you like. Listen, then open your eyes and choose.')+
    '<div class="sy-quiz">'+count(step,4)+'<h3>'+q+'</h3>'+row(hear+button('words',icon('eye')+'Show words','white'))+
    '<div class="sy-cards">'+labels.map((a,i)=>'<button type="button" data-choice="'+i+'">'+(pics[i]?img(pics[i]):'')+'<span>'+a+'</span></button>').join('')+
    '</div>'+status+'<div class="sy-after"></div></div>';
   bind('words',()=>say(cues[step]));bind('hear',()=>speak(cues[step]));
   all('[data-choice]').forEach(b=>b.onclick=()=>{
    const n=+b.dataset.choice;
    if(!right.includes(n)){fx('no');say('Listen again. Try a different answer.',true);speak(cues[step]);return}
    fx('yes');correct.add(n);b.classList.add('sy-checked');b.disabled=true;
    if(correct.size!==right.length){say('That’s one! Choose one more toy.');return}
    all('[data-choice]').forEach(a=>a.disabled=true);
    say(cues[step]);$('.sy-after').innerHTML=row(next(step===3));
    bind('next',()=>++step===4?done():present());
   });
   speak(cues[step]);
  }
  present();return;
 }
 function sandwich(picks,edit=false,saved=''){
  return '<div class="sy-paper">'+
   '<div class="sy-bread sy-top" aria-hidden="true"></div><div class="sy-filling" aria-hidden="true"></div>'+
   '<div class="sy-bread sy-bottom" aria-hidden="true"></div><div class="sy-inside">'+[0,1,2].map(i=>'<div>'+(picks[i]!=null?img(picks[i],toys[picks[i]]):'<b>'+(i+1)+'</b>')+'</div>').join('')+'</div>'+
   (edit?'<canvas width="900" height="550" tabindex="0" aria-label="Draw on the sandwich. Press Space to start or stop your brush and move with arrow keys."></canvas><span class="sy-cursor" hidden></span>':saved?'<img class="sy-ink" src="'+saved+'" alt="Your drawing">':'')+'</div>';
 }
 if(t.mode==='draw'){
  const palette={red:'#ec4749',orange:'#ef9029',yellow:'#ffce39',green:'#22a96c',blue:'#3487ef',pink:'#ec599f',purple:'#8b58c8',brown:'#974d24',black:'#263b54'};
  let name=sillyPicture?.name||'Pop',picks=sillyPicture?.picks.slice()||[],strokes=sillyPicture?.strokes.slice()||[],pen='blue',width=12,rub=false,stroke=null,clue=0;
  zone.innerHTML=title('Make a silly sandwich.','Pick three toy stickers. Add your own drawing. Choose a monster’s name and show a friend.')+
   '<div class="sy-layout"><div class="sy-pad"><div class="sy-paints">'+Object.entries(palette).map(([k,v])=>'<button type="button" data-ink="'+k+'" title="'+k+'" aria-label="'+k+' paint" style="background:'+v+'">'+icon('check')+'</button>').join('')+'</div>'+
    sandwich(picks,true)+row(button('brush',icon('brush')+'Thick','white')+button('rub',icon('eraser')+'Rub out','white')+button('undo',icon('undo-2')+'Undo','white'))+'</div>'+
    '<div class="sy-panel"><div class="sy-name">'+img(2)+'<h3>Hi, I’m <select aria-label="Monster name">'+names.map(a=>'<option>'+a+'</option>').join('')+'</select>.</h3></div>'+
    '<div class="sy-toys">'+options.map(i=>'<button type="button" data-toy="'+i+'">'+img(i)+'<span>'+toys[i]+'</span></button>').join('')+'</div>'+
    status+row(button('clue',icon('volume-2')+'Clue 1','lilac')+button('save',icon('check')+'Done'))+'</div></div>';
  const canvas=$('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true}),cursor=$('.sy-cursor');
  const at=[450,275];
  $('select').value=name;$('select').onchange=e=>{name=e.target.value};
  function refresh(){
   all('[data-toy]').forEach(b=>b.setAttribute('aria-pressed',String(picks.includes(+b.dataset.toy))));
   all('[data-ink]').forEach(b=>b.setAttribute('aria-pressed',String(!rub&&b.dataset.ink===pen)));
   $('[data-sy=brush]').setAttribute('aria-pressed',String(width===32&&!rub));
   $('[data-sy=rub]').setAttribute('aria-pressed',String(rub));
   $('[data-sy=undo]').disabled=!strokes.length;
   const pixels=ctx.getImageData(0,0,900,550).data;
   let marks=0;
   for(let i=3;i<pixels.length&&marks<60;i+=16)if(pixels[i]>100)marks++;
   $('[data-sy=save]').disabled=picks.length!==3||marks<60;
   say(picks.length<3?'Choose '+(3-picks.length)+' more. Tap again to remove a toy.':marks<60?'Draw a silly face or a pattern with your brush.':'Your picture is ready! Name the three toys.');
  }
  function line(s,a,b){
   ctx.globalCompositeOperation=s.rub?'destination-out':'source-over';ctx.strokeStyle=palette[s.pen];ctx.lineCap='round';ctx.lineWidth=s.width;
   ctx.beginPath();ctx.moveTo(a[0]-.1,a[1]);ctx.lineTo(...b);ctx.stroke();
  }
  function redraw(){
   ctx.clearRect(0,0,900,550);
   for(const s of strokes)s.path.forEach((b,i)=>line(s,s.path[i-1]||b,b));
   refresh();
  }
  function begin(pt,id){stroke={pen,rub,width,id,path:[pt]};line(stroke,pt,pt)}
  function move(pt){line(stroke,stroke.path[stroke.path.length-1],pt);stroke.path.push(pt)}
  function end(){if(!stroke)return;strokes.push(stroke);stroke=null;refresh()}
  const point=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*900/r.width,(e.clientY-r.top)*550/r.height]};
  canvas.onpointerdown=e=>{if(stroke||e.button!==0)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);cursor.hidden=true;begin(point(e),e.pointerId)};
  canvas.onpointermove=e=>{if(stroke&&stroke.id===e.pointerId)move(point(e))};
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(stroke&&stroke.id===e.pointerId)end()};
  const aim=()=>{cursor.hidden=false;cursor.style.left=at[0]/9+'%';cursor.style.top=at[1]/5.5+'%'};
  canvas.onfocus=aim;canvas.onblur=()=>{if(stroke?.id==='keys')end();cursor.hidden=true};
  canvas.onkeydown=e=>{
   if(stroke&&stroke.id!=='keys')return;
   const n=e.shiftKey?30:10,delta={ArrowUp:[0,-n],ArrowDown:[0,n],ArrowLeft:[-n,0],ArrowRight:[n,0]}[e.key];
   if(delta){e.preventDefault();at[0]=Math.max(5,Math.min(895,at[0]+delta[0]));at[1]=Math.max(5,Math.min(545,at[1]+delta[1]));if(stroke)move(at.slice());aim()}
   if(e.code==='Space'){e.preventDefault();if(e.repeat)return;if(stroke)end();else begin(at.slice(),'keys')}
  };
  all('[data-toy]').forEach(b=>b.onclick=()=>{
   const v=+b.dataset.toy;
   if(picks.includes(v))picks=picks.filter(a=>a!==v);
   else if(picks.length===3){say('Tap a chosen toy to take it out first.',true);return}
   else {picks.push(v);speak(toys[v])}
   $('.sy-inside').innerHTML=[0,1,2].map(i=>'<div>'+(picks[i]!=null?img(picks[i],toys[picks[i]]):'<b>'+(i+1)+'</b>')+'</div>').join('');
   refresh();
  });
  all('[data-ink]').forEach(b=>b.onclick=()=>{pen=b.dataset.ink;rub=false;refresh()});
  bind('brush',()=>{rub=false;width=width===12?32:12;refresh()});
  bind('rub',()=>{rub=!rub;refresh()});
  bind('undo',()=>{strokes.pop();redraw()});
  bind('clue',()=>{speak(cues[clue]);say(cues[clue]);clue=(clue+1)%4;$('[data-sy=clue]').innerHTML=icon('volume-2')+'Clue '+(clue+1)});
  bind('save',()=>{sillyPicture={name,picks:picks.slice(),strokes:strokes.slice(),ink:canvas.toDataURL('image/png')};done()});
  redraw();return;
 }
 if(t.mode==='tell'){
  const model=sillyPicture||{name:'Pop',picks:[5,0,6],ink:''};
  const words=[model.name,'monster','sandwich',...model.picks.map(n=>toys[n])];
  let step=0;
  function write(){
   const w=words[step],figs=[2,2,'food-sandwich',...model.picks];
   const gap=(i)=>i===step?'<span class="sy-gap">___</span>':i<step?'<b>'+words[i]+'</b>':'___';
   zone.innerHTML=title('Write and tell.',sillyPicture?'Use the picture you made. Copy the missing word.':'Use Pop’s picture. Copy the missing word. You can make your own picture in Draw & colour.')+
    '<div class="sy-layout"><div class="sy-pad">'+sandwich(model.picks,false,model.ink)+'<div class="sy-story">Hi, I’m '+gap(0)+'. I’m a '+gap(1)+'. Here’s my '+gap(2)+'. I’ve got a '+gap(3)+', a '+gap(4)+' and a '+gap(5)+' in it.</div></div>'+
    '<div class="sy-panel">'+(step===6?'<h3>Read your story to a friend.</h3>'+row(hear+button('finish',icon('check')+'I read it!')):
    count(step,6)+'<div class="sy-copy">'+img(figs[step])+'<h3>'+w+'</h3></div><form autocomplete="off"><label for="sy-word">Write the missing word.</label><input id="sy-word" type="text" spellcheck="false" maxlength="20" autocapitalize="none">'+
    row((step?hear:'')+help+'<button type="submit" class="btn">'+icon('check')+'Check</button>')+'</form>'+status+'<div class="sy-after"></div>')+'</div></div>';
   if(step===6){bind('hear',()=>speak(talk[0]));bind('finish',done);speak(talk[0]);return}
   const field=$('input');
   bind('hear',()=>speak(w));
   bind('help',()=>{const letters=field.value.trim();const s=w.startsWith(letters)?letters:'';field.value=w.slice(0,Math.min(s.length+1,w.length-1));field.focus();say('Copy “'+w+'”.')});
   $('form').onsubmit=e=>{
    e.preventDefault();
    if(field.value.trim().replaceAll('–','-')!==w){fx('no');say(step===0?'Start the name with a capital letter.':'Look again. Copy “'+w+'”.',true);field.focus();return}
    fx('yes');step++;write();
   };
  }
  write();return;
 }
 let round=0;
 function game(){
  const character=shop[order[round]],seen=new Set();
  zone.innerHTML=title('Guess the monster.','Tap each question. Listen to the answer. Which sandwich matches all three clues?')+
    '<div class="sy-game">'+count(round,3)+'<div class="sy-talk">'+character.reply.map((answer,j)=>'<button type="button" data-ask="'+j+'">'+icon('volume-2')+'<span>'+talk[j*2]+'</span><b>?</b></button>').join('')+'</div>'+
    '<div class="sy-guesses">'+shop.map((monster,k)=>'<button type="button" data-pick="'+k+'" disabled><span>'+monster.name+'</span><div>'+[5,0,monster.extra].map(id=>img(id,toys[id])).join('')+'</div></button>').join('')+
    '</div>'+status+'<div class="sy-after"></div></div>';
  all('[data-ask]').forEach(b=>b.onclick=()=>{
   const n=+b.dataset.ask,answer=talk[character.reply[n]];
   seen.add(n);b.querySelector('b').textContent=answer;
   speak(talk[n*2],()=>{if(b.isConnected)speak(answer)});
   if(seen.size===3&&!$('.sy-after').innerHTML){all('[data-pick]').forEach(a=>a.disabled=false);say('Choose a monster.')};
  });
  all('[data-pick]').forEach(b=>b.onclick=()=>{
   if(+b.dataset.pick!==order[round]){fx('no');say('Check the car and the plane. Try again.',true);return}
   fx('yes');all('[data-pick]').forEach(a=>a.disabled=true);
   b.classList.add('sy-checked');say('It’s '+character.name+'! Ask a friend the same questions.');
   $('.sy-after').innerHTML=row(next(round===2));bind('next',()=>++round===3?done():game());
  });
 }
 game();
}

