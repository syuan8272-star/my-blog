const fs=require('fs');let s=fs.readFileSync('t29-b1.cjs','utf8');
function cut(a,b){const i=s.indexOf(a),j=s.indexOf(b);if(i<0||j<0||j<i)throw new Error(a);s=s.slice(0,i)+s.slice(j);}
// Midwife: replace Conk & workhouse concepts
const i=s.indexOf("[`The Conk family and Jane`"),j=s.indexOf("[`Birth as a craft`");
s=s.slice(0,i)+"[`Conchita Warren's 25th child`,`Some mothers carried a staggering number of pregnancies, and the midwives saw the toll.`,`Worth tells of Conchita Warren, a Poplar mother who had borne twenty-four children, and the delivery of her twenty-fifth. The family lived in a cramped tenement, and Worth recalls the huge strain of that birth.`,`Constant childbearing in tiny rooms with little money risked mothers' lives. One family's tally makes the East End's wider pattern vivid.`],\n"+s.slice(j);
fs.writeFileSync('t29-b1.cjs',s);
