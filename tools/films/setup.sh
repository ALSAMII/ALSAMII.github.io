#!/bin/bash
# Puts the film toolkit where its scripts expect to find it, and installs what it needs.
# Run from the repo root:  bash tools/films/setup.sh
set -e
T="$(cd "$(dirname "$0")" && pwd)"
mkdir -p /home/claude/v6/cap /home/claude/v6/aud /home/claude/v6/orig2 /home/claude/v3 /home/claude/vid /home/claude/fonts
cp "$T"/cap4.py "$T"/c*_*.py "$T"/films4.py "$T"/films7.py "$T"/r7.py "$T"/r8.py "$T"/r8o.py "$T"/runall4k.sh "$T"/relogo.py /home/claude/v6/
cp "$T"/comp3.py /home/claude/v3/
cp "$T"/harness.py /home/claude/vid/
pip install --break-system-packages -q playwright opencv-python-headless numpy pillow
python3 -m playwright install chromium
# the site's Google fonts, served locally (fonts.googleapis.com is not reachable from the workspace)
cd /home/claude/fonts
[ -f package.json ] || npm init -y >/dev/null
npm i --silent @fontsource/bebas-neue @fontsource/cormorant-garamond @fontsource/eb-garamond @fontsource/marcellus \
  @fontsource/lora @fontsource/dm-sans @fontsource/gulzar @fontsource/jost @fontsource/literata \
  @fontsource/noto-naskh-arabic @fontsource/rokkitt @fontsource/spectral
python3 - <<'PY'
import os,glob,re
out=[]
for pkg in sorted(os.listdir('node_modules/@fontsource')):
    for css in sorted(glob.glob(f'node_modules/@fontsource/{pkg}/*.css')):
        if not re.match(r'^\d{3}(-italic)?\.css$',os.path.basename(css)): continue
        out.append(open(css).read().replace('url(./files/',f'url(http://fontsrv.local/{pkg}/files/'))
open('all.css','w').write('\n'.join(out)); print('fonts:',len(out),'faces')
PY
echo "toolkit ready in /home/claude/v6 (and v3, vid, fonts)"
