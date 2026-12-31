
/* Free time — pages 66–67. Keep anonymous responses within this tab. */
const surveyLessons=(()=>{
 const ideas=['Have fun.','Eat healthy food.','Keep fit.','Do sport.','Learn new things.','Sleep.'];
 const order=[3,1,5,2,4,0];
 const questions=['How do you have fun?','How do you keep fit?','How do you learn new things?'];
 const answers=['I play with my friends.','I ride my bike.','I read books.'];
 const pics=['week-friends','week-bike','week-read'];
 const scenes=['Eat fruit and drink milk.','Play badminton.','Go to bed at eight.','Have lots of sweets.','Watch TV late at night.','Stay up until midnight.'];
 const phrases=['I eat fruit.','I play badminton.','I go to bed at eight.','I drink milk.','I ride my bike.','I read books.'];
 const acts=['do sport','watch TV','play with friends','read books','play computer games'];
 const times=['1–2','3–4','5–6','7+'],words=['four','two','seven','six','three'];
 const ask=acts.map(x=>'How many hours a week do you '+x+'?');
 const say=acts.map((x,j)=>'I '+x+' '+words[j]+' hours a week.');
 const sample=[[2,4,3,1],[4,3,2,1],[1,2,3,4],[3,3,3,1],[5,3,2,0]];
 const read=[
  [0,'How many children do sport for 3–4 hours?',4],
  [0,'How many children do sport for 7+ hours?',1],
  [0,'Which group has the most children?','3–4'],
  [1,'How many children watch TV for 1–2 hours?',4],
  [1,'How many children watch TV for 5–6 hours?',2],
  [1,'How many children answered the TV question?',10]
 ];
 const task=(mode,title,icon,skill,props)=>({kind:'survey',mode,title,icon,skill,...props});
 const page=(page,title,focus,tip,...tasks)=>({page,title,skills:'LSRW',focus,tip,tasks:tasks.map(t=>({...t,page,...(page===67?{acts,times,sample}:{})}))});
 return [
 page(66,'I’m healthy!','Listen for six ideas from the poster. Talk about what you do and sort six pictures.',
 'Read each line and ask pupils to mime it. Discuss what the children do in each picture. Look for the moon and the clocks. Talk about habits without judging the children.',
 task('ideas','Listen & read','headphones','LR',{ideas,order,cues:order.map(n=>ideas[n])}),
 task('talk','Ask a friend','mic','LS',{questions,answers,art:pics,cues:questions.flatMap((s,j)=>[s,answers[j]])}),
 task('sort','Healthy or not?','heart','RS',{scenes,order:[4,1,2,5,0,3]}),
 task('build','Build & say','puzzle','WS',{phrases})),
 page(67,'Our class survey','Ask about five activities. Record weekly hours, build a bar chart and tell a friend what you find.',
 'Practise with the five example answers. Then interview one friend at a time or use the example class. Record a zero separately if needed. Use no names. Responses last until the page is reloaded. The last activity uses the example class.',
 task('hours','Listen for hours','headphones','LS',{cues:say,ask,keys:[1,0,3,2,1]}),
 task('poll','Class survey','clipboard-list','SW',{cues:ask}),
 task('chart','Make a chart','pencil','RW',{}),
 task('report','Read & report','book-open','RS',{read}))
 ];
})();
const surveySession={rows:[],preview:false,activity:0};
function mountSurvey(host,t,api){
 'use strict';
 if(t.mode==='build')return buildWords(host,t,api);
 const {speak,done,icon,fx}=api,session=surveySession;
 const $=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s)),get=k=>$(`[data-sv="${k}"]`),on=(k,fn)=>get(k).onclick=fn;
 const button=(k,html,cls='white',optional='')=>`<button type="button" class="btn ${cls}" data-sv="${k}" ${optional}>${html}</button>`;
 const image=(key,alt='')=>`<img src="art/${key}.webp" alt="${alt}" draggable="false">`;
 const line=s=>`<div class="row sv-line">${s}</div>`;
 const msg=(s='')=>`<p class="feedback" role="status">${s}</p>`;
 const main=(tag,title,help,body)=>{host.innerHTML=`<div class="sv">${tag?`<div class="kicker count">${tag}</div>`:''}<h2>${title}</h2><p class="subtle">${help}</p>${body}</div>`};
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
 function poster(){
  const seen=new Set(),cards=t.ideas.map((s,j)=>`<button class="sv-card" data-idea="${j}">${icon('volume-2')} ${s}</button>`).join('');
  main('0 of 6 ideas','Read the poster.','Tap all six ideas. Listen and say each one.',image('survey-poster','Six ideas from page 66')+`<div class="sv-ideas">${cards}</div>`+msg('Point to an object on the poster.')+line(button('next','Let’s practise','','disabled')));
  all('[data-idea]').forEach((b,j)=>b.onclick=()=>{
   seen.add(j);b.classList.add('sv-ok');speak(t.ideas[j]);$('.count').textContent=seen.size+' of 6 ideas';
   note('Say it! '+t.ideas[j]);get('next').disabled=seen.size!==6;
  });
  on('next',ideaTest)
 }
 function ideaTest(){
  const lineText=t.cues[i],j=t.order[i],keys=shuffle([j,(j+1)%6,(j+4)%6]);
  main(`Clue ${i+1} of 6`,'Which idea can you hear?','Choose the words. Say them to a friend.',line(hear()+button('help',icon('eye')+'Show words'))+choices(keys.map(k=>t.ideas[k]))+msg()+forward(i,6));
  on('hear',()=>speak(lineText));on('help',()=>note(lineText));speak(lineText);
  pick(keys.indexOf(j),()=>{get('help').disabled=true;note('Yes! '+lineText,'correct');step(6,ideaTest)},'Listen again. What is the first word?')
 }
 function talk(){
  const order=[1,2,0],s=t.questions[i],a=t.answers[i];
  main(`Question ${i+1} of 3`,s,'Look at the picture. Pick the matching answer. Then ask a friend.',
   `<div class="sv-talk">${image(t.art[i])}<div>${hear('Hear the question')}${choices(order.map(j=>t.answers[j]))}</div></div>`+
   msg()+line(button('answer','Hear the answer','white','hidden')+button('next',i===2?'I said it!':'Next','','disabled')));
  on('hear',()=>speak(s));on('answer',()=>speak(a));
  pick(order.indexOf(i),()=>{note('Great! Take turns. Try your own answer, too.','correct');get('answer').hidden=false;speak(a);step(3,talk)},'Find the words for this picture.')
 }
 function sort(){
  const n=t.order[i],yes=n<3;
  main(`Picture ${i+1} of 6`,'Healthy or unhealthy?','Look at this habit. Say the words and choose a group.',
   `<div class="sv-scene">${image('survey-'+(n+1),t.scenes[n])}<strong>${t.scenes[n]}</strong></div>`+
   choices(['Healthy','Unhealthy'])+msg()+forward(i,6));
  pick(yes?0:1,()=>{
   note(['Yes! Eating fruit is on the healthy side.','Yes! Badminton is a sport.','Yes! Look at the clock. It’s eight.','Yes! Look at all those sweets.','Yes! The moon shows it’s late.','Yes! The clock shows midnight.'][n],'correct');step(6,sort)
  },['Look at the fruit.','Think about keeping fit.','The child is asleep at eight.','Look at how many sweets there are.','Is it late at night?','What time is it?'][n])
 }
 function hours(){
  main(`Question ${i+1} of 5`,t.ask[i],'Listen to Mia. Pick the group for her answer.',
   line(button('ask','Hear the question')+hear('Hear Mia')+button('help','Show words'))+
   choices(t.times.map(x=>x+' hours'))+msg()+forward(i,5));
  on('ask',()=>speak(t.ask[i]));on('hear',()=>speak(t.cues[i]));on('help',()=>note(t.cues[i]));
  pick(t.keys[i],()=>{note('Say it! '+t.cues[i],'correct');get('help').disabled=true;speak(t.cues[i]);step(5,hours)},'Listen for the number. Seven or more goes in 7+.')
 }
 const name=s=>s[0].toUpperCase()+s.slice(1);
 const scores=(j,example=session.preview)=>example?t.sample[j]:t.times.map((_,k)=>session.rows.filter(a=>a[j]===k).length);
 const zero=j=>session.rows.filter(a=>a[j]===4).length;
 const groupLine=n=>n===1?'1 friend':n+' friends';
 function poll(){
  let edit=null,row=Array(5).fill(null);
  function draw(){
   const size=session.rows.length,labels=t.times.concat('0'),mode=edit===null?'Friend '+(size+1):'Edit friend '+(edit+1);
   const table=`<table class="sv-table"><thead><tr><th scope="col">Hours a week</th>${labels.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${t.acts.map((a,j)=>`<tr><th scope="row"><button data-question="${j}" aria-label="${t.cues[j]}">${icon('volume-2')}${name(a)}</button></th>${labels.map((s,k)=>`<td><button data-cell="${j}-${k}" aria-label="${a}, ${s} hours" aria-pressed="${row[j]===k}">${row[j]===k?'✓':''}</button></td>`).join('')}</tr>`).join('')}</tbody></table>`;
   const added=session.rows.map((a,r)=>button('edit'+r,'Friend '+(r+1),'white',`aria-label="Edit friend ${r+1}"`)).join('');
   main(mode,'How many hours a week do you …?','Ask a friend. Tap one box in each row. Use 0 for none.',table+line(button('save',edit===null?'Add this friend':'Save changes','',row.includes(null)?'disabled':'')+(edit!==null?button('cancel','Cancel'):''))+
   msg(size?groupLine(size)+' added. Select a friend below to edit.':'Work alone? Try the example class.')+
   (size?`<div class="sv-edit">${added}</div>`:'')+line(button('sample','Use example class','lilac')+button('next',icon('check')+'Finish survey','',size&&!row.some(v=>v!==null)?'':'disabled')));
   all('[data-cell]').forEach(b=>b.onclick=()=>{
    const [j,k]=b.dataset.cell.split('-').map(Number);row[j]=k;fx('tap');
    all('[data-cell]').filter(x=>x.dataset.cell.startsWith(j+'-')).forEach(x=>{x.setAttribute('aria-pressed',x===b);x.textContent=x===b?'✓':''});
    get('save').disabled=row.includes(null);get('next').disabled=true;
    if(!get('cancel')){const cancel=document.createElement('button');cancel.className='btn white';cancel.textContent='Clear choices';cancel.dataset.sv='cancel';get('save').parentNode.append(cancel);cancel.onclick=()=>{row.fill(null);draw()}}
    note(row.includes(null)?row.filter(v=>v!==null).length+' of 5 answers.':'All five answers are ready. Save this row.')
   });
   all('[data-question]').forEach((b,k)=>b.onclick=()=>{note(t.cues[k]);speak(t.cues[k])});
   on('save',()=>{if(edit===null)session.rows.push([...row]);else session.rows[edit]=[...row];session.preview=false;edit=null;row.fill(null);draw();fx('yes')});
   if(get('cancel'))on('cancel',()=>{edit=null;row.fill(null);draw()});
   session.rows.forEach((a,k)=>on('edit'+k,()=>{edit=k;row=[...a];draw()}));
   on('sample',()=>{session.preview=true;main('10 children','Example class','Read the survey. How many children do sport for three or four hours?',
     `<table class="sv-table"><thead><tr><th>Activity</th>${t.times.map(a=>`<th>${a}</th>`).join('')}</tr></thead><tbody>${t.acts.map((a,j)=>`<tr><th scope="row">${name(a)}</th>${t.sample[j].map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`+choices([2,3,4])+msg('Each column shows hours a week.')+line(button('back','My survey')+button('next','Finish survey','','disabled')));
    on('back',()=>{session.preview=false;draw()});pick(2,()=>{note('Four children do sport for three or four hours a week.','correct');get('next').disabled=false},'Find the top row and the 3–4 column.');on('next',done)
   });
   on('next',()=>{session.preview=false;done()})
  }
  draw()
 }
 function plot(title,values,scale){
  return `<figure class="sv-figure"><figcaption>${name(title)} · Number of children</figcaption><div class="sv-plot">${values.map((v,k)=>`<div class="sv-column"><div class="sv-bar"><div style="height:${v/scale*100}%"><strong>${v}</strong></div></div><b>${t.times[k]}</b></div>`).join('')}</div><div>Hours a week</div></figure>`
 }
 function chart(){
  if(!session.rows.length)session.preview=true;
  let j=session.activity;
  function draw(){
   const demo=session.preview,values=scores(j),other=demo?0:zero(j),max=Math.max(1,...values),choices=t.acts.map((a,n)=>button('act'+n,name(a),'white',`aria-pressed="${j===n}"`)).join('');
   const entry=t.times.map((a,k)=>`<label><b>${a} hours</b><strong>${values[k]}</strong><input type="number" min="0" max="${max}" step="1" inputmode="numeric" placeholder="?" aria-label="Children in ${a} hours"></label>`).join('');
   main(demo?'Example class':'My survey','Build a bar chart.','Choose an activity. Copy the number of children into each box.',
   `<div class="sv-edit">${choices}</div><div class="sv-build"><div><h3>${name(t.acts[j])}</h3><div class="sv-entry">${entry}</div>${other?`<p>${other} chose 0 hours. Count them separately.</p>`:''}</div><div class="sv-preview">${plot(t.acts[j],[0,0,0,0],max)}</div></div>`+
    msg('Enter 0 for an empty group.')+line((session.rows.length?button('swap',demo?'My survey':'Example class'):'' )+button('check','Check my chart','lilac')+button('next','Finish','','disabled')));
   t.acts.forEach((a,n)=>on('act'+n,()=>{j=n;session.activity=j;draw()}));
   if(get('swap'))on('swap',()=>{session.preview=!demo;draw()});
   const inputs=all('input');
   const redraw=()=>{$('.sv-preview').innerHTML=plot(t.acts[j],inputs.map(b=>b.checkValidity()?+b.value:0),max);get('next').disabled=true;note('Look at the bars. Does each one match?')};
   inputs.forEach(b=>b.oninput=redraw);
   on('check',()=>{
    const wrong=inputs.findIndex((b,k)=>!b.value||!b.checkValidity()||+b.value!==values[k]);
    if(wrong>=0){note('Check the '+t.times[wrong]+' hours group. Copy the number beside it.','retry');inputs[wrong].focus();return}
    const n=values.indexOf(Math.max(...values)),w=values[n],subject=w===0?'No children':w===1?'One child':w+' children',action=w===1?['does sport','watches TV','plays with friends','reads books','plays computer games'][j]:t.acts[j];
    note('Say it! '+subject+' '+action+' for '+['one or two','three or four','five or six','seven or more'][n]+' hours a week.','correct');get('next').disabled=false
   });
   on('next',done)
  }
  draw()
 }
 function report(){
  const [j,q,a]=t.read[i],opts=typeof a==='number'?shuffle([a,a+1,a===1?3:a-1]):t.times;
  main(`Example class · ${i+1} of 6`,q,'Read the bar chart. Choose an answer.',plot(t.acts[j],t.sample[j],4)+choices(opts.map(v=>v+(typeof a==='string'?' hours':'')))+msg()+forward(i,6));
  pick(opts.indexOf(a),()=>{note(['Four children do sport for three or four hours.','One child does sport for seven or more hours.','The 3–4 hours group is the biggest.','Four children watch TV for one or two hours.','Two children watch TV for five or six hours.','Ten children answered. Tell a friend one result.'][i],'correct');step(6,report)},i===5?'Add all four bars together.':'Look at the labels and read the bars again.')
 }
 ({ideas:poster,talk,sort,hours,poll,chart,report})[t.mode]()
}

