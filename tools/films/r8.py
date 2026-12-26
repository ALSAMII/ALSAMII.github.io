import sys,os; os.environ['FILM4K']='1'; sys.path.insert(0,'/home/claude/v6')
from films7 import *
A='/home/claude/v6/aud/'; O='/home/claude/v6/out8/'; os.makedirs(O,exist_ok=True)
c,d=about5()
if len(sys.argv)>2:   # test window: start dur
    s0=float(sys.argv[1]); dd=float(sys.argv[2])
    render(c,dd,'/tmp/t4k.mp4',start=s0); print('test done'); sys.exit()
render(c,d,O+'about.mp4',audio=['-i',A+'about6.wav'],audio_args=['-c:a','aac','-b:a','256k','-af','apad'])
print('done about4k',d)
