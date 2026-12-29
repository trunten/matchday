var endpoint="http://127.0.0.1:18431", session=null;
function playerAction(action,time){
  var s=session;if(!s)return;
  if(s.frame)s.frame.contentWindow.postMessage({mid:s.item.id,action:action,time:time},endpoint);
  if(s.movie){
    if(action==="seek")s.movie.currentTime=time;
    else if(action==="pause"||!s.movie.paused)s.movie.pause();
    else s.movie.play().catch(function(){playError(s,"Playback was refused");});
  }
}
function paintPlayer(s){
  if(session!==s)return;
  el('track').style.width=(s.duration?Math.min(100,100*s.time/s.duration):0)+'%';
  el('ptime').textContent=stamp(s.time)+' / '+stamp(s.duration);
  el('pstate').textContent=s.paused?"Paused":"Playing";
}
function reveal(s){
  clearTimeout(s.hide);
  el('hud').style.display='block';
  s.hide=setTimeout(function(){if(session===s&&!s.paused)el('hud').style.display='none';},2600);
}
function progress(s,time,total,paused){
  if(session!==s||s.failed||!isFinite(time)||!isFinite(total)||total<=0)return;
  if(!s.started){
    s.started=true;clearTimeout(s.timeout);el('starting').style.display="none";
    if(!s.movie)addTime(s.item.id,Math.round(total));
    reveal(s);
  }
  s.time=time;s.duration=total;
  if(paused!==s.paused){s.paused=paused;reveal(s);}
  paintPlayer(s);
  if(!paused)s.ranges.forEach(function(range){
    if(!range.used && time>=range.start && time<range.end-0.4 && range.end<total+1){
      range.used=true;playerAction('seek',range.end);el("skipNote").textContent="Sponsor skipped";
      clearTimeout(s.note);s.note=setTimeout(function(){if(session===s)el("skipNote").textContent="";},2000);
    }
  });
}
window.addEventListener('message',function(e){
  var s=session,d=e.data;
  if(!s||!s.frame||e.origin!==endpoint||e.source!==s.frame.contentWindow||!d||d.mid!==s.item.id)return;
  if(Number.isInteger(d.key))return transport(d.key);
  if(d.ready){el('starting').textContent='Waiting for video…';return;}
  if(d.ended){stopPlayer();return;}
  if(typeof d.time==="number"&&typeof d.duration==="number")progress(s,d.time,d.duration,!!d.paused);
});
function sponsors(s){
  if(!prefs.sponsors)return;
  xhr('https://sponsor.ajay.app/api/skipSegments?videoID='+s.item.id+'&category=sponsor','GET',null,7000,function(ok,t){
    if(!ok||s!==session)return;
    try{JSON.parse(t).forEach(function(x){
      if(x.category==='sponsor'&&x.actionType==='skip'&&x.segment&&x.segment.length===2){
        var a=x.segment[0],b=x.segment[1];
        if(Number.isFinite(a)&&Number.isFinite(b)&&a>=0&&b>a)s.ranges.push({start:a,end:b});
      }
    });}catch(e){}
  });
}
function cleanup(s){
  clearTimeout(s.timeout);clearTimeout(s.note);clearTimeout(s.hide);clearTimeout(s.poll);
  if(s.movie){s.movie.onerror=null;s.movie.pause();s.movie.removeAttribute('src');s.movie.load();s.movie=null;}
  if(s.frame){s.frame.remove();s.frame=null;}
  el('screen').innerHTML='';el("skipNote").textContent="";
}
function stopPlayer(){
  var s=session;if(!s)return;
  session=null;cleanup(s);
  el("cinema").style.display="none";el('failure').innerHTML='';render();
}
function playError(s,reason){
  if(session!==s||s.failed)return;
  s.failed=true;cleanup(s);s.index=0;
  el("starting").style.display="none";el('hud').style.display="none";
  s.routes=[s.mode,null];
  s.options=['Try again','Back to matches'];
  if(!s.item.url)playerChoices().forEach(function(mode){
    if(mode===s.mode)return;
    s.routes.push(mode);s.options.push('Use '+playerLabels[mode]+' once'+(mode==='youtube'?' · May show ads':''));
  });
  el('failure').innerHTML='<div class="dialog"><div class="kicker">MATCHDAY</div><h1>'+esc(reason)+'</h1>'+
    s.options.map(function(a,i){return '<div class="video'+(i?'':' focus')+'" data-retry="'+i+'">'+a+'</div>';}).join("")+'</div>';
}
function retry(i){
  var s=session;if(!s||!s.failed)return;
  var it=s.item,mode=s.routes[i];stopPlayer();
  if(mode)play(it,mode);
}
var playerLabels={internal:"Matchday",tube:"TizenTube",youtube:"YouTube"};
function playerChoices(){return registry.internalPlayer===false?["tube","youtube"]:["internal","tube","youtube"];}
function preferredPlayer(){
  var modes=playerChoices();return modes.indexOf(prefs.player)>=0?prefs.player:modes[0];
}
function external(s){
  function alive(){return session===s&&!s.failed;}
  function sent(label){
    if(!alive())return;
    stopPlayer();message("Sent to "+label);
  }
  var args="v="+s.item.id;
  el('starting').textContent="Opening "+playerLabels[s.mode]+"…";
  if(s.mode==="youtube"){
    xhr("http://127.0.0.1:8080/ws/apps/YouTube","POST",args,4000,function(ok){
      if(ok)sent("YouTube");else playError(s,"YouTube did not respond");
    });
    return;
  }
  function send(port,route,next){
    if(!alive())return;
    xhr("http://127.0.0.1:"+port+"/dial/apps/YouTube","POST",args,2000,function(ok){
      if(!alive())return;
      if(ok)return sent("TizenTube · "+route);
      next();
    });
  }

  function start(id,route,next){
    if(!alive())return;
    var settled=false;
    var timeout=setTimeout(function(){
      if(settled||!alive())return;
      settled=true;next();
    },5500);
    function complete(ok){
      if(settled||!alive())return;
      settled=true;clearTimeout(timeout);
      if(ok)sent("TizenTube · "+route);
      else next();
    }
    try{
      var data=new tizen.ApplicationControlData("module",[JSON.stringify({
        moduleName:"@foxreis/tizentube",moduleType:"npm",args:args
      })]);
      var control=new tizen.ApplicationControl("http://tizen.org/appcontrol/operation/view",null,null,null,[data]);
      tizen.application.launchAppControl(control,id,function(){complete(true);},function(){complete(false);});
    }catch(e){complete(false);}
  }
  function offerChoice(){playError(s,"TizenTube did not respond");}
  send(8085,"TizenBrew",function(){
    send(8095,"Standalone",function(){
      start("xvvl3S1TT1.TizenTubeStandalone","Standalone",function(){
        start("xvvl3S1bvH.TizenBrewStandalone","TizenBrew",offerChoice);
      });
    });
  });
}
function guest(s){
  var count=0;
  function ping(){
    if(session!==s||s.failed)return;
    xhr(endpoint+'/health','GET',null,900,function(ok,t){
      if(session!==s||s.failed)return;
      if(!ok||t!=='Matchday-430'){
        if(++count>=12)return playError(s,'TV service did not start');
        s.poll=setTimeout(ping,400);return;
      }
      var frame=s.frame=document.createElement('iframe');
      frame.setAttribute("allow","autoplay; fullscreen; encrypted-media");
      frame.setAttribute('sandbox','allow-scripts allow-same-origin');
      frame.tabIndex=-1;frame.src=endpoint+'/tv#/watch?v='+s.item.id;
      el('screen').appendChild(frame);sponsors(s);
      el('starting').textContent="Opening guest player…";
      s.timeout=setTimeout(function(){playError(s,el("starting").textContent==="Waiting for video…"?"Video did not start":"Guest player did not load");},25000);
    });
  }
  try{
    tizen.application.launchAppControl(new tizen.ApplicationControl("http://tizen.org/appcontrol/operation/service"),"PLExtHigh1.Player",function(){},function(){});
  }catch(e){}
  ping();
}
function play(item,mode){
  if(session||!item)return;
  if(item.url?!safeFilm(item.url):!/^[-\w]{11}$/.test(item.id))return message('Invalid video');
  var s=session={item:item,started:false,time:0,duration:seconds(item),paused:false,ranges:[]};
  el('cinema').style.display='flex';el('starting').style.display='block';
  el('starting').textContent=item.url?'Opening stream…':'Starting Matchday player…';
  el('hud').style.display='none';el('failure').innerHTML='';
  el('ptitle').textContent=teams(item).join(' v ')||item.club;
  s.mode=item.url?"direct":playerChoices().indexOf(mode)>=0?mode:preferredPlayer();
  if(!item.url)return s.mode==="internal"?guest(s):external(s);
  var v=s.movie=document.createElement('video');
  v.autoplay=true;v.playsInline=true;
  v.ontimeupdate=v.onplaying=v.onpause=function(){progress(s,v.currentTime,v.duration,v.paused);};
  v.onended=function(){if(s===session)stopPlayer();};
  v.onerror=function(){playError(s,"Stream unavailable");};
  el('screen').appendChild(v);v.src=item.url;
  s.timeout=setTimeout(function(){playError(s,'Stream did not start');},20000);
  v.play().catch(function(){playError(s,'Unable to play this stream');});
}
function transport(k){
  var s=session;if(!s)return;
  if([8,27,461,10009,413].indexOf(k)>=0)return stopPlayer();
  if(s.failed){
    if(k===13)return retry(s.index);
    var rows=el("failure").querySelectorAll(".video");
    rows[s.index].classList.remove("focus");
    s.index=Math.max(0,Math.min(rows.length-1,s.index+((k===40||k===39)?1:(k===38||k===37)?-1:0)));
    rows[s.index].classList.add("focus");return;
  }
  if(k===13||k===10252||k===415&&s.paused)playerAction('toggle');
  else if(k===19)playerAction("pause");
  else if(s.started&&[37,39,412,417].indexOf(k)>=0){
    s.time=Math.max(0,Math.min(s.duration,s.time+(k===37||k===412?-10:10)));playerAction('seek',s.time);
  }
  if(s.started){paintPlayer(s);reveal(s);}
}
document.addEventListener("visibilitychange",function(){if(document.hidden&&session)playerAction("pause");});
