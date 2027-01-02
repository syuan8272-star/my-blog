f='t33-b12.mjs'; s=open(f).read()
R=[
("Facing death, he chose to talk about how to live.","Facing death, he chose to give a talk about how to live well."),
("Obstacles exist to show how much you really want something.","Obstacles exist to show how much you really want something, and to stop others."),
]
for a,b in R:
    assert a in s,a; s=s.replace(a,b)
open(f,'w').write(s)
