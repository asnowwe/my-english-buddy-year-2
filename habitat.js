'use strict';
const habitat6=(()=>{
 const lines=[
  "polar region", "ocean", "jungle", "desert", "mountains",
  "It is white and blue. There is ice.", "It is blue. There are waves.", "It is green. There are lots of trees.", "It is yellow. There is sand.", "There are high peaks and grey rocks.",
  "You find snow in polar regions.", "You find coral in the ocean.", "You find trees in the jungle.", "You find sand in the desert.", "You find rocks in the mountains.",
  "tiger", "parrot", "camel", "goat", "polar bear", "shark", "jellyfish", "penguin",
  "You find tigers in the jungle.", "You find parrots in the jungle.", "You find camels in the desert.", "You find goats in the mountains.", "You find polar bears in the Arctic.", "You find sharks in the ocean.", "You find jellyfish in the ocean.", "You find penguins in Antarctica.",
  "Imagine a house by the sea.", "There are two bedrooms.", "There is a big blue door.", "There are three windows.", "There is a tree in the garden."
],
   places=lines.slice(0,5),clues=lines.slice(5,10),find=lines.slice(10,15),
   animals=lines.slice(15,23),facts=lines.slice(23,31),dream=lines.slice(31),
   things=['snow','coral','trees','sand','rocks'],habitats=[2,2,3,4,0,1,1,0],
   questions=['Where is the house?','How many bedrooms are there?','What colour is the door?','How many windows are there?','What is in the garden?'],
   options=[['By the sea','In the jungle','In the desert'],['Two','One','Four'],['Blue','Yellow','Red'],['Three','Five','One'],['A tree','A car','A bike']],
   order=[3,1,4,2,0],creatures=[5,2,4,0,6,1,7,3],
   labels=['bedrooms','windows','door','garden'],
   captionChoices=[['one','two','three','four','five','six'],['one','two','three','four','five','six'],['blue','red','yellow','green','brown','purple','black','white','orange','pink'],['yes','no']];
 return {places,clues,find,animals,facts,dream,things,habitats,questions,options,order,creatures,labels,captionChoices}
})();
const houseHabitatPages=(()=>{
 const h=habitat6, by=(xs,ids)=>ids.map(i=>xs[i]);
 const task=(mode,title,icon,skill,props={})=>({kind:'habitat6',mode,title,icon,skill,...props});
 const page=(page,title,skills,focus,tip,...tasks)=>({page,title,skills,focus,tip,tasks:tasks.map(t=>({...t,page}))});
 return [
  page(78,'Habitats','LSRW','Explore five habitats. Listen for colour clues and write about what you find.',
   'Point out the colours in each photo. The clues describe these pictures. Other habitats may also have trees, rocks or snow. Ask what else the children can see.',
   task('places','Listen & find','headphones','LS',{cues:by(h.places,h.order),order:h.order,labels:h.places}),
   task('clues','Colour clues','ear','LR',{cues:by(h.clues,[2,4,0,1,3]),order:[2,4,0,1,3],labels:h.places}),
   task('things','What can you find?','text-search','RS',{cues:by(h.find,[1,4,3,0,2]),order:[1,4,3,0,2],labels:h.things}),
   task('write','Write the words','pencil','RW',{cues:h.find,labels:h.things})),
  page(79,'Animal homes','SLRW','Name eight animals, match them to habitats and make a picture poster to show a friend.',
   'These are examples of where animals live. A polar bear lives in the Arctic. Penguins can live in Antarctica. Keep the two apart in the polar project. Recreate the poster with paper, cotton wool and crayons.',
   task('animals','Name the animals','headphones','LS',{order:h.creatures,cues:by(h.animals,h.creatures),labels:h.animals}),
   task('homes','Where do they live?','sprout','RS',{cues:h.facts,labels:h.animals,places:h.places,habitats:h.habitats}),
   task('build','Build & say','puzzle','WS',{phrases:by(h.facts,[2,1,5,3,4,7])}),
   task('project','Make a habitat','palette','SW',{labels:h.places,animals:h.animals,things:h.things})),
  page(80,'My dream house','LSWR','Imagine a house, draw it, write captions and take a friend on a tour.',
   'Use the new model script for listening. Then let children invent their own house or use the model. Say what they have drawn. The drawing and captions stay in this tab until reload. Print before leaving. There is no need for an address.',
   task('dream','Listen & imagine','headphones','LR',{cues:h.dream,questions:h.questions,options:h.options}),
   task('draw','Draw my house','brush','LS',{cues:h.dream}),
   task('caption','My house book','pencil','WR',{labels:h.labels}),
   task('tour','Show & tell','users-round','SL',{questions:['How many bedrooms are there?','How many windows are there?','What colour is the door?','Is there a garden?']}))
 ];
})();
const homeSketch6={lines:[],values:['','','','']};
function mountHabitat6(host,t,api){
 const h=habitat6,{mode}=t,{speak,icon,fx,done}=api;
 if(mode==='build')return buildWords(host,t,api);
 const $=s=>host.querySelector(s),all=s=>[...host.querySelectorAll(s)],get=k=>$('[data-ha="'+k+'"]'),on=(k,f)=>get(k).onclick=f;
 const photo=(i,alt='')=>'<img alt="'+alt+'" src="art/ha6-'+i+'.webp" draggable="false">';
 const button=(k,text,cls='white',extra='')=>'<button type="button" class="btn '+cls+'" data-ha="'+k+'" '+extra+'>'+text+'</button>';
 const row=s=>'<div class="ha6-row">'+s+'</div>', status='<p role="status" class="feedback"></p>';
 const head=(tag,title,help,body)=>{host.innerHTML='<div class="ha6"><div class="kicker count">'+tag+'</div><h2>'+title+'</h2><p class="subtle">'+help+'</p>'+body+'</div>'};
 const note=(s,c='')=>{const e=$('.feedback');e.textContent=s;e.className='feedback '+c;if(c)fx(c==='correct'?'yes':'no')};
 const printer=()=>button('print',icon('printer')+'Print mine');
 const credit='<strong class="ha6-by">My English Buddy Year 2 &nbsp; / &nbsp; The old house &nbsp; / &nbsp; Mr. Asnawi Romly</strong>';
 const listen=()=>button('hear',icon('volume-2')+'Listen','lilac');
 const print=()=>{quiet();window.print()};
 const last=(label='Finish')=>button('next',icon('check')+label,'','disabled');
 const cards=(ids,label,offset=null)=>'<div class="ha6-cards">'+ids.map(j=>'<button class="ha6-card" data-id="'+j+'">'+(offset===null?'':photo(j+offset))+'<span>'+label(j)+'</span></button>').join('')+'</div>';
 const rotate=(j,n)=>[(j+1)%n,j,(j+n-1)%n];
 let i=0;
 const order=t.order||[],n=t.cues?.length||0;
 const forward=()=>row(button('next',i===n-1?icon('check')+'Finish':'Next','','disabled'));
 function pass(msg,audio){
   note(msg,'correct');if(audio)speak(audio);
   get('next').disabled=false;
   on('next',()=>{quiet();if(++i===n)return done();round()})
 }
 function round(){
   const j=order[i]??i,cue=t.cues[i],counter='Round '+(i+1)+' of '+n;
   let title,help,choices,prompt='',answer=j,result=cue,sound=cue,helpLine='',hasSound=false;
   const options=(ids,labels,offset=null)=>cards(shuffle(ids),k=>labels[k],offset);
   if(mode==='places'||mode==='animals'){
     const animal=mode==='animals';
     title=animal?'Which animal do you hear?':'Which habitat do you hear?';
     help='Listen. Choose a picture and say the word aloud.';hasSound=true;
     choices=options(rotate(j,n),t.labels,animal?10:0);
     result='Say it! '+cue;helpLine='Listen again. Find the matching word under a photo.'
   }else if(mode==='clues'){
     title='Which photo matches the clues?';help='Listen for the colour or thing. Read the clues if you need help.';hasSound=true;
     choices=options(rotate(j,n),h.places,0);result=h.places[j]+' • '+cue;
     helpLine='Try the words under each photo. Look for '+['ice','waves','lots of trees','sand','high peaks'][j]+'.'
   }else if(mode==='things'){
     title='What can you see in the small picture?';
     help='Look at both photos. Complete the sentence. Say it with a friend.';
     prompt='<div class="ha6-pair">'+photo(j,h.places[j])+photo(j+5,'Close-up')+'</div><h3>'+cue.replace(h.things[j],'_____')+'</h3>';
     choices=options(rotate(j,n),h.things);
     helpLine='Look again. The word begins with '+h.things[j][0]+'.'
   }else if(mode==='write'){
     const word=t.labels[i],bank=[2,0,3,1,4].map(k=>t.labels[k]);
     head('Word '+(i+1)+' of '+n,'Complete the sentence.','Type the missing word. Use the word bank to help you.',
       '<div class="ha6-bank">'+bank.map(x=>'<span>'+x+'</span>').join('')+'</div><div class="ha6-pair">'+photo(i,h.places[i])+photo(i+5,'Missing word')+'</div>'+
       '<form class="ha6-sentence">'+cue.replace(word,'<input autocomplete="off" aria-label="Missing word" spellcheck="false" maxlength="12">')+row(button('check',icon('check')+'Check','')+listen())+'</form>'+status+forward());
     const field=$('input');
     function check(){
       if(field.value.trim().toLowerCase()!==word)return note('Start with '+word[0]+'. Look for a word with '+word.length+' letters.','retry');
       field.value=word;field.disabled=get('check').disabled=true;pass(cue,cue)
     }
     $('form').onsubmit=e=>{e.preventDefault();if(!field.disabled)check()};on('check',check);on('hear',()=>speak(cue));return
   }else if(mode==='homes'){
     title='Where can you find this animal?';help='Choose a habitat. Listen to the sentence and say it to a partner.';
     answer=h.habitats[i];prompt='<div class="ha6-solo">'+photo(10+i)+'<strong>'+h.animals[i]+'</strong></div>';
     const wrong=[[3,0],[0,1],[1,0],[1,0],[3,2],[2,3],[4,3],[2,3]][i];
     choices=options([answer,...wrong],h.places,0);helpLine='Look for '+['lots of trees','lots of trees','sand','high rocks','ice','waves','waves','ice'][i]+'.'
   }else if(mode==='dream'){
     title=t.questions[i];help='Listen to one detail. Pick the answer and picture it in your mind.';hasSound=true;
     answer=0;choices=options([0,1,2],t.options[i]);helpLine='Listen once more or choose Show words.'
   }
   const controls=hasSound?row(listen()+button('read',icon('eye')+'Show words'))+'<h3 class="ha6-cue" hidden>'+cue+'</h3>':'';
   head(counter,title,help,prompt+controls+choices+status+forward());
   if(hasSound){
     on('hear',()=>speak(cue));on('read',()=>{const el=$('.ha6-cue');el.hidden=!el.hidden;get('read').innerHTML=icon(el.hidden?'eye':'eye-off')+(el.hidden?'Show words':'Hide words')})
   }
   all('[data-id]').forEach(b=>b.onclick=()=>{
     if(+b.dataset.id!==answer){b.classList.add('ha6-miss');note(helpLine,'retry');if(hasSound)speak(cue);return}
     all('[data-id]').forEach(o=>o.disabled=true);b.classList.add('ha6-good');pass(result,sound)
   })
 }
 if(['places','animals','clues','things','write','homes','dream'].includes(mode)){round();return}
 if(mode==='project'){
   let place=-1,feature=-1,animal=-1;
   const first=()=>{
     head('Project • 1 of 3','Choose a habitat.','Make a habitat poster. Pick a place, add two picture cards and tell a friend.',cards([0,1,2,3,4],i=>h.places[i],0));
     all('[data-id]').forEach(b=>b.onclick=()=>{place=+b.dataset.id;feature=animal=-1;speak(h.places[place]);stage()})
   };
   function stage(){
     const ready=animal>=0,findFeature=feature<0;
     const spots=[feature===-1?-1:5+feature,ready?animal+10:-1];
     const result='<figure class="ha6-print ha6-poster"><h3>'+h.places[place]+'</h3><div class="ha6-scenes">'+photo(place,h.places[place])+spots.map((id,k)=>'<span>'+(id===-1?'?':photo(id)+'<b>'+(k?h.animals[animal]:h.things[feature])+'</b>')+'</span>').join('')+'</div>'+
       (ready?'<figcaption>'+h.find[place]+'<br>'+h.facts[animal]+'</figcaption>':'')+credit+'</figure>';
     const candidate=findFeature?rotate(place,5):[4,7,5,6,0,1,2,3];
     head(ready?'My poster':'Project • '+(findFeature?2:3)+' of 3',ready?'Show your poster.':findFeature?'What belongs in your picture?':'Which animal can live here?',
       ready?'Read both lines to a friend. Print your poster or copy it on paper.':findFeature?'Choose a detail that matches the photo.':'Tap one animal to add it to your habitat.',
       result+(ready?'':cards(shuffle(candidate),k=>(findFeature?h.things:h.animals)[k],findFeature?5:10))+status+
       row(button('reset',icon('rotate-ccw')+'Change place')+(ready?listen()+printer()+button('finish',icon('check')+'I shared it!',''):'')));
     on('reset',first);
     if(ready){
       on('print',print);on('hear',()=>speak(h.find[place],()=>speak(h.facts[animal])));on('finish',done)
     }else all('[data-id]').forEach(b=>b.onclick=()=>{
       const j=+b.dataset.id;
       if((findFeature?j:h.habitats[j])!==place){b.classList.add('ha6-miss');return note('Try the card for '+(findFeature?h.things[place]:h.animals[h.habitats.indexOf(place)])+'.','retry')}
       if(findFeature)feature=j;else animal=j;
       fx('yes');speak(findFeature?h.find[j]:h.facts[j]);stage()
     })
   }
   first();return
 }
 renderSketch();
 function renderSketch(){
   const memo=homeSketch6,L=memo.lines,vals=memo.values,model=['two','three','blue','yes'];
   const scene='<canvas width="970" height="540" aria-label="My house drawing"></canvas>';
   const choices=(i)=>'<select data-opt="'+i+'" aria-label="'+h.labels[i]+'"><option value="">Choose</option>'+h.captionChoices[i].map(s=>'<option '+(vals[i]===s?'selected':'')+'>'+s+'</option>').join('')+'</select>';
   const number=(x,k)=>x==='one'?'There is one '+k+'.':'There are '+x+' '+k+'s.';
   const replies=v=>[number(v[0],'bedroom'),number(v[1],'window'),'The door is '+v[2]+'.',v[3]==='yes'?'Yes, there is.':'No, there isn’t.'];
   const captions=v=>[...replies(v).slice(0,3),v[3]==='yes'?'There is a garden.':'There isn’t a garden.'];
   function example(v){
     const count=h.captionChoices[1].indexOf(v[1]||model[1])+1;
     const colour=v[2]||model[2],garden=(v[3]||model[3])==='yes';
     const windows=Array.from({length:count},(_,j)=>{
       const [x,y]=[[107,105],[207,105],[261,105],[207,151],[261,151],[157,105]][j];
       return '<g transform="translate('+x+' '+y+')"><rect width="35" height="29" fill="#b3eeff"/><path d="M17 0v29M0 14h35" stroke-width="2.5"/></g>'
     }).join('');
     return '<svg class="ha6-example" viewBox="0 0 470 231" role="img" aria-label="House with '+(v[1]||model[1])+' '+(count===1?'window':'windows')+', a '+colour+' door and '+(garden?'a tree in the garden':'no garden')+'"><rect width="470" height="231" fill="#d9f4ff"/><circle cx="405" cy="48" r="28" fill="#ffd354"/><path fill="#55bdd4" d="M0 135H470V231H0z"/><path fill="'+(garden?'#8acd72':'#f5d9a2')+'" d="M0 210Q200 114 470 181V232H0Z"/><g stroke="#773c2a" stroke-width="4" stroke-linejoin="round"><path fill="#fff0bf" d="M86 86H315V199H86z"/><path fill="#fb7758" d="M56 89L138 27H266L338 89Z"/><rect x="127" y="146" width="43" height="53" fill="'+colour+'"/><circle cx="161" cy="175" r="3" fill="#fff"/>'+windows+(garden?'<path stroke-width="10" d="M375 96V195"/><path fill="#48ae79" d="M364 131C318 151 304 86 345 82C352 36 413 73 397 103C427 133 385 153 364 131"/>':'')+'</g></svg>'
   }
   function redraw(){
     const cv=$('canvas');if(!cv)return;
     const g=cv.getContext('2d');g.fillStyle='white';g.fillRect(0,0,cv.width,cv.height);
     g.lineJoin=g.lineCap='round';
     L.forEach(({path,ink,width})=>{
       g.strokeStyle=ink;g.lineWidth=width;g.beginPath();g.moveTo(...path[0]);if(path.length===1)g.lineTo(path[0][0]+.1,path[0][1]+.1);
       for(let j=1;j<path.length;j++)g.lineTo(...path[j]);g.stroke()
     })
   }
   if(mode==='draw'){
     const palette=[['Navy','#153e63'],['Red','#de3d3d'],['Orange','#f88130'],['Yellow','#ffca28'],['Green','#13a168'],['Blue','#308ddd'],['Purple','#8d57c2'],['Brown','#8c573b']];
     head('Art studio','Draw your dream house.','Listen to the five ideas. Draw that house or invent your own. Show a door, windows and a roof.',
       '<div class="ha6-prompts">'+h.dream.map((s,i)=>'<button data-idea="'+i+'">'+icon('volume-2')+(i+1)+'. '+s+'</button>').join('')+'</div>'+
       '<div class="ha6-tools">'+palette.map(([name,colour],j)=>'<button aria-label="'+name+'" aria-pressed="'+(!j)+'" data-ink="'+colour+'" style="--ink6:'+colour+'"></button>').join('')+button('rub',icon('eraser')+'Eraser','white','aria-pressed="false"')+button('undo',icon('undo-2')+'Undo')+'</div>'+
       '<figure class="ha6-print">'+scene+credit+'</figure>'+status+row(button('paper','I drew on paper')+printer()+last('I drew it!')));
     const cv=$('canvas');let ink=palette[0][1],active=null;
     const sync=()=>{get('undo').disabled=!L.length;get('print').disabled=!L.length;const strokes=L.filter(l=>l.ink!=='#ffffff').length;get('next').disabled=strokes<3;note(strokes<3?'Draw at least three lines. '+strokes+' of 3 so far.':'Add more details or tap “I drew it!” when you are ready.');redraw()};
     all('[data-idea]').forEach(b=>b.onclick=()=>{speak(h.dream[+b.dataset.idea]);b.classList.add('ha6-good')});
     const setInk=(b,val)=>{ink=val;all('[data-ink], [data-ha="rub"]').forEach(o=>o.setAttribute('aria-pressed',o===b))};
     all('[data-ink]').forEach(b=>b.onclick=()=>setInk(b,b.dataset.ink));on('rub',()=>setInk(get('rub'),'#ffffff'));
     const point=e=>{const r=cv.getBoundingClientRect();return [Math.round((e.clientX-r.left)*cv.width/r.width),Math.round((e.clientY-r.top)*cv.height/r.height)]};
     cv.onpointerdown=e=>{if(active!==null||e.button!==0)return;e.preventDefault();active=e.pointerId;cv.setPointerCapture(active);L.push({path:[point(e)],ink,width:ink==='#ffffff'?38:7});sync()};
     cv.onpointermove=e=>{if(active!==e.pointerId||!L.length)return;const l=L.at(-1),xy=point(e),g=cv.getContext('2d');g.strokeStyle=l.ink;g.lineWidth=l.width;g.beginPath();g.moveTo(...l.path.at(-1));g.lineTo(...xy);g.stroke();l.path.push(xy)};
     cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{if(e.pointerId===active)active=null};
     on('undo',()=>{if(active===null){L.pop();sync()}});on('next',done);on('print',print);
     on('paper',()=>{get('next').disabled=false;note('Point to your drawing. Tell a friend what you can see.')});
     sync();return
   }
   const drawing=L.length?scene:'<div class="ha6-preview">'+example(vals)+'</div>';
   if(mode==='caption'){
     head('Write about your house','Make a page for your book.','Choose four details. Use your own picture or the example. Read the sentences, then copy them into your book.',
       '<div class="ha6-options">'+['Bedrooms','Windows','Door colour','Garden'].map((q,j)=>'<label>'+q+choices(j)+'</label>').join('')+'</div>'+
       '<figure class="ha6-print"><h3>My dream house</h3>'+drawing+'<figcaption></figcaption>'+credit+'</figure>'+status+row(printer()+last('I wrote it!')));
     const sync=()=>{const ready=vals.every(Boolean);if(!L.length)$('.ha6-preview').innerHTML=example(vals);$('figcaption').innerHTML=ready?captions(vals).join('<br>'):'Choose all four details above.';get('next').disabled=get('print').disabled=!ready};
     all('select').forEach(e=>e.onchange=()=>{vals[+e.dataset.opt]=e.value;sync()});
     on('print',print);on('next',done);sync();redraw();return
   }
   const answers=replies(vals.every(Boolean)?vals:model);
   function tour(){
     const personal=vals.every(Boolean);
     head('Question '+(i+1)+' of 4','Take a friend on a tour.',(personal?'Use your answers from My house book.':'Practise with the example house.')+' One friend asks. The other answers. Then swap.',
       '<figure class="ha6-tour">'+(personal?drawing:example(model))+'</figure><div class="ha6-chat"><button data-ha="ask">'+icon('volume-2')+t.questions[i]+'</button><button data-ha="answer">'+icon('volume-2')+answers[i]+'</button></div>'+status+row(last(i===3?'Finish':'Next pair')));
     let seen=new Set();['ask','answer'].forEach((key,k)=>on(key,()=>{seen.add(key);speak(k?answers[i]:t.questions[i]);get(key).classList.add('ha6-good');if(seen.size===2){note('Your turn! Say both lines with a friend.');get('next').disabled=false}}));
     on('next',()=>{quiet();if(++i===4)return done();tour()});redraw()
   }
   tour()
 }
}
