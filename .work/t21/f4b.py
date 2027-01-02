F={}
def a(s,t,**k):
    for key,v in k.items(): F[(s,t,key)]='+'+v
def f(s,t,**k):
    for key,v in k.items(): F[(s,t,key)]=v
a('black-hole-blues-ligo',"Two giant detectors",e=" Both sites are quiet places.")
a('physics-of-the-impossible-kaku',"Invisibility",e=" It worked for one frequency.")
a('the-pluto-files',"Pluto was always odd",e=" It has five known moons.")
a('the-pluto-files',"Public love for Pluto",e=" Some wrote poems.")
a('the-pluto-files',"Science and change",e=" Textbooks changed.")
a('moondust-andrew-smith',"After the Moon, what?",e=" He recovered later.")
a('moondust-andrew-smith',"Charlie Duke's turn",e=" He spoke about it often.")
a('moondust-andrew-smith',"Alan Bean, the painter",e=" He painted for decades afterward.")
a('the-beak-of-the-finch',"The 1977 drought",e=" Starvation did the sorting.")
f('the-beak-of-the-finch',"Selection reverses",p="When conditions changed, the favored beak size changed back too.")
a('the-invention-of-nature',"A forgotten genius",e=" Streets and species carried his name.",x=" Wulf argues that his holistic thinking deserves rediscovery, because it anticipates the ecology we now need.")
F[('the-beak-of-the-finch',"Evolution too slow to see?",'x')]="Darwin had assumed that change took ages. The Grants' study showed that, with enough careful observation, evolution could be measured in a few years, and sometimes in a single season."
