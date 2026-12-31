'use strict';
const wt9Voice =
[
"Australia","Canada","the UK","Malaysia",
"Look! A koala is in the tree.","I can see Tower Bridge.","Let’s go horse riding by a lake.","Let’s go to Scotland and listen to bagpipes.","I can see a kangaroo on holiday.","Take a photo of the mountains and forests.",
"It’s sunny.","It’s hot.","It’s cold.","It’s snowing.","It’s raining.","It’s cloudy.",
"It’s hot and sunny in Mexico.","It’s cold and snowing in Scotland.","It’s raining in Japan.","It’s cloudy in Italy.",
"What’s the weather like?",
"Hi, Nathan! It’s cold and snowing. I’m having fun! From Daisy.",
"Hi, Emily! It’s hot and sunny here. How are you? From Dylan.",
"Hi, Adam! It’s raining here. It’s beautiful! From Andrea."
]
;
const wt9Names=wt9Voice.slice(0,3),wt9Sky=wt9Voice.slice(10,16),wt9Map=['Mexico','Scotland','Japan','Italy'],wt9Cast=wt9Voice.slice(16,20),wt9Days=['Monday','Tuesday','Wednesday','Thursday','Friday'];
const weatherPages=(()=>{
 const task=(mode,title,icon,skill,x={})=>({kind:'weather9',mode,title,icon,skill,...x});
 const pg=(page,title,focus,tip,...tasks)=>({page,title,skills:page===112?'RLSW':'LSRW',focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const lines=['Look for kangaroos and koalas. Swim in the sea.','Go horse riding by a lake. Take photos of forests and mountains.','Visit Buckingham Palace and Tower Bridge. Listen to bagpipes in Scotland.'];
 const skyOrder=[4,0,3,2,5,1],countries=[1,0,2],cues=wt9Voice.slice(21);
 return [
 pg(112,'Holiday places','Read three holiday cards. Listen for clues, name the countries and invite a friend to Malaysia.',
 'Point to a koala, a lake and a palace. Read the three cards first. Use the new six listening clues on the worksheet, pausing after each one. For the invitation, model a capital letter and a full stop.',
 task('lands','Read & match','book-open','RS',{lines,keys:[2,0,1],names:wt9Names}),
 task('flags','Listen & tick','headphones','LR',{cues:wt9Voice.slice(4,10),keys:[0,2,1,2,0,1],names:wt9Names,lines}),
 task('details','Holiday clues','search','RS',{items:[
 ['Which animal can you see in Australia?','a kangaroo','a whale','a horse'],['What can you do in the sea in Australia?','swim','ride a horse','read a book'],
 ['Where can you catch a fish in Canada?','in a lake','in a tree','in a forest'],['What can you photograph in Canada?','mountains','a koala','Tower Bridge'],
 ['Which bridge can you visit in the UK?','Tower Bridge','a toy bridge','a sand bridge'],['What can you hear in Scotland?','bagpipes','a piano','a guitar']
 ],lines:['See kangaroos and koalas. Swim in the sea.','Catch a fish in a lake. Take a photo of the mountains.','Visit Tower Bridge. Listen to bagpipes in Scotland.'],names:wt9Names}),
 task('invite','Come to Malaysia','pen-line','WS',{parts:['Come to','See','Let’s'],bank:[['Malaysia'],['the beaches','the green hills','the tall towers'],['make a sandcastle','take a photo','paint a picture']]})),
 pg(114,'Holiday weather','Ask about the weather. Use six symbols and read the weather map for four countries.',
 'Compare the red and blue thermometers. Point out the difference between drops of rain and flakes of snow. The weather on the map belongs to this exercise. Take turns as a weather reporter.',
 task('sky','Weather words','audio-lines','LS',{cues:wt9Sky}),
 task('forecast','Hear & find','headphones','LR',{cues:skyOrder.map(k=>wt9Sky[k]),keys:skyOrder}),
 task('map','Weather map','flag','RW',{cues:wt9Cast,keys:[3,0,2,1],names:wt9Map}),
 task('report','Weather reporter','mic','LS',{cues:wt9Cast,sky:[[1,0],[2,3],[4],[5]],names:wt9Map})),
 pg(115,'Postcards & diary','Use the weather to match postcards, write a new one and keep a weather diary.',
 'Use the weather map on page 114 to find each country. Let pupils use a fictional name on their own postcard. The diary remembers weather symbols on this device. Use the worksheet over five school days, or practise with an imaginary week.',
 task('photos','Match the photos','book-open','RL',{cues,keys:[1,2,0]}),
 task('post','Name the country','pencil','RW',{cues,keys:countries,names:wt9Map,forecasts:wt9Cast}),
 task('compose','My postcard','pen-line','WS',{names:wt9Map,forecasts:wt9Cast}),
 task('diary','Weather diary','clipboard-list','WS',{cues:wt9Sky,days:wt9Days}))];
})();
function mountWeather9(host,t,api){
 const {icon,speak,fx,done}=api;
 const one=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s)),by=k=>one('[data-wt="'+k+'"]');
 const img=(x,alt='')=>'<img draggable="false" src="art/wt9-'+x+'.webp" alt="'+alt+'">';
 const btn=(id,txt,ic='',kind='white')=>'<button type="button" class="btn '+kind+'" data-wt="'+id+'">'+(ic?icon(ic):'')+txt+'</button>';
 const row=(s,cls='')=>'<div class="row wt9Row '+cls+'">'+s+'</div>';
 const tile=(key,txt)=>'<button class="wt9Tile" type="button" data-pick="'+key+'">'+txt+'</button>';
 const card=s=>'<div class="wt9Card">'+s+'</div>';
 const select=(label,arr)=>'<label>'+label+'<select aria-label="'+label+'"><option value="">Choose</option>'+arr.map((x,j)=>'<option value="'+j+'">'+x+'</option>').join('')+'</select></label>';
 const heard=(cue)=>row(btn('listen','Listen','volume-2','lilac')+btn('hint','Show words','eye'))+'<p class="wt9Words" hidden>'+cue+'</p>';
 const feedback=(s,good='')=>{const x=one('.feedback');x.className='feedback '+good;x.textContent=s;if(good)fx(good==='correct'?'yes':'no')};
 const win=(s,cue)=>{by('next').disabled=false;feedback(s,'correct');if(cue)speak(cue)};
 const retry=s=>feedback(s,'retry');
 const choices=(key,hint,onWin)=>{const a=all('[data-pick]');a.forEach(b=>b.onclick=()=>{
  if(+b.dataset.pick!==key){b.disabled=true;b.classList.add('wt9No');retry(hint);return}
  a.forEach(x=>x.disabled=true);b.classList.add('wt9Yes');onWin(b)
 })};
 let i=0;
 const count=({lands:3,flags:6,details:6,invite:1,sky:6,forecast:6,map:4,report:4,photos:3,post:3,compose:1,diary:1})[t.mode];
 const show=(title,instr,body,cue)=>{
  quiet();host.innerHTML='<section class="wt9"><div class="kicker count">'+(count===1?t.title:'Round '+(i+1)+' of '+count)+'</div><h2>'+title+'</h2><p class="subtle">'+instr+'</p>'+body+'<p class="feedback" role="status"></p>'+row(btn('next',i+1===count?'Finish':'Next',i+1===count?'check':'chevron-right',''))+'</section>';
  by('next').disabled=true;
  by('next').onclick=()=>{quiet();if(++i===count){done();return}render();if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start'})};
  if(by('listen'))by('listen').onclick=()=>speak(cue);
  if(by('hint'))by('hint').onclick=()=>{const w=one('.wt9Words');w.hidden=!w.hidden;by('hint').innerHTML=icon('eye')+(w.hidden?'Show words':'Hide words')};
 };
 function lands(){
  const k=t.keys[i];
  show('Which country is it?','Look at the photo. Read the three cards and choose one. Say the name.',card(img('land'+k,['A koala','A rider and a lake','A palace'][k]))+row(t.names.map((x,j)=>tile(j,img('flag'+j)+'<strong>'+x+'</strong><span>'+t.lines[j]+'</span>')).join(''),'wt9Land'));
  choices(k,['Find the word koalas.','Find a rider by a lake.','Look for the word Palace.'][k],()=>win('Come to '+t.names[k]+'!',t.names[k]))
 }
 function flags(){
  const k=t.keys[i],s=t.cues[i];
  show('Which holiday card?','Listen for a clue. Tap the flag from the matching holiday card.',heard(s)+row(t.names.map((x,j)=>tile(j,img('flag'+j)+x)).join(''),'wt9Flag')+'<details><summary>Read the holiday cards</summary>'+t.names.map((x,j)=>'<p><b>'+x+'</b> · '+t.lines[j]+'</p>').join('')+'</details>',s);
  choices(k,'Listen again. Open the cards to find the same clue.',()=>win('✓ '+t.names[k]+' · '+s,t.names[k]));speak(s)
 }
 function details(){
  const k=Math.floor(i/2),q=t.items[i];
  show(q[0],'Read the card and choose an answer. Tell your friend.',card(img('flag'+k)+'<strong>'+t.names[k]+'</strong><p>'+t.lines[k]+'</p>')+row(shuffle(q.slice(1).map((v,j)=>tile(j,v))).join('')));
  choices(0,'Find the same words in the card.',()=>win('Yes! Say it aloud. '+q[1],q[1]))
 }
 function invite(){
  const steps=t.parts.map((v,k)=>'<label class="wt9Write">'+v+' <input aria-label="'+v+'" autocomplete="off" maxlength="36">.</label>'+row(t.bank[k].map((x,j)=>tile(k*10+j,x)).join(''))).join('');
  show('Invite a friend!','Type or tap words for each line. Read your invitation to a friend.',card(steps)+row(btn('check','Read my invitation','volume-2','lilac')));
  const fields=all('input'),changed=()=>{feedback('');by('next').disabled=true};
  fields.forEach(f=>f.oninput=changed);
  all('[data-pick]').forEach(b=>b.onclick=()=>{fields[Math.floor(+b.dataset.pick/10)].value=b.textContent;changed()});
  by('check').onclick=()=>{
   const a=fields.map(f=>f.value.trim().replace(/[.!]+$/,'').trim());
   if(a[0].toLowerCase()!=='malaysia')return retry('Write Malaysia on the first line.');
   if(a.some(v=>!/[a-z]{2}/i.test(v)))return retry('Complete all three lines. Tap a phrase for help.');
   fields[0].value=a[0]='Malaysia';
   const s=a.map((x,k)=>t.parts[k]+' '+x+'.').join(' ');win(s,s)
  }
 }
 function sky(){
  const word=t.cues[i].slice(5,-1);
  show('What’s the weather like?','Listen and repeat. Tap the word that finishes the sentence.',card(img('sky'+i,'Weather symbol '+('abcdef'[i]))+'<p>It’s ___.</p>'+row(btn('listen','Listen','volume-2','lilac')))+row(shuffle([i,(i+1)%6,(i+4)%6].map(k=>tile(k,wt9Sky[k].slice(5,-1)))).join('')),t.cues[i]);
  choices(i,'Listen for the first sound. The word starts with '+word[0]+'.',()=>{one('.wt9Card p').textContent=t.cues[i];win('Your turn. '+t.cues[i],t.cues[i])});speak(t.cues[i])
 }
 function forecast(){
  const k=t.keys[i],s=t.cues[i];
  show('Find the symbol.','Listen. Which symbol matches the weather?',heard(s)+row(wt9Sky.map((v,j)=>tile(j,img('sky'+j)+'ABCDEF'[j])).join(''),'wt9Skies'),s);
  choices(k,['Look for the sun.','Find the red thermometer.','Find the blue thermometer.','Look for round snowflakes.','Look for drops.','Find clouds without rain.'][k],()=>win('Yes! '+s,s));speak(s)
 }
 function map(){
  const k=t.keys[i],coords=[[9.5,72.6],[29.3,31.8],[72.3,24.4],[64.8,34.6]];
  const pins=coords.map(([x,y],j)=>'<button type="button" data-spot="'+j+'" aria-label="Map point '+('ABCD'[j])+'" style="left:'+x+'%;top:'+y+'%" class="'+(j===k?'wt9Hot':'')+'">'+(t.keys.slice(0,i).includes(j)?t.names[j]:'ABCD'[j])+'</button>').join('');
  show('Where does the label go?','Read the sentence. Follow the red line. Tap a letter on the map or below it.',card(t.cues[k])+'<div class="wt9Map">'+img('map','A by the sun, B by snow, C by rain, D by clouds')+pins+'</div>'+row([0,1,2,3].map(j=>tile(j,'ABCD'[j])).join(''),'wt9Pins'));
  all('[data-spot]').forEach((b,n)=>{b.onclick=()=>one('[data-pick="'+n+'"]').click()});
  choices(k,['Find the sun.','Follow the line by the snow.','Find the drops of rain.','Look for white clouds.'][k],()=>{one('.wt9Hot').textContent=t.names[k];all('[data-spot]').forEach(b=>b.disabled=true);win('Label '+('ABCD'[k])+' · '+t.names[k],t.cues[k])})
 }
 function report(){
  const s=t.cues[i],words=wt9Cast.map(x=>x.split(' in ')[0]+'.');
  show('What’s the weather like in '+t.names[i]+'?','Look at the symbols. Choose a reply. Repeat the full report.',card(t.sky[i].map(k=>img('sky'+k,'Symbol '+('abcdef'[k]))).join('')+row(btn('listen','Listen','volume-2','lilac')))+row(shuffle(words.map((v,j)=>tile(j,v))).join(''))+row(btn('say','I said it!','mic')),wt9Voice[20]);
  by('say').disabled=true;by('say').onclick=()=>win('Now ask your partner the same question.');
  choices(i,'Look back at the weather symbols.',()=>{feedback('Say it aloud. '+s,'correct');by('say').disabled=false;speak(s)})
 }
 function photos(){
  const s=t.cues[i],k=t.keys[i];
  show('Which photo fits?','Read the postcard. Listen again and tap a photo.',card(s+row(btn('listen','Listen','volume-2','lilac')))+row([0,1,2].map(j=>tile(j,img('photo'+j,['A person with an umbrella','Two skiers','A child swimming'][j])+'ABC'[j])).join(''),'wt9Photo'),s);
  choices(k,['Look for an umbrella.','Look for snow.','Look for a sunny beach.'][k],()=>win('Photo '+('ABC'[k])+' · '+t.cues[i].split('From ')[1]+' Read the card to a friend.',s))
 }
 function post(){
  const k=t.keys[i],pic=[1,2,0][i];
  show('Where is the writer?','Read the postcard. Use the weather reports to type or choose a country.',card(img('photo'+pic)+t.cues[i])+'<div class="wt9Reports">'+t.forecasts.map(v=>'<span>'+v+'</span>').join('')+'</div>'+row('<input aria-label="Country" autocomplete="off" maxlength="16">'+btn('check','Check','check',''))+row(t.names.map((x,j)=>tile(j,x)).join('')));
  const f=one('input');all('[data-pick]').forEach(b=>b.onclick=()=>{f.value=b.textContent;feedback('Tap Check.')});
  f.onkeydown=e=>{if(e.key==='Enter')by('check').click()};
  by('check').onclick=()=>{if(f.value.toLowerCase().trim()!==t.names[k].toLowerCase())return retry('Find the same weather. Start with '+t.names[k][0]+'.');
   f.value=t.names[k];f.disabled=by('check').disabled=true;all('[data-pick]').forEach(b=>b.disabled=true);win(t.forecasts[k],t.forecasts[k])}
 }
 function compose(){
  const lines=['I can read a book.','I can take a photo.','I can draw a picture.','I can play a game.'];
  const ans=t.forecasts.map(s=>s.split(' in ')[0]+'.');
  show('Write a postcard.','Pick a place. Match the weather on the map. Add an activity and read your card.',card('<div class="wt9Form">'+select('Dear',['Aina','Ben','Jo','Sam'])+select('I’m in',t.names)+select('Weather',ans)+select('Activity',lines)+select('From',['Kim','Ali','May','Lee'])+'</div>')+'<details><summary>Weather on page 114</summary>'+t.forecasts.map(s=>'<p>'+s+'</p>').join('')+'</details>'+row(btn('check','Make my card','pen-line','lilac'))+'<div class="wt9Words" hidden></div>');
  const fields=all('select'),paper=one('.wt9Words');
  fields.forEach(f=>f.onchange=()=>{paper.hidden=true;feedback('');by('next').disabled=true});
  by('check').onclick=()=>{
   if(fields.some(f=>f.value===''))return retry('Choose an answer for every line.');
   if(fields[1].value!==fields[2].value)return retry('Check the weather on page 114. '+t.forecasts[+fields[1].value]);
   const [to,place,sky,activity,who]=fields.map(f=>f.options[f.selectedIndex].textContent);
   paper.textContent='Dear '+to+',\nI’m in '+place+'. '+sky+' '+activity+'\nFrom '+who+'.';paper.hidden=false;win('Read your postcard to a friend.',paper.textContent)
  }
 }
 function diary(){
  const key='buddy-y2-wt9-diary-v1';
  let data=Array(5).fill(-1);
  try{const a=JSON.parse(localStorage.getItem(key));if(Array.isArray(a)&&a.length===5&&a.every(v=>Number.isInteger(v)&&v>=-1&&v<6))data=a}catch{}
  show('My weather diary','Pick a day. Tap a symbol, then read the sentence. Record five school days or imagine a week.',row(t.days.map((d,k)=>'<button class="wt9Tile" data-day="'+k+'">'+d+'</button>').join(''),'wt9Days')+row(t.cues.map((s,k)=>tile(k,img('sky'+k)+s.slice(5,-1))).join(''),'wt9Skies')+'<div class="wt9Log"></div>'+row(btn('clear','Clear week','rotate-ccw'))+'<small class="wt9Storage"></small>');
  let day=Math.max(0,data.indexOf(-1));
  function update(){
   const completed=data.filter(x=>x>=0).length;
   all('[data-day]').forEach((b,k)=>{b.textContent=t.days[k]+(data[k]>=0?' ✓':'');b.setAttribute('aria-pressed',String(k===day))});
   all('[data-pick]').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===data[day])));
   one('.wt9Log').innerHTML=t.days.map((d,k)=>'<span class="'+(k===day?'wt9Current':'')+'"><b>'+d+'</b>'+(data[k]===-1?'…':t.cues[data[k]])+'</span>').join('');
   by('next').disabled=completed!==5;by('clear').disabled=!completed;by('clear').textContent='Clear week';
   one('.wt9Storage').textContent=completed+' of 5 days';
   try{localStorage.setItem(key,JSON.stringify(data));one('.wt9Storage').textContent+=' · Saved on this device.'}catch{one('.wt9Storage').textContent+=' · Copy your week onto your worksheet.'}
  }
  all('[data-day]').forEach((b,k)=>b.onclick=()=>{day=k;feedback('Choose the weather for '+t.days[k]+'.');update()});
  all('[data-pick]').forEach((b,k)=>b.onclick=()=>{data[day]=k;update();const s=t.cues[k];speak(s);feedback(t.days[day]+' · '+s+(data.includes(-1)?' Pick another day.':' Share your week!'),'correct')});
  by('clear').onclick=()=>{if(by('clear').textContent!=='Clear all five days?'){by('clear').textContent='Clear all five days?';feedback('Tap again to clear or choose a day to keep your entries.');return}data.fill(-1);day=0;update();feedback('Start a new week.')};
  update()
 }
 const render=({lands,flags,details,invite,sky,forecast,map,report,photos,post,compose,diary})[t.mode];
 render();return ()=>quiet()
}
