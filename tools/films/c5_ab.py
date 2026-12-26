import asyncio,sys
sys.path.insert(0,'/home/claude/v6')
from cap4 import *
J={}
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await newpage(b)
    await view(pg,'about'); await preload(pg); await pg.wait_for_timeout(800)
    J['nav']=await rects(pg,'#royaLibrary [data-view]',False)
    J['terms']=await rect(pg,'#royaLibrary .ab-terms',0,False)
    J['t']=await rects(pg,'#royaLibrary .ab-t',False)
    for k in range(3):
      await pg.hover(f'#royaLibrary .ab-term:nth-child({k+1}) .ab-t'); await pg.wait_for_timeout(700)
      await pg.screenshot(path=C+f'A/term{k}.jpg',type='jpeg',quality=92)
      J[f'hint{k}']=await rect(pg,f'#royaLibrary .ab-term:nth-child({k+1}) .hint',0,False)
    await pg.mouse.move(W-2,H-2); await pg.wait_for_timeout(400)
    G=await pg.evaluate("(()=>{const R=document.getElementById('royaLibrary');const A=e=>Math.round(e.getBoundingClientRect().top+R.scrollTop-169);const g=[...document.querySelectorAll('.abt .ab-group')].map(A);return {g,row:A(document.querySelector('.ab-row[data-rec=\x2278\x22]')),rs:A(document.querySelector('.abt .rs-lede'))}})()")
    g1,g2,g3=G['g']
    for n,a,z,k in [('s1b',g1,g2,200),('s2b',g2,g3,250),('s3b',g3,G['row'],200),('s5b',G['rs'],G['rs']+1541,330)]:
      await scrollseq(pg,'A/'+n,a,z,k)
    await view(pg,'notes'); await pg.wait_for_timeout(1500); await shot(pg,'N/top',800)
    json.dump(J,open(C+'A/pos5.json','w')); print(json.dumps(J))
    await b.close()
asyncio.run(main())
