import {cpSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
rmSync("dist",{recursive:true,force:true});
mkdirSync("dist",{recursive:true});
for(const dir of ["src","assets"])cpSync(dir,"dist/"+dir,{recursive:true});
const origin=process.env.SITE_URL;
// Relative paths also work under project subdirectories.
let markup=readFileSync("index.html","utf8");
if(origin)markup=markup.replace('content="assets/images/social.png"',`content="${new URL('assets/images/social.png',origin.replace(/\/?$/,'/')).href}"`);
writeFileSync("dist/index.html",markup);
console.log("Built static site in dist/");
