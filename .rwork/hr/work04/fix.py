import sys,glob
# usage: fix.py bN.txt < patch ; patch lines: "slug|n|new text"
f=sys.argv[1]; L=open(f).read().split('\n')
P={}
for ln in sys.stdin:
    if ln.strip():
        a,n,t=ln.rstrip('\n').split('|',2); P[(a,int(n))]=t
cur=None;n=0;out=[];i=0
while i<len(L):
    ln=L[i]
    if ln.startswith('@ '): cur=ln[2:].strip();n=0
    if ln.startswith('# '): n+=1
    out.append(ln)
    if ln.startswith('# ') and (cur,n) in P:
        out.append(P.pop((cur,n))); i+=1  # skip old text
    i+=1
assert not P,P
open(f,'w').write('\n'.join(out))
