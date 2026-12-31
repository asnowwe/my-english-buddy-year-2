'use strict';
/* Unit 7 • Two shop conversations and original party name clues. */
const garmentPages=(()=>{
 const lines=[
 "Do you like this T-shirt?",
 "No, I don’t.",
 "Do you like these shoes?",
 "Yes, I do.",
 "Do you like this white hat?",
 "Do you like this green hat?",
 "Do you like these pink shoes?",
 "Do you like these red boots?",
 "Do you like this red and blue jacket?",
 "Do you like this dark blue jacket?",
 "Do you like these orange trousers?",
 "Do you like these brown trousers?",
 "Emma is wearing a pink T-shirt. She’s at the computer.",
 "Paul is wearing a yellow T-shirt. He’s playing a game.",
 "Lara is wearing an orange T-shirt. She’s watching TV.",
 "Ken is wearing a black T-shirt. He’s eating cake.",
 "Is he wearing a yellow T-shirt?",
 "Is she wearing a blue T-shirt?",
 "Is he wearing a black T-shirt?",
 "Is she wearing a pink T-shirt?",
 "Is she wearing an orange T-shirt?",
 "Is he wearing a blue T-shirt?",
 "Yes, he is.",
 "No, he isn’t.",
 "Yes, she is.",
 "No, she isn’t.",
 "She’s wearing an orange T-shirt.",
 "He’s wearing a yellow T-shirt.",
 "She’s wearing a pink T-shirt.",
 "He’s wearing a black T-shirt."
];
 const task=(mode,title,icon,skill,props)=>({kind:'garment7',mode,title,icon,skill,...props});
 const page=(page,title,focus,tip,...tasks)=>({page,title,focus,tip,skills:'LSRW',tasks:tasks.map(t=>({...t,page}))});
 const cues=ids=>ids.map(k=>lines[k]);
 const clothes=['hat1','hat2','shoes','boots','stars','blue','orange','brown'];
 const set=ids=>({cues:ids.map(i=>lines[i+4]),art:ids.map(i=>clothes[i])});
 const kids=['Lara','Emma','Paul','Ken'];
 const art=kids.map(s=>s.toLowerCase());
 const replies=cues([22,23,24,25]);
 return [
 page(83,'At the clothes shop','Ask “Do you like this hat?” and “Do you like these shoes?” Listen to a friend’s answer.',
  'Follow the pointing hands in the two shop pictures. Look at the other child’s face for the reply. Model this for one hat and these for a pair of trousers. In pairs, accept both yes and no. Find one item both pupils like.',
  task('shop','Listen & match','headphones','LS',{cues:cues([2,0,1,3]),art:['shop1','shop2'],keys:[1,0,0,1],dialogues:[cues([0,1]),cues([2,3])],hints:['Look for a hand pointing to shoes.','Look for the girl pointing at a T-shirt.','Who looks unhappy?','Look for a smile.']}),
  task('this','This or these?','book-open','RS',set([0,2,7,5,3,4,1,6])),
  task('order','Build a question','puzzle','WS',set([1,3,4,7,0,2])),
  task('ask','Ask a friend','mic','LS',{...set([0,1,2,3,4,5,6,7]),replies:cues([3,1])})),
 page(85,'At the party','Describe a T-shirt. Ask “Is he wearing …?” or “Is she wearing …?” and give a short answer.',
  'Use the new listening clues here to name four children in the party picture. The names belong to this practice activity. Point to the children saying he or she. In the guessing game, let one pupil choose a hidden child and another ask the questions.',
  task('listen','Find the names','headphones','LW',{art,kids,cues:cues([12,13,14,15]),keys:[1,2,0,3],hints:['Look near the computer.','Look for the game on the floor.','Who is sitting on the sofa?','Can you find a slice of cake?']}),
  task('answer','Yes or no?','book-open','RS',{cues:cues([16,17,18,19,20,21]),art:['paul','lara','paul','emma','emma','ken'],keys:[0,3,1,2,3,1],replies,hints:['Look at the boy in yellow.','Look at the girl in orange.','His T-shirt is yellow.','Look at her pink T-shirt.','Her T-shirt is pink.','His T-shirt is black.']}),
  task('order','Build a sentence','puzzle','WS',{art:['lara','paul','emma','ken'],cues:cues([26,27,28,29])}),
  task('guess','Who is it?','search','LS',{kids,art,replies,keys:[3,0,2,1],cues:['It’s a boy.','It’s a girl.','It’s a boy.','It’s a girl.'],questions:[cues([16,18]),cues([19,20])],positive:cues([20,19,16,18])}))
 ];
})();
function mountGarment7(host,t,api){
 const {icon,speak,done,fx}=api;
 const find=s=>host.querySelector(s), all=s=>Array.from(host.querySelectorAll(s));
 const get=id=>find('[data-ga="'+id+'"]');
 const picture=(key,alt='')=>'<img draggable="false" src="art/ga7-'+key+'.webp" alt="'+alt+'">';
 const button=(id,txt,cls='white',attrs='')=>'<button type="button" class="btn '+cls+'" data-ga="'+id+'" '+attrs+'>'+txt+'</button>';
 const row=s=>'<div class="row ga7-bar">'+s+'</div>';
 const listen=(label='Listen')=>button('hear',icon('volume-2')+label,'lilac');
 const show=()=>button('show',icon('eye')+'Show words');
 const cards=(ids,render,cl='')=>'<div class="ga7-grid '+cl+'">'+ids.map(k=>'<button type="button" class="ga7-choice" data-pick="'+k+'">'+render(k)+'</button>').join('')+'</div>';
 const caption=(key,text)=>'<div class="ga7-caption">'+picture(key,'Look at the picture')+'<div>'+text+'</div></div>';
 let i=0;
 const total=t.cues.length,results=[];
 function frame(round,title,sub,html){
   host.innerHTML='<div class="ga7"><div class="kicker count">'+round+' '+(i+1)+' of '+total+'</div><h2>'+title+'</h2><p class="subtle">'+sub+'</p>'+html+
     '<p role="status" class="feedback"></p>'+row(button('next',i+1===total?icon('check')+'Finish':'Next','','disabled'))+'</div>';
   get('next').onclick=()=>{
     quiet();
     if(++i===total)return done();
     draw();
     if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:'start'})
   };
   if(get('hear'))get('hear').onclick=()=>speak(t.cues[i]);
   if(get('show'))get('show').onclick=()=>{
     get('show').closest('.ga7-bar').insertAdjacentHTML('afterend','<div class="ga7-script">'+t.cues[i]+'</div>');
     get('show').disabled=true
   }
 }
 function note(s,style=''){
   const b=find('.feedback');b.textContent=s;b.className='feedback '+style;
   if(style)fx(style==='correct'?'yes':'no');
 }
 function success(s,sound){
   get('next').disabled=false;note(s,'correct');
   if(sound)speak(sound)
 }
 function test(key,hint,win){
   const choices=all('[data-pick]');
   choices.forEach(b=>b.onclick=()=>{
     const k=+b.dataset.pick;
     if(key!==null&&k!==key){b.classList.add('ga7-wrong');b.disabled=true;note(hint,'retry');return}
     choices.forEach(x=>x.disabled=true);b.classList.add('ga7-right');win(b,k)
   })
 }
 function shop(){
   const key=t.keys[i],pair=t.dialogues[key];
   frame('Line','Which picture?','Listen. Tap the picture for the question or answer.',
    row(listen()+show())+cards([0,1],k=>picture(t.art[k],'Picture '+(k+1)),'ga7-shop')+
    row(button('both',icon('volume-2')+'Hear both lines','white','disabled')));
   const chat=()=>speak(pair[0],()=>speak(pair[1]));
   test(key,t.hints[i],()=>{
     get('both').disabled=false;get('both').onclick=chat;
     success(pair.join(' '));chat()
   });speak(t.cues[i])
 }
 function thisThese(){
   const q=t.cues[i],key=+q.includes(' these ');
   frame('Item','This or these?','Choose a word. Say the question aloud.',
    caption(t.art[i],q.replace(/ (this|these) /,' <span class="ga7-blank">____</span> '))+
    cards([0,1],k=>['this','these'][k])+row(listen('Hear the question')));
   test(key,key?'It’s a pair. Use “these”.':'Just one! Use “this”.',()=>{
     find('.ga7-blank').textContent=key?'these':'this';success(q,q)
   })
 }
 function order(){
   const q=t.cues[i],parts=q.split(' '),ends=q.endsWith('?'),ids=shuffle(parts.map((_,j)=>j));
   if(ids.every((k,j)=>k===j))ids.push(ids.shift());
   frame(ends?'Question':'Sentence',ends?'Ask about the clothes.':'What are they wearing?','Listen. Tap the words in order. Read your work aloud.',
     caption(t.art[i],'<div class="ga7-slots" aria-live="polite">'+parts.map(()=>'<span>…</span>').join('')+'</div>')+
     cards(ids,k=>parts[k],'ga7-words')+row(listen()+button('again',icon('rotate-ccw')+'Start over')));
   let index=0;
   const slots=all('.ga7-slots span'),pool=all('[data-pick]');
   pool.forEach(b=>b.onclick=()=>{
     if(parts[+b.dataset.pick]!==parts[index]){note('Try “'+parts[index]+'” next.','retry');return}
     b.disabled=true;slots[index].textContent=parts[index];slots[index].classList.add('ga7-full');
     if(++index===parts.length){get('again').disabled=true;success(q,q)}else{fx('tap');note('')}
   });
   get('again').onclick=order;speak(q)
 }
 function ask(){
   const q=t.cues[i];
   frame('Item','What does your friend think?','Ask your friend. Tap the answer you hear. Both answers are OK.',
     '<div class="ga7-rail">'+t.art.map((a,k)=>'<span class="'+(i===k?'ga7-now':'')+'">'+picture(a)+'<b>'+(k<i?['Yes','No'][results[k]]:k+1)+'</b></span>').join('')+'</div>'+
     caption(t.art[i],q)+row(listen('Hear the question'))+cards([0,1],k=>t.replies[k]));
   test(null,'',(b,k)=>{
     results[i]=k;find('.ga7-now b').textContent=k?'No':'Yes';
     const yes=results.filter(x=>x===0).length;
     success(i+1<total?'Your friend said “'+t.replies[k]+'” Swap roles.':'Yes × '+yes+'   •   No × '+(total-yes)+'   •   Which clothes do you both like?',t.replies[k])
   })
 }
 function listenName(){
   const key=t.keys[i],name=t.kids[key];
   frame('Clue','Who can you hear?','Listen for the name and the T-shirt colour. Tap the child.',
    row(listen()+show())+cards([0,1,2,3],k=>picture(t.art[k],'Picture '+(k+1))+'<b>'+(results[k]||k+1)+'</b>','ga7-party')+
    '<div class="ga7-write"></div>');
   all('[data-pick]').forEach(b=>{if(results[+b.dataset.pick])b.disabled=true});
   test(key,t.hints[i],b=>{
     fx('yes');note('');
     const chars=Array.from(name),idx=shuffle(chars.map((_,j)=>j));
     if(idx.every((k,j)=>k===j))idx.push(idx.shift());
     find('.ga7-write').innerHTML='<p>Spell <b>'+name+'</b>. Start with a capital letter.</p><div class="ga7-slots" aria-live="polite">'+chars.map(()=>'<span>…</span>').join('')+'</div>'+
       cards(idx,k=>chars[k],'ga7-words');
     const slots=all('.ga7-slots span');let pos=0;
     all('.ga7-write [data-pick]').forEach(letter=>letter.onclick=()=>{
       if(chars[+letter.dataset.pick]!==chars[pos]){note('Look for “'+chars[pos]+'”.','retry');return}
       letter.disabled=true;slots[pos].textContent=chars[pos];slots[pos].classList.add('ga7-full');
       if(++pos===chars.length){results[key]=name;b.querySelector('b').textContent=name;success(t.cues[i],t.cues[i])}
       else{fx('tap');note('')}
     })
   });speak(t.cues[i])
 }
 function answer(){
   const q=t.cues[i],key=t.keys[i],opts=key<2?[0,1]:[2,3];
   frame('Question','Yes or no?','Look at the T-shirt. Read the question. Say the answer.',
    caption(t.art[i],q)+row(listen('Hear the question'))+cards(opts,k=>t.replies[k]));
   test(key,t.hints[i],()=>success(t.replies[key],t.replies[key]))
 }
 function guess(){
   const key=t.keys[i],girl=+(key<2),questions=t.questions[girl];
   frame('Mystery child','Who is it?','Ask a question aloud. Tap it to hear the answer. Then choose a child.',
     '<div class="ga7-script">'+t.cues[i]+'</div>'+
     '<div class="ga7-ask">'+questions.map((s,k)=>button('q'+k,icon('volume-2')+s+'<b></b>')).join('')+'</div>'+
     cards([0,1,2,3],k=>picture(t.art[k])+t.kids[k],'ga7-party'));
   const choices=all('[data-pick]');choices.forEach(b=>b.disabled=true);
   test(key,girl?'Check the two girls. Ask the other question.':'Check the two boys. Ask the other question.',()=>{
     const q=t.positive[key],a=t.replies[2*girl];
     success(t.kids[key]+'! '+q+' '+a);speak(q,()=>speak(a))
   });
   let asked=false;
   questions.forEach((q,k)=>{
     const button=get('q'+k),reply=t.replies[2*girl+Number(q!==t.positive[key])];
     button.onclick=()=>{
       if(!asked){asked=true;choices.forEach(b=>b.disabled=false)}
       button.querySelector('b').textContent=reply;speak(q,()=>speak(reply))
     }
   })
 }
 const draw=({shop,'this':thisThese,order,ask,listen:listenName,answer,guess})[t.mode];draw()
}
