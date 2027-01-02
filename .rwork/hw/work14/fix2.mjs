import fs from 'node:fs';
const R=[
["Each one has a number.","Each one has a number."],
// atomic-clock#5
["The count then tells the time with no guesses.","The count then tells the time with no guesses, and it never gets tired."],
// dewey#5
["That is why novels are found under letters and not numbers.","That is why novels are found under letters and not numbers. If you know the writer, you can go straight to the right spot."],
// olympics#2
["often about seven years.","often about seven years. That is plenty of time to build and plan."],
// water#2
["Only small bits get through to the next step.","Only small bits get through to the next step, and the plant can clear the screens every day."],
// triage#3
["These few numbers show how stable a person is.","These few numbers show how stable a person is. They are quick to get, so the nurse does not take long."],
// coin#6
["Good ones are counted, bagged, and sent to banks.","Good ones are counted, bagged, and sent to banks. From there, they go out to stores and into your pocket."],
// postal 1
["Why do mail systems need it?","Why do mail systems need it when the street name is already there?"],
// lottery#5
["The prize is bigger if more numbers match.","The prize is bigger if more numbers match, and smaller prizes go to those who match a few."],
["'Fingerprint recognition',[","'Latent fingerprint',["],
// radar#2
["It is like shouting toward a wall and hearing the echo.","It is like shouting toward a wall and hearing the echo. The echo comes back a little later."],
// museum1
["How do they last so long without falling apart?","How do they last so long without falling apart or fading away?"],
// museum5
["They also write down everything they do, so the next person knows.","They also write down everything they do, so the next person knows exactly what was fixed."],
// ambulance5
["That saves time when seconds matter.","That saves time when seconds matter, because the right room and people are ready at the door."],
["'Weather forecasting',[","'Weather station',["],
];
for(const f of ['b1','b2','b3','b4','b5']){let s=fs.readFileSync(f+'.mjs','utf8');for(const [a,b] of R)s=s.split(a).join(b);fs.writeFileSync(f+'.mjs',s);}
// extra slides
const add=(f,slug,after,slide)=>{let s=fs.readFileSync(f+'.mjs','utf8');const i=s.indexOf("C('"+slug+"'");const j=s.indexOf("\n['Putting it all together'",i);s=s.slice(0,j)+"\n"+slide+","+s.slice(j);fs.writeFileSync(f+'.mjs',s);};
add('b4','power-grid',0,"['Backup and repairs','Storms can knock down wires. The grid is built as a web, so power can often take another path around the break. Crews in trucks with tall lifts fix the lines. Some places keep spare power plants ready.','power line repair crew']");
add('b4','atm',0,"['Keeping it safe','Cameras watch the machine, and the safe inside is locked. The screen turns off your number as you type it. The machine also stops if it runs low on bills. A worker fills the trays each week.','ATM safe cash cassette']");
add('b5','weather-forecast',0,"['Warnings in time','When the computer sees a storm coming, forecasters send out alerts by radio, phones, and sirens. A watch means a storm may come. A warning means it is happening or very close. People get time to prepare.','weather warning siren']");
