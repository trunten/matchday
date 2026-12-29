// Provider definitions are data only. No remote code or tokens.
var registry={version:1,internalPlayer:true,channels:[
  {id:"UCCmo_NIuQR5eU4AvBa6sEQQ",name:"EFL",sections:["champ","league1","league2"],type:"league"},
  {id:"UCizvwTbubvwpA1ApilTiwtQ",name:"German Gills",sections:["league2"],type:"fan"}
],videos:[]};
var prefs={player:"internal",minimum:6,fan:false,league:true,sky:true,clubs:true,direct:true,sponsors:true,disabled:[]};
function readLocal(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function saveLocal(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var saved=readLocal('labPrefs',{});
Object.keys(prefs).forEach(function(k){if(typeof saved[k]===typeof prefs[k])prefs[k]=saved[k];});
// One-time migration from the TV interface to the single-video player.
if(readLocal("videoEngine",0)!==431){
  prefs.player="internal";saveLocal("labPrefs",prefs);saveLocal("videoEngine",431);
}
if(!Array.isArray(prefs.disabled))prefs.disabled=[];
var lengths=readLocal('labTimes',{}), waiting={}, fetches=[], limit=0, budget=48, saveTimer;
function stamp(s){s=Math.floor(Math.max(0,s||0));return Math.floor(s/60)+":"+(s%60<10?"0":"")+s%60;}
function seconds(v){return v.seconds || knownTimes[v.id] || (lengths[v.id]||[])[0] || 0;}
function validLength(s){return Number.isInteger(s)&&s>0&&s<86400;}
function keepTimes(){
  clearTimeout(saveTimer);
  saveTimer=setTimeout(function(){
    var fresh={};
    Object.keys(lengths).filter(function(id){return lengths[id][1]>Date.now()-36*86400000;}).slice(-900).forEach(function(id){fresh[id]=lengths[id];});
    saveLocal('labTimes',fresh);
  },300);
}
function addTime(id,s){
  if(validLength(s)){lengths[id]=[s,Date.now()];keepTimes();}
}
function wanted(it){
  if(!it||typeof it.title!=='string'||typeof it.club!=='string'||!isFinite(it.published)||it.published<Date.now()-35*86400000)return false;
  if(it.kind==='direct')return prefs.direct && !!safeFilm(it.url);
  if(!/^[\w-]{11}$/.test(it.id)||prefs.disabled.indexOf(it.channel)>=0)return false;
  var title=it.title;
  if(/\b(ea sports fc|ea fc|fifa\s*\d+|football manager|gaming|simulation|simulated|prediction|pes 20\d\d|efootball|reaction|watch ?along|preview|interview|training|academy|u-?1[689]|u-?2[013]|full match|match replay|penalty shootout|carabao|fa cup|efl cup|trophy|friendly|classic|highlights? from training)\b/i.test(title))return false;
  if(it.kind==='fan')return prefs.fan && /highlights/i.test(title) && !/vlog|members only/i.test(title);
  if(it.section==="women")return (it.kind==="sky"?prefs.sky:it.kind==="league"?prefs.league:prefs.clubs) && (matchWomen(it.kind,title,false)||matchWomen(it.kind,title,true));
  if(it.kind==='skypl')return prefs.sky && matchSkyPL(title);
  if(it.kind==='skyefl')return prefs.sky && matchSkyEFL(title,it.section);
  if(it.kind==='central'){
    var list=it.section==="champ"?CHAMP_CLUBS:it.section==="league1"?LEAGUE1_CLUBS:LEAGUE2_CLUBS;
    return prefs.league&&isHighlight(title)&&list.filter(function(c){return matchesClub(title,c);}).length===2;
  }
  return prefs.clubs && (isHighlight(title)||/\b(extended action|mini match|match action|90 in (ten|10))\b/i.test(title));
}
function longCut(v){
  if(seconds(v))return seconds(v)>=prefs.minimum*60;
  if(v.section==="women")return matchWomen(v.kind,v.title,true);
  return v.kind==="fan" || isExtended(v.title)||v.hint || /extended action|90 in (ten|10)/i.test(v.title);
}
function checkTime(v,priority){
  if(priority&&waiting[v.id]){var i=fetches.findIndex(function(x){return x.id===v.id;});if(i>0)fetches.unshift(fetches.splice(i,1)[0]);return;}
  if(!budget||waiting[v.id]||seconds(v)||v.kind==='direct'||/^sky/.test(v.kind))return;
  waiting[v.id]=true;if(priority)fetches.unshift(v);else fetches.push(v);
}
function drain(){
  while(limit<2&&fetches.length&&budget>0){
    var v=fetches.shift();
    if(!seconds(v)&&wanted(v)){budget--;limit++;lookup(v);}
  }
}
function lookup(v){
  // Limit background requests. Stop reading the watch page when the length is available.
  var req=new XMLHttpRequest(),finished=false;
  function done(){
    if(finished)return;
    finished=true;limit--;
    var m=(req.responseText||"").match(/"lengthSeconds"\s*:\s*"?(\d+)/);
    if(m){addTime(v.id,+m[1]);schedule();}
    if(req.status===429||req.status===403)budget=0;
    if(req.readyState!==4)req.abort();
    setTimeout(drain,650);
  }
  try{
    req.open("GET","https://www.youtube.com/watch?v="+v.id,true);req.timeout=9000;
    req.onload=req.onerror=req.ontimeout=done;
    req.onprogress=function(){if(req.responseText.length>1500000||/"lengthSeconds"\s*:\s*"?\d+"?[,}]/.test(req.responseText))done();};
    req.send();
  }catch(e){done();}
}
function safeFilm(s){
  // Only approved public media hosts can supply direct MP4 and HLS video.
  return typeof s==='string'&&s.length<2500&&/^https:\/\/(?:[a-z0-9-]+\.)*(?:streamable\.com|cloudflarestream\.com|akamaihd\.net|mux\.com|bbc\.co\.uk|trunten\.github\.io)\/[^#\s"<>]+\.(?:mp4|m3u8)(?:\?[^#\s"<>]*)?$/i.test(s);
}
function installRegistry(r){
  if(!r||r.version!==1||!Array.isArray(r.channels)||!Array.isArray(r.videos))return;
  var next=r.channels.slice(0,24).filter(function(c){
    return c&&/^UC[\w-]{22}$/.test(c.id)&&typeof c.name==="string"&&c.name.length<=38&&Array.isArray(c.sections)&&
      c.sections.every(function(s){return leagues.indexOf(s)>=0;})&&['fan','league'].indexOf(c.type)>=0;
  });
  if(!next.length)return;
  var videos=r.videos.slice(0,120).filter(function(v){
    return v&&safeFilm(v.url)&&leagues.indexOf(v.section)>=0&&typeof v.club==="string"&&v.club.length<=36&&typeof v.title==="string"&&v.title.length<=240&&
      /^[A-Za-z0-9_-]{1,45}$/.test(v.id)&&Number.isFinite(v.published)&&validLength(v.seconds);
  }).map(function(v){return {kind:"direct",id:"media-"+v.id,url:v.url,section:v.section,published:v.published,title:v.title,club:v.club,seconds:v.seconds};});
  registry={version:1,internalPlayer:r.internalPlayer!==false,channels:next,videos:videos};
}
function updateRegistry(){
  var url="https://trunten.github.io/matchday/providers.json";
  installRegistry(readLocal("labSources",null));
  xhr(url,"GET",null,7500,function(ok,text){
    if(!ok||text.length>220000)return;
    try{
      var r=JSON.parse(text),before=JSON.stringify(registry);
      installRegistry(r);
      if(JSON.stringify(registry)!==before){
        saveLocal("labSources",r);jobs={};refresh();if(panel)paintMenu();
      }
    }catch(e){}
  });
}
function sourcesFor(sec){
  var out=baseSources(sec).filter(function(src){
    var kind=src[0][2]||"";
    return (kind==="league"?prefs.league:/^sky/.test(kind)?prefs.sky:prefs.clubs)&&prefs.disabled.indexOf(src[0][1])<0;
  });
  registry.channels.forEach(function(c){
    if(c.sections.indexOf(sec)>=0 && prefs[c.type] && prefs.disabled.indexOf(c.id)<0)out.push([[c.name,c.id,c.type==="fan"?"fan":"central"],sec]);
  });
  return out;
}
function remember(sec){
  var past=readLocal("labHistory-"+sec,[]);
  var ids=Object.create(null);
  var rows=allItems.concat(Array.isArray(past)?past:[]).filter(function(v){return v&&v.section===sec&&!ids[v.id]&&(ids[v.id]=true)&&v.kind!=="direct"&&v.published>Date.now()-35*86400000;})
    .sort(function(a,b){return b.published-a.published;}).slice(0,240);
  saveLocal("labHistory-"+sec,rows);
}
function refresh(){
  var sec=section,sources=sourcesFor(sec),job=jobs[sec]={count:0,total:sources.length,failed:0};
  var history=readLocal("labHistory-"+sec,[]);
  if(!Array.isArray(history))history=[];
  var seen=Object.create(null),index=0;
  function merge(rows){
    rows.forEach(function(v){
      if(!v||v.section!==sec||seen[v.id]||!wanted(v))return;
      if(v.kind!=="direct"&&!sources.some(function(s){return s[0][1]===v.channel;}))return;
      seen[v.id]=1;allItems.push(v);
    });
  }
  allItems=allItems.filter(function(v){return v.section!==sec;});
  merge(history);merge(registry.videos);
  render();
  function pull(){
    if(jobs[sec]!==job||index>=sources.length)return;
    var src=sources[index++][0];
    loadClub(src,sec,function(items){
      if(jobs[sec]!==job)return;
      job.count++;if(!items.length)job.failed++;
      items.forEach(function(it){it.channel=src[1];});
      merge(items);
      if(job.count===job.total){
        remember(sec);
        var list=allItems.filter(function(it){return it.section===sec;});
        list.sort(function(a,b){
          function priority(x){return /Huddersfield Town|Stockport County|Bristol Rovers|Chesterfield/.test(x.club)?2:longCut(x)?0:1;}
          return priority(b)-priority(a)||b.published-a.published;
        });
        list.slice(0,24).forEach(function(it){checkTime(it);});drain();
      }
      if(sec===section)schedule();
      pull();
    });
  }
  for(var i=0;i<6;i++)pull();
}
