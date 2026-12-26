import asyncio,sys,os,json
sys.path.insert(0,'/home/claude/vid')
from harness import setup
from playwright.async_api import async_playwright
W,H=1440,810; DSF=4/3
if os.environ.get('ZOOM'): W,H=1680,945; DSF=1920/1680
if os.environ.get('HI'): DSF*=2          # 4K: 3840-wide captures
SC="document.getElementById('royaLibrary')"
C='/home/claude/v6/cap/'
URL='http://localhost:8792/'
FILMCSS="#royaLibrary::-webkit-scrollbar{display:none}"
FILMCSS_OFF="""
#royaLibrary .lib{grid-template-columns:minmax(0,1fr)!important}
#royaLibrary .lib>.side{display:none!important}
#royaLibrary::-webkit-scrollbar{display:none}
#royaLibrary .lib::before{display:none!important}
"""
async def newpage(b,**kw):
    ctx=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=DSF,**kw)
    pg=await ctx.new_page(); await setup(pg)
    await pg.goto(URL,wait_until='domcontentloaded',timeout=60000); await pg.wait_for_timeout(4500)
    if FILMCSS: await pg.add_style_tag(content=FILMCSS)
    return pg
async def view(pg,v):
    await pg.evaluate(f"document.querySelector('#royaLibrary [data-view={v}]').click()"); await pg.wait_for_timeout(2200)
    await top(pg,0)
async def top(pg,y):
    await pg.evaluate(SC+f".scrollTop={y}"); await pg.wait_for_timeout(200)
async def st(pg): return await pg.evaluate(SC+".scrollTop")
async def sh(pg): return await pg.evaluate(SC+".scrollHeight-"+SC+".clientHeight")
async def preload(pg,y1=None):
    m=await sh(pg); y1=min(y1 or m,m)
    for y in range(0,int(y1)+400,400): await top(pg,y); await pg.wait_for_timeout(110)
    await top(pg,0); await pg.wait_for_timeout(500)
async def shot(pg,name,wait=300):
    await pg.mouse.move(W-2,H-2); await pg.wait_for_timeout(wait)
    p=C+name+('' if name.endswith(('.png','.jpg')) else '.jpg')
    os.makedirs(os.path.dirname(p),exist_ok=True)
    await pg.screenshot(path=p,type='jpeg',quality=92) if p.endswith('.jpg') else await pg.screenshot(path=p)
    return p
async def scrollseq(pg,name,y0,y1,n,wait=25):
    d=C+name; os.makedirs(d,exist_ok=True)
    for f in os.listdir(d): os.remove(os.path.join(d,f))
    await pg.mouse.move(W-2,H-2)
    for i in range(n):
        y=y0+(y1-y0)*i/max(1,n-1)
        await pg.evaluate(SC+f".scrollTop={y:.2f}")
        await pg.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")   # the page has drawn this scroll position
        if wait: await pg.wait_for_timeout(wait)
        await pg.screenshot(path=f'{d}/{i:04d}.jpg',type='jpeg',quality=90)
async def rect(pg,sel,nth=0,abs_=True):
    return await pg.evaluate("""([s,n,a])=>{const R=document.getElementById('royaLibrary');const e=[...document.querySelectorAll(s)][n];if(!e)return null;
      const r=e.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top+(a?R.scrollTop:0)),Math.round(r.width),Math.round(r.height)]}""",[sel,nth,abs_])
async def rects(pg,sel,abs_=True):
    n=await pg.evaluate(f"document.querySelectorAll({json.dumps(sel)}).length")
    return [await rect(pg,sel,i,abs_) for i in range(n)]

# ── film-only: the phone's Series picker, on the desktop bar (the rail is hidden) ──
SERIES_CSS="""
#royaLibrary .fs{position:relative;display:inline-flex;align-items:center;margin-right:.9rem;flex:none}
#royaLibrary .fs-btn{display:inline-flex;align-items:center;gap:.55rem;padding:.3rem .95rem .3rem .45rem;border:1px solid #e2b862;border-radius:99px;
  background:rgba(226,184,98,.1);color:#f0d79a;font:500 .66rem/1 Jost,sans-serif;letter-spacing:.16em;text-transform:uppercase;box-shadow:0 0 0 3px rgba(226,184,98,.08);cursor:pointer;white-space:nowrap}
#royaLibrary .fs-btn svg{width:.75rem;height:.75rem;fill:none;stroke:#f0d79a;stroke-width:1.8}
#royaLibrary .fs .lbf-fan{position:relative;display:inline-block;flex:none}
#royaLibrary .fs .lbf-fan img{position:absolute;top:0;left:0;object-fit:cover;border-radius:2px;border:1px solid rgba(0,0,0,.6);box-shadow:0 2px 6px rgba(0,0,0,.6)}
#royaLibrary .fs .lbf-fan img:nth-child(1){transform:rotate(-7deg);z-index:1}
#royaLibrary .fs .lbf-fan img:nth-child(3){transform:rotate(7deg);z-index:3}
#royaLibrary .fs-btn .lbf-fan{width:1.9rem;height:1.6rem}
#royaLibrary .fs-btn .lbf-fan img{width:1.08rem;height:1.6rem}
#royaLibrary .fs-btn .lbf-fan img:nth-child(2){left:.4rem;z-index:2}
#royaLibrary .fs-btn .lbf-fan img:nth-child(3){left:.8rem}
#royaLibrary .fs-list{position:absolute;left:0;top:calc(100% + .5rem);z-index:60;width:25rem;max-height:31rem;overflow:hidden;
  padding:.4rem;border:1px solid rgba(200,174,120,.45);border-radius:1rem;background:#0d0a07;box-shadow:0 1.2rem 3rem rgba(0,0,0,.8)}
#royaLibrary .fs-row{display:flex;align-items:center;gap:.9rem;width:100%;padding:.5rem .7rem;border:0;border-radius:.6rem;background:none;text-align:left;cursor:pointer}
#royaLibrary .fs-row.on{background:linear-gradient(90deg,rgba(201,162,92,.22),rgba(201,162,92,.04));box-shadow:inset 3px 0 0 #e2b862}
#royaLibrary .fs-row.hov{background:rgba(201,162,92,.1)}
#royaLibrary .fs-row .lbf-fan{width:3.1rem;height:2.6rem}
#royaLibrary .fs-row .lbf-fan img{width:1.75rem;height:2.6rem}
#royaLibrary .fs-row .lbf-fan img:nth-child(2){left:.65rem;z-index:2}
#royaLibrary .fs-row .lbf-fan img:nth-child(3){left:1.3rem}
#royaLibrary .fs-nm{flex:1;min-width:0;font-family:"Cormorant Garamond",serif;font-size:1.05rem;line-height:1.2;color:#eee3cd}
#royaLibrary .fs-row.on .fs-nm{color:#f3d892}
#royaLibrary .fs-nm small{display:block;margin-top:.15rem;font:500 .6rem Jost,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#a99a7a}
"""
SERIES_JS=r"""(()=>{
 if(window.__fs) return; window.__fs={open:false,hov:null};
 const R=document.getElementById('royaLibrary');
 const tri=TRILOGIES, all=STORIES.map(b=>b.num);
 const inS={};tri.forEach(t=>t.books.forEach(n=>inS[n]=1));
 const nums=k=>k==='all'?all:(k==='Standalone'?all.filter(n=>!inS[n]):((tri.find(t=>t.title===k||t.title.split(' \u00b7 ')[0]===k)||{books:[]}).books));
 const fan=k=>'<span class="lbf-fan">'+nums(k).slice().sort((a,b)=>b-a).slice(0,3).map(n=>'<img src="library/covers-400/'+(n<10?'0'+n:n)+'.webp">').join('')+'</span>';
 const CAR='<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
 function rows(){ // from the hidden rail, Stand alone second
   const r=[...R.querySelectorAll('.side [data-filter]')].map(b=>({k:b.dataset.filter,nm:(b.querySelector('.side-nm')||b).textContent.trim(),n:(b.querySelector('.side-ct')||{}).textContent,on:b.getAttribute('aria-pressed')==='true'}));
   const s=r.findIndex(x=>x.k==='Standalone'); if(s>1){r.splice(1,0,r.splice(s,1)[0]);}
   r.forEach(x=>{if(x.k==='all')x.nm='All series';});
   return r;}
 function put(){
   const ctrls=R.querySelector('.lb-ctrls'); if(!ctrls) return;
   let fs=ctrls.querySelector('.fs');
   const rs=rows(); const cur=rs.find(x=>x.on)||rs[0];
   const html='<button class="fs-btn" type="button">'+fan(cur.k)+'<span>'+cur.nm+'</span>'+CAR+'</button>'+
     (window.__fs.open?'<div class="fs-list">'+rs.map(x=>'<div class="fs-row'+(x.on?' on':'')+(window.__fs.hov===x.k?' hov':'')+'" data-fsk="'+x.k.replace(/"/g,'&quot;')+'">'+fan(x.k)+'<span class="fs-nm">'+x.nm+'<small>'+x.n+(x.n==='1'?' book':' books')+'</small></span></div>').join('')+'</div>':'');
   if(fs&&fs.dataset.h===html) return;
   if(!fs){fs=document.createElement('span');fs.className='fs';ctrls.insertBefore(fs,ctrls.firstChild);}
   fs.dataset.h=html; fs.innerHTML=html;}
 window.__fsPut=put;
 new MutationObserver(()=>requestAnimationFrame(put)).observe(R,{childList:true,subtree:true});
 put();
 window.__fsPick=k=>{window.__fs.open=false;const b=[...R.querySelectorAll('.side [data-filter]')].find(x=>x.dataset.filter===k);b&&b.click();setTimeout(put,50);};
 window.__fsSet=(o,h)=>{window.__fs.open=o;window.__fs.hov=h||null;put();};
})()"""
async def series_on(pg):
    await pg.add_style_tag(content=SERIES_CSS)
    await pg.evaluate(SERIES_JS); await pg.wait_for_timeout(500)
