import asyncio,sys
sys.path.insert(0,'/home/claude/v6')
from cap4 import *
J={}
MSG="Dear Chew Z,\nI finished it at three in the morning. I am still listening for the pipes."
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=await newpage(b)
    await view(pg,'about'); await preload(pg); await pg.wait_for_timeout(800)
    await shot(pg,'A/top',600)
    ROW=await pg.evaluate("(()=>{const R=document.getElementById('royaLibrary');const e=R.querySelector('.ab-row[data-rec=\"78\"]');return Math.round(e.getBoundingClientRect().top+R.scrollTop-169)})()")
    MX=await sh(pg); print('ROW',ROW,'MX',MX)
    G=await pg.evaluate("(()=>{const R=document.getElementById('royaLibrary');const A=e=>Math.round(e.getBoundingClientRect().top+R.scrollTop-169);const g=[...document.querySelectorAll('.abt .ab-group')].map(A);const rs=[...document.querySelectorAll('.abt .rs-row')].map(A);return {g,rs:A(document.querySelector('.abt .rs-lede')),last:rs[rs.length-1],cta:A(document.querySelector('.rs-cta[data-series=\x22The Mother Tongue\x22]'))}})()")
    print('G',G); J['G']=G
    g1,g2,g3=G['g']; RS=G['rs']; LAST=G['last']
    SEQ=[('s4',ROW,RS,100),('s6',LAST,MX,160)]
    for n,a,z,k in SEQ: await scrollseq(pg,'A/'+n,a,z,k)
    await top(pg,ROW); await shot(pg,'A/row78',600)
    J['row78']=await rect(pg,'#royaLibrary .ab-row[data-rec="78"]',0,False)
    await pg.evaluate("document.querySelector('#royaLibrary .ab-row[data-rec=\"78\"] .bs-song').click()"); await pg.wait_for_timeout(3500)
    await top(pg,ROW); await shot(pg,'A/row78_song',800)
    await pg.evaluate("document.querySelectorAll('audio').forEach(a=>a.pause())")
    await pg.evaluate("document.querySelector('.rec-dock-x, #recDock [aria-label*=lose]')?.click()"); await pg.wait_for_timeout(600)
    await top(pg,G['cta']-200); await shot(pg,'A/cta_mt',600)
    await pg.evaluate("document.querySelector('#royaLibrary .rs-cta[data-series=\"The Mother Tongue\"]').click()"); await pg.wait_for_timeout(2500)
    await preload(pg); await top(pg,0); await pg.wait_for_timeout(700)
    mx=await sh(pg); J['mt_max']=mx; await shot(pg,'A/mt0',600)
    await scrollseq(pg,'A/mtseq',0,min(mx,900),95)
    await pg.evaluate("[...document.querySelectorAll('#royaLibrary [data-rec=\"126\"]')].find(e=>e.offsetParent)?.click()"); await pg.wait_for_timeout(2200)
    await shot(pg,'A/rec126',600)
    pg.context.on('page',lambda np: asyncio.ensure_future(np.close()))
    await pg.evaluate("[...document.querySelectorAll('#royaLibrary .rec .bcard-read')].find(e=>!e.classList.contains('is-listen'))?.click()"); await pg.wait_for_timeout(1500)
    await shot(pg,'A/gate',500)
    try:
      await pg.locator('.bm-gate-yes').first.hover(); await pg.wait_for_timeout(400); await shot(pg,'A/gate_hover',100)
    except Exception as e: print('gate err',e)
    pg3=await newpage(b)
    await view(pg3,'library')
    await pg3.evaluate("document.querySelector('[data-reach]').click()"); await pg3.wait_for_timeout(1600)
    await shot(pg3,'A/letter0',500)
    t=pg3.locator('textarea:visible').first
    await t.click(); await pg3.mouse.move(W-2,H-2)
    os.makedirs(C+'A/type',exist_ok=True)
    for i,ch in enumerate(MSG):
      await t.type(ch); await pg3.screenshot(path=C+f'A/type/{i:03d}.jpg',type='jpeg',quality=90)
    json.dump(J,open(C+'A/pos.json','w')); print('ab',json.dumps(J))
    await b.close()
asyncio.run(main())
