const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve('docs/chart-repository');
http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));
 if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
 fs.readFile(file,(err,data)=>{res.writeHead(err?404:200);res.end(err?'Not found':data);});
}).listen(8879,'127.0.0.1',()=>console.log('Chart repository: http://127.0.0.1:8879 (Ctrl+C to stop)'));
