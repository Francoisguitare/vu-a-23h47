"""Bande-son de « Vu à 23 h 47 ». Usage : python3 musiques.py <dossier de travail> <dossier de sortie> [morceaux...]
Échantillons : tonejs-instruments (npm) et FluidR3_GM (batterie, Rhodes). Voix : raw/*.mp3."""
import sys,os,subprocess,re,glob
import numpy as np
from scipy.signal import fftconvolve,butter,sosfilt
from multiprocessing import Pool
W,OUT=sys.argv[1],sys.argv[2]; SR=44100
N={'C':0,'Cs':1,'D':2,'Ds':3,'E':4,'F':5,'Fs':6,'G':7,'Gs':8,'A':9,'As':10,'B':11,'Bb':10,'Eb':3,'Ab':8}
def m(n):
    if isinstance(n,(int,float)): return n
    a=re.match(r'([A-G]s?b?)(\d)',n.replace('#','s')); return N[a[1]]+12*(int(a[2])+1)
def load(p,ch=1):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    x=np.frombuffer(r,np.float32).astype(np.float64); return x if ch==1 else x.reshape(-1,ch)
def filt(x,f,t='low',o=2): return sosfilt(butter(o,f,t,fs=SR,output='sos'),x,axis=0)
CACHE={}
def inst(name):
    if name in CACHE: return CACHE[name]
    d={}
    for f in glob.glob(f'{W}/npm/node_modules/tonejs-instrument-{name}-mp3/*.mp3'):
        b=os.path.basename(f)[:-4]
        if ' ' in b: continue
        d[m(b)]=f
    CACHE[name]={'files':d,'a':{}}; return CACHE[name]
def samp(name,note):
    I=inst(name); k=min(I['files'],key=lambda q:abs(q-note))
    if k not in I['a']:
        x=load(I['files'][k]); nz=np.argmax(np.abs(x)>.012*np.abs(x).max()); x=x[max(0,nz-60):]
        I['a'][k]=x/(np.sqrt(np.mean(x[:SR//2]**2))+1e-9)*.12
    x=I['a'][k]; r=2**((note-k)/12)
    return x if abs(r-1)<1e-6 else np.interp(np.arange(0,len(x)-1,r),np.arange(len(x)),x)
def gm(prog,note,vel,dur,bank=0,chan=0):
    key=('gm',prog,note,vel,dur,chan)
    if key in CACHE: return CACHE[key]
    import mido
    t=mido.MidiFile(ticks_per_beat=480); tr=mido.MidiTrack(); t.tracks.append(tr)
    tr.append(mido.Message('program_change',program=prog,channel=chan)); tr.append(mido.Message('note_on',note=note,velocity=vel,channel=chan))
    tr.append(mido.Message('note_off',note=note,velocity=0,channel=chan,time=int(dur*960))); tr.append(mido.MetaMessage('end_of_track',time=960))
    b=f'{W}/tmp_{os.getpid()}'; t.save(b+'.mid')
    subprocess.run(['fluidsynth','-ni','-R','0','-C','0','-g','0.8','-r',str(SR),'-F',b+'.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',b+'.mid'],capture_output=True)
    x=load(b+'.wav'); nz=np.argmax(np.abs(x)>1e-4); CACHE[key]=x[nz:]; return CACHE[key]
class P:
    def __init__(s,bpm,bars,beats=4,seed=1):
        s.b=60/bpm; s.bar=s.b*beats; s.L=int(s.bar*bars*SR); s.n=s.L+SR*7; s.tr={}; s.r=np.random.default_rng(seed)
    def bus(s,k):
        if k not in s.tr: s.tr[k]=np.zeros((s.n,2))
        return s.tr[k]
    def add(s,k,x,t,g=1,pan=0,h=.006):
        i=int((t+(s.r.normal(0,h) if h else 0))*SR); i=max(i,0); B=s.bus(k); e=min(s.n,i+len(x))
        if e<=i: return
        a=(pan+1)*np.pi/4; y=x[:e-i]*g; B[i:e,0]+=y*np.cos(a)*1.2; B[i:e,1]+=y*np.sin(a)*1.2
    def note(s,k,ins,n,t,d=2.5,v=.7,pan=0,rel=.25,att=0,h=.006,cut=None):
        x=samp(ins,m(n)); L=min(len(x),int((d+rel)*SR)); x=x[:L].copy(); r=min(int(rel*SR),L)
        x[-r:]*=np.linspace(1,0,r)**1.5
        if att: a=min(int(att*SR),L); x[:a]*=np.sin(np.linspace(0,np.pi/2,a))**2
        if cut: x=filt(x,cut)
        elif v<.75 and ins.startswith('guitar'): x=filt(x,1500+v*6500,o=1)
        s.add(k,x,t,v*(1+s.r.normal(0,.05)),pan,h)
IRS={}
def rev(x,sec=2.6,wet=.25,lp=5200,seed=5):
    k=(sec,lp,seed)
    if k not in IRS:
        r=np.random.default_rng(seed); n=int(sec*SR); t=np.arange(n)/SR
        ir=r.normal(size=(n,2))*np.exp(-6.2*t/sec)[:,None]; ir[:int(.012*SR)]*=.1; ir=filt(filt(ir,lp,o=1),180,'high'); IRS[k]=ir/np.sqrt((ir**2).sum(0))
    ir=IRS[k]; y=np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in(0,1)],1); return x+wet*y*1.5
def delay(x,t,fb=.4,wet=.25,lp=2600):
    y=np.zeros_like(x); d=int(t*SR); z=x.copy()
    for i in range(1,7):
        z=filt(z,lp,o=1)*fb if i>1 else filt(z,lp,o=1); z=z[:,::-1]
        if d*i>=len(x): break
        y[d*i:]+=z[:-d*i]
    return x+wet*y
def wob(x,depth=.0016,f=.55,seed=2):
    n=len(x); t=np.arange(n)/SR; ph=depth*SR*(np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*7.3*t+1)*.2); i=np.clip(np.arange(n)+ph,0,n-1)
    return np.stack([np.interp(i,np.arange(n),x[:,c]) for c in(0,1)],1)
def drive(x,g): return np.tanh(x*g)/g
def hiss(n,a,seed=9): return filt(filt(np.random.default_rng(seed).normal(size=(n,2)),900,'high',1),7000)*a
def drone(p,k,f,t,d,g,att=3,rel=3,det=.004,cut=600,saw=True):
    n=int(d*SR); tt=np.arange(n)/SR; y=np.zeros((n,2))
    for i,dt in enumerate([-det,0,det*1.3]):
        ph=2*np.pi*f*(1+dt)*tt+i; o=sum(np.sin(h*ph)/h for h in range(1,9)) if saw else np.sin(ph)
        y[:,0]+=o*(1-.3*(i-1)); y[:,1]+=o*(1+.3*(i-1))
    y=filt(y,cut); e=np.minimum(1,tt/att)*np.minimum(1,(d-tt)/rel); y*=(e**1.4)[:,None]*g*(1+.15*np.sin(2*np.pi*.13*tt))[:,None]
    i=int(t*SR); B=p.bus(k); e=min(p.n,i+n); B[i:e]+=y[:e-i]
def finish(x,name,L=None,loop=True,lufs=-19,air=0):
    if air: x=x+air*filt(x,1400,'high',1)+air*.8*filt(x,3200,'high',1)-.35*filt(x,110,o=1)
    if loop: h=x[:L].copy(); t=x[L:]; h[:len(t)]+=t; x=h
    x=filt(x,28,'high'); x/=np.abs(x).max()+1e-9; x=np.tanh(x*1.15)*.86
    w=f'{W}/{name}.wav'; import wave
    with wave.open(w,'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-af',f'loudnorm=I={lufs}:TP=-1.5:LRA=14','-ar','44100','-b:a','112k',f'{OUT}/{name}.mp3']); print(name,round(len(x)/SR,1),'s',flush=True)

GA='guitar-acoustic'
def pick(p,k,ch,t0,pat,v=.62,ins=GA,ring=3.4,step=.5):
    for i,ix in enumerate(pat):
        if ix is None: continue
        for j in(ix if isinstance(ix,tuple) else (ix,)):
            if j<len(ch): p.note(k,ins,ch[j],t0+i*step*p.b,ring,v*(1.12 if i==0 else .82+.1*(i%2==0)),pan=(-.32+.12*j))
DS=['D2','A2','D3','G3','A3','D4']; DF=['Fs2','A2','D3','G3','A3','D4']; G9=['G2','D3','G3','A3','D4','E4']
BM=['B2','Fs3','A3','D4','E4','A4']; AS=['A2','E3','A3','B3','D4','E4']; BB=['As2','F3','A3','D4','E4','A4']; EM=['E2','B2','D3','G3','A3','D4']; DM=['D2','A2','D3','F3','A3','D4']
P1=[0,2,3,5,4,3,2,4]; P2=[0,2,4,3,5,None,3,2]

def quai():
    p=P(62,24,seed=3)
    prog=[DS,DF,G9,G9,BM,AS,BB,BB]*3
    mel={2:[(0,'A4',.5),(1.5,'G4',.42),(2.5,'E4',.45)],3:[(1,'D4',.4)],6:[(0,'A4',.5),(1.5,'F4',.45),(2.5,'E4',.45)],7:[(2,'D4',.35)],
      8:[(0,'D5',.5),(2,'A4',.4)],9:[(1,'Fs4',.4)],10:[(0,'A4',.55),(1.5,'G4',.45),(2.5,'E4',.5)],11:[(1,'D4',.45),(2.5,'E4',.35)],12:[(0,'D5',.5),(1.5,'E5',.5),(3,'Cs5',.35)],13:[(0,'B4',.5)],14:[(0,'A4',.55),(1.5,'F4',.5),(2.5,'E4',.5)],15:[(2,'D4',.4)],
      18:[(0,'A4',.45),(1.5,'G4',.38),(2.5,'E4',.4)],22:[(0,'A4',.4),(2.5,'E4',.36)]}
    for b,c in enumerate(prog):
        t=b*p.bar
        if b in(16,17): p.note('g',GA,c[0],t,5,.6); p.note('g',GA,c[5],t+p.b*1,4,.42); p.note('g',GA,c[3],t+p.b*2.5,4,.38)
        else: pick(p,'g',c,t,P1 if b%2==0 else P2,v=.6 if b<8 or b>17 else .68)
        for q,n,v in mel.get(b,[]):
            p.note('m',GA,n,t+q*p.b,3.6,v+.12,pan=.25)
            if 8<=b<16: p.note('pi','piano',m(n)+12,t+q*p.b,3,.16,pan=.4,cut=1900)
    for i in range(3): drone(p,'d',73.42,i*8*p.bar,8*p.bar+3,.011,cut=700); drone(p,'d',116.54/2,(i*8+6)*p.bar-1,2*p.bar+2,.012,att=2,cut=600)
    x=rev(p.tr['g'],2.4,.2)+rev(delay(p.tr['m'],p.b*1.5,.35,.22),3.2,.38)+rev(p.tr['pi'],4,.7)+p.tr['d']
    x=wob(x,.0009)+hiss(p.n,.0016); finish(x,'quai',p.L,air=1.1)

def lisbonne():
    p=P(84,32,seed=4); GE='guitar-electric'
    ch=[(['D3','A3','C4','F4'],'D2'),(['G3','B3','F4','A4'],'G1'),(['C3','G3','B3','E4'],'C2'),(['As2','F3','A3','D4'],'As1')]
    kit=40
    for b in range(32):
        c,ba=ch[b%4]; t=b*p.bar; sec=b//8
        if sec!=0 or b>=2:
            for i,q in enumerate([0,.5,1.5,2,2.75,3.5]):
                p.note('e',GE,m(c[[0,2,3,1,2,3][i]]),t+q*p.b,.16,.5+.12*(i%2==0),pan=-.35,rel=.09,cut=2300)
        for q,n in((0,0),(1.5,2 if b%2 else 1),(2.5,3)):
            if b%4!=3 or q<2: p.add('r',gm(4,m(c[n])+(12 if n==0 else 0),58,1.6),t+q*p.b,.55,.3)
        if b>=4:
            for q,o,d in((0,0,1.1),(1.75,0,.25),(2.5,7 if b%2 else 12,.6),(3.5,-2 if b%4==0 else 0,.3)):
                p.note('b','bass-electric',m(ba)+o,t+q*p.b,d*p.b,.85,rel=.08,cut=900)
        if b>=8 and b<30:
            for q in np.arange(0,4,.5): p.add('dr',gm(kit,42,int(48+22*(q%1==0)),.2,chan=9),t+(q+(.07 if q%1 else 0))*p.b,.5,.25)
            for q in(1,3): p.add('dr',gm(kit,38,70,.3,chan=9),t+q*p.b,.85,-.05)
            for q in(0,2.5) if b%2 else (0,1.75,2.5): p.add('dr',gm(kit,36,82,.3,chan=9),t+q*p.b,1.,0)
        # la note qui n'a rien à faire là
        if b%4==2 and b>=6: p.note('w','piano','Ds5' if b%8==6 else 'Fs5',t+2.75*p.b,2.6,.26,pan=.45,cut=2400)
    ml=[(0,'A4',.75),(.75,'C5',.5),(1.5,'E5',.9),(2.5,'D5',1)]; ml2=[(0,'B4',.8),(1,'A4',.6),(2,'F4',1.4)]
    for s in(12,20,24):
        for q,n,d in ml: p.note('m',GE,n,(s*p.bar)+q*p.b,d*p.b+.4,.42,pan=.12)
        for q,n,d in ml2: p.note('m',GE,n,((s+1)*p.bar)+q*p.b,d*p.b+.4,.4,pan=.12)
        for q,n in((0,'G4'),(1.5,'E4')): p.note('m',GE,n,((s+2)*p.bar)+q*p.b,1.6,.4,pan=.12)
    x=rev(delay(p.tr['e'],p.b*.75,.3,.2),1.2,.12)+filt(rev(p.tr['r'],2,.22),2600)*1.0+drive(p.tr['b'],1.4)*.8+rev(p.tr['dr'],.7,.12)*.9+rev(p.tr['w'],4.5,.9)+rev(delay(p.tr['m'],p.b*.75,.4,.3),2.4,.3)
    x=wob(x,.0022,.42)+hiss(p.n,.0018); finish(filt(x,9500),'lisbonne',p.L,air=1.0)

def margelle():
    p=P(72,28,seed=6)
    ost=['D4','A3','F4','A3','E4','A3','D4','A3']; ost2=['D4','As3','F4','As3','E4','As3','D4','As3']; ost3=['Cs4','A3','E4','A3','D4','G3','Cs4','G3']
    for b in range(28):
        t=b*p.bar; o=[ost,ost,ost2,ost3][b%4 if b>=4 else 0]
        if b<24 or b%2==0:
            for i,n in enumerate(o):
                if (b*8+i)%11==7 and b>8: continue
                p.note('o','piano',n,t+i*.5*p.b,.18,.5+.16*(i%4==0),pan=-.2+.05*i,rel=.12,cut=1250)
        for q in range(4):  # l'horloge
            p.add('k',gm(0,76 if q%2 else 77,50,.1,chan=9),t+q*p.b,.32,.5 if q%2 else -.5,h=.001)
        if b>=6:
            f=[36.71*2,36.71*2,58.27,55.][b%4]
            for i in range(8): drone(p,'s',f,t+i*.5*p.b,.42*p.b,.04 if i%2==0 else .024,att=.03,rel=.2,cut=520 if b<16 else 900)
        if b in(4,8,12,16,20,24): 
            for n,pa in(('D2',-.4),('A2',.3)): p.note('c','cello',n,t,min(p.bar*2.2,8),.42,pan=pa,att=2,rel=2.4,cut=1300)
        if b in(10,14,18,22): 
            p.note('c','cello','As2',t,p.bar*1.6,.4,pan=.1,att=1.6,rel=2,cut=1200); p.note('c','cello','E3',t+p.bar*.5,p.bar*1.1,.26,pan=.5,att=1.6,rel=1.6,cut=1500)
        if b>=12 and b<24:
            for q,n in [(0,'D5'),(3,'E5')] if b%4==0 else [(1.5,'A4')] if b%4==2 else [(2,'Cs5')] if b%4==3 else []: p.note('m','guitar-electric',n,t+q*p.b,2.6,.34,pan=.35,att=.12)
        if b>=16 and b<26: p.add('t',gm(0,41,62,.5,chan=9),t,.8,0); p.add('t',gm(0,41,45,.5,chan=9),t+2.5*p.b,.5,0)
    drone(p,'d',36.71,0,p.bar*28+4,.012,att=6,rel=6,cut=400)
    x=rev(delay(p.tr['o'],p.b*.75,.35,.2),1.8,.22)+rev(p.tr['k'],1.6,.3)*.8+p.tr['s']+rev(p.tr['c'],3.8,.5)+rev(delay(p.tr['m'],p.b*1.5,.45,.4),4,.6)+rev(filt(p.tr['t'],220),2,.4)+p.tr['d']
    x=wob(x,.0012,.3)+hiss(p.n,.0012); finish(x,'margelle',p.L,air=1.3)

def tel(x): return np.tanh(filt(filt(x,420,'high'),2900)*3)/2.2
def voieb():
    p=P(118,54,seed=8); GE='guitar-electric'
    prog=[DS,DS,G9,G9,BM,BM,AS,AS]
    ann=tel(load(f'{W}/raw/v_annonce.mp3')); p.add('v',ann,.5,.9,0,0)
    for b in range(4,52):
        t=b*p.bar; c=prog[(b-4)%8]; big=b>=28 and b<36 or b>=40; soft=36<=b<40
        for i in range(8):
            j=[0,3,5,4,2,4,5,3][i]; p.note('a',GE,c[j] if j<len(c) else c[-1],t+i*.5*p.b,1.3,(.5 if not soft else .36)+.1*(i%4==0),pan=-.55)
        if b>=12 and not soft:
            for i in range(8): p.note('b','bass-electric',m(c[0])-(12 if m(c[0])>43 else 0),t+i*.5*p.b,.4*p.b,.78+.12*(i%4==0),rel=.05,cut=1100)
        if b>=16 and not soft:
            for i in range(16):
                if big or i%2==0: p.add('dr',gm(8,42 if (i%8) or not big else 46,int(60+26*(i%4==0)),.15,chan=9),t+i*.25*p.b,.42,.3)
            for q in(0,1.5,2.5) if b%2 else (0,1.5): p.add('dr',gm(8,36,104,.3,chan=9),t+q*p.b,1.15,0)
            for q in(1,3): p.add('dr',gm(8,38,100 if big else 84,.3,chan=9),t+q*p.b,1.0,-.05)
            if b in(16,28,40,44,48): p.add('dr',gm(8,49,100,2,chan=9),t,.65,-.3)
            if (b+1) in(28,40+4,48): [p.add('dr',gm(8,38,60+i*6,.2,chan=9),t+(2+i*.25)*p.b,.8,0) for i in range(8)]
        elif 12<=b<16 or soft:
            for q in range(4): p.add('dr',gm(8,42,60,.1,chan=9),t+q*p.b,.4,.3)
            if b in(15,39): [p.add('dr',gm(8,38,50+i*9,.2,chan=9),t+(2+i*.25)*p.b,.8,0) for i in range(8)]
        if big:
            for i in range(8):
                for j in(1,2,3,4): p.note('w',GE,c[j],t+i*.5*p.b+j*.008,.5*p.b,.42+.1*(i%4==0),pan=.55,rel=.08)
        ln={0:[(0,'D5'),(3,'E5')],2:[(0,'Fs5'),(2,'E5'),(3,'D5')],4:[(0,'D5'),(3,'E5')],6:[(0,'Cs5'),(2,'B4'),(3,'A4')]}.get((b-4)%8)
        if ln and (b>=20 and b<36 or b>=40):
            for q,n in ln: p.note('l',GE,n,t+q*p.b,2.2,.55,pan=.15)
    T=52*p.bar
    for j,n in enumerate(DS+['A4']): p.note('a',GE,n,T+j*.012,3.2,.6,rel=1.2)
    p.add('dr',gm(8,49,110,3,chan=9),T,.7,0); p.add('dr',gm(8,36,110,.3,chan=9),T,1.1,0)
    seg=load(f'{W}/raw/v_rire.mp3'); p.add('v2',seg,T+2.3,1.3,.2,0)
    x=rev(delay(drive(p.tr['a'],1.6),p.b*.75,.3,.18),1.6,.18)*.8+drive(p.tr['b'],2.2)*.85+rev(p.tr['dr'],.9,.2)*1.0+rev(drive(p.tr['w'],5),1.4,.2)*.55+rev(delay(drive(p.tr['l'],3),p.b*.75,.45,.35),2.4,.32)*.95
    x=drive(x,1.3)+rev(p.tr['v'],1.4,.35)*.6+rev(p.tr['v2'],.8,.2)*.7+hiss(p.n,.002)
    finish(x[:int((T+5.5)*SR)],'voieb',loop=False,lufs=-16,air=.5)

def dernier():
    p=P(50,20,seed=11); bar=p.bar
    for i in range(5):
        t=i*4*bar; r=[36.71,36.71,58.27/1,49.,36.71][i]
        drone(p,'d',r*2 if r<50 else r,t,4*bar+4,.016,att=4,rel=5,cut=800)
        for n,pa in zip([['D3','A3'],['D3','G3'],['D3','F3'],['D3','B3'],['D3','A3']][i],(-.4,.4)):
            for k in range(2): p.note('c','cello',n,t+k*2*bar,min(2*bar,6.5),.3,pan=pa,att=3,rel=3,cut=1100)
    for b,q,n,v in [(1,0,'D5',.4),(1,2,'A4',.3),(3,0,'E5',.36),(4,2,'D5',.3),(6,0,'G4',.4),(6,3,'A4',.3),(8,0,'F4',.45),(9,0,'E4',.38),(9,2,'D4',.36),(11,0,'A4',.38),(12,0,'B4',.42),(13,2,'A4',.35),(14,0,'G4',.4),(16,0,'D5',.42),(16,1,'E5',.38),(16,2,'A4',.36),(18,0,'D4',.42)]:
        p.note('m',GA,n,b*bar+q*p.b,4.5,v+.12,pan=.2 if b%2 else -.2,h=.012)
    for b in range(20):
        for q,g in((0,.5),(.42,.3)):
            n=int(.35*SR); tt=np.arange(n)/SR; p.add('h',np.sin(2*np.pi*(46*tt+6*np.exp(-tt*30)/30*-1))*np.exp(-tt*11),b*bar+q*p.b*1.2,g*.55,0,0)
            p.add('h',np.sin(2*np.pi*46*tt)*np.exp(-tt*11),b*bar+(2+q)*p.b,g*.5,0,0)
    for n in('D3','A3','D4','Fs4','A4'): p.note('o','harmonium',n,15*bar,10,.12,att=5,rel=5,cut=1700,pan=(m(n)-60)/30); p.note('o','harmonium',n,17.2*bar,8,.12,att=3,rel=5,cut=1700,pan=(m(n)-60)/30)
    x=p.tr['d']+rev(p.tr['c'],5,.6)+rev(delay(p.tr['m'],p.b*1.5,.5,.35),5,.7)+p.tr['h']*.6+rev(p.tr['o'],4,.6)
    finish(wob(x,.001,.2)+hiss(p.n,.0008),'dernier',p.L,air=1.0)

def monTour():
    p=P(68,34,seed=13)
    prog=[DS,DF,G9,G9,BM,AS,G9,DS]
    for b in range(33):
        c=prog[b%8]; t=b*p.bar
        if b<32: pick(p,'g',c,t,P1 if b%2 else [0,3,5,4,2,4,5,3],v=.55 if b<18 else .66)
        else: [p.note('g',GA,n,t+i*.04,6,.6,rel=2) for i,n in enumerate(DS)]
        if b>=18 and b<32:
            for q,n in {0:[(0,'D5'),(3,'E5')],1:[(1,'D5')],2:[(0,'A4'),(1.5,'G4'),(2.5,'E4')],4:[(0,'D5'),(1.5,'E5'),(3,'Fs5')],5:[(0,'E5')],6:[(0,'D5'),(2,'B4')],7:[(0,'A4')]}.get(b%8,[]): p.note('m',GA,n,t+q*p.b,3.2,.5,pan=.3)
            if b%2==0: p.note('c','cello',m(c[0])+(12 if m(c[0])<43 else 0),t,min(2*p.bar,6.5),.3,pan=-.2,att=1.8,rel=2,cut=1200)
    for i,b in enumerate((2,9,16.5,26)):
        v=load(f'{W}/raw/c{i+1}.mp3'); print('couplet',i+1,round(len(v)/SR,1),'s, place',round(((9,16.5,26,33)[i]-b)*p.bar,1)); v=np.tanh(filt(v,120,'high')*1.5)/1.3; p.add('v',v,b*p.bar,1.0,0,0)
    vo=p.tr['v']; env=np.abs(vo).max(1); k=int(.25*SR); env=fftconvolve(env,np.ones(k)/k)[:len(env)]; duck=1-.35*np.clip(env/.06,0,1)
    x=(rev(p.tr['g'],1.3,.14)+rev(p.tr['m'],2,.3)+rev(p.tr['c'],2.5,.4))*duck[:,None]*.8+rev(vo,.9,.13)*1.05
    x=x+hiss(p.n,.003); finish(x[:int((33*p.bar+3.5)*SR)],'mon-tour',loop=False,lufs=-17)

def pluie():
    n=SR*24; r=np.random.default_rng(1); x=filt(filt(r.normal(size=(n+SR,2)),700,'high',1),6500)*.05; x+=filt(r.normal(size=(n+SR,2)),350)*.05
    for _ in range(2600):
        i=r.integers(0,n); L=r.integers(150,900); f=r.uniform(900,4200); t=np.arange(L)/SR; d=np.sin(2*np.pi*f*t*(1+t*8))*np.exp(-t*r.uniform(250,700))*r.uniform(.01,.09)**1.1; a=r.uniform(.2,.8); x[i:i+L,0]+=d*a; x[i:i+L,1]+=d*(1-a)
    h=x[:n].copy(); w=np.linspace(0,1,SR)[:,None]; h[:SR]=h[:SR]*w+x[n:n+SR]*(1-w); finish(h,'pluie',loop=False,lufs=-27)

def fond_voiture(n):
    r=np.random.default_rng(3); t=np.arange(n)/SR; x=filt(r.normal(size=n),260)*.35+filt(filt(r.normal(size=n),900,'high',1),5200)*.045
    for h,g in((1,.05),(2,.035),(3,.02),(4,.012)): x+=np.sin(2*np.pi*41*h*t*(1+.01*np.sin(.7*t)))*g
    for k in range(int(n/SR/1.45)+1):
        i=int(k*1.45*SR); L=int(.5*SR); e=min(n,i+L); s=filt(r.normal(size=L),1500)*np.sin(np.pi*np.arange(L)/L)**2*.12; x[i:e]+=s[:e-i]
    return x
def voix():
    a,b=load(f'{W}/raw/v_basile_a.mp3'),load(f'{W}/raw/v_basile_b.mp3'); v=np.concatenate([np.zeros(int(1.8*SR)),a,np.zeros(int(1.4*SR)),b,np.zeros(int(3.2*SR))])
    v=filt(filt(v,140,'high'),6500); y=v*.9+fond_voiture(len(v))*.16; f=int(.4*SR); y[:f]*=np.linspace(0,1,f)
    y[-int(.02*SR):]=0; finish(np.stack([y,y],1),'v-basile',loop=False,lufs=-17)
    j=load(f'{W}/raw/v_judith2.mp3'); subprocess.run(['true']); pl=load(f'{OUT}/pluie.mp3') if os.path.exists(f'{OUT}/pluie.mp3') else np.zeros(1)
    n=len(j)+int(2.5*SR); y=np.zeros(n); y[int(1*SR):int(1*SR)+len(j)]=filt(j,130,'high'); pl=np.tile(pl,n//len(pl)+1)[:n]; y+=pl*1.3; finish(np.stack([y,y],1),'v-judith2',loop=False,lufs=-17)
    for s,o in(('v_judith1','v-judith1'),): x=filt(load(f'{W}/raw/{s}.mp3'),110,'high'); finish(np.stack([x,x],1)+hiss(len(x),.003),o,loop=False,lufs=-17)
    for s,o in(('v_maman','v-maman'),('v_maud','v-maud'),('v_annonce_basile','v-repondeur')): x=filt(filt(load(f'{W}/raw/{s}.mp3'),300,'high'),3600); finish(np.stack([x,x],1)+hiss(len(x),.004),o,loop=False,lufs=-17)
    x=tel(load(f'{W}/raw/v_annonce.mp3')); x=np.concatenate([x,np.zeros(SR*2)]); finish(rev(np.stack([x,x],1),2.4,.5),'v-annonce',loop=False,lufs=-18)
def go(f): globals()[f]()
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True); names=sys.argv[3:] or ['pluie','quai','lisbonne','margelle','voieb','dernier','monTour']
    with Pool(min(len(names),os.cpu_count())) as p: p.map(go,names,chunksize=1)
