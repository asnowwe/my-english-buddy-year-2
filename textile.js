'use strict';
/* Unit 7 • Material, source and properties in the examples on pp. 90–91. */
const textile7=(()=>{
 const voice=
[
"Cotton comes from plants.",
"Leather can come from cows.",
"Wool comes from sheep.",
"woollen socks",
"leather shoes",
"cotton shorts",
"a woollen sweater",
"a cotton T-shirt",
"a leather jacket",
"a woollen hat",
"a leather belt",
"a cotton cap",
"a cotton apron",
"leather boots",
"woollen gloves",
"Cotton is cool.",
"Leather is strong.",
"Wool is warm.",
"It’s hot. I need a cool T-shirt.",
"I need a strong belt.",
"It’s cold. I need a warm hat.",
"Look at the cotton shorts. Cotton is cool.",
"Look at the leather shoes. Leather is strong.",
"Look at the woollen socks. Wool is warm.",
"You can see a fly on your jeans.",
"Catch the fly.",
"Open the window.",
"Put the fly outside.",
"Turn around.",
"Oh no! The fly is on your nose.",
"Put the bird outside.",
"Catch the ball.",
"Open the door.",
"Put the ball outside.",
"Put on your cap.",
"Touch your nose."
]
 ;
 return {
   facts:voice.slice(0,3),phrases:voice.slice(3,15),statements:voice.slice(15,18),
   clues:voice.slice(18,21),models:voice.slice(21,24),story:voice.slice(24,30),mime:voice.slice(30),
   fabrics:['cotton','leather','wool'],sources:['plants','cows','sheep'],features:['cool','strong','warm'],
   labels:['socks','shoes','shorts','sweater','T-shirt','jacket','hat','belt','cap','apron','boots','gloves'],
   groups:[2,1,0,2,0,1,2,1,0,0,1,2],pictures:[4,1,3,5,2,0],lines:[4,3,1,5,2,0]
 }
})();
const textilePages=(()=>{
 const h=textile7,by=(xs,ids)=>ids.map(j=>xs[j]);
 const task=(mode,title,icon,skill,props={})=>({kind:'textile7',mode,title,icon,skill,...props});
 const page=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 return [
  page(90,'Materials','LSRW','Find out where cotton, leather and wool come from. Match twelve things to their materials.',
   'Bring a piece of cotton, a leather belt and a ball of wool if available. Point to the sources. Use “wool” for the material and “woollen” before the clothes. The labels describe these examples. Other socks may be made of cotton.',
   task('source','From farm to fabric','headphones','LR',{cues:by(h.facts,[2,0,1]),order:[2,0,1],sources:h.sources}),
   task('match','Match the clothes','sprout','RS',{cues:h.phrases.slice(0,6),order:h.groups.slice(0,6),sources:h.sources}),
   task('tag','Read the labels','swatch-book','LS',{cues:h.phrases.slice(6),order:h.groups.slice(6),labels:h.labels.slice(6),words:h.fabrics}),
   task('trace','Trace the materials','pencil','WR',{words:h.fabrics,sources:h.sources})),
  page(91,'Cool, strong or warm?','RWSL','Describe three materials. Make a poster and present it to a friend.',
   'Compare the materials on page 90. Check each caption, then sort two examples under each heading. Use paper and clean fabric scraps or draw the items. In the app, print the completed poster before leaving the activity.',
   task('feature','Find the right word','book-open','RS',{cues:by(h.statements,[2,1,0]),order:[2,1,0],words:h.features}),
   task('write','Listen & write','pencil-line','LW',{cues:h.clues,words:h.features,items:[4,7,6],statements:h.statements}),
   task('poster','My materials poster','palette','RS',{words:h.features,labels:h.phrases,groups:h.groups}),
   task('talk','Show & tell','users-round','SL',{cues:h.models,items:[2,1,0],words:h.features})),
  page(92,'Catch the fly!','LSRW','Act out a fly story. Put six pictures and six sentences in order. Give your own commands.',
   'Mime everything. Stay seated or leave space to turn. Pretend to open a window and catch the fly. Use the six sentences for a fresh retelling. Swap the fly for a bird or a ball and invite pupils to give their partner a new command.',
   task('listen','Listen & number','ear','LS',{cues:h.story,order:h.pictures}),
   task('order','Order the story','list-ordered','RW',{cues:h.story,order:h.lines}),
   task('build','Build the commands','puzzle','WS',{phrases:by(h.story,[1,2,3,4]).concat(h.mime.slice(0,2))}),
   task('mime','Your turn to mime','hand','SL',{cues:h.mime,actions:['Cup your hands. Let the bird fly away.','Reach out with both hands.','Turn the handle. Push gently.','Put a ball on the grass.','Put a cap on your head.','Point to your nose.']}))
 ]
})();
function mountTextile7(host,t,api){
 const h=textile7,{mode}=t,{speak,icon,fx,done}=api;
 if(mode==='trace')return mountStudio(host,t,api);
 if(mode==='build')return buildWords(host,t,api);
 const $=s=>host.querySelector(s),all=s=>[...host.querySelectorAll(s)],get=id=>$('[data-tx="'+id+'"]');
 const img=(k,alt='')=>'<img alt="'+alt+'" src="art/tx7-'+k+'.webp" draggable="false">';
 const btn=(k,label,color='white',extra='')=>'<button type="button" class="btn '+color+'" data-tx="'+k+'" '+extra+'>'+label+'</button>';
 const row=s=>'<div class="tx7-row">'+s+'</div>';
 const header=(tag,title,help,body)=>{host.innerHTML='<div class="tx7"><div class="kicker count">'+tag+'</div><h2>'+title+'</h2><p class="subtle">'+help+'</p>'+body+'</div>'};
 const message=(text,status='')=>{const box=$('.feedback');box.className='feedback '+status;box.textContent=text;if(status)fx(status==='correct'?'yes':'no')};
 const card=(id,html,opts='')=>'<button type="button" data-txv="'+id+'" class="tx7-card" '+opts+'>'+html+'</button>';
 const deck=(s,cls='')=>'<div class="tx7-deck '+cls+'">'+s+'</div>';
 const check='<p role="status" class="feedback"></p>';
 const controls=(hint=true)=>row(btn('hear',icon('volume-2')+'Listen','lilac')+(hint?btn('words',icon('eye')+'Show words'):''));
 const focus=(photo,name,line)=>'<div class="tx7-focus">'+img(photo,name)+'<span>'+line+'</span></div>';
 const answerButtons=()=>all('[data-txv]');
 let i=0;
 const n=t.cues?.length||0;
 function frame(name,title,help,body,auto=false){
   header(name+' '+(i+1)+' of '+n,title,help,body+check+row(btn('next',i===n-1?icon('check')+'Finish':'Next','','disabled')));
   get('next').onclick=()=>{quiet();if(++i===n)return done();draw();if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start'})};
   if(get('hear'))get('hear').onclick=()=>speak(t.cues[i]);
   if(get('words'))get('words').onclick=()=>{get('words').disabled=true;get('words').parentNode.insertAdjacentHTML('afterend','<p class="tx7-cue">'+t.cues[i]+'</p>')};
   if(auto)speak(t.cues[i])
 }
 function pass(line,voice){
   if(get('words'))get('words').disabled=true;
   message(line,'correct');get('next').disabled=false;
   if(voice)speak(voice)
 }
 function one(key,text,hint,voice){
   const cards=answerButtons();
   cards.forEach(b=>b.onclick=()=>{
     if(+b.dataset.txv!==key){b.classList.add('tx7-try');message(hint,'retry');return}
     cards.forEach(el=>el.disabled=true);b.classList.add('tx7-ok');pass(text,voice)
   })
 }
 const options=(labels,prefix='')=>deck(shuffle([0,1,2]).map(j=>card(j,(prefix?img(prefix+j):'')+'<span>'+labels[j]+'</span>')).join(''));
 function materials(){
   const j=t.order[i],cue=t.cues[i],fabric=h.fabrics[j];
   if(mode==='source'){
     frame('Material','Where does it come from?','Listen to the clue. Choose a source. Read the full sentence.',controls()+'<h3>'+cue.replace(h.sources[j],'_____')+'</h3>'+options(h.sources,'src'),true);
     one(j,cue,'Find the picture of '+h.sources[j]+'.',cue)
   }else if(mode==='match'){
     frame('Picture','Find the source.','Read the label. Choose a picture. Tell a friend where the material comes from.',focus('it'+i,h.labels[i],cue)+options(h.sources,'src')+controls(false));
     one(j,h.facts[j],fabric==='wool'?'Woollen clothes are made of wool. Find the sheep.':'Look for '+h.sources[j]+'.',h.facts[j])
   }else if(mode==='tag'){
     frame('Label','What is it made of?','Listen to the label. Tap a material. Say the whole label.',focus('it'+(6+i),t.labels[i],t.labels[i])+controls()+options(t.words),true);
     one(j,'Say it! '+cue,j===2?'Woollen means made of wool.':'Listen for a word starting with '+fabric[0]+'.',cue)
   }else{
     frame('Picture','Which word fits?','Look at the picture. Finish the sentence. Tell your partner.',focus('prop'+j,fabric,cue.replace(h.features[j],'_____'))+options(h.features)+controls(false));
     one(j,cue,['I wear this when it is hot.','Think of a belt that lasts a long time.','This keeps me cosy on a cold day.'][j],cue)
   }
 }
 function write(){
   const target=t.words[i],line=t.statements[i],wordBank=[2,0,1].map(j=>t.words[j]).join('   ·   ');
   frame('Clue','What do I need?','Listen. Type the missing word. Use the word bank.',controls()+'<p class="tx7-cue">'+wordBank+'</p><form>'+
     focus('it'+t.items[i],h.labels[t.items[i]],line.replace(target,'<input type="text" aria-label="Missing word" autocapitalize="none" autocomplete="off" spellcheck="false" maxlength="12">'))+
     row(btn('try',icon('check')+'Check',''))+'</form>',true);
   const field=$('input');
   const checkWriting=()=>{
     if(field.disabled)return;
     if(field.value.trim().toLowerCase()!==target){message('Find the word with '+target.length+' letters that starts with '+target[0]+'.','retry');field.focus();return}
     field.value=target;field.disabled=get('try').disabled=true;pass(line,line)
   };
   get('try').onclick=checkWriting;$('form').onsubmit=e=>{e.preventDefault();checkWriting()}
 }
 function poster(){
   let picks=[[],[],[]];
   const pool=[6,2,1,9,7,3,4,10,0,5,11,8];
   function paint(){
     const chosen=picks.flat(),filled=chosen.length===6;
     const sheet='<section class="tx7-sheet'+(filled?' tx7-final':'')+'"><h3>My materials poster</h3><div class="tx7-cols">'+
       picks.map((items,j)=>'<div><h4>'+t.words[j]+'</h4>'+[0,1].map(a=>{
         const k=items[a];return k===undefined?'<span>+</span>':'<figure>'+img('it'+k)+'<figcaption>'+t.labels[k]+'</figcaption></figure>'
       }).join('')+'<strong>'+h.statements[j]+'</strong></div>').join('')+
       '</div><p class="tx7-credit">My English Buddy Year 2 &nbsp; / &nbsp; Get dressed! &nbsp; / &nbsp; Mr. Asnawi Romly</p></section>';
     const tools=filled?btn('print',icon('printer')+'Print mine')+btn('finish',icon('check')+'Finish',''):btn('undo',icon('undo-2')+'Undo','white',chosen.length?'':'disabled');
     header(chosen.length+' of 6 pictures',filled?'Show your poster.':'Choose a picture.',filled?'Point to each group. Read the three sentences. Print before leaving.':'Choose two examples for each group. Tap a picture, then tap its heading.',
       (filled?'':'<details class="tx7-example"><summary>See a poster</summary>'+img('poster','Two pupils sort fabric samples into three groups.')+'</details>')+sheet+(filled?'':deck(pool.filter(j=>!chosen.includes(j)).map(j=>card(j,img('it'+j)+'<span>'+t.labels[j]+'</span>')).join(''),'tx7-shop'))+check+row(tools+btn('clear',icon('rotate-ccw')+'Start again')));
     get('clear').onclick=()=>{picks=[[],[],[]];history.length=0;paint()};
     if(filled){get('print').onclick=()=>{quiet();window.print()};get('finish').onclick=()=>done();return}
     let index=-1;
     get('undo').onclick=()=>{picks[history.pop()].pop();paint()};
     const cols=all('.tx7-cols>div');
     cols.forEach((col,j)=>{
       const heading=col.querySelector('h4');
       heading.innerHTML=btn('put'+j,t.words[j],'white',picks[j].length===2?'disabled':'');
       get('put'+j).onclick=()=>{
         if(index<0)return message('First, choose one of the pictures below.');
         const correct=t.groups[index];
         if(correct!==j)return message('Look at the label. '+h.statements[correct],'retry');
         picks[j].push(index);history.push(j);paint();speak(h.statements[j]);message(h.statements[j],'correct')
       }
     });
     answerButtons().forEach(b=>{
       const k=+b.dataset.txv;
       if(picks[t.groups[k]].length===2){b.disabled=true;return}
       b.setAttribute('aria-pressed','false');
       b.onclick=()=>{index=k;answerButtons().forEach(x=>x.setAttribute('aria-pressed',String(x===b)));speak(t.labels[k]);message('Now tap cool, strong or warm.');if($('.tx7-cols').getBoundingClientRect().top<0)$('.tx7-cols').scrollIntoView({block:'center'})}
     })
   }
   const history=[];paint()
 }
 function talk(){
   const cue=t.cues[i];
   frame('Example','Tell a friend.','Listen. Say both sentences. Hide the words and say them again.',
     focus('it'+t.items[i],h.labels[t.items[i]],cue)+row(btn('hear',icon('volume-2')+'Listen','lilac')+btn('hide',icon('eye-off')+'Hide words')+btn('said',icon('mic')+'I said it','')),true);
   let hidden=false;
   get('hide').onclick=()=>{
     hidden=!hidden;$('.tx7-focus span').textContent=hidden?'Look at the _____. '+h.statements[i].split(' is ')[0]+' is _____.':cue;
     get('hide').innerHTML=hidden?icon('eye')+'Show words':icon('eye-off')+'Hide words'
   };
   get('said').onclick=()=>{get('said').disabled=true;pass('Swap roles. Listen to your friend.')}
 }
 function story(){
   const listen=mode==='listen',cue=t.cues[i];
   const cards=t.order.map((k,j)=>card(k,'<b>'+(k<i?k+1:'?')+'</b>'+(listen?img('fly'+k,'Picture '+'ABCDEF'[j]):'<span>'+t.cues[k]+'</span>'),k<i?'disabled':'')).join('');
   frame('Step',listen?'Which picture comes next?':'Which sentence comes next?',listen?'Listen. Tap the matching picture. Mime the action at your desk.':'Look at the picture. Tap its sentence. Write its number in your book.',
     (listen?controls():focus('fly'+i,'Step '+(i+1),'Step '+(i+1)))+deck(cards,listen?'tx7-fly':'tx7-lines')+(listen?'':controls(false)),listen);
   const buttons=answerButtons();
   for(const b of buttons){
     const k=+b.dataset.txv;
     if(k<i){b.classList.add('tx7-ok');continue}
     b.onclick=()=>{
       if(k!==i)return message('Look for '+['the jeans on the chair.','the boy reaching out.','the boy lifting the window.','the fly going outside.','the curved arrows.','the fly on his nose.'][i],'retry');
       b.querySelector('b').textContent=i+1;b.classList.add('tx7-ok');buttons.forEach(el=>el.disabled=true);pass(cue,cue)
     }
   }
 }
 function mime(){
   const j=[2,3,0,1,5,4][i],k=[1,5,3,4,2,0][i];
   frame('Turn','Listen and mime.','Act it out. Then choose the action you did. Swap roles and give the command.',
     controls()+deck(shuffle([i,j,k]).map(a=>card(a,'<span>'+t.actions[a]+'</span>')).join(''),'tx7-actions'),true);
   one(i,'Your turn to speak! '+t.cues[i],'Try the command again. Use Show words for help.',t.cues[i])
 }
 function draw(){
   if(mode==='poster')poster();
   else if(mode==='talk')talk();
   else if(mode==='listen'||mode==='order')story();
   else if(mode==='write')write();
   else if(mode==='mime')mime();
   else materials()
 }
 draw()
}
