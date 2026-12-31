
const alphabet=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const colours=['yellow','red','orange','purple','green','blue'];
const friends=['Misty','Whisper','Flash','Thunder','Tabby'];
const speechLines=[
 ['Wow!'],['Look at me!','Cool.'],['My turn. Look!'],['Misty?'],['What about you, Whisper?','I speak to animals.'],['What’s your name, cat?','I’m Tabby.'],
 ['Wow! How old are you?','Meow.'],['No. Listen to me!'],['How old are you?','I’m four.'],['Cool.']
];
const storyNotes=[
'Thunder lifts a big table with one hand.',
'Flash runs very fast. Watch the cat!',
'Now it is Misty’s turn. Can you see her feet?',
'Misty disappears. Her friends look for her.',
'Whisper has a special skill, too. He can talk to animals.',
'The cat tells Whisper its name.',
'Thunder asks the cat a question. He hears a meow.',
'Whisper asks his friends to listen.',
'Tabby tells Whisper its age. Count to four on your fingers.',
'The friends clap for Whisper. They have a new friend!'
];
const bubbleLines=['Look at me!','My turn. Look!','I’m Tabby.','How old are you?','No. Listen to me!'];
const friendLessons=[
 {page:6,title:'The alphabet',skills:'LSW',icon:'music-2',focus:'Say the letters A to Z, recognise what you hear and write capital letters.',tip:'Play the A–Z chant. Point to each letter as it lights up, then pause and let a partner continue. Ask pupils to trace the first letter of their name.',tasks:[
 {kind:'abc',title:'Say A to Z',icon:'music-2',skill:'LS'},
 {kind:'listen',title:'Hear & find',icon:'headphones',skill:'L',words:['B','D','E','G','I','J','P','Q','V','W','Y','Z'],sub:'letters'},
 {kind:'gaps',title:'Missing letters',icon:'puzzle',skill:'R'},
 {kind:'trace',title:'Trace A–Z',icon:'pencil',skill:'W',words:alphabet}]},
 {page:7,title:'Colours',skills:'LSW',icon:'palette',focus:'Name six colours, colour the hats and say who wears each one.',tip:'Let pupils point to real objects of each colour. Use the four new colour cues to paint the hats. Ask pupils to follow the lines and describe each hat to a partner.',tasks:[
 {kind:'listen',title:'Balloon pop',icon:'headphones',skill:'LS',words:['purple','blue','red','green','yellow','orange'],sub:'balloons'},
 {kind:'hats',title:'Colour the hats',icon:'palette',skill:'L'},
 {kind:'lines',title:'Follow the lines',icon:'puzzle',skill:'LS'},
 {kind:'trace',title:'Trace words',icon:'pencil',skill:'W',words:colours}]},
 {page:8,title:'Meet the Super Friends',skills:'RLSW',icon:'book-open',focus:'Follow six pictures, identify each friend’s special skill and take turns speaking.',tip:'Read the six scenes together. Cover a speech bubble and ask pupils to act it out. Talk about how everyone has something special to share.',tasks:[
 {kind:'story',title:'Read along',icon:'book-open',skill:'RL',first:1,last:6},
 {kind:'quiz',title:'Who can do it?',icon:'circle-help',skill:'R',items:[
 ['Who lifts the table?','Thunder','Flash','Misty',1],['Who runs very fast?','Flash','Whisper','Thunder',2],['Who disappears?','Misty','Tabby','Flash',3],['Who can talk to animals?','Whisper','Thunder','Misty',5],['What is the cat’s name?','Tabby','Flash','Thunder',6],['A new friend joins you. What can you say?','Come and play!','Go away!','No friends!',0]]},
 {kind:'say',title:'Say it back',icon:'mic',skill:'LS',items:[[2,'Look at me!'],[0,'My turn. Look!'],[1,'I speak to animals.'],[1,'What’s your name, cat?'],[4,'I’m Tabby.']]},
 {kind:'trace',title:'Trace names',icon:'pencil',skill:'W',words:friends}]},
 {page:9,title:'How old are you?',skills:'LRSW',icon:'message-circle',focus:'Listen for Tabby’s age, match the right speaker and ask a friend about their name and age.',tip:'For “Who said it?”, use each number once. The age question belongs to Thunder in picture 7. Whisper repeats it in picture 9. Pair pupils to practise the dialogue, then swap roles.',tasks:[
 {kind:'story',title:'Story ending',icon:'book-open',skill:'LR',first:7,last:10},
 {kind:'match',title:'Who said it?',icon:'message-circle',skill:'LR'},
 {kind:'build',title:'Build a sentence',icon:'puzzle',skill:'RW',phrases:['What’s your name?','I’m Tabby.','How old are you?','I’m four years old.','No. Listen to me!']},
 {kind:'say',title:'Talk together',icon:'mic',skill:'LS',items:[[1,'What’s your name?'],[4,'I’m Tabby.'],[3,'How old are you?'],[4,'I’m four.'],[1,'Cool.']]}]}
];
const friendGames=[
 {key:'fish',title:'Fishing fun',sub:'Catch the letter',page:6,skills:'L',detail:'Menangkap ikan',rounds:[['A','H','E'],['C','T','G'],['J','G','K'],['M','N','W'],['S','X','F'],['Z','C','P']].map(o=>['Which letter can you hear?',o[0],...o])},
 {key:'cap',title:'Bottle cap flick',sub:'Find the colour',page:7,skills:'LR',detail:'Menjentik tutup botol',rounds:colours.map((c,i)=>['Which colour can you hear?',c,c,colours[(i+2)%6],colours[(i+4)%6]])},
 {key:'durian',title:'Durian harvest',sub:'Meet the friends',page:8,skills:'R',detail:'Mengutip durian',rounds:friendLessons[2].tasks[1].items.slice(0,5).map(([p,a,b,c])=>[p,p,a,b,c])},
 {key:'slipper',title:'Tuju selipar',sub:'Story challenge',page:9,skills:'LR',detail:'Tuju selipar',rounds:[
 ['What is the cat’s name?','What is the cat’s name?','Tabby','Misty','Ben'],
 ['How old is Tabby?','How old is Tabby?','Four','Six','Two'],
 ['Who first asks Tabby’s age?','Who first asks Tabby’s age?','Thunder','Flash','Misty'],
 ['What does Thunder hear?','What does Thunder hear?','Meow','Woof','Quack'],
 ['Who understands Tabby?','Who understands Tabby?','Whisper','Misty','Flash'],
 ['Finish the question. How ___ are you?','How old are you?','old','name','big']]}
];
const skills={L:['Listening','headphones'],S:['Speaking','mic'],R:['Reading','book-open'],W:['Writing','pencil']};

