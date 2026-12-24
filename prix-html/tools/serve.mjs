import {createServer} from "node:http";
import {createReadStream,statSync} from "node:fs";
import {resolve,extname,sep} from "node:path";
import {fileURLToPath} from "node:url";
const base=fileURLToPath(new URL("../",import.meta.url));
const types={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".png":"image/png",".woff2":"font/woff2",".txt":"text/plain"};
const port=Number(process.env.PORT||4173);
const server=createServer((req,res)=>{
 try{
  let route=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  if(route==="/")route="/index.html";
  const file=resolve(base,"."+route);
  if(!file.startsWith(resolve(base)+sep)||!types[extname(file)]||!statSync(file).isFile())throw Error();
  res.writeHead(200,{"Content-Type":types[extname(file)],"Cache-Control":"no-cache"});
  createReadStream(file).pipe(res);
 }catch{
  res.writeHead(404,{"Content-Type":"text/plain"});res.end("File not found");
 }
});
server.listen(port,"127.0.0.1",()=>console.log(`Local: http://127.0.0.1:${port}/`));
