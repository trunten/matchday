var panel="",cursor=0,rows=[],hold=null,held=false;
function closeMenu(){panel="";el("quick").style.display="none";el("quick").innerHTML="";}
function changeMenu(next,i){panel=next;cursor=i||0;paintMenu();}
function commitPrefs(reload){
  saveLocal('labPrefs',prefs);
  if(reload){
    jobs={};allItems=[];reset();refresh();
  }else render();
}
function catchup(url){
  try{
    var ctl=new tizen.ApplicationControl("http://tizen.org/appcontrol/operation/view",url);
    tizen.application.launchAppControl(ctl,null,function(){},function(){message('Open this programme in the broadcaster app');});
  }catch(e){message('Open this programme in the broadcaster app');}
  closeMenu();
}
function paintMenu(){
  if(!panel)return;
  rows=[];
  function add(label,value,fn){rows.push({label:label,value:value,action:fn});}
  function toggle(label,name){
    add(label,prefs[name]?"On":"Off",function(){prefs[name]=!prefs[name];commitPrefs(name!=="sponsors");});
  }
  var title='Quick menu',note='Use arrows and OK to choose. Back closes this menu.';
  if(panel==='main'){
    add("Video player",playerLabels[preferredPlayer()]+"  ›",function(){changeMenu("players",playerChoices().indexOf(preferredPlayer()));});
    add("League",section==="women"?"WSL":sectionName(),function(d){selectLeague((leagues.indexOf(section)+d+5)%5);});
    add("Filter by club",clubFilter?clubFilter[0]:"All clubs",function(){closeMenu();pick(false);});
    add("Show",extendedOnly?"Extended":"All highlights",function(){extendedOnly=!extendedOnly;reset();render();});
    add("Minimum length",prefs.minimum+" min",function(d){prefs.minimum=(prefs.minimum-2+d+14)%14+2;reset();commitPrefs(false);});
    add("Sources","Choose channels ›",function(){changeMenu("sources");});
    toggle("SponsorBlock","sponsors");
    add("Catch-up","BBC & ITV ›",function(){changeMenu("catch");});
    add("Refresh",section==="women"?"WSL":sectionName(),function(){closeMenu();refresh();});
    add("Clear video history","35 days",function(){changeMenu("clear");});
    if(cursor===4)note="Applies to Extended when the running time is known. Otherwise the app uses title and channel information.";
    if(cursor===6)note="Checks the current YouTube video ID with SponsorBlock and skips community-marked sponsor segments.";
    if(cursor===0)note="Choose the default player for YouTube highlights. You can change it here at any time.";
  }else if(panel==="players"){
    title="Video player";
    var choices=playerChoices();
    cursor=Math.min(cursor,choices.length-1);
    choices.forEach(function(mode){
      add(playerLabels[mode],preferredPlayer()===mode?"Selected":"",function(){
        prefs.player=mode;commitPrefs(false);closeMenu();message("Player saved · "+playerLabels[mode]);
      });
    });
    note={internal:"Plays inside Matchday with experimental ad filtering and optional SponsorBlock.",tube:"Uses TizenTube standalone or via TizenBrew. Install and open it once on this TV.",youtube:"Uses the Samsung YouTube app. Adverts may play."}[choices[cursor]];
    if(registry.internalPlayer===false)note+=" The Matchday player is temporarily disabled.";
  }else if(panel==="clear"){
    title="Clear history?";
    note="Removes saved listings and measured durations from this TV. Your preferences stay in place.";
    add("Cancel","",function(){changeMenu("main",9);});
    add("Clear and reload","",function(){
      leagues.forEach(function(sec){try{localStorage.removeItem("labHistory-"+sec);}catch(e){}});
      lengths={};saveLocal("labTimes",{});allItems=[];jobs={};closeMenu();reset();refresh();
    });
  }else if(panel==='catch'){
    title="Catch-up";note="Opens the broadcaster’s website outside Matchday. Account, location and TV browser restrictions may apply. Programme listings may show results.";
    add("Match of the Day","BBC iPlayer ↗",function(){catchup("https://www.bbc.co.uk/iplayer/episodes/b007t9y1/match-of-the-day");});
    add("EFL Highlights","ITVX ↗",function(){catchup("https://www.itv.com/watch/english-football-league-highlights/10a2272");});
  }else if(panel==='sources'){
    title="Sources";
    toggle("Club channels","clubs");toggle("EFL & WSL","league");toggle("Sky Sports","sky");toggle("Fan shows","fan");toggle("Direct streams","direct");
    add("Individual channels",section==="women"?"WSL":sectionName(),function(){changeMenu("channels");});
    note=["Club videos from both sides of each fixture.","League channels include selected extended EFL match edits.","Sky clips appear under All highlights unless a qualifying length is known.","Includes German Gills in League Two. Fan coverage can include commentary and discussion.","Plays compatible MP4 or HLS entries supplied by the source list. No direct streams are bundled.","Enable or disable feeds within the selected league. The source group must also be on."][cursor];
  }else{
    title="Channels";note="Up and down move through channels. Left or right jumps a page. OK toggles a channel.";
    var feeds=baseSources(section).map(function(p){return p[0];});
    registry.channels.forEach(function(c){if(c.sections.indexOf(section)>=0)feeds.push([c.name,c.id]);});
    feeds.forEach(function(c){
      var off=prefs.disabled.indexOf(c[1]);
      add(c[0],off<0?"On":"Off",function(){if(off<0)prefs.disabled.push(c[1]);else prefs.disabled.splice(off,1);commitPrefs(true);});
    });
  }
  cursor=Math.min(cursor,rows.length-1);
  var start=Math.min(Math.floor(cursor/9)*9,Math.max(0,rows.length-9));
  el('quick').style.display='flex';
  el('quick').innerHTML='<div class="drawer"><div class="kicker">MATCHDAY &nbsp; / &nbsp; 4.3'+(rows.length>9?' &nbsp; · &nbsp; '+(cursor+1)+' / '+rows.length:'')+'</div><h1>'+title+'</h1>'+
    rows.slice(start,start+9).map(function(r,i){return '<div class="setting'+(i+start===cursor?' focus':'')+'" data-menu="'+(i+start)+'">'+esc(r.label)+'<span>'+esc(r.value)+'</span></div>';}).join('')+'<p>'+esc(note)+'</p></div>';
}
function menuKey(k,back){
  if(back){
    if(panel==='main')closeMenu();
    else if(panel==='channels')changeMenu('sources',5);
    else changeMenu('main',panel==='players'?0:panel==='sources'?5:panel==='clear'?9:7);
    return;
  }
  if(k===38||k===40)cursor=Math.min(rows.length-1,Math.max(0,cursor+(k===40?1:-1)));
  else if(panel==='channels'&&(k===37||k===39))cursor=Math.min(rows.length-1,Math.max(0,cursor+(k===39?9:-9)));
  else if(k===13||k===37||k===39)rows[cursor].action(k===37?-1:1);
  paintMenu();
}
function finishHold(){clearTimeout(hold);hold=null;held=false;}
window.addEventListener('blur',finishHold);
document.addEventListener('keyup',function(e){
  if(e.keyCode!==13)return;
  var tap=hold!==null&&!held;
  finishHold();
  if(tap&&!session&&!panel){activate();e.preventDefault();}
});
