/* English for grades 2 to 8, core French for grades 4 to 8, and French immersion for grades 1 to 8.
   A lesson is [title, reading, items]; an item is 'question|right|wrong|wrong|why'. */
const WORDS=(()=>{
const mix_=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const one=a=>a[Math.floor(Math.random()*a.length)];
/* three levels: the first items in a list are the easiest */
const part=(items,L)=>{const n=items.length,size=Math.max(5,Math.ceil(n*.7));return L===undefined?items:items.slice(Math.round((n-size)*L/2),Math.round((n-size)*L/2)+size)};
const bank=(title,reading,rows,en)=>[title,reading,reading,title,'Say one example out loud.','Make one of your own.',L=>{const [q,a,w1,w2,tip,qe]=one(part(rows.trim().split('\n'),L)).split('|');return {q,a,c:mix_([a,w1,w2]),tip,...(qe?{en:qe}:{})}},en];
/* word lists asked both ways: 'french=english' */
const vocab=(title,reading,list,en,tipFr)=>{const pairs=list.split(',').map(x=>x.split('='));
  return [title,reading,reading,title,'Say each word out loud.','Point to something and name it.',L=>{const pool=part(pairs,L),p=one(pool),back=Math.random()<.5,i=back?1:0,o=1-i;
    const wrong=mix_(pairs.filter(x=>x[o]!==p[o]&&x[i]!==p[i]).map(x=>x[o])).slice(0,2);
    const q=back?`Comment dit-on « ${p[1]} » en français ?`:`Que veut dire « ${p[0]} » ?`,qe=back?`How do you say “${p[1]}” in French?`:`What does “${p[0]}” mean?`;
    return {q:en?q:qe,a:p[o],c:mix_([p[o],...wrong]),tip:`« ${p[0]} » ${tipFr?'veut dire':'means'} “${p[1]}”.`,...(en?{en:qe}:{})}},en]};
const english={
2:[['Words and meaning',[
bank('Opposites','Opposites are words that mean very different things, like hot and cold.',`
What is the opposite of big?|small|tall|huge|Big and small are far apart.
What is the opposite of up?|down|over|high|Up and down go different ways.
What is the opposite of happy?|sad|glad|kind|Sad is the other feeling.
What is the opposite of fast?|slow|quick|soon|A turtle is slow.
What is the opposite of open?|closed|wide|empty|A door is open or closed.
What is the opposite of full?|empty|heavy|round|Nothing inside is empty.
What is the opposite of early?|late|soon|first|Late comes after the right time.
What is the opposite of loud?|quiet|noisy|sharp|A whisper is quiet.
What is the opposite of rough?|smooth|hard|bumpy|Glass feels smooth.`),
bank('Words that mean the same','Synonyms are words with nearly the same meaning.',`
Which word means the same as big?|large|little|thin|Large and big match.
Which word means the same as happy?|glad|angry|tired|Glad is happy.
Which word means the same as start?|begin|stop|finish|To begin is to start.
Which word means the same as small?|tiny|giant|long|Tiny is very small.
Which word means the same as shout?|yell|whisper|listen|Yell and shout are loud.
Which word means the same as smart?|clever|silly|slow|Clever means smart.
Which word means the same as present?|gift|past|box|A present is a gift.
Which word means the same as quick?|fast|quiet|quit|Quick is fast.`),
bank('Compound words','Two small words can join to make a new word.',`
sun + flower = ?|sunflower|flowersun|sunny|Put the two words together.
rain + bow = ?|rainbow|rainy|bowrain|Put rain first, then bow.
Which word is made of two words?|cupcake|candle|pencil|Cup and cake.
Which word is made of two words?|bedroom|carpet|window|Bed and room.
tooth + brush = ?|toothbrush|brushtooth|toothy|A brush for a tooth.
Which two words make "football"?|foot + ball|foo + tball|feet + bat|Read the two small words.
snow + man = ?|snowman|mansnow|snowy|A man made of snow.
Which word is made of two words?|butterfly|yellow|garden|Butter and fly.`)]],
['Sentences',[
bank('Naming and doing words','A noun names a person, place or thing. A verb is something you do.',`
Which word is a noun?|dog|run|quickly|A dog is a thing you can name.
Which word is a verb?|jump|chair|blue|You can jump.
Which word is a noun?|school|sing|soft|A school is a place.
Which word is a verb?|eat|apple|red|You can eat.
The cat sleeps. Which word is the verb?|sleeps|cat|The|Sleeping is what the cat does.
The girl reads a book. Which word names a thing?|book|reads|a|A book is a thing.
Which word describes a colour?|green|frog|hop|Green tells what it looks like.
The boy kicked the ball. What did he do?|kicked|ball|boy|Kicked is the action.`),
bank('Capitals and end marks','A sentence starts with a capital and ends with . ? or !',`
How should this end: Where is my hat|?|.|,|It asks something.
How should this end: I like apples|.|?|,|It tells something.
How should this end: Watch out|!|?|,|It is a warning, said loudly.
Which is written correctly?|My dog is brown.|my dog is brown.|My dog is brown|Capital first, mark last.
Which word needs a capital?|toronto|river|city|Names of places take capitals.
Which is written correctly?|I can swim.|i can swim.|I can Swim.|The word I is always a capital.
How should this end: What time is it|?|.|!|It is a question.
Which needs a capital?|monday|morning|week|Days of the week take capitals.`),
bank('More than one','Add s or es. Some words change completely.',`
One cat, two ...|cats|cates|caties|Just add s.
One box, two ...|boxes|boxs|boxies|Words ending in x take es.
One bus, two ...|buses|buss|busies|Words ending in s take es.
One baby, two ...|babies|babys|babyes|Change y to ies.
One leaf, two ...|leaves|leafs|leafes|Change f to ves.
One foot, two ...|feet|foots|feets|Foot changes to feet.
One child, two ...|children|childs|childes|Child becomes children.
One mouse, two ...|mice|mouses|mices|Mouse becomes mice.`)]],
['Reading',[
bank('What happened?','Read carefully, then find the answer in the words.',`
Ben put on boots and took an umbrella. What is the weather like?|rainy|sunny|hot|Boots and umbrellas keep you dry.
Mia blew out the candles on her cake. What day is it?|her birthday|a school day|bedtime|Candles on a cake mean a birthday.
The puppy wagged its tail. How does it feel?|happy|scared|sleepy|Dogs wag when pleased.
Sam yawned and got into bed. Sam is ...|tired|hungry|excited|Yawning means tired.
The leaves turned red and fell. Which season?|fall|spring|summer|Leaves drop in fall.
Ana's ice cream melted fast. The day was ...|hot|cold|snowy|Heat melts ice cream.
Dad stirred the pot and set the table. It is almost time to ...|eat|swim|sleep|He is getting a meal ready.
Leo hid behind the sofa and counted no more. He is playing ...|hide and seek|soccer|chess|Hiding is the clue.`)]]],
3:[['Word parts',[
bank('Prefixes','A prefix goes in front of a word and changes its meaning.',`
"unhappy" means ...|not happy|very happy|happy again|un means not.
"redo" means ...|do again|not do|do first|re means again.
"preview" means to see ...|before|after|again|pre means before.
"disagree" means ...|not agree|agree a lot|agree again|dis means not.
"misspell" means to spell ...|wrongly|quickly|twice|mis means wrongly.
"impossible" means ...|not possible|very possible|possible later|im means not.
"rewrite" means ...|write again|stop writing|write first|re means again.
"nonstop" means ...|without stopping|stopping often|about to stop|non means not.`),
bank('Suffixes','A suffix goes at the end of a word.',`
"careless" means ...|without care|full of care|caring again|less means without.
"helpful" means ...|full of help|without help|help before|ful means full of.
"teacher" means a person who ...|teaches|is taught|likes school|er means one who does.
"slowly" tells ...|how something moves|who moves|where it is|ly tells how.
"hopeless" means ...|without hope|full of hope|hoping now|less means without.
"biggest" means ...|the most big|a bit big|not big|est means the most.
"painter" means ...|someone who paints|a kind of paint|painted again|er means one who does.
"joyful" means ...|full of joy|without joy|small joy|ful means full of.`),
bank('Homophones','Some words sound the same but are spelled and used differently.',`
I left my bag over ___.|there|their|they're|there is a place.
The kids ate ___ lunch.|their|there|they're|their means belonging to them.
___ going to the park.|They're|Their|There|They're means they are.
I want to go ___.|too|two|to|too means also.
I have ___ hands.|two|to|too|two is the number.
The dog wagged ___ tail.|its|it's|its'|its means belonging to it.
___ raining today.|It's|Its|Its'|It's means it is.
Can you ___ the bell?|hear|here|heir|You hear with your ear.`)]],
['Grammar',[
bank('Past, present, future','A verb shows when something happens.',`
Yesterday I ___ to school.|walked|walk|will walk|Yesterday is the past.
Tomorrow we ___ soccer.|will play|played|plays|Tomorrow is the future.
Right now she ___ a book.|is reading|read yesterday|will read|Right now is the present.
Last night he ___ pizza.|ate|eated|eats|The past of eat is ate.
Yesterday they ___ home.|ran|runned|run|The past of run is ran.
Last week I ___ a bird.|saw|seed|see|The past of see is saw.
Yesterday she ___ me a note.|wrote|writed|writes|The past of write is wrote.
Earlier we ___ to the store.|went|goed|go|The past of go is went.`),
bank('Describing words','Adjectives describe nouns. Adverbs describe verbs.',`
Which word is an adjective: the tall tree|tall|tree|the|Tall describes the tree.
Which word is an adverb: he ran quickly|quickly|ran|he|It tells how he ran.
Which word is an adjective: a shiny coin|shiny|coin|a|Shiny describes the coin.
Which word is an adverb: she sang softly|softly|sang|she|It tells how she sang.
Pick the adjective.|fluffy|jump|slowly|Fluffy can describe a thing.
Pick the adverb.|loudly|loud|noise|Loudly tells how.
In "three red balloons", which word tells colour?|red|three|balloons|Red is the colour.
In "they played outside", which word tells where?|outside|played|they|Outside is where.`)]],
['Reading',[
bank('Main idea','The main idea is what the whole text is mostly about.',`
Bees visit flowers. They carry pollen. This helps plants make seeds. Main idea?|Bees help plants grow.|Flowers are pretty.|Bees can sting.|Every sentence is about bees helping plants.
Kai practised every day. At first he fell. Soon he could skate. Main idea?|Practice helped Kai learn.|Skates are costly.|Falling is fun.|The story shows him improving.
Camels store fat in their humps. They can go days without water. Main idea?|Camels are built for the desert.|Camels like water.|Humps are soft.|Both facts help in a desert.
We sorted paper, cans and glass. Less went to the dump. Main idea?|Recycling cuts waste.|Glass breaks.|Dumps are far.|Sorting meant less garbage.
The library has books, computers and story time. Main idea?|A library offers many things.|Books are old.|Computers are loud.|The list shows many uses.
Frogs begin as eggs, become tadpoles, then grow legs. Main idea?|Frogs change as they grow.|Tadpoles taste food.|Eggs are small.|It lists the stages.
Rosa packed water, a hat and sunscreen. Why?|It will be sunny.|It will snow.|She is going to bed.|These protect from sun.`)]]],
4:[['Figures of speech',[
bank('Similes and metaphors','A simile compares using like or as. A metaphor says one thing is another.',`
"As busy as a bee" is a ...|simile|metaphor|rhyme|It uses as.
"Time is money" is a ...|metaphor|simile|question|It says one thing is another.
"He ran like the wind" is a ...|simile|metaphor|fact|It uses like.
"The classroom was a zoo" means it was ...|noisy and wild|full of animals|very clean|A zoo is lively.
"Her eyes were stars" means her eyes were ...|bright|far away|pointed|Stars shine.
"Cool as a cucumber" means ...|calm|cold|green|It is about staying calm.
"Snow blanketed the town" means snow ...|covered it|warmed it|left it|A blanket covers.
"Piece of cake" means something is ...|easy|sweet|small|It is an idiom.`),
bank('Idioms','An idiom means something different from its words.',`
"Break the ice" means ...|start a friendly talk|smash something|feel cold|It eases a quiet moment.
"Under the weather" means ...|feeling sick|standing in rain|very happy|It is about health.
"Hit the books" means ...|study|throw books|go shopping|Students say it before tests.
"Spill the beans" means ...|tell a secret|make a mess|cook dinner|The secret comes out.
"Once in a blue moon" means ...|very rarely|every night|at midnight|Blue moons are rare.
"Cost an arm and a leg" means ...|very expensive|painful|free|The price is huge.
"On the same page" means ...|in agreement|reading together|confused|Both understand alike.
"Call it a day" means ...|stop working|name a date|wake up|You finish for now.`),
bank('Sensory words','Writers use words for sight, sound, touch, taste and smell.',`
"crunchy" tells about ...|how it feels or sounds|its colour|its age|You can hear and feel crunch.
Which word is about smell?|fragrant|glossy|bumpy|Fragrant smells nice.
Which word is about sound?|rumbling|sour|velvet|Thunder rumbles.
Which word is about taste?|tangy|bright|silent|Lemons are tangy.
Which word is about touch?|prickly|fragrant|echoing|A cactus feels prickly.
Which word is about sight?|sparkling|salty|muffled|You see sparkles.
Which sentence paints a clearer picture?|The icy wind stung my cheeks.|It was cold.|The weather happened.|It lets you feel it.
"An onomatopoeia" is a word that ...|sounds like its noise|rhymes|means the opposite|Buzz and bang.`)]],
['Grammar',[
bank('Joining sentences','Words like and, but, so and because join ideas.',`
I was tired, ___ I went to bed.|so|but|or|The second part is a result.
I like tea, ___ I don't like coffee.|but|so|because|The ideas contrast.
We stayed in ___ it was storming.|because|but|or|It gives the reason.
Do you want juice ___ milk?|or|because|so|It offers a choice.
She sings ___ dances.|and|because|so|Both happen.
___ it was late, we kept reading.|Although|Because of|So|It contrasts with what follows.
Wash your hands ___ you eat.|before|but|or|It tells when.
He studied hard, ___ he passed.|so|although|or|Passing is the result.`),
bank('Commas and apostrophes','Commas separate items. Apostrophes show owning or missing letters.',`
Which is correct?|I bought pens, paper, and glue.|I bought pens paper and glue.|I bought, pens paper, and glue.|Commas go between list items.
"the dog's bone" means ...|the bone of one dog|many dogs|the dog is bone|'s shows owning.
"can't" is short for ...|cannot|can it|cant|The apostrophe replaces letters.
Which is correct for two girls' room?|the girls' room|the girl's room|the girls room|Plural owners take s'.
Which is correct?|Yes, I can come.|Yes I, can come.|Yes I can, come.|A comma follows Yes.
"we're" is short for ...|we are|we were|where|The a is missing.
Which is correct?|On June 1, 2027, we left.|On June, 1 2027 we left.|On June 1 2027, we, left.|Commas surround the year.
"its" or "it's": ___ a sunny day.|It's|Its|Its'|It's means it is.`)]],
['Reading',[
bank('Facts and opinions','A fact can be checked. An opinion is what someone thinks.',`
Which is a fact?|Water freezes at 0°C.|Winter is the best.|Snow is boring.|You can test it.
Which is an opinion?|Blue is the nicest colour.|The sky has clouds.|A week has 7 days.|Others may disagree.
Which is a fact?|Ottawa is the capital of Canada.|Ottawa is prettiest.|Everyone loves Ottawa.|It can be checked.
Which is an opinion?|Dogs make better pets than cats.|Dogs are mammals.|Cats have whiskers.|"Better" is a judgment.
Which word often signals opinion?|should|measured|recorded|It says what someone wants.
Which is a fact?|A spider has eight legs.|Spiders are scary.|Spiders are gross.|You can count them.
Which is an opinion?|That movie was too long.|That movie is 2 hours.|That movie has a dog.|"Too long" is how it felt.`)]]],
5:[['Roots',[
bank('Greek and Latin roots','Many English words are built from old roots.',`
"tele" in telephone means ...|far|sound|light|A telephone carries voice far.
"bio" in biology means ...|life|two|book|Biology studies life.
"aqua" means ...|water|air|fire|An aquarium holds water.
"port" in transport means ...|carry|door|harbour only|Transport carries.
"geo" means ...|earth|star|number|Geography is about the earth.
"auto" means ...|self|car|fast|An autograph is self-written.
"graph" means ...|write|draw only|measure|A paragraph is written.
"spect" in spectator means ...|look|speak|hear|A spectator watches.
"dict" in predict means ...|say|give|break|To predict is to say before.`),
bank('Context clues','Use the words around a new word to work it out.',`
The arid desert had not seen rain in months. Arid means ...|very dry|very cold|crowded|No rain.
He was famished and ate three plates. Famished means ...|very hungry|very full|bored|He ate a lot.
The fragile vase broke with one tap. Fragile means ...|easy to break|heavy|old|One tap broke it.
She was reluctant and dragged her feet. Reluctant means ...|unwilling|eager|fast|Dragging feet shows it.
The crowd was jubilant, cheering and dancing. Jubilant means ...|joyful|angry|tired|Cheering shows joy.
The path was so obscure that few could find it. Obscure means ...|hard to see|wide|busy|Few could find it.
They had abundant food, more than enough. Abundant means ...|plentiful|spoiled|scarce|More than enough.
The task was tedious, the same step for hours. Tedious means ...|boring|exciting|dangerous|Same step for hours.`),
bank('Shades of meaning','Similar words can be stronger or weaker.',`
Which is strongest?|furious|annoyed|upset|Furious is very angry.
Which is strongest?|freezing|cool|chilly|Freezing is coldest.
Which is weakest?|drizzle|downpour|storm|A drizzle is light rain.
Which is strongest?|enormous|big|large|Enormous is huge.
Which sounds kinder?|thrifty|cheap|stingy|Thrifty praises careful spending.
Which sounds kinder?|curious|nosy|prying|Curious is positive.
Which is weakest?|glance|stare|glare|A glance is quick.
Which is strongest?|terrified|nervous|uneasy|Terrified is extreme fear.`)]],
['Grammar',[
bank('Subjects and verbs','The verb must match who is doing it.',`
The dogs ___ loudly.|bark|barks|barking|Plural subject, no s.
My sister ___ piano.|plays|play|playing|One person takes s.
Each of the boys ___ a hat.|has|have|having|Each is singular.
The box of crayons ___ full.|is|are|were|The subject is the box.
Sam and Ali ___ friends.|are|is|was|Two people.
Nobody ___ the answer.|knows|know|knowing|Nobody is singular.
Here ___ your keys.|are|is|was|Keys is plural.
The team ___ its game today.|plays|play|playing|One team.`),
bank('Pronouns','A pronoun stands in for a noun.',`
Maya lost ___ pencil.|her|she|hers|her comes before a noun.
Give the book to ___.|me|I|my|Use me after to.
___ and I went swimming.|He|Him|His|He does the action.
This bike is ___.|mine|my|me|mine stands alone.
The players took ___ seats.|their|there|them|their shows owning.
The girl ___ won is my cousin.|who|which|whom she|who refers to a person.
Between you and ___, it's easy.|me|I|myself|Use me after between.
The cat licked ___ paw.|its|it's|their|one cat, owning.`)]],
['Reading',[
bank('Inference','An inference is a smart guess from clues.',`
Jo checked the window, then the clock, then the window again. Jo is probably ...|waiting for someone|sleeping|cooking|Repeated checking shows waiting.
Muddy paw prints led to the couch. What happened?|A pet came in from outside.|Someone painted.|The couch is new.|Prints and mud are clues.
The seats were empty and staff were stacking chairs. The show is ...|over|about to start|at its middle|Stacking chairs ends an event.
Ravi's hands shook as he opened the envelope. He felt ...|nervous|bored|sleepy|Shaking hands show nerves.
Frost covered the car and Mum scraped the glass. It is ...|a cold morning|a hot day|raining hard|Frost needs cold.
Nia's plate was still full after dinner. Perhaps she ...|was not hungry|was starving|cooked it twice|She did not eat.
The dog ran to the door before anyone heard a car. The dog ...|hears better than people|can drive|is asleep|It noticed first.`)]]],
6:[['Craft',[
bank('Figurative language','Writers bend words to create pictures.',`
"The wind whispered" is ...|personification|hyperbole|simile|Wind acts like a person.
"I've told you a million times" is ...|hyperbole|metaphor|personification|It exaggerates.
"Her smile was like sunshine" is ...|simile|hyperbole|alliteration|It uses like.
"Peter Piper picked" is ...|alliteration|simile|irony|The starting sound repeats.
"The fire station burned down" is ...|irony|rhyme|simile|The opposite of what you expect.
"The city never sleeps" is ...|personification|simile|alliteration|A city cannot sleep.
"This bag weighs a ton" is ...|hyperbole|irony|fact|Not really a ton.
"Life is a journey" is ...|metaphor|simile|hyperbole|No like or as.`),
bank('Tone and mood','Tone is the writer’s attitude. Mood is how the reader feels.',`
"What a wonderful, glorious day!" The tone is ...|joyful|gloomy|angry|The praise words.
"The empty house creaked in the dark." The mood is ...|eerie|cheerful|silly|Dark and creaking.
"You left the milk out. Again." The tone is ...|annoyed|proud|excited|"Again" shows irritation.
"We gently remember those we lost." The tone is ...|respectful|sarcastic|playful|Soft, serious words.
"Oh great, another flat tire." The tone is ...|sarcastic|grateful|calm|"Great" is not meant.
"Waves lapped as the sun sank." The mood is ...|peaceful|tense|frantic|Slow, soft images.
"Run! It's right behind you!" The mood is ...|tense|relaxed|sleepy|Short, urgent lines.`),
bank('Point of view','Who is telling the story?',`
"I opened the door" is ...|first person|second person|third person|The teller says I.
"You open the door" is ...|second person|first person|third person|It speaks to you.
"She opened the door" is ...|third person|first person|second person|It says she.
A narrator who knows everyone's thoughts is ...|omniscient|first person|limited|All-knowing.
A diary is usually written in ...|first person|second person|third person|It is your own story.
Instructions often use ...|second person|third person|first person|They tell you what to do.
"We won the final" is ...|first person|second person|third person|We includes the teller.`)]],
['Grammar',[
bank('Active and passive','In active voice the doer comes first.',`
Which is active?|The cat chased the mouse.|The mouse was chased by the cat.|The mouse was chased.|The doer leads.
Which is passive?|The cake was eaten.|Sam ate the cake.|Sam eats cake.|The doer is not leading.
Who does the action: "The ball was kicked by Ana"?|Ana|the ball|no one|by tells the doer.
Make it active: "The song was sung by Lee."|Lee sang the song.|The song sang Lee.|The song was Lee's.|Put the doer first.
Which is passive?|The window was broken.|The boy broke a window.|Windows break easily for him.|was + past participle.
Which is clearer for instructions?|Close the lid.|The lid should be closed by you.|Closing may be done.|Active is direct.
Which is active?|Volunteers planted trees.|Trees were planted.|Trees have been planted by volunteers.|Doer first.`),
bank('Complete sentences','A fragment is missing something. A run-on joins sentences badly.',`
Which is a complete sentence?|The bell rang.|Because the bell.|Ringing loudly.|It has a subject and a verb.
Which is a fragment?|When we got home.|We got home.|We ate.|It leaves you waiting.
Which is a run-on?|I ran I fell.|I ran, and I fell.|I ran. I fell.|Two sentences with no join.
Fix: "It rained we left."|It rained, so we left.|It rained we, left.|It rained we left!|Comma plus joining word.
A semicolon joins ...|two complete sentences|a list of one|a word and a mark|Both sides stand alone.
Which is correct?|I was late; the bus broke down.|I was late; because the bus.|I was; late.|Each side is a sentence.
Which is a fragment?|The tall man in the hat.|He waved.|The man left.|No verb.`)]],
['Reading',[
bank('Persuasion','Writers persuade with reasons, feelings and trust.',`
"9 out of 10 dentists agree" appeals to ...|trust in experts|humour|fear of dark|Experts lend trust.
"Picture a lonely puppy waiting" appeals to ...|feelings|numbers|rules|It aims at the heart.
"Sales rose 40%" appeals to ...|logic|feelings|fame|It uses data.
"Everyone has one!" is ...|bandwagon|proof|a definition|Join the crowd.
The writer's main claim is called the ...|thesis|title|index|What they argue.
A sentence that answers the other side is a ...|rebuttal|summary|simile|It pushes back.
"Buy now, only today!" creates ...|urgency|trust|calm|It rushes you.`)]]],
7:[['Argument',[
bank('Claims and evidence','A strong argument backs its claim with evidence.',`
Which is a claim?|Schools should start later.|School starts at 9.|The bell is red.|It can be argued.
Which is the best evidence for "sleep helps memory"?|A study comparing test scores|My friend likes naps|Beds are soft|Data tests the idea.
Which source is most reliable for health facts?|A public health agency|An unsigned post|An advertisement|It is accountable.
"Cats are best because I have one" is ...|weak reasoning|strong evidence|a statistic|Owning one proves nothing.
An author's bias is ...|a lean toward one side|a spelling error|a chapter|It shapes what they include.
"You're wrong because you're young" is ...|an attack on the person|a fair reason|a fact|It skips the argument.
"Either ban phones or nobody learns" is a ...|false choice|fair summary|definition|There are more options.
Which strengthens an essay?|Answering a counterargument|Repeating the claim|Using capitals|It shows fairness.`),
bank('Summarising','A summary keeps the main points and drops the details.',`
A good summary should be ...|shorter and in your own words|a copy|your opinions|Brief and faithful.
Which belongs in a summary?|the main event|every colour mentioned|your favourite joke|Keep what matters.
"Theme" means ...|the message about life|the setting|the hero's name|The lesson underneath.
"Plot" means ...|the events in order|the mood|the author|What happens.
The climax is ...|the turning point|the first page|the title|Tension peaks.
"Conflict" in a story is ...|the problem to solve|the ending|the list of people|It drives the plot.
The setting is ...|where and when|who wrote it|the moral|Place and time.`)]],
['Language',[
bank('Precise words','Pick the word that says exactly what you mean.',`
Which means "to make less severe"?|mitigate|aggravate|imitate|Mitigate softens.
Which means "open to more than one meaning"?|ambiguous|obvious|ancient|Unclear which.
"Affect" or "effect": Noise can ___ focus.|affect|effect|effects|affect is usually the verb.
"Affect" or "effect": It had a big ___.|effect|affect|affects|effect is usually the noun.
Which means "careful and hardworking"?|diligent|negligent|indifferent|Diligent works well.
Which means "to guess from evidence"?|infer|imply|ignore|The reader infers.
"Fewer" or "less": ___ cars.|fewer|less|lesser|Use fewer for things you count.
Which means "sure to happen"?|inevitable|optional|unlikely|It cannot be avoided.`),
bank('Clauses','An independent clause can stand alone. A dependent one cannot.',`
Which can stand alone?|The sun set.|Although the sun set.|When the sun set.|It is complete.
Which is dependent?|Because I was early.|I was early.|We waited.|because makes it lean.
"The boy who sings left." The relative clause is ...|who sings|The boy|left|It describes the boy.
A complex sentence has ...|one independent and one dependent clause|two titles|no verb|That is the definition.
Which needs a comma?|If you go, I will too.|I will go if you do.|I go daily.|A leading dependent clause takes a comma.
A compound sentence joins ...|two independent clauses|two nouns only|two paragraphs|Both stand alone.
"Running to class, she tripped." Who was running?|she|the class|no one|The opener describes she.`)]]],
8:[['Critical reading',[
bank('Logical fallacies','A fallacy is a flaw in reasoning.',`
"I wore red and we won, so red wins games." This is ...|a false cause|good evidence|an analogy|Order is not cause.
"My two friends disliked it, so everyone does." This is ...|a hasty generalisation|a statistic|a rebuttal|Too small a sample.
"So you want no rules at all?" twisting a view is a ...|straw man|fair question|summary|It attacks a weaker version.
"If we allow one snack, soon there will be no lessons." This is ...|a slippery slope|a prediction with proof|irony|It leaps to extremes.
"A famous singer uses it, so it is healthy." This is ...|a false appeal to authority|expert evidence|logic|Fame is not expertise.
"It is true because it says it is true." This is ...|circular reasoning|a proof|a definition|It assumes itself.
"What about your mistakes?" instead of answering is ...|deflection|evidence|agreement|It changes the subject.`),
bank('Judging sources','Ask who made it, why, and how they know.',`
First question about an online claim?|Who says so, and how do they know?|Is the font nice?|Is it long?|Source and evidence.
A sponsored article is ...|paid for by someone|peer reviewed|always false|Money can shape it.
"Peer reviewed" means ...|experts checked it first|friends liked it|it went viral|A quality check.
A primary source is ...|a first-hand record|a summary of a summary|a meme|From the time or people involved.
To check a surprising story you should ...|look for other reliable reports|share it fast|trust the headline|Confirm it elsewhere.
A headline in all capitals shouting "SHOCKING" is likely ...|clickbait|research|a law|It is built to get clicks.
An edited or AI-made photo can ...|mislead readers|prove anything|be spotted every time|Check where it came from.`),
bank('Themes and symbols','A symbol stands for a bigger idea.',`
A dove usually symbolises ...|peace|war|money|A common symbol.
A storm in a story often suggests ...|trouble|rest|wealth|Weather mirrors conflict.
A theme is best written as ...|a full statement about life|one name|a page number|"Friendship takes effort."
Spring often symbolises ...|new beginnings|endings|greed|Things grow again.
Foreshadowing is ...|a hint of what comes later|a memory|a title|It plants clues.
A flashback ...|shows an earlier time|predicts|ends the book|It looks back.
Dramatic irony is when ...|the reader knows what a character doesn't|a joke rhymes|nothing happens|We are ahead of them.`)]],
['Writing',[
bank('Formal writing','Formal writing is clear, polite and exact.',`
Best opening for a formal email?|Dear Ms. Chen,|hey!!|yo chen|Polite greeting.
Which is formal?|I would appreciate your reply.|hit me back|reply or else|Courteous and complete.
Avoid in an essay:|slang|evidence|paragraphs|Slang is too casual.
A topic sentence ...|states the paragraph's point|ends the essay|lists sources|It leads the paragraph.
A conclusion should ...|wrap up the argument|add a new topic|repeat every line|Close what you opened.
Credit a borrowed idea by ...|citing it|hiding it|bolding it|Say where it came from.
Which shows contrast?|however|also|for example|It turns the idea.`)]]]};
/* core French, grades 4 to 8 */
const fr={
4:[['Bonjour',[vocab('Greetings','Start with hello and goodbye.','bonjour=hello,salut=hi,au revoir=goodbye,merci=thank you,oui=yes,non=no,s’il vous plaît=please,bonne nuit=good night,pardon=sorry,à demain=see you tomorrow'),
vocab('Numbers','Count in French.','un=one,deux=two,trois=three,quatre=four,cinq=five,six=six,sept=seven,huit=eight,neuf=nine,dix=ten,onze=eleven,douze=twelve'),
vocab('Colours','Name the colours.','rouge=red,bleu=blue,vert=green,jaune=yellow,noir=black,blanc=white,rose=pink,orange=orange,violet=purple,gris=grey,brun=brown')]],
['À l’école',[vocab('In class','Things around you at school.','un livre=a book,un crayon=a pencil,une gomme=an eraser,une règle=a ruler,un cahier=a notebook,un sac=a bag,une chaise=a chair,un pupitre=a desk,une porte=a door,un tableau=a board')]]],
5:[['Ma famille',[vocab('Family','The people at home.','la mère=the mother,le père=the father,la sœur=the sister,le frère=the brother,la grand-mère=the grandmother,le grand-père=the grandfather,la tante=the aunt,l’oncle=the uncle,le bébé=the baby,les parents=the parents'),
vocab('Days and months','Talk about when.','lundi=Monday,mardi=Tuesday,mercredi=Wednesday,jeudi=Thursday,vendredi=Friday,samedi=Saturday,dimanche=Sunday,janvier=January,juillet=July,août=August'),
bank('I am, you are','The verb être means to be.',`
Je ___ content.|suis|es|est|Je goes with suis.
Tu ___ grand.|es|suis|sont|Tu goes with es.
Il ___ ici.|est|es|êtes|Il goes with est.
Nous ___ prêts.|sommes|sont|êtes|Nous goes with sommes.
Vous ___ gentils.|êtes|sommes|est|Vous goes with êtes.
Ils ___ là.|sont|est|sommes|Ils goes with sont.
Elle ___ petite.|est|suis|sont|Elle goes with est.`)]],
['La nourriture',[vocab('Food','What is for lunch?','une pomme=an apple,le pain=bread,le lait=milk,le fromage=cheese,l’eau=water,une banane=a banana,un œuf=an egg,la soupe=soup,le poisson=fish,une fraise=a strawberry')]]],
6:[['Verbs',[bank('To have','The verb avoir means to have.',`
J’___ un chien.|ai|as|a|J’ goes with ai.
Tu ___ un chat.|as|ai|ont|Tu goes with as.
Elle ___ un vélo.|a|as|avez|Elle goes with a.
Nous ___ faim.|avons|ont|avez|Nous goes with avons.
Vous ___ raison.|avez|avons|as|Vous goes with avez.
Ils ___ dix ans.|ont|sont|a|Age uses avoir.
J’___ soif.|ai|suis|as|Thirst uses avoir.`),
bank('-er verbs','Drop -er and add the ending.',`
Je (parler) → je ...|parle|parles|parlons|je takes e.
Tu (jouer) → tu ...|joues|joue|jouez|tu takes es.
Nous (chanter) → nous ...|chantons|chantez|chantent|nous takes ons.
Vous (danser) → vous ...|dansez|dansons|danses|vous takes ez.
Ils (marcher) → ils ...|marchent|marche|marchons|ils takes ent.
Elle (aimer) → elle ...|aime|aimes|aiment|elle takes e.
Nous (manger) → nous ...|mangeons|mangons|mangez|manger keeps the e.`),
vocab('Around town','Places you go.','l’école=the school,la maison=the house,le parc=the park,la bibliothèque=the library,le magasin=the store,l’hôpital=the hospital,la gare=the station,la piscine=the pool,le restaurant=the restaurant,la banque=the bank')]]],
7:[['Parler',[bank('Negatives','Put ne ... pas around the verb.',`
Make it negative: Je joue.|Je ne joue pas.|Je joue ne pas.|Ne je joue pas.|ne before the verb, pas after.
Make it negative: Il chante.|Il ne chante pas.|Il pas chante.|Il chante ne.|Wrap the verb.
Before a vowel, ne becomes ...|n’|no|na|Je n’aime pas.
"I never swim" is ...|Je ne nage jamais.|Je ne nage pas jamais.|Je jamais nage.|jamais replaces pas.
"I eat nothing" is ...|Je ne mange rien.|Je mange pas rien.|Je ne rien mange.|rien means nothing.
Make it negative: J’ai un chien.|Je n’ai pas de chien.|Je n’ai pas un chien.|Je ai ne pas chien.|un becomes de.
"Not anymore" is ...|ne ... plus|ne ... très|ne ... aussi|plus means anymore.`),
bank('Asking questions','Use question words to find things out.',`
"Where" is ...|où|quand|qui|où asks place.
"When" is ...|quand|où|quoi|quand asks time.
"Who" is ...|qui|que|comment|qui asks a person.
"How" is ...|comment|combien|pourquoi|comment asks the way.
"Why" is ...|pourquoi|parce que|comment|parce que answers it.
"How much" is ...|combien|comment|quel|combien asks amount.
A yes-or-no question can start with ...|Est-ce que|Parce que|Il y a|Then say the sentence.`),
vocab('Weather','Talk about the sky.','il fait chaud=it is hot,il fait froid=it is cold,il pleut=it is raining,il neige=it is snowing,il fait beau=it is nice out,il vente=it is windy,le soleil=the sun,un nuage=a cloud,l’hiver=winter,l’été=summer')]]],
8:[['Le passé et le futur',[bank('Past tense','Passé composé: avoir or être, then the past participle.',`
J’___ mangé.|ai|suis|vais|manger uses avoir.
Elle ___ allée au parc.|est|a|va|aller uses être.
Past participle of finir?|fini|finé|finu|-ir becomes i.
Past participle of vendre?|vendu|vendé|vendi|-re becomes u.
Past participle of jouer?|joué|jouer|jouu|-er becomes é.
Nous ___ arrivés.|sommes|avons|allons|arriver uses être.
Ils ___ regardé un film.|ont|sont|vont|regarder uses avoir.`),
bank('Near future','Use aller plus a verb.',`
Je ___ lire.|vais|ai|suis|je vais.
Tu ___ jouer.|vas|va|as|tu vas.
Il ___ dormir.|va|vas|est|il va.
Nous ___ partir.|allons|avons|allez|nous allons.
Vous ___ voir.|allez|allons|avez|vous allez.
Ils ___ chanter.|vont|ont|sont|ils vont.
"I am going to eat" is ...|Je vais manger.|Je suis manger.|J’ai mangé.|aller + infinitive.`),
vocab('School and future','Words for plans.','un métier=a job,un médecin=a doctor,un avocat=a lawyer,un ingénieur=an engineer,une entreprise=a company,un rêve=a dream,l’avenir=the future,réussir=to succeed,apprendre=to learn,voyager=to travel')]]]};
/* French immersion: French first, English one tap away */
const E=(t,r,rows,en)=>bank(t,r,rows,en),V=(t,r,list,en)=>vocab(t,r,list,en,true);
const imm={
1:[['Premiers mots',[V('Les couleurs','Voici les couleurs.','rouge=red,bleu=blue,vert=green,jaune=yellow,noir=black,blanc=white,rose=pink,orange=orange','These are the colours.'),
V('Les nombres','Comptons ensemble.','un=one,deux=two,trois=three,quatre=four,cinq=five,six=six,sept=seven,huit=eight,neuf=nine,dix=ten','Let’s count together.'),
V('Les animaux','Voici des animaux.','le chat=the cat,le chien=the dog,l’oiseau=the bird,le poisson=the fish,la vache=the cow,le cheval=the horse,le lapin=the rabbit,la souris=the mouse','Here are some animals.')]]],
2:[['Les maths et la classe',[E('J’additionne','Additionner, c’est mettre ensemble.',`
Combien font 2 + 3 ?|5|4|6|Compte à partir de 3.|What is 2 + 3?
Combien font 4 + 4 ?|8|7|9|C’est un double.|What is 4 + 4?
Combien font 6 + 3 ?|9|8|10|Compte : 7, 8, 9.|What is 6 + 3?
Combien font 10 − 4 ?|6|5|7|Enlève 4.|What is 10 − 4?
Combien font 7 − 2 ?|5|4|9|Recule de 2.|What is 7 − 2?
Combien font 9 + 5 ?|14|13|15|9 + 1 = 10, puis 4.|What is 9 + 5?
Combien font 12 − 6 ?|6|5|7|La moitié de 12.|What is 12 − 6?`,'Adding means putting together.'),
V('Les formes','Regarde les formes.','un cercle=a circle,un carré=a square,un triangle=a triangle,un rectangle=a rectangle,une étoile=a star,un cœur=a heart,un losange=a diamond,un ovale=an oval','Look at the shapes.'),
V('Dans la classe','Voici la classe.','un livre=a book,un crayon=a pencil,une gomme=an eraser,un sac=a bag,une chaise=a chair,une table=a table,une porte=a door,une fenêtre=a window','This is the classroom.')]]],
3:[['La vie de tous les jours',[V('La famille','Voici ma famille.','la mère=the mother,le père=the father,la sœur=the sister,le frère=the brother,la grand-mère=the grandmother,le grand-père=the grandfather,le bébé=the baby,la tante=the aunt','This is my family.'),
E('Les fois','Multiplier, c’est compter des groupes égaux.',`
Combien font 2 × 4 ?|8|6|10|Deux groupes de 4.|What is 2 × 4?
Combien font 3 × 5 ?|15|8|12|Compte par 5.|What is 3 × 5?
Combien font 4 × 4 ?|16|12|8|4, 8, 12, 16.|What is 4 × 4?
Combien font 5 × 6 ?|30|25|11|Compte par 5.|What is 5 × 6?
Combien font 10 × 7 ?|70|17|60|Ajoute un zéro.|What is 10 × 7?
Combien font 3 × 3 ?|9|6|12|3, 6, 9.|What is 3 × 3?`,'Multiplying is counting equal groups.'),
E('Je lis','Lis et réponds.',`
Léa met son manteau et ses bottes. Il fait ...|froid|chaud|noir|Le manteau garde au chaud.|Léa puts on her coat and boots. It is ...
Tom a un gâteau avec des bougies. C’est ...|sa fête|la nuit|l’école|Les bougies !|Tom has a cake with candles. It is ...
Le chien dort. Le chien est ...|fatigué|content de courir|affamé|Il dort.|The dog is sleeping. The dog is ...
Il pleut. Je prends ...|un parapluie|une luge|des lunettes de soleil|Pour rester au sec.|It is raining. I take ...
Mia boit beaucoup d’eau. Elle a ...|soif|sommeil|froid|On boit quand on a soif.|Mia drinks a lot of water. She is ...
Le soleil brille. Le ciel est ...|bleu|noir|vert|C’est le jour.|The sun is shining. The sky is ...`,'Read and answer.')]]]};
const more={
4:['Les fractions et le temps',`
La moitié de 10, c’est ...|5|2|20|Deux parts égales.|Half of 10 is ...
Le quart de 12, c’est ...|3|4|6|Quatre parts égales.|A quarter of 12 is ...
Il y a combien de minutes dans une heure ?|60|100|30|Soixante.|How many minutes are in an hour?
Combien font 6 × 7 ?|42|36|48|6 × 7 = 42.|What is 6 × 7?
Combien font 56 ÷ 8 ?|7|6|8|8 × 7 = 56.|What is 56 ÷ 8?
Le périmètre d’un carré de côté 5 cm ?|20 cm|25 cm|10 cm|Quatre côtés.|Perimeter of a square with side 5 cm?`,'Fractions and time.'],
5:['Les décimales et la science',`
Combien font 2,5 + 1,5 ?|4|3,5|5|La virgule sépare les unités.|What is 2.5 + 1.5?
Quel nombre est le plus grand ?|0,7|0,65|0,09|Compare les dixièmes.|Which number is greatest?
Quelle planète habitons-nous ?|la Terre|Mars|Vénus|Notre maison.|Which planet do we live on?
L’eau bout à ...|100 °C|50 °C|0 °C|Cent degrés.|Water boils at ...
L’organe qui pompe le sang est ...|le cœur|le poumon|l’estomac|Il bat.|The organ that pumps blood is ...
Les plantes fabriquent leur nourriture avec ...|la lumière|la nuit|le sable|La photosynthèse.|Plants make food using ...`,'Decimals and science.'],
6:['Les rapports et le Canada',`
25 % de 80, c’est ...|20|25|40|Un quart.|25% of 80 is ...
La capitale du Canada est ...|Ottawa|Toronto|Montréal|En Ontario.|The capital of Canada is ...
Le rapport de 2 chats à 6 chiens se simplifie à ...|1 : 3|2 : 3|3 : 1|Divise par 2.|2 cats to 6 dogs simplifies to ...
Combien de provinces y a-t-il au Canada ?|10|13|3|Plus trois territoires.|How many provinces does Canada have?
L’aire d’un rectangle de 6 sur 4 ?|24|20|10|Longueur × largeur.|Area of a 6 by 4 rectangle?
Combien font −3 + 8 ?|5|11|−5|Monte de 8.|What is −3 + 8?`,'Ratios and Canada.'],
7:['L’algèbre et la nature',`
Si x + 7 = 12, alors x = ...|5|19|7|Enlève 7.|If x + 7 = 12, then x = ...
Si 3x = 21, alors x = ...|7|18|24|Divise par 3.|If 3x = 21, then x = ...
La racine carrée de 49 est ...|7|24|9|7 × 7.|The square root of 49 is ...
Un écosystème comprend ...|les êtres vivants et leur milieu|seulement les roches|une seule espèce|Tout est lié.|An ecosystem includes ...
La chaleur va ...|du chaud vers le froid|du froid vers le chaud|nulle part|Toujours ainsi.|Heat moves ...
La somme des angles d’un triangle est ...|180°|90°|360°|Un angle plat.|The angles of a triangle add to ...`,'Algebra and nature.'],
8:['La pensée critique',`
Une source fiable ...|dit d’où vient l’information|crie très fort|cache son auteur|Vérifie l’auteur.|A reliable source ...
La pente de y = 4x + 1 est ...|4|1|5|Le nombre avec x.|The slope of y = 4x + 1 is ...
La cellule est ...|l’unité de base du vivant|un type de roche|une planète|Tout être vivant en a.|The cell is ...
Un fait ...|peut être vérifié|est une préférence|change selon l’humeur|On peut le prouver.|A fact ...
Si a = 3 et b = 4, a² + b² = ...|25|14|49|9 + 16.|If a = 3 and b = 4, a² + b² = ...
Le contraire de « augmenter » est ...|diminuer|ajouter|grandir|Devenir moins.|The opposite of "increase" is ...`,'Critical thinking.']};
for(const g in more){const [t,rows,en]=more[g];imm[g]=[[t,[E(t,'Lis bien, puis choisis.',rows,'Read carefully, then choose.'),
  V('Le vocabulaire','De nouveaux mots.',{4:'toujours=always,jamais=never,souvent=often,parfois=sometimes,avant=before,après=after,beaucoup=a lot,peu=little',5:'la forêt=the forest,la rivière=the river,la montagne=the mountain,le ciel=the sky,la mer=the sea,une île=an island,le désert=the desert,un lac=a lake',6:'le gouvernement=the government,une loi=a law,la paix=peace,un citoyen=a citizen,le vote=the vote,un pays=a country,une ville=a city,la liberté=freedom',7:'cependant=however,donc=so,parce que=because,pourtant=yet,ensuite=next,enfin=finally,par exemple=for example,malgré=despite',8:'une preuve=proof,un argument=an argument,une opinion=an opinion,un résumé=a summary,un enjeu=an issue,un débat=a debate,la recherche=research,un avis=a viewpoint'}[g],'New words.')]]]}
return {english,french:fr,immersion:imm};
})();
