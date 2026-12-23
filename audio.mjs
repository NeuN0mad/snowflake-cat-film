import fs from 'fs';import {scene,out,LEN} from './time.mjs';const SR=48000,D=LEN,N=Math.floor(SR*D),L=new Float64Array(N),Rr=new Float64Array(N);
let sd=11;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/1073741823.5-1};
const hz=m=>440*2**((m-69)/12);
const bell=(t,m,v,pan=0,dec=1.3)=>{const f=hz(m),s=Math.floor(t*SR),n=Math.min(N-s,SR*3);for(let i=0;i<n;i++){const x=i/SR;const y=v*Math.min(1,x*600)*(Math.sin(6.2832*f*x)*Math.exp(-x/dec*1.6)+.45*Math.sin(6.2832*f*3.01*x)*Math.exp(-x/dec*5)+.2*Math.sin(6.2832*f*5.4*x)*Math.exp(-x/dec*12));L[s+i]+=y*(1-pan)*.5;Rr[s+i]+=y*(1+pan)*.5}};
const pad=(t,d,m,v)=>{const f=hz(m),s=Math.floor(t*SR),n=Math.min(N-s,Math.floor((d+.8)*SR));for(let i=0;i<n;i++){const x=i/SR,e=Math.min(1,x/.5)*Math.min(1,Math.max(0,(d+.8-x)/.8));const a=Math.sin(6.2832*f*x)+.3*Math.sin(6.2832*2*f*x);L[s+i]+=v*e*(a+Math.sin(6.2832*f*1.004*x))*.5;Rr[s+i]+=v*e*(a+Math.sin(6.2832*f*.996*x))*.5}};
const BOOP=out(18.75),BAR=BOOP/14,B=BAR/3;
const bass=[67,65,63,62,60,58,57,55];
for(let b=0;b<14;b++){const t=b*BAR;if(b===13){bell(t,82,.16,-.2);break}const v=b<4?.23:.21;[[0,82],[1,81],[1.5,82],[2,79]].forEach(([q,m],i)=>{bell(t+q*B,m,v*(i?0.85:1),-.2);if(b>=8)bell(t+q*B,m-12,v*.5,.3)});
 if(b>=4){const m=bass[(b-4)%8];bell(t,m,.17,.25,2);pad(t,BAR,m-12,.05);pad(t,BAR,m-5,.025)}}
// whoosh wind, louder while flying
let a=0,c=0,a2=0;for(let i=0;i<N;i++){const t=scene(i/SR);const w=(.45+.35*Math.sin(t*.9)+.2*Math.sin(t*2.3))*(t<15.5?1:Math.max(.12,1-(t-15.5)*.6))*(1+.7*Math.exp(-((t-7.2)**2)/3)+.8*Math.exp(-((t-13.2)**2)/1.2));const k=.02+.03*w;a+=k*(rnd()-a);c+=k*(a-c);a2+=k*(rnd()-a2);L[i]+=c*w*.55;Rr[i]+=(c*.5+a2*.4)*w*.5;
 if(t>16&&rnd()>.9995){const v=.05*Math.abs(rnd());for(let j=0;j<200&&i+j<N;j++){const y=v*rnd()*Math.exp(-j/40);L[i+j]+=y;Rr[i+j]+=y*.6}}}
// paw on glass
{const s=Math.floor((BOOP-.03)*SR);for(let i=0;i<SR*.5;i++){const x=i/SR;const y=.6*Math.sin(6.2832*(95*x+3*(1-Math.exp(-x*30))))*Math.exp(-x*16)+.12*Math.sin(6.2832*1450*x)*Math.exp(-x*40)+.1*rnd()*Math.exp(-x*120);L[s+i]+=y;Rr[s+i]+=y}}
[[.38,82],[.38+B,81],[.38+1.5*B,82],[.38+2*B,79],[.38+3*B,91]].forEach(([d,m],i)=>bell(BOOP+d,m,i===4?.12:.16,i%2?.3:-.3,1.5));
// reverb
for(const ch of [L,Rr]){const o=ch===L?0:37;for(const [d,g] of [[1557,.32],[2617,.28],[4211,.24],[6673,.2]]){const b=new Float64Array(d+o);let p=0;for(let i=0;i<N;i++){const y=b[p];b[p]=ch[i]*.5+y*.62;ch[i]+=y*g*.6;p=(p+1)%b.length}}}
let mx=0;for(let i=0;i<N;i++){const f=Math.min(1,i/2400)*Math.min(1,(N-i)/9600);L[i]*=f;Rr[i]*=f;mx=Math.max(mx,Math.abs(L[i]),Math.abs(Rr[i]))}
const buf=Buffer.alloc(44+N*4);buf.write('RIFF',0);buf.writeUInt32LE(36+N*4,4);buf.write('WAVEfmt ',8);buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(2,22);buf.writeUInt32LE(SR,24);buf.writeUInt32LE(SR*4,28);buf.writeUInt16LE(4,32);buf.writeUInt16LE(16,34);buf.write('data',36);buf.writeUInt32LE(N*4,40);for(let i=0;i<N;i++){buf.writeInt16LE(Math.round(L[i]/mx*29000),44+i*4);buf.writeInt16LE(Math.round(Rr[i]/mx*29000),46+i*4)}fs.writeFileSync('a.wav',buf);
