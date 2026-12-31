/* Friends • hands-on tasks. All pupil work stays in this page. */
(()=>{
'use strict';
const glyphs={
 A:[78,'M0 100 L39 5 L78 100 M15 65 L63 65'],
 B:[66,'M0 5 L0 100 M0 5 L30 5 C72 5 72 50 30 50 L0 50 M30 50 C77 50 77 100 30 100 L0 100'],
 C:[72,'M72 18 C46 -11 0 10 0 53 C0 96 45 116 72 87'],
 D:[69,'M0 5 L0 100 M0 5 L21 5 C84 5 84 100 21 100 L0 100'],
 E:[59,'M0 5 L0 100 M0 5 L59 5 M0 51 L48 51 M0 100 L59 100'],
 F:[59,'M0 5 L0 100 M0 5 L59 5 M0 51 L48 51'],
 G:[74,'M72 18 C46 -11 0 11 0 53 C0 96 45 115 74 87 L74 56 L43 56'],
 H:[68,'M0 5 L0 100 M68 5 L68 100 M0 52 L68 52'],
 I:[48,'M0 5 L48 5 M24 5 L24 100 M0 100 L48 100'],
 J:[56,'M56 5 L56 68 C56 111 0 110 0 73'],
 K:[66,'M0 5 L0 100 M64 5 L0 61 M25 40 L66 100'],
 L:[58,'M0 5 L0 100 L58 100'],
 M:[85,'M0 100 L0 5 L42 71 L85 5 L85 100'],
 N:[70,'M0 100 L0 5 L70 100 L70 5'],
 O:[77,'M39 5 C-13 5 -13 100 39 100 C90 100 90 5 39 5'],
 P:[64,'M0 5 L0 100 M0 5 L30 5 C73 5 73 57 30 57 L0 57'],
 Q:[81,'M39 5 C-13 5 -13 100 39 100 C90 100 90 5 39 5 M50 72 L81 105'],
 R:[64,'M0 5 L0 100 M0 5 L30 5 C73 5 73 57 30 57 L0 57 M31 57 L64 100'],
 S:[64,'M62 17 C44 -4 2 3 2 28 C2 57 64 44 64 75 C64 105 18 107 0 87'],
 T:[74,'M0 5 L74 5 M37 5 L37 100'],
 U:[68,'M0 5 L0 65 C0 112 68 112 68 65 L68 5'],
 V:[76,'M0 5 L38 100 L76 5'],
 W:[106,'M0 5 L25 100 L53 24 L81 100 L106 5'],
 X:[71,'M0 5 L71 100 M71 5 L0 100'],
 Y:[73,'M0 5 L37 53 L73 5 M37 53 L37 100'],
 Z:[69,'M0 5 L69 5 L0 100 L69 100'],
 a:[53,'M53 55 C43 26 0 34 0 72 C0 110 42 112 53 84 M53 40 L53 100'],
 b:[54,'M0 5 L0 100 M0 57 C12 29 54 36 54 70 C54 105 12 112 0 84'],
 c:[50,'M50 49 C28 26 0 43 0 70 C0 100 31 111 50 91'],
 d:[54,'M54 55 C41 26 0 34 0 71 C0 108 43 113 54 84 M54 5 L54 100'],
 e:[54,'M0 68 L54 68 C54 27 0 30 0 70 C0 101 32 109 51 92'],
 f:[37,'M37 10 Q10 -4 10 27 L10 100 M0 40 L32 40'],
 g:[53,'M53 55 C42 26 0 34 0 70 C0 108 42 112 53 84 M53 40 L53 111 Q53 147 4 126'],
 h:[49,'M0 5 L0 100 M0 61 C9 32 49 31 49 62 L49 100'],
 i:[8,'M4 40 L4 100 M4 16 L4 17'],
 j:[25,'M25 40 L25 111 Q25 139 0 130 M25 16 L25 17'],
 k:[47,'M0 5 L0 100 M45 40 L0 74 M17 62 L47 100'],
 l:[6,'M3 5 L3 100'],
 m:[82,'M0 40 L0 100 M0 59 C6 32 41 32 41 59 L41 100 M41 59 C48 32 82 32 82 59 L82 100'],
 n:[49,'M0 40 L0 100 M0 61 C9 32 49 31 49 62 L49 100'],
 o:[55,'M29 40 C-9 40 -9 100 27 100 C65 100 64 40 29 40'],
 p:[54,'M0 40 L0 133 M0 57 C12 29 54 36 54 70 C54 105 12 112 0 84'],
 q:[54,'M54 55 C41 26 0 34 0 71 C0 108 43 113 54 84 M54 40 L54 133'],
 r:[36,'M0 40 L0 100 M0 64 Q7 39 36 40'],
 s:[46,'M45 46 C31 34 3 40 3 54 C3 71 46 67 46 85 C46 102 16 106 0 93'],
 t:[36,'M10 13 L10 84 Q10 105 36 98 M0 40 L32 40'],
 u:[50,'M0 40 L0 80 C0 109 42 105 50 80 M50 40 L50 100'],
 v:[53,'M0 40 L26 100 L53 40'],
 w:[84,'M0 40 L20 100 L42 40 L64 100 L84 40'],
 x:[50,'M0 40 L50 100 M50 40 L0 100'],
 y:[53,'M0 40 L26 100 M53 40 L17 120 Q11 135 0 132'],
 z:[48,'M0 40 L48 40 L0 100 L48 100'],
 '-':[42,'M2 68 L40 68'], ' ':[23,'']
};
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
// Sample guide curves by arc length. This also makes the check independent of pointer event rate.
function sample(path) {
 const out=[];
 path.slice(1).forEach((b,i)=>{
  const a=path[i], n=Math.max(1,Math.ceil(distance(a,b)/4));
  for(let k=0;k<n;k++) out.push({x:a.x+(b.x-a.x)*k/n,y:a.y+(b.y-a.y)*k/n});
 });
 if(path.length)out.push(path.at(-1));
 return out;
}
function guides(word){
 let x=0; const letters=[];
 for(const ch of word){
  const [w,d]=glyphs[ch]||glyphs[' '];
  if(d){
   const chunks=d.match(/[MLCQ][^MLCQ]+/g), strokes=[];
   for(const chunk of chunks){
    const cmd=chunk[0], a=chunk.slice(1).trim().split(/\s+/).map(Number);
    const pt=i=>({x:x+a[i],y:a[i+1]});
    if(cmd==='M')strokes.push([pt(0)]);
    else if(cmd==='L')strokes.at(-1).push(pt(0));
    else {
     const p=strokes.at(-1).at(-1),c=pt(0),q=pt(2),r=cmd==='C'?pt(4):null;
     for(let k=1;k<=24;k++){
      const t=k/24,s=1-t,coord=j=>r?s**3*p[j]+3*s*s*t*c[j]+3*s*t*t*q[j]+t**3*r[j]:s*s*p[j]+2*s*t*c[j]+t*t*q[j];
      strokes.at(-1).push({x:coord('x'),y:coord('y')});
     }
    }
   }
   letters.push({d,x,strokes,segments:strokes.map(sample)});
  }
  x+=w+23;
 }
 return {letters,w:x-23};
}
function assess(letters,strokes,rad){
 const ink=strokes.flatMap(s=>sample(s.points)), target=letters.flatMap(l=>l.segments.flat());
 if(!ink.length||!target.length)return {ok:false,coverage:0};
 if(ink.length>target.length*3.1)return {ok:false,scribble:true};
 const near=(a,b)=>a.filter(p=>b.some(t=>Math.abs(p.x-t.x)<=rad&&distance(p,t)<=rad)).length/a.length;
 const coverage=near(target,ink), precision=near(ink,target);
 const all=letters.every(l=>near(l.segments.flat(),ink)>.55&&l.segments.every(seg=>near(seg,ink)>.32));
 return {ok:coverage>=.76&&precision>=.65&&all,coverage,scribble:precision<.54};
}
function stroke(ctx,s,from=0){
 const pts=s.points;
 ctx.beginPath();ctx.strokeStyle=s.tone;ctx.fillStyle=s.tone;ctx.lineWidth=s.size;
 ctx.lineCap='round';ctx.lineJoin='round';
 if(pts.length===1){ctx.arc(pts[0].x,pts[0].y,s.size/2,0,2*Math.PI);ctx.fill();return}
 ctx.moveTo(pts[from].x,pts[from].y);
 for(let i=from+1;i<pts.length;i++)ctx.lineTo(pts[i].x,pts[i].y);
 ctx.stroke();
}
function pen(canvas,opts){
 const ctx=canvas.getContext('2d'),strokes=[];
 let id=null,active;
 const get=e=>{const b=canvas.getBoundingClientRect();return {x:(e.clientX-b.left)*opts.w/b.width-(opts.dx||0),y:(e.clientY-b.top)*opts.h/b.height-(opts.dy||0)}};
 ctx.setTransform(canvas.width/opts.w,0,0,canvas.height/opts.h,0,0);
 ctx.translate(opts.dx||0,opts.dy||0);
 const redraw=()=>{
  ctx.clearRect(-(opts.dx||0),-(opts.dy||0),opts.w,opts.h);
  strokes.forEach(s=>stroke(ctx,s));opts.update(strokes);
 };
 function stop(e){if(e&&e.pointerId!==id)return;id=null;active=null;opts.update(strokes)}
 canvas.onpointerdown=e=>{
  if(id!==null||e.button!==0)return;
  e.preventDefault();id=e.pointerId;canvas.setPointerCapture(id);
  active={...opts.brush(),points:[get(e)]};strokes.push(active);stroke(ctx,active);opts.update(strokes);
 };
 canvas.onpointermove=e=>{
  if(id!==e.pointerId||!active)return;
  const p=get(e);if(distance(p,active.points.at(-1))<.7)return;
  active.points.push(p);stroke(ctx,active,active.points.length-2);
 };
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=stop;
 return {strokes,clear:()=>{stop();strokes.length=0;redraw()},undo:()=>{stop();strokes.pop();redraw()}};
}
function mountStudio(host,task,api){
 const root=document.createElement('div');root.className='bstudio';host.replaceChildren(root);
 const q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s)), ico=s=>api.icon(s);
 let alive=true,finished=false;
 const button=(id,title,icon,main=false)=>'<button type="button" data-act="'+id+'" class="bs-btn'+(main?' bs-main':'')+'">'+(icon?ico(icon):'')+title+'</button>';
 const btn=id=>q('[data-act="'+id+'"]');
 const wire=(id,fn)=>btn(id).onclick=fn;
 const feedback=(msg,ok=false)=>{const el=q('.bs-response');el.textContent=msg;el.classList.toggle('bs-correct',ok)};
 const finish=()=>{if(!alive||finished)return;finished=true;api.done()};
 const retry=t=>{api.fx('no');feedback(t)};
 const tools=()=>button('undo','Undo','undo-2')+button('clear','Clear','rotate-ccw');
 const connectPen=opts=>{
  const p=pen(q('canvas'),{...opts,update:ss=>{btn('undo').disabled=btn('clear').disabled=!ss.length;opts.update?.(ss)}});
  wire('clear',()=>{p.clear();feedback('')});wire('undo',()=>{p.undo();feedback('')});p.clear();return p;
 };
 function trace(){
  const words=[...new Set(task.words.map(w=>w.trim()))],lettersOnly=words.every(w=>w.length===1),need=Math.min(lettersOnly?5:3,words.length),done=new Set();
  let idx=0,typing=false;
  const render=()=>{
   const word=words[idx],{letters,w}=guides(word),width=Math.max(lettersOnly?290:410,w+56),h=162,dx=(width-w)/2,dy=13;
   const item=lettersOnly?'letter':'word', available=done.size>=need;
   root.innerHTML='<div class="bs-heading"><h3>'+(typing?'Type the '+item+'.':lettersOnly?'Trace the dotted letter.':'Trace the dotted letters.')+'</h3><span class="bs-count">'+ico('circle-check')+' '+done.size+' of '+words.length+'</span></div>'+
    '<div class="bs-goal">'+(available?'Great work! Finish now or keep practising.':'Choose '+need+' different '+item+(need>1?'s':'')+' to finish.')+'</div>'+
    '<div class="bs-picks" role="group" aria-label="Choose a '+item+'">'+words.map((w,i)=>'<button type="button" class="'+(done.has(i)?'bs-marked':'')+'" aria-pressed="'+(i===idx)+'" aria-label="'+w+(done.has(i)?', complete':'')+'">'+w+(done.has(i)?ico('check'):'')+'</button>').join('')+'</div>'+
    '<div class="bs-line bs-sample">'+button('listen',word,'volume-2')+button('way',typing?'Trace instead':'Type instead',typing?'pencil':'spell-check')+'</div>'+
    (typing?'<form class="bs-type"><label>Write “'+word+'”<input type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type here" maxlength="45"></label></form>':
    '<div class="bs-paper" style="aspect-ratio:'+width+'/'+h+';max-width:'+width*1.6+'px"><svg aria-hidden="true" viewBox="0 0 '+width+' '+h+'"><g transform="translate('+dx+' '+dy+')">'+
    [5,40,100,133].map(y=>'<line x1="'+(-dx)+'" x2="'+(width-dx)+'" y1="'+y+'" y2="'+y+'" stroke="'+(y===100?'#eeb2a7':'#bfdaeb')+'" stroke-width="1" '+(y===40?'stroke-dasharray="5 4"':'')+'/>').join('')+
    letters.map(l=>'<g transform="translate('+l.x+' 0)" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+l.d+'" stroke="#e0edf7" stroke-width="14"/><path d="'+l.d+'" stroke="#698ba9" stroke-width="3" stroke-dasharray="5 6"/></g>').join('')+
    '</g></svg><canvas aria-label="Trace '+word+'" width="'+(width*4)+'" height="'+(h*4)+'"></canvas></div>')+
    '<div class="bs-response" role="status"></div><div class="bs-line">'+(typing?'':tools())+button('check','Check','check',true)+button('finish','Finish','circle-check',true)+'</div>';
   btn('finish').hidden=!available;
   const p=typing?null:connectPen({w:width,h,dx,dy,brush:()=>({tone:'#008c76',size:7})});
   wire('listen',()=>api.speak(word));wire('way',()=>{typing=!typing;render();q('input')?.focus()});
   wire('finish',()=>{if(done.size>=need)finish()});
   all('.bs-picks button').forEach((b,i)=>b.onclick=()=>{if(idx!==i){idx=i;render()}api.speak(words[i])});
   const check=()=>{
    if(typing){
     const answer=q('input').value.trim();
     if(answer!==word){retry(answer.toLowerCase()===word.toLowerCase()?'Check the capital and small letters.':'Look at each letter and try again.');q('input').focus();return}
    }else{
     const r=assess(letters,p.strokes,Math.min(16,Math.max(10,width*8/q('canvas').getBoundingClientRect().width)));
     if(!r.ok){retry(r.scribble?'Try again. Keep the line on the dots.':r.coverage>.73?'Check for missing dots or lines.':'Follow the dots with your finger or mouse.');return}
    }
    done.add(idx);api.fx('yes');
    const nextIndex=words.map((_,i)=>(i+idx+1)%words.length).find(i=>!done.has(i));
    q('.bs-count').innerHTML=ico('circle-check')+' '+done.size+' of '+words.length;
    const pick=all('.bs-picks button')[idx];
    pick.classList.add('bs-marked');pick.innerHTML=word+ico('check');pick.setAttribute('aria-label',word+', complete');
    if(done.size>=need){q('.bs-goal').textContent=nextIndex===undefined?'You did them all!':'Great work! Finish now or keep practising.';btn('finish').hidden=false}
    feedback('Well done! You wrote “'+word+'”.',true);
    if(typing)q('input').disabled=true; else q('canvas').style.pointerEvents='none';
    for(const k of ['way','clear','undo'])if(btn(k))btn(k).hidden=true;
    const next=()=>{idx=nextIndex;render();if(typing)q('input').focus({preventScroll:true});api.speak(words[idx])};
    if(nextIndex===undefined){btn('check').hidden=true;btn('finish').focus({preventScroll:true})}
    else{btn('check').innerHTML=ico('pencil')+'Next '+item;wire('check',next);btn('check').classList.toggle('bs-main',done.size<need);btn('check').focus({preventScroll:true})}
   };
   wire('check',check);
   if(typing)q('form').onsubmit=e=>{e.preventDefault();btn('check').click()};
  };
  render();
 }
 trace();
 return ()=>{alive=false;root.remove()};
}
window.mountStudio=mountStudio;
})();
