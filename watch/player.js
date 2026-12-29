// HTTPS host for the single-video IFrame API. The packaged TV app keeps focus.
(function(){
  "use strict";
  var id=location.hash.slice(1),player,started=false,ready=false;
  if(!/^[\w-]{11}$/.test(id))return;
  function send(data){
    data.mid=id;
    if(parent!==window)parent.postMessage(data,"*"); // packaged parent may have an opaque origin
  }
  function report(){
    if(!ready||!started)return;
    var state=player.getPlayerState();
    if(state===1||state===2)send({time:player.getCurrentTime(),duration:player.getDuration(),paused:state===2});
  }
  window.addEventListener("message",function(e){
    var d=e.data;
    if(e.source!==parent||parent===window||!ready||!d||d.mid!==id)return;
    if(d.action==="pause")player.pauseVideo();
    if(d.action==="toggle"){
      if(player.getPlayerState()===1)player.pauseVideo();else player.playVideo();
    }
    if(d.action==="seek"&&Number.isFinite(d.time))player.seekTo(Math.min(player.getDuration(),Math.max(0,d.time)),true);
  });
  window.onYouTubeIframeAPIReady=function(){
    player=new YT.Player("video",{
      width:"100%",height:"100%",videoId:id,
      playerVars:{autoplay:1,playsinline:1,rel:0,controls:1,disablekb:1,fs:0,origin:location.origin},
      events:{
        onReady:function(e){
          ready=true;send({ready:true});e.target.playVideo();
        },
        onAutoplayBlocked:function(){if(!started)send({blocked:true});},
        onError:function(e){send({error:Number(e.data)||-1});},
        onStateChange:function(e){
          if(e.data===1){started=true;send({playing:true});}
          if(e.data===0&&started)send({ended:true});
          report();
        }
      }
    });
    player.getIframe().tabIndex=-1;
  };
  setInterval(report,400);
  var script=document.createElement("script");
  script.src="https://www.youtube.com/iframe_api";
  script.onerror=function(){send({error:-2});};
  document.head.appendChild(script);
})();
