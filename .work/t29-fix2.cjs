const fs=require('fs');let s=fs.readFileSync('t29-b1.cjs','utf8');
function r(a,b){if(!s.includes(a))throw new Error(a);s=s.replace(a,b);}
r("a Poplar mother who had borne twenty-four children, and the delivery of her twenty-fifth.","a Poplar mother expecting her twenty-fifth child, a pregnancy that alarmed the midwives.");
r("Sacks takes a field trip with a seaweed collector and a fern enthusiast, wandering islands he loved. On Pohnpei and Guam he mixes patient histories with botany, local legends and geology.","Sacks joins a fern-hunting expedition to Micronesia, and on Pohnpei, Pingelap and Guam he mixes patient histories with botany, local legends and geology, even snorkelling and examining ferns and cycads.");
r("Worth joined the Sisters of St John the Divine in Poplar, living at Nonnatus House with nuns and fellow nurse-midwives.","Worth lived with an Anglican order of nursing nuns in Poplar, at a convent she calls Nonnatus House, alongside fellow nurse-midwives.");
r("In the US, news shows sat advocates beside doctors as if the evidence were split.","Wakefield's own press conference at London's Royal Free Hospital urged single jabs instead of MMR, and papers amplified the alarm.");
r("He eventually left Johnson City for a fellowship","He eventually left Johnson City for the Iowa Writers' Workshop");
fs.writeFileSync('t29-b1.cjs',s);
