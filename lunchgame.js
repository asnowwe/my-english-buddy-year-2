/* Unit 4 • The lunchbox game. Food IDs and coordinates are shared with printgame.py. */
const lunchBoxData=(()=>{
 const groups=['Fruit','Vegetable','Sandwich','Drink'];
 const foods=[
 ['banana',0,'a'],['apple',0,'an'],['coconuts',0,'some'],['pineapples',0,'some'],
 ['carrots',1,'some'],['peas',1,'some'],['broccoli',1,'some'],['onions',1,'some'],
 ['milk',3,'some'],['juice',3,'some'],['sandwich',2,'a'],['cheese-sandwich',2,'a']
 ].map(([key,group,amount],id)=>{
   const name=key.replace('-',' ');
   return {id,key,name,group,amount,line:'I’ve got '+amount+' '+name+'.'};
 });
 // First die across, second die down. A dash means there is nothing to pack.
 const grid=[
  [1,5,11,8,-1,2],
  [9,-1,3,6,10,4],
  [7,0,8,11,5,-1],
  [10,9,-1,1,4,8],
  [-1,11,6,9,2,0],
  [3,7,10,-1,8,11]
 ];
 const practice=[[1,1],[3,6],[2,4],[4,2],[6,3],[5,5]];
 const order=[1,5,8,11,2,7,0,9,6,3,10,4];
 const item=([x,y])=>foods[grid[y-1][x-1]];
 const lines={empty:'No food. Roll again.',ask:'What have you got?',roll:'Roll the dice.'};
 const roll=(packed,help=false,random=Math.random)=>{
  if(!help)return [1+Math.floor(random()*6),1+Math.floor(random()*6)];
  const cells=[];
  grid.forEach((row,j)=>row.forEach((id,i)=>{
    if(id>=0&&packed[foods[id].group]==null)cells.push([i+1,j+1]);
  }));
  return cells[Math.floor(random()*cells.length)];
 };
 return {groups,foods,grid,practice,order,item,lines,roll};
})();
const lunchGamePage=(()=>{
 const {groups,foods,grid,practice,order,item,lines}=lunchBoxData;
 const words=foods.map(f=>f.line);
 const task=(mode,title,skill,icon,extra={})=>({page:57,kind:'lunchGame',mode,title,skill,icon,foods,groups,...extra});
 return {
   page:57,title:'The lunchbox game',skills:'LSRW',
   focus:'Follow two dice across and down a food grid. Fill four spaces in a lunchbox, then talk about the food you have got.',
   tip:'Use this practice board for both the screen and the handouts. Model the purple number across the top, then the green number down the side. Partners can share one lunchbox. A Lucky roll finds a group still needed. Say “an apple”, “a sandwich” and “some peas”.',
   tasks:[
    task('sort','Sort & say','LS','headphones',{order,audio:order.map(i=>foods[i].line)}),
    task('find','Find the square','RS','grid-2x2',{grid,practice,audio:practice.map(p=>item(p)?.line||lines.empty)}),
    task('play','Roll & pack','LS','gamepad-2',{grid,audio:[lines.roll,lines.empty,...words]}),
    task('write','My lunchbox','WS','pencil',{audio:[lines.ask,...words]})
   ]
 };
})();

function mountLunchGame(host,t,api){
 'use strict';
 const {groups,foods,grid,practice,order,item,lines,roll}=lunchBoxData;
 const {fx,speak,done,icon}=api;
 const zone=document.createElement('section');
 zone.className='lb-unit';
 host.replaceChildren(zone);
 const $=s=>zone.querySelector(s);
 const all=s=>[...zone.querySelectorAll(s)];
 const btn=(key,text,cls='',attr='')=>'<button type="button" data-lb="'+key+'" class="btn '+cls+'" '+attr+'>'+text+'</button>';
 const bind=(key,fn)=>{const b=$('[data-lb="'+key+'"]');if(b)b.onclick=fn};
 const row=inner=>'<div class="lb-row">'+inner+'</div>';
 const step=(a,b)=>'<span class="kicker">'+a+' of '+b+'</span>';
 const pic=(f,alt='')=>'<img src="art/food-'+f.key+'.webp" draggable="false" alt="'+alt+'">';
 const listen=(s='Listen')=>btn('listen',icon('volume-2')+s,'lilac');
 const note='<p class="lb-note" aria-live="polite"></p>';
 const say=(str,err=false)=>{const p=$('.lb-note');p.textContent=str;p.className='lb-note '+(err?'lb-retry':'lb-right')};
 const intro=(title,help)=>'<h2>'+title+'</h2><p class="subtle">'+help+'</p>';
 const next=last=>btn('next',(last?'Finish':'Next')+icon('chevron-right'));
 const packed=[null,null,null,null];
 const score=()=>packed.filter(f=>f!=null).length;
 function tray(interactive=false,counts=null,focus=-1){
  return '<div class="lb-tray">'+groups.map((g,k)=>{
   const f=packed[k];
   const tag=interactive?'button':'div';
   return '<'+tag+(interactive?' type="button" data-bin="'+k+'" aria-label="'+g+(f?', '+f.name:'')+'"':'')+' class="lb-bin lb-g'+k+(focus===k?' lb-mark':'')+'"><span>'+g+'</span>'+
    (f?pic(f,f.name):'<b aria-hidden="true">'+icon('plus')+'</b>')+
    (counts?'<small>'+counts[k]+' / '+foods.filter(f=>f.group===k).length+'</small>':f?'<small>'+f.name+'</small>':'')+'</'+tag+'>';
  }).join('')+'</div>';
 }
 const chooseBin=(f,yes)=>{
  all('[data-bin]').forEach(b=>b.onclick=()=>{
   if(+b.dataset.bin!==f.group){
    fx('no');b.classList.add('lb-miss');
    say('Try again. Look for “'+groups[f.group]+'”.',true);return;
   }
   yes();
  });
 };
 if(t.mode==='sort'){
  const counts=[0,0,0,0];
  let index=0;
  function draw(solved=false){
   const food=foods[order[index]];
   zone.innerHTML=intro('Which group does it belong to?','Listen and repeat. Tap a lunchbox space to sort the food.')+
    '<div class="lb-sort"><div class="lb-panel">'+step(index+1,order.length)+
    '<div class="lb-food">'+pic(food,food.name)+'</div><h3>'+food.name+'</h3>'+row(listen()+(solved?next(index===order.length-1):''))+note+
    '</div>'+tray(!solved,counts,solved?food.group:-1)+'</div>';
   bind('listen',()=>speak(food.line));
   if(solved){
    say(food.line+' Say it with me.');
    bind('next',()=>++index===order.length?done():draw());
   }else{
    speak(food.line);
    chooseBin(food,()=>{
      fx('yes');packed[food.group]=food;counts[food.group]++;draw(true);speak(food.line);
    });
   }
  }
  draw();return;
 }
 if(t.mode==='write'){
  let group=0,food=null,article='',checked=false;
  function page(){
   const words=foods.filter(f=>f.group===group);
   zone.innerHTML=intro('Make your own lunchbox.','Pick a food. Choose a, an or some. Copy the food word and read the sentence.')+
    '<div class="lb-write"><div class="lb-panel">'+step(group+1,4)+'<h3>'+groups[group]+'</h3><div class="lb-options">'+
    words.map(f=>'<button type="button" data-choice="'+f.id+'" aria-pressed="false">'+pic(f)+'<span>'+f.name+'</span></button>').join('')+
    '</div><div class="lb-entry"><p class="subtle">Pick one picture.</p></div></div>'+tray(false,null,group)+'</div>';
   all('[data-choice]').forEach(b=>b.onclick=()=>{
    if(checked)return;
    all('[data-choice]').forEach(a=>a.setAttribute('aria-pressed',String(a===b)));
    food=foods[+b.dataset.choice];article='';fx('tap');
    $('.lb-entry').innerHTML='<form autocomplete="off"><div class="lb-stem">I’ve got '+['a','an','some'].map(s=>'<button type="button" data-article="'+s+'" aria-pressed="false">'+s+'</button>').join('')+'</div>'+
      '<div class="lb-spell"><input type="text" spellcheck="false" autocapitalize="none" maxlength="22" aria-label="Copy the food word" placeholder="'+food.name.replace(/[a-z]/g,'_')+'"><b>.</b></div>'+
      row(listen()+btn('hint',icon('lightbulb')+'Hint','white')+'<button class="btn" type="submit">'+icon('check')+'Check</button>')+note+'</form>';
    const input=$('input');
    all('[data-article]').forEach(a=>a.onclick=()=>{
     article=a.dataset.article;
     all('[data-article]').forEach(o=>o.setAttribute('aria-pressed',String(o===a)));
     input.focus();
    });
    bind('listen',()=>speak(food.line));
    bind('hint',()=>{speak(food.line);say('Say “'+food.line+'” Now copy '+food.name+'.')});
    $('form').onsubmit=e=>{
     e.preventDefault();
     if(checked)return;
     if(article!==food.amount){fx('no');say('Choose “'+food.amount+'” before '+food.name+'.',true);return}
     if(input.value.trim().toLowerCase().replace(/\s+/g,' ')!==food.name){
      fx('no');say('Look at the picture. Copy “'+food.name+'”.',true);input.focus();return;
     }
     checked=true;fx('yes');speak(food.line);packed[group]=food;
     $('.lb-tray').outerHTML=tray(false,null,group);
     all('[data-choice]').forEach(o=>o.disabled=true);
     $('.lb-entry').innerHTML='<h3>'+food.line+'</h3>'+row(listen()+btn('next',(group===3?'Show my lunch':'Next')+icon('chevron-right')));
     bind('listen',()=>speak(food.line));
     bind('next',()=>{checked=false;group++;if(group===4)summary();else page()});
    };
   });
  }
  page();return;
 }
 function summary(){
  zone.innerHTML=intro('What have you got?','Tap each sentence and say it aloud. Show your lunchbox to a friend.')+
   '<div class="lb-final">'+tray()+'<div class="lb-panel"><div class="lb-lines">'+packed.map((f,i)=>'<button type="button" data-line="'+i+'">'+icon('volume-2')+'<span>'+f.line+'</span></button>').join('')+'</div>'+row(btn('finish',icon('check')+'I said it!'))+'</div></div>';
  all('[data-line]').forEach(b=>b.onclick=()=>{speak(packed[+b.dataset.line].line);b.classList.add('lb-read')});
  bind('finish',done);speak(lines.ask);
 }
 const play=t.mode==='play';
 const pips=['','4','08','048','0268','02468','023568'];
 function die(n,axis){
  const across=axis===0;
  const label=across?'Across':'Down';
  return '<div class="lb-dice lb-'+(across?'x':'y')+'" aria-label="'+label+' '+(n||'')+'"><span>'+(across?'→ ':'↓ ')+label+'</span><div class="lb-cube" aria-hidden="true">'+(n?
    Array.from({length:9},(_,i)=>'<i class="'+(pips[n].includes(String(i))?'lb-pip':'')+'"></i>').join(''):'<b>?</b>')+'</div><strong>'+(n||'–')+'</strong></div>';
 }
 let index=0,cursor=play?null:practice[0],phase=play?'start':'locate',turn=0,pair=false,misses=0,helped=false;
 function gridHTML(){
  let html='<div class="lb-grid" role="group" aria-label="Lunchbox board"><span class="lb-top" aria-hidden="true">'+icon('grid-2x2')+'</span>';
  const [x,y]=cursor||[0,0];
  const edge=(k,selected,axis)=>'<span class="lb-axis lb-'+axis+(k===selected?' lb-lit':'')+'">'+k+'</span>';
  for(let j=1;j<=6;j++)html+=edge(j,x,'x');
  grid.forEach((r,i)=>{
   html+=edge(i+1,y,'y');
   r.forEach((id,j)=>{
    const f=foods[id];
    const isX=j+1===x,isY=i+1===y,tag=phase==='locate'?'button':'div';
    html+='<'+tag+(tag==='button'?' type="button"':' role="img"')+' data-cell="'+(j+1)+'-'+(i+1)+'" aria-label="Across '+(j+1)+', down '+(i+1)+', '+(f?f.name:'no food')+'" class="lb-cell'+(f?'':' lb-none')+(isX?' lb-column':'')+(isY?' lb-horizontal':'')+(phase!=='locate'&&isX&&isY?' lb-hit':'')+'">'+
     (f?pic(f):icon('x'))+'</'+tag+'>';
   });
  });
  return html+'</div>';
 }
 function redraw(){
  const [x,y]=cursor||[];
  const f=cursor?item(cursor):null;
  const full=score()===4;
  const picking=phase==='pack',located=phase==='locate';
  const last=!play&&index===practice.length-1;
  const help=play?'Roll two dice. Find the square. Pack one food from each group.':'Follow the purple number across the top. Find the green number down the side. Tap where they meet.';
  const cap=play?(pair?'Player '+(turn%2===1||!turn?'1':'2')+'  •  ':'')+(turn?'Roll '+turn+'  •  ':'')+score()+' of 4 packed':(index+1)+' of 6';
  let action='',cue='';
  const choose=phase==='start'||phase==='again';
  if(choose){
   action=row(btn('roll',icon('rotate-cw')+(misses>=2?'Lucky roll':'Roll dice'))+(misses<2?btn('lucky',icon('sparkles')+'Lucky roll','white'):''));
   if(phase==='start'){
    cue='<div class="lb-players">'+['Solo','With a friend'].map((s,i)=>'<button type="button" data-pair="'+i+'" aria-pressed="'+(!!i===pair)+'">'+icon(i?'users-round':'user-round')+s+'</button>').join('')+'</div><p class="subtle">'+(pair?'Take turns. Fill one lunchbox together.':'Choose a Lucky roll to get a group you need.')+'</p>';
   }else cue='<h3>'+(f?'Already packed!':'No food. Roll again.')+'</h3><p class="subtle">'+(misses>=2?'Your next roll will find a group you need.':f?f.line:'The cross means no food.')+'</p>';
  }else if(located){
   cue='<h3>Tap the square.</h3><p class="subtle">'+(helped?'Lucky roll! ':'')+'Across '+x+', down '+y+'.</p>';
   action=row(btn('hint',icon('lightbulb')+'Hint','white'));
  }else if(picking){
   cue='<h3>'+f.line+'</h3><p class="subtle">Tap its group in the lunchbox.</p>';action=row(listen());
  }else if(!play){
   cue='<h3>'+(f?f.line:lines.empty)+'</h3><p class="subtle">Say it aloud.</p>';action=row(listen()+next(last));
  }else{
   cue='<h3>'+(full?'Lunch is ready!':f.line)+'</h3><p class="subtle">'+(full?'You filled all four spaces.':'Nice work! Say the sentence aloud.')+'</p>';
   action=row(listen()+(full?btn('show',icon('trophy')+'Show my lunch'):btn('roll',icon('rotate-cw')+'Roll dice')+btn('lucky',icon('sparkles')+'Lucky roll','white')));
  }
  zone.innerHTML=intro(play?'Roll and pack your lunchbox.':'Find the square.',help)+
   '<div class="lb-layout"><div class="lb-map">'+gridHTML()+'<p class="lb-key">'+icon('x')+' No food</p></div>'+
   '<div class="lb-head"><span class="kicker">'+cap+'</span><div class="lb-dicebar">'+die(x,0)+die(y,1)+'</div></div>'+
   '<div class="lb-controls">'+cue+action+note+(play?tray(picking,null,phase==='won'?f.group:-1):'')+'</div></div>';
  const target=cursor?x+'-'+y:'';
  function hint(){
   const b=$('[data-cell="'+target+'"]');if(b)b.classList.add('lb-hint');
   say('Look for the gold ring.');
  }
  function start(special){
   helped=special||misses>=2;
   cursor=roll(packed,helped);
   turn++;phase='locate';fx('tap');redraw();
   $('.lb-dicebar').classList.add('lb-motion');
   speak(lines.roll);
  }
  bind('hint',hint);bind('roll',()=>start(false));bind('lucky',()=>start(true));
  bind('show',summary);bind('listen',()=>speak(f?f.line:lines.empty));
  bind('next',()=>{if(last){done();return}cursor=practice[++index];phase='locate';redraw()});
  all('[data-pair]').forEach(b=>b.onclick=()=>{pair=+b.dataset.pair===1;redraw()});
  if(located){
   let tries=0;
   all('button[data-cell]').forEach(b=>b.onclick=()=>{
    if(b.dataset.cell!==target){
     fx('no');b.classList.add('lb-miss');
     if(++tries>1)hint();else say('Try again. Across '+x+', down '+y+'.',true);
     return;
    }
    fx('yes');
    if(!play)phase='found';
    else if(!f||packed[f.group]!=null){misses++;phase='again'}
    else phase='pack';
    redraw();speak(f?f.line:lines.empty);
   });
  }
  if(picking)chooseBin(f,()=>{
   packed[f.group]=f;misses=0;phase='won';fx('yes');redraw();speak(f.line);
  });
 }
 redraw();
}

