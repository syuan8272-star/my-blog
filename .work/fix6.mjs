import fs from "fs";
const f=".work/t28ext.json";const j=JSON.parse(fs.readFileSync(f,"utf8"));
const D="do-no-harm|",Z="she-has-her-mothers-laugh|",O="dopesick|",P="pale-rider|",F="final-exam|",K="knocking-on-heavens-door|";
const A={
[D+"Hope and hubris|e"]:" Such candor is rare in medicine.",
[D+"The brain as an object|e"]:" He calls the oddness of it never quite gone.",
[D+"The brain as an object|x"]:" Detachment lets him function, but at a cost. Marsh weighs how much distance is needed to cut well against how much empathy is lost by keeping it.",
[D+"Being the patient's family|e"]:" The wait, he says, was worse than operating himself.",
[D+"Being the patient's family|x"]:" Seeing the other side showed him how little families understand and how much they feel, which changed how he spoke to them afterwards and how he explains risks.",
[D+"Medicine in Ukraine|e"]:" He took equipment and donated time.",
[D+"Deciding when not to operate|e"]:" He admits he sometimes failed to say it early enough.",
[D+"Deciding when not to operate|x"]:" A surgeon is trained to act, so restraint takes discipline. Marsh concludes that sometimes the kindest act is to leave the knife alone and stay with the patient.",
[Z+"Eugenics and Carrie Buck|e"]:" Buck was committed to a Virginia colony.",
[O+"The doctor who sounded the alarm|x"]:" His voice was local and early. The warning went unheeded, which shows how regulators and industry ignored what the front lines already saw.",
[O+"The marketing of OxyContin|e"]:" Sales reps were paid bonuses on volume.",
[O+"The marketing of OxyContin|x"]:" If a drug's relief wears off before the next dose, patients take more and feel withdrawal in between. The claims hid a design flaw that deepened dependence.",
[O+"Guilty pleas and the Sacklers|e"]:" No Sackler was personally charged then.",
[O+"Guilty pleas and the Sacklers|x"]:" The fines were small beside OxyContin's billions in profits, so critics say the company treated them as a cost of doing business, not a deterrent.",
[O+"A crisis of poverty and pills|x"]:" The drug fed on despair. Economic collapse and physical pain created an audience ready for a strong painkiller, and a doctor's script was easy to get.",
[O+"From pills to heroin and fentanyl|e"]:" Macy follows families through the change.",
[O+"From pills to heroin and fentanyl|x"]:" Cutting off pills without offering treatment pushed people to deadlier drugs. Macy argues that treatment access matters as much as controlling supply.",
[P+"Two Samoas|x"]:" The contrast shows the toll was not inevitable. In one place quarantine kept the virus out entirely, while in the other it had free rein.",
[P+"Philadelphia's parade|e"]:" Churches and schools were closed days later.",
[P+"Philadelphia's parade|x"]:" Officials worried more about wartime morale than about contagion, and the delay in acting meant hospitals and morgues were overwhelmed within days.",
[P+"The global toll|e"]:" Her estimates come from historians' tallies.",
[P+"The global toll|x"]:" The death toll surpassed World War I, yet the pandemic left little memory, perhaps because it struck everywhere at once and had no single story to tell.",
[P+"The virus hunters|x"]:" The recovery of the virus from the graves showed how a lost pathogen could be reconstructed and studied, giving later outbreaks a template to compare against.",
[P+"The aftermath and the forgotten|e"]:" Memorials were rare compared with those for the war.",
[P+"The aftermath and the forgotten|x"]:" A disaster that lacks a story fades from public memory, which may explain why the world was so unprepared for the next pandemic when it came.",
[F+"The cadaver|e"]:" Chen describes the odor and the silence in the room.",
[F+"The cadaver|x"]:" The lab teaches anatomy but also a habit of distance. Without room for reflection, students absorb that feelings are a weakness to be hidden.",
[F+"Learning to detach|e"]:" No one, she says, asked how it felt.",
[F+"Learning to detach|x"]:" Constant exposure with no emotional processing breeds numbness, and that numbness can show up as avoidance just when families need doctors most.",
[F+"Avoiding the dying|e"]:" Chen links this research to doctors' avoidance.",
[F+"Avoiding the dying|x"]:" Physicians trained to fix problems feel failure when they cannot. Unless they learn otherwise, they withdraw at the very time patients need them most.",
[F+"Transplant surgery and its limits|e"]:" These cases shaped her view of dying.",
[F+"Transplant surgery and its limits|x"]:" High-tech medicine can obscure the fact that every patient is mortal. Honest talk about odds helps families prepare rather than be shocked.",
[F+"Teaching a better way|x"]:" Skills for speaking about death can be learned like surgical ones, which could make endings less lonely for patients and less painful for doctors.",
[K+"Her father's pacemaker|e"]:" The decision had been made by a cardiologist.",
[K+"Her father's pacemaker|x"]:" The device solved a narrow problem and extended a life that no one had asked to extend. Butler asks who decided and whether her father would have wanted it.",
[K+"A mother's burden|e"]:" Her mother's own health failed.",
[K+"A mother's burden|x"]:" Prolonged dying burdens families as well as patients. The book shows caring often falls on one tired person, most often a woman, with little support.",
[K+"Medicine's momentum|x"]:" The system rewards action over reflection. Patients end up with treatments that fit the protocol but not the person, and nobody stops to ask.",
[K+"The Dartmouth Atlas|x"]:" Care depends on local habits and supply, not on what patients need or want, which suggests more care is not always better care and can even be worse.",
[K+"Talking about a good death|e"]:" Hospice nurses cared for her father near the end.",
[K+"Talking about a good death|x"]:" Speaking early makes it possible to choose, rather than leaving the decision to default procedures and to doctors who may not know what matters to the patient."
};
for(const k in A)j[k]=(j[k]||"")+A[k];
fs.writeFileSync(f,JSON.stringify(j,null,1));
let s=fs.readFileSync(".work/t28b08.mjs","utf8");
s=s.replace("a retired man in his 80s, had a pacemaker implanted after a stroke","a retired man in his late 70s, had a pacemaker implanted after a stroke").replace("After a 2001 stroke left him with dementia, a pacemaker was installed,","After a stroke left him with dementia, a pacemaker was installed,");
fs.writeFileSync(".work/t28b08.mjs",s);
