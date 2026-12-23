/* Optional illustration source. Run with node tools/draw.mjs to refresh the inline SVG.
   Geometry is in diagram coordinates. North and east recede at the same pitch. */
import { readFileSync as read, writeFileSync as write, existsSync } from "node:fs";
const logo = "M9.5 3.5H16V19.7H18.2C22.2 19.7 24.8 17.5 24.8 14H31.3C31.3 21.3 25.8 26.2 18.2 26.2H16V32.5H9.5ZM28.05 3.20C30.48 3.20 32.45 5.17 32.45 7.60C32.45 10.03 30.48 12.00 28.05 12.00C25.62 12.00 23.65 10.03 23.65 7.60C23.65 5.17 25.62 3.20 28.05 3.20Z";
const list = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join("");
const gradient = (id,stops,y=false) => `<linearGradient id="px-${id}" x2="${y?0:1}" y2="${y?1:0}">${stops.map(([pct,color,alpha=1])=>`<stop offset="${pct}%" stop-color="#${color}" stop-opacity="${alpha}"/>`).join("")}</linearGradient>`;
const blur = (id,n) => `<filter id="px-${id}" x="-60%" y="-80%" width="220%" height="260%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${n}"/></filter>`;
const defs = `
  ${gradient("white",[[0,"fff"],[60,"fbf9fe"],[96,"f3eef8"],[100,"ece6f4"]],true)}
  ${gradient("metal",[[0,"d9cfe2"],[1,"fcfaff"],[4,"e9e2f0"],[28,"f1f2f4"],[46,"ded7e5"],[49,"e4e5e8"],[51,"cfc5db"],[54,"c6b7ce"],[91,"e4dbee"],[97,"d4c9e3"],[99,"ece6f4"],[100,"bbbcc0"]])}
  ${gradient("glass",[[0,"9fa1a6"],[1,"fff"],[2,"d9cee2"],[9,"f8f9fa"],[43,"c4c6ca"],[48,"f3f4f5"],[50,"fff"],[53,"b4a2be"],[75,"c6c8cc"],[95,"f7f7f8"],[98,"c2c4c8"],[100,"fff"]])}
  ${gradient("ember",[[0,"f5ff9a"],[18,"e9fb63"],[56,"daf843"],[100,"c2ed1d"]],true)}
  ${gradient("core",[[0,"a1c506"],[2,"ebfd69"],[6,"d8f42e"],[20,"c1e20d"],[41,"b6dc09"],[47,"a7ca07"],[50,"c9ef18"],[53,"a2c109"],[60,"8da805"],[94,"a7ce07"],[98,"d0e91d"],[100,"879e0c"]])}
  ${gradient("gloss",[[0,"fff",.46],[14,"fff",.12],[64,"fff",0],[97,"ffd49f",.13],[100,"ffe8c3",.65]])}
  ${gradient("reflect",[[0,"bcd70c",0],[30,"a6b622",.18],[50,"b4cd04",.75],[90,"e9ff5a",0]],true)}
  ${blur("ambient",19)}${blur("soft",9)}${blur("contact",3)}${blur("tiny",1)}
  <pattern id="px-dots" width="32" height="18" patternUnits="userSpaceOnUse"><path d="M8 4.5h.01m15.99 9h.01" stroke="#ad9eb9" stroke-linecap="round" stroke-width="1.6"/></pattern>
  <pattern id="px-grid" width="160" height="90" patternUnits="userSpaceOnUse"><path d="M0 0l160 90M0 90L160 0" stroke="#e2d8ed" fill="none" stroke-width=".9"/></pattern>
  <radialGradient id="px-fade"><stop offset=".24" stop-color="white"/><stop offset=".61" stop-color="white" stop-opacity=".92"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
  <mask id="px-edge" x="-200" y="-140" width="1200" height="930" maskUnits="userSpaceOnUse"><ellipse cx="396" cy="319" rx="511" ry="390" fill="url(#px-fade)"/></mask>
  <path id="px-brand" d="${logo}"/>
`;
const pitch=.5625;
const round=n=>+n.toFixed(2);
// Extrude a rounded lozenge, keeping the edge highlights tangential.
function diamond(w,r,t=0) {
 const h=r/2,a=w-h,b=round(a*pitch),c=round(h*pitch),d=round(r*pitch);
 return `M-${r} -${b}q${r} -${d} ${r*2} 0L${a} -${d}q${h} ${c} ${h} ${d}v${t}q0 ${c} -${h} ${d}L${r} ${b+t}q-${r} ${d} -${r*2} 0L-${a} ${d+t}q-${h} -${c} -${h} -${d}v-${t}q0 -${c} ${h} -${d}Z`;
}
function octagon(w,r,t=0){
 // Isometric projection of the sculpted rounded octagon (matches motion.js project(1)).
 const a=w/Math.SQRT2, cut=a*0.40, cr=Math.max(8,a*0.125), c=Math.SQRT1_2;
 const v=(x,y,d=0)=>[round(c*x+c*y),round((c*y-c*x)*pitch+d)];
 const verts=[[-a+cut,-a],[a-cut,-a],[a,-a+cut],[a,a-cut],[a-cut,a],[-a+cut,a],[-a,a-cut],[-a,-a+cut]];
 const build=(d)=>{
  let out="";
  for(let i=0;i<8;i++){
   const pp=verts[(i+7)%8],p=verts[i],pn=verts[(i+1)%8];
   const l1=Math.hypot(pp[0]-p[0],pp[1]-p[1]),l2=Math.hypot(pn[0]-p[0],pn[1]-p[1]);
   const k=Math.min(cr,l1*.35,l2*.35);
   const ax=p[0]+(pp[0]-p[0])/l1*k,ay=p[1]+(pp[1]-p[1])/l1*k;
   const bx=p[0]+(pn[0]-p[0])/l2*k,by=p[1]+(pn[1]-p[1])/l2*k;
   out+=(i?"L":"M")+v(ax,ay,d).join(" ")+"Q"+v(p[0],p[1],d).join(" ")+" "+v(bx,by,d).join(" ");
  }
  return out+"Z";
 };
 return t?build(t)+build(t/2)+build(0):build(0);
}
function octShape(w,r,fill,opts="",t=0){
 return `<path d="${octagon(w,r,t)}" fill="${fill.startsWith("#")||fill==="none"?fill:`url(#px-${fill})`}" ${opts}/>`
}
function octShadow(w,r,y,fill="351c49",a=.22,filter="soft",x=0){
 return octShape(w,r,"#"+fill,`transform="translate(${x} ${y})" opacity="${a}" filter="url(#px-${filter})"`)
}
function octSlab(w,r,t,type="metal"){
 const fire=type==="core", white=type==="glass";
 return `
 ${octShape(w,r,type,`stroke="${fire?"#abc610":"#bfb4ca"}" stroke-width="1"`,t)}
 ${octShape(w,r,"none",`transform="translate(0 ${t-1.7})" stroke="#fff" stroke-opacity="${fire?.26:.72}" stroke-width="1"`)}
 ${octShape(w,r,"none",`transform="translate(0 2.2)" stroke="${fire?"#f9ffc7":"#b5b7ba"}" stroke-width=".85" stroke-opacity=".7"`)}
 ${octShape(w,r,fire?"ember":"white",`stroke="${fire?"#bcd817":"#cfc5d6"}" stroke-width="1"`)}
 ${octShape(w-1.6,r-1,"none",`stroke="${fire?"#fdffd2":"#fff"}" stroke-width="1.7" stroke-opacity=".9"`)}
 ${fire||white?octShape(w-1,r-1,"gloss"):""}
 `;
}
function shape(w,r,fill,opts="",t=0) {
 return `<path d="${diamond(w,r,t)}" fill="${fill.startsWith("#")||fill==="none"?fill:`url(#px-${fill})`}" ${opts}/>`
}
function shadow(w,r,y,fill="351c49",a=.22,filter="soft",x=0){
 return shape(w,r,"#"+fill,`transform="translate(${x} ${y})" opacity="${a}" filter="url(#px-${filter})"`)
}
function slab(w,r,t,type="metal"){
 const fire=type==="core", white=type==="glass";
 return `
 ${shape(w,r,type,`stroke="${fire?"#abc610":"#bfb4ca"}" stroke-width="1"`,t)}
 ${shape(w,r,"none",`transform="translate(0 ${t-1.7})" stroke="#fff" stroke-opacity="${fire?.26:.72}" stroke-width="1"`)}
 ${shape(w,r,"none",`transform="translate(0 2.2)" stroke="${fire?"#f9ffc7":"#b5b7ba"}" stroke-width=".85" stroke-opacity=".7"`)}
 ${shape(w,r,fire?"ember":"white",`stroke="${fire?"#bcd817":"#cfc5d6"}" stroke-width="1"`)}
 ${shape(w-1.6,r-1,"none",`stroke="${fire?"#fdffd2":"#fff"}" stroke-width="1.7" stroke-opacity=".9"`)}
 ${fire||white?shape(w-1,r-1,"gloss"):""}
 `;
}
// Etched circuit board. Parallel tracks have slightly different destinations.
function track(points,offset=0){
 const p=points.map(([x,y])=>[x,y+offset]);
 let s=`M${p[0].join(" ")}`;
 for(let i=1;i<p.length-1;i++){
   const [x,y]=p[i],start=p[i-1],end=p[i+1];
   const near=([a,b])=>{
    const k=Math.min(.45,12/Math.hypot(a-x,b-y));
    return `${round(x+(a-x)*k)} ${round(y+(b-y)*k)}`;
   }
   s+=`L${near(start)}Q${x} ${y} ${near(end)}`;
 }
 return s+`L${p.at(-1).join(" ")}`;
}
const route=[
 [[121,182],[121,230],[232,292.5],[232,326],[357,396.3]],
 [[378,390],[530,304.5],[530,256],[628,200.9],[628,155]],
 [[368,410],[264,468.5],[207,468.5],[107,412.25]],
 [[378,395],[514,471.5],[578,471.5],[666,422]]
];
const network=[
 [[-30,198],[89,265],[89,292],[274,396]],
 [[16,155],[104,204.5],[104,240],[216,303],[216,335],[346,408]],
 [[60,424],[191,350.3],[191,322],[115,279]],
 [[197,52],[287,102.6],[348,102.6],[428,147.6]],
 [[163,24],[163,88],[251,137.5]],
 [[773,221],[669,279.5],[602,279.5],[475,351]],
 [[709,27],[553,115],[553,160],[493,193.75]],
 [[830,275],[677,361],[616,361],[503,424.6]],
 [[426,423],[523,477.5],[580,477.5],[825,339.7]],
 [[859,451],[793,413.9],[748,413.9],[580,508.4],[519,508.4],[410,447]],
 [[526,654],[526,590],[637,527.5],[637,491]],
 [[733,588],[625,527.3],[556,527.3],[440,462]],
 [[462,625],[462,564],[558,510],[620,510],[773,424]],
 [[34,588],[197,496.3],[282,496.3],[383,439.5]],
 [[73,647],[206,572.2],[271,572.2],[383,509]],
 [[-68,372],[141,489.5],[196,489.5],[270,531.1]],
 [[812,137],[716,191],[716,225],[579,302]],
 [[639,33],[417,158],[330,158],[180,242.4]],
 [[691,320],[549,240],[549,202],[452,147.4]],
 [[-5,316],[79,363.2],[132,363.2],[311,464]],
 [[102,481],[15,432],[15,398],[-50,361.5]],
 [[382,655],[266,590],[183,590],[110,549]]
];
const via=(x,y,color="#bbbfc3",radius=4)=>`<g transform="translate(${x} ${y})"><ellipse rx="${radius}" ry="${radius*.65}" fill="white" stroke="${color}" stroke-width="1.4"/><ellipse rx="${radius*.42}" ry="${radius*.28}" fill="${color}"/></g>`;
const traces=`
 <g mask="url(#px-edge)">
 <rect x="-180" y="-100" width="1180" height="900" fill="url(#px-grid)" opacity=".65"/>
 <rect x="-180" y="-100" width="1180" height="900" fill="url(#px-dots)" opacity=".45"/>
 <g fill="none" stroke="#cfc5d6" stroke-width="1.3">
 ${network.map((p,i)=>`<path d="${track(p)}"/>${i%3===0?`<path d="${track(p,7)}"/>`:""}${via(...p.at(-1))}${via(...p[0])}`).join("")}
 </g>
 ${[[206,208],[479,72],[89,308],[700,315],[249,551],[595,569],[332,81],[36,376],[715,489]].map(([x,y])=>`<path d="M${x-5} ${y}h10m-5 -5v10" stroke="#9b9ea4" stroke-width="1.25"/>`).join("")}
 </g>
 <g fill="none" stroke-linecap="round">
 ${route.map((p,i)=>`<path d="${track(p,8)}" stroke="#c0c3c7" stroke-width="1.35"/>
 <path d="${track(p)}" stroke="#a77ab0" stroke-width="2" class="lead" pathLength="1"/>
 <path d="${track(p)}" class="glimmer" stroke="#99ed61" stroke-width="9" pathLength="1" filter="url(#px-contact)" stroke-dasharray=".09 1.05" stroke-dashoffset=".18"/>
 <path d="${track(p)}" class="signal s${i}" stroke="#622972" stroke-width="3.5" pathLength="1" stroke-dasharray=".085 1.05" stroke-dashoffset=".18"/>
 ${via(...p[i===0?2:1],"#8d5796",5)}`).join("")}
 </g>`;
const glyphs = [
 `<use href="#github-path" transform="translate(-21 -21) scale(1.75)" fill="#301633" stroke="none"/>`,
 `<path d="M-13 -10v20M13 -10v3q0 7-7 7H-6q-7 0-7 7"/><circle cx="-13" cy="-15" r="5"/><circle cx="13" cy="-15" r="5"/><circle cx="-13" cy="15" r="5"/>`,
 `<path d="m-13 -10 -11 10 11 10m26 -20 11 10 -11 10m-8 -26 -10 32"/>`,
 `<path d="m-13 0 9 9 17 -18"/><circle r="21"/>`
];
function terminal(x,y,i){
 return `<g transform="translate(${x} ${y})"><g class="switch-cap cap-${i}">
 ${shadow(64,13,23,"101424",.18,"soft",3)}
 ${shadow(63,13,17,"101424",.18,"contact")}
 ${slab(67,14,14)}
 <g transform="${i===3?"matrix(1.33 0 0 .75 0 0)":"matrix(.94 -.529 .94 .529 0 0)"}" fill="none" stroke="${i===3?"#6a3877":"#442046"}" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round">${glyphs[i]}</g>
 <path d="M-49 33l12 6.75" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
 <path d="M-49 33l12 6.75" stroke="#ac77c1" stroke-width="2.5" stroke-linecap="round"/>
 </g></g>`;
}
function pins(w,count,spacing,top,bottom,color){
 return [1,-1].map(sign=>`<g transform="scale(${sign} 1)">${list(count,i=>{
   const x=20+i*spacing,y=(w+12-x)*pitch+top;
   return `<path d="M${x} ${round(y)}v${bottom}" stroke="${color}" stroke-width="2.2"/><path d="M${x+2} ${round(y)}v${bottom}" stroke="#fff" opacity=".7"/>`
 })}</g>`).join("");
}
const guides=`<g stroke="#979ba0" stroke-width="1.25" stroke-dasharray="4 5">
 <path d="M-160 211v196M160 211v196M0 134v232"/></g>`;
const pcb = `<g transform="translate(381 0)">
 ${guides}
 <g transform="translate(0 395)">
 ${octShadow(196,27,39,"3a1e4f",.19,"ambient",9)}
 ${octShadow(186,25,27,"291328",.23,"soft",4)}
 ${octSlab(190,25,20,"metal")}
 ${octShape(175,20,"none",'stroke="#c1c2c6" stroke-width="1.1"')}
 ${octShadow(180,21,0,"25252d",.24,"soft")}
 ${pins(156,15,5.8,-38,34,"#ac98b7")}
 <g transform="translate(64 78) skewY(-29.36)"><rect width="60" height="5.5" fill="#a8a9aa" rx="2.75"/><rect x=".5" y="1" width="59" height="4.5" rx="2" fill="#fff"/><rect x="1.5" y="1.2" width="42" height="3.6" rx="1.8" fill="#673757"/></g>
 </g>
 <g transform="translate(0 323)">
 ${octSlab(192,26,16,"glass")}
 ${octShape(182,24,"none",'stroke="#d5d6d7" stroke-width="1.5"')}
 ${octShape(170,22,"reflect")}
 ${octShadow(161,25,1,"b4c42f",.36,"soft")}
 ${octShadow(141,24,6,"555c1d",.14,"ambient")}
 ${pins(150,15,6,-37,34,"#d0e451")}
 </g>
 <g class="dust-behind"></g>
 <g class="cap-motion"><g class="lid"><g transform="translate(0 234)">
 ${octShadow(170,25,38,"aac100",.32,"soft")}
 ${octSlab(188,25,31,"core")}
 ${octShape(182,23,"none",'stroke="#f7ffa5" stroke-opacity=".7" stroke-width="1.2"')}
 ${octShape(184,24,"gloss")}
 <g transform="translate(-116 48) skewY(29.36)">
 ${list(8,i=>`<rect x="${i*6}" y="1" width="2.7" height="10" fill="#6c8318" opacity=".58" rx="1.3"/><path d="M${i*6} 12h2" stroke="#f7ffad"/>`)}
 </g>
 <g transform="translate(80 71) skewY(-29.36)">
 ${list(3,i=>`<circle cx="${i*10}" r="2.8" fill="#506205"/><circle cx="${i*10}" cy=".7" r="2.5" fill="#fffed7"/>`)}
 </g>
 <g transform="translate(0 -2)">
 <g transform="translate(0 6)" filter="url(#px-contact)" opacity=".5"><use href="#px-brand" transform="matrix(2.5 -1.406 2.5 1.406 -89 5)" fill="#595d16"/></g>
 ${list(7,i=>`<use href="#px-brand" transform="matrix(2.5 -1.406 2.5 1.406 -89 ${11-i})" fill="${i===6?"#301631":i===0?"#76861e":"#593454"}"/>`)}
 </g>
 </g></g></g>
 <g class="dust-front"></g>
 </g>`;
const svg=`<svg class="machine" viewBox="0 0 762 624" width="762" height="624" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${traces}${terminal(121,167,0)}${terminal(628,148,1)}${terminal(107,404,2)}${terminal(666,414,3)}${pcb}</svg>`;
const path="index.html";
if(existsSync(path)){
 write(path, read(path,"utf8").replace(/<!-- machine:start -->[\s\S]*?<!-- machine:end -->/,()=>`<!-- machine:start -->${svg}<!-- machine:end -->`).replace(/<path id="prix-path" d="[^"]*"/,`<path id="prix-path" d="${logo}"`));
}
write("assets/images/prix.svg",`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 36"><path fill="#301631" d="${logo}"/></svg>`);
