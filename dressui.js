'use strict';
function mountDress7(host,t,api){
 const {speak,icon,fx,done}=api,one=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s)),seen=new Set(),numbers=[],picked=[];
 let i=0,learn=t.mode==='closet',reading=false,current=-1,queue=0;
 const image=id=>'<img draggable="false" alt="" src="art/gd-'+id+'.webp">';
 const button=(name,attr,ic='',light=false)=>'<button class="btn'+(light?' white':'')+'" data-'+attr+'>'+(ic?icon(ic):'')+name+'</button>';
 const status=(str,yes=true)=>{const x=one('.feedback');x.className='feedback '+(yes?'correct':'retry');x.textContent=str};
 const next=()=>one('[data-next]').disabled=false;
 const stage=(kicker,title,hint,body,label,fn)=>{
  quiet();host.innerHTML='<section class="gdStage"><span class="kicker count">'+kicker+'</span><h2>'+title+'</h2><p class="subtle">'+hint+'</p>'+body+'<p role="status" class="feedback"></p><div class="row">'+button(label,'next','chevron-right')+'</div></section>';
  one('[data-next]').onclick=fn;one('[data-next]').disabled=true
 };
 const label=k=>gdLines[k].split(' ')[1];
 function puzzles(){
  const clothes=t.mode==='closet',n=t.order.length,win=t.order[i],words=clothes?gdWords:gdLines,cue=t.cues[i];
  const count=()=>learn?seen.size+' of 10 items':'Clue '+(i+1)+' of '+n;
  const help=learn?'Tap all ten pictures. Listen and repeat each word.':clothes?'Listen and find the right picture. The numbers show the order.':'Listen for the item and its colour. Choose the picture, then say the whole sentence.';
  const cards=words.map((w,k)=>'<button class="gdTile'+(seen.has(k)?' found" disabled':'"')+' data-k="'+k+'">'+image((clothes?'v':'c')+k)+'<span>'+(learn?w:seen.has(k)?numbers[k]+' · '+(clothes?w:label(k)):'Picture '+(k+1))+'</span></button>').join('');
  const tools=learn?'':'<div class="row gdTools">'+button('Listen','hear','volume-2')+button(reading?'Hide words':'Show words','read','eye',true)+'</div><p class="gdScript"'+(reading?'':' hidden')+'>'+cue+'</p>';
  stage(count(),learn?'What’s in the wardrobe?':clothes?'Find the clothes.':'Look at the cats’ clothes.',help,tools+'<div class="gdCards '+(clothes?'':'gdEight')+'">'+cards+'</div>',learn?'Let’s practise':i===n-1?'Finish':'Next',()=>{if(learn){learn=false;seen.clear()}else if(++i===n){done();return}puzzles()});
  all('[data-k]').forEach((b,k)=>b.onclick=()=>{
    if(learn){seen.add(k);b.classList.add('found');speak(words[k]);one('.count').textContent=count();status(seen.size===n?'Ready! Listen for each word.':'Say it with me. '+words[k]);if(seen.size===n)next();return}
    if(k!==win){fx('no');b.disabled=true;b.classList.add('missed');status(clothes?'Listen again. Try another picture.':'Check the colour and the clothes.',false);return}
    seen.add(k);numbers[k]=i+1;b.classList.add('found');b.querySelector('span').textContent=(i+1)+' · '+(clothes?words[k]:label(k));
    all('[data-k]').forEach(x=>x.disabled=true);fx('yes');status('Say it aloud. '+words[k]);speak(words[k]);next()
  });
  if(!learn){one('[data-hear]').onclick=()=>speak(cue);one('[data-read]').onclick=e=>{reading=!reading;one('.gdScript').hidden=!reading;e.currentTarget.innerHTML=icon('eye')+(reading?'Hide words':'Show words')};speak(cue)}
 }
 function trail(){
  const rolled=current>=0,n=gdLooks.length,stop=current===n-1;
  const path=gdLooks.map((v,j)=>'<div class="gdSquare '+(picked.includes(j)?'found ':j<current?'passed ':'')+(current===j?'here':'')+'"><b>'+(j+1)+'</b>'+image('b'+j)+'</div>').join('');
  const spin=()=>{let roll=1+Math.floor(Math.random()*3);current=Math.min(n-1,current+roll);trail();one('.gdTurn').textContent='You spun '+roll+'! Look at square '+(current+1)+'.'};
  const win=gdLooks[current],others=rolled?gdLooks.map((v,j)=>j).filter(j=>j!==current&&gdLooks[j].split(' ').at(-1)===win.split(' ').at(-1)):[];
  const opts=rolled?shuffle([current,...others]):[];
  const prompt=rolled?'<p class="gdTurn"></p><div class="gdTrailQuiz">'+image('b'+current)+'<div>'+opts.map(k=>'<button class="gdOpt" data-a="'+k+'">'+gdLooks[k]+'</button>').join('')+'</div></div><div class="row">'+button('Listen for a clue','hint','volume-2',true)+'</div>':'';
  stage('Start · '+(current+1)+' of 18 · Finish','Pack your suitcase!',rolled?'Pick the words that match the clothes. Say the colour and the name.':'Spin to move 1, 2 or 3 spaces. Collect clothes on the way to square 18.','<div class="gdPath">'+path+'</div>'+prompt,stop?'Finish':rolled?'Spin again':'Spin',stop?done:spin);
  if(!rolled){next();return}
  one('[data-hint]').onclick=()=>speak(win);all('[data-a]').forEach(b=>b.onclick=()=>{
    if(+b.dataset.a!==current){b.classList.add('missed');b.disabled=true;fx('no');status('Check the colour of the clothes. Try again.',false);return}
    fx('yes');b.classList.add('found');all('[data-a]').forEach(x=>x.disabled=true);picked.push(current);one('.gdSquare.here').classList.add('found');speak(win);next();
    status(stop?'You made it! You packed '+picked.length+' items.':'In the suitcase! Say “'+win+'”.')
  })
 }
 const line=k=>'I’m wearing '+gdLooks[k]+'.';
 function model(){
  if(i===6){
   const s=picked.map(line);
   stage('My outfit','Time for a fashion show!','Listen and read. Tell a partner about your six choices. Then ask, “Do you like my clothes?”','<div class="gdTalk">'+picked.map((k,j)=>'<button class="gdOpt" data-line="'+j+'">'+image('b'+k)+s[j]+icon('volume-2')+'</button>').join('')+'</div><div class="row gdTools">'+button('Listen to all','read','volume-2')+button('I said it!','said','mic',true)+'</div>','Finish',done);
   const play=(k,loop,id)=>{if(id!==queue)return;all('[data-line]').forEach((b,j)=>b.classList.toggle('found',j===k));if(k===6)return;speak(s[k],()=>{if(id===queue)play(loop?k+1:6,loop,id)})};
   one('[data-read]').onclick=()=>play(0,true,++queue);all('[data-line]').forEach((b,j)=>b.onclick=()=>play(j,false,++queue));
   one('[data-said]').onclick=()=>{fx('yes');status('Great! Now listen to your partner.');next()};return
  }
  const choices=[[0,8,12],[1,7,13],[2,6,14],[3,9,15],[4,10,16],[5,11,17]][i],noun=gdLooks[choices[0]].split(' ').at(-1),pl=i>=3;
  let index=-1;
  stage('My outfit · '+(i+1)+' of 6','Choose '+(pl?'your ':'a ')+noun+'.','Choose a picture. Use “a” for one item or “—” for a pair.','<div class="gdRack">'+choices.map(k=>'<button data-p="'+k+'" aria-label="'+gdLooks[k]+'" aria-pressed="false" class="gdTile">'+image('b'+k)+'</button>').join('')+'</div><div class="gdInput">I’m wearing <select aria-label="Choose the article"><option value="">…</option><option value="a">a</option><option value="none">—</option></select> <select aria-label="Choose a colour"><option value="">colour</option>'+shuffle(choices).map(k=>'<option value="'+k+'">'+gdLooks[k].split(' ').at(-2)+'</option>').join('')+'</select> '+noun+'.</div><div class="row">'+button('Check','check','check')+'</div>',i===5?'My outfit':'Next',()=>{i++;model()});
  all('[data-p]').forEach(b=>b.onclick=()=>{index=+b.dataset.p;all('[data-p]').forEach(z=>z.setAttribute('aria-pressed',String(z===b)));speak(gdLooks[index])});
  const [a,col]=all('select');
  one('[data-check]').onclick=()=>{
   if(index<0||!a.value||!col.value){status('Choose a picture. Fill both gaps.',false);return}
   if(a.value!==(pl?'none':'a')){fx('no');status(pl?'We say “socks”, “shoes” and “trousers” without “a”.':'One item. Put “a” before the colour.',false);return}
   if(index!==+col.value){fx('no');status('Look again. What colour did you choose?',false);return}
   a.replaceWith(document.createTextNode(pl?'':'a'));col.replaceWith(document.createTextNode(col.selectedOptions[0].text));all('[data-p],[data-check]').forEach(x=>x.disabled=true);picked.push(index);speak(line(index));fx('yes');status('Yes! '+line(index));next()
  }
 }
 ({closet:puzzles,colour:puzzles,trail,model})[t.mode]();
 return ()=>{queue++;quiet()}
}
