/* Handmade ceramic fridge magnets: speckled glaze, clay rim, carved designs. */
export const MSHAPE={
 round:'<circle cx="30" cy="29" r="25"/>',
 square:'<path d="M10 12 Q9 7 15 7 L45 6 Q52 6 52 12 L53 46 Q53 52 46 52 L14 53 Q8 53 8 46Z"/>',
 arch:'<path d="M10 52 L10 28 Q10 6 30 6 Q50 6 50 28 L50 52 Q50 54 47 54 L13 54 Q10 54 10 52Z"/>',
 drop:'<path d="M30 4 C38 18 50 30 49 43 C48 53 40 57 30 57 C20 57 12 53 11 43 C10 30 22 18 30 4Z"/>',
 flower:'<path d="'+Array.from({length:85},(_,i)=>{const t=i/84*Math.PI*2,r=21+4.6*Math.cos(7*t);return (i?'L':'M')+(30+Math.cos(t)*r).toFixed(1)+' '+(29+Math.sin(t)*r).toFixed(1)}).join(' ')+'Z"/>'};
export const MDES={
 leaf:'M30 47 L30 15 M30 22 Q24 18 21 13 M30 22 Q36 18 39 13 M30 30 Q23 26 19 22 M30 30 Q37 26 41 22 M30 38 Q24 35 20 32 M30 38 Q36 35 40 32',
 flower:Array.from({length:6},(_,i)=>{const a=i/6*Math.PI*2,x=30+Math.cos(a)*9,y=29+Math.sin(a)*9;return `M${(30+Math.cos(a)*3.5).toFixed(1)} ${(29+Math.sin(a)*3.5).toFixed(1)} Q${(x+Math.cos(a+1.2)*8).toFixed(1)} ${(y+Math.sin(a+1.2)*8).toFixed(1)} ${(30+Math.cos(a)*16).toFixed(1)} ${(29+Math.sin(a)*16).toFixed(1)} Q${(x+Math.cos(a-1.2)*8).toFixed(1)} ${(y+Math.sin(a-1.2)*8).toFixed(1)} ${(30+Math.cos(a)*3.5).toFixed(1)} ${(29+Math.sin(a)*3.5).toFixed(1)}`}).join(' ')+' M27.5 29 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0',
 maple:'M30 47 L30 34 M30 34 L21 37 L24 31 L17 27 L23 25 L21 18 L27 22 L30 13 L33 22 L39 18 L37 25 L43 27 L36 31 L39 37Z',
 spiral:'M30 29 Q33 27 32 31 Q29 35 26 30 Q25 23 32 23 Q39 24 38 31 Q36 39 28 38 Q19 36 20 28 Q22 17 32 17 Q43 18 44 29',
 moon:'M36 15 Q27 18 29 27 Q31 33 38 32 Q33 37 26 33 Q20 27 24 20 Q28 15 36 15Z M10 44 Q20 36 29 41 Q38 34 50 40',
 snail:'M14 44 L44 44 Q48 44 48 40 L47 36 M23 44 Q18 36 24 29 Q31 23 38 29 Q43 35 37 40 Q31 43 28 37 Q27 32 32 32 Q35 33 34 36 M47 36 L45 30 M47 36 L50 31',
 star:'M30 13 L32.4 20 L39.5 20 L33.8 24.3 L36 31 L30 27 L24 31 L26.2 24.3 L20.5 20 L27.6 20Z M10 40 Q20 34 30 40 Q40 46 50 40 M12 47 Q22 42 30 47 Q40 52 48 47',
 fern:'M30 50 L30 12 '+[16,21,26,31,36,41,46].map(y=>`M30 ${y} L${24-((y-12)/8)} ${y-4} M30 ${y} L${36+((y-12)/8)} ${y-4}`).join(' ')};
export const MG=[['round','#6f3b46','leaf','#efe3cf'],['square','#d9d2c2','star','#4a3a30'],['arch','#7c5236','leaf','#ecd9b8'],['round','#24324a','maple','#efe8da'],['square','#9fbcbc','flower','#f3ecdc'],['round','#a8c08e','fern','#f4f0e2'],['arch','#24324a','moon','#efe8da'],['flower','#5f6b6b','spiral','#2f3333'],['square','#e6dfcf','snail','#3a3330'],['drop','#b7c4b6','',''],['flower','#7a3f2c','spiral','#4a2618'],['round','#3a4d5c','leaf','#ece4d4'],['flower','#7c8a74','spiral','#3c4234'],['square','#c58c5e','flower','#6a3a1e']];
let gid=0;
export function cmag([sh,gz,des,cv],face){const id='cmg'+(gid++);return `<svg class="mg" viewBox="0 0 60 62" aria-hidden="true"><defs><clipPath id="${id}">${MSHAPE[sh]}</clipPath></defs>
 <g transform="translate(0 2.6)" fill="#cdb995">${MSHAPE[sh]}</g><g fill="${gz}" filter="url(#glz)">${MSHAPE[sh]}</g>
 <g clip-path="url(#${id})"><ellipse cx="20" cy="16" rx="16" ry="10" fill="#fff" opacity=".22"/></g>
 ${des?`<path d="${MDES[des]}" fill="none" stroke="${cv}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" filter="url(#crayontext)"/>`:''}
 ${face?'<circle cx="25" cy="40" r="1.3" fill="#2f2a2a"/><circle cx="35" cy="40" r="1.3" fill="#2f2a2a"/><path d="M26.5 46 Q30 43.5 33.5 46" stroke="#2f2a2a" stroke-width="1.2" fill="none" stroke-linecap="round"/>':''}</svg>`}
