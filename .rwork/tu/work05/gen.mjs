import fs from 'fs';
const mc = `Which film features a great white shark named Bruce|Finding Nemo|Jaws|Shark Tale|The Little Mermaid
Who directed the movie Jaws|Steven Spielberg|George Lucas|James Cameron|Ridley Scott
Which actor played Jack in Titanic|Leonardo DiCaprio|Brad Pitt|Johnny Depp|Tom Cruise
Which actress played Rose in Titanic|Kate Winslet|Cate Blanchett|Nicole Kidman|Emma Thompson
Which actor played Harry Potter in the films|Daniel Radcliffe|Rupert Grint|Tom Felton|Elijah Wood
Which school does Harry Potter attend|Hogwarts|Beauxbatons|Durmstrang|Ilvermorny
Who voiced Donkey in Shrek|Eddie Murphy|Mike Myers|Chris Rock|Jim Carrey
Who is the young hero lion in The Lion King|Simba|Mufasa|Scar|Nala
Who is Simba's evil uncle in The Lion King|Scar|Mufasa|Zazu|Timon
Which Disney film has the song Let It Go|Frozen|Tangled|Moana|Brave
Who is Luke Skywalker's father|Darth Vader|Obi Wan Kenobi|Yoda|Han Solo
Who directed the first Star Wars film in 1977|George Lucas|Steven Spielberg|Francis Ford Coppola|Ridley Scott
What is Han Solo's big furry co-pilot called|Chewbacca|Lando|Greedo|Boba Fett
What colour is Yoda|Green|Blue|Brown|Grey
Which actor played Indiana Jones|Harrison Ford|Tom Selleck|Kurt Russell|Mel Gibson
What animal is Indiana Jones famously afraid of|Snakes|Spiders|Rats|Bats
Who played Captain Jack Sparrow|Johnny Depp|Orlando Bloom|Geoffrey Rush|Brad Pitt
Which actor played Forrest Gump|Tom Hanks|Tom Cruise|Bill Murray|Kevin Costner
In Forrest Gump, life is like a what, according to his mama|Box of chocolates|Box of matches|Bag of sweets|Bowl of cherries
What is the name of Batman's butler|Alfred|Jeeves|Lurch|Carson
What is the name of Batman's home city|Gotham City|Metropolis|Star City|Central City
Which newspaper does Clark Kent work for|The Daily Planet|The Daily Bugle|Gotham Gazette|The Daily Star
What is Spider-Man's real first name|Peter|Bruce|Clark|Tony
Who directed Titanic|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson
Who directed the classic film Psycho|Alfred Hitchcock|Stanley Kubrick|Orson Welles|Billy Wilder
What is the name of the motel in Psycho|Bates Motel|Overlook Hotel|Hotel California|Grand Budapest
What is the name of Dorothy's dog in The Wizard of Oz|Toto|Fido|Benji|Lassie
What colour are Dorothy's slippers in the 1939 film|Ruby red|Silver|Gold|Blue
What colour is the road that Dorothy follows in Oz|Yellow|Red|Green|White
What does Dorothy's house land in Oz after|A tornado|A hurricane|An earthquake|A flood
Which US state does Dorothy come from|Kansas|Nebraska|Texas|Ohio
What does the Tin Man want from the Wizard|A heart|A brain|Courage|A home
What does the Scarecrow want from the Wizard|A brain|A heart|Courage|A home
Which film features the line Here's looking at you, kid|Casablanca|Gone with the Wind|Citizen Kane|Vertigo
Who is the heroine of Gone with the Wind|Scarlett O'Hara|Dorothy Gale|Holly Golightly|Maria von Trapp
Which Audrey Hepburn film is set outside a jewellery store|Breakfast at Tiffany's|Roman Holiday|Sabrina|My Fair Lady
Which country is The Sound of Music set in|Austria|Switzerland|Germany|Hungary
What job does Maria take with the von Trapp family|Governess|Cook|Teacher|Nurse
Who played Mary Poppins in the 1964 film|Julie Andrews|Audrey Hepburn|Doris Day|Judy Garland
What does Mary Poppins fly with|An umbrella|A broom|A carpet|A balloon
Which bear sings The Bare Necessities in The Jungle Book|Baloo|Bagheera|Shere Khan|Kaa
What is the boy called in The Jungle Book|Mowgli|Tarzan|Aladdin|Peter
What is Aladdin's pet monkey called|Abu|Iago|Rajah|Sebastian
Who voiced the Genie in Disney's Aladdin|Robin Williams|Jim Carrey|Eddie Murphy|Tim Allen
What is the clock called in Beauty and the Beast|Cogsworth|Lumiere|Mr Potts|Chip
What is Ariel's crab friend called in The Little Mermaid|Sebastian|Flounder|Scuttle|Triton
How many dwarfs are there in Snow White|Seven|Five|Six|Eight
What is Peter Pan's fairy friend called|Tinker Bell|Silvermist|Iridessa|Fawn
Who is Captain Hook's right hand man|Mr Smee|Mr Darling|Mr Bean|Mr Gibbs
What does Cinderella's coach turn from|A pumpkin|A melon|A turnip|An apple
What does Sleeping Beauty prick her finger on|A spinning wheel|A thimble|A rose thorn|A poisoned apple
What is the name of Pinocchio's cricket conscience|Jiminy Cricket|Jimmy Cricket|Sid|Flik
What can Dumbo the elephant do|Fly|Swim|Sing|Run fast
What kind of animal is Bambi|A deer|A rabbit|A fox|A skunk
Which was Disney's first full length animated film|Snow White|Pinocchio|Fantasia|Bambi
What is Mickey Mouse's girlfriend called|Minnie|Daisy|Clarabelle|Tinker Bell
What colour is Donald Duck's sailor suit|Blue|Red|Green|Yellow
What kind of animal is Goofy|A dog|A cow|A horse|A bear
Which town do the Simpsons live in|Springfield|Shelbyville|Quahog|Langley Falls
What is the name of the baby in the Simpson family|Maggie|Lisa|Bart|Marge
How many fingers do Simpsons characters have on each hand|Four|Three|Five|Six
What colour is the skin of the Simpsons characters|Yellow|Pink|Green|Orange
Who created The Simpsons|Matt Groening|Walt Disney|Seth MacFarlane|Jim Henson
Where does SpongeBob SquarePants live|A pineapple|A shoe|A rock|A barrel
Who is SpongeBob's best friend|Patrick Star|Squidward|Sandy Cheeks|Mr Krabs
Where does SpongeBob work|The Krusty Krab|The Chum Bucket|The Salty Spitoon|Goofy Goober
What kind of animal is Tom in Tom and Jerry|A cat|A dog|A mouse|A bird
Which company does Wile E. Coyote order gadgets from|Acme|Ajax|Zenith|Apex
What does Scooby Doo love to eat as a treat|Scooby Snacks|Dog biscuits|Cheese puffs|Pizza crusts
What type of vehicle is the Mystery Machine|A van|A bus|A truck|A station wagon
What is Fred Flintstone's wife called|Wilma|Betty|Pebbles|Bam Bam
Who first played Inspector Clouseau in 1963|Peter Sellers|David Niven|Michael Caine|Peter Ustinov
Who played James Bond in Dr. No|Sean Connery|Roger Moore|Pierce Brosnan|Timothy Dalton
What is James Bond's agent number|007|077|700|070
Which car does Bond drive in Goldfinger|Aston Martin|Jaguar|Bentley|Lotus
Which actor plays Rocky Balboa|Sylvester Stallone|Arnold Schwarzenegger|Bruce Willis|Dolph Lundgren
Rocky runs up the steps of a museum in which city|Philadelphia|New York|Boston|Chicago
Who says I'll be back in The Terminator|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis|Dolph Lundgren
Which actor played John McClane in Die Hard|Bruce Willis|Mel Gibson|Nicolas Cage|Kurt Russell
Which actor played Kevin in Home Alone|Macaulay Culkin|Haley Joel Osment|Jonathan Lipnicki|Daniel Radcliffe
Which city does the family fly to in Home Alone|Paris|London|Rome|Miami
What candy does Elliott use to lure E.T.|Reese's Pieces|M&Ms|Skittles|Smarties
What car is the time machine in Back to the Future|DeLorean|Ferrari|Mustang|Corvette
How fast must the car go to time travel in Back to the Future|88 mph|66 mph|100 mph|55 mph
Who played Marty McFly in Back to the Future|Michael J. Fox|Tom Cruise|Charlie Sheen|Matthew Broderick
Who ya gonna call when there is a ghost|Ghostbusters|Ghost Hunters|The Exorcist|Poltergeist
What is the slimy green ghost called in Ghostbusters|Slimer|Gozer|Zuul|Casper
What is trapped in amber to make the dinosaurs in Jurassic Park|A mosquito|A beetle|A spider|A fly
Who carries the One Ring to Mordor|Frodo Baggins|Bilbo Baggins|Gandalf|Aragorn
Who directed The Lord of the Rings films|Peter Jackson|Steven Spielberg|George Lucas|Ridley Scott
Who played Gandalf in the Lord of the Rings films|Ian McKellen|Patrick Stewart|Christopher Lee|Ian Holm
What does Gollum call the One Ring|My precious|My treasure|My darling|My sweetie
Which pill does Neo take in The Matrix|The red pill|The blue pill|The green pill|The white pill
Which actor plays Neo in The Matrix|Keanu Reeves|Brad Pitt|Tom Cruise|Will Smith
Who played Vito Corleone in the first Godfather film|Marlon Brando|Robert De Niro|Al Pacino|James Caan
What is Rosebud in Citizen Kane|A sled|A horse|A dog|A house
Which actor played Andy Dufresne in The Shawshank Redemption|Tim Robbins|Morgan Freeman|Kevin Spacey|Brad Pitt
Who played Hannibal Lecter in The Silence of the Lambs|Anthony Hopkins|Gary Oldman|Jack Nicholson|Ben Kingsley
Who played Maximus in the film Gladiator|Russell Crowe|Mel Gibson|Brad Pitt|Bruce Willis
Which country is Braveheart set in|Scotland|Ireland|Wales|England
What is Tom Cruise's call sign in Top Gun|Maverick|Iceman|Goose|Viper
Who played Sandy in the film Grease|Olivia Newton John|Stockard Channing|Jamie Lee Curtis|Goldie Hawn
Who played Johnny in Dirty Dancing|Patrick Swayze|Rob Lowe|Kevin Bacon|Tom Cruise
What is banned in the town in Footloose|Dancing|Singing|Cars|Rock radio
Who starred with Richard Gere in Pretty Woman|Julia Roberts|Meg Ryan|Sandra Bullock|Demi Moore
What do they say they need in Jaws|A bigger boat|A bigger gun|More bait|A helicopter
Which building does King Kong climb in the 1933 film|Empire State Building|Chrysler Building|Flatiron Building|Twin Towers
Which country does Godzilla come from|Japan|China|Korea|USA
What does Mike Wazowski have just one of|Eye|Horn|Arm|Leg
What number is Lightning McQueen in Cars|95|51|43|1
What lifts the house in the film Up|Balloons|Rockets|Kites|Parachutes
Which fish forgets things in Finding Nemo|Dory|Marlin|Gill|Bloat
What is Buzz Lightyear's famous catchphrase|To infinity and beyond|Let's roll|Hasta la vista|Up, up and away
What is the rat chef called in Ratatouille|Remy|Roddy|Ratty|Rizzo
What does WALL-E spend his days doing|Compacting rubbish|Washing dishes|Planting trees|Building cars
What is Scrat the squirrel always chasing in Ice Age|An acorn|A carrot|A banana|A pinecone
What colour are the Minions|Yellow|Blue|Green|Orange
What does Daniel do to cars in The Karate Kid|Waxes them|Paints them|Drives them|Washes them
Who played Mrs Doubtfire|Robin Williams|Dustin Hoffman|Eddie Murphy|Jim Carrey
Which comedian starred in The Mask and Ace Ventura|Jim Carrey|Adam Sandler|Mike Myers|Chevy Chase
Who plays Mr Bean|Rowan Atkinson|Hugh Laurie|Stephen Fry|Hugh Grant
What type of business does Basil Fawlty run|A hotel|A pub|A restaurant|A shop
How many wheels does Del Boy's van have|Three|Four|Two|Six
What colour is the TARDIS in Doctor Who|Blue|Red|Green|Black
On which street does Sherlock Holmes live|Baker Street|Bond Street|Oxford Street|Fleet Street
What is the coffee shop called in Friends|Central Perk|Cafe Nervosa|Monk's Cafe|The Max
What is the name of Ross's pet monkey in Friends|Marcel|Bubbles|Abu|George
Which Friends character is a chef|Monica|Rachel|Phoebe|Joey
What is the name of Phoebe's famous song in Friends|Smelly Cat|Hot Dog|Big Cat|Stinky Dog
Which sitcom is famously a show about nothing|Seinfeld|Friends|Cheers|Frasier
In which city is the sitcom Cheers set|Boston|Chicago|Philadelphia|Seattle
In which city is the sitcom Frasier set|Seattle|Boston|Portland|Denver
In which war is M*A*S*H set|The Korean War|The Vietnam War|World War Two|The Gulf War
Who played Captain Kirk in the original Star Trek|William Shatner|Patrick Stewart|Leonard Nimoy|DeForest Kelley
Mr Spock is half human and half what|Vulcan|Klingon|Romulan|Martian
What is the starship called in the original Star Trek|USS Enterprise|USS Voyager|USS Defiant|USS Discovery
Who played Batman in the 1960s TV series|Adam West|Michael Keaton|George Clooney|Christian Bale
Who is the pig that loves Kermit|Miss Piggy|Peppa|Babe|Wilbur
What colour is Oscar the Grouch|Green|Red|Blue|Purple
What breed of dog is Lassie|Collie|Labrador|Beagle|Poodle
What type of car is Herbie|Volkswagen Beetle|Mini|Ford Model T|Fiat 500
What kind of animal is Gromit|A dog|A cat|A rabbit|A sheep
What colour is Thomas the Tank Engine|Blue|Red|Green|Yellow
Which Teletubby is green|Dipsy|Po|Tinky Winky|Laa Laa
What kind of animal is Eeyore|A donkey|A horse|A mule|A goat
What does Paddington Bear love to eat|Marmalade|Honey|Jam|Peanut butter
Who owns the chocolate factory in Charlie and the Chocolate Factory|Willy Wonka|Charlie Bucket|Augustus Gloop|Mike Teavee
Who played Willy Wonka in the 1971 film|Gene Wilder|Johnny Depp|Robin Williams|Dustin Hoffman
Which star famously dances in the rain in Singin' in the Rain|Gene Kelly|Fred Astaire|Frank Sinatra|Dean Martin
What is the Academy Award statuette nicknamed|Oscar|Emmy|Tony|Grammy
Which award is given for television|Emmy|Oscar|Tony|Grammy
In which city is the Hollywood sign|Los Angeles|San Francisco|Las Vegas|San Diego
Which Indian city is the home of Bollywood|Mumbai|Delhi|Chennai|Kolkata
In which country is the Cannes Film Festival held|France|Italy|Germany|Spain
How many Oscars did Titanic win|11|9|7|14
In which US state is the original Disneyland|California|Florida|Texas|Nevada
Who created the Muppets|Jim Henson|Walt Disney|Matt Groening|Dr Seuss
Who played Ripley in the film Alien|Sigourney Weaver|Jamie Lee Curtis|Demi Moore|Linda Hamilton
Which horror villain wears a hockey mask|Jason Voorhees|Michael Myers|Freddy Krueger|Leatherface
Which horror villain has a glove with razor blades|Freddy Krueger|Jason Voorhees|Michael Myers|Leatherface
What must you never do to Gremlins after midnight|Feed them|Wash them|Cuddle them|Film them
What does the boy say he sees in The Sixth Sense|Dead people|Aliens|Monsters|Angels
On which continent is The Lion King set|Africa|Asia|South America|Australia
Which Disney heroine dresses as a man to join the army|Mulan|Pocahontas|Jasmine|Merida
What is the volleyball called in Cast Away|Wilson|Spalding|Rawlings|Penn
What does Jack shout from the front of the ship in Titanic|I'm the king of the world|Land ahoy|I'm flying|Iceberg ahead
What is the computer called in 2001: A Space Odyssey|HAL 9000|Skynet|WOPR|KITT
Who sang the Titanic theme My Heart Will Go On|Celine Dion|Whitney Houston|Mariah Carey|Adele
What is Tom Cruise's character called in Mission: Impossible|Ethan Hunt|Jack Ryan|Jason Bourne|John McClane
What does Princess Fiona turn into at night|An ogre|A dragon|A frog|A donkey
What kind of animal is Puss in Boots|A cat|A fox|A dog|A rabbit
Which 1927 film is often called the first talkie|The Jazz Singer|Metropolis|Sunrise|Wings
Who sang the Titanic theme My Heart Will Go On|Celine Dion|Whitney Houston|Mariah Carey|Adele`.split('\n').map(l=>l.split('|'));
const tf = `Darth Vader says 'Luke, I am your father' word for word.|0
Captain Kirk says 'Beam me up, Scotty' word for word in Star Trek.|0
Humphrey Bogart says 'Play it again, Sam' in Casablanca.|0
The whole 1939 film The Wizard of Oz was shot in colour.|0
Dorothy's magic shoes are ruby red in the original book.|0
Lassie was always played by a female dog.|0
Simpsons characters have five fingers on each hand.|0
Gandalf was played by Sean Bean in the Lord of the Rings films.|0
Jaws was directed by James Cameron.|0
Nemo in Finding Nemo is a blue tang.|0
Shrek is a blue ogre.|0
The Oscar statuette is made of solid gold.|0
Kermit the Frog is blue.|0
Chewbacca is an Ewok.|0
Gotham City is where Superman lives.|0
Batman can fly.|0
Bambi is a film about a young rabbit.|0
Jack survives at the end of Titanic.|0
Dumbo is a baby giraffe.|0
The Jetsons live in the Stone Age.|0
Big Bird from Sesame Street is blue.|0
The sitcom Cheers is set in Chicago.|0
The Minions are blue.|0
Miss Piggy is a frog.|0
Yoda says he is 900 years old in Return of the Jedi.|1
Mr Spock has green blood.|1
Scooby Doo is a Great Dane.|1
SpongeBob SquarePants lives in a pineapple.|1
The film Casablanca is set in Morocco.|1
Sean Connery was the first actor to play James Bond in a cinema film.|1
Shaggy's real first name is Norville.|1
Chewbacca speaks fluent English.|0
Jerry is the cat in Tom and Jerry.|0
The film Titanic was directed by Steven Spielberg.|0
Buzz Lightyear in Toy Story is a cowboy.|0
Goofy is a dog.|1
Dory forgets things in Finding Nemo.|1
Bugs Bunny is a rabbit.|1
Titanic won the Oscar for Best Picture.|1
Tarzan was raised by apes.|1
Alfred Hitchcock made small cameo appearances in many of his own films.|1
Frodo Baggins comes from the Shire.|1
Pumbaa in The Lion King is a warthog.|1
Darth Vader is Luke Skywalker's father.|1
Fred Flintstone lives in Bedrock.|1
Lurch is the butler in The Addams Family.|1
Hakuna Matata means no worries.|1
Han Solo flies the Millennium Falcon.|1
Home Alone takes place around Christmas.|1
Boris Karloff played the monster in the 1931 film Frankenstein.|1
Monsters, Inc. was made by Pixar.|1
Mickey Mouse was created by Walt Disney and Ub Iwerks.|1
Walt Disney made a rabbit character called Oswald before Mickey Mouse.|1
Gromit from Wallace and Gromit never speaks.|1
Woody in Toy Story is a cowboy.|1
E.T.'s finger glows in the film E.T.|1
Scar is Simba's uncle.|1
Alice falls down a rabbit hole in Alice in Wonderland.|1
Dorothy's house is carried to Oz by a tornado.|1
The Hollywood sign originally read Hollywoodland.|1`.split('\n').map(l=>l.split('|'));
console.log(mc.length, tf.length, tf.filter(x=>x[1]==='0').length);
const seen=new Set();let mc2=mc.filter(x=>!seen.has(x[0])&&seen.add(x[0]));mc2=mc2.filter((_,i)=>Math.floor((i+1)*140/mc2.length)>Math.floor(i*140/mc2.length));console.log(mc2.length);
const out=[...mc2.map(([q,...a])=>({q:q.endsWith('?')?q:q+'?',a})), ...tf.map(([q,v])=>({q,tf:v==='1'}))];
fs.writeFileSync('.rwork/tu/u05.jsonl', out.map(o=>JSON.stringify(o)).join('\n')+'\n');
