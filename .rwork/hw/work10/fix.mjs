import fs from 'fs';
const R=[['"brainstem"','"brainstem anatomy diagram"'],['"adenosine"','"adenosine molecule structure"'],['"amygdala"','"amygdala brain location"'],['"hypothalamus"','"hypothalamus brain location"'],['"weightlifting"','"weightlifting barbell"'],['"osteoblast"','"osteoblast bone cells"'],['"melanocyte"','"melanocyte skin cell"'],['"otolith"','"otolith inner ear"'],
['The same alarm signal goes out to the hair muscles.','The same alarm signal goes out to the hair muscles, so the bumps rise even on a warm day.'],
['Your defense cells send out chemical alarm signals. The signals','Your defense cells send out chemical alarm signals. The signals'],
['Many germs grow best at normal body heat. A warmer body makes it harder for them to grow. The heat also helps your defense cells work faster.','Many germs grow best at normal body heat. A warmer body makes it harder for them to grow. The heat also helps your defense cells work faster, so the fight goes better.']];
for(const f of ['a.mjs','b.mjs']){let s=fs.readFileSync(f,'utf8');for(const[a,b]of R)s=s.split(a).join(b);fs.writeFileSync(f,s);}
