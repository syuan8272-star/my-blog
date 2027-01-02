import json,re,glob,sys
src=[json.loads(l) for l in open('../../../src/data/how/h04.jsonl')]
S={}
for f in sorted(glob.glob('b*.txt')):
    cur=None
    for ln in open(f):
        ln=ln.rstrip('\n')
        if ln.startswith('@ '): cur=ln[2:].strip(); S[cur]=[]
        elif ln.startswith('# '): S[cur].append({'t':ln[2:].strip(),'x':''})
        elif ln.strip(): S[cur][-1]['x']=ln.strip()
bad=0
for d in src:
    s=S.get(d['slug'])
    if not s: continue
    for i,x in enumerate(s):
        w=len(x['x'].split()); sents=[z for z in re.split(r'(?<=[.!?])\s+',x['x']) if z]
        long=sum(len(z.split())>18 for z in sents)
        if not(45<=w<=95) or len(x['x'])>620 or any(len(z.split())>24 for z in sents) or long>0.15*len(sents):
            print('BAD',d['slug'],i+1,w,len(x['x']),[len(z.split()) for z in sents if len(z.split())>18])
if len(S)==50:
    with open('../r04.jsonl','w') as o:
        for d in src:
            o.write(json.dumps({'slug':d['slug'],'name':d['name'],'thing':d['thing'],'wiki':d['wiki'],'slides':S[d['slug']]},ensure_ascii=False)+'\n')
print(len(S),'cards')
