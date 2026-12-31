'use strict';
const shorePages=(()=>{
 const actions=['catch a fish','paint a picture','eat ice cream','take a photo','listen to music','look for shells','read a book','make a sandcastle'];
 const chant=['Look for shells along the sand.','Hold a shell in either hand.','Paint a picture of the sea.','Take a photo, smile with me!'];
 const verbs=actions.map(a=>a.split(' ')[0]),ends=actions.map(a=>a.slice(a.indexOf(' ')+1));
 const names=['ice cream','shell','ball','boat','hat'],places=['next to','on','under','in','on'],refs=['the green bucket','the sandcastle','the kite','the sea','the boy’s head'];
 const lines=names.map((n,i)=>'The '+n+' is '+places[i]+' '+refs[i]+'.');
 const qs=names.map(n=>'Where’s the '+n+'?');
 const task=(mode,title,icon,skill,props)=>({mode,title,icon,skill,kind:'shore9',...props});
 const page=(page,title,focus,tip,...tasks)=>({page,title,skills:'LSRW',focus,tip,tasks:tasks.map(t=>({...t,page}))});
 const actOrder=[3,5,0,6,1,7,4,2],match=[4,1,3,7,5,2,6,0],stick=[3,2,0,4,1],spots=['D','C','A','E','B'];
 const common={names,places,refs,lines,qs,spots};
 return [
  page(106,'Beach actions','Name eight beach activities. Match each action to its picture and trace eight verbs.',
    'Use the eight numbers in the book. Mime the action as the class echoes it. For the listening round, read the clues in the order below. Clap twice at the end of each line of the new rhyme.',
    task('explore','Find the action','headphones','LS',{actions,order:actOrder,cues:actOrder.map(k=>actions[k])}),
    {kind:'chant',title:'Shells in my hands',icon:'music-2',skill:'LS',lines:chant},
    task('join','Finish the phrase','puzzle','RS',{actions,verbs,ends,order:match}),
    {kind:'trace',title:'Trace the verbs',icon:'pencil',skill:'W',words:verbs,ends}),
  page(113,'Beach stickers','Name five stickers. Listen for where each one goes. Describe the finished picture to a friend.',
    'Use the new location clues below. Point to the places first. Pupils can tap a letter on the screen or draw the object in their handout. Model a question, then invite a partner to answer in a full sentence.',
    task('name','My stickers','book-open','RS',{...common,order:[1,0,4,3,2]}),
    task('stick','Listen & stick','headphones','LS',{...common,order:stick,cues:stick.map(k=>lines[k])}),
    task('place','Where is it?','puzzle','RW',{...common,order:[4,3,1,2,0]}),
    task('talk','Ask & answer','mic','LS',{...common,order:[0,1,2,3,4],cues:qs}))
 ]
})();
function mountShore9(host,t,api){
 const {icon,speak,done,fx}=api;
 const find=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s)),get=id=>find('[data-sh9="'+id+'"]');
 const img=(id,alt='',cls='')=>'<img draggable="false" class="'+cls+'" src="art/sh9-'+id+'.webp" alt="'+alt+'">';
 const btn=(id,s,ic='',alt=false)=>'<button type="button" class="btn '+(alt?'white':'')+'" data-sh9="'+id+'">'+(ic?icon(ic):'')+s+'</button>';
 const row=x=>'<div class="row sh9-row">'+x+'</div>';
 const play=(more=false)=>row(btn('hear','Listen','volume-2',true)+(more?btn('script','Show words','eye',true):''))+'<div class="sh9-print" hidden></div>';
 const grid=(pool,format,cls='')=>'<div class="sh9-choices '+cls+'">'+pool.map(k=>'<button type="button" class="sh9-choice" data-sh9k="'+k+'">'+format(k)+'</button>').join('')+'</div>';
 const bubble=(value)=>'<p class="sh9-line">'+value+'</p>';
 const annotate=(key,txt,xy,tag='')=>'<button type="button" aria-label="'+(tag||'Spot ') +txt+'" data-sh9k="'+key+'" style="left:'+xy[0]+'%;top:'+xy[1]+'%" class="sh9-pin">'+txt+'</button>';
 const option=(id,len)=>shuffle([id,(id+1)%len,(id+3)%len]);
 let n=0,visit=t.mode==='explore',heard=new Set();
 const current=()=>t.order[n],last=()=>n+1===t.order.length;
 const success=()=>{get('go').disabled=false};
 const msg=(v,type='')=>{const el=find('.feedback');el.className='feedback '+type;el.textContent=v;if(type)fx(type==='correct'?'yes':'no')};
 const checked=(text,audio)=>{msg(text,'correct');if(audio)speak(audio);success()};
 function stage(head,details,body,label='Picture',audio=''){
  quiet();
  host.innerHTML='<div class="sh9"><span class="count kicker">'+(visit?'0 of 8 actions':label+' '+(n+1)+' of '+t.order.length)+'</span><h2>'+head+'</h2><p class="subtle">'+details+'</p>'+body+'<div role="status" class="feedback"></div>'+row(btn('go',visit?'Let’s practise':last()?'Finish':'Next',!visit&&last()?'check':'chevron-right'))+'</div>';
  get('go').disabled=true;
  get('go').onclick=()=>{
   if(visit)visit=false;
   else if(last()){quiet();done();return}
   else n++;
   draw();
   if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start'})
  };
  if(get('hear'))get('hear').onclick=()=>speak(audio);
  if(get('script'))get('script').onclick=()=>{const e=find('.sh9-print');e.hidden=false;e.textContent=audio;get('script').disabled=true}
 }
 function pick(want,hint,when){
  const buttons=all('[data-sh9k]');
  buttons.forEach(b=>b.onclick=()=>{
   if(+b.dataset.sh9k!==want){b.disabled=true;b.classList.add('sh9-oops');msg(hint,'retry');return}
   buttons.forEach(x=>x.disabled=true);b.classList.add('sh9-chosen');when(b)
  })
 }
 function explore(){
  const pos=[[7.4,18.1],[47.1,18.6],[81.8,22.6],[48.2,52.7],[70.7,61.6],[5.6,84.7],[31.7,84.7],[54.3,95.8]];
  if(visit){
   const pins=pos.map((xy,j)=>annotate(j,j+1,xy,'Number ')).join('');
   stage('Explore the beach.','Tap all eight numbers. Listen, say the words and mime the action.',
    '<div class="sh9-beach"><div class="sh9-scene">'+img('beach','Eight beach activities')+pins+'</div><div class="sh9-list">'+t.actions.map((a,k)=>'<button class="sh9-listen" data-sh9word="'+k+'"><span>'+(k+1)+'</span>'+a+'</button>').join('')+'</div></div>');
   const pins0=all('[data-sh9k]'),lines=all('[data-sh9word]');
   pins0.forEach((b,j)=>b.onclick=lines[j].onclick=()=>{
    heard.add(j);find('.count').textContent=heard.size+' of 8 actions';
    for(const list of [pins0,lines])list.forEach((x,k)=>{x.classList.toggle('sh9-seen',heard.has(k));x.classList.toggle('sh9-active',j===k)});
    speak(t.actions[j]);msg('Say it aloud. '+t.actions[j]);if(heard.size===8)success()
   });
   return
  }
  const id=current(),cue=t.actions[id],pool=option(id,8);
  stage('Which action can you hear?','Listen and choose the picture. Say the words again.',play(true)+grid(pool,j=>img('a'+j,'Picture '+(pool.indexOf(j)+1)),'sh9-pics'),'Clue',cue);
  const hints=['Look for a fishing rod.','Look for a paintbrush.','Look for a cone.','Look for a camera.','Find the headphones.','Look on the rocks.','Find the open pages.','Look for the little flag.'];
  pick(id,hints[id],()=>checked('You found it! '+cue,cue));speak(cue)
 }
 function join(){
  const id=current(),cue=t.actions[id];
  stage('Choose the action word.','Look at the picture. Finish the phrase. Then say it.', '<div class="sh9-card">'+img('a'+id,'Beach activity')+bubble('<strong>____</strong> '+t.ends[id])+'</div>'+grid(option(id,8),j=>t.verbs[j])+play(),'Phrase',cue);
  pick(id,'Listen again. Which word comes first?',()=>{find('.sh9-line strong').textContent=t.verbs[id];checked(cue,cue)})
 }
 function name(){
  const id=current(),cue=t.names[id];
  stage('Name the sticker.','Choose the word for the picture. Say it to a partner.',img('s'+id,'Beach sticker','sh9-sticker')+grid(option(id,5),j=>t.names[j])+play(),'Sticker',cue);
  pick(id,['We eat it before it melts.','You can find one in the sand.','It is round.','It floats on water.','You wear it on your head.'][id],()=>checked('Yes! '+cue,cue))
 }
 function pair(a,b){return '<div class="sh9-pair">'+a+'<div>'+b+'</div></div>'}
 function stick(){
  const id=current(),cue=t.lines[id];
  const pos=[[92.2,62.5],[43.5,43.8],[11.9,36.2],[66.4,93.4],[75.9,34.5]],sizes=[12.04,8.33,11.30,9.81,10.09];
  const sticker=k=>'<span class="sh9-fixed" style="left:'+pos[k][0]+'%;top:'+pos[k][1]+'%;height:'+sizes[k]+'%">'+img('s'+k,t.names[k])+'</span>';
  let picture=img('scene','Beach with a large sandcastle');
  for(const k of [2,4,1,0,3])picture+=t.order.indexOf(k)<n?sticker(k):annotate(k,t.spots[k],pos[k]);
  stage('Where does it go?','Listen. Tap a letter to stick the picture in place.',pair('<div class="sh9-scene">'+picture+'</div>',img('s'+id,t.names[id],'sh9-sticker')+bubble(t.names[id])+play(true)),'Sticker',cue);
  pick(id,['Look for the green bucket.','Find the sandcastle.','Find the kite in the sky.','Look for the waves.','Find the boy in the blue striped shirt.'][id],b=>{b.outerHTML=sticker(id);checked(cue,cue)});
  speak(cue)
 }
 function place(){
  const id=current(),cue=t.lines[id],choices=shuffle(['on','in','under','next to']);
  stage('Finish the sentence.','Look at the picture. Choose the missing word or words.',pair(img('placed','The finished sticker scene','sh9-finished'),img('s'+id,t.names[id],'sh9-small')+bubble('The '+t.names[id]+' is <strong>____</strong> '+t.refs[id]+'.')+grid([0,1,2,3],k=>choices[k],'sh9-halves')+play()),'Line',cue);
  pick(choices.indexOf(t.places[id]),'Find the sticker in the scene. Try Listen for help.',()=>{find('.sh9-line strong').textContent=t.places[id];checked(cue,cue)})
 }
 function talk(){
  const id=current(),cue=t.qs[id],pool=option(id,5);
  stage('Ask a friend.','Point to the sticker. Ask the question. Choose the answer, then swap roles.',
    pair(img('placed','The finished sticker scene','sh9-finished'),bubble(cue)+play()+grid(pool,k=>'It’s '+t.places[k]+' '+t.refs[k]+'.','sh9-full')+'<div class="sh9-echo"></div>'),'Turn',cue);
  pick(id,'Find the '+t.names[id]+' in the picture and try again.',()=>{
   find('.sh9-echo').innerHTML=row(btn('model',t.lines[id],'volume-2',true)+btn('said','We said it!','mic'));
   msg('Repeat the full sentence with your partner.');
   get('model').onclick=()=>speak(t.lines[id]);speak(t.lines[id]);
   get('said').onclick=()=>{get('said').disabled=true;checked('Good teamwork!')}
  });speak(cue)
 }
 const draw=({explore,join,name,stick,place,talk})[t.mode];draw();return ()=>quiet()
}
