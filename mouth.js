// A front-view mirror for sound practice. Shapes are interpolated in vocal-tract
// coordinates so lips, teeth and tongue stay in contact during each gesture.
(() => {
  'use strict';
  let serial = 0;
  const running = new WeakMap();
  const tips = {
    '': 'Watch my mouth and copy me.',
    'æ': 'Spread your lips and open wide, like the a in hat.',
    'e': 'Open a little and smile, like the e in pen.',
    'ɪ': 'Relax your lips and make the short i in fish.',
    'ɒ': 'Open your mouth and round your lips, like the o in hot.',
    'ʌ': 'Relax your lips and drop your jaw, like the u in sun.',
    'h': 'Open your mouth and breathe out as if misting a mirror.',
    's': 'Keep your teeth close and hiss like a snake.',
    'p': 'Close your lips, then pop them open with a puff of air.',
    't': 'Touch just behind your top teeth with your tongue, then let go.',
    'ɡ': 'Lift the back of your tongue and let go with your voice on.',
    'iː': 'Smile and stretch the long sound in see.',
    'm': 'Press your lips together and hum through your nose.',
    'b': 'Press your lips together and pop them open with your voice on.',
    'l': 'Touch just behind your top teeth and let air out at the sides.',
    'k': 'Lift the back of your tongue, then let the air go.',
    'd': 'Tap just behind your top teeth with your voice on.',
    'n': 'Touch just behind your top teeth and hum through your nose.',
    'z': 'Keep your teeth close and buzz like a bee.',
    'f': 'Touch your bottom lip with your top teeth and blow gently.',
    'v': 'Touch your bottom lip with your top teeth and buzz.',
    'ʃ': 'Push your lips forward and ask for quiet.',
    'ʒ': 'Push your lips forward and buzz softly, as in the middle of vision.',
    'tʃ': 'Start with your tongue up, then let out a short sh sound.',
    'ŋ': 'Lift the back of your tongue and hum, as at the end of sing.',
    'ɔː': 'Round your lips and hold the sound in saw.',
    'ɑː': 'Open wide and hold the long sound in car.',
    'ə': 'Relax your mouth and make the tiny first sound in about.',
    'eɪ': 'Start with your mouth a little open and glide into a smile.',
    'ʊ': 'Round your lips a little for the short sound in book.',
    'uː': 'Push your lips forward and hold the long sound in moon.',
    'əʊ': 'Start with relaxed lips and round them, as in go.',
    'w': 'Make a little circle with your lips, then open them.',
    'r': 'Round your lips a little and lift your tongue without touching the roof.',
    'j': 'Smile and lift the middle of your tongue, as at the start of yes.',
    'θ': 'Rest your tongue tip between your teeth and blow gently.',
    'ð': 'Rest your tongue tip between your teeth and buzz gently.',
    'ɜː': 'Relax your lips and hold the sound in bird.',
    'aɪ': 'Open wide, then glide into a smile, like the sound in my.',
    'aʊ': 'Open wide, then round your lips, like the sound in cow.',
    'ɔɪ': 'Start with round lips and glide into a smile, like the sound in toy.',
    'dʒ': 'Lift your tongue and let it go with a buzz, as in jam.',
    'ɪə': 'Smile a little and relax your lips, as in ear.',
    'eə': 'Open a little and relax your lips, as in hair.',
    'ʊə': 'Round your lips and relax them, as in pure.'
  };
  // Half width, opening, corner lift, rounding, upper and lower teeth,
  // tongue lift, tongue extension, bottom lip touching upper teeth, airflow.
  const shapes = {
    '':  [63,25,10,0,12,0],
    'æ': [64,61,2,.22,13,8],
    'e': [60,35,6,.1,13,7],
    'ɪ': [57,24,4,.13,9,5],
    'ɒ': [38,55,0,.94,4,1],
    'ʌ': [51,43,0,.38,7,4],
    'h': [52,38,2,.39,7,3,0,0,0,1],
    's': [60,22,7,.07,12,7,0,0,0,.83],
    'p': [45,0,2,.1,0,0],
    't': [54,31,4,.15,13,6,1],
    'ɡ': [50,34,1,.32,10,4,.35],
    'iː':[70,25,11,0,13,8],
    'm': [48,0,3,.06,0,0],
    'l': [53,39,3,.2,12,5,1],
    'n': [50,28,3,.2,10,4,1],
    'f': [55,17,4,.11,17,0,0,0,1,.7],
    'ʃ': [35,23,0,.94,11,7,0,0,0,.85],
    'ŋ': [52,32,3,.24,9,4,.32],
    'ɔː':[34,44,0,.98,3,0],
    'ɑː':[53,62,0,.42,7,3],
    'ə': [49,24,2,.27,6,2],
    'ʊ': [31,29,0,.97,3,0],
    'uː':[23,29,0,1,0,0],
    'r': [40,30,0,.69,6,3,.35],
    'j': [62,23,8,.04,11,6],
    'θ': [54,29,4,.16,13,0,.62,1,0,.67],
    'ɜː':[47,32,2,.28,7,3],
    'puff':[46,18,1,.32,5,2,0,0,0,1],
    'tap': [55,26,5,.18,10,5,0,0,0,.82],
    'release': [50,17,2,.22,6,3]
  };
  const same = {z:'s', b:'p', d:'t', k:'ɡ', v:'f', 'ʒ':'ʃ','ð':'θ'};
  const slides = {
    'eɪ':['e','ɪ'], 'aɪ':['æ','ɪ'], 'aʊ':['ɑː','ʊ'], 'əʊ':['ə','ʊ'],
    'ɔɪ':['ɔː','ɪ'], 'ɪə':['ɪ','ə'], 'eə':['e','ə'], 'ʊə':['ʊ','ə'],
    'w':['uː','ə'], 'tʃ':['t','ʃ'], 'dʒ':['t','ʒ'],
    'b':['b','release'], 'p':['p','puff'], 't':['t','tap'], 'd':['d','release'],
    'k':['k','puff'], 'ɡ':['ɡ','release']
  };
  function norm(ipa) {
    const s = String(ipa || '').trim().replace(/[ˈˌ\/\[\]͡]/g, '').replace(/:/g,'ː');
    const aliased = ({'g':'ɡ', 'ʧ':'tʃ', 'ʤ':'dʒ', 'i':'iː', 'u':'uː', 'ɛ':'e', 'ɹ':'r', 'oʊ':'əʊ', 'a':'æ', 'ɡ':'ɡ'})[s] || s;
    return Object.prototype.hasOwnProperty.call(tips,aliased) ? aliased : '';
  }
  function tip(ipa) { return tips[norm(ipa)] || tips['']; }
  function pose(k) {
    const row = shapes[same[k] || k] || shapes[''];
    return Array.from({length:10}, (_,i) => row[i] || 0);
  }

  function anatomy(id, [w,open,lift,round,up,dn,high,out,bite,air]) {
    const top = 67 - Math.min(open,32)*.38 - up*.12 + 3*round;
    const bottom = top + open;
    const corner = top + open*(.14+.34*round) - lift;
    const path = (r,t,b) => {
      const x = r*(.72+.28*round), a = r*(.35+.205*round);
      const ut = t + .45*round*(corner-t), lb = b - .45*round*(b-corner);
      return 'M-'+r+' '+corner+' C-'+x+' '+ut+' -'+a+' '+t+' 0 '+t+
        ' S'+x+' '+ut+' '+r+' '+corner+' C'+x+' '+lb+' '+a+' '+b+' 0 '+b+
        ' S-'+x+' '+lb+' -'+r+' '+corner+'Z';
    };
    const cavity = path(w,top,bottom);
    const outer = path(w+6,top-5.5-5*round,bottom+10+4*round);
    const tongueY = bottom - dn - open*.32;
    const tongueTip = tongueY + high*(top+up-tongueY-3);
    const teethY = top + up;
    const lowY = bottom-dn;
    const jaw = (open-23)*.29;
    const puffX = w+12;
    return `
      <path fill="url(#${id}skin)" stroke="#cb764b" stroke-width="2.4"
        d="M-122 -5 Q-126 69 -95 ${107+jaw} C-45 ${168+jaw} 45 ${168+jaw} 95 ${107+jaw} Q126 69 122 -5Z"/>
      <g fill="url(#${id}blush)"><ellipse cx="85" cy="47" rx="31" ry="23"/><ellipse cx="-85" cy="47" rx="31" ry="23"/></g>
      <g fill="#ce754f" opacity=".56"><circle cx="-76" cy="38" r="2.1"/><circle cx="-92" cy="42" r="2.3"/><circle cx="-83" cy="48" r="1.6"/><circle cx="76" cy="38" r="2.1"/><circle cx="92" cy="42" r="2.3"/><circle cx="83" cy="48" r="1.6"/></g>
      <ellipse cy="22" rx="23" ry="11" fill="#de8257" opacity=".6"/>
      <ellipse cy="16" rx="17" ry="12" fill="url(#${id}nose)"/>
      <ellipse cy="11" cx="-3" rx="7" ry="2.6" fill="#fff4d7" opacity=".7"/>
      <path d="M-18 25q5-3 9 1m18 0q4-4 9-1" stroke="#ae563c" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cy="${bottom+18}" rx="${w*.45}" ry="5" fill="#d0734d" opacity=".24"/>
      <path d="${outer}" fill="url(#${id}lips)"/>
      <path d="M${-w*.34} ${bottom+4}q${w*.22} 3 ${w*.44} 2" stroke="#ffbd9a" opacity=".8" stroke-linecap="round" stroke-width="3.6" fill="none"/>
      <clipPath id="${id}inside"><path d="${cavity}"/></clipPath>
      <g clip-path="url(#${id}inside)">
        <path d="${cavity}" fill="url(#${id}cavity)"/>
        <path d="M-57 ${bottom+8} Q-39 ${tongueY-6} -15 ${tongueY} Q0 ${tongueY+3} 15 ${tongueY} Q39 ${tongueY-6} 57 ${bottom+8}Z" fill="#f27881"/>
        <g transform="translate(0 ${lowY})"><path d="M-64 -9Q-30 0 0 0T64 -9V35H-64Z" fill="#f5e8e1"/>
          <path d="M0 0v5M16 -1v5M-16 -1v5M30 -2v5M-30 -2v5" stroke="#dfc4bf" stroke-width="1.3"/></g>
        <g transform="translate(0 ${tongueTip})" opacity="${Math.min(1,high*1.8)*(1-out)}">
          <path d="M-33 62 C-30 25 -26 0 0 0 S30 25 33 62Z" fill="url(#${id}tongue)" stroke="#b84958" stroke-width="2"/>
          <path d="M-12 10Q-5 6 2 7" stroke="#ffb4b2" stroke-width="4" fill="none" stroke-linecap="round"/>
        </g>
      </g>
      <g transform="translate(0 ${teethY-6})" opacity="${out}">
        <path d="M-23 2 C-28 45 28 45 23 2 Q0 -8 -23 2Z" fill="url(#${id}tongue)" stroke="#b84958" stroke-width="2"/>
        <path d="M0 4v12" stroke="#c35a65" stroke-width="2" stroke-linecap="round"/>
      </g>
      <g clip-path="url(#${id}inside)">
        <g transform="translate(0 ${teethY})">
          <path d="M-79 -38H79V-15Q44 -4 21 -2Q18 -2 17 -3Q16 0 13 0H3Q1 0 0 -1Q-1 0 -3 0H-13Q-16 0 -17 -3Q-18 -2 -21 -2Q-44 -4 -79 -15Z" fill="url(#${id}teeth)"/>
          <path d="M0 0v-7M17 -3v-6M-17 -3v-6M32 -3v-6M-32 -3v-6" stroke="#e5d9d6" stroke-width="1.2"/>
        </g>
        <path d="M-55 ${bottom+4} Q0 ${bottom-12} 55 ${bottom+4}V${bottom+18}H-55Z" fill="#da715a" opacity="${bite}"/>
      </g>
      <path d="${cavity}" fill="none" stroke="#87362e" stroke-width="${open<3?3.7:2.1}" stroke-linejoin="round" opacity="${1-out}"/>
      <g opacity="${air}" transform="translate(${puffX} ${top+open*.56})" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 -7Q18 -7 30 -17M0 0h45M2 7Q18 7 30 17" stroke="#fff" stroke-width="6"/>
        <path d="M2 -7Q18 -7 30 -17M0 0h45M2 7Q18 7 30 17" stroke="#32b5cd" stroke-width="2.8"/>
      </g>`;
  }
  function html(ipa = '') {
    const id = 'phM'+(++serial);
    const k = norm(ipa), start = (slides[k] || [k])[0];
    return `<svg class="ph-mouth" data-mirror="${id}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 176" width="300" height="176" role="img" aria-label="Mouth position. ${tip(k)}">
      <defs>
        <linearGradient id="${id}bg" x2="1" y2="1"><stop stop-color="#b8f5eb"/><stop offset="1" stop-color="#82d5e1"/></linearGradient>
        <radialGradient id="${id}skin" cx=".48" cy=".22" r=".78"><stop stop-color="#ffd0a1"/><stop offset=".76" stop-color="#ffbc82"/><stop offset=".96" stop-color="#eb915e"/><stop offset="1" stop-color="#df8353"/></radialGradient>
        <radialGradient id="${id}nose" cx=".48" cy=".23" r=".82"><stop stop-color="#ffd6a8"/><stop offset="1" stop-color="#f49861"/></radialGradient>
        <radialGradient id="${id}blush"><stop stop-color="#fa7962" stop-opacity=".83"/><stop offset="1" stop-color="#fa7962" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}lips" x2="0" y2="1"><stop stop-color="#c45840"/><stop offset="1" stop-color="#ee8062"/></linearGradient>
        <linearGradient id="${id}teeth" x2="0" y2="1"><stop stop-color="#e2beb2"/><stop offset=".73" stop-color="#fff9f1"/><stop offset="1" stop-color="#fff"/></linearGradient>
        <linearGradient id="${id}cavity" x2="0" y2="1"><stop stop-color="#442033"/><stop offset="1" stop-color="#a73b46"/></linearGradient>
        <linearGradient id="${id}tongue" x2="0" y2="1"><stop stop-color="#ff9a99"/><stop offset="1" stop-color="#ed6879"/></linearGradient>
      </defs>
      <rect width="300" height="176" rx="18" fill="url(#${id}bg)"/>
      <g fill="#fff" opacity=".72"><path d="M25 104q0 9 9 10q-9 0 -9 10q0 -10 -9 -10q9 -1 9 -10M264 122q0 10 10 11q-10 1 -10 11q0 -10 -10 -11q10 -1 10 -11"/><circle cx="46" cy="139" r="4"/><circle cx="283" cy="117" r="3"/></g>
      <g transform="translate(150 0)">
        <path d="M-114 55Q-141 43 -139 -3H139Q141 43 114 55Z" fill="#f6a76e" stroke="#c37247" stroke-width="2"/>
        <path d="M-128 11Q-132 23 -118 36M128 11Q132 23 118 36" fill="none" stroke="#d77c52" stroke-width="5" stroke-linecap="round"/>
        <path d="M-127 27L-139 -6H139L127 27L109 -3H-109Z" fill="#5e392f"/>
        <path d="M-112 176Q-81 133 0 133T112 176" fill="#158488"/>
        <path d="M-54 176L-58 105H58L54 176Z" fill="#d97b48"/>
        <path d="M-80 148L-58 138L-12 176H-65ZM80 148L58 138L12 176H65Z" fill="#fffef3" stroke="#d8e8df" stroke-width="2"/>
        <g data-face="${start}">${anatomy(id,pose(start))}</g>
      </g>
    </svg>`;
  }

  function animate(el, ipa, ms=750) {
    const root = el?.matches?.('svg.ph-mouth') ? el : el?.querySelector?.('svg.ph-mouth');
    if (!root) return;
    const face = root.querySelector('[data-face]');
    const old = running.get(root);
    if (old) cancelAnimationFrame(old.raf);
    const k = norm(ipa);
    const [first, second] = slides[k] || [k];
    const initial = old?.shape || pose(face.dataset.face);
    const target = pose(first), after = pose(second || first);
    const state = {shape:initial};
    running.set(root, state);
    root.setAttribute('aria-label', 'Mouth position. ' + tip(k));
    const paint = (shape) => {
      state.shape = shape;
      face.innerHTML = anatomy(root.dataset.mirror, shape);
    };
    if (!ms || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      paint(target);
      return;
    }
    const mix = (a,b,p) => {
      const t = Math.max(0,Math.min(1,p));
      const eased = t*t*(3-2*t);
      return a.map((v,i)=> v+(b[i]-v)*eased);
    };
    const stop = ['p','b','d','t','ɡ','k'].includes(k);
    const start = performance.now(), duration = Math.max(ms,150);
    // On repeated taps let the lips release briefly before reshaping.
    const sameStart = k && initial.every((x,i)=>Math.abs(x-target[i])<.1);
    const release = sameStart && mix(initial,pose(''),.75);
    const end = second ? (stop ? .55 : .85) : (sameStart ? .33 : .21);
    let paintedAt = -Infinity, held = false;
    function frame(now) {
      if (!root.isConnected || state !== running.get(root)) return;
      const t = (now-start)/duration;
      if (now-paintedAt>25 || t>=end) {
        if (sameStart && t<.12) paint(mix(initial,release,t/.12));
        else if (sameStart && t<.32) paint(mix(release,target,(t-.12)/.20));
        else if (t<.2) paint(mix(initial,target,t/.2));
        else if (second && t>=.4) paint(mix(target,after,(t-.4)/(stop ? .14 : .44)));
        else if (!held) { paint(target); held=true; }
        paintedAt = now;
      }
      if (t<end) state.raf=requestAnimationFrame(frame);
    }
    state.raf=requestAnimationFrame(frame);
  }
  window.Phmouth = { html, tip, animate };
})();
