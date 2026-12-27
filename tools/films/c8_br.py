# Version 1 · last updated 2026-12-27 08:57 PST — About film: Notes with the back-room door, then the back room itself (cap/N2/, cap/B/)
import asyncio,sys,os,json
sys.path.insert(0,'/home/claude/v6')
from cap4 import *
from harness import setup
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pos={}
        # ── Notes, with the key beside the signature ──
        pg=await newpage(b)
        await view(pg,'notes'); await pg.wait_for_timeout(800)
        pos['sig']=await rect(pg,'.ab-sig--door',0,False); pos['door']=await rect(pg,'.br-sig',0,False)
        pos['notes_h']=await sh(pg)
        await shot(pg,'N2/notes')
        await pg.hover('.br-sig'); await pg.wait_for_timeout(500)
        await pg.screenshot(path=C+'N2/notes_door.jpg',type='jpeg',quality=92)
        await pg.context.close()
        # ── the back room ──
        ctx=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=DSF)
        pg=await ctx.new_page(); await setup(pg)
        await pg.goto(URL+'back-room/',wait_until='domcontentloaded',timeout=60000); await pg.wait_for_timeout(4500)
        await pg.add_style_tag(content="html::-webkit-scrollbar{display:none}")
        async def go(y):
            await pg.evaluate(f"window.scrollTo(0,{y})"); await pg.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))"); await pg.wait_for_timeout(400)
        async def snap(n):
            await pg.mouse.move(W-2,H-2); await pg.wait_for_timeout(300)
            os.makedirs(C+'B',exist_ok=True); await pg.screenshot(path=C+'B/'+n+'.jpg',type='jpeg',quality=92)
        await go(0); await snap('top')
        bar=await pg.evaluate("document.querySelector('nav.bar').getBoundingClientRect().top+scrollY"); pos['bar']=bar
        cat=await pg.evaluate("document.querySelector('#v-books').getBoundingClientRect().top+scrollY"); pos['cat']=cat
        await go(cat-70); await snap('table')
        tab=await pg.evaluate("document.querySelector('#books .bt').getBoundingClientRect().top+scrollY"); pos['bt']=tab
        await go(tab-110); await snap('rows')
        await pg.evaluate("document.querySelector('tr.row').click()"); await pg.wait_for_timeout(700)
        await go(tab-110); await snap('open')
        seal=await pg.evaluate("(()=>{const e=document.querySelector('.seal');return e?e.getBoundingClientRect().top+scrollY:null})()"); pos['seal']=seal
        if seal: await go(seal-H*0.55); await snap('seal')
        await pg.evaluate("document.querySelector('tr.row').click()"); await pg.wait_for_timeout(500)
        for v in ['series','characters','themes','poems','influences']:
            await pg.evaluate(f"document.querySelector('.tab[data-v={v}]').click()"); await pg.wait_for_timeout(900)
            await go(bar); await snap(v)
        json.dump(pos,open(C+'B/pos.json','w')); print('done',pos)
        await b.close()
asyncio.run(main())
