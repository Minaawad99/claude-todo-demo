"""The mean of several real faces -> the outlines and light portrait.js draws from. Nobody's own face comes out: use eight photos or more.
  <python with mediapipe and opencv> -I measure.py PHOTOS_DIR FACE.task OUT.js VAR [--use 1,3:.5,4] [--check DIR]
PHOTOS_DIR: front views (yaw under 6, eyes open, mouth closed), of one sex and age group, any size; they are only measured: keep them out of the repo.
FACE.task: storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task
--use: photo numbers in name order, with a weight after a colon (half each for two photos of the same person). First run without it: it prints every
photo's turn, smile and blink to choose from. --check DIR writes mean.png and light.png to look at. woman-data.js was made this way (12 photos of 11 faces)."""
import argparse,cv2,glob,os,numpy as np,json,mediapipe as mp
from mediapipe.tasks.python import vision,BaseOptions
ap=argparse.ArgumentParser();[ap.add_argument(x) for x in ('photos','task','out','var')];ap.add_argument('--use');ap.add_argument('--check');ARG=ap.parse_args()
fs=sorted(f for f in glob.glob(ARG.photos+'/*') if f.lower().endswith(('.jpg','.jpeg','.png','.webp')))
det=vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=BaseOptions(model_asset_path=ARG.task),output_face_blendshapes=True,output_facial_transformation_matrixes=True));LM={}
for k,f in enumerate(fs,1):
    i=cv2.imread(f);r=det.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(i,cv2.COLOR_BGR2RGB).copy())) if i is not None else None
    if r is None or not r.face_landmarks:print(k,os.path.basename(f),'no face');continue
    pi,ya,ro=cv2.RQDecomp3x3(np.array(r.facial_transformation_matrixes[0])[:3,:3])[0];c={x.category_name:x.score for x in r.face_blendshapes[0]}
    LM[k]=np.array([[q.x*i.shape[1],q.y*i.shape[0]] for q in r.face_landmarks[0]]);print(k,os.path.basename(f)[:40],'yaw %.0f pitch %.0f smile %.2f jaw %.2f blink %.2f'%(ya,pi,c['mouthSmileLeft'],c['jawOpen'],c['eyeBlinkLeft']))
if not ARG.use:raise SystemExit('now choose with --use')
use={int(x.split(':')[0]):float((x.split(':')+[1])[1]) for x in ARG.use.split(',')}
def norm(P):   # eyes level, centred between them, unit = distance between eye centres
    a=P[[33,133,159,145]].mean(0);b=P[[263,362,386,374]].mean(0);d=b-a;r=np.hypot(*d);c=(a+b)/2;R=np.array([[d[0],d[1]],[-d[1],d[0]]])/r/r
    return (P-c)@R.T,c,R
N=[norm(LM[k])[0] for k in use];w=np.array(list(use.values()));M=np.tensordot(w,np.array(N),1)/w.sum()
# mirror pairs found on the mean itself
F=M*[-1,1];pair=np.array([np.argmin(((M-f)**2).sum(1)) for f in F]);M=(M+F[pair])/2
W,H,U,CX,CY=900,1200,300,450,430   # px canvas
D=M*U+[CX,CY]
def tri(P):
    s=cv2.Subdiv2D((0,0,W,H));[s.insert((float(x),float(y))) for x,y in P];T=[]
    for t in s.getTriangleList():
        q=[int(np.argmin(((P-t[i:i+2])**2).sum(1))) for i in (0,2,4)]
        if len(set(q))==3 and all(np.hypot(*(P[q[i]]-t[2*i:2*i+2]))<1 for i in range(3)):T.append(q)
    return T
T=tri(D);out=[]
for k in use:
    i=cv2.imread(fs[k-1]).astype(np.float32);P=LM[k];im=np.full((H,W,3),np.nan,np.float32)
    for t in T:
        A=cv2.getAffineTransform(np.float32(D[t]),np.float32(P[t]));x0,y0=np.floor(D[t].min(0)).astype(int);x1,y1=np.ceil(D[t].max(0)).astype(int)+1
        x0,y0=max(0,x0),max(0,y0);x1,y1=min(W,x1),min(H,y1)
        if x1<=x0 or y1<=y0:continue
        A2=A.copy();A2[:,2]+=A[:,:2]@[x0,y0];pt=cv2.warpAffine(i,A2,(x1-x0,y1-y0),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP)
        mk=np.zeros((y1-y0,x1-x0),np.uint8);cv2.fillConvexPoly(mk,np.int32(np.round(D[t]-[x0,y0])),1);im[y0:y1,x0:x1][mk>0]=pt[mk>0]
    g=cv2.cvtColor(np.nan_to_num(im).clip(0,255).astype(np.uint8),cv2.COLOR_BGR2LAB).astype(np.float32);g[np.isnan(im[...,0])]=np.nan
    # same light on every face: match the cheeks and forehead
    s=g[300:800:4,200:700:4].reshape(-1,3);med=np.nanmedian(s,0);g=g-med+[176,143,150];out.append(g)
G=np.array(out);G=np.concatenate([G,G[:,:,::-1]]);avg=np.nanmedian(G,0);
v=cv2.cvtColor(np.nan_to_num(avg,nan=128).clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR);ARG.check and cv2.imwrite(ARG.check+'/mean.png',v)

# -> outlines and tone regions, in mouth units
A=avg.astype(np.float32);H,W=A.shape[:2]
P=lambda ids:D[ids]
UL=[33,246,161,160,159,158,157,173,133];LL=[33,7,163,144,145,153,154,155,133];BU=[70,63,105,66,107];BL=[46,53,52,65,55]
LO1=[61,185,40,39,37,0,267,269,270,409,291];LO2=[61,146,91,181,84,17,314,405,321,375,291];LI1=[78,191,80,81,82,13,312,311,310,415,308];LI2=[78,95,88,178,87,14,317,402,318,324,308]
OV=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
mx=(D[61]+D[291])/2;k=400/np.hypot(*(D[291]-D[61]));U=lambda q:[[round(float(a),1) for a in p] for p in (np.array(q,float).reshape(-1,2)-mx)*k]
def fill(polys,d):
    m=np.zeros((H,W),np.uint8)
    for q in polys:cv2.fillPoly(m,[np.int32(q)],255)
    return cv2.dilate(m,cv2.getStructuringElement(2,(2*d+1,2*d+1)))
sym=lambda ids:[D[ids],D[ids]*[-1,1]+[2*mx[0],0]]
ol=np.isnan(A[...,0]).astype(np.uint8);ol=cv2.dilate(ol,cv2.getStructuringElement(2,(75,75)))           # rim: hair and warp edges
eye=[np.vstack([a,b[::-1]]) for a,b in zip(sym(UL),sym(LL))];bro=[np.vstack([a,b[::-1]]) for a,b in zip(sym(BU),sym(BL))];lip=[np.vstack([D[LO1],D[LO2][::-1]])]
V=np.nan_to_num(A,nan=0).clip(0,255).astype(np.uint8)
hole=np.maximum(np.maximum(fill(eye,15),fill(bro,17)),fill(lip,12))
for q in eye:                                                  # the outer wing of the liner
    c=q.mean(0);o=q[np.argmax(abs(q[:,0]-mx[0]))];cv2.circle(hole,tuple(int(v) for v in o+[np.sign(o[0]-c[0])*10,-3]),22,255,-1)
m=((hole>0)|(ol>0)).astype(np.uint8)
# smooth fill: push the known colours outwards, coarse to fine
def pyr(v,m):
    v=v.astype(np.float32)*(1-m[...,None]);w=(1-m).astype(np.float32);lv=[(v,w)]
    while min(lv[-1][1].shape)>4:
        a=cv2.pyrDown(lv[-1][0]);b=cv2.pyrDown(lv[-1][1]);lv.append((a,b))
    r=lv[-1][0]/np.maximum(lv[-1][1],1e-6)[...,None]
    for a,b in lv[-2::-1]:
        r=cv2.pyrUp(r,dstsize=(a.shape[1],a.shape[0]));t=np.clip(b,0,1)[...,None];r=a+(1-t)*r if b.max()<=1 and False else (a/np.maximum(b,1e-6)[...,None])*np.clip(b*1.0,0,1)[...,None]+r*(1-np.clip(b,0,1))[...,None]
    return r
F=pyr(V,m);F=cv2.GaussianBlur(F,(0,0),4);F=(F+F[:,::-1])/2 if abs(mx[0]-W/2)<2 else F
ARG.check and cv2.imwrite(ARG.check+'/light.png',cv2.cvtColor(F.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR))
fo=np.array([[170,330],[200,170],[300,105],[450,92],[600,105],[700,170],[730,330]]);inside=(fill([D[OV]],30)|fill([fo],10))>0
def hexc(lab):
    b=cv2.cvtColor(np.uint8([[np.clip(lab,0,255)]]),cv2.COLOR_LAB2BGR)[0,0];return '#%02x%02x%02x'%(b[2],b[1],b[0])
def cont(mask,mina,step):
    out=[]
    c,_=cv2.findContours(cv2.copyMakeBorder(mask.astype(np.uint8),2,2,2,2,cv2.BORDER_CONSTANT),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
    for q in c:
        if cv2.contourArea(q)<mina:continue
        q=q[:,0].astype(float)-2;n=max(8,int(len(q)/step));idx=np.linspace(0,len(q),n,endpoint=False).astype(int)
        h=max(1,int(step/2));q=np.array([q[np.arange(i-h,i+h+1)%len(q)].mean(0) for i in idx]);out.append(U(q))
    return out
L=F[...,0];vals=L[inside];th=np.percentile(vals,[99,96,91,84,75,65,55,45,36,28,21,15,10,6.5,4,2.2,1.2,.5]);skin=[];prev=1e9
def col(sel):return F[sel].mean(0)*[1.0,1,1]+[5,1.5,5]
base=hexc(col(inside&(L>=th[0])))
for i,t in enumerate(th):
    nx=th[i+1] if i+1<len(th) else 0;b=inside&(L<t)&(L>=nx)
    if b.sum()<20:continue
    skin.append([hexc(col(b)),cont((L<t)&inside,120,13)])
# rosy parts: redder than skin of that lightness usually is
c1=np.polyfit(L[inside],F[...,1][inside],2);R=F[...,1]-np.polyval(c1,L);rose=[cont((R>t)&inside,400,18) for t in (1.2,2.4,3.8)]
# lips: lightness regions inside the red
lm=fill(lip,1)>0;mid=D[LI1][5][1]/2+D[LI2][5][1]/2;gl=cv2.GaussianBlur(V[...,0].astype(np.float32),(0,0),2.2);gl=(gl+gl[:,::-1])/2
yy=np.arange(H)[:,None]*np.ones((1,W));inner=np.interp(np.arange(W),D[LI1][:,0],(D[LI1][:,1]+D[LI2][:,1])/2)[None,:];lips={}
for nm,sel in (('u',lm&(yy<inner)),('l',lm&(yy>=inner))):
    v=gl[sel];q=np.percentile(v,[88,74,58,42,28,16,8]);lips[nm]=[cont(sel&(gl<t),60,8) for t in q]
# nostrils: the dark openings under the nose tip
nb=np.zeros((H,W),bool);y0,y1=int(D[2][1])-45,int(D[2][1])+25;nb[y0:y1,int(D[129][0])+10:int(D[358][0])-10]=1
g=cv2.GaussianBlur(V[...,0],(0,0),1.2);nos=cont(nb&(g<np.percentile(g[nb],7)),60,6)
O={'base':base,'skin':skin,'rose':rose,'lips':lips,'nos':nos,'oval':U(D[OV]),'eyeU':U(D[UL]),'eyeL':U(D[LL]),'iris':U(D[[468]])[0],'irisR':round(float(np.hypot(*(D[469]-D[471])))/2*k,1),'browU':U(D[BU]),'browL':U(D[BL]),
 'uo':U(D[LO1]),'lo':U(D[LO2]),'ui':U(D[LI1]),'li':U(D[LI2]),'nose':{i:U(D[[i]])[0] for i in (1,2,4,48,49,64,98,97,129,102,168,6,115,220,60,75,94)}}
open(ARG.out,'w').write('/* The mean of %d real photos, nobody in particular: outlines and tone regions, mouth 400 wide with its middle at 0,0. Made by measure.py */\nvar %s = '%(len(use),ARG.var)+json.dumps(O,separators=(',',':'))+';\n');print(ARG.out,'eyes y',O['iris'][1],'chin',max(p[1] for p in O['oval']))
