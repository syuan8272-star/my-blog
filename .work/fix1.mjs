import fs from "fs";const f=".work/t28ext.json";const j=JSON.parse(fs.readFileSync(f,"utf8"));
for(const k of Object.keys(j))if(k.includes("x27"))delete j[k];
const K="natural-born-heroes|The hero's journey|";
j[K+"e"]=" He draws a line from Hébert's Martinique rescue to Cretan villagers who sheltered Allied soldiers, showing ordinary people acting when others did not.";
j[K+"x"]=" Small acts of preparation and habit make bold acts possible, so heroism begins well before the moment of crisis and rests on a community that trains together.";
j["move|Sitting wastes human potential|e"]=" She cites studies linking long sitting to worse mood and health.";
j["move|Sitting wastes human potential|x"]=" Our bodies and brains were built for frequent movement, and without it we lose health and some of the pleasure that comes with it.";
fs.writeFileSync(f,JSON.stringify(j,null,1));
