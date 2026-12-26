import sys, json; sys.path.insert(0,'/home/claude/v3')
from comp3 import *
C='/home/claude/v6/cap/'
def S(p): return C+p
def sq(p): return seq(C+p)
# cue tables: (standalone, in About before the +19 shift)
LIBQ=dict(start=(0,49.19),new=(2.79,51.98),series=(6.36,55.57),sort=(9.85,59.02),search=(12.44,61.65),browse=(14.22,63.41),
          card=(17.33,66.34),line=(20.20,69.14),read=(24.04,73.11),cover=(28.68,77.56),end=(34.0,83.6))
LSQ=dict(start=(0,83.74),swipe=(3.82,87.42),series=(8.26,89.92),voice=(14.36,94.51),choose=(22.44,101.39),here=(26.05,105.86),
         speed=(29.32,112.42),sleep=(30.76,113.84),chap=(32.24,115.37),end=(34.2,118.1))
SGQ=dict(start=(0,118.23),books=(3.14,121.37),play=(8.81,127.09),queue=(12.23,130.51),words=(13.55,131.85),end=(15.64,134.3))
SH=[(13.6,1.5),(17.7,1.5),(21.4,1.5),(34.0,12.0),(37.2,2.5)]
def U(x):
    return x+sum(d for t,d in SH if x>=t)
def cues(Q,about):
    return {k:(U(v[1]) if about else v[0]) for k,v in Q.items()}
def library(about=False):
    q=cues(LIBQ,about); a,n,se,so,sr,br,ca,li,rd,co,en=[q[k] for k in ['start','new','series','sort','search','browse','card','line','read','cover','end']]
    F=(336,300,912,513)       # the New card
    return [
     dict(s=a-0.3,e=n+0.3,src=S('L/top.jpg'),crop0=FULL,crop1=(30,17,1380,776),ease='lin',**({'xin':0.8} if about else {'fin':0.5})),
     dict(s=n,e=se+0.3,src=S('L/top.jpg'),crop0=(30,17,1380,776),crop1=F,mv_s=n,mv_e=n+1.6,xin=0.3),
     dict(s=se,e=se+1.9,src=S('L/delg.jpg'),crop0=FULL,crop1=(20,11,1400,788),ease='lin',xin=0.45),
     dict(s=se+1.7,e=so+0.3,src=S('L/solo.jpg'),crop0=(20,11,1400,788),crop1=FULL,ease='lin',xin=0.35),
     dict(s=so,e=sr+0.3,src=S('L/short.jpg'),crop0=FULL,crop1=(30,17,1380,776),ease='lin',xin=0.35),
     dict(s=sr,e=br+0.3,src=sq('L/type'),seq_s=sr+0.2,seq_e=br-0.4,seq_ease='lin',xin=0.35),
     dict(s=br,e=br+1.3,src=S('L/grid.jpg'),xin=0.4),
     dict(s=br+1.2,e=ca+0.4,src=S('L/list.jpg'),crop0=FULL,crop1=(30,17,1380,776),ease='lin',xin=0.35),
     dict(s=ca,e=ca+1.0,src=S('L/grid.jpg'),xin=0.4),
     dict(s=ca+0.8,e=rd+0.3,src=S('L/rec.jpg'),crop0=FULL,crop1=(560,40,880,495),mv_s=li-0.5,mv_e=li+1.5,xin=0.6),
     dict(s=rd,e=co+0.4,src=S('L/rec.jpg'),crop0=(560,40,880,495),crop1=(540,140,720,405),mv_s=rd,mv_e=rd+1.2,xin=0.2),
     dict(s=co,e=co+2.6,src=S('L/zoom0.jpg'),crop0=FULL,crop1=(40,22,1360,765),ease='lin',xin=0.7),
     dict(s=co+2.4,e=co+3.7,src=S('L/zoom1.jpg'),xin=0.3),
     dict(s=co+3.5,e=co+4.8,src=S('L/zoom2.jpg'),xin=0.3),
     dict(s=co+4.6,e=en+(1.4 if not about else 0.3),src=S('L/zoom3.jpg'),crop0=FULL,crop1=(30,17,1380,776),ease='lin',xin=0.3,**({} if about else {'fout':1.2})),
    ]
def listen(about=False):
    q=cues(LSQ,about); a,sw,se,vo,ch,he,sp,sl,cp,en=[q[k] for k in ['start','swipe','series','voice','choose','here','speed','sleep','chap','end']]
    TR=(640,20,800,450)
    return [
     dict(s=a-0.3,e=sw+0.4,src=S('S/top.jpg'),crop0=FULL,crop1=(40,22,1360,765),ease='lin',**({'xin':0.8} if about else {'fin':0.5})),
     dict(s=sw,e=se-0.5,src=sq('S/stripseq'),seq_s=sw+0.2,seq_e=se-1.4,xin=0.4),
     dict(s=se-0.8,e=se+0.6,src=S('S/st52.jpg'),xin=0.35),
     dict(s=se+0.4,e=vo-1.5,src=sq('S/listseq'),seq_s=se+1.2,seq_e=vo-2.2,xin=0.35),
     dict(s=vo-1.7,e=ch+0.3,src=S('S/mt.jpg'),crop0=FULL,crop1=(300,260,880,495),mv_s=vo-0.5,mv_e=ch-0.5,ease='io',xin=0.4),
     dict(s=ch,e=ch+1.2,src=S('S/st119.jpg'),xin=0.4),
     dict(s=ch+1.0,e=he+0.4,src=S('S/card.jpg'),crop0=FULL,crop1=(240,135,960,540),ease='lin',xin=0.35),
     dict(s=he,e=sp+0.3,src=sq('S/rd'),seq_s=he+0.3,seq_e=sp-0.2,seq_ease='lin',crop0=FULL,crop1=(160,90,1120,630),ease='lin',xin=0.5),
     dict(s=sp,e=sl+0.3,src=S('S/rd_speed.jpg'),crop0=TR,xin=0.3),
     dict(s=sl,e=sl+0.8,src=S('S/rd_sleep.jpg'),crop0=TR,xin=0.25),
     dict(s=sl+0.7,e=cp+0.3,src=S('S/rd_sleep_set.jpg'),crop0=TR,xin=0.25),
     dict(s=cp,e=en+(1.4 if not about else 0.3),src=S('S/rd_ch.jpg'),crop0=(640,30,800,450),xin=0.3,**({} if about else {'fout':1.2})),
    ]
def songs(about=False):
    q=cues(SGQ,about); a,bo,pl,qu,wo,en=[q[k] for k in ['start','books','play','queue','words','end']]
    return [
     dict(s=a-0.3,e=bo+0.3,src=S('G/top.jpg'),crop0=FULL,crop1=(30,17,1380,776),ease='lin',**({'xin':0.8} if about else {'fin':0.5})),
     dict(s=bo,e=bo+1.2,src=sq('G/scroll'),seq_s=bo,seq_e=bo+1.1),
     dict(s=bo+1.1,e=bo+3.3,src=S('G/lyrics.jpg'),crop0=FULL,crop1=(240,90,960,540),ease='lin',xin=0.4),
     dict(s=bo+3.1,e=pl+0.3,src=S('G/book.jpg'),xin=0.4),
     dict(s=pl,e=qu+0.3,src=S('G/playing.jpg'),xin=0.4),
     dict(s=qu,e=wo+0.3,src=S('G/queue.jpg'),xin=0.3),
     dict(s=wo,e=en+(1.4 if not about else 0.3),src=S('G/lyrics2.jpg'),xin=0.4,**({} if about else {'fout':1.2})),
    ]
LIB_D=34.0+1.4; LS_D=34.2+1.4; SG_D=15.64+1.4
def about():
    logo=seq('/home/claude/vid/cap/orig/logo')[:170]
    end=seq('/home/claude/vid/cap/orig/end')
    out=[
     dict(s=0,e=7.1,src=logo,seq_s=0,seq_e=7.08,seq_ease='lin'),
     dict(s=6.7,e=7.8,src=S('A/top.jpg'),xin=0.6),
     dict(s=7.6,e=11.2,src=sq('A/s0'),seq_s=7.7,seq_e=10.6),
     dict(s=11.0,e=15.5,src=sq('A/s1'),seq_s=11.05,seq_e=15.1,seq_ease='lin'),
     dict(s=15.4,e=21.1,src=sq('A/s2'),seq_s=15.45,seq_e=20.8,seq_ease='lin'),
     dict(s=21.0,e=26.4,src=sq('A/s3'),seq_s=21.05,seq_e=25.8),
     dict(s=26.2,e=29.2,src=S('A/row78.jpg'),crop0=FULL,crop1=(336,160,960,540),mv_s=26.3,mv_e=28.4,xin=0.4),
     dict(s=29.0,e=32.2,src=S('A/row78_song.jpg'),xin=0.4),
     dict(s=32.0,e=34.1,src=sq('A/s4'),seq_s=32.05,seq_e=34.0,xin=0.3),
     dict(s=34.0,e=50.7,src=sq('A/s5'),seq_s=34.0,seq_e=50.5,seq_ease='lin'),
     dict(s=50.5,e=56.0,src=sq('A/s6'),seq_s=50.6,seq_e=54.6),
     dict(s=55.8,e=57.6,src=S('A/cta_mt.jpg'),xin=0.6),
     dict(s=57.4,e=58.4,src=S('A/mt0.jpg'),xin=0.4),
     dict(s=58.2,e=61.3,src=sq('A/mtseq'),seq_s=58.3,seq_e=61.0),
     dict(s=61.1,e=63.9,src=S('A/rec126.jpg'),crop0=FULL,crop1=(30,17,1380,776),ease='lin',xin=0.5),
     dict(s=63.7,e=65.4,src=S('A/gate.jpg'),xin=0.4),
     dict(s=65.2,e=U(48.6),src=S('A/gate_hover.jpg'),crop0=FULL,crop1=(160,90,1120,630),ease='lin',xin=0.3),
    ]
    out+=library(True)+listen(True)+songs(True)
    lt=U(134.68)
    out+=[dict(s=lt-0.3,e=U(142.0)+0.4,src=[S('A/letter0.jpg')]+sq('A/type'),seq_s=lt+0.4,seq_e=U(140.6),seq_ease='lin',xin=0.6),
          dict(s=U(141.6),e=U(141.6)+len(end)/24,src=end,seq_s=U(141.6)+1.0,seq_e=U(141.6)+len(end)/24,seq_ease='lin',xin=1.0)]
    return out
AB_D=U(141.6)+148/24
