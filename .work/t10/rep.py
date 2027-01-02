import json,glob,subprocess
def patch(items):
    files={f:open(f).read().split('\n') for f in glob.glob('/Users/syuan8272/Desktop/my-blog/.work/t10/p*.js')}
    for it in items:
        t=it[0]; hit=[(f,i) for f,L in files.items() for i,l in enumerate(L) if l.startswith('["'+t+'",')]
        assert len(hit)==1,(t,len(hit)); f,i=hit[0]; end=files[f][i].rstrip(); tail=end[end.rindex('"')+1:]
        files[f][i]=json.dumps(list(it),ensure_ascii=False)[:-1]+tail
    for f,L in files.items(): open(f,'w').write('\n'.join(L))
    print(subprocess.run("bash /Users/syuan8272/Desktop/my-blog/.work/t10/chk.sh",shell=True,capture_output=True,text=True).stdout)
