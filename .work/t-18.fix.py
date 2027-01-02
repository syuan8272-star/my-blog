import sys,json
p,keep=sys.argv[1],int(sys.argv[2])
s=open(p).read()
for a,b in json.load(open('t-18.fix.json')):
    if a not in s: print("MISS",a[:50])
    s=s.replace(a,b)
open(p,'w').write(s)
L=open('t-18.new.jsonl').read().split('\n')[:keep]
open('t-18.new.jsonl','w').write('\n'.join(L)+'\n')
