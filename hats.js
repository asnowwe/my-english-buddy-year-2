/* Page 7 — original colour prompts, line puzzle and classroom speaking practice. */
(() => {
'use strict';
const paint={red:'#ed474c',yellow:'#ffcf1c',purple:'#8c57c9',orange:'#ff8e27',green:'#25ac61',blue:'#2280df'};
const outline={red:'#ad2b3a',yellow:'#986006',purple:'#7141af',orange:'#a74708',green:'#107349',blue:'#175abc'};
const people=['Shane','Jane','Ben','Sue'];
const owners=[2,3,0,1];
const colours=['yellow','blue','green','red'];
const clues=['Think of the sun.','Think of the sky.','Think of a leaf.','Think of a strawberry.'];
const pathData=[
  'M0 50 C108 50 84 10 176 82 S244 251 322 251 Q356 243 400 250',
  'M0 150 C57 150 67 93 119 134 C172 174 75 320 191 327 S294 363 400 350',
  'M0 250 C65 250 75 300 146 241 C191 201 104 175 233 157 S254 50 400 50',
  'M0 350 C117 350 81 218 184 274 S313 334 316 203 Q318 150 400 150'
];
const svg=(box,body,cls,extra='')=>'<svg class="'+cls+'" viewBox="'+box+'" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" '+extra+'>'+body+'</svg>';
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const cap=(i,painted)=>{
  const c=painted?paint[colours[i]]:'#fff', ink=painted?'#203854':'#5d758a';
  const pom=(x,y,r=12)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x-r*.51} ${y} q0 -5 6 -6" stroke="#fff" stroke-width="4" stroke-opacity=".64" fill="none"/>`;
  const fold=`<path d="M19 108Q82 116 141 108L143 127Q84 135 17 127Z" fill="${c}"/>
    <path d="M19 109Q82 116 141 109L143 127Q84 135 17 127Z" fill="#20406b" fill-opacity=".08" stroke="none"/>
    <g stroke-opacity=".5" stroke-width="2.4">${range(12,k=>'<path d="M'+(25+10*k)+' '+(111+Math.sin(k*Math.PI/11)*4)+'l'+(k-5)*.23+' 16"/>')}</g>`;
  const tops=[
    `<g transform="translate(15 12) rotate(-15 80 77) scale(.91 .9)">
      <path d="M19 113C59 37 32 23 13 14Q118 8 141 112Z" fill="${c}"/>
      <path d="M140 111C127 58 94 31 58 22Q111 71 101 111Z" stroke="none" fill="#202746" opacity=".13"/>
      <path d="M52 39Q61 47 57 66" fill="none" stroke="#fff" stroke-opacity=".62" stroke-width="7"/>
      ${fold}${pom(13,14,11)}</g>`,
    `<g transform="translate(-3 10) rotate(7 76 78) scale(.92 .92)">
      <path d="M19 110C21-21 165-25 156 56Q155 79 168 88C119 89 145 40 124 46C102 50 120 93 141 112Z" fill="${c}"/>
      <path d="M47 111Q104 79 102 44Q103 24 127 17C160 13 159 52 156 64C146 43 137 32 124 45C99 57 133 94 141 111Z" fill="#082d5a" opacity=".12" stroke="none"/>
      <g fill="none" stroke-opacity=".66" stroke-width="3">
        <path d="M22 85Q85 102 127 87M29 64Q77 89 118 71M44 44Q73 68 115 59M65 27Q90 50 118 50M90 14Q105 31 126 45M120 11Q128 33 131 46M147 22Q139 33 135 48M156 46Q143 45 137 57M158 65Q147 61 140 69"/>
      </g>
      ${fold}${pom(166,89,12)}</g>`,
    `<g transform="translate(-2 -3) rotate(-13 80 88)">
      <path d="M19 111Q12 24 77 22C121 20 140 54 141 111Z" fill="${c}"/>
      <path d="M92 24Q118 45 111 109L141 111Q142 42 92 24Z" fill="#082d5a" stroke="none" opacity=".13"/>
      <g stroke-width="2.5" stroke-opacity=".6" fill="#fff" fill-opacity=".65">
        <circle cx="49" cy="55" r="10"/><circle cx="81" cy="36" r="9"/><circle cx="108" cy="58" r="10"/>
        <circle cx="35" cy="92" r="10"/><circle cx="81" cy="77" r="11"/><circle cx="116" cy="94" r="10"/>
      </g>${fold}</g>`,
    `<g transform="translate(6 0) scale(.96 1)">
      ${pom(28,29,15)}${pom(131,29,15)}
      <path d="M19 111C7-7 149-8 141 111Z" fill="${c}"/>
      <path d="M93 24Q125 48 108 112L141 111Q146 39 93 24Z" fill="#082d5a" opacity=".13" stroke="none"/>
      <path d="M38 65Q43 50 58 45" fill="none" stroke="#fff" stroke-opacity=".64" stroke-width="7"/>
      ${fold}</g>`
  ];
  return svg('0 0 168 146','<g stroke="'+ink+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+tops[i]+'</g>','yhHat');
};
function portrait(i){
  const skin=['#f4bc82','#ffd7a7','#b77447','#ffcf99'][i],hair=['#865134','#df6b31','#423132','#f6bd31'][i];
  const back=[
    '<path d="M19 48Q6 4 51 9Q95 6 81 53Z"/>',
    '<path d="M12 70Q20 63 17 41C14-4 85-7 83 40Q78 57 92 69Q81 86 11 70Z"/>',
    '<path d="M18 46Q10 7 51 13Q86 6 82 46Z"/>',
    '<path d="M17 48C7-4 92-6 83 50Q96 59 93 83Q75 82 74 61H24Q22 82 6 83Q1 58 17 48Z"/><g fill="#da5a5f"><circle cx="17" cy="57" r="5"/><circle cx="82" cy="57" r="5"/></g>'
  ][i];
  const fringe=[
    '<path d="M19 42L12 27L5 24L22 19L13 10Q40 17 56 8Q75 1 87 17L94 11L81 42L68 25Q55 36 37 29L44 22Q34 31 19 31Z"/>',
    '<path d="M18 42Q16 8 50 8Q87 8 82 43L77 29Q53 33 29 28L25 18L24 31Z"/>',
    '<path d="M17 35Q8 18 23 18Q25 7 38 12Q48 2 57 12Q72 6 75 17Q90 20 82 36L75 29Q69 34 62 28Q56 34 45 28Q38 34 29 28Q23 33 17 35Z"/>',
    '<path d="M17 44Q12 9 49 8Q79 7 82 40Q49 38 32 25Q27 37 17 40Z"/>'
  ][i];
  const shirt=['#fd8758','#33b8ba','#8e7be3','#ea779d'][i];
  return svg('0 0 100 100',`<circle cx="50" cy="50" r="46" fill="#fff2cb"/>
    <g stroke="#473345" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <g fill="${hair}">${back}</g>
      <path d="M22 94Q28 73 50 74Q72 73 78 94Z" fill="${shirt}"/>
      <path d="M43 68V78Q50 89 57 78V68Z" fill="${skin}"/>
      <path d="M18 43Q7 39 8 50Q10 58 19 56C24 84 77 84 81 56Q92 58 92 49Q92 41 81 43Q78 13 49 13Q20 13 18 43Z" fill="${skin}"/>
      <g fill="${hair}">${fringe}</g>
      <g fill="#40334a" stroke="none">
        ${[35,65].map(x=>`<ellipse cx="${x}" cy="46" rx="4" ry="5.3"/><circle cx="${x+1}" cy="44" r="1.5" fill="#fff"/>`).join('')}
        <g fill="#f2756d" opacity=".57"><ellipse cx="28" cy="56" rx="6" ry="3.3"/><ellipse cx="72" cy="56" rx="6" ry="3.3"/></g>
      </g>
      <path d="M43 58Q50 66 57 58" fill="none"/>
    </g>`,'yhFace');
}
const daub=name=>svg('0 0 80 65',`<path d="M8 41Q1 29 15 19Q17 5 38 10Q62-3 68 20Q81 27 72 43Q73 59 50 56Q30 69 18 54Q4 57 8 41Z" fill="${paint[name]}" stroke="${outline[name]}" stroke-width="2"/>
    <path d="M15 44Q27 54 48 47Q63 45 72 31Q75 53 51 53Q30 64 19 51Q12 53 15 44Z" fill="${outline[name]}" opacity=".38"/>
    <path d="M19 30Q25 19 38 19M48 17L52 17" stroke="white" opacity=".73" stroke-width="6" stroke-linecap="round" fill="none"/>`,'yhDaub');
/* Interaction */
function routes(current,done,solved){
  // Draw the selected path last so children can follow it across each crossing.
  const order=[0,1,2,3].filter(i=>i!==current).concat(current);
  const lines=order.map(i=>{
    const active=i===current;
    const colour=active ? paint[colours[i]] : done.has(i)?paint[colours[i]]:'#c9dae5';
    const end=50+owners[i]*100;
    return `<g class="${active?'yhChosenPath':done.has(i)?'yhDonePath':'yhOtherPath'}" fill="none" stroke-linecap="round">
      <path d="${pathData[i]}" stroke="#fff" stroke-width="${active?11:8}" vector-effect="non-scaling-stroke"/>
      <path d="${pathData[i]}" stroke="${colour}" stroke-width="${active?6:3.6}" vector-effect="non-scaling-stroke"/>
      ${active&&!solved?'<path class="yhDots" d="'+pathData[i]+'" stroke="#fff" stroke-opacity=".88" stroke-width="2" stroke-dasharray="1 14" vector-effect="non-scaling-stroke"/>':''}
      <path d="M0 ${50+i*100}h0.1M399.8 ${end}h0.1" stroke="${active?outline[colours[i]]:colour}" stroke-width="${active?10:6}" vector-effect="non-scaling-stroke"/>
    </g>`;
  }).join('');
  return svg('0 0 400 400',lines,'yhTrails','preserveAspectRatio="none"');
}
window.mountHats=(host,task,api)=>{
  const lines=task.kind==='lines';
  const done=new Set();
  let idx=0, speaking=false, locked=false, ended=false, timer=0, mistakes=0;
  const ctrl=new AbortController(), root=document.createElement('section');
  root.className='yhRoot '+(lines?'yhLines':'yhPaint');
  const icon=api.icon;
  const button=(action,cls,body,index='',props='')=>'<button type="button" class="'+cls+'" data-yh="'+action+'" data-val="'+index+'" '+props+'>'+body+'</button>';
  const listen=()=>button('hear','yhHear',icon('volume-2')+'Listen');
  const sentence=()=>people[owners[idx]]+"'s hat is "+colours[idx]+'.';
  const say=()=>api.speak(lines&&speaking?sentence():colours[idx]);
  const soon=(delay,fn)=>{clearTimeout(timer);timer=setTimeout(()=>{if(!ended)fn();},delay);};
  function prompt(){
    const controls=speaking?listen()+button('said','yhSaid',icon('check')+'I said it!'):listen()+button('hint','yhHelp',icon('lightbulb')+'Hint');
    const text=speaking
      ? '<span class="yhSayText">'+sentence().replace("'","’")+'</span>'
      : lines?'Whose hat is it?':'Which colour do you hear?';
    return '<div class="yhAsk"><span class="yhStep">Hat '+(idx+1)+'</span><span class="yhText" aria-live="polite">'+text+'</span><span class="yhControls">'+controls+'</span></div>';
  }
  function hat(i){
    const filled=done.has(i)||(i===idx&&speaking), ready=lines||filled;
    const cls='yhPick'+(i===idx?' yhCurrent':'')+(filled?' yhFinished':'');
    const status=filled?'<span class="yhTick">'+icon('check')+'</span>':'';
    const label=ready?colours[i]:'';
    const desc='Hat '+(i+1)+(label?', '+label:'')+(filled?', complete':'');
    return button('hat',cls,'<span class="yhIndex">'+(i+1)+'</span>'+cap(i,ready)+status+(lines?'':'<span class="yhColour">'+(label||'&nbsp;')+'</span>'),i,'aria-label="'+desc+'" aria-pressed="'+(i===idx)+'"');
  }
  function child(name,i){
    const k=owners.indexOf(i), matched=done.has(k)||(idx===k&&speaking);
    return button('name','yhName'+(matched?' yhFinished':''),'<span class="yhLetter">'+'abcd'[i]+'</span>'+portrait(i)+'<span>'+name+'</span>'+(matched?'<span class="yhTick">'+icon('check')+'</span>':''),i,'aria-label="'+'abcd'[i]+'. '+name+(matched?', matched':'')+'"');
  }
  function palette(){
    return '<div class="yhPalette" role="group" aria-label="Paint colours">'+Object.keys(paint).map(name=>button('colour','yhSwatch',daub(name)+'<span>'+name+'</span>',name,'style="--paint:'+paint[name]+'"')).join('')+'</div>';
  }
  function puzzle(){
    return '<div class="yhBoard"><div class="yhLeft">'+range(4,hat)+'</div><div class="yhLanes">'+routes(idx,done,speaking)+'</div><div class="yhRight">'+people.map(child).join('')+'</div></div>';
  }
  function message(text,style='',symbol=''){
    const info=root.querySelector('.yhInfo');
    info.className='yhInfo '+style;
    info.innerHTML=(symbol?icon(symbol):'')+'<span>'+text+'</span>';
  }
  function render(focusQuery=''){
    root.innerHTML=prompt()+'<div class="yhInfo" role="status" aria-atomic="true"></div>'+
      (lines?puzzle():'<div class="yhCards">'+range(4,hat)+'</div>'+palette());
    if(speaking)message('Great match! Listen and say the sentence.','yhOK','message-circle');
    else message(lines?'Follow the line from hat '+(idx+1)+'. Tap the child.':'Tap a paint colour for hat '+(idx+1)+'.');
    if(focusQuery)root.querySelector(focusQuery)?.focus({preventScroll:true});
  }
  function hint(){
    if(lines){
      const answer=root.querySelector('.yhName[data-val="'+owners[idx]+'"]');
      answer.classList.add('yhClue');
      message('Follow the '+colours[idx]+' line. Find letter '+'abcd'[owners[idx]]+'.','yhTip','lightbulb');
    }else{
      message(clues[idx]+(mistakes>1?' Pick '+colours[idx]+'.':''),'yhTip','lightbulb');
      say();
    }
  }
  function advance(keyboard){
    if(ended)return;
    done.add(idx);speaking=false;mistakes=0;
    if(done.size===4){locked=true;api.done();return;}
    idx=[0,1,2,3].find(n=>!done.has(n));
    locked=false;
    render(keyboard?'.yhHear':'');
    if(!lines)say();
  }
  function miss(button){
    mistakes++;
    button.classList.remove('yhOops');
    void button.offsetWidth;
    button.classList.add('yhOops');
    api.fx('no');
    if(mistakes>=2){hint();return;}
    message(lines?'Try again. Stay on the '+colours[idx]+' line.':'Try again. '+clues[idx],'yhTry','rotate-ccw');
    if(!lines)soon(260,say);
  }
  function choose(button,key,keyboard){
    if(lines?Number(key)!==owners[idx]:key!==colours[idx]){miss(button);return;}
    clearTimeout(timer);
    api.fx('yes');
    if(lines){
      speaking=true;
      render(keyboard?'.yhSaid':'');
      say();
    }else{
      locked=true;done.add(idx);
      const row=root.querySelector('.yhCards');
      row.innerHTML=range(4,hat);
      row.querySelector('.yhCurrent').classList.add('yhPop');
      button.classList.add('yhCorrect');
      message('Well done! Hat '+(idx+1)+' is '+colours[idx]+'.','yhOK','circle-check');
      soon(1160,()=>advance(keyboard));
    }
  }
  root.addEventListener('click',e=>{
    const el=e.target.closest('button[data-yh]');
    if(!el||ended||locked)return;
    const action=el.dataset.yh,key=el.dataset.val,i=Number(key),keyboard=e.detail===0;
    clearTimeout(timer);
    if(action==='hear'){say();return;}
    if(action==='said'&&speaking){api.fx('tap');advance(keyboard);return;}
    if(speaking){say();return;}
    if(action==='hint'){hint();return;}
    if(action==='hat'){
      if(done.has(i)){api.speak(lines?people[owners[i]]+"'s hat is "+colours[i]+'.':colours[i]);return;}
      if(idx!==i){
        idx=i;mistakes=0;
        render(keyboard?'.yhCurrent':'');
      }
      say();return;
    }
    if(action==='name'&&done.has(owners.indexOf(i))){api.speak(people[i]);return;}
    if(action==='colour'||action==='name')choose(el,key,keyboard);
  },{signal:ctrl.signal});
  host.replaceChildren(root);
  render();
  if(!lines)say();
  return ()=>{ended=true;ctrl.abort();clearTimeout(timer);root.remove();};
};
})();
