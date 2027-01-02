def patch(p,R):
    s=open(p).read()
    for a,b in R:
        assert a in s,a[:40]; s=s.replace(a,b)
    open(p,'w').write(s)
