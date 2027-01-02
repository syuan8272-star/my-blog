F={}
def a(s,t,**k):
    for key,v in k.items(): F[(s,t,key)]='+'+v
def f(s,t,**k):
    for key,v in k.items(): F[(s,t,key)]=v
f('black-hole-blues-ligo',"Two giant detectors",e="The detectors in Hanford, Washington and Livingston, Louisiana have arms four kilometers long, each housing a vacuum tube. They can sense changes thousands of times smaller than a proton.")
f('rocket-men-apollo-8',"Three men and their families",e="Frank Borman, Jim Lovell and Bill Anders were backed by wives Susan Borman, Marilyn Lovell and Valerie Anders. The wives waited at home through the flight, knowing that the odds of a crash were not small.")
S='spaceman-massimino'
a(S,"A dream from a TV screen",x=" It also explains his willingness to endure so many setbacks.")
a(S,"Rejection after rejection",e=" Each rejection letter sent him back.")
a(S,"Hubble repairs",x=" Repairing Hubble in orbit meant working in bulky gloves, so even simple tasks took patience.")
a(S,"Columbia and loss",p=" for Massimino and his colleagues.")
S='the-man-who-loved-only-numbers'
a(S,"A life of two suitcases",e=" He often arrived without warning.")
a(S,"The Book",p=" of perfect proofs.",x=" He used the phrase as high praise, so the Book became a way to name what mathematicians admire most in an argument.")
a(S,"A language of his own",p=" and strange words.",e=" Women were 'bosses' too, and lecturing was 'preaching'.",x=" The vocabulary was a joke but also a signal of belonging, because only people who knew Erdos could understand it.")
a(S,"Amphetamines and a bet",e=" Friends feared for him.",x=" The month showed his discipline, but Erdos went back to them afterward and kept producing mathematics.")
a(S,"The Monty Hall problem",p=".")
a(S,"The Monty Hall puzzle",p=" and Erdos was fooled.",x=" It shows how even experts trust intuition too much, and why a simple simulation can settle an argument.")
a(S,"Childhood and loss",x=" The loss and closeness also help explain why he relied on others for daily tasks.")
S='physics-of-the-impossible-kaku'
f(S,"Invisibility",p="Metamaterials can bend light and other waves around an object, hiding it.",e="In 2006 David Smith's team at Duke University built a cloak that guided microwaves around an object, using a design based on John Pendry's theory. Kaku describes its promise and its limits.")
a(S,"Teleportation",p=" and not people.")
a(S,"Starships and antimatter",p=" for starships.",x=" Antimatter is also rare.")
a(S,"Time travel and wormholes",e=" The wormhole would need to stay open.")
a(S,"Perpetual motion and precognition",x=" Kaku is careful.")
S='the-pluto-files'
a(S,"The discovery of Pluto",p=" in 1930.")
f(S,"Pluto was always odd",p="Pluto never fit comfortably alongside the eight larger planets.",e="Its orbit is tilted about 17 degrees from the plane of the planets and is so stretched that it crosses inside Neptune's path. It is smaller than our Moon and is made of ice and rock.",x="Unlike the rocky inner planets or the gas giants, Pluto behaves more like a comet-like body. Tyson argues astronomers noticed this oddness decades before the vote, so the reclassification was long overdue.")
f(S,"The Kuiper belt",p="Discoveries beyond Neptune showed that Pluto is one of many icy bodies.",e="In 1992 David Jewitt and Jane Luu found the first Kuiper belt object beyond Pluto. Many more were found in the following years, including some of similar size, which showed that Pluto had neighbors.",x="Pluto turned out to be a large member of a swarm, not a loner. That discovery set the stage for reconsidering what counts as a planet, and led to the 2006 definition.")
f(S,"Eris and the 2006 vote",p="A larger body beyond Pluto forced astronomers to define 'planet.'",x="If Pluto were a planet, so would Eris and probably dozens more. The vote chose a clear definition over keeping a familiar number of nine, which upset many people but made the category consistent.")
f(S,"Public love for Pluto",p="People argued with real feeling about a distant ball of ice.",e="Tyson received many letters and even hate mail after the museum display. Schoolchildren wrote to say they were upset for Pluto, and some adults felt as if a friend had been demoted.",x="The attachment shows how science touches personal identity. Tyson uses the letters to show the human side of a technical decision, and to show that people care about the sky.")
f(S,"Science and change",p="Revising categories as knowledge grows is normal in science.",e="Tyson notes that Ceres, discovered in 1801, was counted as a planet for decades before it was reclassified as an asteroid. Changing the label did not change the object itself.",x="Science updates its names as it learns more. Tyson sees the Pluto debate as a healthy example of this process, even though it felt like a loss to many people.")
S='moondust-andrew-smith'
a(S,"A journalist's quest",e=" Several others talked at length.",x=" Smith saw that time was running out for them.")
f(S,"After the Moon, what?",p="Returning to ordinary life after the Moon was hard for the astronauts.",e="Buzz Aldrin, the second man on the Moon, struggled with depression and alcoholism after Apollo 11 and later wrote about his recovery. Others faced divorce and a sense of anticlimax.",x="After the biggest adventure of their lives, nothing seemed to compare. The book shows how great achievement can leave an emptiness, which each man filled in a different way.")
f(S,"Charlie Duke's turn",p="Faith and family became central for Duke after he walked on the Moon.",e="Charlie Duke of Apollo 16 walked on the Moon in 1972 and left a family photograph on the surface. He later struggled in his marriage, and in 1978 became a committed Christian.",x="He found meaning in faith and rebuilt his relationships. His story shows the Moon was not an end point in itself, and that the real changes came after he returned.")
f(S,"Alan Bean, the painter",p="One astronaut turned to painting to express what he saw on the Moon.",e="Alan Bean of Apollo 12 left NASA to paint. He painted scenes of the Moon in textured acrylics and sometimes mixed in bits of moon dust and pieces of his spacesuit patches.",x="Art let him communicate what photographs could not. Painting also kept him tied to his experience in a deeply personal way, and gave his later life a clear purpose.")
f(S,"Edgar Mitchell's mystical turn",p="The view from space changed one man's beliefs about mind and universe.",e="Edgar Mitchell of Apollo 14 described a sense of universal connectedness on the way home. In 1973 he founded the Institute of Noetic Sciences to study consciousness, and he tested ESP privately in flight.",x="His experiences led him to pursue subjects many scientists doubted. Smith presents him with sympathy while noting the skepticism, and shows how intense experiences can reshape a worldview.")
a(S,"Gene Cernan, the last man",e=" Cernan said he hoped others would follow.",x=" He felt the weight of being last.")
a(S,"The smell of the Moon",e=" They noticed it in the cabin.",x=" Such small facts make an unreachable world feel physical.")
S='the-immortal-life-of-henrietta-lacks'
a(S,"The woman behind the cells",e=" She had five children.",x=" Her story begins with her life, so readers see a person.")
a(S,"The first immortal human cells",x=" Her cells also proved easy to grow and ship, which helped them spread to laboratories around the world.")
f(S,"What HeLa made possible",p="HeLa cells supported major advances in medicine across many decades.",x="Because the cells were uniform and plentiful, researchers could compare results between labs. They became one of the most widely used cell lines in history, and are still used today.")
a(S,"Consent was not required then",e=" This was normal practice.")
a(S,"The family left behind",e=" They learned only years later.")
f(S,"Contamination and the cell line crisis",p="HeLa spread so well that it overran many other cell cultures.",e="In 1966 Stanley Gartler showed that many supposedly distinct human cell lines were in fact contaminated by HeLa. Years of research on those cells turned out to have been done on HeLa instead.",x="The contamination shows how a robust line could mislead scientists. It led labs to test the identity of their cells, and made the story of HeLa both a success and a warning.")
a(S,"Who owns your body's parts?",x=" The courts said no, though the question of fairness lingers for patients today.")
S='the-soul-of-an-octopus'
a(S,"Meeting Athena",e=" Staff described her as curious.",x=" Montgomery saw that Athena recognized her.")
a(S,"A body with no bones",e=" She watched it squeeze through an opening.",x=" This flexibility is also a defense, since an animal with no shell must be clever.")
a(S,"Intelligence in the arms",p=" in the octopus.",e=" Each arm can taste by touch.",x=" The arms seem to act almost like separate agents coordinated by the central brain.")
f(S,"Personality and favorites",p="Each octopus showed its own character, with likes and dislikes.",e="Athena and other octopuses, such as Octavia, seemed to have favorite people, and some octopuses squirted water at staff they disliked. Keepers said that every individual acted differently from the next.",x="Having preferences and moods suggests individual minds. Montgomery treats these behaviors as evidence of personality, which makes the animals more than curious machines.")
f(S,"Play and curiosity",p="Octopuses explore, solve puzzles and seem to play for the fun of it.",e="Aquarium staff gave octopuses jars and toys. Octopuses unscrewed lids to get food, and played with floating objects by blowing water at them, over and over, in ways that did not look like feeding.",x="Play is a sign of curiosity without an immediate reward. It suggests that octopuses are more than simple reflex machines, and have minds that look for things to do.")
a(S,"Short lives and the end",p=" of giant octopuses.",x=" The shortness of the life contrasts with such a capable brain.")
a(S,"Is there someone in there?",p=" in an octopus's mind.",x=" Montgomery argues that humility is the sensible response.")
S='the-beak-of-the-finch'
a(S,"Evolution too slow to see?",x=" ")
f(S,"Measuring every bird",e="Each year the Grants captured finches, measured beak depth and body size, recorded family relationships, and tracked who bred and who died. Over decades, the dataset covered thousands of birds on the island.",x="Complete data let them see which traits helped survival. Without it, small shifts would have been invisible, and the work shows how patient measurement can reveal slow processes.")
a(S,"The 1977 drought",e=" Many starved.",x=" The birds could not change within a lifetime, so the shift was due to who survived and bred.")
f(S,"Selection reverses",p="When conditions changed, the favored beak size changed too.",e="In 1983 a strong El Nino brought heavy rain and plenty of small seeds. Over the next years, birds with smaller beaks did better than large-beaked ones, and the average beak size shifted back.",x="Selection pushes in whatever direction the environment favors. It shows evolution is not a straight line to a goal, but a continuing response to changing conditions.")
a(S,"Tiny differences, big effects",e=" The measures came from many birds.",x=" This is why small, steady pressures matter.")
a(S,"Newcomers and hybrids",e=" Weiner describes these crossings.",x=" Such blending makes the picture of life more fluid.")
S='the-wizard-and-the-prophet'
a(S,"Two visions of the future",e=" Mann follows their careers.",x=" Their ideas still frame arguments about food and climate.")
f(S,"Borlaug's wheat",p="Borlaug bred high-yield wheat that helped feed millions of people.")
a(S,"Vogt's warning",e=" The islands made him alarmed.",x=" His message about limits became influential.")
a(S,"Why the prophecies failed, and did not",e=" Mann reports this.")
f(S,"Water",p="Water shows the limits of both the wizard and the prophet views.",x="The aquifer is a stock built up over thousands of years. It shows how technology can extend supply for a time, but cannot remove all limits, which is where wizards and prophets disagree.")
f(S,"A call for humility",p="Mann concludes that neither camp has the full answer to our problems.",x="He urges readers to avoid certainty, since the future depends on choices made with imperfect knowledge. Both optimism about invention and caution about limits have a place in solving problems.")
S='the-invention-of-nature'
a(S,"Nature as a web",e=" He published voluminously.",x=" He treated the planet as a living whole, with every part tied to others, and that view shaped later science.")
a(S,"Chimborazo and zones of life",x=" Humboldt's idea shaped modern ecology.")
f(S,"Humans change the climate",p="He was among the first to link deforestation to a changing climate.",e="In 1800 at Lake Valencia in Venezuela, Humboldt noticed that the water level was dropping and attributed it to forests cut down for farming. He warned that humans could disturb the climate and local rainfall.",x="He saw the evidence in the land and local weather. The warning came long before modern climate science, and it shows that careful observation can reveal human impact.")
f(S,"Influence on Darwin",p="Humboldt's writing inspired the young Charles Darwin to travel and observe.",e="Darwin carried Humboldt's Personal Narrative on the Beagle voyage that began in 1831, and he often reread it. He wrote that Humboldt's descriptions fired his zeal to add even the humblest contribution to science.",x="Humboldt showed that careful observation of nature on a global scale was possible. Darwin built on this approach, and on the sense of connected life, to craft his theory.")
a(S,"Thoreau, Muir and Marsh",x=" Their writing gave Humboldt's holistic view a wide public audience.")
f(S,"Art and science together",p="Humboldt believed beauty and data belonged together in describing nature.",e="He was a friend of Goethe and wrote Cosmos, published from 1845, which combined scientific detail with vivid prose. He argued that feeling for nature made people care about it, and so protect it.",x="Mixing poetry and science made his books popular with the general public. He thought emotion would motivate people to look after nature, and not only to understand it.")
f(S,"A forgotten genius",p="Humboldt was once world famous but later faded from public memory.")
