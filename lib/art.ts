// Night shift artwork: our own constant SVG strings, drawn by components/art/Art.tsx. Each room is 480 x 230, floor line at y=200. L = lamp colour, C = cream.
const L='#ffd27a',C='#fff1df',R='#ff6b57',K='#2a1520';
const rc=(x:number,y:number,w:number,h:number,f:string,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const cr=(x:number,y:number,r:number,f:string,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const ph=(d:string,f:string,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const ln=(d:string,s:string,w:number,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const rep=(n:number,f:(i:number)=>string)=>Array.from({length:n},(_,i)=>f(i)).join('');
const badge=(x:number,y:number,bad=0)=>rc(x,y,34,46,C,4)+rc(x+12,y-5,10,8,'#c99a5b',2)+cr(x+17,y+16,8,bad?R:'#5f8f7a')+rc(x+7,y+29,20,4,'#c9a98f',2)+rc(x+7,y+36,13,4,'#c9a98f',2);
const lamp=(x:number)=>`<g class="lit">${ph(`M${x-20} 34L${x-92} 200H${x+92}L${x+20} 34Z`,L,'opacity=".13"')}</g>`+ln(`M${x} 0V20`,K,3)+ph(`M${x-24} 36Q${x-22} 18 ${x} 18Q${x+22} 18 ${x+24} 36Z`,K)+`<ellipse class="lit" cx="${x}" cy="36" rx="17" ry="5" fill="${L}"/>`;
const shell=(wall:string,floor:string,body:string,lx=240)=>rc(0,0,480,230,wall)+rc(0,0,480,12,floor,0,'opacity=".6"')+lamp(lx)+body+rc(0,200,480,30,floor)+rc(0,200,480,4,C,0,'opacity=".18"');
type Room=[wall:string,floor:string,drawing:()=>string];
export type RoomKey='audit'|'regulatory'|'anomaly'|'quality'|'mes'|'loan';
export type ExtraKey='library'|'store'|'desk'|'vacant';
export const ROOMS:Record<RoomKey,Room>={
audit:['#1f6350','#123c31',()=>
  rc(20,64,122,84,'#174c3d',4)+badge(32,82)+badge(68,82,1)+badge(104,82)
 +rc(176,108,16,92,'#c8d2c4',3)+rc(286,108,16,92,'#c8d2c4',3)+cr(184,102,7,R,'class="lit"')+cr(294,102,7,'#7fe0a4','class="lit"')
 +ln('M192 136H236M286 136H244M192 160H236M286 160H244',C,7)
 +rc(352,142,104,10,'#8c5a3c',2)+rc(360,152,8,48,'#6d432c')+rc(440,152,8,48,'#6d432c')+rc(372,92,66,46,K,4)+rc(377,97,56,36,'#8fe3c0',2,'class="lit"')+ln('M384 124L396 112L406 119L424 103','#1f6350',4,'class="lit"')+rc(400,138,10,5,K)],
regulatory:['#7a2f5c','#4a1b38',()=>
  rc(24,58,96,142,'#5c2246',4)+rep(3,i=>rc(32,68+i*44,80,36,'#6d2a52',2)+rep(6,j=>rc(37+j*12,74+i*44+(j%3)*2,8,30-(j%3)*2,['#f3a9d6','#ffc46b','#fff1df','#93caff','#ff8f6b','#84e3d3'][(j+i*2)%6],1)))
 +rc(236,84,8,104,'#ffc46b',2)+rc(206,186,68,14,'#d9983f',3)+ln('M170 98L310 84','#ffc46b',7)+cr(240,90,8,C)
 +ln('M170 98L148 142M170 98L192 142M310 84L288 128M310 84L332 128',C,2)+ph('M142 142H198Q194 164 170 164Q146 164 142 142Z','#ffc46b')+ph('M282 128H338Q334 150 310 150Q286 150 282 128Z','#ffc46b')
 +rc(154,122,32,20,C,2)+rc(299,112,22,16,R,2)
 +rc(366,86,92,114,'#b98a9f',6)+cr(412,143,34,'#8e6278')+cr(412,143,24,'#c9a3b5')+ln('M412 143V124M412 143L428 153M412 143L396 153','#5c2246',5)+cr(412,143,6,'#5c2246')+rc(374,194,14,8,K)+rc(436,194,14,8,K)],
anomaly:['#22579a','#143560',()=>
  rc(46,54,250,116,'#122c50',6)+rep(40,i=>cr(66+(i%10)*23.4,74+Math.floor(i/10)*25,i===26?11:[4,5,6,5][i%4],i===26?R:'#93caff',i===26?'class="lit"':'opacity=".75"'))
 +rc(162,170,18,18,K)+rc(132,186,78,14,K,3)+rc(330,148,126,10,'#8c5a3c',2)+rc(338,158,8,42,'#6d432c')+rc(440,158,8,42,'#6d432c')
 +ph('M352 92H384V148H377L372 144L367 148L362 144L357 148H352Z',C)+rep(4,i=>rc(358,100+i*9,[20,14,18,10][i],4,'#b9a39a',2))
 +cr(424,116,18,'#cfe6ff','opacity=".9"')+cr(424,116,18,'none','stroke="#ffc46b" stroke-width="6"')+ln('M411 129L396 146','#ffc46b',8)],
quality:['#17707a','#0d4249',()=>
  rc(24,150,432,16,'#0a3238',8)+rep(12,i=>cr(40+i*36,158,6,'#5aa3ab'))+rc(44,166,10,34,'#0a3238')+rc(426,166,10,34,'#0a3238')
 +([[40,124,-14,'#84e3d3'],[84,122,18,R],[126,125,-8,'#84e3d3']] as [number,number,number,string][]).map(q=>rc(q[0],q[1],24,24,q[3],2,`transform="rotate(${q[2]} ${q[0]+12} ${q[1]+12})"`)).join('')
 +rc(176,72,124,80,'#0a4a52',8)+rc(190,86,56,36,'#ffc46b',4,'class="lit"')+ln('M200 104L210 113L232 94','#0a4a52',6,'class="lit"')+cr(272,96,8,R)+cr(272,120,8,'#7fe0a4','class="lit"')+ph('M212 72L198 42H278L264 72Z','#0d5b64')
 +rep(4,i=>rc(324+i*32,126,24,24,'#84e3d3',2))+ph('M196 172H250L244 200H202Z',K)+rc(214,162,18,18,R,2,'transform="rotate(24 223 171)"')],
mes:['#a4651d','#613a0e',()=>
  rep(6,i=>rc(26+i*74,66,58,40,'#7f4c13',3)+rc(32+i*74,72,46,8,i===3?'#7fe0a4':'#c98b3d',2,i===3?'class="lit"':'')+rc(32+i*74,86,30,5,'#c98b3d',2))
 +rc(20,164,440,14,K,7)+rep(13,i=>cr(36+i*34,171,5,'#a07a63'))+rc(48,178,10,22,K)+rc(420,178,10,22,K)
 +[78,248,392].map((x,i)=>cr(x,142,22,K)+cr(x,142,13,i===1?'#ffc46b':'#d8c3ad')+cr(x,142,4,K)+rep(5,j=>cr(x+8.5*Math.cos(j*1.257),142+8.5*Math.sin(j*1.257),1.8,K))).join('')
 +rc(306,118,26,46,'#e0562f',3)+ln('M319 120L300 84L262 98',"#e0562f",13)+cr(300,84,9,C)+cr(319,120,8,C)+ln('M262 98V116','#d8c3ad',9)],
loan:['#5646a3','#332869',()=>
  rc(34,52,244,122,'#2c2258',6)+ln('M52 84H260','#fff1df',3,'opacity=".45" stroke-dasharray="1 8"')+'<g class="answer">'+ln('M52 84H154L172 100H190L208 140H258','#c3b2ff',7)+cr(208,140,9,R,'class="lit"')+ln('M208 60V166',L,2,'class="lit" stroke-dasharray="6 6"')+'</g>'
 +rc(318,148,138,10,'#8c5a3c',2)+rc(326,158,8,42,'#6d432c')+rc(440,158,8,42,'#6d432c')+rc(330,96,50,52,C,4)+rc(330,96,50,14,R,4)+rep(6,i=>rc(337+(i%3)*13,117+Math.floor(i/3)*14,9,9,i===2?'#8f7ae0':'#dcc7b8',2))
 +rep(4,i=>`<ellipse cx="418" cy="${143-i*9}" rx="21" ry="7" fill="${i%2?'#ffc46b':'#d9983f'}"/>`)]};
// Rooms for the other pages: library (Research), store (Skills), desk (Resume), vacant (404).
const key=(x:number,y:number,c:string)=>cr(x,y,6,'none',`stroke="${c}" stroke-width="4"`)+ln(`M${x} ${y+7}V${y+24}M${x} ${y+17}H${x+6}M${x} ${y+23}H${x+6}`,c,3.5);
export const EXTRA:Record<ExtraKey,Room>={
library:['#7d4a2a','#4a2a17',()=>
  rc(262,40,196,160,'#5b331c',4)+rep(3,i=>rc(270,48+i*50,180,42,'#6d4024',2)+rep(13,j=>rc(275+j*13.300,53+i*50+(j*5+i*3)%4*3,10.500,37-(j*5+i*3)%4*3,['#8f3a37','#ffc46b','#17707a','#fff1df','#22579a','#7a2f5c','#d9983f'][(j*3+i*2)%7],1)))
 +rc(34,148,190,10,K,2)+rc(48,158,9,42,K)+rc(201,158,9,42,K)
 +ph('M62 148V134Q82 126 102 135Q122 126 142 134V148Q122 141 102 148Q82 141 62 148Z',C)+ln('M102 135V147',"#c9a98f",2.500)+ln('M70 138Q84 133 95 138M109 138Q122 133 134 138','#c9a98f',2)
 +rc(162,142,44,6,'#8c5a3c',2)+rc(166,118,34,16,'#b9774f',3,'transform="rotate(-24 183 126)"')+ln('M186 129L212 141','#b9774f',5)],
store:['#5a4a63','#352a3d',()=>
  rc(24,46,190,104,'#c98b3d',4)+rep(5,i=>rep(9,j=>cr(38+j*20.300,58+i*20,1.800,'#8c5a24')))
 +ln('M50 68V112',R,8)+ln('M50 112V132','#d8c3ad',5)+ln('M88 76V134',"#8c3a2c",8)+rc(70,60,36,16,'#d8c3ad',3)
 +ln('M134 84V122','#d8c3ad',10)+cr(134,74,13,'#d8c3ad')+cr(134,68,6,'#c98b3d')+rc(131,58,6,10,'#c98b3d')+cr(134,126,9,'#d8c3ad')+cr(134,126,4,'#c98b3d')
 +ph('M164 130L170 64H186L192 130Z','#ffc46b')+ln('M168 112H178M169 98H176M170 84H179','#8c5a24',2.500)
 +rc(250,96,206,8,K,2)+rc(250,150,206,8,K,2)+rc(256,96,8,104,K)+rc(442,96,8,104,K)
 +rc(272,66,44,30,'#17707a',2)+rc(324,72,36,24,'#8f3a37',2)+rc(368,60,40,36,'#22579a',2)+rc(414,76,26,20,'#ffc46b',2)+[[280,76,20],[330,80,16],[376,72,22]].map(q=>rc(q[0],q[1],q[2],9,C,1)).join('')
 +rc(272,120,54,30,'#a4651d',2)+rc(334,114,40,36,'#5646a3',2)+rc(382,124,52,26,'#1f6350',2)+[[280,130,22],[340,126,18],[390,132,22]].map(q=>rc(q[0],q[1],q[2],9,C,1)).join('')
 +rc(288,172,72,28,R,4)+ln('M308 172V162H340V172',K,5)+rc(318,180,12,8,'#ffc46b',1)],
desk:['#6b2f45','#3f1b2a',()=>
  rc(36,54,150,72,'#4b2130',4)+rep(6,i=>key(56+(i%6)*22,72,i%2?'#d8c3ad':'#ffc46b'))+rep(6,i=>rc(49+i*22,106,14,8,C,1))
 +cr(256,82,26,C)+cr(256,82,21,'#4b2130')+ln('M256 82V68M256 82L266 88',C,4)
 +rc(200,142,250,12,K,3)+rc(210,154,230,46,'#8f3a37')+rep(5,i=>rc(220+i*44,162,34,38,'#6f2b2d',2))
 +rc(300,100,62,42,C,2,'transform="rotate(-3 331 121)"')+ln('M310 112H334M310 121H352M310 130H346','#b9a39a',3,'transform="rotate(-3 331 121)"')
 +ph('M392 142Q392 124 408 124Q424 124 424 142Z','#ffc46b')+cr(408,121,4,'#ffc46b')+rc(232,132,44,10,'#17707a',2)+rc(236,124,38,8,'#d9983f',2)],
vacant:['#4b2436','#2a1520',()=>
  ln('M0 12Q34 18 40 60M0 52Q26 46 40 60M0 90Q30 66 40 60M40 60L78 12M20 14Q22 40 0 72M52 12Q50 44 24 66','#6d3d52',2)
 +ln('M330 200L352 60M392 200L370 60M349 80H373M345 106H377M341 132H381M337 158H385','#8c5a3c',6)
 +ph('M420 168H458L452 200H426Z','#6f2b2d')+ln('M420 168Q439 146 458 168','#d8c3ad',3)]};
const LAMP:Record<RoomKey|ExtraKey,number>={audit:240,regulatory:240,anomaly:340,quality:120,mes:140,loan:390,library:102,store:232,desk:330,vacant:240};
// room(k): with the dark cover, for the building. room(k,false): lit. room(k,false,x): lit, with the inspector standing at x.
export const room=(k:RoomKey|ExtraKey,dark=true,x?:number)=>{const[a,b,f]={...ROOMS,...EXTRA}[k];return `<svg viewBox="0 0 480 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${shell(a,b,f(),LAMP[k])}${dark?'<rect class="dark" width="480" height="230" fill="#23111d"/>':''}${x?INSPECTOR.replace('<svg ',`<svg x="${x}" y="122" width="47" height="78" `):''}</svg>`};
// Where he stands on each case study page, and on the 404 page.
export const STAND:Record<RoomKey|'vacant',number>={audit:304,regulatory:118,anomaly:288,quality:292,mes:140,loan:276,vacant:216};
// The night inspector, 60 x 100, feet at y=100.
export const INSPECTOR=`<svg viewBox="0 0 60 100" aria-hidden="true">${'<g class="leg a">'+rc(19,64,9,32,'#3d5a86',3)+rc(16,93,14,7,'#8c5a3c',3)+'</g><g class="leg b">'+rc(32,64,9,32,'#3d5a86',3)+rc(30,93,14,7,'#8c5a3c',3)+'</g>'+rc(14,36,32,36,C,9)+ph('M30 38L34 44L31 62H29L26 44Z',R)+rc(8,40,9,24,C,4)+ln('M44 44L54 54',C,8)+rc(50,49,10,8,'#ffc46b',2)+cr(30,22,14,'#b9774f')+ph('M15 19Q15 5 30 5Q45 5 45 19Z','#4a6fa5')+rc(12,17,36,4,'#c8d6ea',2)+cr(25,24,1.8,K)+cr(35,24,1.8,K)+ln('M26 30Q30 33 34 30',K,2)}</svg>`;
export const MOON=`<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M22 3A28 28 0 1 0 57 38A24 24 0 0 1 22 3Z" fill="#ffe3b0"/></svg>`;
// Skyline: far towers, near towers, cable bridge, stars.
export const SKY=`<svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${rep(26,i=>cr(430+(i*257)%560,40+(i*83)%220,1.7,'#ffe3b0','class="star" opacity=".6"'))
+ph('M0 700V430H70V390H130V460H200V350H214V320H226V350H270V470H350V410H420V500H1010V420H1080V370H1140V440H1200V330H1216V300H1230V330H1290V450H1360V390H1440V700Z','#3a1a2b')
+ln('M420 560H1040M560 560V380M900 560V380M560 384L430 556M560 384L470 556M560 384L510 556M560 384L610 556M560 384L650 556M560 384L700 556M900 384L770 556M900 384L810 556M900 384L850 556M900 384L950 556M900 384L990 556M900 384L1030 556','#4b2436',4)
+ph('M0 700V540H60V500H150V570H240V520H300V590H1130V530H1210V560H1280V490H1370V540H1440V700Z','#2f1523')
+rep(30,i=>rc(((i*173)%2?14:1140)+(i*37)%270,545+(i*29)%120,8,11,L,1,`opacity="${.25+(i%3)*.2}"`))}</svg>`;
export const TAXI=`<svg viewBox="0 0 150 62" aria-hidden="true">${ph('M10 48V34Q10 28 18 27L36 25L48 9Q50 6 55 6H92Q97 6 100 10L112 25L132 28Q142 30 142 38V48Z','#4b2f42')+ph('M45 23L55 10H92L104 23Z','#ffc21f')+ph('M52 23L59 13H73V23ZM78 23V13H90L98 23Z','#8fc7d8')+rc(10,42,132,4,'#ffc21f')+cr(38,49,11,'#120910')+cr(38,49,5,'#d8c3ad')+cr(114,49,11,'#120910')+cr(114,49,5,'#d8c3ad')+rc(138,32,6,7,L,2)+rc(66,1,16,5,'#ffc21f',2)}</svg>`;
// The logo and favicon: a lit window in a brick frame. The J hangs from the frame like a lamp cord.
export const ICON=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="9" fill="#8f3a37"/><rect x="6" y="6" width="36" height="36" rx="3" fill="#ffd27a"/><path d="M29 6V27Q29 35 21.5 35Q14 35 14 27" fill="none" stroke="#23111d" stroke-width="7.5"/></svg>`;
// Full-bleed version for apple-touch-icon and the maskable icon. The J stays inside the safe circle.
export const ICON_FULL=ICON.replace(' rx="9"','').replace('<rect x="6"','<g transform="translate(4.8 4.8) scale(.8)"><rect x="6"').replace('</svg>','</g></svg>');
