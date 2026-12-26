import asyncio,sys
sys.path.insert(0,'/home/claude/v6')
from cap4 import *
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await newpage(b)
    await view(pg,'library'); await preload(pg,2600); await pg.wait_for_timeout(600)
    await top(pg,329); await shot(pg,'L/feat',800)
    print(await rect(pg,'#royaLibrary .rl-feat',0,False))
    await b.close()
asyncio.run(main())
