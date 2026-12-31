
/* Unit 4 • shopping lists, counting cakes and partner dictation */
const shoppingPage=(()=>{
 const words=['eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
 const items=['apples','bananas','steaks','eggs','carrots','sausages'];
 const pics=['apple','banana','steak','eggs','carrots','sausage'];
 const order=[13,18,12,20,14,16,11,19,15,17],numbers=[12,15,13,18,20,16];
 const task=(mode,title,icon,skill,props={})=>({page:52,kind:'shopping',mode,title,icon,skill,words,items,pics,...props});
 return {page:52,title:'My shopping list',skills:'LSRW',
  focus:'Count from eleven to twenty. Listen for a number and a food, then write and share a shopping list.',
  tip:'Point to the little flags and count the cakes together. Read the six shopping clues twice. For pair work, let one pupil make a list and read it. Hide the list and let the other pupil record what they hear. Swap roles.',
  tasks:[task('numbers','Listen & find','headphones','LS',{order,cues:order.map(n=>words[n-11])}),
   task('listen','Shopping list','headphones','LW',{numbers,cues:numbers.map((n,j)=>words[n-11]+' '+items[j])}),
   {page:52,kind:'trace',title:'Trace numbers',icon:'pencil',skill:'W',words},
   task('share','Swap lists','users-round','LSW')]
 };
})();
function mountShopping(host,t,api){
 const {icon,fx,speak,done}=api;
 const q=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
 const word=n=>t.words[n-11],picture=j=>`<img alt="" src="art/food-${t.pics[j]}.webp">`;
 const btn=(id,lbl,cls='',disabled=false)=>`<button type="button" class="btn ${cls}" id="sl-${id}" ${disabled?'disabled':''}>${lbl}</button>`;
 const controls=s=>`<div class="row sl-controls">${s}</div>`;
 const listen=btn('hear',icon('volume-2')+'Listen','lilac');
 const hint=btn('help',icon('lightbulb')+'Hint','white');
 const msg='<p class="feedback" role="status"></p>';
 const frame=(count,title,sub,body)=>{host.innerHTML=`<section class="sl-app"><div class="kicker count">${count}</div><h2>${title}</h2><p class="subtle">${sub}</p>${body}</section>`};
 const feed=(s,state='')=>{q('.feedback').textContent=s;q('.feedback').className='feedback '+state;if(state)fx(state==='correct'?'yes':'no')};
 function action(label,callback){
  q('.sl-advance').innerHTML=btn('go',icon(label==='Next'?'play':'check')+label);
  q('#sl-go').onclick=callback;
 }
 const foot=msg+'<div class="sl-advance"></div>';
 let i=0;
 if(t.mode==='numbers'){
  const seen=new Set(),found=[];
  function show(study){
   const target=t.order[i];
   frame(study?'0 of 10 numbers':`Clue ${i+1} of 10`,study?'Count the cupcakes.':'Which number can you hear?',
    study?'Tap every tray. Say each number. Count the cupcakes on one tray.':'Listen and tap the right tray. Say the number again.',
    (study?'':controls(listen+hint))+
    `<div class="sl-numbers">${t.words.map((s,j)=>{
      const n=j+11,k=found.indexOf(n);
      return `<button class="sl-card ${k>=0?'sl-won':''}" aria-label="${study?s:'Tray '+n}" ${k>=0?'disabled':''}><img src="art/num${n}.webp" alt=""><span>${study?s:n}</span>${k>=0?`<i>${k+1}</i>`:''}</button>`
    }).join('')}</div>`+foot);
   if(!study){
     q('#sl-hear').onclick=()=>speak(word(target));q('#sl-help').onclick=()=>feed('Find '+word(target)+'.');
     speak(word(target))
   }else feed('Start at eleven.');
   all('.sl-card').forEach((b,j)=>b.onclick=()=>{
    const n=j+11;
    if(study){
     seen.add(n);speak(word(n));b.classList.add('sl-won');q('.kicker').textContent=seen.size+' of 10 numbers';feed(n+' • '+word(n));
     if(seen.size===10)action('Start the quiz',()=>show(false));return
    }
    if(n!==target){feed(n<target?'Try a bigger number.':'Try a smaller number.','retry');return}
    b.classList.add('sl-won');found.push(n);b.insertAdjacentHTML('beforeend','<i>'+found.length+'</i>');
    all('.sl-card').forEach(x=>x.disabled=true);feed('You found '+word(n)+'!','correct');speak(word(n));
    action(i===9?'Finish':'Next',()=>{if(++i===10)done();else show(false)})
   })
  }
  show(true);return
 }
 const partner=t.mode==='share',list=partner?[]:t.numbers.map((n,j)=>[n,j]);
 let creating=partner,quantity='',choice=-1;
 const hearLine=([n,j])=>{if(!partner){speak(t.cues[i]);return}speak(word(n),()=>speak(t.items[j]))};
 const receipt=(lines,total)=>`<aside class="sl-paper"><h3>${icon('list-checks')}Shopping list</h3>
  ${Array.from({length:total},(_,k)=>`<div><small>${k+1}</small>${k<lines.length?`<b>${lines[k][0]}</b> ${t.items[lines[k][1]]}`:'<span>···</span>'}</div>`).join('')}</aside>`;
 function preview(){
   frame('3 of 3 items','Read your list aloud.','Ask your friend to look away. Read each line. Then hide the list and swap roles.',
    `<div class="sl-preview">${receipt(list,3)}<div class="sl-say">${list.map(([n,k],j)=>btn('say'+j,icon('volume-2')+word(n)+' '+t.items[k],'white')).join('')}</div></div>`+
    controls(btn('edit',icon('undo-2')+'Change list','white')+btn('swap',icon('eye-off')+'Hide and swap')));
   list.forEach((entry,j)=>q('#sl-say'+j).onclick=()=>hearLine(entry));
   q('#sl-edit').onclick=()=>{[quantity,choice]=list.pop();quantity=String(quantity);compose()};
   q('#sl-swap').onclick=()=>{creating=false;i=0;compose()}
 }
 function compose(){
  const j=creating?list.length:i,n=creating?3:list.length,last=j===n-1;
  const instruction=creating?'Choose a number from 11 to 20 and a different food for each line.':
    'Listen. Type the number or tap it. Choose the food and check.';
  frame(`Item ${j+1} of ${n}`,creating?'Write your own list.':partner?'Write your friend’s list.':'Listen and fill your list.',instruction,
   `<div class="sl-work">${receipt(creating?list:list.slice(0,i),n)}
    <div class="sl-editor ${creating?'sl-create':''}">
     <div class="sl-top">${creating?'':listen}
      <label>How many? <input id="sl-qty" aria-label="How many?" autocomplete="off" inputmode="numeric" maxlength="2" placeholder="?" value="${quantity}"></label>
      ${creating?btn('undo',icon('undo-2')+'Back','white',!list.length):hint}</div>
     <div class="sl-digits">${t.words.map((s,k)=>`<button aria-pressed="${Number(quantity)===k+11}">${k+11}</button>`).join('')}</div>
     <div class="sl-foods">${t.items.map((s,k)=>`<button aria-pressed="${choice===k}" ${creating&&list.some(x=>x[1]===k)?'disabled':''}>${picture(k)}${s}</button>`).join('')}</div>
     ${msg}<div class="sl-advance">${btn('check',icon(creating?'plus':'check')+(creating?'Add to list':'Check'))}</div>
    </div></div>`);
  const field=q('#sl-qty'),nums=all('.sl-digits button'),options=all('.sl-foods button');
  let solved=false;
  const update=()=>{
    const num=Number(quantity);field.value=quantity;
    nums.forEach((b,k)=>b.setAttribute('aria-pressed',String(k+11===num)));
    options.forEach((b,k)=>b.setAttribute('aria-pressed',String(choice===k)));
    q('#sl-check').disabled=choice<0||num<11||num>20;
    feed(num<11||num>20?'Choose a number from 11 to 20.':choice===-1?'Now pick the food.':word(num)+' '+t.items[choice]);
  };
  field.oninput=()=>{quantity=field.value.replace(/[^0-9]/g,'').slice(0,2);update()};
  nums.forEach((b,k)=>b.onclick=()=>{quantity=String(k+11);update();if(creating)speak(word(k+11))});
  options.forEach((b,k)=>b.onclick=()=>{choice=k;update();if(creating)speak(t.items[k])});
  if(creating){
   q('#sl-undo').onclick=()=>{[quantity,choice]=list.pop();quantity=String(quantity);compose()}
  }else{
   q('#sl-hear').onclick=()=>hearLine(list[i]);
   q('#sl-help').onclick=()=>{feed(word(list[i][0])+' '+t.items[list[i][1]]);hearLine(list[i])};
   hearLine(list[i])
  }
  q('#sl-check').onclick=()=>{
   const num=Number(quantity);
   if(creating){
    list.push([num,choice]);choice=-1;quantity='';fx('yes');
    if(last)preview();else compose();
    return
   }
   const [answer,food]=list[i];
   if(answer!==num||choice!==food){
    feed(answer!==num?'Listen for the number again.':'The number is right. Which food is it?','retry');hearLine(list[i]);return
   }
   solved=true;field.disabled=true;[...nums,...options].forEach(b=>b.disabled=true);
   q('.sl-paper').outerHTML=receipt(list.slice(0,i+1),n);
   feed('Correct! '+num+' '+t.items[choice]+'.','correct');q('#sl-help').disabled=true;
   action(last?'Finish':'Next',()=>{if(last)done();else{i++;quantity='';choice=-1;compose()}});
  };
  field.onkeydown=e=>{if(e.key==='Enter'&&!solved)q('#sl-check').click()};
  update()
 }
 compose();
}

