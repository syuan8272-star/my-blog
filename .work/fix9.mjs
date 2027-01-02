import fs from "fs";const f=".work/t28ext.json";const j=JSON.parse(fs.readFileSync(f,"utf8"));
j["pandemic|John Snow and the pump|x"]=" It also showed cholera was not caused by bad air.";
const add={"the-diving-bell-and-the-butterfly|Small humanities|e":" Both mattered to him.","pandemic|Fear and blame|e":" Shah gives many such examples.","natural-causes|Living while dying|e":" Hope, to her, is for the living.","the-demon-under-the-microscope|Saving his daughter|e":" Bayer's own drug saved her.","extra-life|Seat belts and safety|e":" Bohlin was a former aircraft ejection-seat designer.","the-mosquito|The deadliest animal|e":" It is a figure he repeats.","the-mosquito|The ongoing war|e":" Climate change may widen its range.","the-premonition|Bush's pandemic plan|e":" Few took it seriously.","the-premonition|Why institutions failed|e":" Lewis finds this cautious culture at fault."};
for(const k in add)j[k]=(j[k]||"")+add[k];
fs.writeFileSync(f,JSON.stringify(j,null,1));
