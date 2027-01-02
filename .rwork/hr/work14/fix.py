import sys
def fix(fn,R):
    s=open(fn).read()
    for a,b in R:
        assert a in s,a[:40]
        s=s.replace(a,b)
    open(fn,'w').write(s)
