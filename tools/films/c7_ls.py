import asyncio,sys
sys.path.insert(0,'/home/claude/v6')
from cap4 import *
J={}
async def R(pg,k,s,abs_=False): J[k]=await rects(pg,s,abs_)
BK=119
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=await newpage(b)
    await view(pg,'listening'); await preload(pg); await pg.wait_for_timeout(800)
    await shot(pg,'SZ/top',600)
    J['max']=await sh(pg)
    await R(pg,'hero','#royaLibrary .lst-hero'); await R(pg,'strip','#royaLibrary .lst-strip'); await R(pg,'lrpick','#royaLibrary [data-lrpick]')
    await R(pg,'info','#royaLibrary .lst-info'); await R(pg,'listen','#royaLibrary .lst-info [data-listen]')
    print(json.dumps(J))
    # scroll so the strip sits in view, then swipe it
    sy=max(0,J['strip'][0][1]+J['strip'][0][3]-H+30) if J['strip'] else 0
    await top(pg,sy); J['sy']=sy; await shot(pg,'SZ/strip0',500)
    await R(pg,'strip_v','#royaLibrary .lst-strip')
    sc=await pg.evaluate("(()=>{const s=document.querySelector('#royaLibrary .lst-strip');const cand=[s,...s.querySelectorAll('*')].find(e=>e.scrollWidth>e.clientWidth+20);return cand?[cand.className,cand.scrollWidth-cand.clientWidth]:null})()")
    print('strip scroller',sc); J['stripsc']=sc
    d=C+'SZ/stripseq'; os.makedirs(d,exist_ok=True)
    N=170; mx=sc[1] if sc else 0; dist=min(mx,1400)
    for i in range(N):
      x=dist*(1-(1-i/(N-1))**2) if False else dist*i/(N-1)
      await pg.evaluate(f"(()=>{{const s=document.querySelector('#royaLibrary .lst-strip');const c=[s,...s.querySelectorAll('*')].find(e=>e.scrollWidth>e.clientWidth+20);c.scrollLeft={x:.1f}}})()")
      await pg.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))"); await pg.wait_for_timeout(20); await pg.screenshot(path=f'{d}/{i:04d}.jpg',type='jpeg',quality=90)
    J['thumb52']=await rect(pg,'#royaLibrary .lst-th[data-lstn="52"]',0,False)
    await pg.evaluate("document.querySelector('#royaLibrary .lst-th[data-lstn=\"52\"]')?.click()"); await pg.wait_for_timeout(2200)
    await top(pg,sy); await shot(pg,'SZ/st52',800)
    # series list
    await top(pg,0); await pg.wait_for_timeout(300)
    await pg.evaluate("document.querySelector('#royaLibrary [data-lrpick]').click()"); await pg.wait_for_timeout(1500)
    await shot(pg,'SZ/list0',500)
    await R(pg,'lrows','#royaLibrary .lrs-list [data-lrseries]')
    lmx=await pg.evaluate("(()=>{const l=document.querySelector('#royaLibrary .lrs-list');return l.scrollHeight-l.clientHeight})()"); J['lmx']=lmx
    d=C+'SZ/listseq'; os.makedirs(d,exist_ok=True)
    N=170
    for i in range(N):
      await pg.evaluate(f"document.querySelector('#royaLibrary .lrs-list').scrollTop={lmx*0.55*i/(N-1):.1f}")
      await pg.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))"); await pg.wait_for_timeout(20); await pg.screenshot(path=f'{d}/{i:04d}.jpg',type='jpeg',quality=90)
    await R(pg,'lrows_end','#royaLibrary .lrs-list [data-lrseries]')
    await pg.evaluate("document.querySelector('#royaLibrary .lrs-list').scrollTop=0"); await pg.wait_for_timeout(300)
    await pg.evaluate("document.querySelector('#royaLibrary [data-lrseries^=\"The Mother Tongue\"]').click()"); await pg.wait_for_timeout(2200)
    await top(pg,sy); await shot(pg,'SZ/mt',800)
    await R(pg,'hero_mt','#royaLibrary .lst-hero')
    # back to all, choose No. BK for the card and the reader
    await pg.evaluate("document.querySelector('#royaLibrary [data-lrpick]').click()"); await pg.wait_for_timeout(900)
    await pg.evaluate("document.querySelector('#royaLibrary [data-lrseries]').click()"); await pg.wait_for_timeout(1500)
    await pg.evaluate(f"document.querySelector('#royaLibrary .lst-th[data-lstn=\"{BK}\"]')?.click()"); await pg.wait_for_timeout(2200)
    await top(pg,sy); await shot(pg,f'SZ/st{BK}',800)
    await R(pg,'listen_bk','#royaLibrary .lst-info [data-listen]')
    await pg.evaluate(f"document.querySelector('#royaLibrary .lst-info [data-listen=\"{BK}\"]').click()"); await pg.wait_for_timeout(1500)
    await shot(pg,'SZ/card',600); await R(pg,'opts','.lsn .lsn-opt')
    json.dump(J,open(C+'SZ/pos.json','w')); print(json.dumps(J)[:2500])
    await b.close()
asyncio.run(main())
