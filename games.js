/* My English Buddy — four word games. All art is local vector artwork. */
(() => {
'use strict';
const word = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const items = (n, draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
const instructions = {
  fish:'Tap the fish with the right answer.',
  cap:'Tap a target or drag the cap to aim. Let go to flick!',
  slipper:'Tap a stack or drag the slipper to aim. Let go to throw!',
  durian:'Tap a durian or slide the basket under it. Let go to catch!'
};
const svg=(box,body,cls='',attrs='')=>'<svg class="'+cls+'" viewBox="'+box+'" aria-hidden="true" focusable="false" '+attrs+' xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
const starPath='M12 1.5Q13 1.5 15.5 7.6L22 8.7Q23.3 9 22.3 10.2L17.5 15L18.8 21.1Q19.2 23.1 17.2 22.1L12 19.2L6.2 22.2Q4.5 23 5 21L6.1 15L1.6 10.5Q.1 9 2 8.7L8.5 7.6Q11 1.5 12 1.5Z';
const star=svg('0 0 24 24','<path d="'+starPath+'" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/>','ygStar');
const speaker=svg('0 0 24 24','<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path fill="currentColor" d="M2 9H6L12 4V20L6 15H2Z"/><path d="M16 8Q20 12 16 16M19 4Q26 12 19 20"/></g>');
const check=svg('0 0 24 24','<path d="M4 12l5 5L20 6" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
const again=svg('0 0 24 24','<path d="M4 8A9 9 0 1 1 3.5 15M3 2v7h7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
const cloud=(x,y,s)=>'<path transform="translate('+x+' '+y+') scale('+s+')" fill="#fffef4" opacity=".94" d="M-61 0q-18 0-13-12 5-13 23-11 5-26 30-21 12-32 39-27 29 5 29 37 24-5 30 15 20-2 18 10-1 11-31 9Z"/>';
const palm=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s} ${Math.abs(s)})">
  <path d="M-14 1Q-31-76 16-145L24-141Q-7-78 11 0" fill="#b6793f"/><path d="M7-124Q-22-62-3 0H11Q-6-73 24-141" fill="#edad55"/>
  <g fill="#298855"><path d="M17-141Q-59-179-85-91L-56-107L-51-122L-50-111Z"/><path d="M16-143Q94-174 111-98L73-118L69-131L67-120Z"/></g>
  <g fill="#53ae4c"><path d="M18-142Q-10-209-72-173L-45-165L-27-166L-33-161Z"/><path d="M18-142Q24-207 96-183L66-166L54-169L57-162Z"/><path d="M18-142Q40-210-10-213L-4-172L4-176L2-168Z"/></g>
  <path d="M18-146Q-33-148-39-81L-15-106L-14-116L-10-109Z" fill="#87c64a"/><path d="M18-146Q66-147 66-81L39-108L42-118L34-113Z" fill="#6bc546"/>
  <circle cx="11" cy="-138" r="8" fill="#ae8430"/><circle cx="25" cy="-134" r="8" fill="#e1aa39"/>
</g>`;
const house=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke-linejoin="round">
  <path d="M-43 0v-36h88v36M-18-36V0" fill="none" stroke="#835748" stroke-width="6"/>
  <path d="M-48-22V-71l27-20 69 20v49Z" fill="#ffda86"/><path d="M-20-72h68v50H-20Z" fill="#eda765"/>
  <path d="M-61-60L-26-103H31L61-57H-2L-27-86-50-59Z" fill="#c75745"/>
  <path d="M-27-103H31L61-60H3Z" fill="#ff8050"/><path d="M-38-53h18v26h-18ZM-3-51h14v17H-3Zm28 0h14v17H25Z" fill="#406576"/>
  <path d="M-52-22H52" stroke="#9c6743" stroke-width="7"/><path d="M-43-23L-62 2M-25-23L-44 2M-39-15h-10m-6 8h18" stroke="#986c58" stroke-width="4"/>
</g>`;
const leafPatch=(x,y,s,color)=>`<g transform="translate(${x} ${y}) scale(${s} ${Math.abs(s)})" fill="${color}">
  <path d="M0 0Q-12-46-68-49Q-39 2 0 0M0 0C-53-41-31-110-19-89Q7-47 0 0M0 0C-8-56 47-95 44-73Q34-14 0 0M0 0Q19-41 78-26Q38 6 0 0"/>
</g>`;
function sky(prefix,fish){
  return `<defs><linearGradient id="${prefix}-sky" x2="0" y2="1"><stop stop-color="#70d6ff"/><stop offset="1" stop-color="#f5fcdc"/></linearGradient></defs>
  <path fill="url(#${prefix}-sky)" d="M0 0h960v170H0Z"/>
  <circle fill="#fff8b0" cx="737" cy="56" r="41"/><circle fill="#ffe379" cx="737" cy="56" r="33"/>
  ${cloud(189,64,.72)}${cloud(685,83,.6)}${cloud(832,54,.43)}${cloud(368,41,.41)}
  <path fill="#72cbb0" d="M0 87Q68 33 178 82Q255 18 375 92Q465 39 594 94Q670 52 743 86Q869 35 960 74V156H0Z"/>
  <path fill="#5bb894" d="M0 69Q69 63 177 99Q306 65 361 98Q557 63 617 108Q755 70 854 91Q910 69 960 72V160H0Z"/>
  <path fill="#56ad61" d="M0 80Q9 33 47 61Q72 19 123 82Q169 61 196 103Q234 75 270 103Q314 98 358 119Q410 84 462 118Q553 79 625 116Q679 80 721 103Q753 59 818 90Q879 40 916 64Q951 31 960 53V162H0Z"/>
  ${house(fish?153:778,122,.74)}${house(fish?226:856,124,.56)}
  ${palm(60,122,.64)}${palm(101,118,-.45)}${palm(911,123,-.68)}
  <path fill="#91d64c" d="M0 103Q75 88 186 127Q316 113 439 129Q552 111 716 126Q815 110 960 99V173H0Z"/>`;
}
function river(prefix){
  const bubble=(x,y,s)=>`<g class="ygBubble" style="animation-delay:-${(x%37)/10}s"><circle cx="${x}" cy="${y}" r="${s}" fill="#72f6ff" fill-opacity=".14" stroke="#c9ffff" stroke-width="2"/><circle cx="${x-.26*s}" cy="${y-.4*s}" r="${s*.19}" fill="white"/></g>`;
  return `<defs><linearGradient id="${prefix}-water" x2="0" y2="1"><stop stop-color="#72f3ef"/><stop offset=".52" stop-color="#36cde3"/><stop offset="1" stop-color="#1994ce"/></linearGradient></defs>
    <path d="M0 80Q167 95 324 78T640 79T960 80V500H0Z" fill="url(#${prefix}-water)"/>
    <path d="M0 80Q167 95 324 78T640 79T960 80" fill="none" stroke="#effffe" stroke-width="7"/>
    <path fill="#e8fffb" opacity=".18" d="M121 85h65L60 403H0ZM236 84h33L105 463H82ZM708 85h69L669 422H581ZM822 88h28L774 367H739Z"/>
    <g fill="none" stroke="#fff" stroke-width="5" opacity=".64" stroke-linecap="round"><path d="M63 106h84m54-9h68m400 1h78m62 25h34M384 110h135m-312 10h10m373-14h10"/></g>
    <path d="M0 434Q175 372 302 456T670 430Q787 384 960 436V500H0Z" fill="#1b90bc"/>
    <path d="M0 448Q111 409 222 460T515 473Q611 448 759 458T960 441V500H0Z" fill="#ffd777"/>
    <path d="M0 483Q145 450 223 482T537 485Q789 461 960 487V500H0Z" fill="#ffb961"/>
    ${items(21,i=>'<ellipse cx="'+(i*731%946)+'" cy="'+(457+i*887%42)+'" rx="'+(i%4+3)+'" ry="'+(2+i%3)+'" fill="#e7a454"/>')}
    ${leafPatch(9,461,1.63,'#117e98')}${leafPatch(91,472,.98,'#1ea796')}${leafPatch(22,490,1.2,'#33c785')}${leafPatch(908,453,-1.4,'#188499')}${leafPatch(961,484,-1.5,'#19b38f')}${leafPatch(825,487,-.92,'#35cf8f')}
    <g fill="#f47a66" transform="translate(187 459) rotate(-13) scale(1.5)"><path d="${starPath}"/></g>
    <g transform="translate(756 465) rotate(22) scale(1.1)" fill="#ff944a"><path d="${starPath}"/></g>
    ${[[24,285,12],[41,258,6],[30,230,4],[307,145,6],[325,167,11],[643,354,12],[655,329,6],[630,308,4],[940,292,7],[922,270,11],[906,245,6],[290,410,5],[314,387,11],[488,149,10],[476,130,5],[786,389,9],[803,373,4]].map(b=>bubble(...b)).join('')}
    <g fill="#137498" opacity=".36">${items(6,i=>'<path transform="translate('+(314+i%3*15+i%2*16)+' '+(254+i*11)+') scale('+(.48+i%3*.12)+')" d="M0 0Q24-16 44-2L56-10V10L44 3Q20 18 0 0Z"/>')}</g>
    <g class="ygBoat" transform="translate(414 76)">
      <path d="M75-14Q136-87 190-33" stroke="#6f503a" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M49-6Q48-27 58-34L80-35Q92-23 88-5" fill="#ef6f32"/>
      <path d="M43-35L46-61L58-53Q70-58 79-53L93-61L92-37Q93-18 69-18Q42-19 43-35Z" fill="#ffcd6f" stroke="#ad6933" stroke-width="2.5" stroke-linejoin="round"/>
      <g fill="#342f3c"><circle cx="56" cy="-36" r="3.5"/><circle cx="79" cy="-36" r="3.5"/></g>
      <path d="M63-31Q68-25 73-31" stroke="#713c2a" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <path d="M49-48C50-80 89-78 89-48" fill="#ff8b41"/><path d="M41-48H96" stroke="#db552e" stroke-width="6" stroke-linecap="round"/>
      <circle cx="84" cy="-17" r="7" fill="#ffe0a3"/>
      <path d="M-15-14H147L127 14H14Z" fill="#aa5128"/><path d="M-15-14H147L135 4H5Z" fill="#ed8543"/><path d="M-18-14H150" stroke="#ffe690" stroke-width="8" stroke-linecap="round"/>
      <path d="M-25 14q11-7 24-1t23 0 27 0 26 0 28 0 31 0 21 0" stroke="#eeffff" stroke-width="6" stroke-linecap="round" fill="none"/>
    </g>`;
}
function ground(prefix,type){
  const orchard=type==='durian', sand=type==='cap';
  let a = sand ? '#ffe4a2' : '#c6ee72', b=sand ? '#ffbe69' : '#76ca4b';
  return `<defs><linearGradient id="${prefix}-floor" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
    <path fill="url(#${prefix}-floor)" d="M0 123Q445 154 960 117V500H0Z"/>
    <path d="M0 136Q462 161 960 129" stroke="white" stroke-opacity=".2" stroke-width="10" fill="none"/>
    ${items(34,i=>'<path transform="translate('+(i*131%938+10)+' '+(145+i*61%350)+') scale('+(i%5+4)/9+')" d="'+(sand?'M-12 0H9m4 3h6':'M-10-6L-6-1M-2-9L0-2M7-6L5-1')+'" stroke="'+(sand?'#dfa057':'#58af39')+'" stroke-width="4.5" stroke-linecap="round" opacity=".43"/>')}
    ${orchard
      ? `<path d="M-82 460Q-30 338-17 229Q-4 96-55-51H22L39 82Q67 52 136 33L208 18Q146 43 42 127Q3 321 43 437Z" fill="#8f5436"/>
        <path d="M0 375L7 251L24 229L17 347ZM0 202L13 84L24 142Z" fill="#c98744"/>
        <path d="M879 438Q946 333 925 109L738 10L793 5L932 60L969-13L1000 417Z" fill="#9c6033"/>
        <path d="M911 407Q952 221 915 130Q969 191 934 407Z" fill="#c9894f"/>
        <path d="M-10 38Q196 8 416 45Q490 56 589 17Q699-2 954 32" stroke="#af7444" stroke-width="14" fill="none"/>
        ${items(13,i=>'<circle cx="'+(i*83-12)+'" cy="'+(i%2?-36:-12)+'" r="'+(60+(i*13%35))+'" fill="#267747"/>')}
        ${items(16,i=>'<circle cx="'+(i*68-20)+'" cy="'+(i%2?-14:-39)+'" r="'+(52+i*29%24)+'" fill="'+(i%3?'#46a947':'#68be44')+'"/>')}
        ${items(23,i=>'<path d="M0 0Q10 32 35 16Q18-5 0 0Z" transform="translate('+(i*81%941)+' '+(i*77%38)+') rotate('+(i*97%45)+')" fill="#a4db55" opacity=".68"/>')}
        ${leafPatch(2,456,1.28,'#2d8c49')}${leafPatch(941,442,-1.13,'#389c43')}`
      : `<path d="M105 158L13 409M855 158L947 409M33 435Q480 453 927 435" stroke="#fffef1" stroke-dasharray="16 14" stroke-linecap="round" stroke-width="4" opacity=".66" fill="none"/>
        <path d="M0 3Q138 87 283 0M671 0Q808 87 960 0" fill="none" stroke="#52857f" stroke-width="2.5"/>
        ${items(14,i=>'<path transform="translate('+((i%7)*37+(i<7?19:698))+' '+(42-3*(i%7-3)**2)+') rotate('+((3-i%7)*7)+')" d="M-13 0H13L0 29Z" fill="'+['#f86c59','#ffd756','#309ccf','#fffaf1'][i%4]+'"/>')}`}
    ${leafPatch(31,506,1.15,'#32974b')}${leafPatch(93,503,.67,'#68b634')}${leafPatch(953,501,-1.1,'#32974b')}${leafPatch(879,517,-.84,'#66b939')}
    ${[45,81,877,923].map((x,i)=>'<g transform="translate('+x+' '+(474-i%2*12)+') scale(.77)"><path fill="'+(i%2?'#ff7888':'#fffde7')+'" d="M0-7C-4-28 22-15 8-2C28-2 18 22 4 8C0 29-22 16-9 3C-29 0-15-23 0-7Z"/><circle r="6" fill="#ffbf2a"/></g>').join('')}`;
}
function landscape(prefix,type){
  const fish=type==='fish';
  return svg('0 0 960 500','<g transform="scale(1 '+(fish?'.61':'.88')+')">'+sky(prefix,fish)+'</g>'+(fish?river(prefix):ground(prefix,type)),'ygLandscape','preserveAspectRatio="none"');
}
const schemes = [
  ['#f64c4f','#ac2d45','#ff9756'],
  ['#358df0','#3153b2','#67e0fe'],
  ['#a666e4','#7037ad','#f69dfc']
];
const eyes=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r+2}" fill="#fff"/><circle cx="${x+1}" cy="${y}" r="${r}" fill="#212f51"/><circle cx="${x+r*.42}" cy="${y-r*.3}" r="${r*.36}" fill="#fff"/>`;
function fish(index){
  const [main,dark,light]=[['#ff9133','#d35528','#ffd761'],['#988af2','#6149b8','#edaffc'],['#ff6d92','#c93868','#ffbb99']][index];
  return svg('0 0 170 124',`<g transform="${index===2?'translate(170 0) scale(-1 1)':'translate(0 0)'}" stroke="${dark}" stroke-width="3" stroke-linejoin="round">
    <path fill="${main}" d="M62 33C76 5 110-7 122 23L114 42Z"/><path fill="${light}" d="M48 84Q43 125 84 103L90 91Z"/>
    <g class="ygTail"><path d="M51 62C24 35 1 17 6 48Q17 66 6 85C2 119 39 91 51 62Z" fill="${main}"/><path d="M15 44L39 61M18 86L37 72" stroke="${light}" fill="none" stroke-width="6" stroke-linecap="round"/></g>
    <path fill="${main}" d="M39 64C79 2 151 7 163 61C167 85 105 143 39 64Z"/>
    <path fill="#fff3cd" stroke="none" d="M66 82Q100 108 149 82Q107 128 66 82Z"/>
    <path d="M64 38Q48 65 77 90M93 25Q76 42 87 65" stroke="#fff" opacity=".85" stroke-width="10" fill="none"/>
    <path d="M92 64C59 55 69 96 100 74Z" fill="${light}"/>
    <path d="M95 30Q108 25 121 31" stroke="#fffbe6" stroke-linecap="round" opacity=".72" fill="none" stroke-width="6"/>
    <g stroke="none">${eyes(128,51,11)}<ellipse cx="118" cy="72" rx="9" ry="5" fill="#fd5d73"/></g>
    <path d="M137 69Q145 80 153 66" stroke="#522936" stroke-linecap="round" fill="none" stroke-width="3.8"/>
  </g>`);
}
function spikes(i){
  const cx=70,cy=76,r=53,a=i*Math.PI/10,xy=(a,r)=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r*.93].map(n=>n.toFixed(1)).join(' ');
  return 'L'+xy(a-.15,r-.9)+'L'+xy(a,r+10);
}
function durian(i){
  const main=['#b9d828','#e0d526','#8ad12b'][i], edge=['#578e2a','#9e8323','#3a8b38'][i];
  return svg('0 0 140 138',`<path d="M70 39Q63 13 87 6" stroke="#824822" fill="none" stroke-linecap="round" stroke-width="10"/>
    <path d="M68 20Q40-6 26 9Q41 28 68 20Z" fill="#268949"/><path d="M68 20Q40-6 26 9" stroke="#74bc48" fill="none" stroke-width="3.2"/>
    <path d="M121 75${items(20,spikes)}Z" fill="${main}" stroke="${edge}" stroke-width="3.3" stroke-linejoin="round"/>
    <path d="M18 73Q41 130 105 94Q122 85 123 72Q124 119 74 123Q24 123 18 73Z" fill="${edge}" opacity=".44"/>
    <path fill="#fff780" d="M27 61Q30 37 67 33Q53 47 27 61Z"/>
    ${items(20,k=>'<path d="M-6 6L0-4L6 6Z" fill="'+(k%4?'#548b1e':'#fbf19b')+'" opacity="'+(k%4?'.44':'.9')+'" transform="rotate('+(k*18)+' 70 76) translate(70 '+(k%2?33:38)+')"/>')}
    <ellipse fill="#fff586" opacity=".49" cx="70" cy="76" rx="35" ry="27"/>
    ${eyes(51,72,6)}${eyes(89,72,6)}
    <g fill="#fa9657"><ellipse cx="47" cy="85" rx="6.5" ry="4"/><ellipse cx="93" cy="85" rx="6.5" ry="4"/></g>
    <path d="M62 82Q70 95 78 82" stroke="#4b4a2b" stroke-width="4" fill="none" stroke-linecap="round"/>`);
}
function capGoal(i,label){
  const shades={red:['#fa4448','#bc2531','#ff7777'],orange:['#ff8a17','#c85b0f','#ffad50'],yellow:['#ffcf19','#cc8c07','#ffdf65'],green:['#44b851','#158145','#76d86a'],blue:['#2889fa','#175dbf','#6abaff'],purple:['#a05cdc','#7030a8','#cb96f8']};
  const [main,dark,light]=shades[label]||schemes[i];
  return svg('0 0 170 128',`<ellipse cx="85" cy="75" rx="79" ry="51" fill="#b2753c" opacity=".25"/>
    <ellipse cx="85" cy="68" rx="78" ry="51" fill="${dark}"/>
    <ellipse cx="85" cy="60" rx="78" ry="51" fill="${main}" stroke="white" stroke-width="4"/>
    <ellipse cx="85" cy="60" rx="56" ry="36" fill="#fffeef"/><ellipse cx="85" cy="60" rx="36" ry="24" fill="${main}"/>
    <ellipse cx="85" cy="60" rx="28" ry="18" fill="${light}"/>
    <g transform="translate(63 44) scale(1.85 1.3)" fill="#fff"><path d="${starPath}"/></g>`);
}
function slipper(i) {
  const [main,dark,light]=schemes[i];
  return `<path d="M-20 27C-22 9-31-9-26-32C-21-61 25-60 27-32C31-13 20 10 21 28Q21 53 1 53Q-20 53-20 27Z" fill="${dark}" stroke="${dark}" stroke-width="4"/>
    <path d="M-20 22C-22 4-31-14-26-37C-21-62 25-63 27-37C31-18 20 5 21 23Q21 47 1 47Q-20 47-20 22Z" fill="${main}" stroke="${dark}" stroke-width="3"/>
    <path d="M-12 32Q-16 29-19 1M-18-34Q-17-47-5-47" fill="none" stroke="${light}" stroke-linecap="round" stroke-width="5"/>
    <g transform="translate(-9 13) scale(.84)" fill="${light}"><path d="${starPath}"/></g>
    <path d="M-22 5Q-25-18 0-23Q25-17 23 4" stroke="${dark}" fill="none" stroke-width="12" stroke-linecap="round"/>
    <path d="M-22 1Q-26-20 0-29Q25-20 23 1" stroke="white" fill="none" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="0" cy="-28" r="5" fill="#ffce41"/>`;
}
function stack(i){
  return svg('0 0 170 128',`<ellipse cx="85" cy="110" rx="76" ry="15" fill="#467126" opacity=".35"/>
    <g class="ygSole"><g transform="translate(85 59) scale(.87)">${slipper((i+1)%3)}</g></g>
    <g class="ygSole"><g transform="translate(57 62) rotate(27)">${slipper(i)}</g></g>
    <g class="ygSole"><g transform="translate(113 62) rotate(-27)">${slipper(i)}</g></g>`);
}
const cap = svg('0 0 120 110',`<ellipse cx="60" cy="65" rx="53" ry="39" fill="#a1571c"/>
  ${items(21,i=>'<rect x="'+(54+49*Math.cos(i*2*Math.PI/21)).toFixed(2)+'" y="'+(40+34*Math.sin(i*2*Math.PI/21)).toFixed(2)+'" width="12" height="27" rx="5" fill="#ffb327" stroke="#b86217" stroke-width="2"/>')}
  <ellipse cx="60" cy="48" rx="53" ry="39" fill="#ffbe25" stroke="#b66216" stroke-width="3.5"/>
  <ellipse cx="60" cy="48" rx="45" ry="32" fill="#0c9c8e" stroke="#fff8b0" stroke-width="5"/>
  <g transform="translate(29 22) scale(2.6 2)" fill="#ffdf48" stroke="#fff4a3"><path d="${starPath}"/></g>`);
const basket=svg('0 0 175 108',`<ellipse cx="87" cy="97" rx="71" ry="10" fill="#487326" opacity=".34"/>
  <path d="M29 27Q85-19 146 27" stroke="#8f4f22" stroke-width="8" fill="none"/>
  <path d="M12 26L31 90Q85 110 143 90L163 26Z" fill="#e9943a" stroke="#914a1e" stroke-width="4"/>
  <ellipse cx="87" cy="27" rx="76" ry="17" fill="#965326" stroke="#ffde76" stroke-width="8"/>
  <path d="M26 54Q87 78 152 54M32 74Q87 98 142 74" fill="none" stroke="#aa5c1a" stroke-width="4"/>
  ${items(7,i=>'<path d="M'+(30+i*19)+' '+(41+8*Math.sin(Math.PI*i/6))+'l'+(12-i*4)+' 43" stroke="#ffd97a" stroke-width="9" stroke-linecap="round"/>')}
  <g transform="translate(66 47) scale(1.75)" fill="#fff6a1" stroke="#b6641d" stroke-width="1.7"><path d="${starPath}"/></g>`);
const shot={cap,slipper:svg('0 0 100 128','<g transform="translate(50 65) rotate(14)">'+slipper(0)+'</g>'),durian:basket};
const artwork={fish,durian,cap:capGoal,slipper:stack};
/* Interaction */
let serial=0;
window.mountGame=(host,type,rounds,api)=>{
  if(!host || !instructions[type] || !rounds?.length)throw new Error('A game needs a host, a known activity and at least one round.');
  const prefix='ygScene'+(++serial);
  const fishing=type==='fish', picking=type==='durian', throwing=type==='slipper';
  const reduced=!!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  let index=0, locked=false, closed=false, drag=null, timer=0, frame=0, goals=[];
  const root=document.createElement('section');
  root.className='ygGame yg-'+type;
  root.setAttribute('aria-label',({cap:'Bottle cap flick',durian:'Durian harvest',slipper:'Slipper toss',fish:'Fishing'})[type]);
  root.innerHTML=`
    <div class="ygHeader">
      <button type="button" class="ygListen" aria-label="Listen again">${speaker}<span>Listen</span></button>
      <div class="ygQuestion" aria-live="polite" aria-atomic="true"></div>
      <div class="ygScore"></div>
    </div>
    <div class="ygStage" role="group" aria-label="${instructions[type]}">
      ${landscape(prefix,type)}
      <div class="ygAnswers"></div>
      ${svg('0 0 100 100','<path class="ygPathShadow"/><path class="ygPath"/><g class="ygHook"><path d="M0 0V10C0 23-15 19-11 8L-7 12" fill="none" stroke="#34415d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cy="-7" r="8" fill="white" stroke="#335575" stroke-width="1.8"/><path d="M-7-8A7 7 0 0 1 7-8Z" fill="#fa514c"/></g>','ygRoute','preserveAspectRatio="none"')}
      ${fishing?'':'<div class="ygHome"></div><div class="ygActor" aria-hidden="true">'+shot[type]+'</div>'}
      <div class="ygBurst" aria-hidden="true"></div>
    </div>
    <div class="ygHint" role="status" aria-atomic="true"></div>`;
  host.replaceChildren(root);
  const find=cls=>root.querySelector('.yg'+cls);
  const stage=find('Stage'), listen=find('Listen'), question=find('Question'), score=find('Score');
  const answers=find('Answers'), hint=find('Hint'), actor=find('Actor'), burst=find('Burst');
  const route=find('Route'), shadow=find('PathShadow'), path=find('Path'), hook=find('Hook');
  const ctrl=new AbortController();
  const on=(el,name,fn)=>el.addEventListener(name,fn,{signal:ctrl.signal});
  const after=(ms,fn)=>{clearTimeout(timer);timer=setTimeout(()=>{if(!closed)fn();},ms);};
  const animate=(duration,step,done)=>{
    if(closed)return;
    if(reduced){step(1);done();return;}
    const start=performance.now();
    function tick(t){
      if(closed)return;
      const progress=Math.min(1,Math.max(0,(t-start)/duration));
      step(progress);
      if(progress<1) frame=requestAnimationFrame(tick);
      else done();
    }
    frame=requestAnimationFrame(tick);
  };
  function play(){
    if(closed||!rounds[index])return;
    const r=rounds[index]; api.speak(r.say||r.prompt);
  }
  function progress(done){
    score.setAttribute('aria-label','Round '+(index+1)+' of '+rounds.length+'. '+done+(done===1?' star.':' stars.'));
    score.innerHTML='<span aria-hidden="true">'+(index+1)+' / '+rounds.length+'</span><span class="ygStars" aria-hidden="true">'+(rounds.length<=6?items(rounds.length,i=>'<span class="'+(i<done?'ygGold':'')+'">'+star+'</span>'):'<span class="ygGold">'+star+'</span>'+done)+'</span>';
  }
  function reset(){
    if(actor)actor.style.transform='';
    if(actor)actor.style.opacity='';
    root.classList.remove('ygLocked','ygWon','ygMiss','ygDragging');
    goals.forEach(el=>{
      el.classList.remove('ygHit','ygWrong','ygAimed');
      el.querySelector('.ygArt').style.transform='';
      el.removeAttribute('aria-disabled');
    });
    burst.replaceChildren();
    route.style.opacity='0';
    locked=false;
  }
  function showRound(keyboard=false){
    reset();
    const r=rounds[index];
    const long=Math.max(...r.options.map(opt=>String(opt).length));
    root.classList.toggle('ygLong',long>10);
    question.textContent=r.prompt;
    progress(index);
    hint.textContent=instructions[type];
    answers.innerHTML=r.options.map((label,i)=>{
      const k=(index+i)%3;
      const y=fishing?[44,59,46][k]:picking?[34,46,38][k]:[45,40,45][i];
      return '<button type="button" class="ygGoal" style="--x:'+(18+32*i)+'%;--y:'+y+'%;--delay:-'+(k*2.1)+'s"><span class="ygArt">'+artwork[type](i,label)+'</span><span class="ygLabel">'+word(label)+'</span></button>';
    }).join('');
    goals=Array.from(answers.children);
    if(keyboard)goals[0].focus({preventScroll:true});
    play();
  }
  function middle(el){
    const b=el.getBoundingClientRect();
    return {x:b.left+b.width/2,y:b.top+b.height/2,w:b.width,h:b.height};
  }
  function move(x,y,s=1,deg=0){
    return 'translate('+x+'px,'+y+'px) rotate('+deg+'deg) scale('+s+')';
  }
  function drawRoute(start,end,curve=0){
    const b=stage.getBoundingClientRect();
    route.setAttribute('viewBox','0 0 '+b.width+' '+b.height);
    route.style.opacity='1';
    const x=end.x-b.left,y=end.y-b.top;
    const d='M'+(start.x-b.left)+' '+(start.y-b.top)+' Q'+((start.x+end.x)/2-b.left)+' '+((start.y+end.y)/2-b.top-curve)+' '+x+' '+y;
    path.setAttribute('d',d);
    shadow.setAttribute('d',d);
    if(fishing)hook.setAttribute('transform','translate('+x+' '+y+')');
  }
  function celebrate(position){
    const b=stage.getBoundingClientRect();
    burst.style.left=(position.x-b.left)+'px';
    burst.style.top=(position.y-b.top)+'px';
    const radius=Math.min(b.width*.155,104);
    burst.innerHTML=items(15,i=>{
      const angle=i*2*Math.PI/15, distance=radius*(i%2?.79:1.1);
      return '<span style="--tx:'+Math.round(distance*Math.cos(angle))+'px;--ty:'+Math.round(distance*Math.sin(angle))+'px;color:'+['#fff555','#ff8140','#ffffea','#f94c85','#6cead4'][i%5]+'">'+star+'</span>';
    });
  }
  function choose(i,keyboard=false){
    if(closed||locked||!goals[i])return;
    const basketOffset=(picking && drag) ? middle(actor).x-drag.start.x : 0;
    locked=true;drag=null;
    if(actor && !picking)actor.style.transform='';
    route.style.opacity='0';
    root.classList.remove('ygDragging');
    root.classList.add('ygLocked');
    goals.forEach(el=>{el.classList.remove('ygAimed');el.setAttribute('aria-disabled','true');});
    const goal=goals[i], picture=goal.querySelector('.ygArt');
    const hit=rounds[index].options[i]===rounds[index].answer;
    const board=stage.getBoundingClientRect(), point=middle(picture);
    const start=actor?middle(actor):{x:board.left+board.width*604/960,y:board.top+board.height*43/500};
    start.x-=basketOffset;
    const dx=point.x-start.x, dy=point.y-start.y;
    api.fx('tap');
    const arrival=()=>{
      if(closed)return;
      root.classList.add(hit?'ygWon':'ygMiss');
      goal.classList.add(hit?'ygHit':'ygWrong');
      api.fx(hit?'yes':'no');
      if(hit){
        progress(index+1);
        celebrate(picking?{x:point.x,y:start.y-start.h*.34}:point);
        const praise=[fishing||picking?'Great catch!':'Right on target!','Well done!','You got it!'];
        hint.innerHTML=check+'<span>'+praise[index%3]+' '+word(rounds[index].answer)+'</span>';
      } else hint.innerHTML=again+'<span>Try again. Tap Listen for a clue.</span>';
    };
    const end=()=>{
      if(!hit){
        after(reduced?450:170,reset);
        return;
      }
      after(reduced?940:520,()=>{
        if(index+1===rounds.length){api.finish();return;}
        index++;
        showRound(keyboard);
      });
    };
    if(fishing){
      const line=t=>drawRoute(start,{x:start.x+dx*t,y:start.y+(dy-point.h*.17)*t});
      animate(315,p=>line(p),()=>{
        arrival();
        animate(560,p=>{
          const q=p*(2-p);
          line(1-q);
          if(hit)picture.style.transform=move(-dx*q,(-dy+point.h*.12)*q,1-.75*q,(i===2?-1:1)*q*-26);
        },()=>{route.style.opacity='0';end();});
      });
    }else if(picking){
      animate(215,p=>{actor.style.transform=move(basketOffset+(dx-basketOffset)*p*(2-p),0);},()=>{
        const toY=-dy-start.h*.29;
        animate(320,p=>{picture.style.transform=move(0,toY*p*p,1-.42*p,18*p);},()=>{
          arrival();
          animate(365,p=>{
            const q=1-(1-p)*(1-p);
            actor.style.transform=move(dx*(hit?1:1-q),Math.sin(p*Math.PI)*6,1,Math.sin(2*p*Math.PI)*3);
            if(!hit)picture.style.transform=move(0,toY*(1-q),.58+.42*q,18*(1-q));
          },end);
        });
      });
    }else{
      const fly=q=>{
        const arc=throwing?Math.sin(q*Math.PI)*board.height*.25:0;
        actor.style.transform=move(dx*q,dy*q-arc,1-.31*q+Math.sin(q*Math.PI)*(throwing?.35:.04),q*(throwing?540:720));
      };
      animate(throwing?435:355,p=>fly(throwing?p:p*(2-p)),()=>{
        arrival();
        animate(420,p=>{
          if(hit){
            if(throwing){
              actor.style.transform=move(dx+(i===0?1:-1)*point.w*.22*p,dy+point.h*(.17*p-.36*Math.sin(p*Math.PI)),.69,540+p*95);
            }else actor.style.transform=move(dx,dy,.69+.075*Math.sin(p*Math.PI),720+p*65);
          } else fly((1-p)*(1-p));
        },end);
      });
    }
  }
  function aim(e){
    if(!drag||e.pointerId!==drag.id||locked)return;
    const start=drag.start;
    const x=e.clientX-drag.px, y=e.clientY-drag.py;
    if(!drag.moved&&Math.hypot(x,y)<5)return;
    drag.moved=true;
    const b=stage.getBoundingClientRect();
    // Drag towards a target or pull back and release like a slingshot.
    const aimX=picking?start.x+x:y>5?start.x-x*2.2:start.x+x*(Math.abs(y)<b.height*.17?1.55:1);
    const targets=goals.map(el=>middle(el.querySelector('.ygArt')));
    drag.lane=targets.reduce((k,t,i)=>Math.abs(aimX-t.x)<Math.abs(aimX-targets[k].x)?i:k,0);
    goals.forEach((el,i)=>el.classList.toggle('ygAimed',drag.lane===i));
    const end=targets[drag.lane];
    if(picking){
      actor.style.transform=move(Math.min(b.right-start.w/2,Math.max(b.left+start.w/2,aimX))-start.x,0);
    }else{
      actor.style.transform=move(x*.06,Math.min(y*.08,10),1.06,Math.atan2(end.x-start.x,start.y-end.y)*32);
      drawRoute(start,end,throwing?b.height*.43:0);
    }
  }
  function cancel(){
    if(!drag)return;
    drag=null;
    root.classList.remove('ygDragging');
    route.style.opacity='0';
    actor.style.transform='';
    goals.forEach(el=>el.classList.remove('ygAimed'));
  }
  if(actor){
    on(actor,'pointerdown',e=>{
      if(locked||drag||!e.isPrimary||e.button!==0)return;
      e.preventDefault();
      actor.setPointerCapture(e.pointerId);
      drag={id:e.pointerId,start:middle(actor),px:e.clientX,py:e.clientY,lane:1,moved:false};
      root.classList.add('ygDragging');
    });
    on(actor,'pointermove',aim);
    on(actor,'pointerup',e=>{
      if(drag?.id!==e.pointerId)return;
      aim(e);
      if(drag.moved)choose(drag.lane);
      else cancel();
    });
    on(actor,'pointercancel',cancel);
    on(actor,'lostpointercapture',cancel);
  }
  on(listen,'click',play);
  on(answers,'click',e=>{
    if(drag)return;
    const i=goals.indexOf(e.target.closest('.ygGoal'));
    if(i>=0)choose(i,e.detail===0);
  });
  on(answers,'keydown',e=>{
    if(locked||drag)return;
    const i=goals.indexOf(e.target);
    if(i<0)return;
    if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault();
      goals[(i+(['ArrowLeft','ArrowUp'].includes(e.key)?2:1))%3].focus();
    }
  });
  showRound();
  return ()=>{
    closed=true;ctrl.abort();
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    root.remove();
  };
};
})();
