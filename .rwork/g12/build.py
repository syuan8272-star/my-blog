import json,glob,sys
rows=[]
for f in sorted(glob.glob('/Users/syuan8272/Desktop/my-blog/.rwork/g12/p*.py')):
    ns={}; exec(open(f).read(),ns); rows+=ns['S']
out=[]
DROP={'mh370-2014','golden-state-killer-2018','zodiac-340-cipher-2020','lady-of-the-dunes-2022','anthrax-attacks-2001','alberto-nisman-2015','air-france-447-2011','endurance-found-2022','the-scream-theft-2004','green-vault-heist-2019','anna-politkovskaya-2006','daphne-caruana-galizia-2017','alexander-litvinenko-2006','natascha-kampusch-2006','lucie-blackman-2000','antwerp-diamond-heist-2003','somerton-man-2022','kim-jong-nam-2017','kyron-horman-2010'}
for t,slug,hook,desc,wiki,paras in rows:
    if slug in DROP: continue
    body="\n\n".join(paras); n=len(body.split())
    if n<246 or n>300: print("WORDS",slug,n)
    out.append(json.dumps(dict(title=t,slug="r12-"+slug,hook=hook,desc=desc,wiki=wiki,body=body),ensure_ascii=False))
open('/Users/syuan8272/Desktop/my-blog/.rwork/r12.jsonl','w').write("\n".join(out)+"\n")
print(len(out))
