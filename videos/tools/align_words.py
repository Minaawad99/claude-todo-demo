"""The start and end of every word in a finished narration, by forced alignment (no guessing by text length).
python3 align_words.py voice.wav script.txt words.json MODEL.onnx      (needs numpy, onnxruntime, ffmpeg; 86 s of voice in about 20 s)
MODEL.onnx: huggingface.co/deskpai/ctc_forced_aligner, file 04ac86b67129634da93aea76e0147ef3.onnx (1.2 GB, keep it in the scratchpad).
A script with vowel marks (script-tashkeel.txt) aligns best. Print: word@start(confidence); look again at words under 0.01 in a row."""
import sys,json,re,subprocess,numpy as np,onnxruntime as ort
wav,script,out=sys.argv[1:4]; M=sys.argv[4]
V={c:i for i,c in enumerate(['<blank>','<pad>','</s>','<unk>','a','i','e','n','o','u','t','s','r','m','k','l','d','g','h','y','b','p','w','c','v','j','z','f',"'",'q','x'])}
AR=dict(zip("ابتثجحخدذرزسشصضطظعغفقكلمنهويىةءأإآؤئ",["a","b","t","s","g","h","kh","d","z","r","z","s","sh","s","d","t","z","'","gh","f","'","k","l","m","n","h","w","y","a","a","'","a","i","a","'","'"]))
DI={"\u064e":"a","\u064f":"o","\u0650":"i","\u064b":"an"}
def rom(w):
    o=""
    for i,c in enumerate(w):
        if c in DI: o+=DI[c]
        elif c=="\u0651": o+=o[-1:] if o else ""
        elif c in AR: o+=AR[c]
    o=re.sub(r"(.)\1+",r"\1",o); o=o.replace("iy","i").replace("ow","u"); return re.sub(r"[^a-z']","",o) or "a"
lines=[l.split() for l in open(script,encoding="utf-8") if l.strip()]
words=[(i,k,w) for i,l in enumerate(lines) for k,w in enumerate(l)]
x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",wav,"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout,np.float32)
so=ort.SessionOptions(); so.intra_op_num_threads=4; ses=ort.InferenceSession(M,so); inp=ses.get_inputs()[0].name
W,C=20*16000,2*16000; em=[]
for a in range(0,len(x),W):
    s=x[max(0,a-C):a+W+C]; pl=min(a,C); s=np.pad(s,(0,max(0,400-len(s)))); L=ses.run(None,{inp:s[None].astype(np.float32)})[0][0]
    f0=pl//320; f1=f0+int(np.ceil(min(W,len(x)-a)/320)); em.append(L[f0:f1])
E=np.concatenate(em); E=E-np.log(np.exp(E-E.max(1,keepdims=True)).sum(1,keepdims=True))-E.max(1,keepdims=True)
tok=[];own=[]
for n,(i,k,w) in enumerate(words):
    for c in rom(w): tok.append(V.get(c,3)); own.append(n)
T,N=len(E),len(tok); S=np.full((2*N+1),-1e9); lab=[0]*(2*N+1)
for j,t in enumerate(tok): lab[2*j+1]=t
lab=np.array(lab); bk=np.zeros((T,2*N+1),np.int8); S[0]=E[0,0]; S[1]=E[0,lab[1]]
skip=np.zeros(2*N+1,bool); 
for s in range(3,2*N+1,2): skip[s]=lab[s]!=lab[s-2]
for t in range(1,T):
    a=S; b=np.r_[-1e9,S[:-1]]; c=np.where(skip,np.r_[-1e9,-1e9,S[:-2]],-1e9); m=np.stack([a,b,c]); k=m.argmax(0); bk[t]=k; S=m[k,np.arange(2*N+1)]+E[t,lab]
s=2*N if S[2*N]>S[2*N-1] else 2*N-1; path=[0]*T
for t in range(T-1,-1,-1): path[t]=s; s-=int(bk[t,s])
hop=len(x)/16000/T; st={};en={};sc={}
for t,s in enumerate(path):
    if s%2: n=own[s//2]; st.setdefault(n,t*hop); en[n]=(t+1)*hop; sc.setdefault(n,[]).append(E[t,lab[s]])
R=[{"line":words[n][0],"k":words[n][1],"w":words[n][2],"s":round(st[n],2),"e":round(en[n],2),"p":round(float(np.exp(np.mean(sc[n]))),2)} for n in range(len(words))]
json.dump(R,open(out,"w"),ensure_ascii=False)
for i in range(len(lines)): print(i," ".join(f"{r['w']}@{r['s']}({r['p']})" for r in R if r["line"]==i))
