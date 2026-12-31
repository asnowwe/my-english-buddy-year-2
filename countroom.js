/* The old house, pp. 76–77. Coordinates are relative to the four printed cards. */
const houseCountPages=(()=>{
 const counts=[['a','cats',7],['b','spiders',4],['c','cars',7],['a','trains',5],['d','balls',14],['c','pencils',15]];
 const read=['There are fifteen pencils.','There are five trains.','There are seven cars.','There are four spiders.','There are fourteen balls.','There are six cats.'];
 const ask=[['a','cats',7],['b','balls',12],['c','spiders',3],['d','trains',3],['a','cars',5],['b','pencils',10]];
 const pairs=[['cats','a',7,'d',6],['spiders','b',4,'c',3],['cars','a',5,'c',7],['balls','b',12,'d',14],['trains','a',5,'d',3],['pencils','b',10,'c',15]];
 const clues=['There are three bedrooms. There are no stairs.','There are two bedrooms upstairs. There is a kitchen downstairs.','There are three bedrooms. There is no cellar.'];
 const phrases=['I live in a little house.','There are three bedrooms.','There is a kitchen.','There is a living room.','There is no cellar.','I like my house.'];
 const check=[['The house is little.',true,0],['There are two bedrooms.',false,1],['There is a kitchen.',true,2],['There is no living room.',false,3],['There is a cellar.',false,4],['The writer likes the house.',true,5]];
 const task=(mode,title,icon,skill,props)=>({kind:'count6',mode,title,icon,skill,...props});
 const page=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 return [
  page(76,'How many?','RSLW','Count the objects in pictures A to D. Match six sentences, then ask and answer questions with a friend.',
  'Model one row at a time. Let pupils touch each object as they count. Ask for a full reply, for example “There are seven cats.” In the last activity, ask both partners to explain the difference.',
  task('count','Tap & count','pointer','LS',{counts,cues:counts.map(r=>'Count the '+r[1]+'.')}),
  task('read','Find the picture','text-search','RW',{cues:read,keys:['c','a','c','b','d','d']}),
  task('ask','Ask & answer','mic','LS',{ask,cues:ask.map(([card,obj])=>'How many '+obj+' are there in picture '+card.toUpperCase()+'?')}),
  task('compare','Which has more?','grid-2x2','RS',{pairs})),
  page(77,'My house','LWRS','Listen for clues about three pairs of houses. Read a model, build sentences and write about a home.',
  'These are new listening clues. Play each twice. Point to the beds, stairs and cellar. Use “There is” for one room and “There are” for more. A real or imaginary home is fine. Leave out names and addresses.',
  task('listen','Listen & tick','headphones','L',{cues:clues,keys:['b','b','a'],look:['Look for stairs.','Count the beds upstairs.','Look under the kitchen.']}),
  task('check','Read & check','book-open','R',{phrases,check}),
  task('build','Build the lines','puzzle','LW',{phrases,cues:phrases}),
  task('write','My own home','pen-line','WS',{}))
 ];
})();
function mountCount6(host,t,api){
 if(t.mode==='build')return buildWords(host,t,api);
 const {speak,icon,fx,done}=api;
 const words=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen'];
 const q=s=>host.querySelector(s),all=s=>[...host.querySelectorAll(s)];
 const get=k=>q('[data-cr="'+k+'"]'),on=(k,fn)=>get(k).onclick=fn;
 const button=(k,label,cls='white',extra='')=>'<button type="button" data-cr="'+k+'" class="btn '+cls+'" '+extra+'>'+label+'</button>';
 const pic=(key,alt='')=>'<img src="art/cr6-'+key+'.webp" alt="'+alt+'" draggable="false">';
 const row=s=>'<div class="row cr6-row">'+s+'</div>';
 const hear=()=>button('listen',icon('volume-2')+'Listen','lilac');
 const feed=(txt,cls='')=>{const e=q('.feedback');e.textContent=txt;e.className='feedback '+cls;if(cls)fx(cls==='correct'?'yes':'no')};
 let i=0;
 const stage=(n,heading,sub,body,tag='Question')=>{
  host.innerHTML='<section class="cr6"><span class="kicker">'+tag+' '+(i+1)+' of '+n+'</span><h2>'+heading+'</h2><p class="subtle">'+sub+'</p>'+body+
   '<p class="feedback" role="status"></p>'+row(button('next',i+1===n?icon('check')+'Finish':'Next','','disabled'))+'</section>';
  if(get('listen'))on('listen',()=>speak(t.cues[i]));
  on('next',()=>{quiet();if(++i===n)done();else render()});
 };
 const success=(txt)=>{feed(txt,'correct');get('next').disabled=false};
 const labels=(labels)=>row(labels.map((x,j)=>'<button type="button" class="btn white cr6-choice" data-choice="'+j+'">'+x+'</button>').join(''));
 const cards=(letters,pr='')=>'<div class="cr6-cards '+(letters.length===4?'cr6-four':'')+(pr?' cr6-house':'')+'">'+letters.map((k,j)=>'<button type="button" class="cr6-choice" data-choice="'+j+'">'+pic(pr+k)+'<span>Picture '+k.toUpperCase()+'</span></button>').join('')+'</div>';
 function choose(index,txt,hint,then){
  const opts=all('[data-choice]');
  opts.forEach((b,j)=>b.onclick=()=>{
   if(index!==j){b.disabled=true;b.classList.add('cr6-no');feed(hint,'retry');return}
   opts.forEach(z=>z.disabled=true);b.classList.add('cr6-yes');success(txt);if(then)then()
  })
 }
 const countsMap={
  cats:[[125,46],[48,109],[182,116],[48,208],[120,227],[182,240],[116,326]],
  spiders:[[54,54],[177,78],[171,219],[107,261]],
  cars:[[110,43],[46,56],[139,148],[61,160],[176,225],[175,273],[41,293]],
  trains:[[48,48],[184,58],[73,162],[180,172],[59,275]],
  balls:[[171,54],[196,85],[37,109],[185,121],[74,144],[40,170],[97,178],[191,194],[188,239],[105,274],[135,300],[65,320],[34,342],[186,345]],
  pencils:[[172,40],[119,85],[166,90],[33,108],[177,123],[182,167],[112,201],[127,226],[50,235],[97,257],[64,272],[140,295],[97,320],[36,336],[99,345]]
 };
 function count(){
  const [card,item,num]=t.counts[i],spots=countsMap[item],width={a:220,b:224,c:218,d:220}[card];
  const pads=spots.map(([x,y],j)=>'<button type="button" aria-label="'+item+' '+(j+1)+'" class="cr6-spot" data-spot="'+j+'" style="left:'+x/width*100+'%;top:'+y/376*100+'%"></button>').join('');
  const options=shuffle([num-1,num,num+1]);
  stage(t.counts.length,t.cues[i],'Tap each '+item.slice(0,-1)+'. Then choose the number.', '<div class="cr6-split"><div class="cr6-count">'+pic(card,'Picture '+card.toUpperCase())+pads+'</div><div>'+row(hear())+'<p class="cr6-tally" aria-live="polite">0 '+item+'</p>'+labels(options)+row(button('help',icon('eye')+'Help me','light'))+'</div></div>','Picture');
  let total=0;
  const taps=all('[data-spot]');
  function mark(b){
   b.disabled=true;b.classList.add('cr6-mark');b.textContent=++total;
   q('.cr6-tally').textContent=total+' '+(total===1?item.slice(0,-1):item);
   get('help').disabled=total===num;
  }
  taps.forEach(b=>b.onclick=()=>{mark(b);feed(total===num?'Now choose the number.':'Keep counting.');fx('tap')});
  on('help',()=>{const b=taps.find(z=>!z.disabled);if(b){b.classList.add('cr6-show');feed('Tap the circle.')}});
  const sentence='There are '+words[num]+' '+item+'.';
  choose(options.indexOf(num),sentence,'Point to each '+item.slice(0,-1)+' and count again.',()=>{taps.filter(b=>!b.disabled).forEach(mark);speak(sentence)});
 }
 function read(){
  const letters=['a','b','c','d'],k=t.keys[i];
  stage(t.cues.length,t.cues[i],'Read the sentence. Choose the picture that matches.',row(hear())+cards(letters),'Sentence');
  choose(letters.indexOf(k),'Picture '+k.toUpperCase()+'. '+t.cues[i],'Look for the right object. Count again.',()=>speak(t.cues[i]))
 }
 function ask(){
  const [k,obj,n]=t.ask[i],opts=shuffle([n-1,n,n+1]),answer='There are '+words[n]+'.';
  stage(t.ask.length,t.cues[i],'Ask a friend. Pick the answer and say it. Swap roles.', '<div class="cr6-split"><div class="cr6-card">'+pic(k,'Picture '+k.toUpperCase())+'</div><div>'+row(hear())+labels(opts.map(x=>'There are '+words[x]+'.'))+row(button('repeat',icon('volume-2')+'Hear the answer','light','hidden'))+'</div></div>');
  on('repeat',()=>speak(answer));choose(opts.indexOf(n),'There are '+words[n]+' '+obj+'.','Count from the top of the picture.',()=>{get('repeat').hidden=false;speak(answer)})
 }
 function compare(){
  const [obj,a,n,b,m]=t.pairs[i];
  const line=a.toUpperCase()+' has '+n+' '+obj+'. '+b.toUpperCase()+' has '+m+' '+obj+'.';
  stage(t.pairs.length,'Which picture has more '+obj+'?','Count both pictures. Tell a friend what you see.',cards([a,b])+row(button('help',icon('eye')+'Show counts','light')));
  on('help',()=>{get('help').hidden=true;feed(line)});
  choose(n>m?0:1,line,'Count the '+obj+' on each card. Choose the bigger number.',()=>{get('help').hidden=true})
 }
 function listen(){
  const k=t.keys[i];
  stage(3,'Which house is it?','Listen for the rooms or stairs. Choose A or B.',row(hear()+button('hint','Show words'))+'<p class="cr6-reveal" hidden>'+t.cues[i]+'</p>'+cards(['a','b'],String(i+1)),'Pair');
  on('hint',()=>{const p=q('.cr6-reveal');p.hidden=!p.hidden;get('hint').textContent=p.hidden?'Show words':'Hide words'});
  choose(k==='a'?0:1,'House '+k.toUpperCase()+'. '+t.cues[i],t.look[i]+' Listen again.',()=>speak(t.cues[i]));
 }
 function check(){
  const [line,right,ref]=t.check[i];
  stage(t.check.length,'True or false?','Read the note. Is the sentence below true?', '<div class="cr6-note">'+pic('home','A little house')+'<p>'+t.phrases.map(s=>'<span>'+s+'</span>').join(' ')+'</p></div><h3>'+line+'</h3>'+labels(['True','False']),'Sentence');
  choose(right?0:1,'The note says “'+t.phrases[ref]+'”','Find the clue in sentence '+(ref+1)+'.',()=>{all('.cr6-note span')[ref].classList.add('cr6-line');speak(t.phrases[ref])})
 }
 function write(){
  const prompts=[
   ['My home',['a little house','a big house','a flat','a tree house'],v=>'I live in '+v+'.'],
   ['Bedrooms',['one','two','three','four','five','six'],v=>v==='one'?'There is one bedroom.':'There are '+v+' bedrooms.'],
   ['A room',['a kitchen','a living room','a dining room','a bathroom'],v=>'There is '+v+'.'],
   ['A cellar?',['Yes','No'],v=>v==='Yes'?'There is a cellar.':'There is no cellar.']
  ];
  const choices=prompts.map(()=>-1);
  stage(1,'My own home','Pick one idea from each box. Then write sentences 2 and 3.', '<div class="cr6-plan">'+prompts.map(([key,opts],j)=>'<div><h3>'+(j+1)+'. '+key+'</h3>'+row(opts.map((v,k)=>'<button class="cr6-word" aria-pressed="false" data-pick="'+j+'-'+k+'">'+v+'</button>').join(''))+'</div>').join('')+'</div><div class="cr6-note">'+pic('home','')+'<p class="cr6-copy" aria-live="polite"></p></div><div class="cr6-draft" hidden><p>Copy sentences 2 and 3. Use a capital letter and a full stop.</p><label>2<input class="cr6-input" aria-label="Sentence 2" maxlength="50" autocomplete="off" spellcheck="false"></label><label>3<input class="cr6-input" aria-label="Sentence 3" maxlength="50" autocomplete="off" spellcheck="false"></label><details class="cr6-extra"><summary>Try your own last sentence</summary><p>Write one more idea about a room. Leave out names and addresses.</p><label>5<input class="cr6-own" aria-label="My last sentence" placeholder="I like my …" maxlength="65" autocomplete="off"></label><p class="subtle">Check this line with a friend.</p></details>'+row(button('hear',icon('volume-2')+'Listen','lilac')+button('check',icon('check')+'Check',''))+'</div>', 'Writing task');
  const own=q('.cr6-own'),inputs=all('.cr6-input'),lines=()=>prompts.map(([,opts,make],j)=>choices[j]===-1?'_____':make(opts[choices[j]])).concat(own.value.trim()||'I like my home.');
  const invalidate=()=>{get('next').disabled=true;feed('')};
  function update(){
   q('.cr6-copy').textContent=lines().map((line,j)=>(j+1)+'. '+line).join('\n');
   q('.cr6-draft').hidden=choices.includes(-1);
   invalidate()
  }
  all('[data-pick]').forEach(b=>b.onclick=()=>{
   const [j,k]=b.dataset.pick.split('-').map(Number);
   all('[data-pick]').forEach(z=>{if(z.dataset.pick.split('-')[0]===String(j))z.setAttribute('aria-pressed',z===b?'true':'false')});
   if(choices[j]!==k&&(j===1||j===2))inputs[j-1].value='';
   choices[j]=k;update();fx('tap')
  });
  inputs.forEach(v=>v.oninput=invalidate);own.oninput=update;
  on('hear',()=>speak(lines().join(' ')));
  on('check',()=>{
   const answer=lines();
   for(let x=0;x<2;x++){
    const got=inputs[x].value.trim().replace(/\s+/g,' ');
    if(got!==answer[x+1]){
     feed('Sentence '+(x+2)+' — '+(!got?'Try writing the line.':got.toLowerCase()===answer[x+1].toLowerCase()?'Check the capital letter.':got+'.'===answer[x+1]?'Add a full stop.':'Check each word in the note.'),'retry');
     inputs[x].focus();return
    }
   }
   if(own.value.trim()&&!/^[A-Z].+[.!?]$/.test(own.value.trim())){feed('Line 5 — start with a capital letter and check the end mark.','retry');own.closest('details').open=true;own.focus();return}
   success('Ready! Read your five sentences to a friend.')
  });update()
 }
 const render=()=>({count,read,ask,compare,listen,check,write})[t.mode]();
 render();
}
