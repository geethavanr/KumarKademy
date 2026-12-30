// Lists every sentence the site can say, by running the page's own question makers. Writes JSON to stdout.
// Needs a built page (python3 scripts/build.py) and Playwright.
const path=require('path');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+path.join(__dirname,'..','site','index.html'));
const list=await p.evaluate(()=>{
  // recordings cover the young grades; from grade 3 up the pages are read, not narrated
  const young=units.filter((u,i)=>courseOf(i)[2]<3);
  const out=new Map(),add=t=>sentences(String(t)).forEach(s=>out.set(s.toLowerCase(),s));
  const range=(a,z,f)=>{for(let i=a;i<=z;i++)f(i)};
  // lessons: question read aloud, hints and answers
  young.forEach(u=>u[1].forEach(l=>range(1,3000,()=>{const q=l[6]();if(q.say)add(q.say);const [pic,words]=hint(q);add(words);add(`The answer is ${q.a}. ${pic?words:'Tap it, and say it out loud.'}`)})));
  // word answers are read out after the question
  const wordy=t=>/[a-z]{2,}/i.test(t);
  young.forEach(u=>u[1].forEach(l=>range(1,600,()=>{const q=l[6]();if(q.c.some(c=>wordy(String(c)))){add(q.say||q.q);q.c.forEach(c=>add(c))}})));
  ASK_.forEach(s=>s.forEach(q=>q.slice(1).forEach(c=>add(c))));
  ['cat','hat','dog','log','bee','tree','star','car','fox','box','moon','spoon','cake','snake',...Object.keys(shapeSvg)].forEach(add);
  Object.values(SUBJECT_GAMES).forEach(c=>c.items.forEach(([,thing,...answers])=>{add(`${thing}. ${c.ask}`);answers.forEach(add)}));
  add('You got them all! Amazing!');add('Well done! You finished.');
  add('You win! Great job.');add('Good try. Have another go.');
  // story problems and the questions after stories
  Object.values(KINDS_).forEach(k=>range(1,40000,()=>add(k.make().text)));
  ASK_.forEach(s=>s.forEach(q=>add(q[0])));
  Object.entries(meanings).forEach(([w,m])=>add(`${w}. ${m[1]}`));
  // help slides
  add('0');
  Object.values(guides).forEach(g=>g.forEach(([,t])=>add(t)));
  // button shop
  range(1,25,n=>{add(`${n}`);add(`You have ${n}.`);add(`We need more. Add ${n}.`);add(`That is too many. Take away ${n}.`)});add('You have 0.');
  range(3,20,w=>add(`A customer wants ${w} buttons. Drag or tap them into the bag. Thank you! That is exactly ${w}. The customer wants ${w}. Let's count them together.`));
  range(2,40,l=>add(`Level up! Your shop is now level ${l}.`));
  // balloons, eggs, piggy bank
  range(5,10,n=>range(1,4,t=>add(`There are ${n} balloons. Pop ${t} of them. You popped ${t}. How many balloons are left? Yes! ${n} take away ${t} is ${n-t}.`)));
  range(1,10,n=>add(`${n}`));
  range(3,8,h=>add(`The carton has ${h} eggs. Drag or tap eggs until there are ten. Yes! ${h} and ${10-h} make 10.`));add('Ten! How many eggs did you put in?');
  range(1,8,i=>add(`${i*5} cents. That is too much. You have ${i*5} cents.`));add('You have 0 cents.');
  [15,20,25,30,35,40,45,50,65,70,85,95].forEach(c=>add(`This costs ${c} cents. Tap coins to pay for it. Yes! You paid ${c} cents.`));
  add('Good try. Look again. Good try. Count again.');
  // pattern train, shape hunt, rhymes, spelling
  add('Find the two that match.');
  add('What goes in the last car? Yes! The train is off.');
  Object.keys(shapeSvg).forEach(n=>add(`Tap the ${n}. Yes! That is the ${n}.`));
  [['cat','hat'],['dog','log'],['bee','tree'],['star','car'],['fox','box'],['moon','spoon'],['cake','snake']].forEach(([a,z])=>add(`What rhymes with ${a}? Yes! ${a} and ${z} rhyme.`));
  ['cat','dog','sun','pig','hat','bus','bed','fox','cup','bee','box','bat','frog','star','tree','drum','plug','clock'].forEach(w=>add(`Spell the word ${w}. Tap the letters in order. Yes! That spells ${w}. Good try. Listen: ${w}`));
  [...'abcdefghijklmnopqrstuvwxyz'].forEach(c=>add(c));
  // code the path
  add('Yum! You made it. Not there yet. Change your steps and try again. Bonk! That way is blocked. Fix that step.');
  // number animations
  range(2,5,a=>range(2,5,z=>add(`Here are ${a} buttons. Here come ${z} more. Count them all. ${a} and ${z} make ${a+z}.`)));
  range(5,10,a=>range(1,4,z=>add(`Start with ${a} buttons. Take away ${z}. Count what is left. ${a} take away ${z} leaves ${a-z}.`)));
  range(2,4,a=>range(2,5,z=>{add(`Make ${a} groups with ${z} in each. ${a} groups of ${z} make ${a*z}.`);range(1,a,g=>add(`${g} ${g>1?'groups':'group'} of ${z} is ${g*z}.`))}));
  BIG.forEach(([a,z])=>{const o=a%10+z%10;add(`Add ${a} and ${z}. Start with the ones. ${a%10} and ${z%10} make ${o}. Ten ones make one ten. Put the ${o%10} down and carry the 1 to the tens. Now add the tens. ${a} and ${z} make ${a+z}.`)});
  add('Look at each letter. Now push them together.');READS.forEach(w=>{add(`This word is ${w}.`);[...w].forEach(c=>add(`${c}.`))});
  add('Add the ones first. Put the ones down and carry the 1 to the tens. Add the ones first. Then add the tens.');
  // friends at the ice cream shop, graduation, adventure
  add("Hello! Thanks for visiting. Hi! It's me. You are doing great down there! This is a nice place to rest. High five! Smack! Slurp! That milkshake was so good. Yum! Thank you for the cherry. Watch my moves!");
  range(1,8,g=>{add(`I loved grade ${g} with you. Congratulations for graduating grade ${g}!`);if(g<3)add(`I still remember all ${gradeLessons(g).length} stars.`)});
  add('Adventure complete! Great job today.');
  add('Finish grade 2 to open Sparkle Quest.');add('You win! Great job.');add('Good try. Battle again.');
  add('Tap a picture to start.');young.forEach(u=>u[1].forEach(l=>add(l[2])));
  add('You made a new friend! Great job.');add('Great job.');
  Object.values(SUBJECT_GAMES).forEach(c=>c.items.forEach(([,thing,answer])=>add(`${thing}. ${c.ask} Yes! ${answer}.`)));
  Object.values(BREAKS).forEach(b=>add(`Let's fix the ${b.name}.`));add('All fixed! Great job.');
  return [...out.values()].map(s=>[hashOf(s),s,FRENCH.includes(s)?'fr':'']);
});
console.log(JSON.stringify(list));await b.close()})();
