
'use strict';
function mountWeek(host,t,api){
 const {speak,icon,fx,done}=api,one=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
 const pic=(key,alt='')=>`<img src="art/${key}.webp" alt="${alt}" draggable="false">`;
 const hear=()=>`<div class="row ftHear"><button class="btn" data-hear>${icon('volume-2')}Listen</button><button class="btn white" data-show>${icon('eye')}Show words</button></div><div class="ftMsg" hidden></div>`;
 const btn=(n,body,cls='')=>`<button data-answer="${n}" class="ftChoice ${cls}">${body}</button>`;
 let i=0,seen=new Set(),study=t.mode==='days',fitted=[],picks=[],answered=false;
 const wrap=(n,title,help,body,tag='Round')=>{
  quiet();answered=false;
  host.innerHTML=`<section class="ftLesson"><div class="kicker count">${study?`${seen.size} of 7 days`:tag+' '+(i+1)+' of '+n}</div><h2>${title}</h2><p class="subtle">${help}</p>${body}<p class="feedback" role="status"></p><div class="row controls"><button class="btn" data-next disabled>${study?'Let’s practise':i===n-1?icon('check')+'Finish':'Next'}</button></div></section>`;
  one('[data-next]').onclick=()=>{if(study){study=false;draw()}else if(++i===n){quiet();done()}else draw()}
 };
 function reveal(s){
  let msg=one('.ftMsg');msg.textContent=s;
  one('[data-hear]').onclick=()=>speak(s);
  one('[data-show]').onclick=e=>{msg.hidden=!msg.hidden;e.currentTarget.innerHTML=icon(msg.hidden?'eye':'eye-off')+(msg.hidden?'Show words':'Hide words')}
 }
 const feedback=(s,kind='')=>{one('.feedback').className='feedback '+kind;one('.feedback').textContent=s};
 const success=(s,line)=>{answered=true;feedback(s,'correct');fx('yes');one('[data-next]').disabled=false;all('[data-answer]').forEach(b=>b.disabled=true);if(line)speak(line)};
 const retry=s=>{fx('no');feedback(s,'retry')};
 const wire=fn=>all('[data-answer]').forEach(b=>b.onclick=()=>fn(+b.dataset.answer,b));
 const selected=b=>{b.classList.add('ftOK');b.setAttribute('aria-pressed',true)};
 function days(){
  const order=study?[0,1,2,3,4,5,6]:[4,1,6,2,5,3,0],clue=t.cues[i];
  wrap(7,study?'This week':'Which day can you hear?',study?'Tap all seven cards. Listen and say each day.':'Listen and tap a day. You can hear it again.',(study?'':hear())+`<div class="ftDays">${order.map(j=>btn(j,`<span>${study?icon('volume-2'):t.order.indexOf(j)<i?icon('check'):'?'}</span><b>${ftDays[j]}</b>${study?pic(j<5?'ft-school':j===5?'ft-football':'ft-lake')+`<small>${j<5?'School':j===5?'Football match':'Trip to the lake'}</small>`:''}`,j>=5?'ftEnd':'')).join('')}</div>`,'Clue');
  if(!study){reveal(clue);all('[data-answer]').forEach(b=>{if(t.order.indexOf(+b.dataset.answer)<i){selected(b);b.disabled=true}});speak(clue)}
  wire((j,b)=>{
   if(study){seen.add(j);selected(b);speak(ftDays[j]);one('.count').textContent=seen.size+' of 7 days';feedback(ftDays[j]+' • '+(j<5?'School':j===5?'Football match':'Trip to the lake'));one('[data-next]').disabled=seen.size<7}
   else if(j===t.order[i]){selected(b);one(`[data-answer="${j}"] span`).innerHTML=icon('check');success('Yes! '+clue+'.',clue)}
   else {retry('Try again. It starts with '+clue[0]+'.');b.disabled=true;b.classList.add('ftWrong')}
  })
 }
 function stickers(){
  const clue=t.cues[i],j=t.things[i],person=t.kids[i],day=ftDays[t.days[i]];
  wrap(5,'What does '+person+' do?','Listen. Choose the picture, then the day.',`<div class="ftShelves">${t.kids.map((s,k)=>`<div class="${k===i?'current':''}"><b>${s}</b>${fitted[k]?pic(ftPhotos[t.things[k]])+`<small>${ftDays[t.days[k]]}</small>`:'<span>?</span>'}</div>`).join('')}</div>`+hear()+`<div class="ftShelves ftPick">${[4,2,0,7,3].map(m=>btn(m,pic(ftPhotos[m])+ftThings[m])).join('')}</div><div class="ftPills"></div>`,'Child');
  reveal(clue);
  wire((v,b)=>{
   if(v!==j){b.classList.add('ftWrong');b.disabled=true;retry('Listen to the action word again.');return}
   fx('yes');selected(b);all('.ftPick button').forEach(el=>el.disabled=true);
   one('.current span').outerHTML=pic(ftPhotos[j]);feedback('Which day?');
   one('.ftPills').innerHTML=ftDays.map((s,k)=>btn(k,s)).join('');
   all('.ftPills button').forEach(el=>el.onclick=()=>{
    if(+el.dataset.answer!==t.days[i]){el.classList.add('ftWrong');el.disabled=true;retry('Listen for the day at the end.');return}
    fitted[i]=true;selected(el);one('.current').insertAdjacentHTML('beforeend','<small>'+day+'</small>');success(clue,clue)
   })
  })
 }
 function pairs(){
  const j=t.order[i],group=t.schedule[j],many=group.length===2;let found=[];
  wrap(6,'When do we '+ftThings[j]+'?',many?'Find both days. Say each day as you choose it.':'Look at the picture. Say “It’s …” and choose the day.',`<div class="ftPair">${pic(ftPhotos[j])}<div><button class="btn white" data-a>${icon('volume-2')}Say the action</button><div class="ftPills">${ftDays.map((s,k)=>btn(k,s)).join('')}</div></div></div><details class="ftHelp"><summary>Look at the week</summary><div class="ftMini">${ftDays.map((s,k)=>`<span>${pic(ftPhotos[t.schedule.findIndex(v=>v.includes(k))])}${s}</span>`).join('')}</div></details>`,'Picture');
  one('[data-a]').onclick=()=>speak(ftThings[j]);
  wire((v,b)=>{
   b.disabled=true;
   if(!group.includes(v)){b.classList.add('ftWrong');retry('Look at the week for a clue.');return}
   found.push(v);selected(b);speak(ftDays[v]);
   if(found.length<group.length){feedback('Good! Find one more day.','correct');return}
   success('Yes! '+group.map(x=>ftDays[x]).join(' and ')+'.')
  })
 }
 function mystery(){
  let who=t.order[i],heard=new Set();
  const labels=['TV','Games','Swimming','Football'];
  wrap(4,'Who is speaking?','Ask all four questions. Tap each one to hear the reply. Then choose a name.',`<div class="ftMystery"><div>${t.questions.map((s,k)=>`<button data-q="${k}">${icon('volume-2')}<span>${s}</span><b>?</b></button>`).join('')}</div><table><thead><tr><th>Friend</th>${[6,2,0,3].map((j,k)=>`<th>${pic(ftPhotos[j])}${labels[k]}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r,k)=>`<tr><th>${t.names[k]}</th>${r.map(x=>`<td class="${x?'ftYes':'ftNo'}" aria-label="${x?'Yes':'No'}">${x?'✓':'✕'}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="ftPills">${t.names.map((s,k)=>btn(k,s)).join('')}</div>`,'Friend');
  all('[data-answer]').forEach(b=>b.disabled=true);
  all('[data-q]').forEach((b,k)=>b.onclick=()=>{
   let reply=t.rows[who][k]?'Yes, I do.':'No, I don’t.';
   speak(reply);b.classList.add('asked');b.lastElementChild.textContent=reply;heard.add(k);
   if(heard.size===4&&!answered){all('[data-answer]:not(.ftWrong)').forEach(el=>el.disabled=false);feedback('Which friend gave these answers?')}
  });
  wire((v,b)=>{if(v!==who){b.disabled=true;b.classList.add('ftWrong');retry('Compare all four answers with the chart.');return}selected(b);success('You found '+t.names[v]+'! Now swap roles.')})
 }
 function sequence(){
  wrap(6,'What happens next?','Read the sentences. Choose the one that goes with picture '+(i+1)+'.',`<div class="ftSequence">${pic('s'+((t.first||43)+i))}<div>${[3,0,5,2,4,1].map(k=>btn(k,'<b>'+(k<i?k+1:'?')+'</b>'+t.events[k],k<i?'ftOK':'')).join('')}</div></div>`,'Picture');
  all('.ftOK').forEach(b=>b.disabled=true);
  wire((v,b)=>{
   if(v!==i){b.disabled=true;b.classList.add('ftWrong');retry('Look at the picture and try again.');return}
   selected(b);b.firstElementChild.textContent=i+1;success('That’s right! '+t.events[i],t.events[i])
  })
 }
 function draw(){({days,stickers,pairs,mystery,sequence})[t.mode]()}
 draw()
}

