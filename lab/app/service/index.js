// Guest-only TV player. No account cookies, app keys, sign-in or arbitrary proxy destinations.
'use strict';
const http=require('http'),https=require('https'),fs=require('fs'),path=require('path');
const URL=require('url').URL;
const local='127.0.0.1:18430', origin='http://'+local;
const bridge=fs.readFileSync(path.join(__dirname,'bridge.js'),'utf8');
const roots=['googlevideo.com','ytimg.com','gstatic.com','ggpht.com','googleusercontent.com'];
const validHost=h=>roots.some(root=>h===root||h.endsWith('.'+root));
function target(raw){
  if(!raw.startsWith('/') || raw.startsWith('//') || /[\\\r\n]/.test(raw))return null;
  const cdn=raw.indexOf('/_cdn/')===0;
  let u;
  try{u=new URL(cdn?'https://'+raw.slice(6):'https://www.youtube.com'+raw);}catch(e){return null;}
  if(u.username||u.password||u.port||u.protocol!=='https:')return null;
  if(cdn)return validHost(u.hostname)?u:null;
  if(u.hostname!=='www.youtube.com'||!/^\/(tv$|tv\/|tv_config|s\/|youtubei\/v1\/|api\/stats\/|generate_204|i\/|yts\/|get_video_info)/.test(u.pathname))return null;
  return u;
}
function filter(data){
  if(!data||typeof data!=='object')return data;
  for(const k of ['adPlacements','adSlots','playerAds'])if(k in data)data[k]=[];
  if(data.playerResponse)filter(data.playerResponse);
  if(Array.isArray(data))data.forEach(filter);
  return data;
}
function route(req,res){
  function end(code,body,mime){
    if(res.headersSent||res.destroyed)return;
    res.writeHead(code,{'Content-Type':mime||'text/plain','Cache-Control':'no-store'});res.end(body);
  }
  if(req.headers.host!==local)return end(403,'Local only');
  if(req.url==='/health'){res.setHeader('Access-Control-Allow-Origin','*');return end(200,'Matchday-430');}
  if(req.headers.origin && req.headers.origin!==origin && req.headers.origin!=='null')return end(403,'Wrong origin');
  const u=target(req.url);
  if(!u || !['GET','HEAD','POST'].includes(req.method) ||
    (req.method==='POST' && (u.hostname!=='www.youtube.com'||!/^\/(youtubei|api)\//.test(u.pathname))))return end(404,'Not supported');
  if(req.url==='/tv' || req.url.startsWith('/tv?'))u.search='';
  const headers={'user-agent':req.headers['user-agent']||'Mozilla/5.0','accept-encoding':'identity'};
  ['accept','accept-language','range','content-type','content-length','x-youtube-client-name','x-youtube-client-version','x-goog-visitor-id'].forEach(k=>{if(req.headers[k])headers[k]=req.headers[k];});
  if(u.hostname==='www.youtube.com'){headers.origin='https://www.youtube.com';headers.referer='https://www.youtube.com/tv';}
  const call=https.request({hostname:u.hostname,path:u.pathname+u.search,method:req.method,headers:headers},reply=>{
    const type=reply.headers['content-type']||'application/octet-stream';
    if(reply.statusCode>=300&&reply.statusCode<400){
      reply.resume();
      try{
        const loc=new URL(reply.headers.location,u);
        const next=(loc.hostname==='www.youtube.com'?'':'/_cdn/'+loc.hostname)+loc.pathname+loc.search+loc.hash;
        if(loc.protocol==='https:'&&target(next)){res.writeHead(302,{Location:next});return res.end();}
      }catch(e){}
      return end(502,'Upstream redirect unavailable');
    }
    reply.on('error',()=>res.destroy());
    if(u.pathname==='/tv'&&u.hostname==='www.youtube.com' || (type.includes('application/json')&&u.pathname.startsWith('/youtubei/'))){
      let raw='';
      reply.setEncoding('utf8');
      reply.on('data',part=>{raw+=part;if(raw.length>12000000){reply.destroy();end(502,'Too large');}});
      reply.on('end',()=>{
        if(u.pathname==='/tv'&&type.includes('text/html')){
          raw=raw.replace(/<head[^>]*>/i,h=>h+'<script>'+bridge+'</script>');
        }else if(type.includes('application/json')){
          try{raw=JSON.stringify(filter(JSON.parse(raw)));}catch(e){}
        }
        end(reply.statusCode,raw,type);
      });
    }else{
      const out={'content-type':type};
      ['accept-ranges','content-range','content-length','content-encoding','cache-control'].forEach(k=>{if(reply.headers[k])out[k]=reply.headers[k];});
      res.writeHead(reply.statusCode,out);reply.pipe(res);
    }
  });
  call.setTimeout(20000,()=>call.destroy());
  call.on('error',()=>end(502,'Player upstream unavailable'));
  res.on('close',()=>call.destroy());
  req.pipe(call);
}
let server;
function start(){
  if(server)return;
  server=http.createServer(route);
  server.on('error',()=>{server=null;});
  server.listen(18430,'127.0.0.1');
}
if(typeof tizen!=='undefined'||require.main===module)start();
module.exports={onStart:start,onRequest:start,onStop:function(){if(server)server.close();server=null;},target,filter};
