import re,json,base64,subprocess,sys,numpy as np
from kokoro_onnx import Kokoro
from pocketsphinx import Decoder
import os
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
page=open(os.path.join(root,'src','index.html')).read()
def block(start,end):
    a=page.index(start); return page[a:page.index(end,a)]
# evaluate the story and meaning tables with node so quoting is exact
js=block('const stories=[','let vocab=')
mm=re.search(r'(?:const|let) meanings=\{.*?\};',page,re.S).group(0)
d=json.loads(subprocess.check_output(['node','-e',mm+js+';process.stdout.write(JSON.stringify({stories,meanings}))']))
M=os.environ.get('KOKORO_DIR',os.path.join(root,'models'))
k=Kokoro(os.path.join(M,'kokoro-v1.0.onnx'),os.path.join(M,'voices-v1.0.bin'))
def mp3(x,sr):
    return base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','40k','-f','mp3','-'],input=x.astype('float32').tobytes(),capture_output=True,check=True).stdout).decode()
def say(t,speed): return k.create(t,voice='af_heart',speed=speed,lang='en-us')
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
out={'story':[],'clip':{}}
for title,pic,text in d['stories']:
    x,sr=say(text,.82); words=[plain(w) for w in text.split(' ')]
    t=align(x,sr,words); out['story'].append({'a':mp3(x,sr),'t':t}); print(title,round(len(x)/sr,1),'s',t[:6],file=sys.stderr)
uniq=sorted({plain(w) for s in d['stories'] for w in s[2].split(' ')}|set(d['meanings']))
for w in uniq:
    x,sr=say(w+'.',.8); out['clip'][w]=mp3(x,sr)
for w,m in d['meanings'].items():
    t=f'{w}. {m[1]}'; x,sr=say(t,.88); out['clip'][t]=mp3(x,sr)
json.dump(out,open(os.path.join(root,'src','voice.json'),'w'),separators=(',',':'))
print(len(out['clip']),'clips',file=sys.stderr)
