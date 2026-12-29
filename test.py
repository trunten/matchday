"""Offline player routing tests. CHROME may specify a local Chromium executable."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME"), args=["--no-sandbox"])
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.add_init_script("""window.calls=[];
    window.XMLHttpRequest=function(){
      this.open=(m,url)=>this.url=url;
      this.send=body=>{this.body=body;calls.push(this)};
      this.reply=(s,text='')=>{this.status=s;this.responseText=text;this.readyState=4;this.onreadystatechange()};
    };
    window.it={id:'abcdefghijk',title:'Highlights',club:'Test'};
    """)
    page.goto((Path(__file__).parent/'app/index.html').resolve().as_uri())
    ev=page.evaluate
    key=page.keyboard.press
    assert ev('preferredPlayer()==="internal"')
    page.keyboard.down("Enter")
    page.wait_for_timeout(730)
    page.keyboard.up("Enter")
    key("Enter")
    assert ev('panel==="players"')
    key("ArrowDown")
    key("Enter")
    page.reload()
    assert ev('preferredPlayer()==="tube"')
    ev('play(it)')
    assert ev('calls.at(-1).url.includes(":8085/") && calls.at(-1).body==="v=abcdefghijk"')
    ev('calls.at(-1).reply(404)')
    assert ev('calls.at(-1).url.includes(":8095/")')
    ev('calls.at(-1).reply(200)')
    assert ev('!session')
    ev('play(it);calls.at(-1).reply(404);calls.at(-1).reply(404)')
    assert ev('session.failed && session.routes[3]==="youtube"')
    for _ in range(3):
        key("ArrowDown")
    key("Enter")
    assert ev('calls.at(-1).url.includes(":8080/") && preferredPlayer()==="tube"')
    ev('calls.at(-1).reply(200); play(it)')
    key("Escape")
    assert ev('()=>{let n=calls.length;calls.at(-1).reply(404);return !session&&calls.length===n}')
    ev('prefs.player="internal";play(it);playError(session,"Test")')
    assert ev('session.routes[2]==="tube"&&session.routes[3]==="youtube"')
    key("ArrowDown")
    key("ArrowDown")
    key("Enter")
    assert ev('session.mode==="tube" && preferredPlayer()==="internal"')
    ev('calls.at(-1).reply(200);installRegistry({...registry,internalPlayer:false});play(it)')
    assert ev('session.mode==="tube" && !playerChoices().includes("internal")')
    ev('stopPlayer();prefs.player="youtube";play(it)')
    assert ev('calls.at(-1).url.includes(":8080/")')
    ev('calls.at(-1).reply(404)')
    assert ev('session.failed && !session.routes.includes("internal")')
    assert not errors, errors
    print("Saved choice, DIAL, cancellation, temporary choices and remote disable passed")
    # Use the real hosted wrapper code with a deterministic player stand-in.
    ev('stopPlayer();localStorage.removeItem("videoEngine");saveLocal("labPrefs",{player:"tube",minimum:9})')
    page.route("https://trunten.github.io/matchday/watch/",lambda r:r.fulfill(path="watch/index.html"))
    page.route("https://trunten.github.io/matchday/watch/player.js",lambda r:r.fulfill(path="watch/player.js"))
    page.route("https://www.youtube.com/iframe_api",lambda r:r.fulfill(content_type="text/javascript",body="""
    window.YT={Player:function(id,opts){
        var state=1,pos=3;
        this.getIframe=()=>document.getElementById(id);
        this.getPlayerState=()=>state;this.getDuration=()=>580;this.getCurrentTime=()=>pos;
        this.seekTo=t=>pos=t;
        this.pauseVideo=()=>{state=2;opts.events.onStateChange({data:2})};
        this.playVideo=()=>{state=1;opts.events.onStateChange({data:1})};
        setTimeout(()=>opts.videoId==='abcdefghijk'?opts.events.onError({data:101}):opts.events.onReady({target:this}),30);
    }};onYouTubeIframeAPIReady();"""))
    page.reload()
    assert ev('preferredPlayer()==="internal"&&prefs.minimum===9')
    ev('''()=>{it.club="Crystal Palace";it.title="Extended Highlights | Arsenal v Crystal Palace";it.published=Date.now();it.section="men";it.seconds=580;
    allItems=[it,{...it,id:"-NJ3zUpbuXk",club:"Arsenal"}];render();play(it)}''')
    page.wait_for_function("session.failed",timeout=4500)
    assert ev('session.routes[2]==="other" && el("failure").innerText.includes("101")')
    key("ArrowDown");key("ArrowDown");key("Enter")
    page.wait_for_function('session.started',timeout=4500)
    assert ev('session.item.id==="-NJ3zUpbuXk" && session.time===3')
    key('Enter')
    page.wait_for_function('session.paused',timeout=2500)
    key('ArrowRight')
    page.wait_for_timeout(600)
    assert ev('session.time===13')
    key('Escape')
    assert ev('!session && !document.querySelector("iframe") && shown.length===1')
    assert not errors, errors
    print("Migration, alternate channel, frame controls and return passed")
