/* Classroom activities for My English Buddy, Year 2. */
(() => {
  'use strict';

  const objects = ['pen','rubber','pencil','book','notebook','bag','desk','ruler','pencil case'];
  const moves = [
    'Take out your pencil case.', 'Stand up.', 'Put the pencil case on your head.',
    'Stretch your arms.', 'Turn around.', 'Look down and catch it.'
  ];
  const desks = [
    ['Sam',  'Sam has a blue book and a yellow pencil.',               [8,7,3,1,2]],
    ['Fred', 'Fred has a red notebook and a pink rubber.',              [7,1,8,4,2]],
    ['Kim',  'Kim has a blue book and a purple pen.',                  [3,0,1,8,7]],
    ['Mia',  'Mia has a purple pen and a pink rubber, but no book.',    [8,7,0,1,2]],
    ['Jane', 'Jane has a red notebook and a purple pen.',              [4,7,0,2,8]]
  ];
  const hues = ['purple','pink','yellow','blue','red','green','','red','green'];
  const owners = [
    ['Maria','red','#fa514d','#ad2629'],
    ['Anna','blue','#329cf2','#155aa0'],
    ['Tom','yellow','#ffd43b','#895500'],
    ['Joe','green','#53bf7b','#0d704d']
  ];
  // Unsorted items on Joe's desk. Item index, owner index.
  const pile = [[7,0],[3,1],[2,2],[4,3],[0,0],[1,1],[4,2],[7,3]];

  function shuffle(list) {
    const a=list.slice();
    for(let i=a.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  const objectImage = i => `<img src="art/o${i}.webp" draggable="false" alt="">`;
  const moveImage = i => `<img src="art/m${i+1}.webp" draggable="false" alt="">`;
  const itemName = i => `${owners[pile[i][1]][1]} ${objects[pile[i][0]]}`;
  function smallDrawing(i) {
    const [object,owner] = pile[i];
    const [, ,fill,outline] = owners[owner];
    const shapes = {
      0:`<g transform="rotate(-31 50 36)"><path d="M5 36l13-8h66q12 0 12 8t-12 8H18Z"/><path fill="#fff" d="M5 36l13-8v16Z"/><path fill="#fff" d="M59 28h6v16h-6z"/><path fill="none" d="M87 30v-6H56v4"/><path stroke="#fff" stroke-width="3" d="M24 33h27"/></g>`,
      1:`<g transform="rotate(-23 50 36)"><path d="M12 29L25 17H83Q89 17 89 23V42L76 55H18Q12 55 12 49Z"/><path d="M13 29H70Q76 29 76 36V54L89 42V23Z" fill="#fff" fill-opacity=".24"/><path d="M21 35h38" stroke="#fff" stroke-opacity=".75"/></g>`,
      2:`<g transform="rotate(-31 50 36)"><path d="M2 36l18-9h69q9 0 9 9t-9 9H20Z"/><path d="M2 36l18-9v18Z" fill="#ffd59b"/><path d="M2 36l6-3v6Z" fill="#29415d" stroke="#29415d"/><path d="M78 27h11q9 0 9 9t-9 9H78Z" fill="#fb9c9b"/><path d="M74 27h6v18h-6Z" fill="#f4f9ff"/><path d="M24 32h45" stroke="white" stroke-width="3"/></g>`,
      3:`<g transform="rotate(12 50 36)"><path d="M31 10h52v51H24q-8 0-8-8V19Z"/><path d="M25 49h56v10H25q-8 0-8-5t8-5" fill="white"/><path d="M16 53V19q0-9 10-9h58v39H26q-7 0-10 4Z"/><path d="M25 11v36"/><rect x="36" y="20" width="35" height="12" rx="3" fill="#fff" stroke="none"/></g>`,
      4:`<g transform="rotate(-10 50 36)"><rect x="24" y="7" width="54" height="58" rx="5" fill="white"/><rect x="24" y="4" width="54" height="56" rx="5"/><rect x="39" y="15" width="29" height="13" rx="3" fill="#fff" stroke="none"/><path d="M19 12h11M19 21h11M19 30h11M19 39h11M19 48h11M19 57h11" stroke="#354d63" stroke-width="4"/></g>`,
      7:`<g transform="rotate(-27 50 36)"><rect x="5" y="24" width="90" height="24" rx="4"/><path d="M12 24v12m7-12v6m7-6v6m7-6v12m7-12v6m7-6v6m7-6v12m7-12v6m7-6v6m7-6v12m7-12v6m7-6v6" stroke-width="2"/><path d="M11 43h78" stroke="white" stroke-opacity=".65"/></g>`
    };
    return `<svg class="sp-drawing" viewBox="0 0 100 72" aria-hidden="true" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" fill="${fill}">${shapes[object]}</svg>`;
  }

  window.mountSchoolPlay = (host, task, api) => {
    const {icon,fx,speak}=api;
    const zone=document.createElement('section');
    zone.className='sp-zone';
    host.replaceChildren(zone);
    const one=sel=>zone.querySelector(sel);
    const all=sel=>Array.from(zone.querySelectorAll(sel));
    const bind=(sel,fn)=>all(sel).forEach(b=>b.onclick=()=>fn(+b.dataset.n,b));
    const focus=sel=>one(sel)?.focus({preventScroll:true});
    let closed=false;
    function finish() {
      if(closed) return;
      closed=true;
      api.done();
    }
    function header(count,title,help='') {
      return `<div class="kicker count sp-count">${count}</div><h2>${title}</h2>${help?`<p class="subtle">${help}</p>`:''}`;
    }
    function status(message='',type='') {
      const label=one('.sp-status');
      label.className='feedback sp-status '+type;
      label.textContent=message;
    }
    const statusBox='<p role="status" class="feedback sp-status"></p>';
    const nextBtn=(text,hidden=true)=>`<button type="button" class="btn sp-next"${hidden?' hidden':''}>${text}${icon(text==='Finish'?'check':'chevron-right')}</button>`;
    const listenTools=()=>`<div class="row sp-tools">
      <button type="button" class="btn lilac sp-listen">${icon('volume-2')}Listen</button>
      <button type="button" class="btn white sp-hint" aria-expanded="false">${icon('eye')}Show words</button></div>
      <p class="sp-words" hidden></p>`;
    function setAudio(phrase,autoplay=true) {
      const words=one('.sp-words'), hint=one('.sp-hint');
      words.textContent=phrase;
      one('.sp-listen').onclick=()=>speak(phrase);
      hint.onclick=()=>{
        words.hidden=!words.hidden;
        hint.setAttribute('aria-expanded',String(!words.hidden));
        hint.innerHTML=icon(words.hidden?'eye':'eye-off')+(words.hidden?'Show words':'Hide words');
      };
      if(autoplay) speak(phrase);
    }
    function retry(button,message) {
      fx('no');
      all('.sp-wrong').forEach(el=>el.classList.remove('sp-wrong'));
      button.classList.add('sp-wrong');
      status(message,'retry');
    }
    function correct(button,message) {
      all('.sp-wrong').forEach(el=>el.classList.remove('sp-wrong'));
      button.classList.add('sp-right');
      fx('yes');
      status(message,'correct');
    }

    function objectBoard() {
      const heard=new Set(), indices=objects.map((_,i)=>i);
      zone.innerHTML=header('0 of 9 words','Listen and say the words','Tap a picture. Say the word out loud. Try all nine!')
        +`<div class="sp-grid sp-cards">${objects.map((name,i)=>`<button type="button" class="sp-tile sp-vocab sp-tint${i%4}" data-n="${i}" aria-label="Listen to ${name}" aria-pressed="false">
          <span class="sp-no">${i+1}</span>${objectImage(i)}
          <span class="sp-object-label">${icon('volume-2')}${name}</span>
        </button>`).join('')}</div>${statusBox}<button type="button" class="btn sp-practice" disabled>${icon('headphones')}Let’s practise</button>`;
      const practice=one('.sp-practice');
      status('Listen to all nine words to start the challenge.');
      bind('.sp-vocab',(i,b)=>{
        all('.sp-active').forEach(tile=>tile.classList.remove('sp-active'));
        b.classList.add('sp-active');
        speak(objects[i]);
        b.querySelector('.sp-no').innerHTML=icon('check');
        b.setAttribute('aria-pressed','true');
        heard.add(i);
        one('.sp-count').textContent=`${heard.size} of 9 words`;
        status(`Say it with me. “${objects[i]}”${heard.size===9?' Ready to practise!':''}`,'correct');
        practice.disabled=heard.size<9;
      });
      practice.onclick=()=>{
        const order=shuffle(indices), layout=shuffle(indices);
        let n=0;
        function round(){
          const id=order[n], word=objects[id];
          const choices=layout.filter(i=>i!==id);
          const show=shuffle([id,...shuffle(choices).slice(0,2)]);
          zone.innerHTML=header(`Word ${n+1} of 9`,'Which word did you hear?','Listen and choose the picture.')
            +listenTools()+`<div class="sp-grid sp-pick">${show.map((i,k)=>`<button type="button" class="sp-tile sp-choice sp-tint${k}" data-n="${i}" aria-label="${objects[i]}">
              ${objectImage(i)}<span class="sp-choice-label">${String.fromCharCode(65+k)}</span></button>`).join('')}</div>`
            +statusBox+nextBtn(n===8?'Finish':'Next word');
          setAudio(word);
          focus('.sp-listen');
          bind('.sp-choice',(i,b)=>{
            if(i!==id) {
              retry(b,`That’s a ${objects[i]}. Listen again.`);
              speak(word);
              return;
            }
            correct(b,`It’s a ${word}. Say “${word}” again!`);
            b.querySelector('.sp-choice-label').textContent=word;
            all('.sp-choice').forEach(tile=>tile.disabled=true);
            one('.sp-next').hidden=false;
            focus('.sp-next');
          });
          one('.sp-next').onclick=()=>++n===9?finish():round();
        }
        round();
        one('h2').scrollIntoView({block:'nearest'});
      };
    }

    function sortDesks() {
      let selected=-1;
      const sorted=new Set();
      zone.innerHTML=header('0 of 8 things','Tidy Joe’s desk!','Pick a school thing. Tap the desk with the same colour.')
        +`<div class="sp-pile">${shuffle(pile.map((_,i)=>i)).map(i=>`<button type="button" class="sp-tile sp-piece" draggable="true" data-n="${i}" aria-pressed="false">
          ${smallDrawing(i)}<span>${itemName(i)}</span></button>`).join('')}</div>
        ${statusBox}
        <div class="sp-owners">${owners.map(([name,colour,fill,outline],i)=>`<button type="button" class="sp-owner sp-tile" data-n="${i}" style="--paint:${fill};--shade:${outline}">
          <span class="sp-owner-name">${name}</span><span class="sp-colour">${colour}</span>
          <span class="sp-surface"><span class="sp-slot"></span><span class="sp-slot"></span></span>
        </button>`).join('')}</div>${nextBtn('Finish')}`;
      const pieces=all('.sp-piece'), targets=all('.sp-owner');
      status('Whose things are on Joe’s desk?');
      function select(i,drag=false){
        if(sorted.has(i))return;
        selected=i;
        targets.forEach(t=>t.classList.remove('sp-wrong'));
        pieces.forEach(p=>p.setAttribute('aria-pressed',String(+p.dataset.n===i)));
        status(`Who has a ${itemName(i)}?`);
        if(!drag)speak(objects[pile[i][0]]);
      }
      function sort(owner,b) {
        if(selected<0) {
          if(sorted.size<8)status('Choose a school thing first.');
          return;
        }
        if(owner!==pile[selected][1]) {
          retry(b,`Look for the ${owners[pile[selected][1]][1]} desk. Try again.`);
          return;
        }
        sorted.add(selected);
        const piece=one(`.sp-piece[data-n="${selected}"]`);
        piece.disabled=true;
        piece.draggable=false;
        piece.setAttribute('aria-pressed','false');
        piece.innerHTML=`${icon('check')}<span>${owners[owner][0]}</span>`;
        const slot=b.querySelector('.sp-slot:empty');
        slot.innerHTML=smallDrawing(selected);
        slot.setAttribute('role','img');
        slot.setAttribute('aria-label',itemName(selected));
        one('.sp-count').textContent=`${sorted.size} of 8 things`;
        correct(b,`Yes! It’s ${owners[owner][0]}’s ${itemName(selected)}.`);
        if(!b.querySelector('.sp-slot:empty')) {
          b.disabled=true;
          b.classList.add('sp-full');
        }
        selected=-1;
        if(sorted.size===8) {
          status('All four desks are tidy!','correct');
          one('.sp-next').hidden=false;
          focus('.sp-next');
        } else {
          focus('.sp-piece:not(:disabled)');
        }
      }
      bind('.sp-piece',i=>select(i));
      bind('.sp-owner',sort);
      pieces.forEach(b=>{
        b.ondragstart=e=>{
          e.dataTransfer.setData('text/plain',b.dataset.n);
          e.dataTransfer.effectAllowed='move';
          select(+b.dataset.n,true);
        };
        b.ondragend=()=>targets.forEach(t=>t.classList.remove('sp-over'));
      });
      targets.forEach(b=>{
        b.ondragover=e=>{
          if(selected<0||b.disabled)return;
          e.preventDefault();
          e.dataTransfer.dropEffect='move';
          b.classList.add('sp-over');
        };
        b.ondragleave=e=>{if(!b.contains(e.relatedTarget))b.classList.remove('sp-over')};
        b.ondrop=e=>{
          e.preventDefault();
          b.classList.remove('sp-over');
          if(!b.disabled)sort(+b.dataset.n,b);
        };
      });
      one('.sp-next').onclick=finish;
    }

    function deskDetective() {
      const order=shuffle([0,1,2,3,4]);
      let n=0;
      function round() {
        const answer=order[n], [name,phrase]=desks[answer];
        zone.innerHTML=header(`Clue ${n+1} of 5`,`Which desk is ${name}’s?`,'Listen for the colours and school things. Tap the right desk.')
          +listenTools()+`<div class="sp-classroom">${desks.map(([owner,,items],i)=>{
            const found=order.indexOf(i)<n;
            return `<button type="button" class="sp-tile sp-desk${found?' sp-right':''}" data-n="${i}"${found?' disabled':''} aria-label="Desk ${i+1} with ${items.map(o=>hues[o]+' '+objects[o]).join(', ')}">
              <span class="sp-desk-top">${items.map(objectImage).join('')}</span>
              <span class="sp-desk-label">${found?icon('check')+' '+owner:`Desk ${i+1}`}</span>
            </button>`;
          }).join('')}</div>${statusBox}${nextBtn(n===4?'Finish':'Next clue')}`;
        setAudio(phrase);
        if(n>0) focus('.sp-listen');
        bind('.sp-desk',(i,b)=>{
          if(i!==answer) {
            retry(b,`Listen again. Find all the clues for ${name}.`);
            speak(phrase);
            return;
          }
          correct(b,`Desk ${i+1} is ${name}’s. ${phrase}`);
          b.querySelector('.sp-desk-label').innerHTML=icon('check')+' '+name;
          all('.sp-desk').forEach(tile=>tile.disabled=true);
          one('.sp-next').hidden=false;
          focus('.sp-next');
        });
        one('.sp-next').onclick=()=>++n===5?finish():round();
      }
      round();
    }

    function actions() {
      let step=0;
      function round(){
        const phrase=moves[step];
        zone.innerHTML=header(`Action ${step+1} of 6`,'Listen and act','Choose the picture. Then mime the action in your own space.')
          +listenTools()+`<div class="sp-grid sp-actions">${[2,5,3,1,0,4].map(i=>`<button type="button" class="sp-tile sp-action${i<step?' sp-right':''}" data-n="${i}" aria-label="${moves[i]}"${i<step?' disabled':''}>
            <span class="sp-no">${i<step?i+1:'?'}</span>${moveImage(i)}</button>`).join('')}</div>`
          +statusBox+nextBtn('I did it!');
        setAudio(phrase);
        if(step>0)focus('.sp-listen');
        bind('.sp-action',(i,b)=>{
          if(i!==step) {
            retry(b,'Look at the hands and the pencil case. Listen again.');
            speak(phrase);
            return;
          }
          b.querySelector('.sp-no').textContent=i+1;
          correct(b,`Your turn! ${phrase}`);
          all('.sp-action').forEach(tile=>tile.disabled=true);
          one('.sp-next').hidden=false;
          focus('.sp-next');
        });
        one('.sp-next').onclick=()=>++step===6?finish():round();
      }
      round();
    }

    function actionOrder() {
      let step=0;
      zone.innerHTML=header('0 of 6 actions','What comes first?','Read the sentences. Tap them in the order of the pictures.')
        +`<div class="sp-strip">${moves.map((m,i)=>`<span class="sp-step${i===0?' sp-current':''}" data-n="${i}">
          <span class="sp-no">${i+1}</span>${moveImage(i)}</span>`).join('')}</div>
        <div class="sp-sentences">${[5,0,2,4,1,3].map(i=>`<button type="button" class="sp-tile sp-sentence" data-n="${i}"><span class="sp-no">?</span>${moves[i]}</button>`).join('')}</div>
        ${statusBox}${nextBtn('Finish')}`;
      status('Find the sentence for picture 1.');
      bind('.sp-sentence',(i,b)=>{
        if(i!==step) {
          retry(b,`Look at picture ${step+1}. Which sentence goes with it?`);
          return;
        }
        b.querySelector('.sp-no').textContent=i+1;
        b.disabled=true;
        speak(moves[i]);
        const current=one('.sp-current');
        current.classList.remove('sp-current');
        current.classList.add('sp-right');
        step++;
        one('.sp-count').textContent=`${step} of 6 actions`;
        one('h2').textContent=step<6?'What comes next?':'You put them in order!';
        correct(b,step<6?`Good! Find the sentence for picture ${step+1}.`:'Say all six sentences to a friend. Can they do the actions?');
        if(step<6){
          one(`.sp-step[data-n="${step}"]`).classList.add('sp-current');
          focus('.sp-sentence:not(:disabled)');
        } else {
          one('.sp-next').hidden=false;
          focus('.sp-next');
        }
      });
      one('.sp-next').onclick=finish;
    }

    ({objectBoard,sortDesks,deskDetective,actions,actionOrder})[task.kind]();
    return ()=>{closed=true;zone.remove()};
  };
})();
