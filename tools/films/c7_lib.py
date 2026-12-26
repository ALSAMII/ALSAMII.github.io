import asyncio,sys
sys.path.insert(0,'/home/claude/v6')
from cap4 import *
J={}
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=await newpage(b)
    await view(pg,'library'); await preload(pg,2600); await pg.wait_for_timeout(600)
    await shot(pg,'L/top',600)
    J['feat']=await rect(pg,'#royaLibrary .rl-feat',0,False)
    async def rail(k):
      await pg.evaluate(f"document.querySelector('#royaLibrary .side [data-filter=\"{k}\"]').click()"); await pg.wait_for_timeout(2200); await top(pg,0)
    await rail('From the Delgoshā'); await shot(pg,'L/delg',800)
    J['bar']=await rect(pg,'#royaLibrary .lb-bar',0,False); J['sorts']=await rect(pg,'#royaLibrary .lb-bar [data-sortpick="shortest"]',0,False)
    await rail('Standalone'); await shot(pg,'L/solo',800)
    await rail('all')
    await pg.evaluate("document.querySelector('#royaLibrary [data-sortpick=\"shortest\"]').click()"); await pg.wait_for_timeout(1800); await top(pg,0); await shot(pg,'L/short',800)
    await pg.evaluate("document.querySelector('#royaLibrary [data-sortpick=\"newest\"]').click()"); await pg.wait_for_timeout(1800); await top(pg,0)
    s=pg.locator('#royaLibrary .lb-bar #libSearch, #libSearch').first; await s.click()
    os.makedirs(C+'L/type',exist_ok=True)
    for i,t in enumerate(['M','Mo','Moo','Moon']):
      await s.fill(t); await pg.wait_for_timeout(700); await top(pg,0); await pg.mouse.move(W-2,H-2); await pg.wait_for_timeout(250)
      await pg.screenshot(path=C+f'L/type/{i:03d}.jpg',type='jpeg',quality=92)
    await s.fill(''); await pg.wait_for_timeout(1200); await pg.mouse.click(W-5,300); await top(pg,0)
    gy=await pg.evaluate("(()=>{const R=document.getElementById('royaLibrary');const e=R.querySelector('[data-rec=\"126\"]');e.scrollIntoView({block:'center'});return R.scrollTop})()")
    await pg.wait_for_timeout(900); J['gy']=gy; await shot(pg,'L/grid',800)
    await top(pg,0)
    await pg.evaluate("document.querySelector('#royaLibrary [data-mode=\"list\"]').click()"); await pg.wait_for_timeout(1800); await top(pg,0); await shot(pg,'L/list',800)
    await pg.evaluate("document.querySelector('#royaLibrary [data-mode=\"grid\"]').click()"); await pg.wait_for_timeout(1800)
    await pg.evaluate(f"document.getElementById('royaLibrary').scrollTop={gy}"); await pg.wait_for_timeout(600)
    await pg.evaluate("document.querySelector('#royaLibrary [data-rec=\"126\"]').click()"); await pg.wait_for_timeout(2200)
    await shot(pg,'L/rec',900)
    J['acts']=await rects(pg,'#royaLibrary .rec .bcard-acts',False)
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(1200); await top(pg,0); await pg.wait_for_timeout(600)
    await pg.evaluate("document.querySelector('#royaLibrary [data-zoom=\\'130\\']').click()"); await pg.wait_for_timeout(2600)
    for k in range(6):
      await shot(pg,f'L/zoom{k}',500)
      await pg.locator('[data-zoomstep="1"]').first.click(); await pg.wait_for_timeout(1500)
    json.dump(J,open(C+'L/pos.json','w')); print('lib',json.dumps(J))
    await b.close()
asyncio.run(main())
