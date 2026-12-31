/* Let’s play!  Pages 25, 29, 32 and 33. */
(() => {
'use strict';
const toys=['kite','doll','monster','plane','computer game','train','car','ball','bike','go-kart'];
const school=['pen','rubber','pencil','book','notebook','bag','desk','ruler','pencil case'];
const numbers=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
const paint={red:'#e83943',orange:'#f78016',yellow:'#ffc90f',green:'#19ab64',blue:'#217de6',purple:'#854cca',pink:'#f777ae',black:'#25324a',brown:'#945633',grey:'#8494ab'};
const adjectives=['big','small','long','short','new','old','beautiful','ugly'];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const select=(id,options,title)=>`<select data-word="${id}" aria-label="${title}"><option value="">${title}</option>${options.map(a=>`<option>${a}</option>`).join('')}</select>`;
const btn=(id,html,cls='white',extra='')=>`<button type="button" data-do="${id}" class="btn ${cls}" ${extra}>${html}</button>`;
const route=['Start','o3',1,'t4','o0',10,4,'t8',7,'o7',8,'t9','o5','o8','t5',6,'t3','t0',5,'t2','o2','t1',3,'t6',2,'o1',9,'o4','t7','Finish'];
const rows=[[25,26,27,28,29],[24,23,22,21,20],[15,16,17,18,19],[14,13,12,11,10],[5,6,7,8,9],[4,3,2,1,0]];
const nameOf=a=>typeof a==='number'?numbers[a]:(a[0]==='t'?toys:school)[+a[1]];
const picture=a=>typeof a==='number'?`<b>${a}</b>`:`<img alt="" draggable="false" src="art/${a}.webp">`;
function spelling(zone,api) {
  const {icon,speak,fx}=api;
  const find=s=>zone.querySelector(s);
  let step=1,win=false,hint=0;
  const render=()=>{
    win=false;hint=0;
    const word=nameOf(route[step]);
    const shuffled=Array.from(word).filter(a=>/[a-z]/.test(a));
    for(let n=shuffled.length-1;n>0;n--){
      const j=Math.floor(Math.random()*(n+1));
      [shuffled[n],shuffled[j]]=[shuffled[j],shuffled[n]];
    }
    if(shuffled.join('')===word.replace(/[^a-z]/g,''))shuffled.push(shuffled.shift());
    zone.innerHTML=`<h2>Follow the spelling trail</h2>
      <p class="subtle">Start at the bottom right. Tap the gold square to listen. Spell its name.</p>
      <div class="tc-game">
        <div class="tc-map" role="group" aria-label="Spelling board starting at the bottom right">
        ${rows.flat().map(i=>{
          const a=route[i],arrow=i%5===4?'↑':Math.floor(i/5)%2?'→':'←';
          const dir=i%5===4?'up':arrow==='→'?'right':'left';
          const way=`<i class="tc-way tc-${dir}" aria-hidden="true">${arrow}</i>`;
          if(!i||i===29)return `<span class="tc-end">${a}${i?'':way}</span>`;
          return `<button type="button" data-place="${i}" class="tc-place ${i===step?'tc-now':i<step?'tc-won':''}" aria-label="${i<step?'Hear '+nameOf(a):i===step?'Listen to word '+i:'Step '+i}" ${i>step?'disabled':i===step?'aria-current="step"':''}>
            ${picture(a)}${i<step?icon('check'):''}${way}</button>`;
        }).join('')}</div>
        <div class="tc-play"><span class="kicker">Word ${step} of 28</span>
          <button class="tc-preview" type="button" data-do="listen" aria-label="Listen to the word">${picture(route[step])}${icon('volume-2')}</button>
          <form novalidate>
            <label for="tc-entry">Type or tap the letters.</label>
            <input type="text" id="tc-entry" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="24" placeholder="${word.replace(/[a-z]/g,'_')}" />
            <div class="tc-letters">${shuffled.map(ch=>`<button type="button" data-letter="${ch}">${ch}</button>`).join('')}</div>
            <div class="tc-row">${btn('erase',icon('undo-2')+'Undo')}${btn('hint',icon('lightbulb')+'Hint','lilac')}<button type="submit" class="btn" data-do="check">${icon('check')}Check</button></div>
          </form>
          <p role="status" class="tc-note">${word.includes(' ')?'Two words. Leave a space.':word.includes('-')?'Put a hyphen after go.':'Say the word out loud.'}</p>
        </div>
      </div>`;
    const field=find('input'),msg=find('.tc-note'),check=find('[data-do=check]');
    const clean=()=>field.value.toLowerCase().trim().replace(/\s+/g,' ').replace(/[\u2010\u2011–]/g,'-');
    const useKeys=()=>{
      const letters=[...clean()];
      zone.querySelectorAll('[data-letter]').forEach(b=>{
        const j=letters.indexOf(b.dataset.letter);b.disabled=j>=0;
        if(j>=0)letters.splice(j,1);
      });
      find('[data-do=erase]').disabled=!field.value;
      check.disabled=!field.value.trim();
      field.removeAttribute('aria-invalid');
    };
    field.oninput=useKeys;
    useKeys();
    zone.querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>speak(nameOf(route[+b.dataset.place])));
    find('[data-do=listen]').onclick=()=>speak(word);
    zone.querySelectorAll('[data-letter]').forEach(b=>b.onclick=()=>{
      if(win)return;
      const pos=field.value.length;
      field.value+=(word[pos]===' '||word[pos]==='-'?word[pos]:'')+b.dataset.letter;
      useKeys();fx('tap');
    });
    find('[data-do=erase]').onclick=()=>{
      field.value=field.value.slice(0,-1).replace(/[- ]$/,'');useKeys();fx('tap');
    };
    find('[data-do=hint]').onclick=()=>{
      const before=word.length-hint;
      hint=before>2?hint+1:word.length;
      msg.className='tc-note';
      msg.textContent='Look closely. '+word.split('').map((ch,j)=>j<hint||ch===' '||ch==='-'?ch:'_').join(' ');
      speak(word);
    };
    find('form').onsubmit=e=>{
      e.preventDefault();
      if(win){
        if(step===28)api.done();
        else{step++;render();if(e.submitter?.matches(':focus-visible'))find('input').focus({preventScroll:true})}
        return;
      }
      if(clean()!==word){
        fx('no');
        let at=0;const attempt=clean();
        while(at<word.length&&attempt[at]===word[at])at++;
        const letter=word[at];
        msg.className='tc-note tc-try';
        msg.textContent=letter===undefined?'Take off the extra letters.':letter===' '?'Leave a space between the words.':letter==='-'?'Put a hyphen after go.':`Try “${letter}” in space ${at+1}. Undo to try again.`;
        field.setAttribute('aria-invalid','true');speak(word);return;
      }
      win=true;
      field.value=word;field.readOnly=true;
      zone.querySelectorAll('[data-letter],[data-do=hint],[data-do=erase]').forEach(el=>el.disabled=true);
      const cell=find('.tc-now');cell.classList.add('tc-won');cell.classList.remove('tc-now');
      cell.insertAdjacentHTML('beforeend',icon('check'));
      msg.className='tc-note tc-yes';
      msg.textContent=step===28?'You reached Finish! All 28 words.':`Correct! Say “${word}”.`;
      check.innerHTML=step===28?'Finish '+icon('flag'):'Next '+icon('chevron-right');
      check.focus({preventScroll:true});
      fx('yes');speak(word);
    };
  };
  render();
}

function drawing(zone,t,api,signal){
  const page=+t.page,guess=page===25,imagine=page===32;
  const {icon,fx,speak}=api;
  const $=sel=>zone.querySelector(sel),all=sel=>Array.from(zone.querySelectorAll(sel));
  const on=(n,f)=>{$(`[data-do="${n}"]`).onclick=f};
  const read=n=>$(`[data-word="${n}"]`)?.value||'';
  const heading=guess?'Draw a secret toy':imagine?'Imagine a toy':'My favourite toy';
  const instruction=guess?'Pick a toy and its colour. Draw it, then let a friend guess.':imagine?'Imagine your toy. Draw it, describe it and show a friend.':'Draw your favourite toy. Finish the sentence and read it aloud.';
  const toyPick=select('toy',toys,'Toy'),colourPick=select('colour',Object.keys(paint),'Colour');
  zone.innerHTML=`<h2>${heading}</h2><p class="subtle tc-intro"></p>
    <div class="tc-layout">
      <div class="tc-studio">
        <div class="tc-brushes">${Object.entries(paint).map(([c,hex])=>`<button type="button" data-paint="${c}" style="--sw:${hex}" aria-label="${cap(c)} paint" title="${cap(c)}">${icon('check')}</button>`).join('')}</div>
        <div class="tc-paper"><canvas width="960" height="640" tabindex="0" aria-label="Draw your toy. Use a finger or mouse. Press Space to start and stop drawing with the arrow keys."></canvas><span class="tc-cursor" hidden></span></div>
        <div class="tc-row tc-tools">
        ${btn('thin','<i></i>Thin')}${btn('thick','<i></i>Thick')}${btn('rub',icon('eraser')+'Rub out')}${btn('undo',icon('undo-2')+'Undo')}${btn('clear',icon('rotate-ccw')+'Clear')}
        </div>
      </div>
      <div class="tc-detail">
        <div class="tc-plan">
          <div class="tc-model"><img alt="" hidden><span>${icon('brush')}</span></div>
          <div class="tc-frame">${guess?`My secret toy is a ${colourPick} ${toyPick}.`:imagine?`It’s <span class="tc-article">a</span> ${select('adjective',adjectives,'Size or look')} ${colourPick} ${toyPick}.`:`My favourite toy is my ${colourPick} ${toyPick}.`}</div>
          <div class="tc-row">${btn('hear',icon('volume-2')+'Listen','lilac')}${btn('ready',guess?'Show a friend':icon('check')+'I said it!','')}</div>
        </div>
        <div class="tc-ask" hidden></div>
        <p class="tc-note" role="status"></p>
      </div>
    </div>`;
  $('.tc-intro').textContent=typeof t.prompt==='string'&&t.prompt?t.prompt:instruction;
  const canvas=$('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true}),cursor=$('.tc-cursor');
  const note=$('.tc-note');
  let strokes=[],saved=[],stroke=null,pointer=null,pen='blue',size=14,rub=false,mode=0,drawn=false,at=[480,320];
  let selectedColourPresent=false;
  function sentence(){
    const adj=read('adjective'),colour=read('colour'),name=read('toy');
    const article=/^[aeiou]/.test(adj||colour)?'an':'a';
    if(imagine)$('.tc-article').textContent=article;
    if(guess)$('.tc-frame').firstChild.textContent='My secret toy is '+article+' ';
    if(!name||!colour||(imagine&&!adj))return '';
    if(imagine)return `It’s ${article} ${adj} ${colour} ${name}.`;
    return `${guess?'My secret toy is '+article:'My favourite toy is my'} ${colour} ${name}.`;
  }
  function message(msg,style=''){note.className='tc-note '+style;note.textContent=msg}
  function inspect(){
    const rgb=paint[read('colour')]||'',wanted=parseInt(rgb.slice(1),16);
    drawn=false;selectedColourPresent=false;
    const px=ctx.getImageData(0,0,canvas.width,canvas.height).data;
    let marks=0,matching=0;
    for(let i=0;i<px.length;i+=16){
      if(px[i+3]<180)continue;
      marks++;
      if(rgb&&((px[i]<<16)+(px[i+1]<<8)+px[i+2])===wanted)matching++;
      if(marks>=75&&matching>=8)break;
    }
    drawn=marks>=75;selectedColourPresent=matching>=8;
  }
  function update(){
    const phrase=sentence(),toy=read('toy'),model=$('.tc-model img'),colour=read('colour');
    const help=!phrase?'Choose the missing words.':!drawn?'Draw your toy on the paper.':!selectedColourPresent?`Add some ${colour} to your picture.`:guess?'Ready? Hide your words and show your picture.':'Check your picture. Say your sentence to a friend.';
    model.hidden=!toy;$('.tc-model span').hidden=!!toy;
    if(toy)model.src=`art/t${toys.indexOf(toy)}.webp`;
    $('[data-do=ready]').disabled=!phrase||!drawn||!selectedColourPresent;
    $('[data-do=hear]').disabled=!phrase;
    $('[data-do=undo]').disabled=!strokes.length&&!saved.length;
    $('[data-do=clear]').disabled=!strokes.length;
    for(const b of all('[data-paint]'))b.setAttribute('aria-pressed',!rub&&b.dataset.paint===pen);
    for(const key of ['thin','thick','rub'])$('[data-do='+key+']').setAttribute('aria-pressed',key==='rub'?rub:size===(key==='thin'?14:36));
    cursor.style.background=rub?'white':paint[pen];
    cursor.style.width=(size/9.6)+'%';
    message(help,phrase&&drawn&&selectedColourPresent?'tc-yes':'');
  }
  function draw(s,a,b){
    ctx.globalCompositeOperation=s.rub?'destination-out':'source-over';
    ctx.strokeStyle=paint[s.pen];ctx.lineWidth=s.size;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();
  }
  function repaint(){
    ctx.clearRect(0,0,960,640);
    strokes.forEach(s=>s.path.forEach((pt,i)=>draw(s,s.path[i-1]||pt,pt)));
    inspect();update();
  }
  function point(e){
    const r=canvas.getBoundingClientRect();
    return [(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*640/r.height];
  }
  function begin(p,id){stroke={size,pen,rub,path:[p]};pointer=id;draw(stroke,p,p)}
  function move(p){draw(stroke,stroke.path.at(-1),p);stroke.path.push(p)}
  function end(){
    if(!stroke)return;
    strokes.push(stroke);stroke=null;pointer=null;inspect();update();
  }
  canvas.onpointerdown=e=>{
    if(e.button!==0||stroke||mode)return;
    e.preventDefault();cursor.hidden=true;canvas.setPointerCapture(e.pointerId);begin(point(e),e.pointerId);
  };
  canvas.onpointermove=e=>{if(pointer===e.pointerId)move(point(e))};
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(pointer!==e.pointerId)return;
    if(e.type==='pointerup')move(point(e));end();
  };
  function show(){
    cursor.hidden=false;cursor.style.left=(at[0]/9.6)+'%';cursor.style.top=(at[1]/6.4)+'%';
    cursor.classList.toggle('tc-down',!!stroke);
  }
  canvas.onfocus=()=>{if(!stroke&&!mode)show()};
  canvas.onblur=()=>{if(pointer==='keys')end();cursor.hidden=true};
  canvas.onkeydown=e=>{
    if(mode||(stroke&&pointer!=='keys'))return;
    const n=e.shiftKey?36:12,delta={ArrowLeft:[-n,0],ArrowRight:[n,0],ArrowUp:[0,-n],ArrowDown:[0,n]}[e.key];
    if(e.code==='Space'){e.preventDefault();if(e.repeat)return;if(stroke)end();else begin(at,'keys')}
    else if(delta){e.preventDefault();at=at.map((v,i)=>Math.max(0,Math.min(i?640:960,v+delta[i])));if(stroke)move(at)}
    else return;
    show();
  };
  all('[data-paint]').forEach(b=>b.onclick=()=>{pen=b.dataset.paint;rub=false;speak(pen);update()});
  on('thin',()=>{size=14;update()});on('thick',()=>{size=36;update()});
  on('rub',()=>{rub=!rub;update()});
  on('undo',()=>{if(strokes.length)strokes.pop();else{strokes=saved;saved=[]}repaint()});
  on('clear',()=>{saved=strokes;strokes=[];repaint()});
  all('.tc-plan select').forEach(s=>s.onchange=()=>{
    if(s.dataset.word==='colour'&&s.value){pen=s.value;rub=false;inspect()}
    if(s.value)speak(s.value);update();
  });
  on('hear',()=>speak(sentence()));
  function ask(){
    const first=mode===1,box=$('.tc-ask');
    const expected=read(first?'toy':'colour');
    box.innerHTML=`<h3>${first?'Guess the toy':'Guess the colour'}</h3>
      <div class="tc-frame">Is it ${first?'a ':''}${select('guess',first?toys:Object.keys(paint),first?'Toy':'Colour')}?</div>
      <div class="tc-row">${btn('question',icon('volume-2')+'Ask','lilac','disabled')}</div>
      <div class="tc-row">${btn('yes','Yes, it is.','white','disabled')}${btn('no','No, it isn’t.','white','disabled')}</div>
      <div class="tc-row">${btn('edit','Edit picture','light')}${btn('continue',first?'Next question':'Finish','','hidden')}</div>`;
    message('Friend, choose a word and ask. Artist, answer the question.');
    const choose=$('[data-word=guess]');
    const question=()=>`Is it ${first?'a ':''}${choose.value}?`;
    choose.onchange=()=>{
      for(const k of ['yes','no','question'])$('[data-do='+k+']').disabled=!choose.value;
      if(choose.value)speak(question());
    };
    on('question',()=>speak(question()));
    on('edit',()=>{
      mode=0;box.hidden=true;box.replaceChildren();$('.tc-plan').hidden=false;
      zone.classList.remove('tc-secret');canvas.tabIndex=0;update();
    });
    function answer(yes){
      if(yes!==(choose.value===expected)){fx('no');message('Check your drawing and try the answer again.','tc-try');return}
      choose.disabled=true;$('[data-do=yes]').disabled=true;$('[data-do=no]').disabled=true;
      $('[data-do=continue]').hidden=false;fx('yes');speak(yes?'Yes, it is.':'No, it isn’t.');
      message(first?'Well done! Now ask about its colour.':sentence()+' Swap roles and try again!','tc-yes');
    }
    on('yes',()=>answer(true));on('no',()=>answer(false));
    on('continue',()=>{if(first){mode=2;ask()}else api.done()});
  }
  on('ready',()=>{
    if(!guess)return api.done();
    mode=1;$('.tc-plan').hidden=true;$('.tc-ask').hidden=false;
    zone.classList.add('tc-secret');canvas.tabIndex=-1;ask();
  });
  update();
}
window.mountCreate=(host,t,api)=>{
  const zone=document.createElement('section');
  zone.className='tc-zone';host.replaceChildren(zone);
  const life=new AbortController();
  if(t.kind==='spellBoard')spelling(zone,api);
  else drawing(zone,t,api,life.signal);
  return ()=>{life.abort();zone.remove()};
};
})();
