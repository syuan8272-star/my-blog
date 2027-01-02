import json
W="/Users/syuan8272/Desktop/my-blog/.work"
OLD=[json.loads(l) for l in open(W+"/bk-old/t-08.jsonl")]
def emit(items):
    ls=open(W+"/t-08.new.jsonl").read().splitlines(True)[:items[0][0]]
    open(W+"/t-08.new.jsonl","w").write("".join(ls)); n=items[0][0]
    with open(W+"/t-08.new.jsonl","a") as f:
        for idx,hook,desc,cs,tk in items:
            assert idx==n,(idx,n); n+=1
            o=OLD[idx]
            d={"slug":o["slug"],"short":o["short"],"author":o["author"],"hook":hook,"desc":desc,
               "concepts":[{"t":t,"p":p,"e":e,"x":x} for t,p,e,x in cs],"takeaways":tk}
            f.write(json.dumps(d,ensure_ascii=False)+"\n")
