const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const srv=http.createServer((q,r)=>fs.readFile(path.join(__dirname,'index.html'),(e,d)=>{r.writeHead(200,{'Content-Type':'text/html'});r.end(d)}));
const wss=new WebSocketServer({server:srv}),rooms=new Map();let n=0;
wss.on('connection',(ws,req)=>{
  let ip=(req.headers['x-forwarded-for']||req.socket.remoteAddress||'').split(',')[0].trim().replace('::ffff:','');
  if(/^(::1|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip))ip='lan';
  ws.id='d'+(++n);
  if(!rooms.has(ip))rooms.set(ip,new Map());
  const room=rooms.get(ip);
  ws.on('message',m=>{let d;try{d=JSON.parse(m)}catch{return}
    if(d.t==='hello'){ws.role=d.role==='send'?'send':'recv';
      ws.send(JSON.stringify({t:'you',id:ws.id,peers:[...room.values()].map(p=>({id:p.id,role:p.role}))}));
      room.set(ws.id,ws);
      room.forEach(p=>p!==ws&&p.send(JSON.stringify({t:'join',id:ws.id,role:ws.role})));
    }else if(d.to&&room.get(d.to)){d.from=ws.id;room.get(d.to).send(JSON.stringify(d))}
  });
  ws.on('close',()=>{room.delete(ws.id);room.forEach(p=>p.send(JSON.stringify({t:'leave',id:ws.id})));if(!room.size)rooms.delete(ip)});
});
const port=process.env.PORT||3000;
srv.listen(port,()=>console.log('Goody Wave running on port '+port));
