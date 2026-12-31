
/* Pet show — classroom positions, animal groups and pair work. */
const positionLessons=(()=>{
 const animalPlaces=['lizard on the bag','rat under the desk','rat on the book','spider in the pencil case','spider under the book','frog on the bag','lizard in the pencil case','cat on the book','frog in the bag','cat under the desk'];
 const scenes=animalPlaces.map((s,i)=>({name:s.split(' ')[0],place:s.split(' ')[1],pic:'pos'+(i+1),sound:'The '+s.replace(' ',' is ')+'.'}));
 const groups=['Six spiders on the pencil case','Nine rats in the desk','Seven cats under the desk','Three lizards in the bag','Two elephants on the ruler','Four dogs on the desk','Eight ducks on the books','Ten frogs under the chair'].map(s=>{
   const [n,name,place]=s.split(' ');
   return {n,name,place,pic:'pos-'+name,sound:s.replace(' '+place+' ',' are '+place+' ')+'.'};
 });
 const lesson=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const task=(kind,title,icon,skill,props)=>({kind,title,icon,skill,...props});
 const play=(title,icon,skill,mode,props)=>task('posPlay',title,icon,skill,{mode,...props});
 const quiz=(title,items)=>task('pick',title,'circle-help','LRS',{lead:'Look at the picture. Choose the missing word. Say the sentence.',items:items.map(a=>({ask:a.sound.replace(` ${a.place} `,' ___ '),opts:[a.place,...['in','on','under'].filter(w=>w!==a.place)],pic:a.pic,sound:a.sound,hint:'Listen again. Try “'+a.place+'”.'}))});
 const order=[3,7,1,8,4,0,9,2,6,5];
 const frogClues=['The green frog is on the desk.','The yellow frog is in the desk.','The red frog is under the desk.'];
 const model=['in','on','under'].map(w=>'The lizard is '+w+' the bag.');
 const clock=[6,0,3,7,2,5,4,1];
 return [
   lesson(35,'Where is the frog?','LSRW','Listen for in, on and under. Describe an animal’s place and match ten clues to pictures.','Use a toy and a bag. Place the toy inside, on top and underneath. Let a child move it as the class speaks. In the desk means inside the drawer. For the picture game, let pupils take turns to call out a clue.',
     play('Place the frogs','headphones','LR','frogs',{cues:frogClues}),
     play('In, on or under?','circle-help','LRS','words',{model,items:[6,2,9,5,8,4].map(i=>scenes[i])}),
     play('Picture hunt','text-search','LS','hunt',{scenes,order,cues:order.map(i=>scenes[i].sound)}),
     task('build','Build a sentence','puzzle','RW',{phrases:[0,1,3,7,8,9].map(i=>scenes[i].sound)})),
   lesson(36,'Count the animals','LSRW','Clap a new animal chant. Count groups of animals, then tell a friend where they are.','Model the actions with small hand movements. In the book picture there are eight ducks, including two partly visible at the right edge. Help children point to each head once. Use are with two or more animals.',
     task('chant','Animal chant','music-2','LS',{lines:['Two elephants sway from side to side.','Three lizards in a bag can hide.','Four dogs dance on a desk.','Eight ducks flap. Now take a rest!']}),
     play('How many?','circle-help','RS','count',{items:groups}),
     quiz('Where are they?',[1,0,2,3,5,7,4,6].map(i=>groups[i])),
     play('Listen & describe','mic','LS','hunt',{scenes:groups,order:clock,cues:clock.map(i=>groups[i].sound)}))
 ];
})();
function mountPositions(host,t,api){
 const {fx,icon,speak}=api;
 const one=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
 let i=0;
 const hint=`<button class="btn white" id="posWords">${icon('eye')}Show words</button>`;
 function helpers(text){
   one('#listen').onclick=()=>speak(text);
   const b=one('#posWords');
   if(b)b.onclick=()=>{const a=one('.pos-script');a.hidden=!a.hidden;b.innerHTML=icon(a.hidden?'eye':'eye-off')+(a.hidden?'Show words':'Hide words')};
 }
 function report(s,ok=false){
   const m=one('.feedback');m.className='feedback '+(ok?'correct':'retry');m.textContent=s;
   fx(ok?'yes':'no');
 }
 function nav(n,draw,title='Next'){
   const b=one('#next');b.disabled=true;
   if(title!=='Next')b.innerHTML=icon('check')+title;
   b.onclick=()=>{if(++i===n)api.done();else draw()};
 }
 const feedback=(n)=>`<p role="status" class="feedback"></p><div class="row">${nextBtn(i===n-1)}</div>`;
 function frog(j){
   return `<svg class="pos-frog" aria-hidden="true" viewBox="0 0 100 88" fill="${['#69c85b','#ffd43e','#f65352'][j]}" stroke="#18384e" stroke-width="3" stroke-linecap="round">
    <ellipse cx="50" cy="80" rx="45" ry="6" fill="#16375825" stroke="none"/>
    <ellipse cx="18" cy="63" rx="15" ry="13"/><ellipse cx="82" cy="63" rx="15" ry="13"/>
    <ellipse cx="50" cy="55" rx="30" ry="24"/><ellipse cx="50" cy="60" rx="17" ry="16" fill="#fffbd9" stroke="none"/>
    <path d="M26 56q-7 16-12 20q-5 7 18 3l3-13m39-10q7 16 12 20q5 7-18 3l-3-13"/>
    <path d="M12 32Q10 0 31 3Q42 3 45 12L55 12Q58 3 69 3Q90 0 88 32C102 66 -2 66 12 32Z"/>
    <g fill="#fff"><circle cx="30" cy="21" r="12"/><circle cx="70" cy="21" r="12"/></g>
    <g fill="#153653"><circle cx="32" cy="22" r="5"/><circle cx="68" cy="22" r="5"/></g>
    <path d="M38 39Q50 51 62 39" fill="none"/><path d="M20 37h8m44 0h8" stroke="#ff9783" stroke-width="6"/></svg>`;
 }
 function frogs(){
   const n=3,clue=t.cues[i],col=['green','yellow','red'][i];
   host.innerHTML=`${count(i,n,'Frog')}<h2>Where does the ${col} frog go?</h2>
     <p class="subtle">Listen. Tap a spot to put the frog on, in or under the desk.</p>
     <div class="pos-layout"><div class="pos-desk">
      <img src="art/pos-desk.webp" alt="A desk with an open drawer">
      ${['on','in','under'].map((p,j)=>`<button class="pos-spot pos-${p}" aria-label="${p} the desk" ${j<i?'disabled':''}>${j<i?frog(j):'<span>'+p+'</span>'}</button>`).join('')}
     </div><div><div class="pos-wait">${frog(i)}</div><div class="row">${listenBtn()}${hint}</div><p class="pos-script" hidden>${clue}</p>${feedback(n)}</div></div>`;
   helpers(clue);nav(n,frogs);speak(clue);
   all('.pos-spot').forEach((b,j)=>b.onclick=()=>{
     if(i!==j){report(['Try the top of the desk.','Look inside the drawer.','Look below the desk.'][i]);return}
     b.innerHTML=frog(i);one('.pos-wait').hidden=true;
     all('.pos-spot').forEach(k=>k.disabled=true);report(clue,true);speak(clue);
     one('#next').disabled=false;
   });
 }
 function hunt(){
   const n=t.scenes.length,a=t.order[i],clue=t.cues[i],pair=t.page===36;
   host.innerHTML=`${count(i,n,'Clue')}<h2>${pair?'Which group?':'Which picture?'}</h2>
   <p class="subtle">${pair?'Listen. Choose the animals. Tell a friend how many and where.':'Listen and pick a picture. Say its number and the whole sentence.'}</p>
   <div class="row pos-bar">${listenBtn()}${hint}</div><p class="pos-script" hidden>${clue}</p>
   <div class="pos-grid ${pair?'pos-groups':''}">${t.scenes.map((s,j)=>{
    let used=t.order.indexOf(j)<i;
    return `<button aria-label="Picture ${j+1}" class="pos-cell ${used?'pos-yes':''}" ${used?'disabled':''}><img src="art/${s.pic}.webp" alt="">${pair?`<strong>${j+1}</strong>`:''}${used?'<b>'+icon('check')+'</b>':''}</button>`;
   }).join('')}</div>${feedback(n)}`;
   helpers(clue);nav(n,hunt,pair?'I said it!':'Next');speak(clue);
   all('.pos-cell').forEach((b,j)=>b.onclick=()=>{
    if(a!==j){report('Look for the '+t.scenes[a].name+'. Listen again.');b.classList.add('pos-again');return}
    b.classList.add('pos-yes');b.insertAdjacentHTML('beforeend','<b>'+icon('check')+'</b>');
    all('.pos-cell').forEach(el=>el.disabled=true);report('Number '+(a+1)+'. '+clue,true);speak(clue);
    one('#next').disabled=false;
   });
 }
 function choice(){
   const isCount=t.mode==='count',a=t.items[i],n=t.items.length,answer=isCount?a.n:a.place;
   const names=['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'];
   const choices=isCount?[2,3,4,5,6,7,8,9,10]:['in','on','under'];
   host.innerHTML=`${count(i,n,'Picture')}<h2>${isCount?'How many '+a.name+'?':a.sound.replace(' '+a.place+' ',' ___ ')}</h2>
   <p class="subtle">${isCount?(a.name==='ducks'?'Count the two ducks at the right edge too.':'Point to each head once. Tap the number.'): 'Choose a word. Say the sentence out loud.'}</p>
   <div class="pos-layout"><img class="pos-clue" src="art/${a.pic}.webp" alt="Picture ${i+1}"><div>
   ${isCount?'':`<div class="row pos-bar">${listenBtn()}</div>`}
   <div class="pos-answers ${isCount?'pos-gridnums':''}">${choices.map(k=>`<button class="pos-answer">${isCount?'<span>'+k+'</span>'+names[k].toLowerCase():k}</button>`).join('')}</div>
   ${isCount?`<div class="row pos-bar">${listenBtn('Listen for help')}</div>`:''}
   ${feedback(n)}</div></div>`;
   helpers(a.sound);nav(n,choice);
   all('.pos-answer').forEach((b,j)=>b.onclick=()=>{
    const value=isCount?names[choices[j]]:choices[j];
    if(value!==answer){b.disabled=true;b.classList.add('pos-again');report(isCount?'Count again or listen for help.':'Listen again. Where is the '+a.name+'?');return}
    b.classList.add('pos-yes');all('.pos-answer').forEach(b=>b.disabled=true);
    report(a.sound,true);speak(a.sound);one('#next').disabled=false;
   });
 }
 if(t.mode==='words'){
   const labels=['in','on','under'];
   host.innerHTML=`<h2>Where is the lizard?</h2><p class="subtle">Tap all three words. Repeat the sentence. Use your hand as a lizard and a real bag.</p>
   <div class="pos-demo"><div class="pos-bag" data-where="on" role="img" aria-label="A lizard on a bag"><span></span><img src="art/pet-lizard.webp" alt=""><b></b></div><div><span class="kicker">Listen and do</span>
   <p class="pos-model" aria-live="polite">The lizard is ___ the bag.</p>
   <div class="pos-answers">${labels.map(w=>`<button class="pos-answer">${w}</button>`).join('')}</div>
   <p class="feedback" role="status">Start with any word.</p><button class="btn" id="goPos" disabled>Try the quiz ${icon('play')}</button></div></div>`;
   const heard=new Set();
   all('.pos-answer').forEach((b,j)=>b.onclick=()=>{
    heard.add(j);b.classList.add('pos-yes');one('.pos-model').textContent=t.model[j];
    one('.pos-bag').dataset.where=labels[j];
    one('.pos-bag').setAttribute('aria-label',t.model[j]);
    one('.feedback').textContent=['Put your hand inside your bag.','Rest your hand on your bag.','Put your hand below your bag.'][j];
    one('#goPos').disabled=heard.size<3;speak(t.model[j])
   });
   one('#goPos').onclick=choice;
 }else if(t.mode==='count')choice();else if(t.mode==='frogs')frogs();else hunt();
}

