import sys; sys.path.insert(0,'/home/claude/v6')
from films7 import *
A='/home/claude/v6/aud/'; O='/home/claude/v6/out7/'
w=sys.argv[1]; aa=['-c:a','aac','-b:a','192k','-af','apad']
if w=='library': render(library5(),35.88+1.4,O+'library.mp4',audio=['-i',A+'library5.wav'],audio_args=aa)
if w=='listen': render(listen5(),LS_D,O+'listen.mp4',audio=['-i',A+'listen.wav'],audio_args=aa)
if w=='about':
    c,d=about5(); render(c,d,O+'about.mp4',audio=['-i',A+'about5.wav'],audio_args=aa)
print('done',w)
if w=='songs': render(songs5(),15.64+1.4,O+'songs.mp4',audio=['-i',A+'songs.wav'],audio_args=aa)
