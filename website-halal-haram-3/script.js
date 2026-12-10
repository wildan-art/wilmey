window.AUD="aset/narasi.mp3";window.SFX={ok:"aset/benar.mp3",no:"aset/coba-lagi.mp3"};
const $=s=>document.querySelector(s), app=$('#app');
const INK='#16324A';
/* Maskot Kurmi */
$('#kur').innerHTML=`<svg viewBox="0 0 110 130" aria-label="Kurmi, maskot buah kurma"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<path d="M42 112v14h-9M68 112v14h9" fill="none"/><path d="M22 76q-14 6-12 20" fill="none"/><path class="wave" d="M88 78q16-6 14-24" fill="none"/>
<ellipse cx="55" cy="68" rx="36" ry="47" fill="#A85F2C"/><path d="M55 22q-4-18 12-19 3 14-12 19" fill="#3FBF6F"/>
<path d="M27 42q28-28 56 0l-2 8q-26-12-52 0z" fill="#fff"/>
<g class="blink" fill="${INK}"><circle cx="42" cy="66" r="5"/><circle cx="68" cy="66" r="5"/></g>
<path d="M42 80q13 18 26 0z" fill="#fff"/><g fill="#FF8FA3" stroke="none"><circle cx="32" cy="79" r="5"/><circle cx="78" cy="79" r="5"/></g></g></svg>`;
function say(t,mood){$('#say').textContent=t;const k=$('#kur');k.className='';void k.offsetWidth;if(mood)k.className=mood}
const tips=['Aku Kurmi! Ayo belajar bersama.','Baca basmalah sebelum makan, ya!','Pilih yang halal dan tayyib.','Cek label halal pada kemasan.'];let ti=0;
$('#kur').onclick=()=>say(tips[ti=(ti+1)%tips.length],'joy');

/* ===== Karakter vektor bergerak ===== */
const SK='#F1BE92';
const sk=`stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const starD=(cx,cy,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return p+'Z'};
const spark=(x,y,b=0,r=8)=>`<g transform="translate(${x} ${y})" opacity="0"><path d="${starD(0,0,r)}" fill="#FFC933" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><animate attributeName="opacity" values="0;1;0" dur="1.6s" begin="${b}s" repeatCount="indefinite"/></g>`;
const IT={
apple:`<g ${sk}><path d="M0-12C-8-18-17-12-16 0-15 11-7 17 0 14 7 17 15 11 16 0 17-12 8-18 0-12Z" fill="#E8434B"/><path d="M0-12q0-7 3-10" fill="none"/><path d="M3-17q9-6 13 0-8 5-13 0Z" fill="#3FBF6F"/></g><path d="M-9-6q2-5 6-6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>`,
bread:`<g ${sk}><rect x="-21" y="-11" width="42" height="24" rx="12" fill="#D9953F"/><path d="M-10-8l4 17M0-9l4 18M10-8l3 16" fill="none" stroke-width="2.2"/></g>`,
milk:`<g ${sk}><path d="M-11-14h22v32h-22z" fill="#fff"/><path d="M-11-14l5-10h12l5 10z" fill="#35A9F2"/><path d="M0-2q6 7 0 10q-6-3 0-10z" fill="#35A9F2" stroke-width="1.5"/></g>`,
juice:`<g ${sk}><rect x="-12" y="-16" width="24" height="34" rx="3" fill="#FFA53A"/><circle cy="2" r="8" fill="#FFD36B" stroke-width="1.6"/><path d="M4-16l4-9h8" fill="none"/></g>`,
cookie:`<g ${sk}><circle r="16" fill="#E0AD66"/></g><g fill="#7A4A22"><circle cx="-5" cy="-5" r="2.5"/><circle cx="6" cy="-3" r="2.5"/><circle cx="-1" cy="6" r="2.5"/><circle cx="8" cy="8" r="2"/></g>`,
chicken:`<g ${sk} transform="rotate(-35)"><ellipse cy="-6" rx="13" ry="16" fill="#D98B3A"/><rect x="-3" y="8" width="6" height="14" fill="#FFF3D6"/><circle cx="-4" cy="23" r="4" fill="#FFF3D6"/><circle cx="4" cy="23" r="4" fill="#FFF3D6"/></g>`,
meat:`<g ${sk}><path d="M-17-6q2-12 16-12 16 0 18 12 2 14-14 18-18 3-20-18Z" fill="#E2646B"/><ellipse cx="-3" cy="-4" rx="7" ry="5" fill="#F8B9B9" stroke-width="1.5"/></g>`,
fish:`<g ${sk}><ellipse rx="17" ry="10" fill="#5BB6E8"/><path d="M15 0l12-9v18z" fill="#2F80D0"/><path d="M-3-7q4 7 0 14" fill="none" stroke-width="1.6"/></g><circle cx="-9" cy="-2" r="2.2" fill="${INK}"/>`,
rice:`<g ${sk}><path d="M-15-14q15-8 30 0l4 30h-38z" fill="#F3E4C0"/><path d="M-15-14q15 6 30 0" fill="none"/><rect x="-9" y="-3" width="18" height="13" rx="3" fill="#2FBF71" stroke-width="1.6"/></g><path d="M0 8q-6-7 0-13 6 6 0 13z" fill="#fff"/>`,
banana:`<g ${sk}><path d="M-19-10q4 28 34 18 8-3 8-9-14 6-26-2-8-5-10-14z" fill="#FFD43B"/></g>`,
broccoli:`<g ${sk}><rect x="-4" y="2" width="8" height="15" rx="2" fill="#8FD07F"/><circle cx="-9" cy="-3" r="9" fill="#2E9E4F"/><circle cx="9" cy="-3" r="9" fill="#2E9E4F"/><circle cy="-10" r="9" fill="#34AE57"/></g>`,
honey:`<g ${sk}><rect x="-13" y="-10" width="26" height="28" rx="7" fill="#F5A623"/><rect x="-14" y="-17" width="28" height="8" rx="3" fill="#8A5A2B"/><rect x="-8" y="-2" width="16" height="12" rx="3" fill="#FFF3C4" stroke-width="1.5"/></g>`,
dates:`<g ${sk}><ellipse cx="-8" cy="3" rx="8" ry="11" fill="#8A4A24" transform="rotate(-20 -8 3)"/><ellipse cx="8" cy="3" rx="8" ry="11" fill="#8A4A24" transform="rotate(20 8 3)"/><ellipse cy="-3" rx="8" ry="11" fill="#A85F2C"/></g>`,
pig:`<g ${sk}><path d="M-14-12l-4-11 11 4zM14-12l4-11-11 4z" fill="#FF9BAE"/><circle r="17" fill="#FF9BAE"/><ellipse cy="5" rx="9" ry="6.5" fill="#FF7A93"/></g><g fill="${INK}"><circle cx="-3.5" cy="5" r="1.6"/><circle cx="3.5" cy="5" r="1.6"/><circle cx="-7" cy="-4" r="2.2"/><circle cx="7" cy="-4" r="2.2"/></g>`,
wine:`<g ${sk}><rect x="-4" y="-26" width="8" height="15" rx="2" fill="#2A6B3F"/><rect x="-10" y="-13" width="20" height="33" rx="6" fill="#2A6B3F"/><rect x="-10" y="-2" width="20" height="14" fill="#FFF3D6" stroke-width="1.6"/></g><circle cy="5" r="3" fill="#C9303C"/>`,
drop:`<g ${sk}><path d="M0-20q14 18 14 28a14 14 0 0 1-28 0q0-10 14-28z" fill="#D93A44"/></g><path d="M-6 6q0 5 4 6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>`,
bone:`<g ${sk} transform="rotate(-30)"><rect x="-16" y="-4" width="32" height="8" fill="#FFF3D6"/><circle cx="-17" cy="-5" r="5.5" fill="#FFF3D6"/><circle cx="-17" cy="5" r="5.5" fill="#FFF3D6"/><circle cx="17" cy="-5" r="5.5" fill="#FFF3D6"/><circle cx="17" cy="5" r="5.5" fill="#FFF3D6"/></g>`,
hopper:`<g ${sk}><ellipse rx="14" ry="6" fill="#7BC96F"/><circle cx="-14" cy="-3" r="5" fill="#7BC96F"/><path d="M14 0l8-10-5 14M-4 5l4 9M4 5l4 9M-17-8l-6-8M-14-8l-2-9" fill="none"/></g><circle cx="-15" cy="-4" r="1.4" fill="${INK}"/>`,
coin:`<g ${sk}><circle r="14" fill="#FFC933"/><circle r="9" fill="none" stroke-width="1.6"/></g><text y="4" font-size="10" font-weight="700" text-anchor="middle" font-family="Fredoka,sans-serif" fill="${INK}">Rp</text>`,
book:`<g ${sk}><path d="M0-14q-12-6-24-2v28q12-4 24 2z" fill="#2FBF71"/><path d="M0-14q12-6 24-2v28q-12-4-24 2z" fill="#1F9A58"/></g><path d="M-14-6h-6M-14 0h-6M14-6h6M14 0h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
badge:`<g ${sk}><circle r="19" fill="#fff"/><circle r="15" fill="none" stroke="#0F7A48" stroke-width="2"/></g><text y="3.5" font-size="9" font-weight="700" text-anchor="middle" font-family="Fredoka,sans-serif" fill="#0F7A48">HALAL</text>`,
magnifier:`<g ${sk}><circle cx="-4" cy="-4" r="12" fill="#DCF1FF" fill-opacity=".85"/><path d="M5 5l14 14" stroke-width="5"/></g>`,
heart:`<g ${sk}><path d="M0 14C-22-2-14-20 0-8 14-20 22-2 0 14Z" fill="#FF6B81"/></g>`,
star:`<path d="${starD(0,0,20)}" fill="#FFC933" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
bulb:`<g ${sk}><path d="M-10 6q-10-10 0-20 10-8 20 0 10 10 0 20v6h-20z" fill="#FFE27A"/><rect x="-7" y="12" width="14" height="7" rx="2" fill="#B7C5D3"/></g>`
};
const HIJ={fatimah:'#F27FA8',ibu:'#1F7A70'},GAM={fatimah:'#5CCB8A',ibu:'#2E9E8F'},GAMD={fatimah:'#3FA66C',ibu:'#1F7A70'};
const POSE={idle:{L:['5;9;5',3.2],R:['-5;-9;-5',3.2]},wave:{L:['5;9;5',3],R:['-140;-168;-140',.7]},point:{L:['5;9;5',3],R:['-75;-88;-75',1.8]},
explain:{L:['10;14;10',2],R:['-70;-95;-70',1.4]},think:{L:['5;9;5',3],R:['-125;-135;-125',2]},cheer:{L:['150;172;150',.55],R:['-150;-172;-150',.55]},walk:{L:['22;-22;22',.7],R:['-22;22;-22',.7]}};
const rotAnim=(v,d,rc)=>d?`<animateTransform attributeName="transform" type="rotate" values="${v}" dur="${d}s" repeatCount="${rc||'indefinite'}"/>`:'';
function armG(sx,v,d,rc,who,held){const f=v.split(';')[0];
 return `<g transform="translate(${sx} -90)"><g transform="rotate(${f})">${rotAnim(v,d,rc)}<rect x="-6.5" y="-5" width="13" height="26" rx="6.5" fill="${GAM[who]}" stroke="${INK}" stroke-width="2"/><rect x="-4.5" y="17" width="9" height="15" rx="4.5" fill="${SK}" stroke="${INK}" stroke-width="2"/><circle cy="34" r="6.2" fill="${SK}" stroke="${INK}" stroke-width="2"/>${held?`<g transform="translate(0 40) rotate(${-f}) scale(.6)">${held}</g>`:''}</g></g>`}
function char(o){const who=o.who,s=o.s||.8,fl=o.flip?-1:1,x=o.x||0,y=o.y||250,walk=o.walk||0;
 const P=walk?POSE.walk:(POSE[o.pose]||POSE.idle),rc=walk?Math.max(1,Math.round(walk/P.L[1])):0;
 const PR=o.hold?['-50',0]:P.R,held=o.hold?IT[o.hold]:'';
 const bob=walk?`<animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur=".35s" repeatCount="${Math.round(walk/.35)}"/>`:`<animateTransform attributeName="transform" type="translate" values="0 0;0 -2.5;0 0" dur="2.6s" repeatCount="indefinite"/>`;
 const shoe=(cx,b)=>`<ellipse cx="${cx}" cy="-5" rx="10.5" ry="6" fill="#8A5A2B" stroke="${INK}" stroke-width="2">${walk?`<animateTransform attributeName="transform" type="translate" values="0 0;0 -7;0 0" dur=".7s" begin="${b}s" repeatCount="${rc}"/>`:''}</ellipse>`;
 const body=`<path d="M-23-98Q0-106 23-98L35-12Q0-4-35-12Z" fill="${GAM[who]}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-34-22Q0-14 34-22L35-12Q0-4-35-12Z" fill="${GAMD[who]}"/><path d="M-9-98L0-84 9-98" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
 const head=`<path d="M-32-116Q-32-158 0-158Q32-158 32-116Q34-94 44-80Q0-64-44-80Q-34-94-32-116Z" fill="${HIJ[who]}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cy="-119" rx="20" ry="22" fill="${SK}" stroke="${INK}" stroke-width="2"/>`;
 const f=o.face||'smile',ln=`stroke="${INK}" stroke-width="2" stroke-linecap="round" fill="none"`;
 const brow=f==='think'?`<path d="M-12-130q5-4 9-1M3-133q5-3 9 0" ${ln}/>`:f==='worry'?`<path d="M-12-127l8-3M12-127l-8-3" ${ln}/>`:'';
 const mouth=o.talk?`<ellipse cy="-107" rx="4.5" ry="2" fill="#7A2E3A" stroke="${INK}" stroke-width="1.5"><animate attributeName="ry" values="1.5;5;2.5;5.5;1.5" dur=".55s" repeatCount="indefinite"/></ellipse>`
  :f==='happy'?`<path d="M-6-109q6 10 12 0z" fill="#7A2E3A" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`
  :f==='wow'?`<ellipse cy="-106" rx="3.4" ry="4.4" fill="#7A2E3A" stroke="${INK}" stroke-width="1.5"/>`
  :f==='worry'?`<path d="M-5-104q5-4 10 0" ${ln}/>`:`<path d="M-5-108q5 5 10 0" ${ln}/>`;
 const feat=`<g class="blink" fill="${INK}"><ellipse cx="-7.5" cy="-121" rx="3" ry="3.8"/><ellipse cx="7.5" cy="-121" rx="3" ry="3.8"/></g><circle cx="-6.5" cy="-122.5" r="1.1" fill="#fff"/><circle cx="8.5" cy="-122.5" r="1.1" fill="#fff"/><circle cx="-13" cy="-112" r="4" fill="#FF8FA3" opacity=".6"/><circle cx="13" cy="-112" r="4" fill="#FF8FA3" opacity=".6"/>${brow}${mouth}`;
 const mv=o.move?`<animateTransform attributeName="transform" type="translate" from="${o.move[0]} ${y}" to="${o.move[1]} ${y}" dur="${walk}s" fill="freeze"/>`:'';
 return `<g transform="translate(${x} ${y})">${mv}<g transform="scale(${s*fl} ${s})"><g>${bob}${shoe(-12,0)}${shoe(12,.35)}${body}${head}${feat}${armG(-22,P.L[0],P.L[1],rc,who,'')}${armG(22,PR[0],PR[1],rc,who,held)}</g></g></g>`}

/* ===== Latar ===== */
const BOBA=(d)=>`<animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="${d}s" repeatCount="indefinite"/>`;
const cloud=(y,dur,b,sc=1)=>`<g transform="translate(0 ${y}) scale(${sc})"><g><animateTransform attributeName="transform" type="translate" values="-90 0;520 0" dur="${dur}s" begin="${b}s" repeatCount="indefinite"/><ellipse cx="0" cy="0" rx="30" ry="11" fill="#fff"/><ellipse cx="20" cy="-8" rx="20" ry="11" fill="#fff"/><ellipse cx="-16" cy="-6" rx="16" ry="9" fill="#fff"/></g></g>`;
const skyDefs=(a,b)=>`<defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="420" height="260" fill="url(#sg)"/>`;
const sunG=(x,y)=>`<g transform="translate(${x} ${y})"><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="24s" repeatCount="indefinite"/>${[...Array(8)].map((_,i)=>`<path d="M0-35V-28" stroke="#FFC933" stroke-width="4" stroke-linecap="round" transform="rotate(${i*45})"/>`).join('')}</g><circle r="22" fill="#FFC933" stroke="${INK}" stroke-width="2.5"/></g>`;
const KG=`<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M42 112v14h-9M68 112v14h9" fill="none"/><path d="M22 76q-14 6-12 20" fill="none"/><path class="wave" d="M88 78q16-6 14-24" fill="none"/><ellipse cx="55" cy="68" rx="36" ry="47" fill="#A85F2C"/><path d="M55 22q-4-18 12-19 3 14-12 19" fill="#3FBF6F"/><path d="M27 42q28-28 56 0l-2 8q-26-12-52 0z" fill="#fff"/><g class="blink" fill="${INK}"><circle cx="42" cy="66" r="5"/><circle cx="68" cy="66" r="5"/></g><path d="M42 80q13 18 26 0z" fill="#fff"/><g fill="#FF8FA3" stroke="none"><circle cx="32" cy="79" r="5"/><circle cx="78" cy="79" r="5"/></g></g>`;
function titleBG(s){const w=s.bg==='close';
 return skyDefs(w?'#FFC98A':'#8FD3FF',w?'#FFF1CF':'#EAFBFF')+sunG(350,52)+cloud(36,42,-10)+cloud(78,56,-30,.8)
 +`<ellipse cx="90" cy="272" rx="230" ry="80" fill="#B9EBCB"/><ellipse cx="340" cy="280" rx="210" ry="74" fill="#8FD9AA"/><rect y="228" width="420" height="32" fill="#7BCB98"/>`
 +spark(40,40,0)+spark(70,110,.6,6)+spark(390,120,1.1,6)+spark(300,30,.3,6)+spark(30,160,.9,7)
 +`<g transform="translate(182 196) scale(.58)">${KG}</g>`}
function titleText(s){if(!s.title)return'';const st=`font-family="Fredoka,Trebuchet MS,sans-serif" font-weight="700" font-size="25" text-anchor="middle" stroke="${INK}" stroke-width="6" paint-order="stroke" stroke-linejoin="round"`;
 return `<text class="tt" x="210" y="46" fill="#FFC933" ${st}>${s.title[0]}</text><text class="tt" style="animation-delay:.35s" x="210" y="80" fill="#fff" ${st}>${s.title[1]}</text>`}
function streetBG(){
 const awn=[...Array(7)].map((_,i)=>`<path d="M${208+i*30} 76h30v26a15 15 0 0 1-30 0z" fill="${i%2?'#fff':'#2FBF71'}" stroke="${INK}" stroke-width="2.5"/>`).join('');
 return skyDefs('#8FD3FF','#EAFBFF')+sunG(60,46)+cloud(40,46,-8)+cloud(90,60,-30,.8)
 +`<ellipse cx="110" cy="250" rx="240" ry="70" fill="#B9EBCB"/><ellipse cx="380" cy="262" rx="200" ry="60" fill="#8FD9AA"/>`
 +`<g transform="translate(70 140)"><rect x="-7" y="0" width="14" height="70" rx="3" fill="#9A6A3A" stroke="${INK}" stroke-width="2.5"/><g><animateTransform attributeName="transform" type="rotate" values="-2;2;-2" dur="4s" repeatCount="indefinite"/><circle cy="-14" r="34" fill="#3FBF6F" stroke="${INK}" stroke-width="2.5"/><circle cx="-24" cy="8" r="24" fill="#34AE57" stroke="${INK}" stroke-width="2.5"/><circle cx="24" cy="8" r="24" fill="#34AE57" stroke="${INK}" stroke-width="2.5"/><circle cy="-14" r="30" fill="#3FBF6F"/></g></g>`
 +`<rect x="210" y="76" width="196" height="132" fill="#FFF4D6" stroke="${INK}" stroke-width="3"/>${awn}`
 +`<rect x="238" y="38" width="140" height="28" rx="8" fill="#2FBF71" stroke="${INK}" stroke-width="3"/><text x="308" y="57" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" text-anchor="middle" fill="#fff">SWALAYAN BERKAH</text>`
 +`<rect x="222" y="116" width="58" height="52" rx="4" fill="#CFEFFF" stroke="${INK}" stroke-width="2.5"/><g transform="translate(240 150) scale(.6)">${IT.apple}</g><g transform="translate(264 150) scale(.6)">${IT.milk}</g>`
 +`<rect x="358" y="116" width="40" height="52" rx="4" fill="#CFEFFF" stroke="${INK}" stroke-width="2.5"/><g transform="translate(378 150) scale(.6)">${IT.juice}</g>`
 +`<rect x="290" y="114" width="58" height="94" rx="4" fill="#CFEFFF" stroke="${INK}" stroke-width="3"/><path d="M319 114v94" stroke="${INK}" stroke-width="2.5"/><circle cx="313" cy="164" r="3" fill="${INK}"/><circle cx="325" cy="164" r="3" fill="${INK}"/>`
 +`<rect y="208" width="420" height="52" fill="#E9DDB8"/><path d="M0 208H420M70 208v52M170 208v52M270 208v52M370 208v52" stroke="#CDBE92" stroke-width="2"/>`
 +`<g transform="translate(0 60)" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"><path d="M0 0q5-7 10 0q5-7 10 0"><animateTransform attributeName="transform" type="translate" values="-30 0;460 -20" dur="14s" repeatCount="indefinite"/></path><path d="M0 0q5-7 10 0q5-7 10 0"><animateTransform attributeName="transform" type="translate" values="-30 20;460 0" dur="17s" begin="-6s" repeatCount="indefinite"/></path></g>`}
const ROWS=[['milk','juice','cookie','bread','apple','banana','honey','juice','milk'],['rice','broccoli','dates','chicken','fish','apple','bread','broccoli','cookie'],['banana','milk','rice','honey','juice','cookie','dates','apple','bread']];
const shopper=(col,b,d)=>`<g><animateTransform attributeName="transform" type="translate" values="-40 214;460 214" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><g transform="scale(.5)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"><g>${BOBA(.5)}<rect x="-16" y="-62" width="32" height="54" rx="14" fill="${col}"/><circle cy="-76" r="14" fill="${SK}"/><path d="M-14-78q14-18 28 0" fill="#2A2333"/><path d="M18-34h34l-6 22h-24z" fill="#fff"/><circle cx="26" cy="-4" r="4" fill="#8DA0B3"/><circle cx="44" cy="-4" r="4" fill="#8DA0B3"/></g></g></g>`;
function storeBG(){
 let s=`<rect width="420" height="260" fill="#FFF2D2"/><rect y="170" width="420" height="90" fill="#CDEBDD"/><path d="M0 192H420M0 216H420M0 242H420M60 170L-30 260M150 170L110 260M240 170V260M330 170L370 260M420 170L510 260" stroke="#B5DAC6" stroke-width="2"/>`;
 s+=`<rect y="36" width="420" height="134" fill="#F6DFA9"/>`;
 ROWS.forEach((r,ri)=>{r.forEach((n,i)=>{s+=`<g transform="translate(${24+i*46} ${62+ri*44}) scale(.85)">${IT[n]}</g>`});s+=`<rect x="0" y="${80+ri*44}" width="420" height="6" fill="#B9854A" stroke="${INK}" stroke-width="2"/>`});
 s+=[60,360].map(x=>`<g transform="translate(${x} 0)"><path d="M-14 6L-44 70H44L14 6Z" fill="#FFF7C2" opacity=".35"><animate attributeName="opacity" values=".25;.45;.25" dur="3s" repeatCount="indefinite"/></path><rect x="-20" y="0" width="40" height="7" rx="3" fill="#fff" stroke="${INK}" stroke-width="2"/></g>`).join('');
 s+=`<path d="M170 0v8M250 0v8" stroke="${INK}" stroke-width="2"/><rect x="140" y="7" width="140" height="24" rx="8" fill="#2FBF71" stroke="${INK}" stroke-width="2.5"/><text x="210" y="24" font-family="Fredoka,sans-serif" font-weight="700" font-size="12" text-anchor="middle" fill="#fff">SWALAYAN BERKAH</text>`;
 return s+shopper('#6FA8DC',-9,28)+shopper('#E09F3E',-22,34)}
/* ===== Kartu info (pop-up) ===== */
const MK={ok:`<circle r="13" fill="#2FBF71" stroke="${INK}" stroke-width="2.5"/><path d="M-6 0l4 5 8-9" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
no:`<circle r="13" fill="#D93A44" stroke="${INK}" stroke-width="2.5"/><path d="M-5-5l10 10M5-5l-10 10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`,
q:`<circle r="13" fill="#FFC933" stroke="${INK}" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="17" font-family="Fredoka,sans-serif" font-weight="700" fill="${INK}">?</text>`};
function popup(p){if(!p)return'';const tl=p.title?p.title.split('|'):[];let w=p.split?172:150,h,body='';
 if(p.split){h=118;[['#CFF5DD','HALAL','#0F7A48'],['#FFD6D6','HARAM','#C9303C']].forEach((c,k)=>{const cx=w/4+k*w/2;body+=`<rect x="${4+k*w/2}" y="4" width="${w/2-8}" height="${h-8}" rx="12" fill="${c[0]}"/><text x="${cx}" y="23" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" fill="${c[2]}">${c[1]}</text>`;p.split[k].forEach((it,j,a)=>{body+=`<g transform="translate(${cx} ${h/2+10+(j-(a.length-1)/2)*38})"><g>${BOBA(1.5+j*.2+k*.3)}${IT[it]}</g></g>`})});}
 else{const n=p.items.length,cols=n<=3?n:(n===4?2:3),rows=Math.ceil(n/cols);h=14+rows*44+tl.length*13+8;
  body=p.items.map((it,i)=>{const r=Math.floor(i/cols),c=i%cols,cnt=Math.min(cols,n-r*cols);return `<g transform="translate(${w/2+(c-(cnt-1)/2)*46} ${14+r*44+22})"><g>${BOBA(1.4+i*.15)}${IT[it]}</g></g>`}).join('')}
 body+=tl.map((t,i)=>`<text x="${w/2}" y="${h-8-(tl.length-1-i)*13}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="10.5" fill="${INK}">${t}</text>`).join('');
 const mark=p.mark?`<g transform="translate(${w-4} 6)">${MK[p.mark]}<animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="1.2s" repeatCount="indefinite" additive="sum"/></g>`:'';
 return `<g class="pp"><g transform="translate(${210-w/2} ${98-h/2})"><rect x="3" y="5" width="${w}" height="${h}" rx="16" fill="${INK}" opacity=".25"/><rect width="${w}" height="${h}" rx="16" fill="#fff" stroke="${INK}" stroke-width="3"/>${body}${mark}</g></g>`}
function sceneSvg(s){const tk=playing;let bg,ch='',ov='';
 if(s.bg==='street'){bg=streetBG();ch=char({who:'ibu',y:238,s:.8,walk:s.walk,move:[-100,140],face:'smile'})+char({who:'fatimah',y:246,s:.72,walk:s.walk,move:[-40,215],face:'happy'})}
 else if(s.bg==='store'){bg=storeBG();ch=char({who:'fatimah',x:92,y:252,s:.8,talk:tk&&s.w==='f',...s.f})+char({who:'ibu',x:330,y:252,s:.9,flip:1,talk:tk&&s.w==='i',...s.i})+popup(s.pop)}
 else{bg=titleBG(s);ov=titleText(s);ch=char({who:'fatimah',x:120,y:252,s:.8,...s.f})+char({who:'ibu',x:305,y:252,s:.9,flip:1,...s.i})}
 return `<svg viewBox="0 0 420 260" role="img" aria-label="Animasi: ${s.c||''}"><g class="cam">${bg}${ov}${ch}</g></svg>`}
const emo=(e,x,y,s=34)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;

/* Data */
const tile=(e,t,d,c='')=>`<div class="tile ${c}"><span class="emo">${e}</span><h3>${t}</h3><p>${d}</p></div>`;
const grid=a=>`<div class="grid">${a.join('')}</div>`;
const M=[
['Pengertian',grid([tile('<span class="ar ag">حلال</span>','Halal','Segala sesuatu yang <b>dibolehkan</b> menurut ajaran Islam. Contoh: makan nasi yang dibeli dengan uang sendiri.','g'),tile('<span class="ar ar2">حرام</span>','Haram','Segala sesuatu yang <b>dilarang</b> Allah Swt. Jika dikerjakan berdosa, jika ditinggalkan karena Allah berpahala.','r'),tile('🌿','Tayyib','Artinya <b>baik</b>: bersih, sehat, bergizi, dan tidak membahayakan tubuh.')])],
['Dasar Hukum',`<p>Berikut arti ringkas dalil tentang halal dan haram.</p>`+grid([tile('📖','QS. Al-Baqarah: 168','Wahai manusia, makanlah yang halal dan baik dari apa yang ada di bumi, dan jangan mengikuti langkah-langkah setan.','g'),tile('📖','QS. Al-Ma’idah: 88','Makanlah rezeki yang halal dan baik yang Allah berikan, dan bertakwalah kepada Allah.','g'),tile('📖','QS. Al-Ma’idah: 3','Diharamkan bagimu bangkai, darah, daging babi, dan hewan yang disembelih atas nama selain Allah (serta beberapa jenis lainnya).','r'),tile('📜','HR. Bukhari dan Muslim','Yang halal itu jelas dan yang haram itu jelas. Di antara keduanya ada perkara syubhat (samar), maka berhati-hatilah.')])],
['Makanan Halal',grid([tile('🍚','Nasi dan roti','Dari bahan yang halal dan diolah dengan bersih.','g'),tile('🍎','Buah dan sayur','Apel, pisang, kurma, bayam, wortel.','g'),tile('🐟','Ikan','Ikan halal dimakan, bahkan bangkai ikan juga halal.','g'),tile('🍗','Daging ayam atau sapi','Halal jika disembelih sesuai syariat dengan menyebut nama Allah.','g'),tile('🥛','Susu dan air putih','Minuman sehat dan menyegarkan.','g'),tile('🍯','Madu','Disebut dalam Al-Qur’an sebagai obat bagi manusia (QS. An-Nahl: 69).','g')])],
['Makanan Haram',grid([tile('🐷','Daging babi','Seluruh bagiannya haram, termasuk lemak dan minyaknya.','r'),tile('☠️','Bangkai','Hewan mati tanpa disembelih secara syar’i. Kecuali ikan dan belalang.','r'),tile('🩸','Darah','Darah yang mengalir haram dikonsumsi.','r'),tile('🍷','Khamar','Minuman keras yang memabukkan (QS. Al-Ma’idah: 90).','r'),tile('🐅','Hewan buas','Hewan bertaring pemangsa dan burung berkuku tajam pemangsa, seperti harimau dan elang.','r'),tile('💊','Narkoba','Haram karena memabukkan dan merusak tubuh serta akal.','r')])],
['Sebab Halal & Haram',grid([tile('🍽️','Karena zatnya','Bendanya sendiri sudah diharamkan, misalnya babi, darah, dan khamar.','r'),tile('🕵️','Karena cara memperolehnya','Roti itu halal, tetapi menjadi haram jika hasil mencuri atau menipu.','r'),tile('🔪','Karena cara mengolahnya','Daging ayam menjadi haram jika tidak disembelih secara syar’i atau dicampur bahan haram.','r'),tile('🤲','Agar halal','Zatnya halal, didapat dengan cara jujur, dan diolah dengan benar serta suci.','g')])+`<p class="fb">Dalam keadaan <b>darurat</b> yang mengancam nyawa, Islam memberi keringanan sebatas keperluan (QS. Al-Baqarah: 173).</p>`],
['Sehari-hari',grid([tile('🏷️','Cek kemasan','Cari label halal resmi, baca komposisi, dan lihat tanggal kedaluwarsa.','g'),tile('🏫','Di sekolah','Jajan dengan jujur, bayar sesuai yang diambil.','g'),tile('👨‍👩‍👧','Di rumah','Bertanya kepada orang tua jika ragu.','g'),tile('🤲','Adab makan','Baca basmalah, gunakan tangan kanan, tidak berlebihan, lalu ucapkan hamdalah.','g')])]];

/* Video: n = narator, f = Fatimah, i = Ibu. Waktu adegan mengikuti rekaman suara (SEG = [mulai, selesai] detik). */
const SEG=[[0.05, 6.55], [7.25, 12.95], [13.65, 24.85], [25.55, 31.85], [32.55, 44.9], [45.6, 49.9], [50.6, 63.55], [64.25, 70.95], [71.65, 83.7], [84.4, 93.25], [93.95, 98.1], [98.8, 106.8], [107.5, 112.65], [113.35, 126.75], [127.45, 137.35], [138.05, 151.05], [151.75, 155.9], [156.6, 168.6], [169.3, 174.5], [175.2, 185.7], [186.4, 193.4], [194.1, 203.9], [204.6, 212.9], [213.6, 220.7], [221.4, 232.3], [233.0, 250.55]];
const V=[
{w:'n',bg:'title',title:['Petualangan Mengenal','Halal dan Haram'],f:{pose:'wave',face:'happy'},i:{pose:'wave',face:'happy'},c:'Pembukaan'},
{w:'n',bg:'street',c:'Fatimah dan Ibu berjalan ke swalayan'},
{w:'f',bg:'store',f:{pose:'wave',face:'happy'},i:{},pop:{items:['apple','bread','milk','juice'],title:'Banyak sekali!'},c:'Fatimah menyapa'},
{w:'f',bg:'store',f:{pose:'think',face:'think'},i:{},pop:{items:['cookie','chicken','apple'],mark:'q',title:'Boleh semuanya?'},c:'Fatimah bertanya'},
{w:'i',bg:'store',f:{face:'smile'},i:{pose:'explain',face:'happy'},pop:{items:['magnifier','badge'],title:'Kenali halal dan haram'},c:'Ibu menjelaskan'},
{w:'f',bg:'store',f:{pose:'think',face:'think'},i:{},pop:{items:['badge','pig'],mark:'q',title:'Apa bedanya?'},c:'Fatimah bertanya'},
{w:'i',bg:'store',f:{face:'smile'},i:{pose:'explain',face:'happy'},pop:{split:[['apple'],['pig']]},c:'Pengertian halal dan haram'},
{w:'f',bg:'store',f:{pose:'think',face:'think'},i:{},pop:{items:['banana','fish','chicken'],mark:'q',title:'Contoh yang halal?'},c:'Fatimah bertanya'},
{w:'i',bg:'store',f:{face:'happy'},i:{pose:'point',face:'happy'},pop:{items:['banana','broccoli','fish','rice','milk'],mark:'ok',title:'Makanan dan minuman halal'},c:'Contoh halal'},
{w:'i',bg:'store',f:{face:'smile'},i:{pose:'explain',face:'happy'},pop:{items:['chicken','meat'],mark:'ok',title:'Halal jika disembelih|sesuai syariat'},c:'Daging halal'},
{w:'f',bg:'store',f:{pose:'think',face:'wow'},i:{},pop:{items:['pig','wine'],mark:'q',title:'Kalau yang haram?'},c:'Fatimah bertanya'},
{w:'i',bg:'store',f:{face:'wow'},i:{pose:'point',face:'worry'},pop:{items:['pig','bone','drop','wine'],mark:'no',title:'Haram: babi, bangkai,|darah, minuman keras'},c:'Contoh haram'},
{w:'f',bg:'store',f:{pose:'think',face:'wow'},i:{face:'smile'},pop:{items:['fish'],mark:'q',title:'Ikan yang sudah mati?'},c:'Fatimah bertanya'},
{w:'i',bg:'store',f:{face:'happy'},i:{pose:'explain',face:'happy'},pop:{items:['fish','hopper'],mark:'ok',title:'Ikan dan belalang|tetap halal'},c:'Pengecualian bangkai'},
{w:'f',bg:'store',f:{pose:'hold',hold:'bread',face:'think'},i:{face:'wow'},pop:{items:['bread'],mark:'q',title:'Tanpa membayar?'},c:'Fatimah bertanya'},
{w:'i',bg:'store',f:{pose:'hold',hold:'bread',face:'worry'},i:{pose:'point',face:'worry'},pop:{items:['bread','coin'],mark:'no',title:'Mencuri dan menipu|membuatnya haram'},c:'Cara memperoleh'},
{w:'f',bg:'store',f:{pose:'cheer',face:'happy'},i:{face:'smile'},pop:{items:['bulb'],mark:'ok',title:'Aku paham sekarang!'},c:'Fatimah paham'},
{w:'i',bg:'store',f:{face:'smile'},i:{pose:'explain',face:'happy'},pop:{items:['book','star'],mark:'ok',title:'QS. Al-Baqarah: 168'},c:'Dalil'},
{w:'f',bg:'store',f:{pose:'think',face:'think'},i:{face:'smile'},pop:{items:['broccoli','heart'],mark:'q',title:'Makanan yang baik?'},c:'Fatimah bertanya'},
{w:'i',bg:'store',f:{face:'happy'},i:{pose:'explain',face:'happy'},pop:{items:['broccoli','milk','apple','heart'],mark:'ok',title:'Tayyib: bersih, sehat,|bergizi'},c:'Pengertian tayyib'},
{w:'f',bg:'store',f:{face:'happy'},i:{face:'smile'},pop:{items:['badge','heart'],mark:'ok',title:'Halal dan juga baik'},c:'Fatimah menyimpulkan'},
{w:'i',bg:'store',f:{face:'happy'},i:{pose:'explain',face:'happy'},pop:{items:['badge','magnifier'],mark:'ok',title:'Cari label halal|dan baca komposisi'},c:'Cara memilih'},
{w:'f',bg:'store',f:{pose:'think',face:'think'},i:{face:'smile'},pop:{items:['cookie'],mark:'q',title:'Kalau masih ragu?'},c:'Fatimah bertanya'},
{w:'i',bg:'store',f:{face:'smile'},i:{pose:'explain',face:'happy'},pop:{items:['magnifier','badge'],mark:'q',title:'Ragu? Tanyakan dulu|atau tinggalkan'},c:'Jika ragu'},
{w:'f',bg:'store',f:{pose:'cheer',face:'happy'},i:{face:'happy'},pop:{items:['heart','badge'],mark:'ok',title:'Pilih yang halal'},c:'Fatimah berjanji'},
{w:'n',bg:'close',title:['Halal Membawa','Berkah!'],f:{pose:'wave',face:'happy'},i:{pose:'wave',face:'happy'},c:'Penutup'}];
const sceneStart=i=>i===0?0:Math.max(0,SEG[i][0]-.15);
/* Subtitle: transkrip rekaman, urut sama dengan SEG (26 bagian). */
const CUE=[
'Petualangan Mengenal Halal dan Haram. Yuk, ikuti cerita Fatimah!',
'Suatu pagi, Fatimah pergi berbelanja bersama ibunya.',
'Assalamualaikum, teman-teman! Kenalin, aku Fatimah. Wah, ternyata banyak banget makanan dan minuman di sini!',
'Ibu, Ibu. Memang semua makanan yang dijual di sini boleh kita makan?',
'Nah, itu pertanyaan bagus. Nggak semua makanan boleh kita makan, Nak. Sebagai seorang muslim, kita harus tahu mana yang halal dan mana yang haram.',
'Memangnya halal dan haram itu apa, Bu?',
'Gampangnya, halal itu adalah sesuatu yang boleh kita lakukan atau konsumsi menurut ajaran Islam. Sedangkan haram adalah sesuatu yang dilarang oleh Allah.',
'Oh, begitu ya, Bu. Terus, contoh makanan yang halal itu apa aja, Bu?',
'Banyak, Nak. Misalnya buah-buahan, sayuran, ikan, nasi, dan susu. Semuanya itu termasuk makanan dan minuman yang halal.',
'Daging ayam dan sapi juga halal, asalkan disembelih sesuai syariat Islam dan dengan menyebut nama Allah.',
'Kalau yang haram, contohnya kayak apa, Bu?',
'Contohnya seperti daging babi, bangkai, darah, dan minuman yang memabukkan.',
'Loh, kalau ikan yang sudah mati sebelum dimasak, berarti haram juga ya, Bu?',
'Nah, kalau ikan itu berbeda, Nak. Ikan dan belalang termasuk pengecualian. Jadi, meskipun sudah mati tanpa disembelih, keduanya itu tetap halal.',
'Oh, sekarang aku tahu. Ibu, kalau aku mengambil roti ini tanpa membayar, boleh enggak?',
'Tentu nggak boleh, Nak. Itu namanya mencuri. Walaupun rotinya halal, kalau mendapatkannya dengan cara mencuri atau menipu, tetap saja haram.',
'Oh iya, aku paham sekarang.',
'Oh iya, Allah juga mengingatkan kita dalam surah Al-Baqarah ayat 168 untuk memakan makanan yang halal dan juga baik.',
'Maksudnya makanan yang baik itu seperti apa, Bu?',
'Makanan yang baik atau tayyib itu adalah makanan yang bersih, sehat, bergizi, dan tidak membahayakan tubuh kita.',
'Wah, ternyata bukan cuma halal, tapi makanannya juga harus baik ya, Bu?',
'Betul sekali. Makanya sebelum membeli makanan, kita harus memperhatikan label halal dan membaca komposisinya.',
'Siap, Ibu. Kalau aku masih ragu dengan kehalalan suatu makanan, bagaimana ya, Bu?',
'Kalau masih ragu, lebih baik tanyakan dulu atau tinggalkan. Jangan asal memilih makanan ya.',
'Baik, Ibu. Mulai sekarang aku akan lebih teliti memilih makanan. Aku akan makan yang halal dan menjauhi yang haram. Insya Allah.',
'Nah, teman-teman, sekarang Fatimah sudah tahu nih perbedaan makanan halal dan haram. Yuk, kita biasakan memilih makanan yang halal dan baik, karena makanan yang halal membawa keberkahan. Sampai jumpa di petualangan berikutnya!'];

V[1].walk=Math.round(sceneStart(2)-sceneStart(1));
let vi=0,playing=false,sound=true,raf=0,lastSub='';
const fmt=t=>{t=Math.max(0,t|0);return (t/60|0)+':'+String(t%60).padStart(2,'0')};
function stopVideo(){playing=false;cancelAnimationFrame(raf);const a=$('#aud');a&&a.pause()}
function subHTML(t){const nm={n:'Narator',f:'Fatimah',i:'Ibu'}[V[vi].w],seg=SEG[vi],ss=CUE[vi].match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g)||[CUE[vi]];
 const tot=ss.reduce((x,y)=>x+y.length,0),f=Math.min(1,Math.max(0,(t-seg[0])/(seg[1]-seg[0])));let acc=0,k=0;
 while(k<ss.length-1&&f>=(acc+ss[k].length)/tot){acc+=ss[k].length;k++}
 return `<b style="color:var(--sun)">${nm}</b><span class="subt">${ss[k].trim()}</span>`}
function setSub(t){const h=subHTML(t);if(h!==lastSub){$('#sub').innerHTML=h;lastSub=h}}
function frame(){const s=V[vi];$('#scene').innerHTML=sceneSvg(s);lastSub='';setSub($('#aud').currentTime||0);
 $('#play').textContent=playing?'⏸ Jeda':'▶ Putar'}
function sceneAt(t){for(let i=SEG.length-1;i>=0;i--)if(t>=sceneStart(i))return i;return 0}
function upd(t){const a=$('#aud'),d=a.duration||SEG[SEG.length-1][1];$('#vrange').value=t;$('#vtime').textContent=fmt(t)+' / '+fmt(d);setSub(t)}
function tick(){if(!playing)return;const a=$('#aud'),k=sceneAt(a.currentTime);if(k!==vi){vi=k;frame()}upd(a.currentTime);raf=requestAnimationFrame(tick)}
function seek(t){const a=$('#aud');if(!a.src)a.src=window.AUD;a.currentTime=t;vi=sceneAt(t);frame();upd(t)}
function playVideo(from){const a=$('#aud');if(!a.src)a.src=window.AUD;a.muted=!sound;if(from!=null)a.currentTime=from;
 a.play().then(()=>{playing=true;vi=sceneAt(a.currentTime);frame();cancelAnimationFrame(raf);tick()}).catch(()=>say('Ketuk tombol Putar sekali lagi.'))}

/* Progres */
const STEPS=['materi','video','g1','g2','g3','g4','kuis'];const got=new Set();
const gameOk=i=>got.has('g'+(i+1)),allGames=()=>[0,1,2,3].every(gameOk);
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';document.body.append(c);const x=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,col=['#FF5E7E','#FFC933','#19B884','#3AA0FF','#9B6BFF','#FF8A3D'];
 const P=Array.from({length:160},()=>({x:Math.random()*W,y:-20-Math.random()*H*.6,w:7+Math.random()*7,h:10+Math.random()*9,c:col[Math.random()*col.length|0],vy:2.5+Math.random()*3.5,vx:-1.2+Math.random()*2.4,r:Math.random()*6,vr:-.25+Math.random()*.5,sw:Math.random()*6,ss:.04+Math.random()*.06}));
 const t0=performance.now();(function f(t){const e=t-t0;x.clearRect(0,0,W,H);let any=false;P.forEach(p=>{p.y+=p.vy;p.sw+=p.ss;p.x+=p.vx+Math.sin(p.sw)*1.2;p.r+=p.vr;if(p.y<H+30)any=true;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=e>3800?Math.max(0,1-(e-3800)/800):1;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});
  if(any&&e<4600)requestAnimationFrame(f);else c.remove()})(t0)}
const fin=new Set(),isDone=k=>fin.has(k)||got.has(k);
const mKeys=[0,1,2,3,4,5].map(i=>'m'+i);
const stageKey=()=>['p0','p1','p2','m'+mat,'video','g'+(game+1),'kuis','p7'][page];
const pageDone=i=>i===3?mKeys.every(isDone):i===5?allGames():i===7?true:isDone(['p0','p1','p2','','video','','kuis'][i]);
const reachable=i=>{for(let j=0;j<i;j++)if(!pageDone(j))return false;return true};
const LOCKTXT={p0:'Tekan Mulai Belajar',p1:'Tekan "Saya sudah paham"',p2:'Tekan "Saya sudah paham"',video:'Tonton video sampai selesai',kuis:'Selesaikan kuis dulu'};
function refreshTabs(){document.querySelectorAll('[data-g]').forEach(b=>{const i=+b.dataset.g;b.disabled=i>0&&!gameOk(i-1);b.textContent=(gameOk(i)?'✓ ':'')+b.textContent.replace('✓ ','')});
 document.querySelectorAll('[data-m]').forEach(b=>{const i=+b.dataset.m;b.disabled=i>0&&!isDone('m'+(i-1));b.textContent=(isDone('m'+i)?'✓ ':'')+b.textContent.replace('✓ ','')})}
function finish(k,celebrate=true){if(isDone(k))return;fin.add(k);if(mKeys.every(isDone))got.add('materi');bar();if(celebrate)confetti();updNav();refreshTabs()}
function done(k){const first=!got.has(k);got.add(k);bar();if(first&&(k[0]==='g'||k==='video'||k==='kuis'))confetti();updNav();refreshTabs()}
let tmr=0;const mLeft={},WAIT=30;
const left=()=>mLeft[mat]===undefined?WAIT:mLeft[mat];
const autoOk=()=>page<=3&&(page!==3||left()<=0);
function decorate(){clearInterval(tmr);const k=stageKey();
 if(page===7){finish('p7');return}
 if(page===3){if(mLeft[mat]===undefined)mLeft[mat]=WAIT;const m=mat;
  if(isDone(k)||mLeft[m]<=0)return;
  const d=document.createElement('div');d.className='ack';d.innerHTML='<p class="okmsg" id="cdt"></p><div class="cd"><i></i></div>';app.append(d);
  const paint=()=>{$('#cdt').textContent=`Baca materi dulu… ${mLeft[m]} detik`;d.querySelector('i').style.width=((WAIT-mLeft[m])/WAIT*100)+'%'};paint();
  tmr=setInterval(()=>{if(document.hidden||page!==3||mat!==m)return;mLeft[m]--;paint();updNav();if(mLeft[m]<=0){clearInterval(tmr);d.remove();say('Sudah 30 detik. Tekan Lanjut!','joy')}},1000)}}
function bar(){const p=Math.round(got.size/STEPS.length*100);$('#prog').style.width=p+'%';$('#progt').textContent=`Progres belajar: ${p}% (${got.size} dari ${STEPS.length} kegiatan)`}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function sfx(ok){if(!sound)return;try{const a=new Audio(ok?SFX.ok:SFX.no);a.volume=.9;const p=a.play();p&&p.catch&&p.catch(()=>{})}catch(e){}}
function reply(ok,why){sfx(ok);say(ok?'Benar! Hebat!':'Coba lagi, kamu pasti bisa!',ok?'joy':'sad');const f=$('#fb');if(f){f.className='fb pop '+(ok?'ok':'no');f.innerHTML=(ok?'✅ <b>Benar!</b> ':'🔁 <b>Coba lagi.</b> ')+(why||'')}}

/* Halaman */
const PAGES=['Beranda','Petunjuk','Tujuan','Materi','Video','Permainan','Kuis','Penutup'];let page=0,mat=0,game=0;const seen=new Set();
const R=[
()=>{app.innerHTML=`<div class="card center" style="background:var(--mint)"><h1>HUKUM HALAL DAN HARAM</h1><p>Mengenal Ketentuan Halal dan Haram dalam Islam</p>
<div class="scene"><svg viewBox="0 0 420 220"><g class="cam">${skyDefs('#8FD3FF','#EAFBFF')}${sunG(360,46)}${cloud(34,40,-8)}<ellipse cx="100" cy="240" rx="240" ry="62" fill="#B9EBCB"/><ellipse cx="350" cy="244" rx="200" ry="56" fill="#8FD9AA"/>${spark(40,50)}${spark(215,40,.7,6)}${spark(70,120,1.1,6)}${char({who:'fatimah',x:135,y:205,s:.88,pose:'hold',hold:'book',face:'happy'})}${char({who:'ibu',x:295,y:205,s:.96,flip:1,pose:'explain',face:'happy'})}<g transform="translate(205 160) scale(.45)">${KG}</g></g></svg></div>
<p>Untuk siswa kelas VI SD/MI</p><button class="sun big" id="go">Mulai Belajar ➜</button>
<div class="penyusun"><p class="pl">Disusun dan dikembangkan oleh</p><ul><li><strong>Mayda Indrian Nabilla Putri Sofian</strong><span>NIM: 2604010714</span></li><li><strong>Wildan Nur Fahmi Al-Mujahid</strong><span>NIM: 2502014227</span></li></ul></div></div>`;$('#go').onclick=()=>go(1);say('Assalamualaikum! Aku Kurmi, teman belajarmu.','joy')},
()=>{app.innerHTML=`<h2>Petunjuk Penggunaan</h2>`+grid([tile('🧭','Berpindah halaman','Selesaikan setiap bagian, lalu tekan Lanjut. Di Materi, tunggu 30 detik sampai tombol Lanjut aktif.'),tile('📚','Membuka materi','Buka halaman Materi, lalu pilih Materi 1 sampai 6.'),tile('🎬','Menonton video','Tekan Putar. Gunakan Putar Ulang untuk mulai dari awal. Nyalakan suara.'),tile('🎮','Bermain','Pilih salah satu dari 4 permainan, lalu ketuk jawabanmu.'),tile('📝','Kuis','Jawab 10 soal dan lihat nilaimu.'),tile('🏠','Kembali ke awal','Ketuk judul di bagian atas untuk kembali ke Beranda.')]);say('Baca petunjuknya dulu, ya!')},
()=>{app.innerHTML=`<h2>Tujuan Pembelajaran</h2><div class="card"><p>Setelah belajar, kamu mampu:</p>${['Menjelaskan pengertian halal dan haram.','Mengetahui dasar hukum halal dan haram dalam Islam.','Mengidentifikasi contoh makanan dan minuman halal maupun haram.','Memahami sebab-sebab sesuatu menjadi halal atau haram.','Menerapkan perilaku memilih yang halal dalam kehidupan sehari-hari.'].map(t=>`<p>🎯 ${t}</p>`).join('')}</div>`;say('Ini target petualangan kita!')},
()=>{seen.add(mat);app.innerHTML=`<h2>Materi ${mat+1}: ${M[mat][0]}</h2><div class="row" style="margin-bottom:16px">${M.map((m,i)=>`<button data-m="${i}" class="${i===mat?'green':''}" ${i>0&&!isDone('m'+(i-1))?'disabled':''}>${isDone('m'+i)?'✓ ':''}${i+1}</button>`).join('')}</div><div class="card pop">${M[mat][1]}</div>`;
app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mat=+b.dataset.m;R[3]();updNav()});say(mKeys.every(isDone)?'Semua materi sudah selesai!':'Baca materi ini sampai hitungan 30 detik selesai.')},
()=>{stopVideo();app.innerHTML=`<h2>Video: Petualangan Mengenal Halal dan Haram</h2><div class="card"><div class="scene" id="scene"></div><div class="sub" id="sub" aria-live="off"></div><div class="row"><button id="back" aria-label="Adegan sebelumnya">⏮</button><button class="sun" id="play"></button><button id="fwd" aria-label="Adegan berikutnya">⏭</button><button id="replay">🔁 Putar Ulang</button><button id="snd"></button></div><input id="vrange" aria-label="Posisi video: geser untuk berpindah bagian" type="range" min="0" max="251" step="0.5" value="0" style="width:100%;margin-top:12px"><p class="center" style="margin:0"><small id="vtime">0:00 / 4:10</small></p></div>`;
const a=$('#aud');a.onended=()=>{stopVideo();done('video');upd(a.duration||0);frame();say('Videonya selesai. Sekarang ayo bermain!','joy')};a.onloadedmetadata=()=>{$('#vrange').max=a.duration;upd(a.currentTime)};
const snd=()=>$('#snd').textContent=sound?'🔊 Suara nyala':'🔇 Suara mati';snd();frame();
$('#play').onclick=()=>{if(playing){stopVideo();frame()}else playVideo()};
$('#back').onclick=()=>{const w=playing;seek(sceneStart(Math.max(0,vi-1)));if(w&&!playing)playVideo()};
$('#fwd').onclick=()=>{const w=playing;seek(sceneStart(Math.min(V.length-1,vi+1)));if(w&&!playing)playVideo()};
$('#replay').onclick=()=>{seek(0);playVideo(0)};
$('#vrange').oninput=e=>seek(+e.target.value);
$('#snd').onclick=()=>{sound=!sound;a.muted=!sound;snd()};say('Tekan Putar untuk menonton.')},
()=>{app.innerHTML=`<h2>Aktivitas Interaktif</h2><div class="row" style="margin-bottom:16px">${['1. Kelompokkan','2. Cocokkan','3. Benar/Salah','4. Pilih Tindakan'].map((t,i)=>`<button data-g="${i}" class="${i===game?'green':''}" ${i>0&&!gameOk(i-1)?'disabled':''}>${got.has('g'+(i+1))?'✓ ':''}${t}</button>`).join('')}</div><div class="card" id="gm"></div>`;
app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{game=+b.dataset.g;R[5]();updNav()});[sortGame,matchGame,()=>choiceGame(TF,'g3'),()=>choiceGame(ACT,'g4')][game]();say('Ayo bermain! Pilih jawabanmu.')},
()=>quiz(),
()=>{app.innerHTML=`<div class="card center" style="background:var(--mint)"><h2>Kesimpulan</h2><p>Umat Islam <b>wajib memilih yang halal dan menjauhi yang haram</b>. Halal dilihat dari zatnya, cara memperolehnya, dan cara mengolahnya. Pilih pula yang tayyib.</p><div class="scene"><svg viewBox="0 0 420 200"><g class="cam">${skyDefs('#FFC98A','#FFF1CF')}${sunG(60,40)}<ellipse cx="210" cy="220" rx="300" ry="50" fill="#8FD9AA"/>${spark(40,90)}${spark(380,80,.5)}${spark(210,30,1,6)}${char({who:'fatimah',x:120,y:192,s:.74,pose:'cheer',face:'happy'})}${char({who:'ibu',x:300,y:192,s:.82,flip:1,pose:'wave',face:'happy'})}<g transform="translate(180 120) scale(.5)">${KG}</g></g></svg></div><h3 style="margin-top:16px">“Ayo Biasakan Hidup dengan yang Halal, karena Halal Membawa Berkah!”</h3><button class="sun big" id="again">Belajar Lagi</button></div>`;$('#again').onclick=()=>show(0);say('Alhamdulillah, kamu sudah sampai akhir!','joy')}];

/* Game 1 */
const SORT=[['🍎','Apel','halal'],['🥛','Susu','halal'],['🐟','Ikan','halal'],['🥦','Sayur','halal'],['🍷','Khamar','haram'],['🐷','Daging babi','haram'],['🩸','Darah','haram'],['🐅','Daging harimau','haram']];
function sortGame(){let left=shuffle(SORT),sel=null;const put={halal:[],haram:[]};
 const draw=(msg)=>{$('#gm').innerHTML=`<h3>Masukkan ke keranjang yang tepat</h3><p>Ketuk gambar, lalu ketuk keranjang. Bisa juga diseret.</p><div class="row">${left.map((x,i)=>`<button class="item ${sel===i?'sel':''}" draggable="true" data-i="${i}"><span>${x[0]}</span>${x[1]}</button>`).join('')}</div><div class="grid" style="margin-top:16px">${['halal','haram'].map(k=>`<div class="tile basket ${k==='halal'?'g':'r'}" data-k="${k}" role="button" tabindex="0"><h3><span class="ar ${k==='halal'?'ag':'ar2'}" style="font-size:2.4rem;display:block">${k==='halal'?'حلال':'حرام'}</span>${k.toUpperCase()}</h3><div style="font-size:2rem">${put[k].join(' ')}</div></div>`).join('')}</div><div id="fb"></div>`;
 if(msg)reply(...msg);
 $('#gm').querySelectorAll('[data-i]').forEach(b=>{b.onclick=()=>{sel=+b.dataset.i;draw()};b.ondragstart=e=>{sel=+b.dataset.i;e.dataTransfer.setData('text',b.dataset.i)}});
 $('#gm').querySelectorAll('[data-k]').forEach(d=>{const drop=()=>{if(sel===null){say('Pilih gambarnya dulu, ya.');return}const x=left[sel],ok=x[2]===d.dataset.k;if(ok){put[x[2]].push(x[0]);left.splice(sel,1)}sel=null;if(!left.length)done('g1');draw([ok,ok?`${x[1]} termasuk ${x[2]}.${left.length?'':' Semua sudah dikelompokkan! <button onclick="R[5]()">Main lagi</button>'}`:`Pikirkan lagi hukum ${x[1]}.`])};
  d.onclick=drop;d.onkeydown=e=>{if(e.key==='Enter')drop()};d.ondragover=e=>e.preventDefault();d.ondrop=e=>{e.preventDefault();drop()}})};draw()}
/* Game 2 */
function matchGame(){const D=[['🍯','Madu','Halal'],['🍚','Nasi','Halal'],['🦗','Belalang','Halal'],['🐖','Babi','Haram'],['🍺','Bir memabukkan','Haram'],['🦅','Burung elang','Haram']];let sel=null,n=0;
 $('#gm').innerHTML=`<h3>Cocokkan gambar dengan nama dan hukumnya</h3><p>Ketuk satu gambar, lalu ketuk pasangannya.</p><div style="display:grid;grid-template-columns:1fr 2fr;gap:12px"><div>${shuffle(D).map(x=>`<button class="opt center" data-a="${x[1]}" aria-label="Gambar ${x[1]}" style="font-size:2rem;text-align:center">${x[0]}</button>`).join('')}</div><div>${shuffle(D).map(x=>`<button class="opt" data-b="${x[1]}" style="min-height:4.2rem">${x[1]} (${x[2]} <span class="ar ${x[2]==='Halal'?'ag':'ar2'}">${x[2]==='Halal'?'حلال':'حرام'}</span>)</button>`).join('')}</div></div><div id="fb"></div><div class="row"><button id="re">Ulangi permainan</button></div>`;
 $('#re').onclick=matchGame;
 $('#gm').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{sel&&sel.classList.remove('sel');sel=b;b.classList.add('sel')});
 $('#gm').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{if(!sel){say('Pilih gambarnya dulu, ya.');return}const ok=sel.dataset.a===b.dataset.b;sel.classList.remove('sel');if(ok){[sel,b].forEach(e=>{e.classList.add('ok');e.disabled=true});if(++n===D.length)done('g2')}reply(ok,ok?(n===D.length?'Semua pasangan cocok!':'Pasangan yang tepat.'):'Perhatikan gambarnya lagi.');sel=null})}
/* Game 3 & 4: [soal, pilihan, indeks benar, alasan] */
const BS=['Benar','Salah'];
const TF=[['Halal berarti sesuatu yang dibolehkan dalam Islam.',BS,0,'Itulah pengertian halal.'],['Bangkai ikan haram dimakan.',BS,1,'Bangkai ikan dan belalang dikecualikan, hukumnya halal.'],['Roti hasil mencuri tetap halal karena bahannya halal.',BS,1,'Cara memperolehnya haram.'],['Minuman yang memabukkan hukumnya haram.',BS,0,'Setiap yang memabukkan itu haram (HR. Muslim).'],['Tayyib artinya baik, bersih, dan tidak membahayakan.',BS,0,'Kita dianjurkan memilih yang halal lagi tayyib.']];
const ACT=[['Kamu menemukan uang di kelas dan ingin jajan. Apa tindakanmu?',['Memakainya untuk jajan','Menyerahkannya kepada guru','Menyimpannya diam-diam'],1,'Uang itu bukan milik kita.'],['Temanmu memberi permen kemasan yang belum kamu kenal.',['Langsung dimakan','Memeriksa label halal dan komposisinya','Dibagikan tanpa dilihat'],1,'Periksa dulu agar yakin.'],['Di kantin, kamu mengambil dua gorengan.',['Membayar satu saja','Membayar dua sesuai yang diambil','Pergi saat ramai'],1,'Jujur membuat makanan kita halal.'],['Kamu ragu apakah suatu makanan halal.',['Bertanya kepada orang tua atau meninggalkannya','Tetap memakannya','Memaksa teman mencoba'],0,'Berhati-hati terhadap yang syubhat.']];
function choiceGame(D,key){let i=0,score=0;const draw=()=>{const q=D[i];let tried=false;$('#gm').innerHTML=`<p>Soal ${i+1} dari ${D.length}</p><h3>${q[0]}</h3>${q[1].map((o,j)=>`<button class="opt" data-j="${j}">${o}</button>`).join('')}<div id="fb"></div><div class="row"><button id="nx" class="green" hidden>Lanjut ➡</button></div>`;
 $('#gm').querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const ok=+b.dataset.j===q[2];b.classList.add(ok?'ok':'no');reply(ok,ok?q[3]:'');if(ok){if(!tried)score++;$('#gm').querySelectorAll('[data-j]').forEach(x=>x.disabled=true);$('#nx').hidden=false}else{tried=true;b.disabled=true}});
 $('#nx').onclick=()=>{if(++i<D.length)draw();else{done(key);$('#gm').innerHTML=`<div class="center"><h3>Selesai! 🎉</h3><p>${score} dari ${D.length} benar pada percobaan pertama.</p><button id="re">Main lagi</button></div>`;$('#re').onclick=()=>choiceGame(D,key);say('Permainan selesai. Keren!','joy')}}};draw()}

/* Kuis: jawaban benar ditulis pertama, lalu diacak */
const Q=[['Arti halal adalah ...',['Dibolehkan','Dilarang','Dibenci','Diragukan'],'Halal berarti dibolehkan menurut syariat Islam.'],
['Sesuatu yang dilarang Allah disebut ...',['Haram','Halal','Sunah','Mubah'],'Haram berarti dilarang.'],
['Surah yang memerintahkan manusia makan yang halal lagi baik adalah ...',['Al-Baqarah ayat 168','Al-Ikhlas ayat 1','Al-Fil ayat 3','Al-Kausar ayat 2'],'QS. Al-Baqarah: 168.'],
['Menurut hadis, di antara yang halal dan haram ada perkara ...',['Syubhat','Wajib','Sunah','Fardu'],'Syubhat artinya samar. Kita perlu berhati-hati.'],
['Contoh minuman halal adalah ...',['Susu','Khamar','Tuak','Arak'],'Susu halal dan menyehatkan.'],
['Makanan berikut yang haram adalah ...',['Daging babi','Ikan bakar','Tempe','Kurma'],'Daging babi diharamkan (QS. Al-Ma’idah: 3).'],
['Bangkai yang halal dimakan adalah ...',['Ikan dan belalang','Ayam dan bebek','Sapi dan kambing','Kelinci dan rusa'],'Ikan dan belalang dikecualikan.'],
['Nasi goreng dibeli dengan uang hasil mencuri hukumnya haram karena ...',['Cara memperolehnya','Warnanya','Rasanya','Harganya'],'Cara yang haram membuatnya haram.'],
['Arti makanan yang tayyib adalah ...',['Baik, bersih, dan sehat','Mahal','Sangat manis','Dari luar negeri'],'Tayyib berarti baik dan tidak membahayakan.'],
['Sikap yang benar sebelum membeli makanan kemasan adalah ...',['Memeriksa label halal dan komposisi','Memilih yang bungkusnya paling lucu','Langsung membeli','Mengikuti teman saja'],'Teliti sebelum membeli.']];
function quiz(){let i=0,score=0,order;const start=()=>{i=0;score=0;order=Q.map(()=>shuffle([0,1,2,3]));draw()};
 const draw=()=>{const q=Q[i];app.innerHTML=`<h2>Kuis Pahlawan Halal</h2><div class="card pop"><p>Soal ${i+1} dari 10 · Skor ${score*10}</p><h3>${q[0]}</h3>${order[i].map((o,j)=>`<button class="opt" data-o="${o}">${'ABCD'[j]}. ${q[1][o]}</button>`).join('')}<div id="fb"></div><div class="row"><button id="nx" class="green" hidden>${i<9?'Soal berikutnya ➡':'Lihat hasil'}</button></div></div>`;
 app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const ok=b.dataset.o==='0';sfx(ok);if(ok)score++;app.querySelectorAll('[data-o]').forEach(x=>{x.disabled=true;if(x.dataset.o==='0')x.classList.add('ok')});if(!ok)b.classList.add('no');const f=$('#fb');f.className='fb pop';f.innerHTML=(ok?'✅ <b>Benar!</b> ':'❌ <b>Belum tepat.</b> ')+q[2];say(ok?'Benar! Hebat!':'Tidak apa-apa, baca pembahasannya.',ok?'joy':'sad');$('#nx').hidden=false});
 $('#nx').onclick=()=>{if(++i<10)return draw();done('kuis');const v=score*10;app.innerHTML=`<div class="card center pop"><span class="emo">${v>=80?'🏆':v>=60?'🌟':'💪'}</span><h2>Nilaimu: ${v}</h2><p>${score} dari 10 jawaban benar.</p><p>${v>=80?'Masya Allah, luar biasa! Terus amalkan ilmumu.':v>=60?'Bagus! Baca lagi materinya agar makin paham.':'Jangan menyerah. Pelajari lagi, lalu coba kembali.'}</p><div class="row"><button id="re">Ulangi kuis</button><button class="sun" id="end">Ke Penutup</button></div></div>`;$('#re').onclick=start;$('#end').onclick=()=>show(7);say(v>=60?'Selamat!':'Ayo coba lagi!','joy')}};start()}

function navInfo(){const P=i=>PAGES[i];let prev=page>0?P(page-1):null,next=page<7?P(page+1):null;
 if(page===3){prev=mat>0?`Materi ${mat}`:P(2);next=mat<5?`Materi ${mat+2}`:P(4)}
 if(page===5){prev=game>0?`Permainan ${game}`:P(4);next=game<3?`Permainan ${game+2}`:P(6)}return{prev,next}}
function updNav(){const n=navInfo();$('#foot').hidden=page===0;const lock=page<7&&!isDone(stageKey())&&!autoOk();$('#foot').innerHTML=`<button id="prev" class="${n.prev?'':'gap'}" ${n.prev?'':'tabindex="-1" aria-hidden="true"'}>⬅ Kembali<small>${n.prev||''}</small></button><button id="next" class="green ${n.next?'':'gap'}" ${n.next?'':'tabindex="-1" aria-hidden="true"'} ${lock?'disabled':''}>Lanjut ➡<small>${lock?(page===5?'Selesaikan permainan dulu':page===3?'Baca dulu '+left()+' detik':LOCKTXT[stageKey()]):n.next||''}</small></button>`;
 $('#where').textContent=`Halaman ${page+1} dari ${PAGES.length}: ${PAGES[page]}`+(page===3?` · Materi ${mat+1} dari 6`:page===5?` · Permainan ${game+1} dari 4`:'');
 [...$('#menu').children].forEach((b,i)=>{b.disabled=!reachable(i);b.classList.toggle('on',i===page);b.setAttribute('aria-current',i===page);if(i===page){const m=$('#menu');m.scrollLeft+=b.getBoundingClientRect().left-m.getBoundingClientRect().left-(m.clientWidth-b.offsetWidth)/2}})}
function show(n){stopVideo();let blocked=false;if(!reachable(n)){n=[0,1,2,3,4,5,6,7].find(i=>!pageDone(i));if(n===3)mat=mKeys.findIndex(k=>!isDone(k));if(n===5)game=[0,1,2,3].find(i=>!gameOk(i));blocked=true}page=n;R[n]();updNav();$('#foot').hidden=page===0;$('#menu').hidden=false;window.scrollTo(0,0);if(blocked)say('Selesaikan bagian ini dulu, ya!','sad')}
function go(d){if(d>0&&page<7&&!isDone(stageKey())){if(autoOk())finish(stageKey());else{say(page===3?'Baca materinya dulu, tunggu hitung mundur selesai.':'Selesaikan bagian ini dulu, ya!','sad');return}}if(page===3&&d>0&&mat<5){mat++;R[3]();updNav();window.scrollTo(0,0);return}if(page===3&&d<0&&mat>0){mat--;R[3]();updNav();window.scrollTo(0,0);return}
 if(page===5&&d>0&&game<3){game++;R[5]();updNav();window.scrollTo(0,0);return}if(page===5&&d<0&&game>0){game--;R[5]();updNav();window.scrollTo(0,0);return}
 const t=page+d;if(t<0||t>7)return;if(t===3&&d<0)mat=5;if(t===3&&d>0)mat=0;if(t===5&&d<0)game=3;if(t===5&&d>0)game=0;show(t)}
PAGES.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p;b.onclick=()=>show(i);$('#menu').append(b)});
$('#foot').onclick=e=>{const b=e.target.closest('button');if(!b)return;go(b.id==='prev'?-1:1)};$('#home').onclick=()=>show(0);
R.forEach((f,i)=>{R[i]=function(){f();decorate()}});bar();show(0);
