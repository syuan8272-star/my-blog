import fs from 'fs';
const mc = `What is the capital of Japan?|Tokyo|Kyoto|Osaka|Nagoya
What is the capital of New Zealand?|Wellington|Auckland|Christchurch|Dunedin
What is the capital of Egypt?|Cairo|Alexandria|Giza|Luxor
What is the capital of Kenya?|Nairobi|Mombasa|Kisumu|Nakuru
What is the capital of Nigeria?|Abuja|Lagos|Kano|Ibadan
In which city is South Africa's parliament?|Cape Town|Johannesburg|Durban|Port Elizabeth
What is the capital of Argentina?|Buenos Aires|Cordoba|Rosario|Mendoza
What is the capital of Peru?|Lima|Cusco|Arequipa|Quito
What is the capital of Chile?|Santiago|Valparaiso|Lima|Bogota
What is the capital of Colombia?|Bogota|Medellin|Cali|Caracas
What is the capital of Cuba?|Havana|Santiago de Cuba|Kingston|Nassau
What is the capital of Jamaica?|Kingston|Montego Bay|Port of Spain|Nassau
What is the capital of Greece?|Athens|Thessaloniki|Sparta|Corinth
What is the capital of Portugal?|Lisbon|Porto|Madrid|Faro
What is the capital of Austria?|Vienna|Salzburg|Graz|Innsbruck
What is the capital of Hungary?|Budapest|Prague|Vienna|Warsaw
What is the capital of Poland?|Warsaw|Krakow|Gdansk|Prague
What is the capital of the Czech Republic?|Prague|Brno|Bratislava|Budapest
What is the capital of Sweden?|Stockholm|Gothenburg|Oslo|Malmo
What is the capital of Norway?|Oslo|Bergen|Stockholm|Helsinki
What is the capital of Finland?|Helsinki|Tampere|Oslo|Turku
What is the capital of Denmark?|Copenhagen|Aarhus|Odense|Oslo
What is the capital of Ireland?|Dublin|Cork|Belfast|Galway
What is the capital of Scotland?|Edinburgh|Glasgow|Aberdeen|Dundee
What is the capital of Wales?|Cardiff|Swansea|Newport|Bangor
What is the capital of Russia?|Moscow|Saint Petersburg|Kyiv|Minsk
What is the capital of Ukraine?|Kyiv|Kharkiv|Odesa|Lviv
What is the capital of India?|New Delhi|Mumbai|Kolkata|Bangalore
What is the capital of Pakistan?|Islamabad|Karachi|Lahore|Peshawar
What is the capital of Thailand?|Bangkok|Phuket|Chiang Mai|Hanoi
What is the capital of Vietnam?|Hanoi|Ho Chi Minh City|Da Nang|Hue
What is the capital of the Philippines?|Manila|Cebu City|Davao|Jakarta
What is the capital of South Korea?|Seoul|Busan|Incheon|Pyongyang
What is the capital of Iran?|Tehran|Isfahan|Shiraz|Baghdad
What is the capital of Iraq?|Baghdad|Basra|Mosul|Tehran
What is the capital of Saudi Arabia?|Riyadh|Jeddah|Mecca|Medina
What is the capital of the UAE?|Abu Dhabi|Dubai|Sharjah|Doha
What is the capital of Qatar?|Doha|Dubai|Manama|Muscat
What is the capital of Jordan?|Amman|Petra|Aqaba|Damascus
What is the capital of Nepal?|Kathmandu|Pokhara|Lhasa|Thimphu
What is the capital of Bangladesh?|Dhaka|Chittagong|Karachi|Kolkata
What is the capital of Afghanistan?|Kabul|Kandahar|Herat|Tashkent
What is the capital of Ethiopia?|Addis Ababa|Nairobi|Asmara|Khartoum
What is the capital of Ghana?|Accra|Kumasi|Lagos|Dakar
What is the capital of Senegal?|Dakar|Bamako|Accra|Conakry
What is the capital of Tanzania?|Dodoma|Dar es Salaam|Zanzibar|Arusha
What is the capital of Belgium?|Brussels|Antwerp|Bruges|Ghent
What is the capital of Iceland?|Reykjavik|Akureyri|Oslo|Nuuk
What is the capital of Cambodia?|Phnom Penh|Siem Reap|Bangkok|Vientiane
What is the capital of Ecuador?|Quito|Guayaquil|Lima|Cuenca
What is the capital of Mexico?|Mexico City|Guadalajara|Cancun|Monterrey
Which city is nicknamed the Big Apple?|New York City|Chicago|Los Angeles|Boston
Which city is nicknamed the City of Light?|Paris|Lyon|Nice|Marseille
Which city is nicknamed the Windy City?|Chicago|Boston|Seattle|Denver
Which city is nicknamed the Eternal City?|Rome|Athens|Cairo|Istanbul
Which city hosts the famous Carnival parade in February?|Rio de Janeiro|Lima|Havana|Madrid
What is the biggest city in Australia?|Sydney|Melbourne|Brisbane|Perth
What is the biggest city in Canada?|Toronto|Montreal|Vancouver|Calgary
In which country is the city of Barcelona?|Spain|Italy|Portugal|France
In which country is the city of Marrakech?|Morocco|Egypt|Tunisia|Algeria
In which country is Timbuktu?|Mali|Niger|Chad|Sudan
In which country is the city of Mumbai?|India|Pakistan|Sri Lanka|Nepal
In which country is the city of Florence?|Italy|France|Spain|Greece
In which country is the city of Munich?|Germany|Austria|Switzerland|Poland
In which country is the city of Dubai?|UAE|Qatar|Oman|Kuwait
In which country is the city of Kyoto?|Japan|China|South Korea|Thailand
In which country is the city of Vancouver?|Canada|USA|Australia|New Zealand
In which US state is Las Vegas?|Nevada|Arizona|California|Utah
In which city is Hollywood?|Los Angeles|San Francisco|San Diego|Las Vegas
Which Italian city is famous for its canals?|Venice|Milan|Naples|Turin
Which Italian city is closest to Mount Vesuvius?|Naples|Rome|Venice|Milan
Which big river flows through Cairo?|Nile|Congo|Niger|Zambezi
Which river flows through London?|Thames|Severn|Mersey|Trent
Which river flows through Paris?|Seine|Loire|Rhone|Rhine
Which river flows through Rome?|Tiber|Po|Arno|Danube
Which river flows through Vienna and Budapest?|Danube|Rhine|Elbe|Volga
Which ancient river flows through Baghdad?|Tigris|Jordan|Nile|Indus
Which river carved the Grand Canyon?|Colorado|Columbia|Rio Grande|Missouri
Which river flows through New Orleans?|Mississippi|Hudson|Ohio|Colorado
What is the longest river in China?|Yangtze|Yellow River|Mekong|Pearl
Which river flows through Berlin?|Spree|Elbe|Rhine|Oder
Which river flows through the city of Varanasi?|Ganges|Indus|Brahmaputra|Yamuna
Which river forms much of the Texas and Mexico border?|Rio Grande|Colorado|Pecos|Red River
Which river flows through Prague?|Vltava|Elbe|Danube|Oder
Which river flows through Dublin?|Liffey|Shannon|Lee|Boyne
Which river flows through Florence?|Arno|Tiber|Po|Adige
Which river flows through Washington D.C.?|Potomac|Hudson|Delaware|Susquehanna
Which river flows past Manhattan in New York?|Hudson|Potomac|Charles|Delaware
What is the tallest mountain above sea level?|Mount Everest|K2|Denali|Mont Blanc
Which mountain is the second tallest in the world?|K2|Kangchenjunga|Lhotse|Makalu
Which is the highest mountain in South America?|Aconcagua|Chimborazo|Huascaran|Fitz Roy
Which mountains lie between France and Spain?|Pyrenees|Alps|Apennines|Carpathians
Which mountains separate Europe from Asia in Russia?|Urals|Alps|Pyrenees|Carpathians
Which mountain range is home to Mount Everest?|Himalayas|Andes|Alps|Rockies
In which US state is Mount Rushmore?|South Dakota|Wyoming|Montana|Colorado
How many presidents are carved on Mount Rushmore?|Four|Three|Five|Six
What kind of mountain is Mount Fuji?|Volcano|Fold mountain|Dome|Plateau
Mount Olympus, home of the Greek gods, is in which country?|Greece|Italy|Turkey|Cyprus
Which mountain range is Mont Blanc part of?|Alps|Andes|Rockies|Pyrenees
Which city was buried by Mount Vesuvius in 79 AD?|Pompeii|Athens|Carthage|Troy
Which desert covers much of North Africa?|Sahara|Gobi|Kalahari|Namib
In which country is the Eiffel Tower?|France|Belgium|Italy|Spain
In which city is the Eiffel Tower?|Paris|Lyon|Nice|Marseille
In which country is Stonehenge?|England|Ireland|Wales|Scotland
In which city is the Sydney Opera House?|Sydney|Melbourne|Perth|Brisbane
Which city is home to the Colosseum?|Rome|Athens|Milan|Naples
Christ the Redeemer statue looks over which city?|Rio de Janeiro|Lima|Sao Paulo|Buenos Aires
The Pyramids of Giza are near which capital city?|Cairo|Khartoum|Tripoli|Tunis
Angkor Wat is in which country?|Cambodia|Thailand|Vietnam|Laos
Petra, the rose red city, is in which country?|Jordan|Egypt|Syria|Lebanon
The Burj Khalifa is in which city?|Dubai|Abu Dhabi|Doha|Riyadh
The Acropolis overlooks which city?|Athens|Rome|Istanbul|Sparta
Gaudi's Sagrada Familia is in which city?|Barcelona|Madrid|Seville|Valencia
The Brandenburg Gate is in which city?|Berlin|Munich|Vienna|Hamburg
The Kremlin is in which city?|Moscow|Kyiv|Warsaw|Minsk
The Forbidden City is in which city?|Beijing|Shanghai|Tokyo|Hong Kong
The Golden Gate Bridge is in which city?|San Francisco|Los Angeles|Seattle|San Diego
Victoria Falls lies between Zambia and which country?|Zimbabwe|Kenya|Uganda|Malawi
Angel Falls, the tallest waterfall, is in which country?|Venezuela|Brazil|Peru|Colombia
The Great Barrier Reef is off which country?|Australia|Fiji|Indonesia|Philippines
Which museum in Paris holds the Mona Lisa?|Louvre|Orsay|Pompidou|Rodin
The Little Mermaid statue sits in which city?|Copenhagen|Oslo|Stockholm|Helsinki
The Alhambra palace is in which country?|Spain|Portugal|Morocco|Italy
Neuschwanstein, the fairytale castle, is in which country?|Germany|Austria|France|Switzerland
The Space Needle is in which US city?|Seattle|Portland|Denver|Boston
The Gateway Arch is in which US city?|St. Louis|Chicago|Dallas|Atlanta
The CN Tower is in which city?|Toronto|Montreal|Ottawa|Vancouver
The Petronas Towers are in which city?|Kuala Lumpur|Singapore|Bangkok|Jakarta
The Moai statues of Easter Island belong to which country?|Chile|Peru|Mexico|Fiji
The Galapagos Islands belong to which country?|Ecuador|Peru|Chile|Panama
Tower Bridge crosses which river?|Thames|Severn|Mersey|Avon
The Atomium is a landmark in which city?|Brussels|Amsterdam|Paris|Berlin
The Hermitage museum is in which city?|Saint Petersburg|Moscow|Kyiv|Minsk
Which country has more pyramids than Egypt?|Sudan|Mexico|Peru|Libya
Which country is shaped like a boot?|Italy|Spain|Greece|Portugal
Which country is named after the equator?|Ecuador|Kenya|Gabon|Uganda
Which sea lies between Europe and Africa?|Mediterranean|Baltic|Black Sea|Red Sea
Which strait separates Spain from Morocco?|Gibraltar|Bosphorus|Hormuz|Dover
Which canal joins the Mediterranean and the Red Sea?|Suez|Panama|Kiel|Erie
Which continent has the most countries?|Africa|Asia|Europe|South America
Which two countries share the longest land border?|Canada and USA|Russia and China|India and China|Brazil and Peru
Which mountain range runs down South America's west coast?|Andes|Rockies|Alps|Urals
What is the largest lake in Africa?|Lake Victoria|Lake Chad|Lake Tanganyika|Lake Malawi
Which country has the city of Lagos?|Nigeria|Ghana|Kenya|Senegal`.split('\n').map(l=>{const p=l.split('|');return {q:p[0],a:p.slice(1)}});
const F = `The Great Wall of China is visible from space with the naked eye.
Sydney is the capital of Australia.
Toronto is the capital of Canada.
Istanbul is the capital of Turkey.
Rio de Janeiro is the capital of Brazil.
Casablanca is the capital of Morocco.
New York City is the capital of the United States.
Greenland is bigger than Africa.
The Sahara is the largest desert in the world.
Zurich is the capital of Switzerland.
Lake Superior is in Europe.
Vatican City is in France.
The Statue of Liberty was a gift from Britain to America.
Big Ben is the name of the whole clock tower in London.
Machu Picchu is in Mexico.
The Amazon River is in Africa.
Antarctica has a capital city.
Australia is the largest continent in the world.
Mount Fuji is in China.
The Panama Canal connects the Atlantic and the Indian Ocean.
The Taj Mahal is in Delhi.
Mount Rushmore is in Wyoming.
Mount Kilimanjaro is in Kenya.
Mount Everest is in the Alps.
The Leaning Tower of Pisa is in Florence.
The Eiffel Tower is taller than the Burj Khalifa.
Mexico is the largest country in North America.
Africa is a single country.
The Danube is the longest river in the world.
Mecca is the capital of Saudi Arabia.`.split('\n').map(q=>({q,tf:false}));
const T = `Russia is the largest country in the world by area.
Vatican City is the smallest country in the world.
Istanbul lies in both Europe and Asia.
Canberra is the capital of Australia.
The Pacific is the largest ocean on Earth.
The shores of the Dead Sea are the lowest land on Earth.
Uluru is in Australia.
Lake Baikal is the deepest lake in the world.
Mauna Kea is taller than Mount Everest when measured from its base.
Denali is the tallest mountain in North America.
Greenland is a part of North America.
Bolivia and Paraguay have no coastline.
Mongolia has no coastline.
Switzerland has no coastline.
Niagara Falls lies on the border of Canada and the USA.
The Suez Canal is in Egypt.
Istanbul used to be called Constantinople.
Singapore is both a city and a country.
The Mekong River flows through Vietnam.
Wellington is further south than Sydney.
The Volga is the longest river in Europe.
The Ganges flows into the Bay of Bengal.
The Murray River is in Australia.
Lake Titicaca lies on the border of Peru and Bolivia.
The Brooklyn Bridge is in New York.
The Andes run along the west coast of South America.
Madagascar is an island.
The Sahara covers much of North Africa.
Hawaii is part of the USA.
The Rhine flows through Germany.`.split('\n').map(q=>({q,tf:true}));
console.log(mc.length,F.length,T.length);
fs.writeFileSync('.rwork/tu/u01.jsonl',[...mc,...F,...T].map(o=>JSON.stringify(o)).join('\n')+'\n');
