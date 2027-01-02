import json,glob
old=[json.loads(l) for l in open('../../../src/data/how/h14.jsonl')]
cards={}
for f in sorted(glob.glob('part*.txt')):
    cur=None
    for ln in open(f):
        ln=ln.strip()
        if not ln: continue
        if ln.startswith('@'): cur=int(ln[1:]); cards[cur]=[]
        else:
            t,x=ln.split(' | ',1); cards[cur].append({"t":t,"x":x})
with open('../r14.jsonl','w') as o:
    for i,d in enumerate(old):
        if i not in cards: break
        o.write(json.dumps({"slug":d['slug'],"name":d['name'],"thing":d['thing'],"wiki":d['wiki'],"slides":cards[i]},ensure_ascii=False)+"\n")
print(len(cards))
