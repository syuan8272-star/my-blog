import json,sys
P=[l for l in open('.work/patches.txt',encoding='utf8').read().split('\n') if l.strip()]
f='.work/t-09.new.jsonl'
rows=[json.loads(l) for l in open(f,encoding='utf8')]
for l in P:
    slug,t,add=l.split('|',2)
    ok=False
    for r in rows:
        if r['slug']==slug:
            for c in r['concepts']:
                if c['t'].startswith(t):
                    k='x' if add.startswith('@x ') else 'e'; c[k]=c[k]+' '+(add[3:] if k=='x' else add); ok=True
    if not ok: print('NOMATCH',l[:50])
open(f,'w',encoding='utf8').write('\n'.join(json.dumps(r,ensure_ascii=False) for r in rows)+'\n')
