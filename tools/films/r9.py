# Version 1 · last updated 2026-12-27 08:57 PST — build About v13 (films8.about8) in 4K -> out9/about.mp4; "test S D" renders a window with its sound
import sys,os,subprocess; os.environ['FILM4K']='1'; sys.path.insert(0,'/home/claude/v6')
from films8 import *
A='/home/claude/v6/aud/'; O='/home/claude/v6/out9/'; os.makedirs(O,exist_ok=True)
c,d=about8()
if len(sys.argv)>2:
    s0=float(sys.argv[1]); dd=float(sys.argv[2])
    render(c,dd,'/tmp/t9.mp4',start=s0)
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/t9.mp4','-ss',str(s0),'-t',str(dd),'-i',A+'about7.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-shortest',O+f'test_{int(s0)}.mp4'],check=True)
    print('test done'); sys.exit()
render(c,d,O+'about.mp4',audio=['-i',A+'about7.wav'],audio_args=['-c:a','aac','-b:a','256k','-af','apad'])
print('done about v13',d)
