import fs from 'fs';
const mc=`What is the capital of Bolivia's neighbour Paraguay?|Asuncion|Montevideo|La Paz|Lima
What is the capital of Uruguay?|Montevideo|Asuncion|Santiago|Quito
What is the capital of Romania?|Bucharest|Sofia|Belgrade|Budapest
What is the capital of Bulgaria?|Sofia|Bucharest|Belgrade|Athens
What is the capital of Croatia?|Zagreb|Split|Belgrade|Ljubljana
What is the capital of Serbia?|Belgrade|Zagreb|Sofia|Skopje
What is the capital of Slovakia?|Bratislava|Prague|Budapest|Vienna
What is the capital of Lithuania?|Vilnius|Riga|Tallinn|Minsk
What is the capital of Latvia?|Riga|Vilnius|Tallinn|Helsinki
What is the capital of Estonia?|Tallinn|Riga|Vilnius|Helsinki
What is the capital of Luxembourg?|Luxembourg City|Brussels|Bern|Vaduz
What is the capital of Malta?|Valletta|Rabat|Tunis|Tripoli
What is the capital of Libya?|Tripoli|Tunis|Algiers|Cairo
What is the capital of Algeria?|Algiers|Oran|Tunis|Rabat
What is the capital of Tunisia?|Tunis|Tripoli|Algiers|Sfax
What is the capital of Uganda?|Kampala|Entebbe|Nairobi|Kigali
What is the capital of Zimbabwe?|Harare|Lusaka|Bulawayo|Maputo
What is the capital of Madagascar?|Antananarivo|Toamasina|Maputo|Nairobi
What is the capital of Laos?|Vientiane|Luang Prabang|Hanoi|Bangkok
What is the capital of Malaysia?|Kuala Lumpur|Penang|Singapore|Jakarta
What is the capital of Kazakhstan?|Astana|Almaty|Tashkent|Bishkek
What is the capital of Panama?|Panama City|Colon|San Jose|Managua
What is the capital of Costa Rica?|San Jose|Limon|Panama City|Managua
What is the capital of Lebanon?|Beirut|Tripoli|Damascus|Amman`.split('\n').map(l=>{const p=l.split('|');return {q:p[0],a:p.slice(1)}});
mc[0].q="What is the capital of Paraguay?";
const tf=[["The Yangtze is the longest river in Asia.",true],["The Ural Mountains are in Africa.",false],["Kyoto was once the capital of Japan.",true],["Lake Victoria is bordered by three countries.",true],["The Sahara is in South America.",false],["Mount Etna is a volcano in Sicily.",true],["The Caspian Sea is surrounded by land.",true]].map(([q,t])=>({q,tf:t}));
fs.appendFileSync('.rwork/tu/u01.jsonl',[...mc,...tf].map(o=>JSON.stringify(o)).join('\n')+'\n');
