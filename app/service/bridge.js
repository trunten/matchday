// Runs only in the isolated guest frame. The parent owns navigation and the transport overlay.
(function(){
  'use strict';
  var id=(location.hash.match(/[?&]v=([A-Za-z0-9_-]{11})/)||[])[1];
  function report(data){data.mid=id;parent.postMessage(data,'*');}
  function local(value){
    if(typeof value!=='string'||!/^https?:|^\/\//i.test(value))return value;
    try{
      var url=new URL(value,location.href);
      if(url.hostname==='www.youtube.com'||url.hostname==='youtube.com')return location.origin+url.pathname+url.search;
      if(/(^|\.)(googlevideo|ytimg|gstatic|ggpht|googleusercontent)\.com$/.test(url.hostname))return location.origin+'/_cdn/'+url.hostname+url.pathname+url.search;
    }catch(e){}
    return value;
  }
  var open=XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open=function(){arguments[1]=local(arguments[1]);return open.apply(this,arguments);};
  var get=window.fetch;
  if(get)window.fetch=function(input,init){
    if(input instanceof Request){var dest=local(input.url);if(dest!==input.url)input=new Request(dest,input);}
    else input=local(String(input));
    return get.call(window,input,init);
  };
  var parse=JSON.parse;
  JSON.parse=function(){
    var obj=parse.apply(JSON,arguments);
    if(obj&&typeof obj==='object'){
      ['adPlacements','adSlots','playerAds'].forEach(function(key){if(Array.isArray(obj[key]))obj[key]=[];});
    }
    return obj;
  };
  function current(){
    var all=document.querySelectorAll('video'),best=null;
    for(var i=0;i<all.length;i++)if(!best||(!all[i].paused && all[i].readyState>1))best=all[i];
    return best;
  }
  window.addEventListener('keydown',function(e){
    if([8,13,19,27,37,38,39,40,412,413,415,417,461,10009,10252].indexOf(e.keyCode)<0)return;
    e.preventDefault();e.stopImmediatePropagation();
    if(!e.repeat||e.keyCode===37||e.keyCode===39)report({key:e.keyCode});
  },true);
  var active=false,playing=false;
  window.addEventListener('message',function(e){
    if(e.source!==parent||!e.data||e.data.mid!==id)return;
    var v=current();if(!v)return;
    if(e.data.action==='toggle'){if(v.paused)v.play().catch(function(){});else v.pause();}
    if(e.data.action==='pause')v.pause();
    if(e.data.action==='seek'&&isFinite(e.data.time)&&isFinite(v.duration))v.currentTime=Math.max(0,Math.min(v.duration,e.data.time));
  });
  document.addEventListener('ended',function(e){if(e.target===current()&&playing)report({ended:true});},true);
  setInterval(function(){
    if(!id)return;
    var v=current();if(!v)return;
    if(!active&&v.readyState>=1){active=true;v.play().catch(function(){});}
    if(!v.paused&&v.readyState>=2)playing=true;
    if(playing)report({time:v.currentTime,duration:v.duration,paused:v.paused});
  },400);
  report({ready:true});
})();
