"""Lay the skin of a painted hand picture on the 3D hand, and write hand3d_tex.js.
1. node rest.js rest.json                     the hand laid open and flat (points, joints)
2. python3 make_skin.py <work folder>         needs rest.json in the work folder; numpy, scipy, opencv
The picture is the user's own Gemini cover (brand/eh-elhekaya/fingers-gemini-art.jpg). The landmark numbers below (PJ, RL, pc/pp pairs) were
read off that picture, so another picture needs its own. The straight middle and ring fingers are borrowed from the picture's index finger."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ART = os.path.join(HERE, "../../../brand/eh-elhekaya/fingers-gemini-art.jpg"); os.chdir(sys.argv[1]); os.makedirs("tex2", exist_ok=True)
# ── 1. outlines ──
import json,numpy as np,cv2
D=json.load(open("rest.json")); P=np.array(D["P"]).reshape(-1,3); I=np.array(D["idx"]).reshape(-1,3); print(P.min(0),P.max(0),len(I)); print({k:np.round(v,2).tolist() for k,v in D["J"].items()})
# canonical picture: x -1..+1, y 2.0..-1.6 ; 900 px per unit /…
K=760; X0,Y0=-1.0,2.0; W,Hh=int(2*K),int(3.6*K)
def px(p): return np.stack([(p[...,0]-X0)*K,(Y0-p[...,1])*K],-1)
m=np.zeros((Hh,W),np.uint8); q=px(P).astype(np.int32)
for t in I: cv2.fillConvexPoly(m,q[t],255)
cv2.imwrite("canon_mask.png",m)
im=cv2.imread(ART); L=cv2.cvtColor(im,cv2.COLOR_BGR2LAB); h,w=im.shape[:2]
gc=np.full((h,w),cv2.GC_PR_BGD,np.uint8); a=L[...,1].astype(int); l=L[...,0].astype(int)
sk=(l>95); gc[sk]=cv2.GC_PR_FGD; gc[l<38]=cv2.GC_BGD; gc[l>140]=cv2.GC_FGD; gc[:700]=cv2.GC_BGD
cv2.grabCut(im,gc,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
g=np.where((gc==1)|(gc==3),255,0).astype(np.uint8); g=cv2.morphologyEx(g,cv2.MORPH_OPEN,np.ones((9,9))); n,lab,st,_=cv2.connectedComponentsWithStats(g); g=np.where(lab==1+st[1:,4].argmax(),255,0).astype(np.uint8); g=cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((15,15)))
cv2.imwrite("pic_mask.png",g); o=im.copy(); cv2.drawContours(o,cv2.findContours(g,0,1)[0],-1,(0,255,0),5); a=cv2.resize(o,None,fx=.4,fy=.4); b=cv2.resize(cv2.cvtColor(m,8),None,fx=a.shape[0]/m.shape[0],fy=a.shape[0]/m.shape[0]); cv2.imwrite("mk.png",np.hstack([a,b]))

# ── 2. the skin, warped finger by finger ──
import json,numpy as np,cv2
from scipy.interpolate import RBFInterpolator
D=json.load(open("rest.json")); K=760; X0,Y0=-1.0,2.0; W,Hh=int(2*K),int(3.6*K)
cm=cv2.imread("canon_mask.png",0); im=cv2.imread(ART); pm=cv2.imread("pic_mask.png",0)
# take the glow off the skin round the ring finger: no redder and no yellower than the rest of the hand
L=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32); s=(pm>0)&(L[...,0]>90); s[:,830:1200]=0; ma,mb=np.median(L[...,1][s]),np.median(L[...,2][s]); print("skin",np.median(L[...,0][s]),ma,mb)
def soft(v,c,r): d=v-c; return c+np.where(d>r,r+(d-r)*.12,d)
G=L.copy(); G[...,1]=soft(L[...,1],ma,9); G[...,2]=soft(L[...,2],mb,9); N=L.copy(); N[...,1]=soft(L[...,1],ma,3); N[...,2]=soft(L[...,2],mb,3); N[...,0]=L[...,0]-np.clip(L[...,1]-ma-3,0,60)*.35; kk=np.zeros(L.shape[:2],np.float32); cv2.ellipse(kk,(1010,1330),(210,210),0,0,360,1,-1); kk=cv2.GaussianBlur(kk,(0,0),45)[...,None]; G=G*(1-kk)+N*kk; clean=cv2.cvtColor(np.clip(G,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
k0=cv2.erode(pm,np.ones((3,3)),iterations=9); _,lab0=cv2.distanceTransformWithLabels(255-k0,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ys0,xs0=np.where(k0>0); lut0=np.zeros((lab0.max()+1,3),np.uint8); lut0[lab0[ys0,xs0]]=cv2.GaussianBlur(clean,(0,0),3)[ys0,xs0]; o0=cv2.GaussianBlur(lut0[lab0],(0,0),4); a0=cv2.GaussianBlur((k0>0).astype(np.float32),(0,0),2.5)[...,None]; clean=(clean*a0+o0*(1-a0)).astype(np.uint8)
def cp(p): return np.array([(p[0]-X0)*K,(Y0-p[1])*K])
CJ={k:[cp(q) for q in v] for k,v in D["J"].items()}
f6=lambda *a:[np.array(q,float)/.6 for q in a]
PJ={"thumb":f6((310,1189),(210,1056),(150,923),(88,795)),"index":f6((340,868),(290,683),(264,573),(259,458)),"little":f6((635,929),(690,794),(728,715),(765,610))}
def cast(mask,c,d,mx):
    for i in range(1,mx):
        q=c+d*i; x,y=int(q[0]),int(q[1])
        if not(0<=x<mask.shape[1] and 0<=y<mask.shape[0]) or mask[y,x]==0: return c+d*(i-1)
    return None
def stations(J,mask,ss):
    out=[]
    for seg,k in ss:
        a,b=J[seg],J[seg+1]; c=a+(b-a)*k; d=(b-a)/np.linalg.norm(b-a); n=np.array([-d[1],d[0]]); l=cast(mask,c,n,130); r=cast(mask,c,-n,130)
        if l is None or r is None: out+= [None]*3; continue
        out+=[l+(-n)*3, (l+r)/2, r+n*3]
    tip=cast(mask,J[2]+(J[3]-J[2])*.5,(J[3]-J[2])/np.linalg.norm(J[3]-J[2]),400); out.append(tip if tip is None or mask is cm else tip-(J[3]-J[2])/np.linalg.norm(J[3]-J[2])*2); return out
SS=[(0,.62),(0,.8),(1,0.),(1,.35),(1,.7),(2,0.),(2,.35),(2,.65)]
def pair(a,b): 
    z=[(x,y) for x,y in zip(a,b) if x is not None and y is not None]; return [x for x,_ in z],[y for _,y in z]
A,B=[],[]
for f in ("thumb","index","little"):
    x,y=pair(stations(CJ[f],cm,SS[2:] if f!="index" else SS),stations(PJ[f],pm,SS[2:] if f!="index" else SS)); A+=x; B+=y; print(f,len(x))
pc=lambda x,y:np.array([x,y])/.3765; pp=lambda x,y:np.array([x,y])/.4
for a,b in [(pc(248,257),pp(255,517)),(pc(320,263),pp(341,517)),(pc(378,292),pp(412,552)),(pc(172,366),pp(165,643)),(CJ["index"][0],f6((340,868))[0]),(CJ["middle"][0],f6((456,860))[0]),(CJ["ring"][0],f6((556,884))[0]),(CJ["little"][0],f6((635,929))[0]),
  (pc(405,370),pp(447,620)),(pc(394,450),pp(436,720)),(pc(370,535),pp(416,790)),(pc(353,600),pp(422,840)),(pc(353,732),pp(458,960)),(pc(143,440),pp(108,690)),(pc(192,506),pp(160,765)),(pc(221,570),pp(222,852)),(pc(204,732),pp(262,1016)),(cp((0,0)),pp(322,842)),(pc(278,732),pp(362,988)),(CJ["thumb"][0],f6((310,1189))[0])]: A.append(a);B.append(b)
def warp(A,B,box):
    A,B=np.array(A),np.array(B); r=RBFInterpolator(A,B,kernel="thin_plate_spline",smoothing=8.); x0,y0,x1,y1=box; g=np.stack(np.meshgrid(np.arange(x0,x1,8),np.arange(y0,y1,8)),-1).reshape(-1,2).astype(float); v=r(g).reshape(len(range(y0,y1,8)),len(range(x0,x1,8)),2).astype(np.float32)
    v=cv2.resize(v,(x1-x0,y1-y0),interpolation=cv2.INTER_LINEAR); o=cv2.remap(clean,v[...,0],v[...,1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT); k=cv2.remap(pm,v[...,0],v[...,1],cv2.INTER_LINEAR); return o,k
C,_=warp(A,B,(0,0,W,Hh)); C=C.astype(np.float32)
for f in ("middle","ring"):
    a,b=pair(stations(CJ[f],cm,SS),stations(PJ["index"],pm,SS)); a.append(CJ[f][0]);b.append(PJ["index"][0]); T,_=warp(a,b,(0,0,W,Hh))
    u=CJ[f][1]-CJ[f][0]; ll=np.linalg.norm(u); yy,xx=np.mgrid[0:Hh,0:W]; s=((xx-CJ[f][0][0])*u[0]+(yy-CJ[f][0][1])*u[1])/ll/ll
    # only this finger: distance to its axis
    ax=np.zeros((Hh,W),np.uint8); cv2.polylines(ax,[np.array(CJ[f]).astype(np.int32)],False,255,1); e=CJ[f][3]+(CJ[f][3]-CJ[f][2]); d=cv2.distanceTransform(255-ax,cv2.DIST_L2,5)
    w=np.clip((s-.42)/.28,0,1)*np.clip((95-d)/20,0,1); w=w*w*(3-2*w); C=C*(1-w[...,None])+T*w[...,None]
# forearm below the picture: mirrored
yb=int((2+.52)*K); 
for y in range(yb,Hh):
    sp=int(.42*K); m=(y-yb)%(2*sp); ys=yb-(m if m<sp else 2*sp-m); r0=np.where(cm[y])[0]; r1=np.where(cm[ys])[0]
    if len(r0) and len(r1): x=np.arange(W); C[y]=cv2.remap(C[ys:ys+1],((x-r0[0])*(r1[-1]-r1[0])/(r0[-1]-r0[0])+r1[0]).astype(np.float32)[None],np.zeros((1,W),np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)[0]
C=np.clip(C,0,255).astype(np.uint8); cv2.imwrite("skin.png",C); o=C.copy(); cv2.drawContours(o,cv2.findContours(cm,0,1)[0],-1,(0,255,0),2); cv2.imwrite("skin_v.png",cv2.resize(o[:2300],None,fx=.6,fy=.6))
# ---- the hot ring finger of the same picture, laid on the canonical ring finger
RL=[((495),570,650),((535),565,649),((575),560,646),((630),550,640),((680),540,633),((735),530,624),((785),520,610)]
st=stations(CJ["ring"],cm,[(2,.55),(2,.2),(2,0.),(1,.5),(1,0.),(0,.8),(0,.55)]); st=[None if q is None else q for q in st]
a,b=[],[]
for i,(y,l,r) in enumerate(RL):
    q=st[i*3:i*3+3]
    if q[0] is None: continue
    ql,qr=(q[0],q[2]) if q[0][0]<q[2][0] else (q[2],q[0]); a+=[ql,(ql+qr)/2,qr]; b+=[np.array([l+3,y-3])/.6,np.array([(l+r)/2,y])/.6,np.array([r-3,y+3])/.6]
a+=[st[-1],CJ["ring"][0]]; b+=[np.array([612,453])/.6,np.array([556,884])/.6]
clean=im; T,_=warp(a,b,(0,0,W,Hh)); ax=np.zeros((Hh,W),np.uint8); cv2.polylines(ax,[np.array(CJ["ring"]).astype(np.int32)],False,255,1); d=cv2.distanceTransform(255-ax,cv2.DIST_L2,5)
u=CJ["ring"][1]-CJ["ring"][0]; ll=np.linalg.norm(u); yy,xx=np.mgrid[0:Hh,0:W]; s=((xx-CJ["ring"][0][0])*u[0]+(yy-CJ["ring"][0][1])*u[1])/ll/ll
w=np.clip((s-.1)/.6,0,1)*np.clip((95-d)/20,0,1); w=w*w*(3-2*w); 
def fill(img,er):
    k=cv2.erode(cm,np.ones((3,3)),iterations=er); _,lab=cv2.distanceTransformWithLabels(255-k,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ys,xs=np.where(k>0); lut=np.zeros((lab.max()+1,3),np.uint8); lut[lab[ys,xs]]=img[ys,xs]; o=lut[lab]; o[k>0]=img[k>0]; return o
LL=cv2.cvtColor(C,cv2.COLOR_BGR2LAB).astype(np.float32); mk=(cv2.erode(cm,np.ones((3,3)),iterations=6)>0).astype(np.float32); den=cv2.GaussianBlur(mk,(0,0),34)+1e-3; lo=cv2.GaussianBlur(LL*mk[...,None],(0,0),34)/den[...,None]; mean=(LL*mk[...,None]).sum((0,1))/mk.sum(); sn=np.zeros(cm.shape,np.float32); cv2.ellipse(sn,(int(.60*760),int(1.62*760)),(150,190),-20,0,360,1,-1); sn=cv2.GaussianBlur(sn,(0,0),50)[...,None]; LL-=(lo-mean)*(np.array([.5,1.,1.])+sn*np.array([.3,0,0])); LL[...,0]=np.clip(LL[...,0]+6,0,250); LL[...,1:]=np.maximum(LL[...,1:],mean[1:]-4)
C=cv2.cvtColor(np.clip(LL,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
C2=fill(C,2); fy=np.clip((np.arange(Hh)/K-2-.38)/.3,0,1)[:,None,None]; C2=(C2*(1-fy)+cv2.GaussianBlur(C2,(0,0),26)*fy).astype(np.uint8); hot=np.clip(C2*(1-w[...,None])+fill(T,6)*w[...,None],0,255).astype(np.uint8)
g=cv2.cvtColor(C2,cv2.COLOR_BGR2GRAY).astype(np.float32); hp=np.clip(128+(g-cv2.GaussianBlur(g,(0,0),14))*2.2,0,255); em=cv2.GaussianBlur((cv2.erode(cm,np.ones((3,3)),iterations=16)>0).astype(np.float32),(0,0),6); hp=(128+(hp-128)*em).astype(np.uint8)
import os; O=os.environ.get("OUT","tex"); os.makedirs(O,exist_ok=True)
cut=slice(0,2560)   # 1520 x 2560
cv2.imwrite(O+"/skin.jpg",C2[cut],[1,90]); cv2.imwrite(O+"/hot.jpg",hot[cut],[1,90]); cv2.imwrite(O+"/bump.jpg",hp[cut],[1,85])
wd=im[0:440]; cv2.imwrite(O+"/wood.jpg",wd,[1,90])
# the glowing cracks and sparks round the finger
R=im[580:1330,680:1320].astype(np.float32); hotness=np.clip((R[...,2]-R[...,0]-75)/110,0,1); fm=np.zeros(im.shape[:2],np.uint8); poly=[(l,y) for y,l,r in RL]+[(r,y) for y,l,r in RL[::-1]]; cv2.fillPoly(fm,[np.array([(612,440)]+[(565,470)]+[p for p in poly][:0]+[(l,y) for y,l,r in RL]+[(500,860),(640,860)]+[(r,y) for y,l,r in RL[::-1]]+[(655,465)])/.6*1.0 if False else (np.array([(612,440),(565,470)]+[(l,y) for y,l,r in RL]+[(500,860),(640,860)]+[(r,y) for y,l,r in RL[::-1]]+[(655,465)])/.6).astype(np.int32)],255); fm=cv2.GaussianBlur(cv2.dilate(fm,np.ones((3,3)),iterations=9),(0,0),9)[580:1330,680:1320]
al=hotness*(1-fm/255.); al[430:,470:]=0; al[440:,:158]=0; al[590:,:]=0; al=np.where(al<.14,0,(al-.14)/.86); dec=np.dstack([R,al*255]).astype(np.uint8); cv2.imwrite(O+"/cracks.png",dec)
v=np.hstack([cv2.resize(C2[cut],(570,960)),cv2.resize(hot[cut],(570,960)),cv2.resize(cv2.cvtColor(hp[cut],8),(570,960))]); cv2.imwrite("tex_v.png",v); c2=(dec[...,:3]*(dec[...,3:]/255.)).astype(np.uint8); cv2.imwrite("cr_v.png",c2)

# ── 3. pack ──
for f,w,q in(("skin",1216,88),("hot",1216,88),("bump",1216,82)): i=cv2.imread(f"tex/{f}.jpg"); cv2.imwrite(f"tex2/{f}.jpg",cv2.resize(i,(w,int(w*i.shape[0]/i.shape[1])),interpolation=cv2.INTER_AREA),[1,q])
c=cv2.imread("tex/cracks.png",-1); cv2.imwrite("tex2/cracks.jpg",(c[...,:3]*(c[...,3:]/255.)).astype("uint8")[:600],[1,88])
w=cv2.imread("tex/wood.jpg"); w=cv2.resize(w,(1300,395),interpolation=cv2.INTER_AREA); w=w/255.; w=np.clip(w**.80*1.12,0,1); cv2.imwrite("tex2/wood.jpg",(np.vstack([w,w[::-1]])*255).astype("uint8"),[1,88])
import base64; S="tex2/"; o="// skin, glowing ring finger, creases, wood and cracks, taken from the user's own Gemini cover picture (make_skin.py)\nwindow.HAND3D_TEX={"
o+=",".join('%s:"data:image/jpeg;base64,%s"'%(k,base64.b64encode(open(S+k+".jpg","rb").read()).decode()) for k in("skin","hot","bump","wood","cracks"))+"};\n"
open(os.path.join(HERE, "hand3d_tex.js"),"w").write(o)
