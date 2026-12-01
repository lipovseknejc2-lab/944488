/* ============ TAMIS · ART ============
   Ink line, one accent thread, and embroidery. Icons on a 24 grid. */
const escH=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f1=n=>Math.round(n*10)/10;
const ICON={
today:'M4 11L12 4.6L20 11M6.2 9.4V19.4H17.8V9.4M9.8 19.4V14.4C9.8 12.9 10.8 12 12 12S14.2 12.9 14.2 14.4V19.4',
learn:'M12 6.6C9.8 4.9 6.8 4.7 4 5.6V18.4C6.8 17.5 9.8 17.8 12 19.4C14.2 17.8 17.2 17.5 20 18.4V5.6C17.2 4.7 14.2 4.9 12 6.6ZM12 6.6V19.2',
cook:'M5 11H19V15.6C19 17.8 17.2 19.4 15 19.4H9C6.8 19.4 5 17.8 5 15.6ZM3 11.2H21M9.4 8.2C8.8 7 10.4 6.2 9.8 4.8M14.2 8.2C13.6 7 15.2 6.2 14.6 4.8',
track:'M7 4.5H17M8 4.5V7.2C6.8 8 6.2 9 6.2 10.4V18C6.2 19.2 7 20 8.2 20H15.8C17 20 17.8 19.2 17.8 18V10.4C17.8 9 17.2 8 16 7.2V4.5M6.4 13.4C8.4 12.4 9.6 14.4 11.8 13.6S15.6 12.6 17.6 13.4M10 16.6H10.01M13.6 17H13.61',
social:'M4.2 10.8C4.2 7.4 7 5.2 10.4 5.2S16.6 7.4 16.6 10.8S13.8 16.4 10.4 16.4C9.5 16.4 8.7 16.2 7.9 15.9L4.6 17L5.5 14.1C4.7 13.2 4.2 12.1 4.2 10.8ZM18.4 9.6C19.5 10.5 20 11.8 20 13.2C20 14.4 19.6 15.4 18.9 16.2L19.6 19L16.8 17.9C15 18.7 13 18.6 11.6 17.8',
plus:'M12 5.5V18.5M5.5 12H18.5',sliders:'M4 7.5H13M17 7.5H20M4 16.5H7M11 16.5H20M15 5.4a2.1 2.1 0 1 0 .1 0M9 14.4a2.1 2.1 0 1 0 .1 0',minus:'M5.5 12H18.5',search:'M4.8 10.8a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M15.2 15.2L19.6 19.6',
back:'M14.5 5L8 12L14.5 19',chevr:'M9.5 5L16 12L9.5 19',close:'M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5',
up:'M12 19V6M7 11L12 5.6L17 11',down:'M12 5V18M7 13L12 18.4L17 13',
send:'M4.5 11.6L19.5 4.6L15.2 19.4L11.6 13L4.5 11.6ZM11.6 13L19.5 4.6',
attach:'M15.6 8.2L9.4 14.4A1.8 1.8 0 0 0 11.9 17L18 10.8A3.7 3.7 0 0 0 12.8 5.6L6.6 11.8A5.4 5.4 0 0 0 14.2 19.4L18.8 14.8',
people:'M5.8 8.2a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0M3.4 19.4C4 16.4 6.2 14.6 9 14.6S14 16.4 14.6 19.4M16 5.6A2.8 2.8 0 0 1 16 11.2M17.6 14.6C19.4 15.2 20.4 16.8 20.8 19',
you:'M8.1 8.3a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0M5 20.2C5.8 16.8 8.6 14.8 12 14.8S18.2 16.8 19 20.2',
check:'M5.5 12.5L10 17L18.5 7.5',more:'M6 12H6.01M12 12H12.01M18 12H18.01',
trash:'M5.5 7H18.5M9.5 7V4.8H14.5V7M7.2 7L8 19.5H16L16.8 7',edit:'M5 19L5.6 15.4L15.8 5.2A2 2 0 0 1 18.8 8.2L8.6 18.4ZM14 7L17 10',
share:'M12 15V4.5M8 8.2L12 4.4L16 8.2M6 12.5V19.5H18V12.5',
play:'M8 5.5C12 7.8 15.4 9.8 18.5 12C15.4 14.2 12 16.2 8 18.5Z',pause:'M8.5 5.5V18.5M15.5 5.5V18.5',
timer:'M4 13.4a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M12 9.2V13.4L14.8 15M9.5 2.8H14.5M12 3V5.2',
scale:'M5 9H19L20.4 19.4H3.6ZM9 9C9 6.8 10.3 5 12 5S15 6.8 15 9M12 14.5L14 12M8.4 14.6C8.6 13 10.2 11.8 12 11.8',
temp:'M10 14.4V5.8A2 2 0 0 1 14 5.8V14.4A4 4 0 1 1 10 14.4ZM12 10V16.4',
knife:'M3.6 15.4C8 9.4 13.6 6 20.4 4.6C19.6 9.6 16.6 13.4 11.6 15.6ZM11.6 15.4L9.8 16.4L7 20.2L4.6 18.6L7.2 15',
whisk:'M14.4 9.6L19.8 4.2M14.4 9.6C10.8 8.4 6.2 11 4.8 14.8C3.6 18.2 6 20.6 9.4 19.4C13.2 18 15.8 13.4 14.4 9.6ZM14.4 9.6C11 12 8 15.4 6.8 19.2M14.4 9.6C12 13 8.8 16 5 17.4',
jar:'M7.6 4H16.4M8.6 4V6.6C7 7.6 6.4 8.8 6.4 10.6V18C6.4 19.2 7.2 20 8.4 20H15.6C16.8 20 17.6 19.2 17.6 18V10.6C17.6 8.8 17 7.6 15.4 6.6V4M9.4 12.4H14.6',
roll:'M12.4 12.2C13.6 12 14.2 13.4 13.2 14.2C11.8 15.3 9.6 14.2 9.6 12.2C9.6 9.8 11.8 8.6 13.8 9.2C16.6 10 17.4 13.4 15.8 15.8C13.8 18.8 9 18.8 6.8 15.8C4.4 12.4 5.4 7.4 9.2 5.4C14 3 20 6.4 20 12.4V19H12',
bread:'M4 12.6C4 8.4 7.6 6 12 6S20 8.4 20 12.6C20 14 19.2 14.6 18.4 14.8V18.4H5.6V14.8C4.8 14.6 4 14 4 12.6ZM8.6 10L10 12.2M12.4 9.6L13.8 11.8',
meat:'M13.6 4.6C17.6 4.6 20.2 7.4 19.6 11C19 14.4 15.8 15.4 13.4 15.2C11 15 10 16 8.8 17.8C7.2 20 4 19 4 16.2C4 14.6 4.8 13.8 5.4 12.4C6.6 8 9.4 4.6 13.6 4.6ZM13 8.6a2 2 0 1 0 2.6 2.6a2 2 0 1 0 -2.6 -2.6',
fish:'M3.6 12C6.4 7.8 9.8 6.4 13 6.8C15.6 7.2 17.4 9.4 18.2 10.4L20.8 7.8V16.2L18.2 13.6C17.4 14.6 15.6 16.8 13 17.2C9.8 17.6 6.4 16.2 3.6 12ZM8 10.8H8.01',
cheese:'M3.6 11L15 5.2C18 6 20 8.2 20.4 11V18.4H3.6ZM3.8 11H20.2M8 15H8.01M13.6 14.4a1.4 1.4 0 1 0 .1 0',
sauce:'M5 10.4H17.2C17.2 14.8 14.6 17.6 11 17.6S5 14.8 5 10.4ZM17 11.2L20.6 9.4M7.6 20H14.6M9 7.4C8.4 6.2 10 5.4 9.4 4M13 7.4C12.4 6.2 14 5.4 13.4 4',
leaf:'M5 19C5 10 10.6 5 19.4 4.6C19.8 13.6 15 19.4 5 19ZM5.2 18.8C8.6 14 11.6 11.4 15.4 8.8',
plate:'M3.6 14C3.6 9.4 7.4 6 12 6S20.4 9.4 20.4 14M2.8 14H21.2M5 17.4H19M12 6V4.4',
globe:'M3.6 12a8.4 8.4 0 1 0 16.8 0a8.4 8.4 0 1 0 -16.8 0M3.8 12H20.2M12 3.6C9.4 6 8.4 9 8.4 12S9.4 18 12 20.4C14.6 18 15.6 15 15.6 12S14.6 6 12 3.6',
dough:'M4 16.4C4 11.4 7.8 8.4 12.2 8.6C17 8.8 20 12 20 16.4C20 17.8 18.8 18.4 17.4 18.4H6.4C5 18.4 4 17.8 4 16.4ZM8 13C9.4 11.4 11 11 12.6 11.2',
bookmark:'M7 4.4H17V20L12 16.2L7 20Z',heart:'M12 19.4C6.8 15.8 4 12.8 4 9.4C4 6.8 6 5 8.4 5C10 5 11.4 5.9 12 7.4C12.6 5.9 14 5 15.6 5C18 5 20 6.8 20 9.4C20 12.8 17.2 15.8 12 19.4Z',
comment:'M4.4 12C4.4 7.8 7.8 5 12 5S19.6 7.8 19.6 12S16.2 19 12 19C10.8 19 9.7 18.8 8.7 18.3L4.6 19.4L5.7 15.8C4.9 14.7 4.4 13.4 4.4 12Z',
image:'M4.5 5.5H19.5V18.5H4.5ZM4.8 16L9.6 11.4L13 14.6L15.4 12.4L19.2 16M15.4 8.6H15.41',
file:'M6.5 3.8H14L17.5 7.3V20.2H6.5ZM14 4V7.6H17.4M9 12.6H15M9 15.8H13.2',
widget:'M4.5 5H10.5V11H4.5ZM13.5 5H19.5V8.6H13.5ZM13.5 11.6H19.5V19H13.5ZM4.5 14H10.5V19H4.5Z',
poll:'M5 6.5H15M5 12H19M5 17.5H11',list:'M9 7H19M9 12H19M9 17H19M4.6 6.8L5.4 7.6L6.8 6M4.6 11.8L5.4 12.6L6.8 11M5.4 17H5.41',
cart:'M3.6 5H6L8 15.4H17.4L19.6 8H6.6M9.4 19.2H9.41M16 19.2H16.01',
gear:'M9.2 12a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0M12 3.5V5.6M12 18.4V20.5M5.9 5.9L7.4 7.4M16.6 16.6L18.1 18.1M3.5 12H5.6M18.4 12H20.5M5.9 18.1L7.4 16.6M16.6 7.4L18.1 5.9',
sun:'M8.2 12a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0 -7.6 0M12 2.8V4.6M12 19.4V21.2M2.8 12H4.6M19.4 12H21.2M5.5 5.5L6.8 6.8M17.2 17.2L18.5 18.5M18.5 5.5L17.2 6.8M6.8 17.2L5.5 18.5',
moon:'M19 14.6A7.6 7.6 0 1 1 9.4 5C9 9.8 13.2 15 19 14.6Z',bell:'M6.5 16.6V11A5.5 5.5 0 0 1 17.5 11V16.6L19 18H5ZM10.2 20.4H13.8',
star:'M12 4L14.3 9.1L19.8 9.6L15.6 13.3L16.9 18.8L12 15.9L7.1 18.8L8.4 13.3L4.2 9.6L9.7 9.1Z',
clock:'M3.6 12a8.4 8.4 0 1 0 16.8 0a8.4 8.4 0 1 0 -16.8 0M12 7.4V12L15 14',
calendar:'M4.5 6.5H19.5V19.5H4.5ZM4.5 10.5H19.5M8.5 4V8M15.5 4V8',
verified:'M12 2.9L14.3 4.5L17.1 4.4L18 7L20.3 8.6L19.5 11.3L20.3 14L18 15.5L17.1 18.2L14.3 18.1L12 19.7L9.7 18.1L6.9 18.2L6 15.5L3.7 14L4.5 11.3L3.7 8.6L6 7L6.9 4.4L9.7 4.5ZM8.4 11.4L10.8 13.7L15.6 8.9',
info:'M12 20.5a8.5 8.5 0 1 0 0-17a8.5 8.5 0 1 0 0 17M12 11V16.2M12 7.8V8',
warn:'M12 4.4L21 19.4H3ZM12 10V14.2M12 16.8V17',
link:'M10.2 13.8A3.6 3.6 0 0 0 15.3 13.8L18.3 10.8A3.6 3.6 0 0 0 13.2 5.7L11.9 7M13.8 10.2A3.6 3.6 0 0 0 8.7 10.2L5.7 13.2A3.6 3.6 0 0 0 10.8 18.3L12.1 17',
ext:'M13 5H19V11M19 5L11 13M17 14V19H5V7H10',
flip:'M8 3.8H16C17 3.8 17.6 4.4 17.6 5.4V18.6C17.6 19.6 17 20.2 16 20.2H8C7 20.2 6.4 19.6 6.4 18.6V5.4C6.4 4.4 7 3.8 8 3.8ZM3.4 10C2.6 12 2.8 14 3.8 15.6M20.6 14C21.4 12 21.2 10 20.2 8.4M10.4 6H13.6',
sound:'M4.5 9.6H8L12.6 5.6V18.4L8 14.4H4.5ZM16 9C17.4 10.6 17.4 13.4 16 15M18.6 6.6C21.2 9.6 21.2 14.4 18.6 17.4',
mute:'M4.5 9.6H8L12.6 5.6V18.4L8 14.4H4.5ZM16 9.5L21 14.5M21 9.5L16 14.5',
download:'M12 4.5V15.2M7.8 11L12 15.2L16.2 11M5 15.6V19.4H19V15.6',upload:'M12 15.5V4.8M7.8 8.8L12 4.6L16.2 8.8M5 15V19.4H19V15',
copy:'M8.5 8.5H18.5V18.5H8.5ZM15.5 8.5V5.5H5.5V15.5H8.5',
patch:'M12 3.4C16.8 3.4 20.6 7.2 20.6 12S16.8 20.6 12 20.6S3.4 16.8 3.4 12S7.2 3.4 12 3.4ZM12 6.6C15 6.6 17.4 9 17.4 12S15 17.4 12 17.4S6.6 15 6.6 12S9 6.6 12 6.6M9.8 12.2L11.4 13.8L14.4 10.4',
spark:'M12 4C12.6 8.6 15.4 11.4 20 12C15.4 12.6 12.6 15.4 12 20C11.4 15.4 8.6 12.6 4 12C8.6 11.4 11.4 8.6 12 4Z',
grid:'M4.5 4.5H10.5V10.5H4.5ZM13.5 4.5H19.5V10.5H13.5ZM4.5 13.5H10.5V19.5H4.5ZM13.5 13.5H19.5V19.5H13.5Z',
resize:'M13.5 4.5H19.5V10.5M19.2 4.8L13.4 10.6M10.5 19.5H4.5V13.5M4.8 19.2L10.6 13.4',
chart:'M4.5 4.5V19.5H19.5M7.6 15.4L11 11.4L13.8 13.6L18.6 8',
flame:'M12 3.4C13 7 17.8 9 17.8 14C17.8 17.4 15.2 20.4 12 20.4S6.2 17.6 6.2 14.2C6.2 11.8 7.4 10.2 8.6 9C8.8 10.8 9.6 11.8 10.8 12C10 9 10.4 5.8 12 3.4Z'};
const ic=(k,sw=1.7,cls='')=>`<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[k]||ICON.spark}"/></svg>`;

/* ============ EMBROIDERY ============
   Every stitched thing is built the same way: a soft shadow on the cloth, a satin fill of short
   parallel stitches clipped to the shape, and an overlocked rim of radial stitches. */
let _uid=0;
const TH={coral:'var(--th-coral)',cream:'var(--th-cream)',mint:'var(--th-mint)',sky:'var(--th-sky)',ink:'var(--th-ink)',butter:'var(--th-butter)',green:'var(--th-green)',berry:'var(--th-berry)'};
const mix=(c,w,p)=>`color-mix(in srgb,${c} ${p}%,${w})`;
function satinRows(box,angle,gap,wid,c,seed=1){const[x,y,w,h]=box,cx=x+w/2,cy=y+h/2,R=Math.hypot(w,h)/2+2,a=angle*Math.PI/180,u=[Math.cos(a),Math.sin(a)],n=[-u[1],u[0]];let o='',i=0;
 for(let d=-R;d<=R;d+=gap,i++){const j=((i*37+seed*11)%7-3)*.09,col=i%3===0?mix(c,'#fff',86):i%3===1?c:mix(c,'#000',92);
  o+=`<line x1="${f1(cx+n[0]*d-u[0]*(R+j))}" y1="${f1(cy+n[1]*d-u[1]*(R+j))}" x2="${f1(cx+n[0]*d+u[0]*R)}" y2="${f1(cy+n[1]*d+u[1]*R)}" style="stroke:${col}" stroke-width="${wid}" class="st" data-i="${i}"/>`}
 return o}
function satin(d,box,color,{angle=35,gap=1.5,wid=1.7,rim=true,rimC,rimW=2.4,shadow=true,cls=''}={}){const id='s'+(++_uid);
 return`<g class="satin ${cls}">${shadow?`<path d="${d}" transform="translate(.5 1.3)" style="fill:var(--th-shadow)" stroke="none"/>`:''}<clipPath id="${id}"><path d="${d}"/></clipPath>
 <path d="${d}" style="fill:${mix(color,'#000',84)}" stroke="none"/><g clip-path="url(#${id})" stroke-linecap="round" fill="none">${satinRows(box,angle,gap,wid,color,_uid%9)}</g>
 ${rim?`<path class="rim" d="${d}" fill="none" style="stroke:${rimC||mix(color,'#000',78)}" stroke-width="${rimW}" stroke-dasharray="0.9 0.55"/><path d="${d}" fill="none" style="stroke:${mix(rimC||color,'#fff',55)}" stroke-width=".45" opacity=".7" stroke-dasharray="0.9 0.55"/>`:''}</g>`}
/* a running stitch: short raised dashes with their own shadow */
function running(d,color,{w=2,dash='3.4 2.4',cls='',shadow=true,len}={}){
 return`<g class="run ${cls}" fill="none" stroke-linecap="round" stroke-linejoin="round">${shadow?`<path d="${d}" transform="translate(.4 .9)" style="stroke:var(--th-shadow)" stroke-width="${w}" stroke-dasharray="${dash}" ${len?`pathLength="${len}"`:''}/>`:''}<path d="${d}" style="stroke:${color}" stroke-width="${w}" stroke-dasharray="${dash}" ${len?`pathLength="${len}"`:''}/><path d="${d}" transform="translate(-.2 -.35)" style="stroke:${mix(color,'#fff',45)}" stroke-width="${w*.3}" stroke-dasharray="${dash}" opacity=".8" ${len?`pathLength="${len}"`:''}/></g>`}
/* couched cord: a continuous thick thread with twist marks */
function cord(d,color,w=3,cls=''){return`<g class="cord ${cls}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" transform="translate(.5 1.1)" style="stroke:var(--th-shadow)" stroke-width="${w}"/><path class="c0" d="${d}" style="stroke:${mix(color,'#000',82)}" stroke-width="${w}"/><path class="c1" d="${d}" style="stroke:${color}" stroke-width="${w*.8}"/><path class="c2" d="${d}" style="stroke:${mix(color,'#fff',55)}" stroke-width="${w*.26}" stroke-dasharray="0.4 2.4" opacity=".75"/></g>`}
const knotDot=(x,y,r,c)=>`<g class="fknot"><circle cx="${x+.5}" cy="${y+1}" r="${r}" style="fill:var(--th-shadow)"/><circle cx="${x}" cy="${y}" r="${r}" style="fill:${mix(c,'#000',82)}"/><path d="M${x-r*.62} ${y}a${r*.62} ${r*.62} 0 1 1 ${r*.62} ${r*.62}a${r*.34} ${r*.34} 0 1 1 0 ${-r*.68}" fill="none" style="stroke:${mix(c,'#fff',62)}" stroke-width="${r*.34}" stroke-linecap="round"/></g>`;

/* ============ THE MARK ============
   Three shapes on a 100 grid: the sieve ring, which is also an embroidery hoop, left open at the top;
   a risen loaf (or cloche) inside it; and one French knot sitting in the opening. */
const M={ring:'M64 16.8A38 38 0 1 1 36 16.8',dome:'M24.5 69C24.5 52.6 35.9 40 50 40S75.5 52.6 75.5 69Z',stitch:'M31.2 64C32.4 54 40.2 46.6 50 46.6S67.6 54 68.8 64',knot:[50,13.4]};
function mark(size=48,{cls='mark',hoopC='currentColor',domeC=TH.coral,threadC=TH.coral,stitch=size>=56,flat}={}){
 return`<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-label="Tamis"><path class="m-ring" d="${M.ring}" pathLength="1" style="stroke:${hoopC}" stroke-width="8.5"/><path class="m-dome" d="${M.dome}" style="fill:${domeC}"/>${stitch?`<path class="m-stitch" d="${M.stitch}" style="stroke:var(--th-cream)" stroke-width="2.2" stroke-dasharray="4 4.6"/>`:''}<circle class="m-knot" cx="${M.knot[0]}" cy="${M.knot[1]}" r="7.2" style="fill:${threadC}"/></svg>`}
/* lettering: clean geometric lowercase from one line weight; the only play is the knot over the i */
const WORD={view:'0 4 214 72',strokes:['M14 14V56Q14 68 26 68M5 30H26','M76 48A19 19 0 1 0 38 48A19 19 0 1 0 76 48M76 29V68','M94 68V29M94 43C94 34 99.5 29 107 29S120 34 120 43V68M120 43C120 34 125.5 29 133 29S146 34 146 43V68','M164 29V68','M204 35.5C201 31 196.5 29 191 29C184.5 29 180 32.8 180 38.4C180 51.4 205 45.8 205 58.4C205 64.4 199.4 68 192.4 68C186.4 68 182 65.8 179 61.6'],dot:[164,13]};
function wordmark(w=180,{color=TH.ink,cls='word'}={}){
 return`<svg class="${cls}" width="${w}" height="${f1(w*72/214)}" viewBox="${WORD.view}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-label="tamis">${WORD.strokes.map((d,i)=>`<path class="w" style="--i:${i};stroke:${color}" d="${d}" stroke-width="8.4"/>`).join('')}<circle class="wdot" cx="${WORD.dot[0]}" cy="${WORD.dot[1]}" r="6.4" style="fill:${TH.coral}"/></svg>`}

/* ============ PATCHES: embroidered badges with three ranks ============
   Built the way a real patch is: twill cloth, filled shapes in directional satin stitch, back-stitched
   detail, French knots, and a thick overlocked edge. Rank II is edged in silver thread, rank III in gold. */
const SHAPES={round:'M50 4C75.4 4 96 24.6 96 50S75.4 96 50 96S4 75.4 4 50S24.6 4 50 4Z',
 shield:'M50 4C63 11 77 14 92 12C95 50 84 80 50 97C16 80 5 50 8 12C23 14 37 11 50 4Z',
 hex:'M50 3L91 26V74L50 97L9 74V26Z',
 square:'M21 6H79C88 6 94 12 94 21V79C94 88 88 94 79 94H21C12 94 6 88 6 79V21C6 12 12 6 21 6Z'};
const STEEL='#dfe7ea',STEEL2='#aebbc1',WOOD='#8a5a37',CRUST='#d99a4e',CRUST2='#b9762f',COPPER='#d57b4a',LEAF='#8ccf7a',LEAF2='#5cab5c',PLUM='#8d4b86',INKT='#173b36';
/* layer kinds: s satin fill [d,box,colour,angle], b back stitch [d,colour,width], k French knot [x,y,r,colour] */
const sa=(d,box,c,a=-30)=>['s',d,box,c,a],bk=(d,c,w=1.3)=>['b',d,c,w],kn=(x,y,r,c)=>['k',x,y,r,c];
const PATCHART={
 first:[sa('M17 63C17 55 31 52 50 52S83 55 83 63C83 71 69 76 50 76S17 71 17 63Z',[17,52,66,24],'#fbf6ea',0),bk('M27 63C27 58 37 57 50 57S73 58 73 63C73 68 63 70 50 70S27 68 27 63','#9fb4ae'),
  sa('M33 62C33 49 40 41 50 41S67 49 67 62C60 66 40 66 33 62Z',[33,41,34,25],'#ee8458',60),sa('M52 43C55 32 66 29 72 32C69 42 60 46 52 43Z',[52,30,20,16],LEAF,25),bk('M53 43C58 39 63 36 69 33',LEAF2,1),kn(41,52,2.4,'#fcf5e6'),
  bk('M30 40C27 35 33 32 30 26M42 34C39 29 45 26 42 20','#fcf5e6',1.6)],
 knife:[sa('M17 71C30 48 52 30 84 20C84 34 74 52 53 66Z',[17,20,67,51],STEEL,-38),sa('M17 71C34 62 60 46 84 20C84 34 74 52 53 66Z',[17,20,67,51],STEEL2,-38),bk('M22 68C40 56 62 42 80 24','#fff',1.2),
  sa('M52 66L58 61L67 70L60 76Z',[52,61,15,15],'#e9b949',45),sa('M60 76L67 70L83 83C85 87 80 91 76 89Z',[60,70,25,21],WOOD,40),kn(69,78,1.9,'#e9d3a6'),kn(76,84,1.9,'#e9d3a6')],
 starter:[sa('M32 41C32 37 35 36 37 34H63C65 36 68 37 68 41V75C68 79 65 81 61 81H39C35 81 32 79 32 75Z',[32,34,36,47],'#e8f4f6',88),sa('M33 53C41 46 47 58 56 51C61 47 65 50 67 52V75C67 78 65 80 61 80H39C35 80 33 78 33 75Z',[33,46,34,34],'#f3d58c',20),
  kn(42,64,2.6,'#fbeac0'),kn(55,61,1.9,'#fbeac0'),kn(60,71,2.9,'#fbeac0'),kn(47,73,1.7,'#fbeac0'),kn(50,55,1.5,'#fbeac0'),sa('M33 45H67V50H33Z',[33,45,34,5],'#e2574a',0),sa('M34 24H66C68 24 69 25 69 27V34H31V27C31 25 32 24 34 24Z',[31,24,38,10],'#ee7a55',90),bk('M38 40V74','#fff',1.4)],
 ferment:[sa('M22 62C16 44 28 26 50 24C72 26 84 44 78 62C72 76 62 80 50 80S28 76 22 62Z',[18,24,64,56],LEAF2,70),sa('M30 62C26 48 36 33 50 32C64 33 74 48 70 62C64 73 57 76 50 76S36 73 30 62Z',[28,32,44,44],LEAF,-55),sa('M39 62C37 52 43 43 50 42C57 43 63 52 61 62C58 69 54 71 50 71S42 69 39 62Z',[38,42,24,29],'#d6efb4',20),
  bk('M50 78C50 66 50 54 50 45M50 66C44 60 39 55 33 52M50 60C56 54 62 49 68 46M50 72C42 70 34 66 28 60M50 70C58 68 66 63 73 56','#f3fbe4',1.2),kn(76,30,2.4,'#d8f4ff'),kn(83,40,1.7,'#d8f4ff'),kn(70,21,1.5,'#d8f4ff')],
 bread:[sa('M15 64C15 45 31 33 50 33S85 45 85 64C85 71 80 74 73 74H27C20 74 15 71 15 64Z',[15,33,70,41],CRUST,25),sa('M16 66C30 70 70 70 84 66C83 72 79 74 73 74H27C21 74 17 72 16 66Z',[16,66,68,8],CRUST2,0),
  sa('M31 48C37 43 43 45 46 53C40 55 34 54 31 48Z',[31,43,15,12],'#fbe7bd',40),sa('M47 44C53 39 59 41 62 49C56 51 50 50 47 44Z',[47,39,15,12],'#fbe7bd',40),sa('M63 48C69 44 74 47 76 55C70 56 65 54 63 48Z',[63,44,13,12],'#fbe7bd',40),bk('M26 60l3 -2M36 63h3M52 62l3 1M66 63l3 -1','#8a521e',1)],
 sauce:[sa('M24 47H68V66C68 74 60 79 46 79S24 74 24 66Z',[24,47,44,32],COPPER,80),sa('M22 43H70V49H22Z',[22,43,48,6],'#f0a574',0),sa('M68 51L85 40C88 39 90 43 87 45L70 59Z',[68,40,20,19],'#7a4a30',40),bk('M30 55V68C32 73 36 75 40 75','#ffd7b8',1.8),
  bk('M36 37C32 32 40 29 36 22M48 37C44 31 52 28 48 19M59 37C55 33 62 30 59 25','#fcf5e6',1.7),kn(87,42,1.8,'#e9d3a6')],
 heat:[sa('M50 14C55 30 76 38 76 58C76 72 65 80 50 80S24 72 24 58C24 48 30 41 36 35C37 44 42 48 46 49C42 36 43 25 50 14Z',[24,14,52,66],'#e5533c',80),sa('M50 35C54 46 66 51 66 63C66 73 59 79 50 79S34 73 34 63C34 56 39 52 43 49C44 55 47 57 50 58C47 50 47 43 50 35Z',[34,35,32,44],'#f59a3c',70),sa('M50 54C55 61 60 64 60 70C60 76 55 79 50 79S40 76 40 70C40 65 46 62 50 54Z',[40,54,20,25],'#fbdc6a',60),
  sa('M18 79H82C80 86 72 88 66 88H34C28 88 20 86 18 79Z',[18,79,64,9],'#33474f',0),bk('M22 82H78','#8aa0a8',1)],
 share:[sa('M50 79C30 66 19 55 19 42C19 33 26 27 34 27C41 27 47 31 50 37C53 31 59 27 66 27C74 27 81 33 81 42C81 55 70 66 50 79Z',[19,27,62,52],'#ee7a55',45),bk('M27 41C27 36 31 33 35 33','#ffd9c9',2),
  bk('M36 53C42 62 58 62 64 53','#fcf5e6',2),kn(39,45,2.2,'#fcf5e6'),kn(61,45,2.2,'#fcf5e6'),kn(18,22,1.8,'#fbdc6a'),kn(82,21,2.2,'#fbdc6a'),kn(85,66,1.6,'#fbdc6a')],
 cheese:[sa('M17 49L64 29C75 32 83 40 83 49Z',[17,29,66,20],'#fbe38a',-18),sa('M17 49H83V73C83 75 81 76 79 76H21C19 76 17 75 17 73Z',[17,49,66,27],'#f3c443',88),bk('M17 49H83','#fff2bd',1.6),
  sa('M29 59a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z',[29,54,10,10],'#d69a22',0),sa('M52 66a6 5.4 0 1 0 12 0a6 5.4 0 1 0 -12 0Z',[52,60,12,11],'#d69a22',0),sa('M68 56a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0Z',[68,52,7,7],'#d69a22',0),sa('M48 40a4 2.6 0 1 0 8 0a4 2.6 0 1 0 -8 0Z',[48,37,8,6],'#d69a22',0)],
 scholar:[sa('M50 36C42 29 28 28 17 32V72C28 68 42 69 50 76Z',[17,28,33,48],'#fbf6ea',4),sa('M50 36C58 29 72 28 83 32V72C72 68 58 69 50 76Z',[50,28,33,48],'#f2ead8',-4),bk('M50 36V76',INKT,1.4),
  bk('M23 41C30 39 37 40 44 43M23 49C30 47 37 48 44 51M23 57C30 55 37 56 44 59M56 43C63 40 70 39 77 41M56 51C63 48 70 47 77 49M56 59C63 56 70 55 77 57','#7a8f89',1.1),sa('M66 27H75V50L70.5 45L66 50Z',[66,27,9,23],'#ee7a55',90)],
 roll:[sa('M19 63C19 45 33 31 51 31S81 45 81 61C81 74 70 80 59 80H31C24 80 19 73 19 63Z',[19,31,62,49],'#c97b3f',30),sa('M30 59C30 48 39 41 50 41S70 49 70 60C70 69 62 73 54 73S30 69 30 59Z',[30,41,40,32],'#f7dc96',-20),
  bk('M51 58C54 56 57 59 55 62C52 66 45 64 44 59C44 52 52 49 58 52C65 56 64 66 57 69C49 73 38 69 37 59','#c0362f',3),kn(30,40,1.8,'#fcf5e6'),kn(72,38,1.8,'#fcf5e6')],
 table:[sa('M16 55H84C82 72 68 82 50 82S18 72 16 55Z',[16,55,68,27],'#fbf6ea',70),bk('M23 62C38 68 62 68 77 62',"#ee7a55",2.2),sa('M24 54C28 40 39 34 50 34S72 40 76 54Z',[24,34,52,20],'#f3c443',-40),kn(40,47,3,'#e2574a'),kn(56,43,2.6,LEAF2),kn(62,50,3,'#e2574a'),
  bk('M60 33L84 14M66 35L89 20','#d8b88a',2.6),bk('M33 31C30 26 36 23 33 17M45 29C42 24 48 21 45 15','#fcf5e6',1.6)]};
const PATCH_BG={first:['#4f93c4','round'],knife:['#245c4e','shield'],starter:['#3d9e86','round'],ferment:['#1f6b55','hex'],bread:['#c8573a','square'],sauce:['#6d57a8','round'],heat:['#22353c','shield'],share:['#3f7fb8','hex'],cheese:['#2f8f7c','square'],scholar:['#5b4a92','shield'],roll:['#8a3f4a','round'],table:['#24607a','hex']};
const EDGE={1:['#f1e7cf','#c9b98f'],2:['#dfe8ee','#93a6b3'],3:['#f4c95a','#b4812a']};
const RANKN=['','I','II','III'];
function patch(id,size=84,earned=true,rank){const[bg,sh]=PATCH_BG[id]||['#4f93c4','round'],d=SHAPES[sh],art=PATCHART[id]||PATCHART.share;
 if(!earned)return`<svg class="patch locked" width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}" stroke-width="1.6" stroke-dasharray="4 4"/>${art.filter(a=>a[0]!=='k').map(a=>`<path d="${a[1]}" stroke-width="1.2" stroke-dasharray="2.4 3"/>`).join('')}</svg>`;
 const r=rank||(typeof S!=='undefined'&&S&&S.ranks&&S.ranks[id])||1,[e1,e2]=EDGE[r],cl='pc'+(++_uid),big=size>=60;
 const weave=[...Array(26)].map((_,i)=>`<path d="M${i*8-100} 100L${i*8} 0" style="stroke:${i%2?'#fff':'#000'}" stroke-width="2.2" opacity="${i%2?.07:.09}"/>`).join('')+[...Array(18)].map((_,i)=>`<path d="M0 ${i*6+2}H100" style="stroke:#fff" stroke-width=".5" opacity=".08" stroke-dasharray="1.4 2.2"/>`).join('');
 const layer=a=>a[0]==='s'?satin(a[1],a[2],a[3],{angle:a[4],gap:1.45,wid:1.75,rimW:1.7}):a[0]==='b'?running(a[1],a[2],{w:a[3],dash:'3.6 .7'}):knotDot(a[1],a[2],a[3],a[4]);
 return`<svg class="patch r${r}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><clipPath id="${cl}"><path d="${d}"/></clipPath><path d="${d}" style="fill:${bg}"/><g clip-path="url(#${cl})" fill="none">${weave}<ellipse cx="38" cy="28" rx="46" ry="34" style="fill:#fff;stroke:none" opacity=".09"/><path d="${d}" style="stroke:#000" stroke-width="17" opacity=".2"/></g>
 <g fill="none">${running(d,e1,{w:1.1,dash:'2.6 2.2'}).replace('<g class="run "','<g class="run" transform="translate(8.5 8.5) scale(.83)"')}</g>${art.map(layer).join('')}
 <g fill="none" stroke-linejoin="round"><path d="${d}" style="stroke:${e2}" stroke-width="6.4"/><path d="${d}" style="stroke:${e1}" stroke-width="5.4" stroke-dasharray="1.35 .8"/><path d="${d}" style="stroke:#fff" stroke-width="1.4" stroke-dasharray="1.35 .8" opacity=".55" transform="translate(-.35 -.55)"/></g>
 ${big?`<g><path d="M36 83H64L61 89L64 95H36L39 89Z" style="fill:${e1};stroke:${e2}" stroke-width="1"/>${[...Array(r)].map((_,i)=>`<path d="M${50-(r-1)*3.4+i*6.8} 86V92" style="stroke:${INKT}" stroke-width="2.4" stroke-linecap="round"/>`).join('')}</g>`:''}</svg>`}

/* ============ THE COOK: a posed figure with true proportions ============
   Segment lengths are fixed fractions of stature (after Drillis and Contini), joints are solved with
   two-bone inverse kinematics, so limbs never stretch and elbows and knees only bend one way.
   Units: stature = 100, floor at y = 0, up is negative, the cook faces right. */
const BODY={H:100,head:6.4,neck:4.2,shoulderH:81.8,hipH:53,upper:18.6,fore:14.6,hand:5.4,thigh:24.5,shank:24.6,ankleH:3.9,foot:11,counterH:55};
const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1]],len:a=>Math.hypot(a[0],a[1]),mul:(a,k)=>[a[0]*k,a[1]*k]};
/* returns the middle joint; side +1 or -1 chooses which way it bends */
function ik(root,target,a,b,side){const d=V.sub(target,root),L=Math.max(Math.abs(a-b)+.01,Math.min(a+b-.01,V.len(d))),u=V.mul(d,1/(V.len(d)||1)),x=(a*a-b*b+L*L)/(2*L),h=Math.sqrt(Math.max(0,a*a-x*x));
 const mid=[root[0]+u[0]*x-u[1]*h*side,root[1]+u[1]*x+u[0]*h*side],end=[root[0]+u[0]*L,root[1]+u[1]*L];return{mid,end}}
function skeleton(p){const lean=(p.lean||0)*Math.PI/180,hip=[p.hipX||0,-(BODY.hipH-(p.drop||0))],T=BODY.shoulderH-BODY.hipH,
 sh=[hip[0]+Math.sin(lean)*T,hip[1]-Math.cos(lean)*T],ha=lean+(p.nod||0)*Math.PI/180,
 neck=[sh[0]+Math.sin(lean)*BODY.neck,sh[1]-Math.cos(lean)*BODY.neck],head=[neck[0]+Math.sin(ha)*BODY.head,neck[1]-Math.cos(ha)*BODY.head];
 const arm=(t)=>{const s=ik(sh,t,BODY.upper,BODY.fore+BODY.hand*.5,p.elbow||1);const dir=V.sub(s.end,s.mid),n=V.mul(dir,1/V.len(dir)),wrist=V.add(s.mid,V.mul(n,BODY.fore));return{sh,elbow:s.mid,wrist,grip:s.end}};
 const leg=(ax)=>{const an=[ax,-BODY.ankleH],s=ik(hip,an,BODY.thigh,BODY.shank,-1);return{hip,knee:s.mid,ankle:s.end}};
 return{hip,sh,neck,head,ha,near:arm(p.near),far:arm(p.far),legN:leg((p.footN??3.4)),legF:leg((p.footF??-2.6)),p}}
const P2=q=>f1(q[0])+' '+f1(q[1]);
/* a limb as one slightly bowed gesture stroke that still passes exactly through its joints */
const bow=(a,b,k)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],d=V.sub(b,a),L=V.len(d)||1;return`Q${f1(m[0]-d[1]/L*k)} ${f1(m[1]+d[0]/L*k)} ${P2(b)}`};
function cookPaths(sk){const{hip,sh,head,neck,ha}=sk,R=BODY.head,hx=head[0],hy=head[1];
 const at=(deg,r=R)=>{const a=(deg*Math.PI/180)+ha;return[hx+Math.sin(a)*r,hy-Math.cos(a)*r]};
 const headD=`M${P2(at(20))}C${P2(at(75,R*1.18))} ${P2(at(130,R*1.14))} ${P2(at(180))}C${P2(at(232,R*1.16))} ${P2(at(300,R*1.14))} ${P2(at(352,R*1.02))}`;
 const nose=`M${P2(at(90,R*1.04))}L${P2(at(101,R*1.17))}`;
 const hat=`M${P2(at(-52,R*1.02))}C${P2(at(-20,R*1.18))} ${P2(at(20,R*1.18))} ${P2(at(54,R*1.02))}M${P2(at(-46,R*1.06))}C${P2(at(-70,R*1.9))} ${P2(at(-30,R*2.25))} ${P2(at(-10,R*1.95))}C${P2(at(2,R*2.42))} ${P2(at(34,R*2.2))} ${P2(at(30,R*1.86))}C${P2(at(62,R*2.05))} ${P2(at(70,R*1.4))} ${P2(at(48,R*1.06))}`;
 const torso=`M${P2(neck)}${bow(neck,sh,0)}${bow(sh,hip,2.6)}`;
 const apron=`M${P2([hip[0]+2.6,hip[1]-7])}C${P2([hip[0]+7.6,hip[1]+1])} ${P2([hip[0]+7.4,hip[1]+11])} ${P2([hip[0]+7.8,hip[1]+19])}L${P2([hip[0]+4.6,hip[1]+19.4])}`;
 const arm=a=>{const t=V.sub(a.grip,a.wrist),n=V.mul(t,1/(V.len(t)||1)),tip=V.add(a.grip,V.mul(n,1.6));return`M${P2(a.sh)}${bow(a.sh,a.elbow,1.1)}${bow(a.elbow,a.wrist,.8)}Q${P2([a.grip[0]-n[1]*2,a.grip[1]+n[0]*2])} ${P2(tip)}Q${P2([a.grip[0]+n[1]*1.4,a.grip[1]-n[0]*1.4])} ${P2([a.wrist[0]+n[0]*1.4,a.wrist[1]+n[1]*1.4])}`};
 const leg=l=>`M${P2(l.hip)}${bow(l.hip,l.knee,-1.2)}${bow(l.knee,l.ankle,.9)}Q${P2([l.ankle[0],0])} ${P2([l.ankle[0]+BODY.foot*.45,0])}L${P2([l.ankle[0]+BODY.foot*.72,-.3])}`;
 return{headD,nose,hat,torso,apron,armN:arm(sk.near),armF:arm(sk.far),legN:leg(sk.legN),legF:leg(sk.legF)}}
/* cooking poses. t runs in seconds; every moving hand follows a smooth periodic path */
const CH=-BODY.counterH,S_=Math.sin,C_=Math.cos,TAU=Math.PI*2;
const bench=(x0=9,x1=50)=>`M${x0} ${CH}H${x1}M${x0+3} ${CH}V0M${x1-3} ${CH}V0M${x0+3} -14H${x1-3}`;
const POSES={
 chop:t=>{const u=(t*2.2)%1,lift=Math.max(0,S_(u*TAU))*5.2,slide=((t*.35)%1)*3;return{lean:10,nod:16,near:[25,CH-5.6-lift],far:[31-slide,CH-3.4],
  ink:(sk)=>bench()+`M17 ${CH}V${CH-1.8}H46V${CH}`,acc:(sk)=>{const g=sk.near.grip;return`M${P2([g[0]-1,g[1]+.4])}L${P2([g[0]+4,g[1]+1.4])}L${f1(g[0]+17)} ${f1(CH-2.2-lift*.18)}C${f1(g[0]+12)} ${f1(g[1]+4)} ${f1(g[0]+8)} ${f1(g[1]+4.6)} ${f1(g[0]+4)} ${f1(g[1]+4.2)}Z`},
  extra:()=>`M38 ${CH-2}C39 ${CH-6} 46 ${CH-5.4} 45 ${CH-2}M36.6 ${CH-2}v-2.4M34.2 ${CH-2}v-2.2`}},
 knead:t=>{const s=(1-C_(t*3.4))/2;return{lean:12+s*9,nod:12,hipX:s*1.5,footN:8,footF:-8,near:[20+s*11,CH-6+s*1.6],far:[21+s*10,CH-5.4+s*1.4],
  ink:()=>bench(),acc:()=>`M${f1(18-s*1)} ${CH}C${f1(19+s*2)} ${f1(CH-9+s*4)} ${f1(30+s*5)} ${f1(CH-9+s*4.4)} ${f1(36+s*6)} ${CH}Z`}},
 whisk:t=>{const a=t*8;return{lean:7,nod:18,near:[26+C_(a)*3,CH-14+S_(a)*1.1],far:[36,CH-9],
  ink:()=>bench()+`M19 ${CH-10}C20 ${CH-2} 24 ${CH} 29 ${CH}S38 ${CH-2} 39 ${CH-10}M17.6 ${CH-10}H40.4`,
  acc:sk=>{const g=sk.near.grip,x=29+C_(a)*5.5,y=CH-3.6+S_(a)*1;return`M${P2(g)}L${f1((g[0]+x)/2+.6)} ${f1((g[1]+y)/2)}M${f1((g[0]+x)/2+.6)} ${f1((g[1]+y)/2)}C${f1(x-5)} ${f1(y-3)} ${f1(x-3.4)} ${f1(y+2.6)} ${f1(x)} ${f1(y+2)}C${f1(x+3.4)} ${f1(y+2.6)} ${f1(x+5)} ${f1(y-3)} ${f1((g[0]+x)/2+.6)} ${f1((g[1]+y)/2)}L${f1(x)} ${f1(y+2)}`}}},
 stir:t=>{const a=t*3.2;return{lean:6,nod:14,near:[27+C_(a)*3.2,CH-19+S_(a)*1.2],far:[19,CH-9],
  ink:()=>bench()+`M21 ${CH-13}V${CH-2}Q21 ${CH} 24 ${CH}H37Q40 ${CH} 40 ${CH-2}V${CH-13}M19.4 ${CH-13}H41.6M21 ${CH-9}H15`,
  acc:sk=>`M${P2(sk.near.grip)}L${f1(31+C_(a)*5)} ${f1(CH-5+S_(a))}`,extra:()=>[0,1,2].map(i=>{const k=(t*.55+i/3)%1;return`M${f1(25+i*6)} ${f1(CH-16-k*13)}c-2 -2 2 -3 0 -5`}).join('')}},
 taste:t=>{const k=(1-C_(t*1.5))/2,mx=11,my=-84;return{lean:3+k*2,nod:6-k*6,near:[24+(mx-24)*k*.82+k*1.5,CH-13+(my-(CH-13))*k*.8],far:[24,CH-8],
  ink:()=>bench()+`M22 ${CH-11}V${CH-2}Q22 ${CH} 25 ${CH}H36Q39 ${CH} 39 ${CH-2}V${CH-11}M20.6 ${CH-11}H40.4`,acc:sk=>{const g=sk.near.grip;return`M${P2(g)}l-5 -1.4M${f1(g[0]-5)} ${f1(g[1]-1.4)}c-1 -2 -5 -1.6 -4.6 .4c.4 1.8 3.6 1.8 4.6 -.4`}}},
 plate:t=>{const s=(1-C_(t*1.3))/2;return{lean:15+s*2,nod:20,near:[28+s*3,CH-9+s*3],far:[19,CH-3],
  ink:()=>bench()+`M22 ${CH-1.6}C26 ${CH} 40 ${CH} 44 ${CH-1.6}M24.5 ${CH-1.4}H41.5M30 ${CH-2}C31 ${CH-5.4} 36 ${CH-5.4} 37 ${CH-2}`,
  acc:sk=>{const g=sk.near.grip;return`M${P2(g)}L${f1(g[0]+3.4)} ${f1(g[1]+4.6)}M${f1(g[0]-.8)} ${f1(g[1]+.8)}l3.4 4.6`},extra:()=>`M33 ${CH-5}c-1.4 -2.4 1 -4 3 -3.4c-.2 2 -1.4 3 -3 3.4`}},
 read:t=>({lean:1,nod:12+S_(t*.8)*1.5,elbow:1,near:[17,-67],far:[20,-68+S_(t*.8)*.5],ink:()=>'',
  acc:sk=>{const g=sk.near.grip;return`M${f1(g[0]-2)} ${f1(g[1]+2)}L${f1(g[0]+1)} ${f1(g[1]-9)}C${f1(g[0]+4)} ${f1(g[1]-10.4)} ${f1(g[0]+6)} ${f1(g[1]-9.6)} ${f1(g[0]+8.4)} ${f1(g[1]-10)}L${f1(g[0]+5)} ${f1(g[1]+1.4)}C${f1(g[0]+2.4)} ${f1(g[1]+1.8)} ${f1(g[0]+.4)} ${f1(g[1]+.8)} ${f1(g[0]-2)} ${f1(g[1]+2)}`}}),
 jar:t=>{const b=S_(t*1.1)*1.2;return{lean:4,nod:10+b,near:[23,-72+b*.4],far:[28,-66+b*.4],ink:()=>bench(18,52)+`M34 ${CH}v-9h8v9`,
  acc:sk=>{const g=sk.far.grip,x=g[0]-3,y=g[1]+3;return`M${f1(x)} ${f1(y)}v-11q0 -1.6 1.6 -2v-1.8h6v1.8q1.6 .4 1.6 2v11q0 1.4 -1.4 1.4h-6.4q-1.4 0 -1.4 -1.4M${f1(x+.6)} ${f1(y-6)}q2.4 -1.4 4.4 0t3.8 0`},
  extra:sk=>{const g=sk.far.grip;return[0,1,2].map(i=>{const k=(t*.4+i/3)%1;return`M${f1(g[0]-1+i*2.2)} ${f1(g[1]+1-k*6)}h.2`}).join('')}}},
 wave:t=>({lean:-1,nod:-2,near:[16+S_(t*4)*2.4,-96+C_(t*4)*.6],far:[1,-48],elbow:1,footN:6,footF:-6,ink:()=>'',acc:sk=>{const g=sk.near.grip;return`M${f1(g[0]+5)} ${f1(g[1]-3)}q2.4 2 2 5M${f1(g[0]+7.6)} ${f1(g[1]-6)}q4 3 3.4 8.4`}}),
 serve:t=>{const b=S_(t*1.4)*.7;return{lean:2,nod:2,near:[24,-66+b],far:[21,-64.6+b],footN:9,footF:-6,ink:()=>'',
  acc:sk=>{const g=sk.near.grip,y=g[1]-1.4;return`M${f1(g[0]-6)} ${f1(y)}H${f1(g[0]+17)}M${f1(g[0]-2)} ${f1(y-1)}C${f1(g[0]-1)} ${f1(y-11)} ${f1(g[0]+12)} ${f1(y-11)} ${f1(g[0]+13)} ${f1(y-1)}M${f1(g[0]+5.5)} ${f1(y-9)}v-2`}}}};
function cookSVG(pose,t=0,{cls='cookfig',vb='-24 -116 80 120',ink='currentColor',acc='var(--accent)',sw=1.7,inner=false}={}){const p=(POSES[pose]||POSES.wave)(t),sk=skeleton(p),c=cookPaths(sk);
 const path=(d,extra='')=>d?`<path d="${d}" ${extra}/>`:'';
 const g=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g style="stroke:${ink}" stroke-width="${sw*.72}" opacity=".42">${path(c.legF)}${path(c.armF)}</g><g style="stroke:${ink}" stroke-width="${sw}">${path(c.headD)}${path(c.nose)}${path(c.torso)}${path(c.apron,'opacity=".6"')}${path(c.legN)}${path(p.ink&&p.ink(sk),'opacity=".75"')}${path(p.extra&&p.extra(sk),'opacity=".55"')}${path(c.armN)}</g><g style="stroke:${acc}" stroke-width="${sw}">${path(c.hat)}${path(p.acc&&p.acc(sk))}</g></g>`;
 return inner?g:`<svg class="${cls}" viewBox="${vb}" data-pose="${pose}" aria-hidden="true">${g}</svg>`}

/* ---- avatars: hat or hair and shoulders, no face ---- */
const HAIR=['M13 19C12 11 17 7 21 7C26 7 29.5 11 28 19','M12.5 21C11 12 15 7.5 20.5 7.5C26.5 7.5 30 12.5 28 24C27 20 25 16 23 15C20 18 16 19 12.5 21','M14 15C14 9 18 7 21 7.5C26 8 28 11.5 27.5 16C24 15 20 13 18 11C17 13 16 14.5 14 15','M14 12.6C10.6 11.6 11.4 5.6 15.6 6.4C16.4 2.6 23.6 2.4 24.8 6C29.4 4.8 30.6 11 26.6 12.6L26.4 15H14.2Z','M14 14C12 9 17 6 20 8C21 4 27 4 26 9C30 9 29 15 26 15'];
const AVC=['var(--accent)','var(--blue)','var(--green)','var(--yellow)','var(--red)','var(--violet)'];
function avatar(p,size=40,cls=''){const f=(p&&p.fig)||{h:0,c:1};return`<span class="av ${cls}" style="--ac:${AVC[(f.c||0)%AVC.length]};width:${size}px;height:${size}px"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${HAIR[(f.h||0)%HAIR.length]}"/><path d="M15.4 17C15.6 21.4 17.8 24 20.6 24S25.4 21.4 25.6 17"/><path d="M9 36C10 30.4 14 27.6 20.4 27.6S31 30.4 32 36"/></svg></span>`}

/* ---- posters ---- */
const POSTERS=[
 {id:'serve',pose:'serve',at:.6,t:'Cook for someone.',s:'THE TABLE · TAMIS',acc:'#e9724c',dark:false,wash:'#bfe9d3'},
 {id:'knead',pose:'knead',t:'Give dough\nits time.',s:'BREAD · TAMIS',acc:'#e9724c',dark:false,wash:'#c3e3f7'},
 {id:'chop',pose:'chop',t:'Slow hands,\neven cuts.',s:'KNIFE SKILLS · TAMIS',acc:'#4fc99a',dark:true,wash:'#1f4a3d'},
 {id:'jar',pose:'jar',t:'Something is\nalive in there.',s:'FERMENTATION · TAMIS',acc:'#2f9e6e',dark:false,wash:'#d8f0c4'},
 {id:'taste',pose:'taste',at:2.1,t:'Taste, then\ntaste again.',s:'SEASONING · TAMIS',acc:'#7fc4ee',dark:true,wash:'#1d3d55'},
 {id:'whisk',pose:'whisk',t:'Air is an\ningredient.',s:'EMULSIONS · TAMIS',acc:'#d99a1b',dark:false,wash:'#ffe7ab'},
 {id:'plate',pose:'plate',t:'Leave room on\nthe plate.',s:'FINE DINING · TAMIS',acc:'#f08a66',dark:true,wash:'#4d2c22'},
 {id:'read',pose:'read',t:'Read it all\nbefore you start.',s:'MISE EN PLACE · TAMIS',acc:'#7c66d6',dark:false,wash:'#ddd6f6'}];
function posterSVG(po){const bg=po.dark?'#132422':'#f2f6ef',ink=po.dark?'#eaf5f0':'#17322e',mu=po.dark?'#8fb0a8':'#5f7a74';
 return`<svg class="poster" viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" font-family="Newsreader, Georgia, serif" role="img" aria-label="${escH(po.t.replace('\n',' '))}"><rect width="300" height="400" fill="${bg}"/><ellipse cx="162" cy="150" rx="104" ry="92" fill="${po.wash}" opacity=".85"/><ellipse cx="128" cy="172" rx="74" ry="66" fill="${po.wash}" opacity=".45"/>
 <path d="M14 14H286V386H14Z" fill="none" stroke="${po.acc}" stroke-width="1.4" stroke-dasharray="6 5" stroke-linecap="round" opacity=".7"/>
 <g transform="translate(116 272) scale(2.14)">${cookSVG(po.pose,po.at??.6,{inner:true,ink,acc:po.acc,sw:1.25})}</g>
 <path d="M46 273C100 271 190 275 256 272" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>
 <text x="30" y="${po.t.includes('\n')?310:326}" font-size="27" fill="${ink}" letter-spacing="-.3">${po.t.split('\n').map((l,i)=>`<tspan x="30" dy="${i?30:0}">${escH(l)}</tspan>`).join('')}</text>
 <text x="30" y="366" font-size="9" fill="${mu}" letter-spacing="2.2" font-family="Instrument Sans, Helvetica, sans-serif" font-weight="600">${escH(po.s)}</text>
 <g transform="translate(236 334) scale(.42)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${M.ring}" stroke="${ink}" stroke-width="8.5"/><path d="${M.dome}" fill="${po.acc}"/><circle cx="${M.knot[0]}" cy="${M.knot[1]}" r="7.2" fill="${po.acc}"/></g></svg>`}
