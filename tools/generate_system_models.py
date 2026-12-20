#!/usr/bin/env python3
"""Generate consistent editable sources and SVG previews from Phase 06 logical models."""
from pathlib import Path
from collections import defaultdict
import json, textwrap, subprocess, html
ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT/'docs/06-mo-hinh-he-thong'
OUT=BASE/'preview'
def read(name):return json.loads((BASE/'model'/name).read_text(encoding='utf-8'))
def write(path,s):path.parent.mkdir(parents=True,exist_ok=True);path.write_text(s.rstrip()+"\n",encoding='utf-8')
def lit(s):return json.dumps(s,ensure_ascii=False)
def wrap(text,n):return '\n'.join(textwrap.wrap(text,n,break_long_words=False,break_on_hyphens=False))
def esc(s):return html.escape(str(s))
def dot_render(lines,stem):
    txt='\n'.join(lines+['}'])
    out=subprocess.run(['dot','-Tsvg'],input=txt,text=True,capture_output=True,check=True).stdout
    write(OUT/(stem+'.svg'),out)
    return txt
def graph(title,direction='TB'):
    return ['digraph G {',f'graph [rankdir={direction}, bgcolor="white", labelloc=t, label={lit(title)}, fontname="DejaVu Sans", fontsize=17, fontcolor="#21384B", pad=.24, ranksep=.65, nodesep=.34, splines=polyline];',
            'node [fontname="DejaVu Sans", fontsize=11, color="#36566E", fontcolor="#21384B", penwidth=1.15, style=filled, fillcolor="#EAF1F7"];',
            'edge [fontname="DejaVu Sans", fontsize=10, color="#64748B", fontcolor="#334C61", arrowsize=.75];']
def stem(x):return x['id'].lower()
def ptitle(x):
    return ['@startuml','skinparam shadowing false','skinparam defaultFontName DejaVu Sans','skinparam defaultFontSize 13','skinparam ArrowColor #64748B','skinparam backgroundColor #FFFFFF','title',x['id']+' — '+x['title'],'end title']
def pclean(s):return s.replace(';',',').replace('\n','\\n')
def activity(x):
    p=ptitle(x)+['skinparam activity {','  BackgroundColor #EAF1F7','  BorderColor #36566E','}',f'|{x["flow"][0]["role"]}|','start']
    g=graph(x['id']+' — '+x['title'])
    count=0
    def new(label,attrs):
        nonlocal count
        count+=1;n=f'n{count}'
        g.append(f'{n} [label={lit(label)}, {attrs}];');return n
    def edge(f,t,l=''):
        g.append(f'{f} -> {t}'+(f' [label={lit(l)}]' if l else '')+';')
    start=new('','shape=circle, width=.16, fixedsize=true, fillcolor="#21384B"')
    def render(items,incoming):
        # incoming is list of (node, guard); branch joins use an explicit UML merge.
        for item in items:
            if not incoming: raise ValueError('Unreachable activity step '+x['id'])
            if 'action' in item:
                p.extend([f'|{item["role"]}|',':'+pclean(item['action'])+';'])
                n=new(item['role']+'\n'+wrap(item['action'],38),'shape=box, style="rounded,filled", margin=".15,.11"')
                for f,l in incoming:edge(f,n,l)
                incoming=[(n,'')]
            elif 'end' in item:
                p.extend(['|Hệ thống|',':Mốc: '+pclean(item['end'])+';','stop'])
                n=new(wrap(item['end'],32),'shape=box, style="rounded,filled", fillcolor="#F6F8FA"')
                for f,l in incoming:edge(f,n,l)
                final=new('','shape=doublecircle, width=.18, fixedsize=true, fillcolor="#21384B"')
                edge(n,final);incoming=[]
            else:
                p.append('if ('+pclean(item['decision'])+') then (Có)')
                n=new(wrap(item['decision'],23),'shape=diamond, fillcolor="#F8FAFC", margin=".06,.04"')
                for f,l in incoming:edge(f,n,l)
                yes=render(item['yes'],[(n,'[Có]')])
                p.append('else (Không)')
                no=render(item['no'],[(n,'[Không]')])
                p.append('endif')
                incoming=yes+no
                if len(incoming)>1:
                    merge=new('','shape=diamond, width=.2, height=.2, fixedsize=true, fillcolor="#F8FAFC"')
                    for f,l in incoming:edge(f,merge,l)
                    incoming=[(merge,'')]
        return incoming
    incoming=render(x['flow'],[(start,'')])
    if incoming:raise ValueError('Activity lacks final '+x['id'])
    p+=['@enduml']
    write(BASE/'activity'/(stem(x)+'.puml'),'\n'.join(p))
    dot_render(g,stem(x))
def state(x):
    p=ptitle(x)+['skinparam state {','  BackgroundColor #EAF1F7','  BorderColor #36566E','}']
    g=graph(x['id']+' — '+x['title'],'TB')
    g.append('start [label="", shape=circle, width=.16, fixedsize=true, fillcolor="#21384B"];')
    for s in x['states']:
        if s.get('kind')=='choice':
            p.append('state '+s['id']+' <<choice>>')
            g.append(s['id']+' [shape=diamond, fillcolor="#F8FAFC", label='+lit(s['title'])+'];')
        else:
            p.append('state "'+s['title']+'" as '+s['id'])
            g.append(s['id']+' [shape=box, style="rounded,filled", margin=".18,.12", label='+lit(wrap(s['title'],24))+'];')
    for t in x['transitions']:
        p.append(('[*]' if t['source']=='start' else t['source'])+' --> '+t['target'] + (' : '+pclean(t['label']) if t['label'] else ''))
        g.append(t['source']+' -> '+t['target']+' [label='+lit(wrap(t['label'],29))+'];')
    for s in x['terminal']:
        p.append(s+' --> [*]')
        g.append(f'final_{s} [label="", shape=doublecircle, width=.18, fixedsize=true, fillcolor="#21384B"];')
        g.append(f'{s} -> final_{s};')
    p.append('@enduml')
    write(BASE/'state'/(stem(x)+'.puml'),'\n'.join(p));dot_render(g,stem(x))
def sequence(x):
    # SVG layout: labels within span, dashed lifelines, alternate fragments with guard labels.
    parts=x['participants']; coords={p['id']:130+i*290 for i,p in enumerate(parts)}
    w=260+(len(parts)-1)*290
    y=150; body=[]; frames=[]; p=ptitle(x)
    types={'actor':'actor','boundary':'boundary','control':'control','database':'database'}
    for obj in parts:p.append(types[obj['kind']]+' "'+obj['label']+'" as '+obj['id'])
    def rect(x,y,w,h,fill='white',stroke='#A7B9C8',rx=0):
        return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}"/>'
    def txt(x,y,s,size=14,anchor='middle',weight='normal'):
        return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}" fill="#21384B">{esc(s)}</text>'
    def line(x1,y1,x2,y2,extra=''):
        return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#64748B" stroke-width="1.4" {extra}/>'
    def render(items,depth=0):
        nonlocal y
        for item in items:
            k=item['kind']
            if k=='message':
                f,t=coords[item['source']],coords[item['target']]
                lines=textwrap.wrap(item['label'],max(18,int((abs(t-f)-32)/7.4)),break_long_words=False,break_on_hyphens=False)
                for i,s in enumerate(lines):
                    xx=(f+t)/2; yy=y+15+i*17
                    body.append(rect(xx-4-3.8*len(s),yy-14,8+7.6*len(s),17,'white','none'))
                    body.append(txt(xx,yy,s))
                ary=y+20+len(lines)*17
                dash=' stroke-dasharray="6 4"' if item['style']=='return' else ''
                body.append(line(f,ary,t,ary,f'marker-end="url(#{"open" if dash else "arrow"})"{dash}'))
                y=ary+17
                p.append(item['source']+(' --> ' if dash else ' -> ')+item['target']+' : '+pclean(item['label']))
            elif k=='note':
                lines=textwrap.wrap(item['text'],90)
                h=25+len(lines)*18
                body.append(rect(70,y,w-140,h,'#F6F8FA','#94A8B9',4))
                for i,s in enumerate(lines):body.append(txt(w/2,y+22+i*18,s,13))
                y+=h+14;p.append('note over '+parts[0]['id']+', '+parts[-1]['id']+' : '+pclean(item['text']))
            else:
                top=y;left=15+depth*16;right=w-left
                # Add the frame after y measured; frame borders below labels and above lifelines.
                for j,b in enumerate(item['branches']):
                    guard=b['guard'];p.append(('alt ' if j==0 else 'else ')+pclean(guard))
                    if j:
                        frames.append(line(left,y,right,y,'stroke-dasharray="6 4"'))
                    label=('alt ' if j==0 else 'else ')+'['+guard+']'
                    body.append(rect(left+3,y+2,min(right-left-6,10+7.9*len(label)),25,'#F1F5F9','none'))
                    body.append(txt(left+10,y+20,label,13,'start','bold'))
                    y+=34;render(b['items'],depth+1);y+=8
                frames.append(rect(left,top,right-left,y-top,'none','#94A8B9'))
                y+=14;p.append('end')
    render(x['items'])
    p.append('@enduml')
    bottom=y+16;h=bottom+60
    ss=['<svg xmlns="http://www.w3.org/2000/svg" width="%s" height="%s" viewBox="0 0 %s %s" font-family="DejaVu Sans, sans-serif">'%(w,h,w,h),
        '<defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#64748B"/></marker><marker id="open" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8" stroke="#64748B" fill="none"/></marker></defs>',
        rect(0,0,w,h,'white','none'),txt(w/2,28,x['id']+' — '+x['title'],20,weight='bold'),
        txt(w/2,52,'Tương tác logic · TX = giao dịch dữ liệu nguyên tử',12)]
    for obj in parts:
        xx=coords[obj['id']]
        ss.append(rect(xx-112,72,224,58,'#EAF1F7','#36566E',4))
        role={'actor':'«actor»','control':'«control»','database':'«data store»','boundary':'«boundary»'}[obj['kind']]
        ss.append(txt(xx,92,role,11));ss.append(txt(xx,115,obj['label'],15,weight='bold'))
        ss.append(line(xx,130,xx,bottom,'stroke-dasharray="6 5"'))
    ss+=frames+body
    for obj in parts:ss.append(rect(coords[obj['id']]-5,bottom-5,10,10,'#EAF1F7','#36566E'))
    ss+=['</svg>']
    write(BASE/'sequence'/(stem(x)+'.puml'),'\n'.join(p));write(OUT/(stem(x)+'.svg'),'\n'.join(ss))
def erd(data):
    table={t['name']:t for t in data['tables']}
    core=['HO_SO','HOA_DON','DONG_HOA_DON','DON_VI_PHAN_BO','YEU_CAU','PHIEN_BAN_YC','DONG_TRA','GIU_QUYEN_TRA','DONG_THAY_THE','SAN_PHAM','GIU_TON','TON_KHO','PHE_DUYET','THU_TIEN','NGHIA_VU_HOAN','LAN_CHI','SU_KIEN_TIEN','DOI_CHIEU_HOAN']
    groups=[dict(id='00',title='Tổng quan quan hệ nghiệp vụ trọng tâm',names=core)]+[dict(id=g['id'],title=g['title'],names=[t['name'] for t in data['tables'] if t['group']==g['id']]) for g in data['groups']]
    for gr in groups:
        names=set(gr['names']); g=graph('ER-'+gr['id']+' — '+gr['title'],'LR')
        g.append('node [shape=plain];')
        for n in gr['names']:
            t=table[n];rows=[f'<TR><TD BGCOLOR="#D7E4EE" COLSPAN="2"><B>{n}</B><BR/><FONT POINT-SIZE="10">{esc(t["title"])}</FONT></TD></TR>']
            fields=[f for f in t['fields'] if f.get('pk') or f.get('fk') or f.get('uk')]
            fields+=[f for f in t['fields'] if f not in fields][:3]
            for f in fields:
                keys='/'.join(k.upper() for k in ['pk','fk','uk'] if f.get(k))
                tar=(' → '+f['fk'].split('.')[0] if f.get('fk') and f['fk'].split('.')[0] not in names else '')
                text=f['name']+('?' if f['nullable'] else '')+tar
                rows.append(f'<TR><TD ALIGN="LEFT"><FONT POINT-SIZE="9">{keys or " "}</FONT></TD><TD ALIGN="LEFT">{esc(text)}</TD></TR>')
            if len(t['fields'])>len(fields):
                rows.append(f'<TR><TD ALIGN="LEFT" COLSPAN="2"><FONT POINT-SIZE="9" COLOR="#64748B">+ {len(t["fields"])-len(fields)} trường (xem từ điển)</FONT></TD></TR>')
            g.append(n+' [label=<<TABLE BORDER="1" CELLBORDER="0" CELLSPACING="0" CELLPADDING="5" COLOR="#36566E" BGCOLOR="#FFFFFF">'+''.join(rows)+'</TABLE>>];')
        for n in gr['names']:
            for f in table[n]['fields']:
                if 'fk' not in f:continue
                target=f['fk'].split('.')[0]
                if target not in names:continue
                parent='0..1' if f['nullable'] else '1'
                child='0..1' if f.get('uk') or f.get('pk') else '0..*'
                g.append(f'{target} -> {n} [dir=none, label={lit(f["name"])}, taillabel={lit(parent)}, headlabel={lit(child)}, labeldistance=1.6, labelangle=25];')
        txt=dot_render(g,'er-'+gr['id']);write(BASE/'erd'/('er-'+gr['id']+'.dot'),txt)
def dictionary(data):
    for gr in data['groups']:
        lines=['# Data Dictionary — '+gr['title'],'','**Phiên bản 0.6 · Mô hình logic, không phải DDL.** Kiểu dữ liệu và quy ước ở [Thiết kế dữ liệu](../04-thiet-ke-du-lieu.md).','']
        for t in data['tables']:
            if t['group']!=gr['id']:continue
            lines += ['## '+t['name']+' — '+t['title'],'',t['purpose'],'','| Trường | Kiểu | Bắt buộc | Khóa / liên kết | Định nghĩa |','|---|---|---|---|---|']
            for f in t['fields']:
                key=', '.join(('PK' if k=='pk' else 'UK' if k=='uk' else 'FK → '+f['fk']) for k in ['pk','uk','fk'] if f.get(k)) or '—'
                lines.append('| '+f['name']+' | '+f['type']+' | '+('Không' if f['nullable'] else 'Có')+' | '+key+' | '+f['description']+' |')
            lines+=['']
        write(BASE/'dictionary'/('dd-'+gr['id']+'.md'),'\n'.join(lines))
def main():
    m=read('process-model.json');data=read('data-model.json')
    for x in m['activities']:activity(x)
    for x in m['sequences']:sequence(x)
    for x in m['states']:state(x)
    erd(data);dictionary(data)
    print('Generated',len(m['activities']),len(m['sequences']),len(m['states']),len(data['groups'])+1,'diagrams; dictionary',len(data['tables']),'entities')
if __name__=='__main__':main()
