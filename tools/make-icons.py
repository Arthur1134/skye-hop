
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
import os
G=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'game')+'/'
os.makedirs(G+'icons',exist_ok=True)
F=G+'assets/fonts/LilitaOne-Regular.ttf'
def make(size):
    k=Image.open(G+'assets/img/bg1.jpg').convert('RGB')   # 720x1280 painted sky
    sq=k.crop((0,380,720,1100)).resize((size,size),Image.LANCZOS)
    im=sq.convert('RGBA')
    cl=Image.open(G+'assets/img/cloud-white.png').convert('RGBA'); cw=int(size*0.95); cl=cl.resize((cw,int(cw*cl.height/cl.width)),Image.LANCZOS)
    im.alpha_composite(cl,(int(size*0.0),int(size*0.80)))
    cl2=cl.resize((int(cw*0.6),int(cl.height*0.6))); im.alpha_composite(cl2,(int(size*0.55),int(size*0.62)))
    hero=Image.open(G+'assets/img/hero-jump.png').convert('RGBA'); hh=int(size*0.62); hero=hero.resize((int(hero.width*hh/hero.height),hh),Image.LANCZOS)
    im.alpha_composite(hero,(int(size*0.5-hero.width/2),int(size*0.30)))
    st=Image.open(G+'assets/img/cloud-spring.png') if False else None
    d=ImageDraw.Draw(im)
    def title(text,cy,fs,fill_top,fill_bot):
        f=ImageFont.truetype(F,int(fs))
        w=d.textlength(text,font=f)
        x=(size-w)/2
        # outline
        lay=Image.new('RGBA',im.size,(0,0,0,0)); ld=ImageDraw.Draw(lay)
        ld.text((x,cy+fs*0.05),text,font=f,fill=(5,42,99,255),stroke_width=int(fs*0.17),stroke_fill=(5,42,99,255))
        ld.text((x,cy),text,font=f,fill=(11,79,176,255),stroke_width=int(fs*0.12),stroke_fill=(11,79,176,255))
        im.alpha_composite(lay)
        # gradient fill via mask
        m=Image.new('L',im.size,0); ImageDraw.Draw(m).text((x,cy),text,font=f,fill=255)
        grad=Image.new('RGBA',im.size)
        gd=ImageDraw.Draw(grad)
        for yy in range(size):
            t=min(1,max(0,(yy-cy)/(fs*1.1)))
            c=tuple(int(a+(b-a)*t) for a,b in zip(fill_top,fill_bot))+(255,)
            gd.line([(0,yy),(size,yy)],fill=c)
        im.paste(grad,(0,0),m)
    title('SKYE HOP', size*0.04, size*0.20, (255,251,184),(255,140,0))
    return im.convert('RGB')
big=make(1024)
big.resize((512,512),Image.LANCZOS).save(G+'icons/icon-512.png',optimize=True)
for n,s in [('icon-192',192),('apple-touch-icon',180),('icon-32',32)]:
    big.resize((s,s),Image.LANCZOS).save(G+'icons/%s.png'%n,optimize=True)

print('ok')
