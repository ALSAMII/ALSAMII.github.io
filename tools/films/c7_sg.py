import asyncio,sys
sys.path.insert(0,'/home/claude/v6')
from cap4 import *
J={}
HOLD=1
async def R(pg,k,s,abs_=False): J[k]=await rects(pg,s,abs_)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=await newpage(b)
    await view(pg,'songs'); await preload(pg); await pg.wait_for_timeout(1000)
    await shot(pg,'G/top',600)
    tgt=await pg.evaluate("(()=>{const t=document.querySelectorAll('#royaLibrary .rec-trk-play')[1];const sc=document.getElementById('royaLibrary');return Math.round(t.getBoundingClientRect().top+sc.scrollTop-300)})()")
    tgt=min(tgt,await sh(pg)); J['tgt']=tgt
    await scrollseq(pg,'G/scroll',0,tgt,90)
    await R(pg,'trk','#royaLibrary .rec-trk-play'); await R(pg,'rows','#royaLibrary .rec-trk')
    J['trktxt']=await pg.evaluate("[...document.querySelectorAll('#royaLibrary .rec-trk')].slice(0,8).map(e=>e.innerText.replace(/\\s+/g,' ').slice(0,60))")
    await shot(pg,'G/album',400)
    await pg.locator('#royaLibrary .rec-trk-play').nth(HOLD).click(); await pg.wait_for_timeout(3500); await shot(pg,'G/playing',300)
    await R(pg,'dock','#recDock, .rec-dock')
    for k in [2,3,4]:
      await pg.locator('#royaLibrary .rec-trk-add').nth(k).click(); await pg.wait_for_timeout(500)
    await pg.locator('.rec-dock-lyr').first.click(); await pg.wait_for_timeout(2200); await pg.mouse.move(W-2,300); await shot(pg,'G/lyrics',200)
    await R(pg,'booklink','.rec-booklink'); await R(pg,'note','#recThNote, #recThNoteIn')
    J['booktxt']=await pg.evaluate("[...document.querySelectorAll('.rec-booklink')].map(e=>e.textContent)")
    await pg.wait_for_timeout(3000); await shot(pg,'G/lyrics2',200)
    await pg.locator('.rec-dock-lyr').first.click(); await pg.wait_for_timeout(1000)
    await pg.locator('.rec-dock-q').first.click(); await pg.wait_for_timeout(1300); await pg.mouse.move(W-2,300); await shot(pg,'G/queue',200)
    await R(pg,'qpanel','.rec-q, .rec-queue, [class*=rec-dock-qp]')
    await pg.locator('.rec-dock-q').first.click(); await pg.wait_for_timeout(800)
    # the book link, from the lyrics
    await pg.locator('.rec-dock-lyr').first.click(); await pg.wait_for_timeout(1500)
    await pg.evaluate("[...document.querySelectorAll('.rec-booklink')].find(e=>e.offsetParent)?.click()"); await pg.wait_for_timeout(2500)
    await shot(pg,'G/book',400)
    await R(pg,'dock2','#recDock, .rec-dock')
    json.dump(J,open(C+'G/pos.json','w')); print(json.dumps(J)[:2500])
    await b.close()
asyncio.run(main())
