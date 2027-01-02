import sys
f=sys.argv[1]
s=open(f).read()
pairs=[l.split("=>",1) for l in open(sys.argv[2]).read().split("\n") if "=>" in l]
for a,b in pairs:
    assert a in s, a[:50]
    s=s.replace(a,b)
open(f,"w").write(s)
