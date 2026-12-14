# Renders the «إيه الحكاية؟» cover text style (brand/eh-elhekaya/cover-text-template.html) at 1080x1920 with PIL+raqm,
# When Playwright's Chromium isn't installed. Fonts: Lalezar and Noto Sans Arabic 800 TTFs from Google Fonts in /tmp/fonts.
# usage: python3 cover_pil.py <art.jpg> <out.png> <videos/<slug>/cover-text.json>
# matching the HTML's CSS at 2x. usage: python3 render_cover.py art.jpg out.png
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
LAL='/tmp/fonts/zrfl0HLVx-HwTP82UaA.ttf'; NOTO='/tmp/fonts/nwpxtLGrOAZMl5nJ_wfgRg3DrWFZWsnVBJ_sS6tlqHHFlhQ5l3sQWIHPqzCfSGuvuw.ttf'
S=2; W,H=540*S,960*S
WHITE=(255,255,255); YEL=(0xf2,0xc2,0x30); BG=(0x15,0x17,0x1d)
art, out = sys.argv[1], sys.argv[2]
cv=Image.new('RGBA',(W,H),BG+(255,))
im=Image.open(art).convert('RGB').resize((W,H),Image.LANCZOS)
cv.paste(im,(0,0))
def fade(top,h,stops):
    g=Image.new('RGBA',(W,h))
    px=g.load()
    for y in range(h):
        t=y/(h-1)
        for i in range(len(stops)-1):
            (p0,a0),(p1,a1)=stops[i],stops[i+1]
            if p0<=t<=p1: a=a0+(a1-a0)*(t-p0)/(p1-p0 or 1); break
        for x in range(W): px[x,y]=BG+(int(round(a)),)
    cv.alpha_composite(g,(0,top))
fade(0,300*S,[(0,0xf2),(.70,0xe0),(.88,0x80),(1,0)])
fade(780*S,180*S,[(0,0),(.30,0xb0),(.55,0xf2),(1,0xff)])
def font(p,sz): return ImageFont.truetype(p,sz*S,layout_engine=ImageFont.Layout.RAQM)
def width(f,segs): return sum(f.getlength(t,direction='rtl') for t,_ in segs)
def baseline(f,top,lh=None):
    a,d=f.getmetrics()
    L=lh if lh else a+d
    return top+(L-(a+d))/2+a
def textline(segs,f,top,lh=None,left=20*S,right=520*S,shadow=True,x0=None):
    w=width(f,segs); by=baseline(f,top,lh)
    xr=(left+right)/2+w/2 if x0 is None else x0+w
    pos=[]; x=xr
    for t,c in segs:  # right to left
        sw=f.getlength(t,direction='rtl'); x-=sw; pos.append((x,t,c))
    if shadow:
        for dy,blur,alpha in ((4*S,14*S,0xaa),(3*S,0,0x88)):
            m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m)
            for x,t,c in pos: d.text((x,by+dy),t,font=f,fill=255,anchor='ls',direction='rtl')
            if blur: m=m.filter(ImageFilter.GaussianBlur(blur/2))
            m=m.point(lambda v:v*alpha//255)
            sh=Image.new('RGBA',(W,H),(0,0,0,0)); sh.putalpha(m); cv.alpha_composite(sh)
    d=ImageDraw.Draw(cv)
    for x,t,c in pos: d.text((x,by),t,font=f,fill=c,anchor='ls',direction='rtl')
    return w
def rrect(box,r,fill,outline=None,ow=0,shadow=None):
    if shadow:
        dy,blur,alpha=shadow; m=Image.new('L',(W,H),0)
        ImageDraw.Draw(m).rounded_rectangle((box[0],box[1]+dy,box[2],box[3]+dy),r,fill=alpha)
        m=m.filter(ImageFilter.GaussianBlur(blur/2)); sh=Image.new('RGBA',(W,H),(0,0,0,0)); sh.putalpha(m); cv.alpha_composite(sh)
    l=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(l).rounded_rectangle(box,r,fill=fill,outline=outline,width=ow); cv.alpha_composite(l)
C=__import__('json').load(open(sys.argv[3]))
for k in ('head','bottom'): C[k]=[(t,tuple(c)) for t,c in C[k]]
# pill: Noto 800 15px, padding 3/24/6, top 86, centered, border 1.5px
nf=font(NOTO,15); a,d=nf.getmetrics(); pw=nf.getlength(C['pill'],direction='rtl')
bw=pw+48*S+3*S; bh=a+d+9*S+3*S; px0=(W-bw)/2; py0=86*S
rrect((px0,py0,px0+bw,py0+bh),22*S,(0x1e,0x20,0x27,0xe6),outline=(255,255,255,0x2e),ow=int(1.5*S))
ImageDraw.Draw(cv).text((W/2,py0+1.5*S+3*S+a),C['pill'],font=nf,fill=WHITE,anchor='ms',direction='rtl')
hf=font(LAL,C['head_size']); textline(C['head'],hf,128*S,lh=C['head_size']*1.05*S)
textline([(C['sub'],YEL)],font(LAL,25),196*S)
for tg in C.get('tags',[]):
    tf=font(NOTO,19); a,d=tf.getmetrics(); tw=tf.getlength(tg['text'],direction='rtl')
    x0,y0=tg['left']*S,tg['top']*S; box=(x0,y0,x0+tw+28*S,y0+a+d+7*S)
    rrect(box,6*S,tuple(int(tg['bg'][i:i+2],16) for i in (1,3,5))+(255,),shadow=(3*S,10*S,77))
    ImageDraw.Draw(cv).text((x0+14*S,y0+2*S+a),tg['text'],font=tf,fill=WHITE,anchor='ls',direction='rtl')
textline(C['bottom'],font(LAL,40),838*S)
bf=font(LAL,26); a,d=bf.getmetrics(); box=(38*S,890*S,502*S,890*S+8*S+a+d+12*S)
rrect(box,16*S,(255,255,255,255),shadow=(6*S,18*S,0x77))
textline([(C['box'],(0x1b,0x1b,0x1f))],bf,898*S,shadow=False,left=38*S,right=502*S)
cv.convert('RGB').save(out)
print('ok',hf.getlength(''.join(t for t,_ in C['head']),direction='rtl')/S,'css px headline width')
