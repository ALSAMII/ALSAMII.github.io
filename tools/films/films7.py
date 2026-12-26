import sys, re, subprocess, bisect
sys.path.insert(0,'/home/claude/v6')
from films4 import *          # S, sq, LIBQ, LSQ, SGQ, listen/songs helpers, comp3
A='/home/claude/v6/aud/'
# The About narration was re-recorded once (about2.wav) and the old picture timings mapped onto it
# by matching pauses. That mapping, frozen here so the original recordings are not needed:
anc=[(0, 0), (6.0857, 6.0218), (7.347, 44.5691), (10.3395, 47.5615), (11.047, 48.269), (13.32, 50.542), (13.9379, 51.1599), (17.4077, 54.6297), (18.0456, 55.2676), (18.6873, 55.9093), (19.1376, 56.3596), (21.0968, 58.3188), (21.79, 59.012), (24.0185, 61.2405), (24.5065, 61.7285), (26.1806, 63.4026), (27.5837, 64.8057), (28.8704, 66.0924), (29.4227, 66.6447), (33.7552, 70.9772), (34.3821, 71.6041), (37.0382, 74.2602), (37.5041, 74.7261), (40.7727, 77.9947), (42.1207, 79.3427), (44.3064, 81.5284), (44.7605, 81.9825), (47.6516, 84.8736), (49.1857, 86.4217), (51.378, 88.5401), (51.9789, 89.0939), (54.9528, 92.0133), (55.5654, 92.6123), (58.5151, 95.5314), (59.0244, 96.0205), (61.1863, 98.1333), (61.6482, 98.6597), (62.8533, 99.808), (63.4105, 100.371), (65.7634, 102.73), (66.3353, 103.245), (72.5598, 106.416), (73.1122, 106.922), (76.9919, 110.694), (77.5637, 111.252), (82.3094, 116.07), (83.7418, 117.524), (86.8392, 120.621), (87.423, 121.205), (91.3643, 125.146), (91.8703, 125.652), (93.9397, 127.722), (94.5133, 128.295), (97.4377, 131.22), (97.9207, 131.703), (100.767, 134.549), (101.391, 135.173), (105.258, 139.04), (105.855, 139.637), (111.808, 145.59), (112.415, 146.197), (114.888, 148.67), (115.374, 149.156), (116.792, 150.574), (118.227, 152.009), (120.803, 154.585), (121.372, 155.154), (124.548, 158.33), (125.053, 158.835), (126.466, 160.248), (127.086, 160.868), (131.331, 165.113), (131.851, 165.633), (133.426, 167.208), (134.681, 168.463), (138.266, 172.048), (138.751, 172.533), (140.616, 174.398), (142.302, 176.084), (143.961, 177.743), (144.551, 178.333)]
def M(x):
    xs=[a for a,_ in anc]; i=max(1,min(len(anc)-1,bisect.bisect(xs,x)))
    (x0,y0),(x1,y1)=anc[i-1],anc[i]; return y0+(y1-y0)*(x-x0)/(x1-x0)
CUT=(100.371,103.245); CL=CUT[1]-CUT[0]
def Cn(t): return t if t<CUT[0] else (CUT[0] if t<CUT[1] else t-CL)
INS=[(47.9,1.0),(50.85,2.3),(54.95,2.3),(58.65,1.75),(71.3,2.5),(74.5,1.0),(113.4,5.0)]   # 2026-12-26: the holds after Noir, Transgressive and Plausible cut by 1.2 / 1.2 / 1.25 s
# the same cuts on the finished timeline (seconds of the previous cut), for the hand-placed About shots
CUTS=[(54.2,55.4),(61.8,63.0),(68.2,69.45)]
def Tm(t):
    out=t
    for a,b in CUTS:
        if t>=b: out-=b-a
        elif t>a: out-=t-a
    return out
def F(t): return t+sum(d for x,d in INS if t>=x)
def G(x): return F(Cn(M(x)))
# standalone library: cut + 5 s after the cover line
LCUT=(14.2159,17.3329); LCL=LCUT[1]-LCUT[0]
def LS(x):
    y=x if x<LCUT[0] else (LCUT[0] if x<LCUT[1] else x-LCL)
    return y+(5.0 if y>=30.6 else 0)
def cues5(Q,about,stand=lambda x:x):
    return {k:(G(v[1]) if about else stand(v[0])) for k,v in Q.items()}
COVERS=[S(f'L/zoom{k}.jpg') for k in range(6)]   # the cover window, 130 down to 125
def covers(co,en,last_fout):
    out=[]; n=len(COVERS); d=(en-co)/n
    for i,p in enumerate(COVERS):
        s=co+i*d; e=co+(i+1)*d+0.45
        c=dict(s=s,e=e,src=p,xin=0.6 if i==0 else 0.45)
        if i==n-1 and last_fout: c['fout']=1.2
        out.append(c)
    return out
def library5(about=False):
    q=cues5(LIBQ,about,LS); a,n,se,so,sr,ca,li,rd,co,en=[q[k] for k in ['start','new','series','sort','search','card','line','read','cover','end']]
    F_=(336,300,912,513); tail=0 if about else 1.4
    BZ=(10,340,1000,563); BZ2=(120,371,880,495)
    return [
     dict(s=a-0.3,e=n+0.3,src=S('L/top.jpg'),crop0=FULL,crop1=(30,17,1380,776),ease='lin',**({'xin':0.8} if about else {'fin':0.5})),
     dict(s=n,e=se+0.3,src=S('L/feat.jpg'),crop0=FULL,crop1=(20,190,1000,563),mv_s=n,mv_e=n+1.6,xin=0.45),
     dict(s=se,e=se+1.9,src=S('L/delg.jpg'),crop0=FULL,crop1=BZ,mv_s=se,mv_e=se+1.3,xin=0.45),
     dict(s=se+1.7,e=so+0.3,src=S('L/solo.jpg'),crop0=BZ,xin=0.35),
     dict(s=so,e=sr+0.3,src=S('L/short.jpg'),crop0=BZ,crop1=BZ2,mv_s=so,mv_e=so+1.0,xin=0.35),
     dict(s=sr,e=ca+0.3,src=sq('L/type'),seq_s=sr+0.2,seq_e=ca-0.4,seq_ease='lin',xin=0.35),
     dict(s=ca,e=rd+0.3,src=S('L/rec.jpg'),crop0=FULL,crop1=(560,189,880,495),mv_s=li-0.5,mv_e=li+1.5,xin=0.6),
     dict(s=rd,e=co+0.4,src=S('L/rec.jpg'),crop0=(560,189,880,495),crop1=(540,289,720,405),mv_s=rd,mv_e=rd+1.2,xin=0.2),
    ]+covers(co,en+tail,not about)
SW=(40,40,1360,765)
def listen5(about=False):
    q=cues5(LSQ,about); a,sw,se,vo,ch,he,sp,sl,cp,en=[q[k] for k in ['start','swipe','series','voice','choose','here','speed','sleep','chap','end']]
    TR=(640,20,800,450)
    return [
     dict(s=a-0.3,e=sw+0.4,src=S('SZ/top.jpg'),**({'xin':0.8} if about else {'fin':0.5})),
     dict(s=sw,e=se-0.5,src=sq('SZ/stripseq'),seq_s=sw+0.2,seq_e=se-1.4,xin=0.4),
     dict(s=se-0.8,e=se+0.6,src=S('SZ/st52.jpg'),xin=0.35),
     dict(s=se+0.4,e=vo-1.5,src=sq('SZ/listseq'),seq_s=se+1.2,seq_e=vo-2.2,xin=0.35),
     dict(s=vo-1.7,e=ch+0.3,src=S('SZ/mt.jpg'),xin=0.4),
     dict(s=ch,e=ch+1.2,src=S('SZ/st119.jpg'),xin=0.4),
     dict(s=ch+1.0,e=he+0.4,src=S('SZ/card.jpg'),xin=0.35),
     dict(s=he,e=sp+0.3,src=sq('S/rd'),seq_s=he+0.3,seq_e=sp-0.2,seq_ease='lin',crop0=FULL,crop1=(160,90,1120,630),ease='lin',xin=0.5),
     dict(s=sp,e=sl+0.3,src=S('S/rd_speed.jpg'),crop0=TR,xin=0.3),
     dict(s=sl,e=sl+0.8,src=S('S/rd_sleep.jpg'),crop0=TR,xin=0.25),
     dict(s=sl+0.7,e=cp+0.3,src=S('S/rd_sleep_set.jpg'),crop0=TR,xin=0.25),
     dict(s=cp,e=en+(1.4 if not about else 0.3),src=S('S/rd_ch.jpg'),crop0=(640,30,800,450),xin=0.3,**({} if about else {'fout':1.2})),
    ]
def songs5(about=False):
    q=cues5(SGQ,about); a,bo,pl,qu,wo,en=[q[k] for k in ['start','books','play','queue','words','end']]
    return [
     dict(s=a-0.3,e=bo+0.3,src=S('G/top.jpg'),crop0=FULL,crop1=(30,17,1380,776),ease='lin',**({'xin':0.8} if about else {'fin':0.5})),
     dict(s=bo,e=bo+2.2,src=sq('G/scroll'),smooth=True,seq_s=bo,seq_e=bo+1.8),
     dict(s=bo+1.6,e=bo+4.3,src=S('G/lyrics.jpg'),xin=1.1),
     dict(s=bo+4.0,e=pl+0.3,src=S('G/book.jpg'),xin=0.6),
     dict(s=pl,e=qu+0.3,src=S('G/playing.jpg'),xin=0.4),
     dict(s=qu,e=wo+0.3,src=S('G/queue.jpg'),xin=0.3),
     dict(s=wo,e=en+(1.4 if not about else 0.3),src=S('G/lyrics2.jpg'),xin=0.4,**({} if about else {'fout':1.2})),
    ]
T=(40,45,1360,765)
def about5():
    logo=seq('/home/claude/v6/orig2/logo')[:170]; end=seq('/home/claude/v6/orig2/end')
    out=[
     dict(s=0,e=7.1,src=logo,seq_s=0,seq_e=7.08,seq_ease='lin'),
     dict(s=6.8,e=10.9,src=S('Z/about.jpg'),xin=0.6),
     dict(s=10.6,e=14.6,src=S('Z/library.jpg'),crop0=(30,17,1380,776),crop1=FULL,ease='lin',xin=0.45),
     dict(s=14.3,e=19.3,src=S('Z/listen.jpg'),crop0=(30,17,1380,776),crop1=FULL,ease='lin',xin=0.45),
     dict(s=19.0,e=23.1,src=S('Z/songs.jpg'),crop0=(30,17,1380,776),crop1=FULL,ease='lin',xin=0.45),
     dict(s=22.8,e=27.7,src=S('Z/notes.jpg'),crop0=(30,17,1380,776),crop1=FULL,ease='lin',xin=0.45),
     dict(s=27.4,e=31.7,src=S('A/top2.jpg'),crop0=FULL,crop1=T,mv_s=27.6,mv_e=30.6,xin=0.6),
     dict(s=31.4,e=36.2,src=S('A/term0.jpg'),crop0=T,xin=0.4),
     dict(s=35.9,e=40.5,src=S('A/term1.jpg'),crop0=T,xin=0.4),
     dict(s=40.2,e=44.6,src=S('A/term2.jpg'),crop0=T,xin=0.4),
     dict(s=44.3,e=49.2,src=sq('A/s0'),smooth=True,crop0=T,crop1=FULL,mv_s=44.3,mv_e=45.6,seq_s=45.4,seq_e=48.9,xin=0.5),
     dict(s=49.0,e=55.7,src=sq('A/s1b'),smooth=True,seq_s=49.1,seq_e=53.4,seq_ease='io'),
     dict(s=55.5,e=63.3,src=sq('A/s2b'),smooth=True,seq_s=55.6,seq_e=61.0,seq_ease='io'),
     dict(s=63.1,e=69.9,src=sq('A/s3b'),smooth=True,seq_s=63.2,seq_e=67.4,seq_ease='io'),
     dict(s=69.7,e=72.8,src=S('A/row78.jpg'),crop0=FULL,crop1=(5,112,1240,698),mv_s=69.8,mv_e=71.9,xin=0.4),
     dict(s=72.6,e=75.9,src=S('A/row78_song.jpg'),xin=0.4),
     dict(s=75.7,e=78.0,src=sq('A/s4'),smooth=True,seq_s=75.75,seq_e=77.9,xin=0.3),
     dict(s=77.9,e=85.3,src=sq('A/s5b'),smooth=True,seq_s=77.95,seq_e=85.0,seq_ease='lin'),
     dict(s=85.0,e=89.3,src=sq('A/s6'),smooth=True,seq_s=85.2,seq_e=88.6,xin=0.6),
     dict(s=89.1,e=91.0,src=S('A/cta_mt.jpg'),xin=0.6),
     dict(s=90.8,e=91.8,src=S('A/mt0.jpg'),xin=0.4),
     dict(s=91.6,e=93.9,src=sq('A/mtseq'),smooth=True,seq_s=91.7,seq_e=93.6),
     dict(s=93.7,e=96.6,src=S('A/rec126.jpg'),crop0=FULL,crop1=(30,17,1380,776),ease='lin',xin=0.5),
     dict(s=96.4,e=98.1,src=S('A/gate.jpg'),xin=0.4),
     dict(s=97.9,e=G(48.6)+0.6,src=S('A/gate_hover.jpg'),crop0=FULL,crop1=(160,90,1120,630),ease='lin',xin=0.3),
    ]
    for c in out:
        for k in ('s','e','seq_s','seq_e','mv_s','mv_e'):
            if k=='e' and isinstance(c['src'],str) and c['src'].endswith('gate_hover.jpg'): continue   # its end is G(), already on the new timeline
            if k in c: c[k]=Tm(c[k])
    out+=library5(True)+listen5(True)+songs5(True)
    lt=G(134.68); ec=G(141.6)
    out+=[dict(s=lt-0.3,e=G(142.0)+0.4,src=[S('A/letter0.jpg')]+sq('A/type'),seq_s=lt+0.4,seq_e=G(140.6),seq_ease='lin',xin=0.6),
          dict(s=ec,e=ec+len(end)/24,src=end,seq_s=ec+1.0,seq_e=ec+len(end)/24,seq_ease='lin',xin=1.0)]
    return out, ec+len(end)/24
