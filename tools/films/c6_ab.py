import asyncio,sys
sys.path.insert(0,'/home/claude/v6')
from cap4 import *
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await newpage(b)
    await view(pg,'about'); await preload(pg); await pg.wait_for_timeout(800)
    await top(pg,250); await shot(pg,'A/top2',600)
    print(await rect(pg,'#royaLibrary .ab-terms',0,False))
    for k in range(3):
      await pg.hover(f'#royaLibrary .ab-term:nth-child({k+1}) .ab-t'); await pg.wait_for_timeout(700)
      await pg.screenshot(path=C+f'A/term{k}.jpg',type='jpeg',quality=92)
      print(k,await rect(pg,f'#royaLibrary .ab-term:nth-child({k+1}) .hint',0,False))
    await pg.mouse.move(W-2,H-2); await pg.wait_for_timeout(400)
    g1=await pg.evaluate("(()=>{const R=document.getElementById('royaLibrary');return Math.round(document.querySelector('.abt .ab-group').getBoundingClientRect().top+R.scrollTop-169)})()")
    await scrollseq(pg,'A/s0',250,g1,160)
    await b.close()
asyncio.run(main())
