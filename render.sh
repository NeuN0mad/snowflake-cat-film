#!/bin/sh
# restarts the browser every 70 frames and after any GPU crash; finished frames are kept
for n in 1 2 3 4 5 6 7 8 9 10 11 12; do node run.mjs seq 1920 1080 10 && break; sleep 2; done
