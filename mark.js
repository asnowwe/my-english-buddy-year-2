
/* Free time · A new practice interview and the class poem on pp. 64–65. */
const markLessons=(()=>{
 const look=[
  ['ft-mark','Where are the children?',['At school','At the beach','At the zoo'],0,'Find the school steps and the swings.'],
  ['ft-boys','What is the boy holding?',['A book','A football','A kite'],1,'Look for the black and white ball.'],
  ['ft-boys','What is the boy with the ball wearing?',['A hat','A watch','Glasses'],2,'Look at his eyes.'],
  ['ft-swings','How many swings are empty?',['Two','Four','Five'],0,'Count only the red seats with no one on them.'],
  ['ft-teacher','What colour is the teacher’s dress?',['Blue','Pink','Green'],1,'Look at her dress and the band in her hair.'],
  ['ft-school','Where is the girl by the doors?',['On a swing','In a tree','On the steps'],2,'Find the steps by the school doors.']
 ];
 const prompts=['What is the name of Mark’s school?','What is the name of Mark’s brother?','What is the name of Mark’s teacher?','How many days a week do they play football?','How many days a week do they go swimming?','How many days a week do they play computer games?'];
 const cues=['Hello, I’m Mark. I go to Park School.','My brother’s name is Ben.','My teacher is Miss Green.','We play football three days a week.','We go swimming two days a week.','We play computer games one day a week.'];
 const replies=['What school do you go to?','What’s your brother’s name?','Who’s your teacher?','How many days a week do you play football?','How many days a week do you go swimming?','How many days a week do you play computer games?'];
 const pics=['ft-school','ft-boys','ft-teacher','week-football','week-swim','week-computer'];
 const keys=[['Park','Park School'],['Ben'],['Green','Miss Green'],['3','three'],['2','two'],['1','one']];
 const names=['Mark','Park','Ben','Green'],clues=['My name','My school','My brother','My teacher'];
 const art=['ft-boys','ft-school','ft-boys','ft-teacher'];
 const days=['Mondays','Tuesdays','Wednesdays','Thursdays','Fridays','Saturdays','Sundays'];
 const acts=['play with friends','ride my bike','play computer games','play with toys','go swimming','watch TV','sleep','read books','play football','sing'];
 const items=['friends','bike','computer','toys','swim','tv','sleep','read','football','sing'].map(k=>'week-'+k);
 const phrases=days.slice(0,5).map((d,i)=>'On '+d+' I '+acts[i]+'.').concat('On Saturdays and Sundays I watch TV and sleep.');
 const poem=[...phrases,'That’s my perfect week.'];
 const task=(mode,title,icon,skill,props)=>({kind:'mark5',mode,title,icon,skill,...props});
 const page=(page,title,focus,tip,...tasks)=>({page,title,skills:'LSRW',focus,tip,tasks:tasks.map(t=>({...t,page}))});
 return [
  page(64,'At Mark’s school','Explore the school picture. Listen for three names and three numbers. Then pretend to be Mark.',
   'Use this new practice interview with the picture. The names and numbers come from our recording. Play each line twice. Ask pupils to write one name or number and then swap roles with a friend.',
   task('look','Look & find','book-open','RS',{look}),
   task('write','Listen & write','headphones','LW',{prompts,cues,pics,keys}),
   task('spell','Spell the names','pencil','RW',{names,clues,art,cues:[cues[0],...names.slice(1)]}),
   task('reply','Speak like Mark','mic','LS',{replies,cues,pics})),
  page(65,'My perfect week','Read and say the poem. Match the days to pictures. Write a poem about your own week.',
   'Read the poem together. Pause after the day and let the class finish each line. Point out the final s in Mondays. Pupils can choose real or imaginary activities for their own poem.',
   task('read','Read & say','volume-2','RS',{cues:poem,items}),
   task('match','Find the day','book-open','RS',{cues:phrases,days,items,acts,order:[3,5,0,4,2,1],options:[[3,0,1],[0,1,5],[2,0,4],[1,4,3],[2,4,0],[4,3,1]]}),
   task('lines','Build the lines','puzzle','LW',{phrases}),
   task('poet','My own poem','pencil','WS',{days,acts,items}))
 ];
})();

function mountMark(host,t,api){
 'use strict';
 if(t.mode==='lines')return buildWords(host,t,api);
 const {speak,done,icon,fx}=api;
 const $=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s)),get=k=>$(`[data-sv="${k}"]`),on=(k,fn)=>get(k).onclick=fn;
 const button=(k,html,cls='white',optional='')=>`<button type="button" class="btn ${cls}" data-sv="${k}" ${optional}>${html}</button>`;
 const image=(key,alt='')=>`<img src="art/${key}.webp" alt="${alt}" draggable="false">`;
 const line=s=>`<div class="row sv-line">${s}</div>`;
 const msg=(s='')=>`<p class="feedback" role="status">${s}</p>`;
 const main=(tag,title,help,body)=>{host.innerHTML=`<div class="sv mark5">${tag?`<div class="kicker count">${tag}</div>`:''}<h2>${title}</h2><p class="subtle">${help}</p>${body}</div>`};
 const note=(s,k='')=>{const e=$('.feedback');e.className='feedback '+k;e.textContent=s;if(k)fx(k==='correct'?'yes':'no')};
 const hear=(title='Listen')=>button('hear',icon('volume-2')+title,'lilac');
 const forward=(i,n)=>line(button('next',i+1===n?icon('check')+'Finish':'Next','','disabled'));
 const step=(n,cb)=>{get('next').disabled=false;on('next',()=>{quiet();if(++i===n)done();else cb()})};
 const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const choices=(labels,pics=[])=>`<div class="sv-choices">${labels.map((s,j)=>`<button class="sv-card" data-answer="${j}">${pics[j]?image(pics[j]):''}<span>${s}</span></button>`).join('')}</div>`;
 function pick(right,ok,hint){
  const opts=all('[data-answer]');
  opts.forEach((b,j)=>b.onclick=()=>{
   if(j!==right){b.disabled=true;b.classList.add('sv-wrong');note(hint,'retry');return}
   opts.forEach(x=>x.disabled=true);b.classList.add('sv-ok');ok()
  })
 }
 let i=0;
 const stage=(pic,body)=>`<div class="mk-stage">${image(pic)}<div>${body}</div></div>`;
 function look(){
  const [pic,q,opts,right,hint]=t.look[i];
  main(`Picture ${i+1} of 6`,q,'Find the clue. Choose your answer and say it.',stage(pic,choices(opts))+msg()+forward(i,6));
  pick(right,()=>{note('Yes! '+opts[right]+'.','correct');step(6,look)},hint)
 }
 function write(){
  const number=i>=3,word=number?'number':'name';
  const fill=(i===2?'Miss ':'')+`<input type="text" class="mk-text" maxlength="20" inputmode="${number?'numeric':'text'}" autocomplete="off" aria-label="Write a ${word}" spellcheck="false">`+(i===0?' School':'');
  main(`Mark’s interview · ${i+1} of 6`, t.prompts[i], `Listen to Mark. Write one ${word}.`,stage(t.pics[i],line(hear('Listen to Mark'))+`<div class="mk-fill">${fill}</div>`+line(button('check',icon('check')+'Check','')+button('hint',icon('eye')+'Show words')))+msg()+forward(i,6));
  const field=$('input');
  on('hear',()=>speak(t.cues[i]));
  on('hint',()=>note(t.cues[i]));
  field.onkeydown=e=>{if(e.key==='Enter'&&!get('check').disabled)get('check').click()};
  on('check',()=>{
   const s=field.value.trim().toLowerCase().replace(/\s+/g,' ').replace(/\.$/,'');
   if(!s){note('Write a '+word+' in the box first.');field.focus();return}
   if(!t.keys[i].some(v=>v.toLowerCase()===s)){
    note(number?'Listen for the number of days. Try again.':'Listen again. The name starts with '+t.keys[i][0][0]+'.','retry');field.focus();return
   }
   field.value=t.keys[i][0];field.disabled=get('check').disabled=true;
   note('Good listening! '+t.cues[i],'correct');step(6,write)
  })
 }
 function spell(){
  const name=t.names[i],pool=shuffle([...name]),picked=[];
  if(pool.join('')===name)pool.push(pool.shift());
  main(`Name ${i+1} of 4`,t.clues[i],'Listen. Tap the letters in order. Start with a capital letter.',
   stage(t.art[i],line(hear())+`<p class="mk-name" aria-live="polite"></p>`+
    line(pool.map((s,j)=>button('pick'+j,s,'white mk-letter')).join(''))+line(button('undo',icon('rotate-ccw')+'Undo')+button('check','Check','')))+msg()+forward(i,4));
  function draw(){
   $('.mk-name').textContent=picked.map(j=>pool[j]).join('')+'＿'.repeat(name.length-picked.length);
   pool.forEach((_,j)=>get('pick'+j).disabled=picked.includes(j));
   get('check').disabled=picked.length!==name.length;get('undo').disabled=!picked.length;note('')
  }
  on('hear',()=>speak(t.cues[i]));
  pool.forEach((_,j)=>on('pick'+j,()=>{picked.push(j);fx('tap');draw()}));
  on('undo',()=>{picked.pop();draw()});
  on('check',()=>{
   const k=picked.findIndex((j,p)=>pool[j]!==name[p]);
   if(k!==-1){picked.splice(k);draw();note('Try “'+name[k]+'” in space '+(k+1)+'.','retry');return}
   note('Yes! '+name+'. Say each letter.','correct');get('check').disabled=get('undo').disabled=true;step(4,spell)
  });draw()
 }
 function reply(){
  main(`Partner talk · ${i+1} of 6`,t.replies[i],'Be Mark. Ask a friend to read the question. Say your answer, then check it.',
   stage(t.pics[i],line(button('ask',icon('volume-2')+'Question','lilac'))+
   `<div class="mk-turn">Your turn, Mark!</div>`+line(button('model',icon('volume-2')+'Hear Mark','')+button('said',icon('mic')+'I said it','white','disabled')))+msg()+forward(i,6));
  on('ask',()=>speak(t.replies[i]));
  on('model',()=>{$('.mk-turn').textContent=t.cues[i];speak(t.cues[i]);get('said').disabled=false});
  on('said',()=>{note('Great! Swap roles and ask your friend.','correct');step(6,reply)})
 }
 function read(){
  const seen=new Set(),n=t.cues.length;
  main('Poetry corner','My perfect week','Tap each line to listen. Say it aloud. Then read the whole poem with a friend.',
    `<div class="mk-read"><div class="mk-page">${t.cues.map((s,j)=>button('line'+j,icon('volume-2')+s,'mk-verse','aria-pressed="false"')).join('')}</div><div class="mk-cover">${image('ft-poem','Illustrations from My perfect week')}</div></div>`+msg()+line(button('next',icon('check')+'I read the poem','','disabled')));
  const paint=()=>{note(seen.size===n?'Now say the whole poem.':seen.size+' of '+n+' lines heard.');get('next').disabled=seen.size<n};
  t.cues.forEach((s,j)=>on('line'+j,()=>{
   all('.mk-verse').forEach(b=>b.classList.remove('mk-current'));const b=get('line'+j);
   b.classList.add('mk-current');
   speak(s,()=>{b.classList.remove('mk-current');seen.add(j);b.setAttribute('aria-pressed','true');paint()})
  }));
  on('next',()=>{quiet();done()});paint()
 }
 function match(){
  const k=t.order[i],opts=t.options[i],day=j=>j===5?'Saturdays and Sundays':t.days[j];
  const art=image(t.items[k])+(k===5?image(t.items[6]):'');
  main(`Picture ${i+1} of 6`,'Which day goes with the picture?','Think of the poem. Choose the day or days. Then read the line aloud.',
   `<div class="mk-days">${art}</div><h3>On … I ${t.acts[k]}${k===5?' and sleep':''}.</h3>`+choices(opts.map(day))+msg()+forward(i,6));
  pick(opts.indexOf(k),()=>{note(t.cues[k],'correct');speak(t.cues[k]);step(6,match)},'Listen for the day and try again.');
  all('[data-answer]').forEach((x,j)=>{if(opts[j]!==k)x.addEventListener('click',()=>speak(t.cues[k]))})
 }
 function poet(){
  const answers=t.days.map(()=>'');
  let j=0;
  function edit(){
   const d=t.days[j],last=j===6;
   main(`My poem · ${j+1} of 7`,'On '+d+' I …','Pick an activity or write your own. Read the line aloud.',
     `<div class="mk-bank">${t.acts.map((s,k)=>button('act'+k,image(t.items[k])+s,'mk-tile')).join('')}</div>
     <label class="mk-fill">On ${d} I <input class="mk-text" type="text" autocomplete="off" maxlength="45" placeholder="play with friends" aria-label="My activity on ${d}">.</label>`+
     msg()+line((j?button('back','Back'):'')+button('next',last?'See my poem':'Next day','')));
   const field=$('input');field.value=answers[j];
   function change(){
    answers[j]=field.value.trim().replace(/[.!?]+$/,'').replace(/^I\s+/i,'').trim();
    t.acts.forEach((a,k)=>get('act'+k).setAttribute('aria-pressed',String(answers[j]===a)));
    get('next').disabled=!/[a-z]/i.test(answers[j])
   }
   field.oninput=change;change();
   t.acts.forEach((s,k)=>on('act'+k,()=>{field.value=s;change();fx('tap')}));
   if(j)on('back',()=>{--j;edit()});on('next',()=>{if(last)show();else{++j;edit()}})
  }
  function show(){
   main('Poetry corner','My perfect week','Read your poem to a friend. Tap any line to change it.',
    `<div class="mk-page mk-own">${list(7,k=>button('edit'+k,'','mk-verse'))}<b>That’s my perfect week.</b></div>`+
    line(button('finish',icon('check')+'I shared my poem','')));
   answers.forEach((s,k)=>{get('edit'+k).textContent='On '+t.days[k]+' I '+s+'.';on('edit'+k,()=>{j=k;edit()})});
   on('finish',done)
  }
  edit()
 }
 ;({look,write,spell,reply,read,match,poet})[t.mode]();
}

