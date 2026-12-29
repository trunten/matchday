// Offline sample listings for GitHub Pages. This file is outside the TV widget.
window.previewMatchday=function(){
  localCrest=function(id){return 'app/badges/'+id+'.png';};
  checkArtwork=function(id){liveChecks[id]={};};
  play=function(){message("Preview only · Play on TV");};
  catchup=function(){closeMenu();message("Catch-up links open on the TV");};
  refresh=function(){
    var list=clubList(),sec=section;
    jobs[sec]={count:1,total:1,failed:0};
    allItems=allItems.filter(function(v){return v.section!==sec;});
    for(var i=0;i<Math.floor(list.length/2);i++){
      var a=list[i][0],b=list[list.length-1-i][0];
      [a,b].forEach(function(n,k){
        if(i%3&&k)return;
        var club=baseSources(sec).find(function(src){return src[0][0]===n;});
        var id=club&&club[0][1];
        if(!prefs.clubs||prefs.disabled.indexOf(id)>=0)return;
        allItems.push({id:"demo"+sec.slice(0,3)+("00"+i).slice(-3)+k,title:(sec==="women"?"Barclays WSL ":"")+"Highlights | "+a+" v "+b,section:sec,club:n,channel:id,kind:sec==="women"?"league":"",seconds:i%6===5?153:489+((i*117+k*201)%380),published:Date.now()-(i+1)*3600000-k*1200000});
      });
    }
    render();
  };
  section="league2";tab=3;
};
