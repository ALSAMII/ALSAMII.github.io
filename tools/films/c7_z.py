import asyncio,sys
sys.path.insert(0,'/home/claude/v6')
from cap4 import *
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await newpage(b)
    for v,n in [('about','about'),('library','library'),('listening','listen'),('songs','songs'),('notes','notes')]:
      await view(pg,v); await pg.wait_for_timeout(1500); await shot(pg,f'Z/{n}',700)
    await b.close()
asyncio.run(main())
