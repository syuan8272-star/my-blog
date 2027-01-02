p='src/pages/index.astro'; s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,a
    s=s.replace(a,b)
r("k: 's' | 'b' | 'c' | 'p' | 'l';","k: 's' | 'b' | 'c' | 'p' | 'l' | 'h';")
r("l: 'Place' })","l: 'Place', h: 'How it works' })")
r("      : it.k === 'l'\n","      : it.k === 'l' || it.k === 'h'\n")
r("[it.k === 'l' ? { h: it.short, t: it.desc, cover: true }","[it.k === 'h' ? { h: it.short, t: '', cover: true } : it.k === 'l' ? { h: it.short, t: it.desc, cover: true }")
r("${it.k === 'b' || it.k === 's' ? '' : `<p>","${it.k === 'b' || it.k === 's' || it.k === 'h' ? '' : `<p>")
r("it.k === 'l' ? ' pl' : ","it.k === 'l' || it.k === 'h' ? ' pl' : ")
r(".catch(() => [])]).then(([sr, br, cr, pr, lr])",".catch(() => []), fetch('/how.json').then((r) => r.json()).catch(() => [])]).then(([sr, br, cr, pr, lr, hr])") if False else None
open(p,'w').write(s)
