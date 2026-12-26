cd /home/claude/site
(curl -s -o /dev/null localhost:8792/ || (setsid nohup python3 -m http.server 8792 >/dev/null 2>&1 &)); sleep 1
export HI=1
for s in c7_z c7_ls; do echo "== $s $(date +%T)"; ZOOM=1 timeout 1500 python3 -u /home/claude/v6/$s.py 2>&1 | tail -1 | cut -c1-160; done
for s in c4_ls c7_lib c6_feat c7_sg c4_ab c5_ab c6_ab; do echo "== $s $(date +%T)"; timeout 2400 python3 -u /home/claude/v6/$s.py 2>&1 | tail -1 | cut -c1-160; done
echo CAPDONE $(date +%T)
