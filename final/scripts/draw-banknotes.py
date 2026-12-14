"""Rebuild the original folded-paper illustration (Python standard library)."""
from math import sin, cos, pi
from pathlib import Path

parts = ['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 500"><defs>
<radialGradient id="bg"><stop stop-color="#314c34"/><stop offset="1" stop-color="#091810"/></radialGradient>
<linearGradient id="paper" x2=".85" y2=".45"><stop stop-color="#76947a"/><stop offset=".18" stop-color="#d7dfbd"/><stop offset=".32" stop-color="#adc6a2"/><stop offset=".50" stop-color="#678c74"/><stop offset=".67" stop-color="#8fae91"/><stop offset=".84" stop-color="#e4e9c9"/><stop offset="1" stop-color="#a6bf9e"/></linearGradient>
<pattern id="dots" patternUnits="userSpaceOnUse" width="12" height="12"><circle cx="2" cy="2" r=".7" fill="#b8d2a3" opacity=".25"/></pattern>
</defs><rect width="720" height="500" fill="url(#bg)"/><rect width="720" height="500" fill="url(#dots)"/>''']

def note(x,y,angle,scale,tilt,phase):
    a=angle*pi/180
    def point(u,v):
        xx=(u-.5)*368 + (v-.5)*40
        yy=(v-.5)*157*tilt + sin(u*2*pi+phase)*31 + (v-.5)*sin(u*2*pi+phase)*30
        return (x+scale*(xx*cos(a)-yy*sin(a)), y+scale*(xx*sin(a)+yy*cos(a)))
    def path(points,attrs):
        p=' '.join(f'{a:.1f},{b:.1f}' for a,b in (point(u,v) for u,v in points))
        parts.append(f'<path d="M{p}" {attrs}/>')
    def line(fn, attrs, n=80): path([fn(i/n) for i in range(n+1)],attrs)
    def border(k):return [(k+i*(1-2*k)/64,k) for i in range(65)]+[(1-k,1-k)]+[(1-k-i*(1-2*k)/64,1-k) for i in range(65)]+[(k,k)]
    def label(u,v,text,size,serif=False):
        p=point(u,v);q=point(u+.001,v);r=point(u,v+.001)
        args=[(q[0]-p[0])/.368,(q[1]-p[1])/.368,(r[0]-p[0])/.157,(r[1]-p[1])/.157,*p]
        tr=' '.join(f'{n:.3f}' for n in args)
        parts.append(f'<text transform="matrix({tr})" text-anchor="middle" font-size="{size}" font-family="{"Georgia,serif" if serif else "Arial,sans-serif"}" font-weight="bold" fill="#264b38">{text}</text>')
    path(border(0),'fill="url(#paper)" stroke="#d7dfb8" stroke-width="1.5"')
    for k in [.018,.036,.048,.055]:path(border(k),'fill="none" stroke="#355943" stroke-width=".65"')
    for i in range(40):
        line(lambda t:(.06+.88*t,.07+i*.021+sin(34*t+i*.18)*.012),'stroke="#416b52" opacity=".47" fill="none" stroke-width=".5"')
    for cx,cy,rx,ry in [(.49,.5,.235,.39),(.15,.61,.081,.20),(.84,.32,.075,.20)]:
        for j in range(12):
            def ring(t):
                theta=2*pi*t; radius=.71+.014*j+.11*cos(18*theta+j*.24)
                return cx+rx*radius*cos(theta),cy+ry*radius*sin(theta)
            line(ring,'stroke="#28583c" fill="none" stroke-width=".63"',290)
    label(.49,.68,'₹',75,True);label(.17,.29,'500',28,True);label(.82,.79,'500',24,True)
    label(.50,.132,'I N D E P E N D E N T   L E D G E R',6);label(.49,.908,'S P E C I M E N   •   0 1',6)

note(329,303,-17,.98,.73,.35)
note(371,263,-12,1.03,.93,1.1)
note(366,208,-23,1.06,1.02,2.05)
parts.append('</svg>')
out=Path(__file__).resolve().parents[1]/'css/images/cash-sculpture.svg'
out.parent.mkdir(exist_ok=True);out.write_text('\n'.join(parts))

# Separate transparent note for the individually animated foreground and background layers.
parts[:] = [parts[0].split('</defs>')[0].replace('0 0 720 500','-218 -125 436 250') + '</defs>']
note(0,0,0,1,.95,1.3)
out.with_name('flying-note.svg').write_text('\n'.join(parts + ['</svg>']))
