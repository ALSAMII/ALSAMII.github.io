#!/bin/bash
# Rebuilds the film sources that are not in the repo — the narration tracks and the
# opening logo / closing end-card animations — from the finished films on Backblaze.
# Run after setup.sh.   bash tools/films/recover-sources.sh
set -e
B=https://f005.backblazeb2.com/file/roya-audio
A=/home/claude/v6/aud; O=/home/claude/v6/orig2; mkdir -p $A $O/logo $O/end /tmp/films
cd /tmp/films
curl -s -o about.mp4   "$B/chewz-intro-v12.mp4"
curl -s -o library.mp4 "$B/How%20the%20Library%20works%20v9.mp4"
curl -s -o listen.mp4  "$B/How%20the%20Listening%20Room%20works%20v9.mp4"
curl -s -o songs.mp4   "$B/How%20the%20songs%20work%20v8.mp4"
# the narration, exactly as heard (about6.wav already has the shortened mood holds)
ffmpeg -v error -y -i about.mp4   -vn -ac 2 -ar 48000 $A/about6.wav
ffmpeg -v error -y -i library.mp4 -vn -ac 2 -ar 48000 -t 35.897 $A/library5.wav
ffmpeg -v error -y -i listen.mp4  -vn -ac 1 -ar 44100 -t 34.227 $A/listen.wav
ffmpeg -v error -y -i songs.mp4   -vn -ac 1 -ar 44100 -t 15.642 $A/songs.wav
# the logo animation (first 7.08 s, before About crossfades in at 6.8 s) and the end card (last 148 frames at 24 fps)
ffmpeg -v error -y -t 6.8 -i about.mp4 -vf "fps=24,scale=1920:1080" $O/logo/%04d.png
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 about.mp4)
ffmpeg -v error -y -ss $(python3 -c "print($D-148/24)") -i about.mp4 -vf "fps=24,scale=1920:1080" -frames:v 148 $O/end/%04d.png
echo "logo frames: $(ls $O/logo | wc -l) (the build uses the first 170; pad by repeating the last if short)"
echo "end frames:  $(ls $O/end | wc -l)"
ls -la $A
