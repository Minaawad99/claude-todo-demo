import numpy as np, random
from PIL import Image, ImageFilter, ImageDraw
W,H=1449,2576
y,x=np.mgrid[0:H,0:W].astype(np.float32)
t=y/H
top=np.array([18,14,38]);mid=np.array([62,22,58]);bot=np.array([24,10,22])
c=np.where(t[...,None]<.55, top+(mid-top)*(t[...,None]/.55), mid+(bot-mid)*((t[...,None]-.55)/.45))
def glow(cx,cy,r,col,a):
    d=np.sqrt((x-cx)**2+(y-cy)**2)/r; g=np.exp(-d*d)*a
    return g[...,None]*np.array(col)
c=c+glow(W*.42,H*.58,W*.75,[255,150,60],.55)+glow(W*.74,H*.42,W*.42,[255,200,90],.6)+glow(W*.55,H*.35,W*.9,[120,60,170],.35)
# light rays from egg
ang=np.arctan2(y-H*.42,x-W*.74); d=np.sqrt((x-W*.74)**2+(y-H*.42)**2)
rays=(np.cos(ang*14)**8)*np.exp(-d/(W*.8))*.22
c=c+rays[...,None]*np.array([255,210,120])
img=Image.fromarray(np.clip(c,0,255).astype(np.uint8))
# bokeh
random.seed(7); bk=Image.new('RGBA',(W,H),(0,0,0,0)); dr=ImageDraw.Draw(bk)
for i in range(70):
    r=random.uniform(12,70); cx=random.uniform(0,W); cy=random.uniform(0,H)
    col=random.choice([(255,200,110),(255,160,90),(230,140,220),(255,230,170)])
    dr.ellipse([cx-r,cy-r,cx+r,cy+r],fill=col+(int(random.uniform(18,55)),))
bk=bk.filter(ImageFilter.GaussianBlur(6)); img=img.convert('RGBA'); img.alpha_composite(bk)
# sparkles
sp=Image.new('RGBA',(W,H),(0,0,0,0)); dr=ImageDraw.Draw(sp)
for i in range(260):
    r=random.uniform(1.5,4.5); cx=random.uniform(0,W); cy=random.uniform(0,H)
    dr.ellipse([cx-r,cy-r,cx+r,cy+r],fill=(255,235,190,int(random.uniform(90,230))))
img.alpha_composite(sp.filter(ImageFilter.GaussianBlur(1)))
cut=Image.open('eggs-gemini-cut.png')
# warm rim glow around figures
a=np.array(cut)[...,3].astype(np.float32)
rim=Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.GaussianBlur(40))
rl=Image.new('RGBA',(W,H),(255,190,100,0)); rl.putalpha(rim.point(lambda v:int(v*.55)))
img.alpha_composite(rl)
img.alpha_composite(cut)
# vignette
v=np.clip(1-((x/W-.5)**2*1.2+(y/H-.5)**2*.9),.45,1)
o=np.array(img.convert('RGB')).astype(np.float32)*v[...,None]
Image.fromarray(o.astype(np.uint8)).save('eggs-gemini-art.jpg',quality=92)

