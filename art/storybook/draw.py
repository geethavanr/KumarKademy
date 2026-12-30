#!/usr/bin/env python3
"""Grade 1 starter concepts, third pass: hand-painted anime look (flat colour, one crisp shadow, fine brown line)
and three different bodies: a many-tailed fox, a shell dragon and a forest deer. Run: python3 draw.py"""
import os, math, random
HERE=os.path.dirname(os.path.abspath(__file__))
INK='#3d2a26'
def mix(a,b,t): return '#'+''.join('%02x'%round(int(a[i:i+2],16)*(1-t)+int(b[i:i+2],16)*t) for i in (1,3,5))
def spline(P,closed):
    """Catmull-Rom control segments; a point written (x,y,1) is a sharp tip."""
    n=len(P); g=lambda i:P[i%n] if closed else P[max(0,min(n-1,i))]; out=[]
    for i in range(n if closed else n-1):
        p0,p1,p2,p3=g(i-1),g(i),g(i+1),g(i+2)
        a=p1[:2] if len(p1)>2 else (p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6)
        b=p2[:2] if len(p2)>2 else (p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)
        out.append((p1[:2],a,b,p2[:2]))
    return out
def smooth(P,closed=True):
    d=f'M{P[0][0]:.1f} {P[0][1]:.1f}'
    for _,a,b,e in spline(P,closed): d+=f'C{a[0]:.1f} {a[1]:.1f} {b[0]:.1f} {b[1]:.1f} {e[0]:.1f} {e[1]:.1f}'
    return d+('Z' if closed else '')
def walk(P,steps=14):
    pts=[]
    for p,a,b,e in spline(P,False):
        for k in range(steps):
            t=k/steps;u=1-t
            pts.append(tuple(u*u*u*p[i]+3*u*u*t*a[i]+3*u*t*t*b[i]+t*t*t*e[i] for i in (0,1)))
    pts.append(tuple(P[-1][:2]));return pts

class Art:
    def __init__(s,key): s.o=[];s.d=[];s.k=key;s.n=0
    def cel(s,pts,c,shade=(),light=(),marks=(),line=1.7,lc=None,sc=None):
        d=smooth(pts);s.n+=1;i=f'{s.k}{s.n}';s.d.append(f'<clipPath id="{i}"><path d="{d}"/></clipPath>')
        g=f'<path d="{d}" fill="{c}"/><g clip-path="url(#{i})">'
        g+=''.join(f'<path d="{smooth(q)}" fill="{col}"/>' for q,col in marks)
        g+=''.join(f'<path d="{smooth(q)}" fill="{sc or "#4a4a86"}" opacity=".24"/>' for q in shade)
        g+=''.join(f'<path d="{smooth(q)}" fill="#fff6d6" opacity=".38"/>' for q in light)
        g+='</g>'
        if line: g+=f'<path d="{d}" fill="none" stroke="{lc or mix(c,INK,.58)}" stroke-width="{line}" stroke-linejoin="round"/>'
        s.o.append(g)
    def line(s,pts,w=2,c=INK,op=1): s.o.append(f'<path d="{smooth(pts,False)}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" opacity="{op}"/>')
    def dot(s,x,y,rx,ry,c,op=1,rot=0): s.o.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx}" ry="{ry}" fill="{c}" opacity="{op}" transform="rotate({rot} {x:.1f} {y:.1f})"/>')
    def eye(s,x,y,r,iris,look=-.15,lid=0,flip=1,calm=False,tilt=0):
        if calm: lid,flip=.45,(1 if tilt>=0 else -1)
        ry=r*(1.16-.4*abs(lid));ic=mix(iris,'#2b1a14',.45)
        s.o.append(f'<ellipse cx="{x}" cy="{y}" rx="{r*.98}" ry="{ry}" fill="#fbf6e9" stroke="#4a332c" stroke-width="1.1"/>')
        s.dot(x+r*look,y+ry*.08,r*.7,ry*.82,ic);s.dot(x+r*look,y+ry*.1,r*.42,ry*.52,'#1f120e')
        s.dot(x+r*look-r*.26,y-ry*.3,r*.24,r*.24,'#fff');s.dot(x+r*look+r*.24,y+ry*.42,r*.1,r*.1,'#fff',.8)
        tl=r*.3*lid*flip
        s.line([(x-r-1.5,y-ry*.35-tl),(x,y-ry-1),(x+r+1.5,y-ry*.35+tl)],max(2.2,r*.2),'#3a2620')
    def shape(s,pts,c,shade=(),light=(),marks=(),line=True,lift=.22,drop=.2): s.cel(pts,c,shade=shade,light=light,marks=marks,line=1.7 if line else 0)
    def stroke(s,pts,w=3,c=INK,op=1): s.line(pts,w,c,op)
    def blossom(s,x,y,r,c='#fbd3dc'): s.flower(x,y,r,c)
    def glow(s,x,y,r,c,op=.8): s.dot(x,y,r*.7,r*.7,c,op*.3)
    def cheek(s,x,y,r=15): s.dot(x,y,r*.8,r*.45,'#e8685a',.42)
    def ribbon(s,spine,widths,c,belly=None,side=1,line=2.4,scale=None,bands=True):
        """a long body that tapers: dragon necks, tails and coils"""
        P=walk(spine);n=len(P)
        def w(t):
            x=t*(len(widths)-1);i=min(int(x),len(widths)-2);f=x-i;return widths[i]*(1-f)+widths[i+1]*f
        L=[];R=[];N=[]
        for i,p in enumerate(P):
            a,b=P[max(0,i-1)],P[min(n-1,i+1)];dx,dy=b[0]-a[0],b[1]-a[1];m=math.hypot(dx,dy) or 1;nx,ny=-dy/m,dx/m;h=w(i/(n-1))/2
            N.append((nx,ny,h));L.append((p[0]+nx*h,p[1]+ny*h));R.append((p[0]-nx*h,p[1]-ny*h))
        body='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in L+R[::-1])+'Z'
        s.n+=1;i=f'{s.k}{s.n}';s.d.append(f'<clipPath id="{i}"><path d="{body}"/></clipPath>')
        band=lambda a,b:'M'+'L'.join(f'{P[j][0]+N[j][0]*N[j][2]*a:.1f} {P[j][1]+N[j][1]*N[j][2]*a:.1f}' for j in range(n))+'L'+'L'.join(f'{P[j][0]+N[j][0]*N[j][2]*b:.1f} {P[j][1]+N[j][1]*N[j][2]*b:.1f}' for j in range(n-1,-1,-1))+'Z'
        g=f'<path d="{body}" fill="{c}" stroke="{mix(c,INK,.75)}" stroke-width="{line*2}" stroke-linejoin="round"/><path d="{body}" fill="{c}"/><g clip-path="url(#{i})">'
        g+=f'<path d="{band(side*.35,side*1.2)}" fill="#3a3a78" opacity=".2"/>'
        if belly:
            g+=f'<path d="{band(side*.28,side*1.2)}" fill="{belly}"/>'
            g+=''.join(f'<path d="M{P[j][0]+N[j][0]*N[j][2]*side*.28:.1f} {P[j][1]+N[j][1]*N[j][2]*side*.28:.1f}L{P[j][0]+N[j][0]*N[j][2]*side:.1f} {P[j][1]+N[j][1]*N[j][2]*side:.1f}" stroke="{mix(belly,INK,.3)}" stroke-width="1.5"/>' for j in range(3,n-3,5))
        if scale:
            for j in range(4,n-4,4):
                nx,ny,h=N[j];tx,ty=ny,-nx
                for k in ((-.62,-.18) if j%8 else (-.4,.04)):
                    x,y=P[j][0]+nx*h*k*side,P[j][1]+ny*h*k*side;r=h*.17
                    g+=f'<path d="M{x-nx*r:.1f} {y-ny*r:.1f}Q{x+tx*r*1.3:.1f} {y+ty*r*1.3:.1f} {x+nx*r:.1f} {y+ny*r:.1f}" fill="none" stroke="{scale}" stroke-width="1.4" stroke-linecap="round"/>'
        s.o.append(g+'</g>')
        return P,N
    def mane(s,P,N,c,side,a,b,step,h,sweep=.9):
        """locks of hair along one edge of a ribbon, streaming back"""
        for j in range(int(a*len(P)),int(b*len(P))-step,step):
            nx,ny,hw=N[j];nx*=side;ny*=side;tx,ty=P[min(len(P)-1,j+step)][0]-P[j][0],P[min(len(P)-1,j+step)][1]-P[j][1];m=math.hypot(tx,ty) or 1;tx,ty=tx/m,ty/m
            bx,by=P[j][0]+nx*hw*.8,P[j][1]+ny*hw*.8;L=h*(1 if (j//step)%2 else .76)*(.55+.45*min(1,hw/20))
            tip=(bx+nx*L+tx*L*sweep,by+ny*L+ty*L*sweep,1)
            s.cel([(bx-tx*9,by-ty*9),(bx+nx*L*.66+tx*L*.1,by+ny*L*.66+ty*L*.1),tip,(bx+nx*L*.2+tx*L*.72,by+ny*L*.2+ty*L*.72),(bx+tx*13,by+ty*13)],c,line=2)
    def feather(s,x,y,L,ang,c,w=.34,vein=True):
        a=math.radians(ang);ux,uy=math.cos(a),math.sin(a)
        p=lambda t,k:(x+ux*L*t-uy*L*k,y+uy*L*t+ux*L*k)
        s.cel([p(0,w*.3),p(.45,w*.55),p(.86,w*.4),p(1,0),p(.86,-w*.4),p(.45,-w*.55),p(0,-w*.3)],c,line=1.8)
        if vein: s.line([p(.08,0),p(.55,.02),p(.84,0)],1.3,mix(c,'#fff6d6',.6))
    def leaf(s,x,y,L,ang,c,w=.5):
        a=math.radians(ang);ux,uy=math.cos(a),math.sin(a)
        p=lambda t,k:(x+ux*L*t-uy*L*k,y+uy*L*t+ux*L*k)
        s.cel([p(0,0)+(1,),p(.34,w*.5),p(.72,w*.34),p(1,0)+(1,),p(.68,-w*.38),p(.3,-w*.5)],c,shade=[[p(0,0),p(.5,-w),p(1.1,-w*.4),p(1,0),p(.5,0)]],line=1.8)
        s.line([p(.08,0),p(.5,.03),p(.8,0)],1.2,mix(c,'#fff6d6',.55))
    def flower(s,x,y,r,c='#fbd3dc'):
        for k in range(5):
            a=math.radians(k*72-90);s.dot(x+math.cos(a)*r*.72,y+math.sin(a)*r*.72,r*.62,r*.62,c)
        s.dot(x,y,r*.4,r*.4,'#f2b63c')
    def svg(s,w):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-34 -60 500 500" width="{w}" height="{w}"><defs>{"".join(s.d)}</defs>'
                f'<filter id="{s.k}pt" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4" seed="7" result="n"/><feColorMatrix in="n" values="0 0 0 0 1  0 0 0 0 .96  0 0 0 0 .84  .3 0 0 0 -.12" result="w"/><feComposite in="w" in2="SourceAlpha" operator="in" result="wi"/>'
                f'<feOffset in="SourceAlpha" dx="4" dy="5" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="r"/><feFlood flood-color="#fff3cf" flood-opacity=".55"/><feComposite in2="r" operator="in" result="rim"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="rim"/></feMerge></filter>'
                f'<ellipse cx="212" cy="406" rx="130" ry="15" fill="#2f4030" opacity=".24"/><g filter="url(#{s.k}pt)">{"".join(s.o)}</g></svg>')

# ============ FIRE: a fox cub who becomes a mountain wolf ============
RUST,CREAM,SOCK,F1,F2,F3='#cf7440','#f4e8cc','#57393a','#d96a44','#eea850','#fbe39a'
def flame(a,pts,mid,core):
    a.cel(pts,F1,line=2.4,lc='#9c2f1f');a.cel(mid,F2,line=0);a.cel(core,F3,line=0)

def tail(a,spine,w,tip=True):
    """a plume: fox red, a band of amber, then a living flame at the end"""
    P,N=a.ribbon(spine,[10,w*.62,w,w*.84,w*.42],RUST,side=1)
    n=len(P)
    def lick(j,k):
        nx,ny,h=N[j];return (P[j][0]+nx*h*k,P[j][1]+ny*h*k)
    i=int(n*.66);e=P[-1];dx,dy=e[0]-P[-6][0],e[1]-P[-6][1];m=math.hypot(dx,dy) or 1;dx,dy=dx/m,dy/m
    end=(e[0]+dx*w*.55,e[1]+dy*w*.55,1)
    a.cel([lick(i,1.04)+(1,),lick(int(n*.84),1.15),end,lick(int(n*.88),-1.1),lick(i,-1.04)+(1,),lick(int(n*.76),-.2),lick(int(n*.7),.1)],F2,line=1.5,lc='#a8391f')
    a.cel([lick(int(n*.8),.5)+(1,),lick(int(n*.92),.4),(e[0]+dx*w*.3,e[1]+dy*w*.3,1),lick(int(n*.9),-.5),lick(int(n*.8),-.35)+(1,)],F3,line=0)

def fox_head(a,x,y,k,iris,lid,crest):
    """a fine-boned fox head in three-quarter view, facing left"""
    p=lambda u,v:(x+u*k,y+v*k)
    q=lambda l:[p(*v[:2])+tuple(v[2:]) for v in l]
    a.cel(q([(8,-34),(34,-82),(72,-104,1),(64,-58),(42,-18)]),'#a44424',marks=[(q([(50,-110),(84,-110),(72,-74),(46,-78)]),SOCK)])
    a.cel(q([(-20,-44),(10,-40),(36,-18),(42,8),(66,20,1),(42,28),(52,48,1),(22,42),(-4,46),(-30,40),(-52,38),(-76,34),(-88,24),(-80,14),(-56,10),(-38,-8),(-34,-30)]),RUST,
          shade=[q([(14,-12),(72,10),(48,56),(10,50)])],light=[q([(-26,-28),(2,-36),(-4,-22),(-24,-14)])],
          marks=[(q([(-92,20),(-58,18),(-32,20),(-14,6),(2,22),(30,26),(58,48),(4,56),(-60,44)]),CREAM)])
    a.cel(q([(-34,-32),(-42,-78),(-34,-110,1),(-6,-78),(6,-40)]),RUST,marks=[(q([(-52,-120),(-12,-120),(-16,-84),(-44,-80)]),SOCK)])
    a.cel(q([(-28,-40),(-32,-70),(-30,-90),(-14,-68),(-6,-42)]),CREAM,line=1.6)
    a.cel(q([(-90,19),(-82,13),(-73,17),(-77,27),(-86,27)]),'#2c1a19',line=1)
    a.line(q([(-80,31),(-62,37),(-40,36),(-28,28)]),2.4)
    a.eye(*p(-22,0),11*k,iris,look=-.25,lid=lid,flip=1)
    a.line(q([(-6,6),(10,2),(26,-8)]),3.6*k,F1)
    if crest:
        a.cel(q([(-20,-44),(-14,-72),(8,-86,1),(0,-66),(20,-64,1),(0,-50),(-6,-36)]),F2,line=1.8,lc='#9c2f1f');a.cel(q([(-14,-48),(-8,-62),(-2,-52),(-8,-42)]),F3,line=0)

def legs_fox(a,front,hind,c=RUST):
    for q,fx in front+hind:
        a.cel(q,c,marks=[([(fx-40,354),(fx+2,340),(fx+44,356),(fx+40,420),(fx-40,420)],SOCK)])
        for dx in (-8,1): a.line([(fx+dx-2,400),(fx+dx+1,391)],1.6,'#241312')

def infernowolf(a):
    # nine plumes open like a festival fan behind a tall, calm fox
    base=(268,300)
    for i,(mx,my,ex,ey,w) in enumerate(((236,190,116,70,42),(258,160,176,8,44),(292,152,258,-28,46),(330,160,340,-24,48),(362,196,410,28,48),(382,232,430,108,46),(392,278,436,200,44),(382,330,426,300,40),(348,372,412,378,36))):
        tail(a,[base,(mx,my),((mx+ex)/2+(ey-my)*.16,(my+ey)/2),(ex,ey)],w)
    legs_fox(a,[([(178,276),(206,286),(204,340),(214,386),(224,400),(194,404),(188,380),(178,330)],205)],[([(286,282),(322,292),(326,334),(306,358),(322,390),(326,402),(298,404),(288,372),(288,334)],308)],'#a44424')
    a.cel([(142,214),(184,196),(232,238),(288,250),(326,280),(322,322),(286,330),(246,316),(204,338),(162,322),(138,272)],RUST,
          shade=[[(196,310),(270,292),(340,286),(324,344),(190,350)]],light=[[(214,240),(280,256),(312,276),(262,268)]])
    legs_fox(a,[([(142,268),(184,274),(178,322),(166,350),(166,386),(172,402),(138,406),(134,388),(140,348),(130,304)],154)],[([(270,262),(312,268),(330,302),(312,334),(284,352),(288,384),(292,402),(260,406),(256,386),(250,346),(266,318),(250,292)],270)])
    a.cel([(136,150),(168,160),(196,190),(214,222),(250,236,1),(216,246),(232,278,1),(196,266),(198,312,1),(170,284),(154,330,1),(140,292),(114,306,1),(116,262),(94,258,1),(114,232),(112,188)],CREAM,shade=[[(188,196),(254,240),(210,300),(168,306),(192,248)]])
    for q in ([(140,206),(146,244),(140,272)],[(170,212),(182,242),(180,262)]): a.line(q,1.8,'#c49a72')
    fox_head(a,138,132,1.02,'#d0871c',.6,True)
    for x,y,r in ((60,60,5),(36,230,4),(70,300,3),(206,-34,3.5)): a.dot(x,y,r*2.4,r*2.4,F2,.22);a.dot(x,y,r*.8,r,F3)

def blazehound(a):
    # half grown: three tails, long legs, one paw lifted
    base=(276,292)
    for mx,my,ex,ey,w in ((282,206,252,108,46),(350,212,372,116,50),(372,296,420,230,44)):
        tail(a,[base,(mx,my),((mx+ex)/2+(ey-my)*.18,(my+ey)/2),(ex,ey)],w)
    legs_fox(a,[([(188,298),(214,308),(196,334),(166,340),(148,362),(134,354),(152,322),(182,312)],142)],[([(280,300),(312,310),(318,346),(300,366),(314,392),(318,402),(292,404),(282,378),(280,344)],300)],'#a44424')
    a.cel([(152,250),(192,238),(238,264),(286,272),(316,298),(308,330),(272,336),(232,324),(196,340),(164,322),(148,292)],RUST,shade=[[(188,316),(264,300),(330,304),(310,350),(184,352)]])
    legs_fox(a,[([(156,296),(192,302),(188,340),(180,360),(182,388),(186,402),(156,406),(152,388),(154,352),(146,324)],170)],[([(264,290),(300,292),(316,320),(302,344),(278,360),(282,386),(286,402),(258,406),(252,386),(248,350),(260,328),(248,310)],264)])
    a.cel([(152,210),(182,216),(204,240),(232,256,1),(202,262),(214,292,1),(184,280),(180,318,1),(162,292),(140,312,1),(138,278),(114,276,1),(134,254),(132,228)],CREAM,shade=[[(188,234),(238,262),(196,310),(170,306),(188,270)]])
    fox_head(a,152,186,.94,'#c9801f',.3,True)
    for x,y in ((64,250),(48,290),(390,340)): a.dot(x,y,2.6,6,F2,1,60)

def emberpup(a):
    # a fluffy, clumsy cub in a loaf sit, all ears and fuzz, tail-flame curled round its feet
    flame(a,[(262,372),(318,366),(344,330),(334,290),(352,252,1),(372,296),(392,292,1),(388,322),(384,358),(348,392),(292,400)],
            [(280,376),(328,368),(358,332),(356,298),(372,314),(370,350),(340,378),(296,388)],[(302,378),(336,366),(356,344),(352,370),(322,384)])
    a.cel([(152,288),(206,268),(262,286),(288,324,1),(278,330),(296,356,1),(280,360),(282,388),(250,402),(160,402),(130,386),(134,362),(116,356,1),(134,330),(124,322,1)],RUST,
          shade=[[(246,296),(310,350),(280,410),(220,412),(250,360)]],marks=[([(168,296),(206,284),(246,298),(232,320),(244,330),(224,348),(232,362),(206,378),(184,358),(192,344),(172,332),(184,318)],CREAM)])
    for x in (150,214): a.cel([(x,388),(x+16,372),(x+38,374),(x+48,392),(x+40,404),(x+8,406)],SOCK);a.line([(x+17,404),(x+18,394)],1.6,'#2a1715');a.line([(x+30,404),(x+31,394)],1.6,'#2a1715')
    for pts,inn,tip in (([(138,196),(76,160),(48,100,1),(112,116),(176,162)],[(132,180),(92,152),(72,120),(114,134),(154,164)],[(30,80),(96,80),(96,130),(60,146)]),([(248,162),(300,112),(372,108,1),(346,166),(288,208)],[(266,164),(304,130),(346,126),(330,162),(288,190)],[(326,90),(390,90),(362,146),(328,128)])):
        a.cel(pts,RUST,marks=[(tip,SOCK)]);a.cel(inn,CREAM,line=1.6)
    a.cel([(212,150),(262,160),(296,196),(300,236),(330,250,1),(302,258),(318,278,1),(280,278),(248,302),(212,308),(174,300),(142,280),(104,282,1),(120,262),(90,254,1),(122,238),(126,198),(160,160)],RUST,
          shade=[[(272,176),(330,250),(284,296),(240,308),(266,240)]],light=[[(160,178),(204,160),(196,180),(162,200)]],
          marks=[([(100,258),(148,246),(180,256),(196,240),(212,208),(228,240),(244,258),(280,246),(330,262),(270,300),(212,316),(140,296)],CREAM)])
    a.eye(170,240,18,'#7a3f16',look=.05);a.eye(256,240,18,'#7a3f16',look=-.05)
    a.cel([(204,262),(213,258),(222,262),(217,270),(209,270)],'#2c1a19',line=1);a.line([(213,270),(210,278),(200,278)],2.2);a.line([(213,270),(216,278),(226,278)],2.2)
    for x in (150,276): a.dot(x,268,13,7,'#e8685a',.45)
    for p in ([(196,160),(204,136),(222,128)],[(212,162),(226,146),(242,148)],[(194,162),(186,146),(174,144)]): a.line(p,3.4,RUST)
    a.cel([(204,188),(214,170),(228,166,1),(220,180),(228,186,1),(216,196),(208,200)],F2,line=1.8,lc='#9c2f1f')

import classic
classic.install(globals())
from classic import tidalord,bubbleback,bubblet,grovekeeper,bloomtail,sproutle

LINES=[('fire','Fire line · one tail, three, nine',[('Emberpup',emberpup),('Blazehound',blazehound),('Infernowolf',infernowolf)],('#6ea8d8','#f6dcb0','#8fae6a','#5f8a48')),
       ('water','Water line · shell dragon',[('Bubblet',bubblet),('Bubbleback',bubbleback),('Tidalord',tidalord)],('#5fa3d6','#dcf0ee','#7fb39a','#4f8a66')),
       ('leaf','Leaf line · forest deer',[('Sproutle',sproutle),('Bloomtail',bloomtail),('Grovekeeper',grovekeeper)],('#77b2d6','#eef2cc','#85ac62','#4f7d44'))]
def creature(name,fn,w):
    a=Art(name.lower());fn(a);return a.svg(w)
def backdrop(i,c):
    top,low,far,near=c;R=random.Random(i+11)
    o=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 640" style="position:absolute;inset:0"><defs><linearGradient id="s{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"/><stop offset=".72" stop-color="{low}"/></linearGradient>'
    o+=f'<filter id="w{i}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="4" seed="{i+2}"/><feDisplacementMap in="SourceGraphic" scale="26"/></filter><filter id="h{i}"><feGaussianBlur stdDeviation="2.2"/></filter></defs><rect width="1200" height="640" fill="url(#s{i})"/>'
    # tall summer clouds: a shaded underside, then lit heads
    o+=f'<g filter="url(#w{i})">'
    for cx,cy,k in ((150,330,1.35),(620,360,.9),(1060,300,1.6)):
        lobes=[(cx+R.uniform(-150,150)*k,cy-R.uniform(0,150)*k*(1-abs(n-9)/14),R.uniform(34,66)*k) for n in range(18)]
        for x,y,r in lobes: o+=f'<circle cx="{x:.0f}" cy="{y+14:.0f}" r="{r:.0f}" fill="{mix("#ffffff",top,.3)}"/>'
        for x,y,r in lobes: o+=f'<circle cx="{x-6:.0f}" cy="{y-4:.0f}" r="{r*.82:.0f}" fill="#fffaf0"/>'
    o+='</g>'
    def clump(x,y,r,base,n):
        out=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r*.8:.0f}" fill="{mix(base,"#1c3a2a",.25)}"/>'
        for _ in range(n):
            a_=R.uniform(0,6.28);d=R.random()**.5*r;px,py=x+math.cos(a_)*d,y+math.sin(a_)*d*.8
            tone=max(-1,min(1,(x-px+y-py)/(r*1.4)))
            col=mix(base,'#f4f2a0',tone*.45) if tone>0 else mix(base,'#173526',-tone*.4)
            out+=f'<ellipse cx="{px:.0f}" cy="{py:.0f}" rx="{R.uniform(5,9):.1f}" ry="{R.uniform(3,6):.1f}" fill="{col}" transform="rotate({R.uniform(-50,50):.0f} {px:.0f} {py:.0f})"/>'
        return out
    o+=f'<path d="M-40 446Q220 366 470 432T930 404T1240 390V700H-40Z" fill="{mix(far,"#cfe6ee",.45)}" filter="url(#w{i})"/>'
    o+=''.join(clump(R.uniform(0,1200),R.uniform(446,478),R.uniform(24,50),mix(far,'#bcd9d0',.25),70) for _ in range(30))
    o+=clump(-10,400,95,near,520)+clump(64,452,62,near,260)+clump(1216,430,84,near,420)
    o+=f'<g filter="url(#w{i})"><path d="M-40 516Q300 474 620 510T1240 502V700H-40Z" fill="{mix(near,"#e8ec8c",.22)}"/><path d="M-40 576Q320 546 700 574T1240 564V700H-40Z" fill="{near}"/></g>'
    for _ in range(900):
        x,y=R.uniform(0,1200),R.uniform(512,646);h=R.uniform(7,20)*(y-440)/150
        o+=f'<path d="M{x:.0f} {y:.0f}q{R.uniform(-2,3):.1f} {-h*.6:.0f} {R.uniform(-7,9):.0f} {-h:.0f}" stroke="{mix(near,R.choice(["#f6f3a8","#f6f3a8","#14301c"]),R.uniform(.15,.5))}" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
    for _ in range(44):
        x,y=R.uniform(0,1200),R.uniform(536,634);col=R.choice(['#fffaf0','#fffaf0','#f7c9d4','#ffe27a'])
        for k in range(5): o+=f'<circle cx="{x+math.cos(k*1.26)*3.4:.1f}" cy="{y+math.sin(k*1.26)*2.6:.1f}" r="2.6" fill="{col}"/>'
        o+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="1.8" fill="#e8a23a"/>'
    return o+'</svg>'
def scene(i,title,mons,colours):
    cells=''.join(f'<figure style="margin:0;text-align:center">{creature(n,f,w)}<figcaption style="font:800 24px Nunito,Verdana,sans-serif;color:#fffdf2;text-shadow:0 2px 4px #0008">{n}</figcaption></figure>' for (n,f),w in zip(mons,(285,355,500)))
    return f'<section style="position:relative;width:1200px;height:640px;overflow:hidden">{backdrop(i,colours)}<h2 style="position:absolute;margin:18px 26px;font:900 28px Nunito,Verdana,sans-serif;color:#3b2a1c">Grade 1 · {title}</h2><div style="position:absolute;bottom:14px;left:0;right:0;display:flex;justify-content:center;align-items:flex-end;gap:14px">{cells}</div></section>'
for i,(key,title,mons,colours) in enumerate(LINES):
    for n,f in mons: open(os.path.join(HERE,n.lower()+'.svg'),'w').write(creature(n,f,460))
    open(os.path.join(HERE,key+'.html'),'w').write('<!doctype html><meta charset="utf-8"><body style="margin:0">'+scene(i,title,mons,colours))
