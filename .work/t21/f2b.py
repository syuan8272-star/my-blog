F={}
def f(s,t,**k):
    for key,v in k.items(): F[(s,t,key)]=v
f('surely-you-are-joking-mr-feynman',"Experiments on ants",p="He tested small questions about the everyday world himself, with simple materials.")
f('hawking-brief-answers',"Is time travel possible?",p="He doubts that travel into the past is allowed, though travel to the future is open.")
f('alex-adventures-in-numberland',"Pi and its devotees",p="Pi inspires obsession, and some people compete to memorize its digits.",e="Bellos meets people who memorize thousands of digits of pi. Akira Haraguchi of Japan recited about 100,000 digits in 2006, which took more than sixteen hours, a feat Bellos uses to show the number's pull.")
f('alex-adventures-in-numberland',"The popularity of seven",p="People's choices of numbers are not random, and seven wins by a wide margin.")
f('alex-adventures-in-numberland',"Fibonacci and the spread of numerals",p="A medieval Italian book brought the numbers we use today to Europe.")
f('carrying-the-fire-apollo',"The anxiety of the plan",p="He knew the mission could leave him orbiting alone, and feared it.")
f('godel-escher-bach-braid',"Isomorphism and meaning",p="Meaning arises when the pieces of one structure map onto those of another.")
f('uncle-tungsten-sacks',"The Science Museum and the periodic table",p="The periodic table gave him a sense of order in the world of elements.")
f('uncle-tungsten-sacks',"The history of chemistry",p="He retraced the discoveries of the early chemists as a boy.")
f('lost-in-math-beauty',"String theory and the multiverse",p="Some ideas are so flexible that no experiment could ever disprove them.")
f('lost-in-math-beauty',"Conversations with leading physicists",p="Interviews show how respected experts defend, and sometimes doubt, beauty.")
