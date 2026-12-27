# Version 1 · last updated 2026-12-27 08:57 PST — About v13: the v12 timeline (films7.about5) with cuts, the cover walk ending at No. 127,
# "every series on one list" removed, and the Notes / back-room part inserted before "write back".
import os,sys,re,subprocess
sys.path.insert(0,'/home/claude/v6')
from films7 import *
A='/home/claude/v6/aud/'
# cuts on the v12 film timeline (= aud/about6.wav time); each leaves about 0.7 s of the original pause
CUT8=[(52.30,54.35),   # Noir: the hold on its books
      (58.60,60.72),   # Transgressive: the hold on its books
      (64.50,66.20),   # after Plausible
      (71.25,72.00),   # after the Song line
      (78.85,85.42),   # "At the foot of the page, every series on one list." and its pauses
      (89.35,90.03),   # after The Mother Tongue
      (96.25,97.10),   # after the 18+ question
      (125.30,130.35), # after the cover walk (now 130 -> 127)
      (164.05,164.83), # after the Listening Room
      (180.70,181.30)] # after Songs: the Notes part goes in here
INS_AT=180.70
def notes_lines(wav=A+'notes.wav'):
    """(start,end) of each spoken line in the Notes narration, and its length"""
    if not os.path.exists(wav):
        L=[(0.0,2.4),(3.2,5.3),(6.3,9.3),(10.1,16.6),(17.6,21.8),(22.8,27.8)]; return L,28.0
    o=subprocess.run(['ffmpeg','-i',wav,'-af','silencedetect=n=-40dB:d=0.4','-f','null','-'],capture_output=True,text=True).stderr
    ss=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',o)]; se=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',o)]
    D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',wav],capture_output=True,text=True).stdout)
    sil=[(a,b) for a,b in zip(ss,se+[D]) if b-a>0.4]
    t0=sil[0][1] if sil and sil[0][0]<0.05 else 0.0
    sil=[(a,b) for a,b in sil if a>t0+0.1 and a<D-0.1]
    L=[]; cur=t0
    for a,b in sil: L.append((cur,a)); cur=b
    L.append((cur,D if not sil or sil[-1][1]<D else sil[-1][0]))
    return L,D
import json as _j
_NJ=_j.load(open(A+'notes_lines.json')); NL=[tuple(x) for x in _NJ['lines']]; ND=_NJ['dur']; NB4=_NJ['l4_b']; NB5=_NJ['l5_b']
GAP=ND+0.6                     # the Notes narration, then 0.6 s before "write back"
def R(t):
    """v12 time -> v13 time"""
    out=t
    for a,b in CUT8:
        if t>=b: out-=b-a
        elif t>a: out-=t-a
    if t>=INS_AT: out+=GAP
    return out
def notes_part(t0):
    """the Notes / back-room shots, t0 = where the Notes narration starts on the v13 timeline"""
    L=[(t0+a,t0+b) for a,b in NL]
    while len(L)<6: L.append(L[-1])
    l1,l2,l3,l4,l5,l6=L; end=t0+ND
    SIG=(250,270,960,540)                            # the signature and the key, from the Notes page
    BS=(0,170,1000,563)                              # the sealed ending, left column
    tabs=['series','characters','themes','poems','influences']
    step=(end+0.3-(l6[0]-0.1))/len(tabs)
    out=[
     dict(s=t0-0.6,e=l2[0]+0.3,src=S('N2/notes.jpg'),crop0=FULL,crop1=(40,40,1360,765),ease='lin',xin=0.7),
     dict(s=l2[0],e=l2[1]+0.55,src=S('N2/notes.jpg'),crop0=(40,40,1360,765),crop1=SIG,mv_s=l2[0],mv_e=l2[0]+1.6,xin=0.3),
     dict(s=l2[0]+1.6,e=l3[0]+0.35,src=S('N2/notes_door.jpg'),crop0=SIG,xin=0.5),
     dict(s=l3[0],e=l4[0]+0.35,src=S('B/top.jpg'),crop0=FULL,crop1=(40,30,1360,765),ease='lin',xin=0.7),
     dict(s=l4[0],e=t0+NB4+0.35,src=S('B/table.jpg'),xin=0.5),
     dict(s=t0+NB4,e=l5[0]+0.35,src=S('B/rows.jpg'),crop0=FULL,crop1=(40,30,1360,765),ease='lin',xin=0.6),
     dict(s=l5[0],e=t0+NB5+0.35,src=S('B/open.jpg'),xin=0.5),
     dict(s=t0+NB5-0.2,e=l6[0]+0.3,src=S('B/seal.jpg'),crop0=FULL,crop1=BS,mv_s=t0+NB5,mv_e=l5[1]+0.6,xin=0.5),
    ]
    for i,v in enumerate(tabs):
        s=l6[0]-0.1+i*step; e=s+step+0.35
        c=dict(s=s,e=e,src=S(f'B/{v}.jpg'),xin=0.35)
        if i==len(tabs)-1: c['e']=end+0.9
        out.append(c)
    return out
def about8():
    c,_=about5()
    keep=[]
    for x in c:
        n=x['src'] if isinstance(x['src'],str) else x['src'][0]
        if '/zoom' in n: continue                     # the cover walk is rebuilt below
        y=dict(x)
        if '/s5b/' in n:                              # every series, scrolled: stop at the cut, same speed
            ss,se=x['seq_s'],x['seq_e']; k=int(len(x['src'])*(CUT8[4][0]-ss)/(se-ss))
            y['src']=x['src'][:k]; y['seq_e']=CUT8[4][0]; y['e']=CUT8[4][0]+0.35
        keep.append(y)
    # the cover walk: 130 down to 127, in step with the narration
    co,ce=119.22,CUT8[7][0]; n=4; d=(ce-co)/n
    for i in range(n):
        keep.append(dict(s=co+i*d,e=co+(i+1)*d+0.45,src=COVERS[i],xin=0.6 if i==0 else 0.45))
    out=[]
    for x in keep:
        y=dict(x); straddle=x['s']<INS_AT<x['e']
        for k in ('s','e','seq_s','seq_e','mv_s','mv_e'):
            if k in y: y[k]=R(y[k])
        if straddle: y['e']=R(INS_AT)-GAP+0.7          # the last Songs shot hands over to Notes
        if y['e']-y['s']<0.25: continue
        out.append(y)
    t0=R(INS_AT)-GAP
    out+=notes_part(t0)
    out.sort(key=lambda x:x['s'])
    # no black: every clip runs at least 0.25 s into the next one
    for i in range(len(out)-1):
        nxt=min(x['s'] for x in out[i+1:])
        if out[i]['e']<nxt+0.25 and out[i]['e']>=out[i]['s']: out[i]['e']=max(out[i]['e'],nxt+0.25)
    end=[x for x in out if 'orig2/end' in (x['src'][0] if isinstance(x['src'],list) else x['src'])][0]
    return out,end['e']

def build_audio(out=A+'about7.wav'):
    """aud/about6.wav with CUT8 taken out and aud/notes.wav (+0.6 s) put in at INS_AT"""
    sel='+'.join(f"between(t,{a},{b})" for a,b in CUT8)
    subprocess.run(['ffmpeg','-v','error','-y','-i',A+'about6.wav','-af',f"aselect='not({sel})',asetpts=N/SR/TB",A+'about6_cut.wav'],check=True)
    P=R(INS_AT)-GAP
    fc=(f"[0:a]atrim=0:{P},asetpts=N/SR/TB[a];[0:a]atrim={P},asetpts=N/SR/TB[b];"
        f"[1:a]apad=pad_dur=0.6[n];[a][n][b]concat=n=3:v=0:a=1[o]")
    subprocess.run(['ffmpeg','-v','error','-y','-i',A+'about6_cut.wav','-i',A+'notes.wav','-filter_complex',fc,'-map','[o]','-c:a','pcm_s16le',out],check=True)
    return out
