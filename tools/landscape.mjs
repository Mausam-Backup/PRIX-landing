// Rebuild the vector waterfront using npm run landscape. Values are in poster coordinates.
import {writeFileSync} from "node:fs";
let seed=7082;
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
const r=(a,b)=>Math.round(a+(b-a)*rand());
const pick=a=>a[r(0,a.length-1)];
let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 505">
<defs>
 <linearGradient id="water" x2="1" y2="0"><stop stop-color="#808dc4"/><stop offset=".17" stop-color="#f1a699"/><stop offset=".44" stop-color="#ffe7ad"/><stop offset=".55" stop-color="#ffe7ad"/><stop offset=".88" stop-color="#cf9cb4"/><stop offset="1" stop-color="#7182bd"/></linearGradient>
 <linearGradient id="pier" x2="0" y2="1"><stop stop-color="#fff5cd"/><stop offset="1" stop-color="#f9c491"/></linearGradient>
 <linearGradient id="haze" x2="1" y2="0"><stop stop-color="#493b7a"/><stop offset=".3" stop-color="#a85878"/><stop offset=".5" stop-color="#fb845c"/><stop offset=".7" stop-color="#99557b"/><stop offset="1" stop-color="#444174"/></linearGradient>
</defs>`;
const path=(d,f,o=1)=>{s+=`<path fill="${f}" opacity="${o}" d="${d}"/>`};
const line=(d,c,w=1,o=1)=>{s+=`<path fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}" d="${d}"/>`};
const rect=(x,y,w,h,c,o=1)=>path(`M${x} ${y}h${w}v${h}h-${w}Z`,c,o);
const grouped=new Map();
const dot=(d,c)=>grouped.set(c,(grouped.get(c)||"")+d);
function flush(o){for(const [color,d] of grouped)path(d,color,o);grouped.clear()}
// Static sky clouds are animated live in horizon.js; keep RNG steps intact for deterministic terrain.
for(const [x,y,w] of [[0,93,463],[170,123,378],[1140,157,478],[1480,75,380],[1510,123,403],[30,166,670],[942,220,660],[349,195,315],[100,135,135]]){
  for(let k=0;k<54;k++){
    const u=rand();
    Math.floor(w*u);Math.floor(u*7+rand()**2*20);
    r(10,96);r(35,109);r(0,4);
    pick(["#ffc295","#ffbf9d","#fb996c","#fff4c6"]);
  }
}
grouped.clear();
// Three ridgelines. The two sides of each peak catch different light.
for(let i=0;i<3;i++){
  const palette=[["#ffcba5","#f8b59a"],["#d392ab","#efa0a0"],["#7276b1","#8c75b5"]][i];
  let y=200+i*38;
  for(let x=-160;x<1800;){
    const nx=x+r(152,346);
    const h=Math.round(166+41*i+75*(1-Math.abs(x-900)/900)+r(-40,17));
    const px=x+r(60,139);
    const ny=h+r(47,83);
    const slope=(a,b,c,d)=>{
      let route="";
      for(let j=1;j<=26;j++){
        const t=j/26;
        route+=`L${Math.round(a+t*(c-a))} ${Math.round(b+t*(d-b)+(j===26?0:r(-3,3)))}`;
      }
      return route;
    };
    path(`M${x} ${y}`+slope(x,y,px,h)+slope(px,h,nx,ny)+`V372H${x}Z`,palette[0]);
    path(`M${px} ${h}`+slope(px,h,nx,ny)+`V372H${px+76}l-32 -42 19 -12Z`,palette[1]);
    x=nx;y=ny;
  }
}
const shore=333;
for(let depth=0;depth<3;depth++){
  const colors=[["#ed9478","#d2838a","#e88469"],["#a66993","#ae6083","#7d6da4"],["#545899","#444d87","#724879"]][depth];
  let x=260-depth*69;
  for(;x<1570+depth*66;){
    const w=r(10,36), height=r(14,112);
    const k=Math.max(0,1-Math.abs(x-895)/750);
    const h=Math.round(height*k*(1-depth*.21)+r(0,18));
    const y=shore-h;
    rect(x,y,w,h,pick(colors));
    rect(x,y,Math.round(w*.22),h,"#ffb075",.69);
    x+=w+r(0,5);
  }
}
const towers=[[498,26,61],[542,31,96],[587,36,71],[649,48,124],[705,34,175],[759,35,81],[806,44,103],[863,23,92],[934,27,97],[975,35,121],[1024,39,88],[1080,35,136],[1135,27,61],[1190,34,87],[1266,35,58],[1321,22,42]];
for(const [x,w,height] of towers){
  const y=shore-height;
  const c=pick(["#5f5397","#444c85","#495597","#8a497f","#a55875"]);
  const side=Math.round(w*.31), lit=x<900?x+w-side:x;
  rect(x,y,w,height,c);
  rect(lit,y,side,height,"#f98a61");
  const b=x===705?21:r(3,13);
  rect(x+3,y-b,w-6,b,c);
  if(height>100){
    rect(x+9,y-b-9,w-18,9,c);
    rect(x+Math.round(w/2),y-b-(x===705?62:22),2,(x===705?62:22),"#444274");
    line(`M${x+1} ${y}l${w-1} -10v10`,"#ffc299",1.3);
  }
  for(let col=2;col<w-2;col+=5){
    for(let row=4;row<height-3;row+=7)if(rand()>.5)dot(`M${x+col} ${y+row}h2v3h-2Z`,pick(["#ffd19c","#ffe5a8","#34356e"]));
  }
  flush(.61);
}
for(let x=0;x<1800;x+=r(4,14)){
  const y=shore-r(3,23);
  dot(`M${x} ${y}h19V334H${x}Z`,"url(#haze)");
}
flush(.92);
rect(0,shore,1800,179,"url(#water)");
for(let j=0;j<1800;j++){
  const x=r(-120,1800),y=r(335,505);
  const palette=Math.abs(x-871)<302?["#ffeac6","#fffbee","#fdbc7c","#ffd887"]:["#ffc7a2","#fff3c4","#f3a28d","#8685ba","#ffc2a3"];
  dot(`M${x} ${y}l${r(4,167)} ${r(0,2)}-${r(19,130)} ${r(0,4)}Z`,pick(palette));
}
flush(.54);
for(const [x,w] of towers){
  for(let i=0;i<24;i++)dot(`M${x+r(-10,9)} ${shore+r(2,57)}h${w+r(0,22)}l-9 2Z`,pick(["#85639e","#dd7c78"]));
}
flush(.29);
path("M893 332H907L1414 505H389Z","#464478",.77);
path("M895 332H905L1347 505H454Z","url(#pier)");
for(let i=0;i<96;i++){
  const x=r(457,1344);
  const v=r(20,100)*.01;
  const a=Math.round(900+(x-900)*v);
  dot(`M${x} 505L${a} ${332+Math.round(v*173)}L${x+r(1,3)} 505Z`,pick(["#ba707b","#ffedc6"]));
}
flush(.38);
for(let j=1;j<=10;j++){
 const a=(j/10)**2;
 const x=Math.floor(900-445*a);
 line(`M${x} ${332+Math.round(173*a)}H${1800-x}`,"#b46166",1,.34);
}
// Walkers, animals, birds, clouds, and water motion are rendered live in src/scripts/horizon.js.
s+="</svg>";
writeFileSync("assets/images/waterfront.svg",s);
