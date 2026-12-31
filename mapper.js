/* One tile for each sound. A spelling such as ee can occupy one tile. */
window.PhMap = (() => {
  'use strict';
  let dispose = null;
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  const same = (x, y) => x.name === y.name;
  const marked = w => window.PhUI.has('map', w.name) ? star : '';
  const letters = tile => /^(te|de)$/.test(tile) ? tile[0] + '<em>e</em>' : tile;
  const bonus = w => (window.PhExtra || []).find(x => same(w,x)) || (window.PhExtra || []).find(x => x.name === 'holidays');
  function spelling(word) {
    const notes = {
      gate:'The <b>a</b> and silent <b>e</b> work together to make /eɪ/.',
      spade:'The <b>a</b> and silent <b>e</b> work together to make /eɪ/.',
      goose:'The letters <b>se</b> make one sound, /s/.',
      holidays:'The letters <b>ay</b> make one sound, /eɪ/. The last <b>s</b> sounds like /z/.'
    };
    return notes[word.name] || '';
  }
  function render(set, word) {
    const i = word.focus[0] ?? 0;
    const extra = bonus(word);
    return `<section class="wm2" aria-label="Word Mapper" style="--wm-count:${word.tiles.length}">
      <div class="wm2-rail">
        <div class="wm2-words" role="group" aria-label="Choose a word">${set.words.map((w, k) =>
          `<button type="button" data-wm-word="${k}" ${same(w,word) ? 'aria-current="true"' : ''}>${marked(w)}${w.name}</button>`).join('')}
          ${extra && !set.words.some(w=>same(w,extra)) ? `<button type="button" class="wm2-extra" ${same(word,extra) ? 'aria-current="true"' : ''}>${marked(extra) || icon('sparkles')}${extra.name}</button>` : ''}
        </div>
        <form role="search" class="wm2-find" autocomplete="off">
          ${icon('text-search')}
          <input type="search" placeholder="Find a word" aria-label="Find a word in the word bank" maxlength="40" autocapitalize="none" spellcheck="false" aria-controls="wm2-results" aria-expanded="false" role="combobox" aria-autocomplete="list">
          <button type="submit" aria-label="Open word">${icon('chevron-right')}</button>
          <div id="wm2-results" role="listbox" aria-label="Word bank" hidden></div>
        </form>
      </div>
      <div class="wm2-board">
        <div class="wm2-line" aria-live="polite">Tap a tile. Watch the mouth and say the sound.</div>
        <div class="wm2-tiles" role="group" aria-label="Sounds in ${word.name}">${word.tiles.map((tile,k) =>
          `<button type="button" class="wm2-key${word.focus.includes(k) ? ' wm2-mark' : ''}" data-wm-key="${k}" aria-label="Play sound ${k+1}, ${tile}" aria-pressed="${k===i}"><b>${letters(tile)}</b><span>${icon('play')}</span></button>`).join('')}
        </div>
        <p class="wm2-spelling">${spelling(word)}</p>
        <div class="wm2-build" hidden>
          <div class="wm2-slots" role="group" aria-label="Your word"></div>
          <div class="wm2-pool" role="group" aria-label="Choose the next tile"></div>
        </div>
        <div class="wm2-tools">
          <button type="button" class="btn white" data-wm="say">${icon('volume-2')}Hear word</button>
          <button type="button" class="btn" data-wm="blend">${icon('audio-lines')}Blend</button>
          <button type="button" class="btn lilac" data-wm="build">${icon('puzzle')}Build it</button>
          <button type="button" class="btn lilac" data-wm="next" hidden>Next word${icon('chevron-right')}</button>
        </div>
        <div class="wm2-coach">
          <button type="button" class="wm2-pic" aria-label="Listen to the word"><img src="${word.pic}" alt="">${icon('volume-2')}</button>
          <div class="wm2-model">${window.Phmouth.html(word.ipa[i])}</div>
          <div class="wm2-bubble">
            <button class="wm2-again" type="button" aria-label="Hear this sound again">${icon('volume-2')}<b>${letters(word.tiles[i])}</b></button>
            <p aria-live="polite">${window.Phmouth.tip(word.ipa[i])}</p>
          </div>
        </div>
      </div>
    </section>`;
  }

  function bindSearch(root, set, open) {
    const form = root.querySelector('.wm2-find');
    const box = form.querySelector('input'), list = form.querySelector('[role=listbox]');
    const bank = new Map();
    const include = (s,w) => {
      if (!bank.has(w.name)) bank.set(w.name, {s,w});
    };
    /* A word can belong to more than one sound set. Stay in the current set where possible. */
    set.words.forEach(w => include(set, w));
    (window.PhExtra || []).forEach(w => include(set, w));
    window.PhBank.forEach(s => s.words.forEach(w => include(s, w)));
    let matches = [], index = -1;
    const query = () => box.value.trim().toLowerCase();
    function close() {
      list.hidden = true;
      index = -1;
      box.setAttribute('aria-expanded', 'false');
      box.removeAttribute('aria-activedescendant');
    }
    function show() {
      const q = query();
      matches = [...bank.values()].filter(({w}) => w.name.includes(q));
      if (q) matches.sort((a,b) => a.w.name.indexOf(q) - b.w.name.indexOf(q) || a.w.name.length - b.w.name.length);
      index = -1;
      list.innerHTML = matches.map(({w},i) =>
        `<div id="wm2-opt-${i}" role="option" data-result="${i}" aria-selected="false"><img src="${w.pic}" alt="" loading="lazy">${w.name}${marked(w)}</div>`).join('') ||
        '<div role="option" aria-disabled="true">No match. Try “hat” or “holidays”.</div>';
      box.removeAttribute('aria-activedescendant');
      list.scrollTop = 0;
      list.hidden = false;
      box.setAttribute('aria-expanded', 'true');
    }
    function choose(entry) {
      if (!entry) return;
      close();
      box.value = '';
      box.blur();
      open(entry.s, entry.w);
    }
    form.onsubmit = e => {
      e.preventDefault();
      if (list.hidden) show();
      if (index >= 0) choose(matches[index]);
      else if (query()) choose(bank.get(query()) || matches[0]);
      else box.focus();
    };
    box.onfocus = box.oninput = show;
    box.onclick = () => { if (list.hidden) show(); };
    box.onblur = close;
    form.querySelector('button').onmousedown = e => e.preventDefault();
    list.onmousedown = e => e.preventDefault();
    list.onclick = e => {
      const item = e.target.closest('[data-result]');
      if (item) choose(matches[+item.dataset.result]);
    };
    box.onkeydown = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
      if (!['ArrowDown','ArrowUp'].includes(e.key)) return;
      e.preventDefault();
      if (list.hidden) show();
      if (!matches.length) return;
      if (index >= 0) list.children[index].setAttribute('aria-selected','false');
      const n = matches.length;
      index = e.key === 'ArrowDown' ? (index+1)%n : index < 0 ? n-1 : (index+n-1)%n;
      const option = list.children[index];
      option.setAttribute('aria-selected','true');
      box.setAttribute('aria-activedescendant', option.id);
      option.scrollIntoView({block:'nearest'});
    };
  }

  function mount(set, word) {
    stop();
    const root = document.querySelector('.wm2');
    if (!root) return;
    const ui = window.PhUI, mouth = window.Phmouth;
    const q = s => root.querySelector(s), all = s => Array.from(root.querySelectorAll(s));
    const keys = all('[data-wm-key]'), picture = q('.wm2-pic'), model = q('.wm2-model');
    const hint = q('.wm2-bubble p'), again = q('.wm2-again'), line = q('.wm2-line');
    const say = q('[data-wm=say]'), blend = q('[data-wm=blend]'), build = q('[data-wm=build]'), next = q('[data-wm=next]');
    const deck = q('.wm2-build'), pool = q('.wm2-pool'), slots = q('.wm2-slots');
    const mainHint = line.textContent, backLabel = build.innerHTML;
    let current = word.focus[0] ?? 0, run = 0, playing = false, placed = 0, finished = false;
    const live = token => run === token && root.isConnected;
    function halt() {
      ++run;
      ui.stop();
      playing = false;
      say.classList.remove('wm2-on');
      picture.classList.remove('wm2-on');
      blend.innerHTML = icon('audio-lines') + 'Blend';
      root.classList.remove('wm2-all');
    }
    dispose = halt;
    function open(s, w) {
      halt();
      if (same(w,word) && s.id === set.id) {
        if (!deck.hidden) toggleBuild();
        playWord();
      } else ui.openMap(s,w);
    }
    bindSearch(root, set, open);
    all('[data-wm-word]').forEach((btn,k) => {btn.onclick = () => open(set,set.words[k]);});
    const bonusChoice = q('.wm2-extra');
    if (bonusChoice) bonusChoice.onclick = () => open(set,bonus(word));

    function select(i, ms) {
      current = i;
      keys.forEach((b,k) => b.setAttribute('aria-pressed',String(k===i)));
      again.querySelector('b').innerHTML = deck.hidden || i < placed ? letters(word.tiles[i]) : '?';
      hint.textContent = mouth.tip(word.ipa[i]);
      mouth.animate(model, word.ipa[i], ms);
    }
    function hear(i) {
      halt();
      select(i, 750);
      if (deck.hidden) line.textContent = mainHint;
      ui.sound(word.ipa[i]);
    }
    async function playWord() {
      halt();
      const token = run;
      root.classList.add('wm2-all');
      say.classList.add('wm2-on');
      picture.classList.add('wm2-on');
      await ui.say(word.name);
      if (!live(token)) return;
      say.classList.remove('wm2-on');
      picture.classList.remove('wm2-on');
      root.classList.remove('wm2-all');
      if (deck.hidden) line.textContent = 'Your turn! Say the whole word.';
    }
    async function blendWord() {
      const cancel = playing;
      halt();
      if (cancel) { line.textContent = mainHint; return; }
      const token = run;
      playing = true;
      blend.innerHTML = icon('pause') + 'Stop';
      line.textContent = 'Listen to each sound.';
      for (let i = 0; i < keys.length; ++i) {
        if (!live(token)) return;
        select(i, 560);
        await Promise.all([ui.sound(word.ipa[i]),pause(580)]);
        if (!live(token)) return;
        await pause(90);
      }
      if (!live(token)) return;
      line.textContent = 'Now blend the sounds together.';
      playWord();
    }
    keys.forEach((b,k) => { b.onclick = () => hear(k); });
    say.onclick = picture.onclick = playWord;
    blend.onclick = blendWord;
    again.onclick = () => hear(current);

    /* Only accept a matching tile in the next slot. No penalties or dead ends. */
    function chooseTile(btn) {
      if (finished || btn.disabled) return;
      const index = +btn.dataset.pool;
      if (word.tiles[index] !== word.tiles[placed]) {
        btn.classList.add('wm2-try');
        setTimeout(() => btn.classList.remove('wm2-try'),580);
        line.textContent = 'Try another tile. Listen to the sound.';
        hear(placed);
        return;
      }
      btn.disabled = true;
      const slot = slots.children[placed];
      slot.innerHTML = letters(word.tiles[placed]);
      slot.classList.add('wm2-filled');
      const idx = placed++;
      hear(idx);
      if (placed < keys.length) {
        slots.children[placed].classList.add('wm2-empty');
        line.textContent = 'Good! Choose the next tile.';
        pool.querySelector('button:not(:disabled)').focus({preventScroll:true});
        return;
      }
      finished = true;
      line.innerHTML = star + ' You built ' + word.name + '! Say it aloud.';
      next.hidden = false;
      pool.hidden = true;
      next.focus({preventScroll:true});
      const token = run;
      ui.win('map', word.name);
      const chip = q('.wm2-words [aria-current]');
      if (chip && !chip.querySelector('.gold')) chip.innerHTML = star + word.name;
      setTimeout(() => { if (live(token)) playWord(); }, 800);
    }
    function toggleBuild() {
      halt();
      const on = deck.hidden;
      q('.wm2-tiles').hidden = blend.hidden = q('.wm2-rail').hidden = q('.wm2-spelling').hidden = on;
      next.hidden = true;
      deck.hidden = !on;
      build.innerHTML = on ? icon('chevron-left') + 'Show tiles' : backLabel;
      if (!on) {
        line.textContent = mainHint;
        select(word.focus[0] ?? 0, 0);
        return;
      }
      placed = 0;
      finished = false;
      line.textContent = 'Listen. Tap the tiles in order to build the word.';
      const order = keys.map((_,k) => k);
      for (let n = order.length - 1; n > 0; --n) {
        const random = Math.floor(Math.random() * (n+1));
        [order[n],order[random]] = [order[random],order[n]];
      }
      if (order.every((k,i) => word.tiles[k] === word.tiles[i])) order.push(order.shift());
      slots.innerHTML = keys.map((_,k) => `<span class="${k ? '' : 'wm2-empty'}"></span>`).join('');
      pool.hidden = false;
      pool.innerHTML = order.map(k => `<button type="button" data-pool="${k}">${letters(word.tiles[k])}</button>`).join('');
      all('[data-pool]').forEach(btn => { btn.onclick = () => chooseTile(btn); });
      select(0,0);
      playWord();
    }
    build.onclick = toggleBuild;
    next.onclick = () => {
      const i = set.words.findIndex(w => same(w,word));
      const remaining = set.words.slice(i+1).concat(set.words.slice(0,i+1));
      open(set, remaining.find(w => !ui.has('map',w.name)) || remaining[0]);
    };
  }
  function stop() {
    const fn = dispose;
    dispose = null;
    if (fn) fn();
  }
  return {render,mount,stop,stopPlayback:()=>dispose?.()};
})();
