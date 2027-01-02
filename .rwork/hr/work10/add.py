import sys,re
f=sys.argv[1]; L=open(f).read().split('\n')
A={}
for blk in sys.stdin.read().strip().split('\n'):
    t,e=blk.split(' || ',1); A[t]=e
for i,l in enumerate(L):
    t=l.split(' | ')[0]
    if ' | ' in l and t in A: L[i]=l+' '+A[t]; A.pop(t)
assert not A, A
open(f,'w').write('\n'.join(L))
