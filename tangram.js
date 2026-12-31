(function(){
'use strict';
// Coordinates follow the same pieces in both challenges. Boat units are √2 larger.
const ids=[...'ABCDEFG'],names=['large triangle','large triangle','medium triangle','small triangle','small triangle','square','parallelogram'],colours=['#37ae67','#337be1','#fc922f','#f15453','#ffda3a','#37ae67','#337be1'];
const square=[
 [[4,0],[4,4],[2,2]],[[0,4],[4,4],[2,2]],[[0,0],[2,0],[0,2]],
 [[0,2],[1,3],[0,4]],[[1,1],[3,1],[2,2]],[[0,2],[1,1],[2,2],[1,3]],[[1,1],[2,0],[4,0],[3,1]]
];
const boat=[
 [[2.65,0],[2.65,2],[4.65,2]],[[.35,2],[2.35,2],[2.35,0]],[[0,2],[2,2],[1,3]],
 [[2,3],[3,2],[3,3]],[[4,2],[5,2],[4,3]],[[3,2],[4,2],[4,3],[3,3]],[[1,3],[2,2],[3,2],[2,3]]
];
const puzzles=[{data:square,order:[2,6,4,5,0,3,1],width:4,height:4},{data:boat,order:[1,0,2,6,3,5,4],width:5,height:3}];
const quiz=[
 ['How many pieces are there?',ids.map((_,i)=>i),[5,7,8]],
 ['How many triangles are there?',[0,1,2,3,4],[5,4,3]],
 ['How many large triangles are there?',[0,1],[1,3,2]],
 ['How many medium triangles are there?',[2],[1,2,3]],
 ['How many small triangles are there?',[3,4],[3,2,1]],
 ['How many squares are there?',[5],[2,3,1]],
 ['How many parallelograms are there?',[6],[1,2,0]]
];
const centre=p=>[0,1].map(axis=>p.reduce((sum,v)=>sum+v[axis],0)/p.length);
const norm=p=>{const m=centre(p);return p.map(([x,y])=>[x-m[0],y-m[1]])};
const pts=p=>p.map(x=>x.join(',')).join(' ');
const button=(act,label,value='',extra='')=>`<button type="button" data-tan="${act}" data-id="${value}" ${extra}>${label}</button>`;
const title=(text,count)=>`<div class="tg-row"><h3>${text}</h3><b class="tg-count">${count}</b></div>`;
const msg=(s,cls='')=>`<div class="tg-note ${cls}" role="status">${s}</div>`;
const shape=(points,colour,label='')=>{
 const [x,y]=centre(points);
 return `<polygon points="${pts(points)}" fill="${colour}"/>${label!==''?`<text transform="translate(${x} ${y}) scale(.01)" dy=".34em">${label}</text>`:''}`;
};
function group(i,markup,description,action='target',value=i){
 return `<g role="button" aria-label="${description}" data-tan="${action}" data-id="${value}" tabindex="0">${markup}</g>`;
}
function board(p,fn){
 return `<svg class="tg-board ${p===puzzles[1]?'tg-boat':''}" viewBox="-.07 -.07 ${p.width+.14} ${p.height+.14}">${p.order.map((i,n)=>fn(i,p.data[i],n)).join('')}</svg>`;
}
const thumbnail=i=>{
 const p=square[i],cx=(Math.min(...p.map(v=>v[0]))+Math.max(...p.map(v=>v[0])))/2,cy=(Math.min(...p.map(v=>v[1]))+Math.max(...p.map(v=>v[1])))/2;
 return `<svg viewBox="${cx-2.16} ${cy-2.16} 4.32 4.32" aria-hidden="true">${shape(p,colours[i])}</svg>`;
};
function bank(active,used,icon,create=false){
 return `<div class="tg-tray">${ids.map((letter,i)=>button('pick',`<span>${letter}</span>${thumbnail(i)}${used.includes(i)?`<i>${icon('check')}</i>`:''}`,i,`aria-label="${letter}, ${names[i]}" aria-pressed="${i===active}" ${!create&&used.includes(i)?'disabled':''}`)).join('')}</div>`;
}
function countView(root,api){
 let index=0,correct=false,tried=[],note='';
 const draw=()=>{
  const [q,targets,choices]=quiz[index];
  const activity=board(puzzles[0],(i,p)=>{
   const dim=correct&&!targets.includes(i);
   return group(i,shape(p,dim?'#e2edf5':colours[i],ids[i]),`${ids[i]}, ${names[i]}`);
  });
  root.innerHTML=title('Look and count',`${index+1} of 7`)+`<div class="tg-side"><div>${activity}</div>
  <div class="tg-quiz"><h4>${q}</h4>
  <div class="tg-row">${button('hear',api.icon('volume-2')+'Listen')}</div>
  <div class="tg-row tg-answers">${choices.map(n=>button('answer',n,n,`${correct&&targets.length===n?'class="tg-yes"':''} ${correct||tried.includes(n)?'disabled':''}`)).join('')}</div>
  ${msg(note||'Tap a piece to hear its name.',correct?'tg-good':tried.length?'tg-warn':'')}
  ${correct?button('next',index===6?'Finish':'Next question','','class="tg-primary"'):''}</div></div>`;
 };
 draw();
 return (act,n)=>{
  const [q,targets]=quiz[index];
  if(act==='hear'){api.speak(q);return}
  if(act==='target'){
   api.speak(names[n]);
   root.querySelector('.tg-note').textContent=`${ids[n]} · ${names[n]}`;
   root.querySelectorAll('g').forEach(g=>g.classList.toggle('tg-lit',Number(g.dataset.id)===n));return;
  }
  if(act==='answer'&&!correct){
   correct=n===targets.length;tried.push(n);api.fx(correct?'yes':'no');
   const answers=['Seven pieces.','Five triangles.','Two large triangles.','One medium triangle.','Two small triangles.','One square.','One parallelogram.'];
   note=correct?answers[index]:'Count once more. Try a different number.';
   if(correct)api.speak(note);
  }else if(act==='next'&&correct){
   if(++index===quiz.length)return api.done();
   note='';tried=[];correct=false;
  }else return;
  draw();return correct?'[data-tan=next]':'[data-tan=answer]:enabled';
 };
}
function puzzleView(root,api,ship){
 const p=puzzles[+ship],placed=new Map();
 let active=-1,note='',bad=false;
 const draw=()=>{
  const finished=placed.size===7,guide=ship?'boat':'square';
  const game=board(p,(i,points,n)=>{
   const num=n+1;
   if(placed.has(i)){
    const piece=placed.get(i);
    return `<g class="tg-snap">${shape(points,colours[piece],ids[piece])}</g>`;
   }
   return group(i,shape(points,'#f1f8ff',num),`Space ${num}, ${names[i]}`);
  });
  root.innerHTML=title(ship?'Make a boat':'Build a square',`${placed.size} of 7`)+msg(finished?`I made a ${guide}! Tell a friend.`:note||'Choose a letter. Tap a space with the same shape and size.',bad?'tg-warn':finished?'tg-good':'')+
  `<div class="tg-side"><div>${game}</div><div class="tg-quiz">
   ${finished?`<h4>I made a ${guide}!</h4><div class="tg-row">${button('hear',api.icon('volume-2')+'Listen')}${button('finish',api.icon('check')+'I said it!','','class="tg-primary"')}</div>`:
    `${bank(active,[...placed.values()],api.icon)}<div class="tg-row">${button('hear',api.icon('volume-2')+'Listen')}${button('hint',api.icon('lightbulb')+'Hint')}</div><p>Pieces turn to fit.</p>`}
  </div></div>`;
 };
 draw();
 return (act,n)=>{
  const finished=placed.size===7;
  if(act==='hear'){
   api.speak(finished?`I made a ${ship?'boat':'square'}!`:active===-1?'Choose a piece. Match its shape and size.':names[active]);return;
  }
  bad=false;
  if(act==='finish'&&finished)return api.done();
  if(act==='hint'){
   if(active===-1)active=ids.findIndex((_,i)=>![...placed.values()].includes(i));
   const target=p.order.findIndex(i=>!placed.has(i)&&names[active]===names[i]);
   note=`Try ${ids[active]}, the ${names[active]}, in space ${target+1}.`;
  }else if(act==='pick'){
   active=n;note=`${ids[n]} is a ${names[n]}. Where does it fit?`;api.speak(names[n]);
  }else if(act==='target'){
   if(active===-1){bad=true;note='Choose a letter first.';}
   else if(names[active]===names[n]){
    placed.set(n,active);api.fx('yes');active=-1;note='It fits! Choose another piece.';
   }else{api.fx('no');bad=true;note=`Find a ${names[active]}. Check the size too.`;}
  }else return;
  draw();
  return placed.size===7?'[data-tan=finish]':active===-1?'[data-tan=pick]:enabled':'[data-tan=target]';
 };
}
function freeView(root,api,signal){
 const positions=[[87,86],[257,86],[420,77],[530,91],[103,254],[264,248],[456,259]];
 const items=positions.map(([x,y])=>({x,y,angle:0,flip:1,used:false})),order=[0,1,2,3,4,5,6];
 const local=square.map(poly=>norm(poly).map(([x,y])=>[x*37,y*37]));
 const history=[];let active=0,drag=null;
 const control=(id,icon,text)=>button(id,api.icon(icon)+text);
 root.innerHTML=`${title('Make your own picture','0 of 7')}${msg('Drag every piece. Tap a letter to pick it up.')}
 <div class="tg-create"><div><svg class="tg-mat" viewBox="0 0 600 355" aria-label="Tangram picture"></svg>
 <div class="tg-row tg-controls">${control('turn','rotate-cw','Turn')}${control('flip','repeat-2','Flip')}${control('undo','undo-2','Undo')}</div></div>
 <div class="tg-quiz"><div class="tg-picks"></div>
 <div class="tg-row tg-move">${['←','↑','↓','→'].map((x,i)=>button('move',x,i,`aria-label="Move ${['left','up','down','right'][i]}"`)).join('')}</div>
 <label class="tg-label">I made <span class="tg-article">a</span> <input maxlength="28" placeholder="picture" aria-label="Name your picture">.</label>
 <div class="tg-row">${control('hear','volume-2','Listen')}${button('finish',api.icon('check')+'I said it!','','class="tg-primary"')}</div></div></div>`;
 const find=q=>root.querySelector(q),mat=find('svg.tg-mat'),input=find('input');
 const snapshot=()=>({active,items:items.map(o=>({...o})),order:order.slice()});
 const record=state=>{history.push(state);if(history.length>100)history.shift();};
 const select=i=>{active=i;order.splice(order.indexOf(i),1);order.push(i);};
 const poly=i=>{
  const o=items[i],a=o.angle*Math.PI/4,s=Math.sin(a),co=Math.cos(a);
  return local[i].map(([x,y])=>[x*co*o.flip-y*s,x*s*o.flip+y*co]);
 };
 const clamp=(x,low,high)=>Math.max(low,Math.min(x,high));
 const fit=()=>{
  const o=items[active],p=poly(active);
  const xx=p.map(a=>a[0]),yy=p.map(a=>a[1]);
  o.x=clamp(o.x,4-Math.min(...xx),596-Math.max(...xx));o.y=clamp(o.y,4-Math.min(...yy),351-Math.max(...yy));
 };
 const display=()=>{
  mat.innerHTML=order.map(i=>`<g class="${i===active?'tg-active':''}" data-piece="${i}" transform="translate(${items[i].x} ${items[i].y})">${shape(poly(i),colours[i])}</g>`).join('');
 };
 function refresh(){
  display();
  const used=order.filter(i=>items[i].used),ready=used.length===7;
  find('.tg-count').textContent=`${used.length} of 7`;
  find('.tg-picks').innerHTML=bank(active,used,api.icon,true);
  find('.tg-note').textContent=ready?'Name your picture and tell a friend.':`${ids[active]} · ${names[active]}. Drag each piece or use the arrows.`;
  find('[data-tan=undo]').disabled=!history.length;
  find('[data-tan=finish]').disabled=!ready||!input.value.trim();
 }
 const point=e=>{
  const pt=mat.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;
  return pt.matrixTransform(mat.getScreenCTM().inverse());
 };
 mat.addEventListener('pointerdown',e=>{
  const g=e.target.closest('[data-piece]');if(!g||drag||e.button!==0)return;
  e.preventDefault();const start=point(e),state=snapshot();
  select(Number(g.dataset.piece));const item=items[active];
  drag={state,x:start.x-item.x,y:start.y-item.y,pointer:e.pointerId};
  mat.setPointerCapture(e.pointerId);refresh();
 },{signal});
 mat.addEventListener('pointermove',e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  const pt=point(e);Object.assign(items[active],{x:pt.x-drag.x,y:pt.y-drag.y});fit();display();
 },{signal});
 function end(e){
  if(!drag||e.pointerId!==drag.pointer)return;
  const before=drag.state.items[active],after=items[active];
  if(Math.hypot(before.x-after.x,before.y-after.y)>2){record(drag.state);after.used=true;}
  drag=null;refresh();
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])mat.addEventListener(type,end,{signal});
 input.addEventListener('input',()=>{
  find('[data-tan=finish]').disabled=!items.every(o=>o.used)||!input.value.trim();
  const name=input.value.trim();
  find('.tg-article').textContent=/^(?:the|a|an|my)\s/i.test(name)?'':/^(?:[aeio]|u(?!ni|se))/i.test(name)?'an':'a';
 },{signal});
 function handle(act,n){
  if(drag)return;
  const o=items[active];
  if(act==='pick'){select(n);api.speak(names[n]);}
  else if(act==='undo'){
   if(!history.length)return;
   const prev=history.pop();active=prev.active;items.splice(0,7,...prev.items);order.splice(0,7,...prev.order);
  }else if(['turn','flip','move'].includes(act)){
   record(snapshot());select(active);
   if(act==='turn')o.angle=(o.angle+1)%8;
   if(act==='flip')o.flip*=-1;
   if(act==='move'){o.x+=[-10,0,0,10][n];o.y+=[0,-10,10,0][n];o.used=true;}
   fit();api.fx('tap');
  }else if(act==='hear'){api.speak(`I made ${find('.tg-article').textContent} ${input.value.trim()||'picture'}.`.replace(/ +/g,' '));return;}
  else if(act==='finish'&&items.every(o=>o.used)&&input.value.trim())return api.done();
  refresh();if(act==='pick')return `[data-tan=pick][data-id="${active}"]`;
 }
 root.addEventListener('keydown',e=>{
  const n=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].indexOf(e.key);
  if(n<0||e.target===input)return;
  e.preventDefault();handle('move',n);
  if(e.target.dataset.tan==='pick')find(`[data-tan=pick][data-id="${active}"]`)?.focus({preventScroll:true});
 },{signal});
 refresh();return handle;
}
window.mountTangram=function(host,t,api){
 const life=new AbortController(),{signal}=life;
 host.innerHTML='<div class="tg"></div>';
 const root=host.querySelector('.tg');
 const handle=t.kind==='tanPieces'?countView(root,api):t.kind==='tanCreate'?freeView(root,api,signal):puzzleView(root,api,t.kind==='tanPicture');
 function use(target,keyboard){
  if(!target||target.disabled)return;
  const focus=handle(target.dataset.tan,Number(target.dataset.id));
  if(keyboard&&!signal.aborted&&typeof focus==='string')root.querySelector(focus)?.focus({preventScroll:true});
 }
 root.addEventListener('click',e=>use(e.target.closest('[data-tan]'),e.detail===0),{signal});
 root.addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('g[data-tan]')){
   e.preventDefault();use(e.target,true);
  }
 },{signal});
 return ()=>life.abort();
};
})();
