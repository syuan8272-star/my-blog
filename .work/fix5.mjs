import fs from "fs";const f=".work/t28ext.json";const j=JSON.parse(fs.readFileSync(f,"utf8"));
j["strong-women-strong-bones|Calcium and vitamin D|e"]+=" Both are needed daily.";
j["strong-women-strong-bones|Balance and everyday strength|e"]+=" Hip and back muscles gained most.";
j["the-hacking-of-the-american-mind|Pleasure is not happiness|e"]=" It is his emblem of craving.";
fs.writeFileSync(f,JSON.stringify(j,null,1));
