# The snowflake and the cat

[![A ginger cat with its paw on a frosted window](cat.jpg)](https://x.com/NeuN0mad/status/2135874232751944168)

**[Watch the film on X](https://x.com/NeuN0mad/status/2135874232751944168)** (sound on)

An 18-second Christmas film made of code. No Blender, no AI video, no downloaded models, textures or audio.
Built with three.js. Written by Claude Opus 5.6 in Claude Code. Music: the "Shchedryk" motif by Mykola Leontovych, synthesized in `audio.mjs`.

Needs Node, Google Chrome and ffmpeg. The Chrome path in `run.mjs` is for macOS.

    npm install
    node audio.mjs
    sh render.sh
    ffmpeg -framerate 24 -i fr/%04d.png -i a.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -shortest film.mp4

One frame only: `node run.mjs still 1920 1080 10 19.1` (scene time in seconds, 2.2 to 20.5)

MIT license: use it, change it, share it.
