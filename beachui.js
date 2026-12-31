'use strict';
function mountBeach9(host,t,api){
 const {icon,speak,done,fx}=api,one=q=>host.querySelector(q),many=q=>[...host.querySelectorAll(q)],at=id=>one('[data-bc="'+id+'"]');
 const btn=(k,s,ic='',cls='white')=>'<button class="btn '+cls+'" data-bc="'+k+'">'+(ic?icon(ic):'')+s+'</button>';
 const row=s=>'<div class="row bcLine">'+s+'</div>';
 const pic=(key,alt='')=>'<img draggable="false" src="art/'+key+'.webp" alt="'+alt+'">';
 const say=(s,ok=true)=>{let m=one('.feedback');m.className='feedback '+(ok?'correct':'retry');m.textContent=s};
 const tool=()=>row(btn('hear','Listen','volume-2','lilac')+btn('hint','Show words','eye'))+'<p class="bcMsg" hidden></p>';
 let i=0;const picked=[];
 const scene=(label,head,help,body,next,go)=>{
  quiet();
  host.innerHTML='<section class="bc9"><div class="kicker count">'+label+'</div><h2>'+head+'</h2><p class="subtle">'+help+'</p>'+body+'<p class="feedback" role="status"></p>'+row(btn('next',next,next==='Finish'?'check':'play',''))+'</section>';
  at('next').onclick=go;at('next').disabled=true
 };
 const listen=s=>{at('hear').onclick=()=>speak(s);at('hint').onclick=e=>{const p=one('.bcMsg');p.hidden=!p.hidden;p.textContent=s;e.currentTarget.innerHTML=icon('eye')+(p.hidden?'Show words':'Hide words')};speak(s)};
 const enable=()=>at('next').disabled=false;
 const choices=f=>many('[data-bchoice]').forEach(b=>b.onclick=()=>f(+b.dataset.bchoice,b));
 const check=(b,ok,yes,no)=>{
  if(!ok){fx('no');b.disabled=true;b.classList.add('bcWrong');say(no,false);return false}
  many('[data-bchoice]').forEach(el=>el.disabled=true);b.classList.add('bcRight');fx('yes');say(yes);enable();return true
 };
 function album(){
  const cue=t.cues[i];
  let cards=t.pics.map((p,k)=>{
   let order=t.order.indexOf(k),correct=order<i;
   return '<button class="bcCard'+(correct?' bcRight':'')+'" aria-label="Picture '+('ABCDEFG'[k])+'" data-bchoice="'+k+'" '+(correct?'disabled':'')+'>'+pic(p)+'<b>'+('ABCDEFG'[k])+'</b><span>'+(correct?order+1:'?')+'</span></button>'
  }).join('');
  scene('Clue '+(i+1)+' of 7','Find the picture.','Listen. Tap a picture to give it a number. Say what you can see.',tool()+'<div class="bcAlbum">'+cards+'</div>',i===6?'Finish':'Next',()=>++i<7?album():done());
  listen(cue);choices((k,b)=>{if(check(b,k===t.order[i],'Picture '+('ABCDEFG'[k])+' is number '+(i+1)+'. '+cue,'Listen again or tap Show words.')){b.querySelector('span').textContent=i+1;speak(cue)}})
 }
 function sounds(){
  if(i===t.cues.length){
   scene('Say it together','Can you hear the long ee sound?','Point to each green word. Then read the whole line aloud.','<div class="bcEcho">'+pic('bc-jean','Jean brushes her teeth.')+'<p><b>Jean</b> <b>keeps</b> her <b>teeth</b> really <b>clean</b>.</p></div>'+row(btn('hear','Listen','volume-2','lilac')+btn('said','I said it!','mic')),'Finish',done);
   at('hear').onclick=()=>speak(t.echo);
   at('said').onclick=()=>{say('Well done! The letters ee and ea can both say the long ee sound.');enable()};return
  }
  const w=t.cues[i],has=t.yes.includes(i);
  scene('Word '+(i+1)+' of '+t.cues.length,'Does it sound like the ee in see?','Listen to the word. Compare its vowel sound with see. Then choose.',tool()+row(btn('model','Hear “see”','volume-2')+btn('other','Hear “pet”','volume-2'))+'<div class="bcOptions"><button class="bcCard" data-bchoice="1">Yes, like see</button><button class="bcCard" data-bchoice="0">No, different</button></div>','Next',()=>{i++;sounds()});
  at('model').onclick=()=>speak('see');at('other').onclick=()=>speak('pet');listen(w);
  choices((k,b)=>{if(check(b,!!k===has,w+' '+(has?'has the long ee sound.':'has a different vowel sound.'),'Listen to “see”. Now play the word again.'))speak(w)})
 }
 const line=k=>(t.steps[k][1]?t.steps[k][1]+' ':'')+picked[k]+(k===5?'':'.');
 function save(){
  const img=one('.bcPost img');if(!img.naturalWidth){say('The picture is loading. Try again.',false);return}
  const cv=document.createElement('canvas');cv.width=1280;cv.height=1120;const ctx=cv.getContext('2d');
  ctx.fillStyle='#fffaf0';ctx.fillRect(0,0,1280,1120);ctx.drawImage(img,0,0,1280,427);
  ctx.font='bold 64px sans-serif';ctx.fillStyle='#163758';ctx.fillText('My holiday',62,191);ctx.fillText('plan',62,271);
  ctx.fillStyle='#008269';ctx.font='bold 39px sans-serif';ctx.fillText('Unit 9    •    At the beach',65,345);
  picked.forEach((s,k)=>{ctx.font='bold 42px sans-serif';ctx.fillStyle=k>4?'#6a45a0':'#163758';ctx.fillText(k===5?'My friend says “'+line(k)+'”':line(k),63,520+k*83,1140)});
  ctx.fillStyle='#007967';ctx.font='bold 30px sans-serif';ctx.fillText('My English Buddy Year 2    •    Mr. Asnawi Romly',65,1055);
  const link=document.createElement('a');link.download='My-holiday-plan.png';link.href=cv.toDataURL('image/png');link.click();
 }
 function plan(){
  const n=t.steps.length,end=i===n;
  const lines=picked.map((s,k)=>'<button class="bcRead" data-read="'+k+'">'+icon('volume-2')+'<span>'+(k===5?'My friend says “'+line(k)+'”':line(k))+'</span></button>').join('');
  if(end){
   scene('Your plan is ready','My holiday plan','Listen to each line. Share your plan with a friend. Let your friend read the last line.','<div class="bcPost">'+pic('beach','Tiger building a sandcastle')+'<div>'+lines+'</div></div>'+row(btn('reset','Edit plan','pencil')+btn('save','Save plan','download')+btn('said','We said it!','mic','lilac')),'Finish',done);
   at('reset').onclick=()=>{i=0;plan()};at('save').onclick=save;at('said').onclick=()=>{say('Great! You can save your plan before you finish.');enable()};
   many('[data-read]').forEach(b=>b.onclick=()=>speak(line(+b.dataset.read)));return
  }
  const [title,start,words]=t.steps[i],opts=words.map((w,k)=>'<button class="bcCard" data-bchoice="'+k+'">'+w+'</button>').join('');
  scene('My plan · '+(i+1)+' of 6',title,'Choose your own idea. Listen and repeat. You can change your choice.','<div class="bcStage">'+pic(['p112','p114','p109','p113','p106','p107'][i])+'<div><h3>'+(start||'My friend says')+' …</h3><div class="bcOptions">'+opts+'</div></div></div>'+(i?row(btn('back','Back')):''),i===n-1?'Read my plan':'Next',()=>{i++;plan()});
  if(i)at('back').onclick=()=>{i--;plan()};
  const choose=(k,read=true)=>{picked[i]=words[k];many('[data-bchoice]').forEach(b=>{b.classList.toggle('bcRight',+b.dataset.bchoice===k);b.setAttribute('aria-pressed',k===+b.dataset.bchoice?'true':'false')});enable();say(line(i));if(read)speak(line(i))};
  choices(k=>choose(k));if(picked[i])choose(words.indexOf(picked[i]),false)
 }
 ({album,sounds,plan})[t.mode]();
 return ()=>{quiet()}
}

