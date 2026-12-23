// output seconds -> scene seconds: starts at 2.2, speeds up over the empty snow, ends on the cat
export const START=2.2,END=20.5,FPS=24;
const g=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
const tab=[START];{let s=START;while(s<END){s+=(1+.55*g(s,14.4,.95))/2400;tab.push(s)}}
export const LEN=(tab.length-1)/2400;
export const scene=u=>tab[Math.min(tab.length-1,Math.round(u*2400))];
export const out=s=>{let i=0;while(i<tab.length-1&&tab[i]<s)i++;return i/2400};
