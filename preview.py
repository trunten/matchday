"""Generate a static, offline-style UI demo. No playback or TV calls."""
from pathlib import Path
root=Path(__file__).resolve().parent
app=root/"app"
s=(app/"app.js").read_text()
s=s[:s.index("function checkArtwork")]+"""function checkArtwork(id){liveChecks[id]={};}
function localCrest(id){return "app/badges/"+id+".png";}
"""+s[s.index("function crest(n)"):]
s=s[:s.index('function refresh(){')]+'''
function refresh(){
  var list=clubList(), sec=section;
  jobs[sec]={total:1,count:1,failed:0};
  allItems=allItems.filter(function(it){return it.section!==sec;});
  for(var i=0;i<list.length/2;i++){
    var a=list[i][0], b=list[list.length-i-1][0];
    [a,b].forEach(function(n,k){
      allItems.push({id:"demo-"+i+"-"+k,title:(sec==="women"?"Barclays WSL | ":"")+(i%5===4?"":"Extended ")+"Highlights | "+a+" v "+b,section:sec,club:n,kind:sec==="women"?"league":"",published:Date.now()-(i+1)*3600000-k*1200000});
    });
  }
  render();
}
'''+s[s.index('var pending;'):]
s=s[:s.index('function play(item)')]+'''function play(){message("Preview only · Playback available on TV");}
'''+s[s.index('var paths='):]
s=s.replace("hideThumbSpoilers=!hideThumbSpoilers;",'message("Thumbnails available in the TV app");hideThumbSpoilers=true;')
s=s.replace('window.localStorage.getItem','demoRead').replace('function save(k,v){','function save(k,v){return;')
s='function demoRead(){return null;}\n'+s
html=(app/'index.html').read_text().replace('width=1920,height=1080','width=device-width').replace('href="style.css"','href="app/style.css"').replace('<script src="app.js"></script>','<script>'+s+'</script>').replace('<div id="status">','<div style="color:#c2ff50">Preview · Sample fixtures</div><div id="status">')
(root/'preview.html').write_text(html)
