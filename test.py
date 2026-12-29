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
