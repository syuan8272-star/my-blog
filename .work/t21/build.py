import json,sys,glob,importlib.util
W='/Users/syuan8272/Desktop/my-blog/.work/'
old=[json.loads(l) for l in open(W+'bk-old/t-21.jsonl')]
D={}
for f in sorted(glob.glob(W+'t21/d*.py')):
    s=importlib.util.spec_from_file_location('m',f);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);D.update(m.D)
F={}
for f in sorted(glob.glob(W+'t21/f*.py')):
    sp=importlib.util.spec_from_file_location('m',f);m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m);F.update(m.F)
out=[];bad=[]
for o in old:
    s=o['slug']
    if s not in D: bad.append((s,'MISSING'));continue
    d=D[s]
    hook=d.get('hook',o['hook']);desc=d.get('desc',o['desc'])
    def G(t,k,b):
        v=F.get((s,t,k))
        if v is None: return b
        return b+v[1:] if v[0]=='+' else v
    cs=[dict(t=t,p=G(t,'p',p),e=G(t,'e',e),x=G(t,'x',x)) for t,p,e,x in d['c']]
    hook=F.get((s,'hook'),hook);desc=F.get((s,'desc'),desc)
    R={"Some wrote poems.":"Many came with drawings.","Friends feared for him.":"Graham was worried about his friend's habit.","Ships heard it too.":"It was described as the loudest sound in recorded history.","Employers sold radium as healthy.":"Radium was then marketed as a health tonic.","He spoke about it often.":"He later spoke about it publicly.","Susan Borman was given a plan for what to do if the men did not return.":"the families knew the odds."}
    for c in cs:
        for k in 'ex':
            for a_,b_ in R.items(): c[k]=c[k].replace(a_,b_)
    r=dict(slug=s,short=o['short'],author=o['author'],hook=hook,desc=desc,concepts=cs,takeaways=d['k'])
    def chk(n,v,a,b):
        if not a<=len(v)<=b: bad.append((s,n,len(v),a,b))
    chk('hook',hook,40,170);chk('desc',desc,150,430)
    if not 5<=len(cs)<=10: bad.append((s,'ncon',len(cs)))
    for c in cs:
        chk('t:'+c['t'][:15],c['t'],5,60);chk('p:'+c['t'][:15],c['p'],60,170);chk('e:'+c['t'][:15],c['e'],190,340);chk('x:'+c['t'][:15],c['x'],150,300)
        if len(c['p']+c['e']+c['x'])>700: bad.append((s,'sum:'+c['t'][:15],len(c['p']+c['e']+c['x'])))
    if not 3<=len(d['k'])<=6: bad.append((s,'nk'))
    for k in d['k']: chk('k',k,30,140)
    out.append(r)
print('\n'.join(map(str,bad)))
print(len(out),'built',len(bad),'issues')
if not bad and len(out)==50 and len(sys.argv)>1:
    open(W+'t-21.new.jsonl','w').write(''.join(json.dumps(r,ensure_ascii=False)+'\n' for r in out))
    print('written')
