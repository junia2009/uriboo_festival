"""宵のしずく. Render a mono sample bank with only Python's standard library.
The browser positions the stems. Times in seconds match acoustics.js.
"""
import array, math, random, sys, wave
from math import exp, sin, tau, pi
random.seed(815)
R=22050
def noise(): return random.uniform(-1,1)
def track(n): return array.array('f',[0])*(R*n)
def write(data,peak):
    gain=peak*32760/max(map(abs,data))
    buf=array.array('h',(int(v*gain) for v in data))
    if sys.byteorder!='little': buf.byteswap()
    out.writeframes(buf.tobytes())

def pluck(buf,start,key,gain,flute=0):
    f=440*2**((key-69)/12)
    phase=0
    for i in range(int(R*(2.6 if not flute else flute))):
        t=i/R
        phase+=tau*f/R*(1+.009*exp(-23*t)+.003*sin(32*t)*min(1,t*3))
        if flute:
            v=(sin(phase)+.19*sin(2*phase)+.065*sin(3*phase)+.024*noise())
            v*=min(1,t*8,(flute-t)*3)*(.86+.12*sin(13*t))
        else:
            v=sin(phase)*exp(-2.3*t)+(.44*sin(2.004*phase)+.28*sin(3.01*phase))*exp(-5*t)
            v+=.19*noise()*exp(-97*t)
            v*=min(1,240*t)
        buf[(round(start*R)+i)%len(buf)]+=gain*v

def room(buf):
    for delay,level in [(.109,.23),(.241,.19),(.387,.16),(.683,.11)]:
        n=int(R*delay)
        for i in range(len(buf)):buf[i]+=buf[i-n]*level

with wave.open(sys.argv[1],'wb') as out:
    out.setparams((1,2,R,0,'NONE','NONE'))
    # Eight bars in six beats. A breath between each answering phrase.
    music=track(32)
    for j,root in enumerate([50,48,45,43,46,48,45,50]):
        for k,interval in enumerate([0,7,12,19,12,7]):
            pluck(music,j*4+k*2/3,root+interval,.52 if not k else .25)
    for bar,notes in enumerate([[69,72,74],[77,76,72],[69,67,65],[62,0,0],[65,69,72],[79,77,76],[72,69,65],[64,62,0]]):
        for beat,key in enumerate(notes):
            if key: pluck(music,bar*4+beat*4/3,key,.32,[1.24,.67,1.32][beat])
    room(music)
    write(music,.78)
    for kind in ['wind','brook','insects','drum','embers']:
        a=track(8)
        lo=hi=0
        for i in range(len(a)):
            t=i/R
            n=noise()
            lo+=.056*(n-lo)
            hi+=.53*(n-hi)
            if kind=='wind': v=lo*(.6+.2*sin(t*2.2)+.13*sin(t*4))
            if kind=='brook': v=(hi-lo)*(.44+.11*sin(t*6))
            if kind=='embers': v=(n-hi)*(.32+.28*sin(3*t)**8)
            if kind=='insects':
                u=t%2
                v=sin(tau*3310*t+2*sin(76*t))*max(0,sin(56*t))**3*max(0,sin(pi*u))
                if 1.1<u<1.78:
                    q=u-1.1
                    v+=.64*sin(tau*(1760*q-301*q*q)+3*sin(39*q))*sin(pi*q/.68)**2
            if kind=='drum':
                q=t%(2/3)
                v=(sin(tau*(69*q-.91*exp(-28*q)))+.4*sin(714*q)+.36*n*exp(-76*q))*exp(-10*q)
                v*=[1,.27,.43,.75,.19,.33][int(t*1.5)%6]
            a[i]=v
        if kind=='brook':
            for _ in range(176):
                s=random.randrange(len(a));f=random.uniform(300,1600)
                for i in range(1200):
                    t=i/R
                    a[(s+i)%len(a)]+=.26*sin(tau*f*t*(1+2*t))*exp(-75*t)*min(1,i/40)
        for i in range(700):
            a[i]*=i/700
            a[-1-i]*=i/700
        write(a,.8)
    for f in [123,315]:
        a=track(1)
        for i in range(R//3):
            t=i/R
            a[i]=(sin(tau*f*t)+noise()*1.6)*exp(-44*t)+.45*noise()*exp(-25*abs(t-.073))
        write(a,.67)
    a=track(8)
    for i,note in enumerate([50,57,62,69,74,81,86]):
        pluck(a,.12+i*.26,note,.67-i*.05)
    room(a)
    for i in range(R*2):a[-1-i]*=i/(R*2)
    write(a,.8)
    # A seamless pitched source for notification sounds and wind bells.
    wavelet=track(1)
    for i in range(R):
        phase=440*tau*i/R
        wavelet[i]=sin(phase)+.083*sin(phase*2)+.031*sin(phase*3)
    write(wavelet,.96)
    # Broad initial crack, descending bass and scattered distant echoes.
    boom=track(3)
    lp=0
    for i in range(len(boom)):
        t=i/R
        n=noise()
        lp+=.037*(n-lp)
        boom[i]=(.85*sin(tau*(42*t-1.55*exp(-39*t)))+lp*4)*exp(-4*t)
        boom[i]+=n*(exp(-38*t)+.113*exp(-3*t)*max(0,sin(98*t)))
    room(boom)
    write(boom,.9)
