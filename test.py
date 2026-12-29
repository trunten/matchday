from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 t=b.new_page(viewport={'width':1920,'height':1080})
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.route('https://**',lambda r:r.abort())
 t.add_init_script('''window.calls=[];window.XMLHttpRequest=function(){this.open=(m,url)=>this.url=url;this.send=(body)=>{this.body=body;calls.push(this)};this.reply=(s,text)=>{this.status=s;this.responseText=text;this.readyState=4;this.onreadystatechange()}}''')
 t.goto(pathlib.Path('app/index.html').resolve().as_uri())
 ev=t.evaluate
 def key(*keys):
  for k in keys:t.keyboard.press(k)
 def snap(n):
  t.wait_for_timeout(220);t.screenshot(path='/tmp/'+n+'.png')
 print(errors,ev('calls.length'))
 ev('''()=>{
 window.reply=(call,id,title,age)=>call.reply(200,'<feed xmlns:yt="urn:yt"><entry><yt:videoId>'+String(id).padStart(11,'0')+'</yt:videoId><title>'+title+'</title><published>'+new Date(Date.now()-age*3600000).toISOString()+'</published></entry></feed>')
 window.remoteKey=k=>document.dispatchEvent(new KeyboardEvent("keydown",{keyCode:k}))
 ;[1,14,13,6,5,2,15,4,7,9].forEach((n,i)=>reply(calls[n],i,'Extended Highlights | '+CLUBS[n][0]+' 3-0 '+CLUBS[[5,15,11,16,19,10,17,18,8,3][i]][0],i+1))
 }''')
 snap("tv")
 print(errors,ev('[shown.length,zone,document.querySelector("#tools").scrollWidth]'))
 key('ArrowDown','ArrowDown')
 assert ev('focusIdx===8 && page===8')
 ev('reply(calls[0],33,"Extended Highlights Bournemouth 2-0 Chelsea",0)')
 t.wait_for_timeout(200)
 assert ev('focusIdx===9 && shown[9].id.endsWith("8")')
 key("Enter","Enter")
 assert ev('calls.length===22 && calls[21].body==="v=00000000008"')
 ev('calls[21].reply(500,"");calls[22].reply(200,"")')
 ev('remoteKey(404);remoteKey(403)')
 snap('picker')
 print(errors,ev('[calls.length,section,zone]'))
 assert ev('calls.length===48 && section==="champ"')
 ev('calls[3].reply(500,"");reply(calls[23],50,"Extended highlights Birmingham v Middlesbrough",1)')
 t.wait_for_timeout(180)
 assert ev('jobs.champ.count===1 && shown.length===1 && pickerOpen')
 key('Escape')
 ev('remoteKey(406);reply(calls[24],51,"Extended highlights Blackburn v Derby",0)')
 assert ev('jobs.champ.count===0 && shown.length===1')
 ev('remoteKey(403)')
 key(*['ArrowDown']*4,*['ArrowRight']*4,'Enter')
 assert ev('clubFilter[0]==="Wrexham" && zone==="tool"')
 ev('remoteKey(403)');key(*['ArrowUp']*4,*['ArrowLeft']*4,'Enter')
 assert ev('clubFilter===null')
 ev('homeTeam="Wolverhampton Wanderers";clubFilter=CHAMP_CLUBS[22];hideThumbSpoilers=false;render()')
 print(ev('Array.from(document.querySelectorAll(".tool")).map(x=>[x.innerText,x.clientWidth,x.scrollWidth,x.offsetHeight,x.scrollHeight])'))
 print(errors)
 assert not errors
 for sec in ['league1','league2','women','men']:
  ev('remoteKey(404)')
  assert ev('section')==sec
  ev('remoteKey(403)')
  assert ev('document.querySelector(".options").getBoundingClientRect().bottom<1080')
  key("Escape")
 ev('remoteKey(405)')
 assert ev('!extendedOnly && !matchesClub("Middlesbrough",LEAGUE1_CLUBS[16]) && !matchesClub("Bristol Rovers",CHAMP_CLUBS[1])')
 ev('jobs={}; allItems=[];refresh();calls.slice(-21).forEach(x=>x.reply(500,"")); calls.slice(-21).forEach(x=>x.reply(500,""))')
 t.wait_for_timeout(200)
 assert ev('jobs.men.failed===21 && zone==="tool" && document.querySelector("#empty").textContent.includes("unavailable")')
 ev('''()=>{
 window.add=(id,title,hours,club)=>allItems.push({section:"men",title:"Extended Highlights "+title,club:club,id:id,published:Date.now()-hours*3600000,kind:"",thumb:""});
 jobs.men.failed=0;extendedOnly=true;hideThumbSpoilers=true;homeTeam=null;clubFilter=null;zone="grid";reset();
 add("00000000001","Arsenal 1-1 Chelsea",2,"Arsenal");
 add("00000000002","Chelsea v Arsenal",3,"Chelsea");
 add("00000000003","Arsenal v Chelsea",120,"Arsenal");
 add("00000000004","Chelsea 2-0 Arsenal",5,"Chelsea");
 add("00000000005","Villa",1,"Aston Villa");
 add("00000000006","Villa",1,"Aston Villa");
 add("00000000006","Villa",1,"Aston Villa");
 render();
 }''')
 assert ev('shown.length===5 && shown[2].videos.length===2')
 key("ArrowRight","ArrowRight","Enter","ArrowDown")
 assert ev('zone==="video" && videoId.endsWith("2")')
 ev('add("00000000007","Chelsea v Arsenal",0,"Sky Sports");render()')
 assert ev('zone==="video" && videoIdx===2 && videoId.endsWith("2") && focusIdx===0')
 key("Enter")
 assert ev('calls[calls.length-1].body==="v=00000000002" && zone==="grid"')
 ev('calls[calls.length-1].reply(200,"")')
 key("Enter","Escape")
 assert ev('zone==="grid" && focusIdx===0')
 key("ArrowRight","Enter")
 assert ev('calls[calls.length-1].body==="v=00000000005"')
 assert not errors,errors
 print('Tests passed')
 ev('calls.at(-1).reply(200,"")')
 ev('''window.launchTest=()=>play({id:"abcdefghijk"});window.failDial=()=>{calls.at(-1).reply(404,"");calls.at(-1).reply(403,"")};launchTest();failDial()''')
 assert ev('calls.at(-1).url.includes("8095") && !!el("playbackChoice")')
 t.screenshot(path='dist/playback-test.png')
 key("Escape")
 assert ev('!el("playbackChoice") && !calls.some(c=>c.url.includes(":8080/"))')
 ev("launchTest();failDial()")
 key("Enter")
 assert ev('calls.at(-1).url.includes("8085")')
 ev('failDial()')
 key("ArrowDown","Enter")
 assert ev('calls.at(-1).url.includes(":8080/") && calls.at(-1).body==="v=abcdefghijk"')
 ev('calls.at(-1).reply(201,"");launchTest();failDial()')
 assert ev('!!el("playbackChoice")')
 key("Escape")
 ev('''window.starts=[];window.tizen={ApplicationControlData:function(k,v){this.args=JSON.parse(v[0]);},ApplicationControl:function(a,b,c,d,data){this.data=data;},application:{launchAppControl:(c,id,ok,bad)=>{starts.push([id,c.data[0].args]);if(id.includes("TizenTube"))bad();else ok()}}};launchTest();failDial()''')
 assert ev('starts.length===2 && starts[1][1].args==="v=abcdefghijk" && !busy && !el("playbackChoice")')
 ev('tizen.application.launchAppControl=(ctrl,id,ok)=>{starts.push([id]);ok()};launchTest();failDial()')
 assert ev('starts.length===3 && starts[2][0].includes("TizenTube") && !busy')
 assert not errors,errors
 print("Player tests passed")
