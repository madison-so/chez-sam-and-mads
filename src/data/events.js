/* The four home cafés.
   To add a vlog: drop the .mp4 in public/media and set video: media('your-file.mp4') (and vposter for a still).
   To add photos: drop images in public/media and set src on the PHOTOS entries below. */
export const media = f => import.meta.env.BASE_URL + 'media/' + f;
export const svgURL=x=>'url(data:image/svg+xml,'+encodeURIComponent(x).replace(/\(/g,'%28').replace(/\)/g,'%29').replace(/'/g,'%27')+')';
const WOB="<filter id='f'><feTurbulence type='fractalNoise' baseFrequency='.08' numOctaves='2' seed='3'/><feDisplacementMap in='SourceGraphic' scale='3'/></filter>";
export const PAT={
 dots:svgURL(`<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44'>${WOB}<rect width='44' height='44' fill='#f3e6cf'/><g filter='url(#f)'><circle cx='6' cy='7' r='2.8' fill='#d4703c'/><circle cx='26' cy='5' r='2.3' fill='#8fa9c8'/><circle cx='17' cy='18' r='2.6' fill='#9cad60'/><circle cx='37' cy='16' r='2.9' fill='#d4703c'/><circle cx='5' cy='29' r='2.4' fill='#8fa9c8'/><circle cx='28' cy='30' r='2.7' fill='#e8c768'/><circle cx='15' cy='39' r='2.3' fill='#d4703c'/><circle cx='39' cy='38' r='2.5' fill='#9cad60'/></g></svg>`),
 blue:svgURL(`<svg xmlns='http://www.w3.org/2000/svg' width='15' height='60'>${WOB}<rect width='15' height='60' fill='#f8f1e6'/><path d='M2 -5 Q4 15 2.5 30 T3 65 L9 65 Q10 45 8.5 30 T9 -5Z' fill='#9fb6d1' filter='url(#f)'/></svg>`),
 gingham:svgURL(`<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36'>${WOB}<rect width='36' height='36' fill='#f3ead9'/><g stroke='#4b5335' stroke-opacity='.6' stroke-width='2.4' fill='none' filter='url(#f)'><path d='M-2 2 Q18 4 38 1.5'/><path d='M-2 19.5 Q18 17.5 38 20'/><path d='M2 -2 Q4 18 1.5 38'/><path d='M19.5 -2 Q17.5 18 20 38'/></g></svg>`),
 rum:svgURL(`<svg xmlns='http://www.w3.org/2000/svg' width='18' height='60'>${WOB}<rect width='18' height='60' fill='#f8f1e6'/><path d='M1 -5 Q3 15 1.5 30 T2 65 L10 65 Q11 45 9.5 30 T10 -5Z' fill='#5e3634' filter='url(#f)'/></svg>`)};
export const EVENTS=[
 {id:'sep',name:'perler & pastries',date:[2026,9,26],month:'september',motif:'perler',c:'#e8c768',m:'#d4703c',pat:PAT.blue,h:'#8fa9c8',video:media('vlog-sep.mp4'),vposter:media('vlog-sep-poster.webp'),invite:media('invite-sep.webp'),
  chk:'conic-gradient(#b9cbe0 25%,#f8f1e6 0 50%,#b9cbe0 0 75%,#f8f1e6 0) 0 0/36px 36px'},
 {id:'oct',name:'mocktails & magnets',date:[2026,10,29],month:'october',motif:'mocktail',c:'#a9bdd4',m:'#7d4a63',pat:PAT.dots,h:'#d4703c',video:'',invite:media('invite-oct.webp'),
  chk:'conic-gradient(#f6bd85 25%,#f8efe4 0 50%,#f6bd85 0 75%,#f8efe4 0) 0 0/40px 40px'},
 {id:'nov',name:'caffeine & coasters',date:[2026,11,25],month:'november',motif:'mug',c:'#a47864',m:'#583432',pat:PAT.gingham,h:'#4b5335',video:'',invite:media('invite-nov.webp'),
  chk:'conic-gradient(#a9b080 25%,#efe6b8 0 50%,#a9b080 0 75%,#efe6b8 0) 0 0/40px 40px'},
 {id:'dec',name:'the holly jolly hangout',date:[2026,12,11],month:'december',motif:'holly',c:'#9cad60',m:'#4b5335',pat:PAT.rum,h:'#583432',video:'',invite:media('invite-dec.mp4'),poster:media('invite-dec-poster.webp'),note:'fuzzy crafts + hot cocoa + potluck',
  chk:'repeating-linear-gradient(90deg,#5e7a55 0 14px,#efe6d8 14px 22px,#b8453a 22px 26px,#efe6d8 26px 34px)'}];
export const PHOTOS=EVENTS.flatMap(e=>[1,2,3].map(i=>({e,i,src:''})));

export const dOf = e => new Date(e.date[0], e.date[1] - 1, e.date[2]);
export const fmt = e => dOf(e).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
export const daysTo = e => { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((dOf(e) - t) / 864e5); };
export const reduceMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isVideo = f => /\.mp4$/.test(f);
