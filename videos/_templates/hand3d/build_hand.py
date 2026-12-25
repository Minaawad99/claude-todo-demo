# MakeHuman base mesh (CC0) -> right hand + forearm, subdivided twice, with skin weights -> JSON for three.js
import json, numpy as np, collections, sys
V=[];VT=[];F=[];g=None
for l in open("base.obj"):
    p=l.split()
    if not p: continue
    if p[0]=="v": V.append([float(a) for a in p[1:4]])
    elif p[0]=="vt": VT.append([float(a) for a in p[1:3]])
    elif p[0]=="g": g=p[1]
    elif p[0]=="f" and g=="body": F.append([tuple(int(b)-1 for b in a.split("/")[:2]) for a in p[1:]])
V=np.array(V);sk=json.load(open("default.mhskel"));W=json.load(open("default_weights.mhw"))["weights"]
bones=["lowerarm01.R","lowerarm02.R","wrist.R"]+["metacarpal%d.R"%i for i in(1,2,3,4)]+["finger%d-%d.R"%(f,k) for f in(1,2,3,4,5) for k in(1,2,3)]
bones=[b for b in bones if b in sk["bones"]]
w=np.zeros((len(V),len(bones)))
for j,b in enumerate(bones):
    for i,x in W.get(b,[]): w[i,j]=x
tot=w.sum(1); keep=tot>.5
F=[f for f in F if all(keep[a[0]] for a in f)]
ids=sorted({a[0] for f in F for a in f}); m={v:i for i,v in enumerate(ids)}
P=V[ids]; Wt=w[ids]/w[ids].sum(1,keepdims=True); Q=[[m[a[0]] for a in f] for f in F]
def jp(name): return np.mean([V[i] for i in sk["joints"][name]],0)
J={b:dict(head=jp(sk["bones"][b]["head"]).tolist(),tail=jp(sk["bones"][b]["tail"]).tolist(),parent=sk["bones"][b]["parent"]) for b in bones}
def cc(P,A,Q):   # Catmull-Clark on positions and weights together
    X=np.hstack([P,A]);n=len(X);fp=np.array([X[f].mean(0) for f in Q]);E=collections.OrderedDict()
    for fi,f in enumerate(Q):
        for a,b in zip(f,f[1:]+f[:1]): E.setdefault((min(a,b),max(a,b)),[]).append(fi)
    ek=list(E);ei={e:i for i,e in enumerate(ek)};ep=np.array([(X[a]+X[b]+fp[E[(a,b)]].sum(0))/4 if len(E[(a,b)])==2 else (X[a]+X[b])/2 for a,b in ek])
    vf=collections.defaultdict(list);ve=collections.defaultdict(list)
    for fi,f in enumerate(Q):
        for a in f: vf[a].append(fi)
    for a,b in ek: ve[a].append((a,b));ve[b].append((a,b))
    NX=X.copy()
    for v in range(n):
        bd=[e for e in ve[v] if len(E[e])==1]
        if bd: NX[v]=X[v]*.75+sum((X[e[0]]+X[e[1]]-X[v]) for e in bd)*.125 if len(bd)==2 else X[v]; continue
        k=len(vf[v]); NX[v]=(fp[vf[v]].mean(0)+2*np.mean([(X[a]+X[b])/2 for a,b in ve[v]],0)+(k-3)*X[v])/k
    o=n;oe=n+len(ep) if False else n; EP=n; FP=n+len(ep)
    NQ=[]
    for fi,f in enumerate(Q):
        k=len(f)
        for i in range(k):
            a=f[i];b=f[(i+1)%k];z=f[i-1]; NQ.append([a,EP+ei[(min(a,b),max(a,b))],FP+fi,EP+ei[(min(a,z),max(a,z))]])
    Y=np.vstack([NX,ep,fp]);return Y[:,:3],Y[:,3:],NQ
print("bones",len(bones),"verts",len(P),"faces",len(Q))
for _ in range(2): P,Wt,Q=cc(P,Wt,Q)
print("subdivided",len(P),len(Q),"bbox",P.min(0),P.max(0))
top=np.argsort(-Wt,1)[:,:4];tw=np.take_along_axis(Wt,top,1);tw/=tw.sum(1,keepdims=True)
T=[t for q in Q for t in((q[0],q[1],q[2]),(q[0],q[2],q[3]))]
json.dump(dict(bones=bones,joints=J,pos=[round(float(a),4) for a in P.ravel()],wi=top.ravel().tolist(),ww=[round(float(a),3) for a in tw.ravel()],idx=[int(i) for t in T for i in t]),open("hand.json","w"),separators=(",",":"))
for b in bones: print(b,np.round(J[b]["head"],3),np.round(J[b]["tail"],3),J[b]["parent"])
