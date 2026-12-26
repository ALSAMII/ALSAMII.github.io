import asyncio, os, urllib.request
FONT_CSS=open('/home/claude/fonts/all.css').read()
FONT_DIR='/home/claude/fonts/node_modules/@fontsource/'
SILENT=None
async def setup(pg):
    async def fonts(r):
        await r.fulfill(body=FONT_CSS, headers={'content-type':'text/css','access-control-allow-origin':'*'})
    async def fontfile(r):
        p=r.request.url.split('fontsrv.local/')[1]
        await r.fulfill(path=FONT_DIR+p, headers={'content-type':'font/woff2','access-control-allow-origin':'*'})
    async def b2(r):
        u=r.request.url
        hdr={}
        if 'range' in r.request.headers:
            rg=r.request.headers['range']
            if rg.endswith('-') and u.endswith('.mp3'):
                a=int(rg.split('=')[1][:-1]); rg='bytes=%d-%d'%(a,a+3_000_000)
            hdr['Range']=rg
        loop=asyncio.get_event_loop()
        def fetch():
            req=urllib.request.Request(u,headers=hdr)
            try:
                with urllib.request.urlopen(req,timeout=60) as resp:
                    return resp.status, dict(resp.headers), resp.read()
            except urllib.error.HTTPError as e:
                return e.code, dict(e.headers), e.read()
        st,h,body=await loop.run_in_executor(None,fetch)
        keep={k:v for k,v in h.items() if k.lower() in ('content-type','content-range','accept-ranges','content-length')}
        keep['access-control-allow-origin']='*'
        await r.fulfill(status=st, body=body, headers=keep)
    await pg.route('https://fonts.googleapis.com/**', fonts)
    await pg.route('http://fontsrv.local/**', fontfile)
    await pg.route('https://f005.backblazeb2.com/**', b2)
    await pg.route('https://fonts.gstatic.com/**', lambda r: r.abort())
