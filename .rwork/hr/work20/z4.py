import json
z=json.load(open('z.json'))
z.update({
"h20-compound-bow#1":"An archer pulls back a string and lets go. The arrow whooshes across the field and thuds into the target a long way off. The arrow has no engine and no fuel, and nobody throws it by hand. Where does all of its speed come from?",
"h20-compound-bow#3":"When you let go, the limbs snap straight. They throw the string forward very fast, and the string pushes the arrow along. In a tiny fraction of a second, all the stored energy becomes arrow speed. It is like a slingshot, but much stronger, and the arrow flies straighter.",
"h20-compound-bow#4":"A compound bow has little wheels at the ends of its limbs, called cams. Cables are wrapped around them. As you pull, the cams turn. The pull is hard at first and gets easier at the end. So you can hold the bow at full draw without your arms shaking.",
"h20-parachute#4":"When the parachute opens, air rushes in and puffs it into a dome. The dome catches lots of air, like a big umbrella held upside down. The air cannot escape easily, so it pushes up hard on the cloth. That push holds you up, and thin strong lines spread it over your body.",
"h20-parachute#5":"The push of the air grows as you fall faster. At last it is as strong as your weight. Then you stop speeding up, and you fall at a steady, slow speed. It is like a seesaw that finally balances. With a parachute, that steady speed is about as slow as a brisk jog.",
"h20-scuba-tank#3":"Water has weight, and the deeper you go, the more water sits above you. It presses on your body from all sides, and on your chest too. To breathe in, you need air that pushes back as hard as the water around you does. Otherwise your chest would be squashed shut.",
"h20-scuba-tank#4":"A part called the regulator sits between the tank and your mouth. It lowers the air pressure, so it matches the water around you. When you breathe in, a little valve opens and lets air in. It is like a door that opens when you push. Each breath comes out easily.",
"h20-radar-gun#5":"The bigger the change, the faster the thing was going. A chip turns that change into miles or kilometers per hour and shows the number on the screen. This all happens in a fraction of a second, long before you can blink. The gun does not guess. It measures the squeeze.",
"h20-barcode-scanner#5":"The number itself does not hold the price. The register sends the number to a list that the store keeps. The list answers with the name and the price. So a store can change a price without changing any stripes. Only the list needs to be fixed, and every box is right at once.",
"h20-skateboard-ollie#5":"At the top, the skater levels the board with his feet. Then he bends his knees to land on all four wheels together. The bent knees soak up the landing like springs. If he lands flat with stiff legs, it hurts, and the board may skid. A good landing is quiet. Then he just rolls away, smiling."
})
json.dump(z,open('z.json','w'),indent=0,ensure_ascii=False)
