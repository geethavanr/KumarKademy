"""Says one word cleanly. A word recorded on its own often starts with a stray "uh",
so it is spoken after "Say," and cut out at the quiet gap. Shared by make_voice.py and make_lines.py."""
import re, subprocess, sys
import numpy as np
from pocketsphinx import Decoder

kokoro = None  # the script that imports this sets it


def say(t, speed):
    return kokoro.create(t, voice='af_heart', speed=speed, lang='en-us')


plain=lambda w:re.sub(r"[^a-z']",'',w.lower())
dec=Decoder(samprate=16000,loglevel='FATAL')
for w,ph in {'mia':'M IY AH','ana':'AA N AH','giggle':'G IH G AH L'}.items():
    if not dec.lookup_word(w): dec.add_word(w,ph,True)
def align(x,sr,words):
    y=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-ar','16000','-f','s16le','-'],input=x.astype('float32').tobytes(),capture_output=True,check=True).stdout
    missing=[w for w in words if not dec.lookup_word(w)]
    assert not missing,missing
    dec.set_align_text(' '.join(words)); dec.start_utt(); dec.process_raw(y,full_utt=True); dec.end_utt()
    seg=[(s.word,s.start_frame/100) for s in dec.seg() if not s.word.startswith(('<','[','sil','NULL'))]
    assert len(seg)==len(words),(len(seg),len(words),seg)
    return [round(t,2) for _,t in seg]
# A word recorded on its own often starts with a stray "uh". So it is spoken after "Say," and cut out at the quiet spot.
def alone(word,rest='',tries=99):
    # the comma leaves a quiet gap after "Say"; the word is everything after that gap
    found=[]; ref=None
    for carrier,speed in (('Say,',.82),('Say,',.9),('Say,',.75),('Say...',.82),('Say.',.82),('Say:',.82),('Now say,',.82),('Okay,',.82),('Say --',.82),('Listen.',.82),('Listen:',.75),('Ready?',.82),('Here is one.',.82))[:tries]:
        x,sr=say(f'{carrier} {word}.'+rest,speed)
        n=sr//100
        e=np.array([np.sqrt((x[i*n:(i+1)*n]**2).mean()) for i in range(len(x)//n)])
        quiet=e<.03*e.max()
        first=int(np.argmax(~quiet)); gap=None; i=first+12
        while i<min(len(e)-1,first+(48 if carrier.startswith(('Say','Okay')) else 110)):
            if quiet[i]:
                j=i
                while j<len(e) and quiet[j]: j+=1
                if j-i>=6 and j<len(e): gap=j; break
                i=j
            i+=1
        # the piece kept must be nearly as long as the word said by itself, or the gap was inside the word
        if ref is None: ref,_=say(word+'.',.82)
        spoken=lambda v:(lambda i:(i[-1]-i[0])/sr)(np.nonzero(np.abs(v)>.02)[0])
        if gap and (rest or spoken(x[(gap-2)*n:])>=.72*spoken(ref)): cut=(gap-2)*n; break
        if gap: found.append((len(e)-gap,x,sr,(gap-2)*n))
        print('retry',word,carrier,speed,file=sys.stderr)
    else:  # no clean cut anywhere: keep the longest piece that was found, and say so
        if not found: raise SystemExit('could not cut '+word)
        _,x,sr,cut=max(found,key=lambda f:f[0]); print('best guess',word,file=sys.stderr)
    y=x[cut:].copy()
    if word[0] in 'bdg':  # these begin with a burst, so anything quiet ahead of it is left over from "Say"
        e=[float(np.sqrt((y[i:i+n]**2).mean())) for i in range(0,len(y)-n,n)]
        burst=next(i for i,v in enumerate(e) if v>=.45*max(e))
        y=y[max(0,burst-2)*n:]
    loud=np.nonzero(np.abs(y)>.006)[0]
    y=y[:loud[-1]+sr//20]
    fade=sr//100; y[:fade]*=np.linspace(0,1,fade)
    return np.concatenate([np.zeros(sr//20,dtype=y.dtype),y]),sr
