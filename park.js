/* Unit 3: In the park (41) and camouflage project (43). */
const parkAnimals=[
 ['duck','in','pond',3,27,25],
 ['spider','on','ball',4,17,46],
 ['cat','under','tree',5,72,56],
 ['frog','in','bag',6,41,84],
 ['lizard','in','tree',2,81,26],
 ['rat','under','kite',1,37,13]
];
const parkSpeech=parkAnimals.map(([pet,pre,place])=>'The '+pet+' is '+pre+' the '+place+'.');
const parkPage={
 page:41,title:'In the park',skills:'LSRW',
 focus:'Listen for in, on and under. Place six animals in the park, then ask and answer questions about them.',
 tip:'Point to the pond, ball, tree, bag and kite before you play. Try one clue without the words. Give pupils time to repeat the whole sentence. Partners can swap roles after each question.',
 tasks:[
  {title:'Listen & place',icon:'headphones',skill:'LS',mode:'place',audio:parkSpeech},
  {title:'Where is it?',icon:'circle-help',skill:'RS',mode:'where'},
  {title:'Build & say',icon:'puzzle',skill:'RW',mode:'build',phrases:[1,3,2,5,4,0].map(i=>parkSpeech[i])},
  {title:'Guess my pet',icon:'users-round',skill:'SL',mode:'guess'}
 ].map(t=>({...t,page:41,kind:'park'}))
};
const parkArtTasks=[
 {page:43,kind:'park',title:'Spot them!',icon:'eye',skill:'RS',mode:'spot'},
 {page:43,kind:'park',title:'Hide & seek',icon:'brush',skill:'SW',mode:'draw'}
];

function mountPark(host,t,api){
 'use strict';
 if(t.mode==='build')return buildWords(host,t,api);
 const {icon,speak,done,fx}=api;
 const btn=(act,label,style='',prop='')=>'<button type="button" data-pk="'+act+'" class="btn '+style+'" '+prop+'>'+label+'</button>';
 const row=s=>'<div class="pk-actions">'+s+'</div>';
 const app=document.createElement('section');
 app.className='pk-app';
 host.replaceChildren(app);
 const $=str=>app.querySelector(str);
 const bind=(act,fn)=>{const el=$('[data-pk="'+act+'"]');if(el)el.onclick=fn};
 const petpic=(n,cls='')=>'<img class="'+cls+'" src="art/pet-'+parkAnimals[n][0]+'.webp" alt="'+parkAnimals[n][0]+'" draggable="false">';
 const status=(s,cls='')=>{const note=$('.pk-note');note.textContent=s;note.className='pk-note '+cls};
 if(t.page===41){
  const place=t.mode==='place',guess=t.mode==='guess';
  const order=place?[0,1,2,3,4,5]:guess?[2,4,0,5,1,3]:[4,1,5,3,2,0];
  let step=0;
  function show(){
   const n=order[step],[pet,pre,thing]=parkAnimals[n],full=parkSpeech[n];
   const grid=parkAnimals.map(([who,word,what,num,x,y],k)=>{
    const reveal=!place||k<step;
    const desc=reveal?parkSpeech[k]:'Spot '+num+', '+word+' the '+what;
    const el=place&&!reveal?'button':'span';
    return '<'+el+' style="left:'+x+'%;top:'+y+'%" '+(el==='button'?'type="button" data-spot="'+k+'"':'role="img"')+' aria-label="'+desc+'" class="pk-mark '+(reveal?'pk-shown':'')+(!place&&!guess&&k===n?' pk-lit':'')+'">'+(reveal?petpic(k):num)+'</'+el+'>';
   }).join('');
   const options=guess?[0,1,2].map(i=>[n,(n+1)%6,(n+4)%6][(i+step+1)%3]):['in','on','under'];
   const choices=options.map(v=>'<button type="button" data-answer="'+v+'" class="pk-option">'+(guess?petpic(v)+parkAnimals[v][0]:v)+'</button>').join('');
   const question=guess?'Which animal is '+pre+' the '+thing+'?':place?'Where is the '+pet+'?':'The '+pet+' is ___ the '+thing+'.';
   const help=place?'Listen. Tap a number in the park to place the animal.':guess?'Ask a friend. Let your friend point, choose and say a full sentence. Swap roles.':'Look at the animal with the gold ring. Choose a word. Read the sentence aloud.';
   app.innerHTML='<h2>'+(place?'Listen and place the pets.':guess?'Take turns to ask and guess.':'In, on or under?')+'</h2><p class="subtle">'+help+'</p><div class="pk-layout"><div class="pk-park"><img src="art/park.webp" alt="A park with a pond, a ball, a tree, a bag and a kite.">'+grid+'</div><div class="pk-side"><span class="kicker">'+(guess?'Clue':'Animal')+' '+(step+1)+' of 6</span>'+(guess?'':petpic(n,'pk-pet'))+'<h3>'+question+'</h3><div class="pk-choices">'+(place?'':choices)+'</div>'+row(btn('hear',icon('volume-2')+(place?'Listen':'Listen for help'),'lilac')+(place?btn('hint',icon('eye')+'Show words','white'):''))+'<p class="pk-note" role="status">'+(guess?'Answer “It’s the …”':place?'Listen for the place.':'Point to the animal.')+'</p><div class="pk-next"></div></div></div>';
   const correct=guess?String(n):pre;
   let solved=false;
   function check(el){
    if(solved)return;
    if(place?Number(el.dataset.spot)!==n:el.dataset.answer!==correct){
     fx('no');el.classList.add('pk-miss');
     status(place?'Listen again. Find the '+thing+'.':guess?'Look again. Check the place.':'Look closely. Try again.','pk-try');
     if(place)speak(full);
     return;
    }
    solved=true;
    fx('yes');
    app.querySelectorAll('[data-spot],[data-answer]').forEach(b=>{b.disabled=true;b.classList.remove('pk-miss')});
    el.classList.add('pk-match');
    if(place){el.innerHTML=petpic(n);el.classList.add('pk-shown');el.setAttribute('aria-label',full)}
    status(full,'pk-ok');speak(full);
    const hint=$('[data-pk=hint]');if(hint)hint.hidden=true;
    $('.pk-next').innerHTML=row(btn('next',(step<5?'Next':'Finish')+icon('chevron-right')));
    bind('next',()=>++step===6?done():show());
   }
   app.querySelectorAll('[data-spot],[data-answer]').forEach(el=>el.onclick=()=>check(el));
   bind('hear',()=>speak(full));bind('hint',()=>status(full));
   if(place)speak(full);
  }
  show();return;
 }
 const art=t.mode==='draw';
 const query=art?'Can you find my butterflies?':'How many butterflies can you see?';
 const palette=parkColours;
 const article=c=>c==='orange'?'an orange':'a '+c;
 const swatches=palette.map(([colour,hex],i)=>'<button type="button" data-paint="'+i+'" style="background:'+hex+'" title="'+colour+'" aria-label="'+colour+'" aria-pressed="'+(i===0)+'">'+icon('check')+'</button>').join('');
 const tools=art?'<div class="pk-tools">'+row(btn('pen',icon('brush')+'Brush','white','aria-pressed="true"')+btn('stamp',parkWing(0)+'Butterfly','white','aria-pressed="false"')+btn('undo',icon('undo-2')+'Undo','white'))+'<div class="pk-swatches">'+swatches+'</div></div>':'';
 app.innerHTML='<h2>'+(art?'Hide your own butterflies.':'Find the hidden butterflies.')+'</h2><p class="subtle">'+(art?'Draw leaves or flowers. Choose a matching colour. Stamp 2 to 6 butterflies for a friend to find.':'Tap every butterfly you can see. Look for wings that match the colours around them.')+'</p>'+tools+'<div class="pk-paper">'+(art?'<canvas width="900" height="510" tabindex="0" aria-label="Drawing board. Use arrow keys to move. Press Space to draw or stamp."></canvas><span class="pk-tip"></span>':parkGarden())+'<div class="pk-wings"></div></div><p class="pk-note" role="status"></p><div class="pk-footer"></div>';
 const paper=$('.pk-paper'),footer=$('.pk-footer'),layer=$('.pk-wings');
 const spots=art?[]:parkHidden.map(p=>p.slice());
 let hunting=false;
 const badge=(p,i,interactive)=>'<'+(interactive?'button type="button" aria-label="Butterfly '+(i+1)+'"':'span')+' class="pk-bug" data-bug="'+i+'" style="left:'+p[0]/9+'%;top:'+p[1]/5.1+'%;--tilt:'+p[3]+'deg">'+parkWing(p[2])+'</'+(interactive?'button':'span')+'>';
 function hunt(){
  hunting=true;
  if(art){canvas.tabIndex=-1;$('.pk-tools').hidden=true;$('.subtle').textContent='Show a friend. Tap every butterfly, then count together.';$('.pk-tip').hidden=true;paper.classList.add('pk-locked')}
  layer.innerHTML=spots.map((p,i)=>badge(p,i,true)).join('');
  let collected=0;
  status('Look for pairs of wings.');
  footer.innerHTML=row(btn('hear',icon('volume-2')+'Listen','lilac')+btn('hint',icon('lightbulb')+'Hint','white')+(art?btn('edit',icon('brush')+'Edit','white'):''));
  bind('hear',()=>speak(query));bind('hint',()=>{
   const first=$('.pk-bug:not(:disabled)');
   if(first){first.classList.add('pk-hint');status('Look inside the gold ring.')}
  });bind('edit',edit);
  layer.querySelectorAll('button').forEach((button,i)=>{
   button.onclick=()=>{
    if(button.disabled)return;
    button.disabled=true;button.classList.remove('pk-hint');button.classList.add('pk-caught');fx('yes');
    const colour=palette[spots[i][2]][0];
    status('You found '+article(colour)+' butterfly! '+(++collected)+' found.','pk-ok');
    if(collected===spots.length)countWings();
   };
  });
 }
 function countWings(){
  status('How many butterflies can you see?');
  speak('How many butterflies can you see?');
  footer.innerHTML=row([1,2,3,4,5,6].map(n=>btn('num'+n,String(n),'white')).join(''));
  for(let n=1;n<=6;n++)bind('num'+n,()=>{
   if(n!==spots.length){fx('no');status('Count the rings. Try again.','pk-try');return}
   fx('yes');
   const counts={};
   spots.forEach(p=>{const c=palette[p[2]][0];counts[c]=(counts[c]||0)+1});
   const first=palette[spots[0][2]][0];
   status('I can see '+['','one','two','three','four','five','six'][n]+' butterflies.','pk-ok');
   footer.innerHTML='<h3>What colour are they?</h3><p class="subtle">'+Object.entries(counts).map(([k,v])=>v+' '+k).join(' • ')+'</p><p class="pk-say">Say “I can see '+article(first)+' butterfly.” Why is it hard to see?</p>'+row((art?btn('edit',icon('brush')+'Edit','white'):'')+btn('finish',icon('check')+'I said it'));
   bind('edit',edit);bind('finish',done);
  });
 }
 if(!art){hunt();return}
 const canvas=$('canvas'),ctx=canvas.getContext('2d');
 const undo=[],paths=[];let active=null,colour=0,stamp=false;
 const cursor=[450,255];
 function edit(){
  hunting=false;canvas.tabIndex=0;$('.pk-tools').hidden=false;$('.pk-tip').hidden=false;paper.classList.remove('pk-locked');
  $('.subtle').textContent='Draw leaves or flowers. Choose a matching colour. Stamp 2 to 6 butterflies for a friend to find.';
  footer.innerHTML=row(btn('hunt',icon('users-round')+'Ready for a friend'));
  bind('hunt',hunt);refresh();
 }
 function stroke(points){
  ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=palette[points.colour][1];ctx.lineWidth=34;
  ctx.beginPath();ctx.moveTo(points.xy[0][0]-.1,points.xy[0][1]);
  for(const point of points.xy)ctx.lineTo(...point);
  ctx.stroke();
 }
 function refresh(){
  ctx.clearRect(0,0,900,510);paths.forEach(stroke);
  layer.innerHTML=spots.map((p,i)=>badge(p,i,false)).join('');
  const ready=paths.length&&spots.length>1,more=spots.length<2;
  $('[data-pk=hunt]').disabled=!ready;$('[data-pk=undo]').disabled=!undo.length;
  status(!paths.length?'Draw a hiding place with the brush.':more?'Choose Butterfly. Tap to add '+(spots.length?'one more butterfly.':'two butterflies.'):spots.length+' butterflies. Add more or invite a friend to play.',ready?'pk-ok':'');
 }
 function tool(flag){
  stamp=flag;
  $('[data-pk=pen]').setAttribute('aria-pressed',String(!stamp));
  $('[data-pk=stamp]').setAttribute('aria-pressed',String(stamp));
  status(stamp?'Tap the picture to hide a butterfly.':'Draw a hiding place for your butterflies.');
 }
 bind('pen',()=>tool(false));bind('stamp',()=>tool(true));
 bind('undo',()=>{if(active)return;const last=undo.pop();if(last)last.pop();refresh()});
 app.querySelectorAll('[data-paint]').forEach(b=>b.onclick=()=>{
  colour=Number(b.dataset.paint);
  app.querySelectorAll('[data-paint]').forEach(a=>a.setAttribute('aria-pressed',String(a===b)));
  $('[data-pk=stamp]').innerHTML=parkWing(colour)+'Butterfly';
  status(palette[colour][0]+' • '+(stamp?'Tap to hide a butterfly.':'Paint with your brush.'));
 });
 function mark(x,y,id){
  if(hunting||active)return;
  if(stamp){
   x=Math.min(846,Math.max(54,x));y=Math.min(456,Math.max(54,y));
   if(spots.length>=6){status('Six butterflies! Tap Undo to move one.');return}
   if(spots.some(p=>Math.hypot(x-p[0],y-p[1])<115)){status('Leave a little space between the butterflies.');return}
   spots.push([x,y,colour,spots.length%2?-14:16]);undo.push(spots);fx('tap');refresh();
  }else{
   active={xy:[[x,y]],colour,id};
   paths.push(active);undo.push(paths);stroke(active);
  }
 }
 const coords=e=>{const rect=canvas.getBoundingClientRect();return [(e.clientX-rect.left)*900/rect.width,(e.clientY-rect.top)*510/rect.height]};
 canvas.onpointerdown=e=>{if(hunting||e.button!==0||active)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);mark(...coords(e),e.pointerId)};
 canvas.onpointermove=e=>{if(!active||active.id!==e.pointerId||hunting)return;const now=coords(e);stroke({colour:active.colour,xy:[active.xy[active.xy.length-1],now]});active.xy.push(now)};
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(active&&e.pointerId===active.id){active=null;if(!hunting)refresh()}};
 canvas.onkeydown=e=>{
  if(hunting)return;
  const movement={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];
  if(movement){e.preventDefault();cursor[0]=Math.max(16,Math.min(884,cursor[0]+movement[0]));cursor[1]=Math.max(16,Math.min(494,cursor[1]+movement[1]));$('.pk-tip').style.left=cursor[0]/9+'%';$('.pk-tip').style.top=cursor[1]/5.1+'%'}
  if(e.key===' '||e.key==='Enter'){e.preventDefault();mark(...cursor,'key');active=null;refresh()}
 };
 edit();
}


// Wing colours, centres and rotations are shared by the hunt and printable scene.
const parkColours=[
 ['green','#72ba49','#326c39','#bfe674'],['yellow','#ffcd45','#bb671d','#ffeb90'],
 ['pink','#f176aa','#a33870','#ffb8cc'],['purple','#9e84db','#60459d','#d9c8fb'],
 ['blue','#73cbe9','#377ead','#c1eefa'],['orange','#ff914f','#b24c27','#ffd075'],
 ['brown','#a76b43','#633b2a','#dfb489'],['red','#ed5e52','#a93f3a','#ffac8a']
];
const parkHidden=[[415,70,4,13],[145,202,5,-17],[717,175,2,8],[299,381,3,15],[593,405,0,-21]];
function parkWing(id){
 const [,f,d,shade]=parkColours[id];
 const half='<path d="M0 2C-4-13-29-27-38-22C-44-16-42 3-22 7C-45 17-18 43-3 14Z" stroke="'+d+'" stroke-width="2.5" fill="'+f+'"/><path fill="'+shade+'" d="M-5-2Q-32-28-34-15Q-35-6-5-2M-6 7Q-26 10-20 17Q-16 20-6 7"/><circle cx="-27" cy="-7" r="4.3" fill="'+d+'"/><circle cx="-14" cy="17" r="3.3" fill="'+d+'"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" aria-hidden="true"><g transform="translate(50,50)">'+half+'<g transform="scale(-1 1)">'+half+'</g><path d="M-7 -19Q0-18 0-3Q1-17 7-19" stroke="'+d+'" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="5" rx="3.5" ry="13" fill="'+d+'"/><circle cx="0" cy="-7" r="4.4" fill="'+d+'"/></g></svg>';
}
function parkGarden(print=false){
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 510" width="900" height="510" class="pk-garden" role="img" aria-label="A garden with green leaves and orange, pink and purple flowers."><rect width="900" height="510" fill="#94d9f2"/><circle cx="792" cy="63" r="43" fill="#ffe57f"/>';
 function add(x,y,angle,zoom,shape){s+='<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+zoom+')">'+shape+'</g>'}
 const cloud='<path fill="#e8fbfc" d="M0 0C-52 0-43-38-11-35C-12-67 50-63 55-34C84-48 103-1 72 0Z"/>';
 add(88,82,0,1.35,cloud);add(591,94,0,1,cloud);add(275,44,0,.66,cloud);
 s+='<path fill="#69bf9c" d="M0 145Q170 22 400 184Q677 58 900 129V510H0Z"/><path fill="#afdb71" d="M0 147Q228 222 440 163T900 203V510H0Z"/><path fill="#82c669" d="M0 250Q225 113 511 233T900 178V510H0Z"/>';
 const leaf=(body,vein)=>'<path fill="'+body+'" d="M0 0Q-70-58 0-135Q70-70 0 0"/><path d="M0 0V-111 M0-42L-19-66M0-70L18-88" fill="none" stroke="'+vein+'" stroke-width="4" stroke-linecap="round"/>';
 const leaves=[leaf('#25946a','#68c381'),leaf('#67b449','#b3e775'),leaf('#4baa65','#93da86')];
 const grass=(seed,y,zoom)=>{for(let i=0;i<22;i++)add(i*44,y+(i*17)%37,(i*43+seed)%92-46,zoom+(i*13%7)*.072,leaves[(i+seed)%3])};
 grass(4,294,.72);
 function flower(x,y,z,c){
  const [,f,d,h]=parkColours[c];
  s+='<path d="M'+x+' '+y+'q-23 120 6 330" fill="none" stroke="#428557" stroke-width="12"/>';
  add(x,y+115,-60,z*.67,leaves[1]);add(x,y+153,63,z*.72,leaves[2]);
  const petal='<ellipse rx="27" ry="43" cy="-34" fill="'+f+'" stroke="'+d+'" stroke-width="2"/><ellipse rx="15" ry="23" cy="-31" fill="'+h+'"/>';
  for(let j=0;j<7;j++)add(x,y,j*360/7,z,petal);
  add(x,y,0,z,'<circle r="25" fill="#ffdb58" stroke="#ce7a28" stroke-width="3"/><circle r="12" fill="#ffa238"/>');
 }
 flower(107,212,1.21,5);flower(828,205,1.32,2);flower(705,149,.78,2);flower(229,251,.65,5);flower(447,188,.69,1);
 grass(18,418,.91);
 flower(39,352,.83,1);flower(339,362,1.24,3);flower(758,368,.83,7);flower(216,404,.72,3);flower(483,332,.55,3);flower(857,397,.66,1);
 grass(11,541,.78);
 if(print)parkHidden.forEach(([x,y,c,r])=>add(x,y,r,1,parkWing(c).replace(/^<svg[^>]+>/,'<g transform="translate(-50 -50)">').replace('</svg>','</g>')));
 return s+'</svg>';
}

