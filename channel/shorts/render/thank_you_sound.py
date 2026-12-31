#!/usr/bin/env python3
"""Sound and timeline for the 31 Dec thank-you Short -> thank_you_timeline.js, sound_thank_you.wav"""
import json, subprocess, wave, pathlib
import numpy as np
SR=48000; here=pathlib.Path(__file__).resolve().parent; V=here.parents[2]/'video-pipeline'/'v2'/'audio'; DUR=38.0
def load(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',str(p),'-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,np.int16).astype(np.float32)/32768
SC=[0,4.6,10.6,14.7,18.0,28.2]                      # scene starts
VO=[('guess','melody',.6),('watched','barnaby',5.0),('lot','melody',11.0),('thankm','melody',15.0),('thankb','barnaby',15.02),('ode','melody',18.5),('two','barnaby',28.8),('bye','melody',33.0)]
CUT={'guess':1.25,'watched':1.3}              # 25 Dec: the old figures are cut off ("in just one week", "nineteen thousand"); the new one is shown, not spoken
voice=np.zeros(int(SR*DUR)); music=voice.copy(); fx=voice.copy(); mouth={'melody':np.zeros(int(DUR*30)),'barnaby':np.zeros(int(DUR*30))}; ends={}
for i,who,t in VO:
    w=load(V/'thankyou'/f'{i}.mp3'); w=w[:int(CUT[i]*SR)] if i in CUT else w; w=w/np.abs(w).max()*(.62 if i.startswith('thank') else .85); a=int(t*SR); voice[a:a+len(w)]+=w
    loud=np.where(np.abs(w)>.02)[0]; ends[i]=[t+loud[0]/SR,t+loud[-1]/SR]
    for k in range(int(len(w)/SR*30)):
        s=w[int(k/30*SR):int((k+1)/30*SR)]; f=int(t*30)+k; mouth[who][f]=min(1,float(np.sqrt((s**2).mean()))*5.5)
notes={}
def note(buf,m,t,d,g):
    if m not in notes: x=load(V/'piano'/f'{m}.wav'); notes[m]=x/np.abs(x).max()
    n=min(len(notes[m]),int((d+.5)*SR)); s=notes[m][:n].copy(); f=int(min(.45,d*.6)*SR); s[-f:]*=np.linspace(1,0,f)**2; a=int(t*SR); n=min(n,len(buf)-a); buf[a:a+n]+=s[:n]*g
E,F,G,D,C=64,65,67,62,60
A=[(E,1),(E,1),(F,1),(G,1),(G,1),(F,1),(E,1),(D,1),(C,1),(C,1),(D,1),(E,1)]
P1=A+[(E,1.5),(D,.5),(D,2)]; P2=A+[(D,1.5),(C,.5),(C,2)]; B1=[48,55,48,55]; b=.53
def phrase(P,t0,last):
    t=t0
    for m,d in P: note(music,m,t,d*b,.17); t+=d*b
    for i,m in enumerate(B1[:3]): note(music,m,t0+i*4*b,4*b,.12)
    if last: note(music,55,t0+12*b,2*b,.12); note(music,48,t0+14*b,2.4*b,.12)
    else: note(music,55,t0+12*b,4*b,.12)
phrase(P1,.25,False); phrase(P2,.25+16*b,True); phrase(P2,28.35,True)
ev=[]; t=22.3; beat=.64
for k,m in enumerate([E,E,F,G,G,F,E,D]):
    d=beat*(2 if k==7 else 1); note(fx,m,t,d,.75); ev.append(dict(t=t,m=m,d=d)); t+=d
def ding(t,f,g,d=.9):
    n=int(d*SR); x=np.arange(n)/SR; s=sum(a*np.sin(2*np.pi*f*r*x)*np.exp(-x*k) for r,a,k in [(1,1,5),(2.76,.45,9),(5.4,.2,15)]); a=int(t*SR); fx[a:a+n]+=s*g*np.minimum(1,x*400)
for i in range(6): ding(ends['lot'][1]+.12+i*.17,2093 if i%2 else 2349,.10)     # sleigh jingles, after she has finished
for i,f in enumerate([1047,1319,1568,2093]): ding(ends['thankm'][1]+.15+i*.09,f,.09,1.2)   # sparkle after "Thank you!"
duck=np.ones(len(voice)); 
for a,z in ends.values(): duck[int((a-.15)*SR):int((z+.2)*SR)]=.55
duck=np.convolve(duck,np.ones(4800)/4800,'same'); mix=voice+music*duck+fx; mix[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR)); mix*=.89/np.abs(mix).max()
with wave.open(str(here/'sound_thank_you.wav'),'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes())
TL=dict(duration=DUR,scenes=SC,events=ev,voice=ends,mouth={k:[round(float(x),2) for x in v] for k,v in mouth.items()})
(here/'thank_you_timeline.js').write_text('window.TIMELINE='+json.dumps(TL)+';')
print({k:[round(x,2) for x in v] for k,v in ends.items()},'notes',ev[0]['t'],'to',round(t,2))
