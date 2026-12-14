const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const srv=http.createServer((q,r)=>fs.readFile(path.join(__dirname,'index.html'),(e,d)=>{r.writeHead(200,{'Content-Type':'text/html'});r.end(d)}));
const wss=new WebSocketServer({server:srv,maxPayload:1<<20}),rooms=new Map();let n=0;
const J=(w,o)=>w.readyState===1&&w.send(JSON.stringify(o));
wss.on('connection',ws=>{
  ws.id='d'+(++n);ws.room=null;
  const leave=()=>{const r=rooms.get(ws.room);if(!r)return;r.delete(ws.id);r.forEach(p=>J(p,{t:'leave',id:ws.id}));if(!r.size)rooms.delete(ws.room);ws.room=null};
  ws.on('message',(m,bin)=>{
    if(bin){const r=rooms.get(ws.room);if(!r)return;
      const t=r.get(m.subarray(0,8).toString().trim());
      if(t&&t.readyState===1)t.send(Buffer.concat([Buffer.from(ws.id.padEnd(8)),m.subarray(8)]),{binary:true});return}
    let d;try{d=JSON.parse(m)}catch{return}
    if(d.t==='join'){leave();
      const code=String(d.room||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,12);if(code.length<4)return;
      if(!rooms.has(code))rooms.set(code,new Map());const r=rooms.get(code);
      if(r.size>=4)return J(ws,{t:'full'});
      ws.room=code;J(ws,{t:'you',id:ws.id,peers:[...r.keys()]});
      r.set(ws.id,ws);r.forEach(p=>p!==ws&&J(p,{t:'join',id:ws.id}));
    }else if(d.to){const r=rooms.get(ws.room),t=r&&r.get(d.to);if(t){d.from=ws.id;J(t,d)}}
  });
  ws.on('close',leave);
});
const port=process.env.PORT||3000;
srv.listen(port,()=>console.log('Goody Wave running on port '+port));
