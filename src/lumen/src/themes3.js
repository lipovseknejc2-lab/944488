/* ================= LIBRARY: WIDER WORLD (v0.6) =================
   Structured the same way as before:
     lvl 0  surprise basics (everyone should know)
     lvl 1  general knowledge
     lvl 2  deeper
     lvl 3  hardest
   Every fact was checked against an authoritative reference (UNESCO, Britannica,
   museums, national parks, CERN, Nobel Foundation). Sources are listed per theme.
   Where a story is a traditional anecdote rather than a recorded fact, the text
   says so ("the story goes").                                                  */
Object.assign(SUBJ,{Music:'#9C36B5',Technology:'#1098AD'});
THEMES.push(
/* ---------- GENERAL KNOWLEDGE (lvl 1) ---------- */
{id:'geo-nat',sub:'Geography',lvl:1,title:'Natural wonders',
 lead:'The **driest**, **deepest**, **tallest** and **longest** places nature built, and the stories of the people who live beside them.',
 facts:[
  {ask:'What is the largest hot desert?',k:'The Sahara',g:1,t:'The **Sahara** covers about **9 million km²** of North Africa. Antarctica is a larger desert, but a cold one.'},
  {ask:'Which river carries the most water?',k:'The Amazon',g:2,t:'The **Amazon** carries more water than any other river: roughly **a fifth** of all the fresh water rivers pour into the oceans.'},
  {ask:'What is the world’s highest waterfall?',k:'979 m',g:3,t:'Venezuela’s **Angel Falls** drops **979 m**, the highest uninterrupted waterfall on Earth. It is named after **Jimmie Angel**, a US pilot who flew over it in 1933.'},
  {ask:'How deep is the deepest point of the ocean?',k:'≈ 11 km',g:2,t:'The **Challenger Deep** in the **Mariana Trench** is about **10,900 m** deep: Everest would fit inside with about 2 km of water to spare above its summit.',why:{q:'Why would Everest disappear inside the Challenger Deep?',a:'The trench is about 2 km deeper than Everest is tall',x:['Everest is shorter than people think','The trench is in a warmer ocean','Water makes mountains shrink']}},
  {ask:'What is the largest coral reef system?',k:'Great Barrier Reef',g:1,t:'Australia’s **Great Barrier Reef** stretches over **2,300 km** and is made by tiny animals called **coral polyps**.'},
  {ask:'Who are the traditional owners of Uluru?',k:'The Anangu',g:3,t:'**Uluru** rises about **348 m** above the desert of central Australia. It is sacred to the **Anangu**, who ask visitors not to climb it; climbing was banned in **2019**.'}],
 qs:[{type:'mcq',prompt:'What is the largest hot desert on Earth?',options:['Gobi','Sahara','Kalahari','Atacama'],answer:1,f:0},
  {type:'tf',prompt:'The Amazon carries more water than any other river.',answer:true,f:1},
  {type:'slider',prompt:'How high is Angel Falls, in metres?',min:200,max:1500,step:1,start:600,answer:979,tol:40,unit:' m',f:2},
  {type:'mcq',prompt:'In which trench is the Challenger Deep?',options:['Puerto Rico Trench','Java Trench','Mariana Trench','Tonga Trench'],answer:2,f:3},
  {type:'text',prompt:'Which country is the Great Barrier Reef part of?',accept:['australia'],display:'Australia',placeholder:'Type the country',f:4},
  {type:'mcq',prompt:'Who are the traditional owners of Uluru?',options:['The Māori','The Anangu','The Inuit','The Sámi'],answer:1,f:5}],
 src:['Britannica: Sahara; Amazon River; Angel Falls; Great Barrier Reef','NOAA Ocean Exploration: Challenger Deep','Parks Australia: Uluṟu-Kata Tjuṯa National Park; climb closure 26 October 2019']},

{id:'arc-won',sub:'Architecture',lvl:1,title:'The New Seven Wonders',
 lead:'In **2007** a worldwide public vote named seven new wonders. Each one has a builder, a reason, and a surprise.',
 facts:[
  {ask:'Who had the Taj Mahal built?',k:'Shah Jahan',g:1,t:'Mughal emperor **Shah Jahan** began the **Taj Mahal** in Agra in **1632** as a tomb for his wife **Mumtaz Mahal**, who died in childbirth.'},
  {ask:'Who built Machu Picchu?',k:'The Inca',g:1,t:'**Machu Picchu**, high in Peru’s Andes, was built by the **Inca** in the **15th century**. It became world-famous after **Hiram Bingham**’s visit in **1911**.'},
  {ask:'What is Petra carved into?',k:'Rock cliffs',g:2,t:'**Petra** in Jordan was the capital of the **Nabataeans**. Its tombs and temples, like the **Treasury**, were **carved straight into the rose-red cliffs**.'},
  {ask:'Can you see the Great Wall from the Moon?',k:'No',g:2,t:'The **Great Wall of China** is very long, but only a few metres wide. **No one can see it from the Moon** with the naked eye; that is a myth.',why:{q:'Why can’t the Great Wall be seen from the Moon?',a:'It is long but only a few metres wide',x:['It is painted the colour of sand','Clouds always cover China','The Moon is too bright']}},
  {ask:'When was Christ the Redeemer finished?',k:'1931',g:2,t:'Rio de Janeiro’s **Christ the Redeemer** was completed in **1931**. The statue is **30 m** tall, standing on an **8 m** pedestal.'},
  {ask:'Which people built Chichén Itzá?',k:'The Maya',g:1,t:'**Chichén Itzá** in Mexico was a great **Maya** city. At the equinoxes, shadows on the pyramid **El Castillo** look like a serpent sliding down the stairs.'}],
 qs:[{type:'mcq',prompt:'Who had the Taj Mahal built, and for whom?',options:['Akbar, for his mother','Shah Jahan, for his wife Mumtaz Mahal','Babur, for himself','Aurangzeb, for his daughter'],answer:1,f:0},
  {type:'mcq',prompt:'Which civilisation built Machu Picchu?',options:['Aztec','Maya','Inca','Olmec'],answer:2,f:1},
  {type:'tf',prompt:'Petra’s Treasury was built from bricks brought by camel.',answer:false,f:2},
  {type:'tf',prompt:'The Great Wall of China is visible from the Moon with the naked eye.',answer:false,f:3},
  {type:'mcq',prompt:'In which year was Christ the Redeemer completed?',options:['1889','1912','1931','1960'],answer:2,f:4},
  {type:'multi',prompt:'Which of these are among the New Seven Wonders (2007)?',options:['Petra','Eiffel Tower','Machu Picchu','Chichén Itzá','Stonehenge'],answer:[0,2,3],f:5}],
 src:['UNESCO World Heritage List: Taj Mahal; Historic Sanctuary of Machu Picchu; Petra; The Great Wall; Pre-Hispanic City of Chichen-Itza','Britannica: Christ the Redeemer; Great Wall of China (visibility myth)','New7Wonders Foundation: results announced 7 July 2007']},

{id:'his-egy',sub:'History',lvl:1,title:'Ancient Egypt',
 lead:'Pyramids, a stone that unlocked a lost writing, and a boy king’s tomb found almost untouched.',
 facts:[
  {ask:'For which pharaoh was the Great Pyramid built?',k:'Khufu',g:2,t:'The **Great Pyramid of Giza** was built around **2560 BCE** for the pharaoh **Khufu**. For about **3,800 years** it was the tallest structure people had built.'},
  {ask:'Why is the Rosetta Stone so important?',k:'Same text, 3 scripts',g:2,t:'Found in **1799**, the **Rosetta Stone** carries the **same decree in three scripts**: hieroglyphs, Demotic and ancient Greek. That let **Jean-François Champollion** crack hieroglyphs in **1822**.',why:{q:'Why could the Rosetta Stone unlock hieroglyphs?',a:'It repeats one text in Greek, which scholars could already read',x:['It was a dictionary of hieroglyphs','Champollion found a hidden code','It was written by a Greek teacher']}},
  {ask:'Who found Tutankhamun’s tomb?',k:'Howard Carter',g:2,t:'In **November 1922**, **Howard Carter** found the tomb of the young pharaoh **Tutankhamun** in the Valley of the Kings, still full of treasure.'},
  {ask:'Who was the last active pharaoh of Egypt?',k:'Cleopatra VII',g:2,t:'**Cleopatra VII** was the last active ruler of Ptolemaic Egypt. She died in **30 BCE**, and Egypt became a Roman province.'},
  {ask:'Did Cleopatra live closer to the Moon landing or to the Great Pyramid?',k:'The Moon landing',g:4,t:'Cleopatra was born about **2,500 years after** the Great Pyramid was built, but only about **2,040 years before** the **1969** Moon landing.'}],
 qs:[{type:'mcq',prompt:'For which pharaoh was the Great Pyramid of Giza built?',options:['Ramesses II','Tutankhamun','Khufu','Akhenaten'],answer:2,f:0},
  {type:'multi',prompt:'Which scripts are on the Rosetta Stone?',options:['Hieroglyphs','Latin','Demotic','Ancient Greek','Arabic'],answer:[0,2,3],f:1},
  {type:'mcq',prompt:'Who found Tutankhamun’s tomb in 1922?',options:['Howard Carter','Jean-François Champollion','Flinders Petrie','Napoleon Bonaparte'],answer:0,f:2},
  {type:'tf',prompt:'After Cleopatra VII died, Egypt became a Roman province.',answer:true,f:3},
  {type:'tf',prompt:'Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid.',answer:true,f:4},
  {type:'order',prompt:'Put these in time order, oldest first.',items:['Great Pyramid built','Cleopatra dies','Rosetta Stone found','Tutankhamun’s tomb found'],notes:['c. 2560 BCE','30 BCE','1799','1922'],f:0}],
 src:['Britannica: Pyramids of Giza; Rosetta Stone; Tutankhamun; Cleopatra','British Museum: The Rosetta Stone','Griffith Institute, Oxford: Howard Carter archive']},

{id:'mus-cls',sub:'Music',lvl:1,title:'Classical music',
 lead:'A deaf composer, a child prodigy and the four seasons in sound.',
 facts:[
  {ask:'Which composer wrote the Ninth Symphony while almost deaf?',k:'Beethoven',g:1,t:'**Ludwig van Beethoven** was almost completely **deaf** when his **Ninth Symphony** premiered in Vienna in **1824**. Its “**Ode to Joy**” is now the **anthem of the European Union**.'},
  {ask:'Where was Mozart born?',k:'Salzburg',g:2,t:'**Wolfgang Amadeus Mozart** was born in **Salzburg** in **1756**. He composed from about age **five** and wrote over **600 works** before dying at **35**.'},
  {ask:'Who wrote The Four Seasons?',k:'Vivaldi',g:1,t:'**Antonio Vivaldi**, a Venetian violinist and priest, published **The Four Seasons** in **1725**: four violin concertos that paint spring, summer, autumn and winter.'},
  {ask:'Which ballet did Tchaikovsky premiere in 1877?',k:'Swan Lake',g:2,t:'**Pyotr Ilyich Tchaikovsky**’s ballet **Swan Lake** premiered at Moscow’s **Bolshoi Theatre** in **1877**.'},
  {ask:'Where was Dvořák’s “New World” Symphony first played?',k:'New York',g:3,t:'**Antonín Dvořák** wrote his Ninth Symphony, **“From the New World”**, while living in America. It premiered at **Carnegie Hall, New York**, in **1893**.'},
  {ask:'Which composer had 20 children?',k:'J. S. Bach',g:3,t:'**Johann Sebastian Bach** (1685–1750) had **20 children**, several of them composers. He worked for 27 years as music director in **Leipzig**.'}],
 qs:[{type:'mcq',prompt:'Which composer wrote his Ninth Symphony while almost deaf?',options:['Mozart','Beethoven','Haydn','Bach'],answer:1,f:0},
  {type:'text',prompt:'In which city was Mozart born?',accept:['salzburg'],display:'Salzburg',placeholder:'Type the city',f:1},
  {type:'mcq',prompt:'Who composed The Four Seasons?',options:['Vivaldi','Handel','Chopin','Verdi'],answer:0,f:2},
  {type:'mcq',prompt:'Which ballet by Tchaikovsky premiered in 1877?',options:['The Nutcracker','Giselle','Swan Lake','The Firebird'],answer:2,f:3},
  {type:'tf',prompt:'Dvořák’s “New World” Symphony premiered in New York.',answer:true,f:4},
  {type:'tf',prompt:'The EU anthem comes from Beethoven’s Ninth Symphony.',answer:true,f:0}],
 src:['Britannica: Ludwig van Beethoven; Wolfgang Amadeus Mozart; Antonio Vivaldi; Pyotr Ilyich Tchaikovsky; Antonín Dvořák; Johann Sebastian Bach','European Union: The European anthem','Carnegie Hall archives: 16 December 1893 premiere']},

{id:'art-pnt',sub:'Art history',lvl:1,title:'Famous paintings',
 lead:'Six paintings everyone has seen, and where, when and why they were made.',
 facts:[
  {ask:'Where did Van Gogh paint The Starry Night?',k:'An asylum room',g:2,t:'**Vincent van Gogh** painted **The Starry Night** in **June 1889** from memory of the view from his room at the asylum in **Saint-Rémy-de-Provence**. It hangs in **MoMA**, New York.'},
  {ask:'Who painted The Scream?',k:'Edvard Munch',g:1,t:'Norwegian painter **Edvard Munch** made **The Scream** in **1893**. He made several versions, in paint and pastel.'},
  {ask:'Who made The Great Wave?',k:'Hokusai',g:2,t:'**Katsushika Hokusai**’s woodblock print **The Great Wave off Kanagawa** (around **1831**) shows Mount Fuji tiny beneath a huge wave. Thousands of copies were printed.'},
  {ask:'Who painted The Kiss in gold leaf?',k:'Gustav Klimt',g:2,t:'Vienna’s **Gustav Klimt** painted **The Kiss** in **1907–08**, using real **gold leaf**. It hangs in the **Belvedere** in Vienna.'},
  {ask:'Who painted Girl with a Pearl Earring?',k:'Vermeer',g:2,t:'**Johannes Vermeer** painted **Girl with a Pearl Earring** around **1665** in Delft. It is a *tronie*, a study of a face, not a portrait of a known person.'},
  {ask:'Who painted himself into Las Meninas?',k:'Velázquez',g:3,t:'In **Las Meninas** (**1656**), Spanish court painter **Diego Velázquez** painted **himself at work** beside the young princess, with the king and queen seen in a mirror.'}],
 qs:[{type:'mcq',prompt:'Where did Van Gogh paint The Starry Night?',options:['In Paris','In an asylum in Saint-Rémy','In Amsterdam','In London'],answer:1,f:0},
  {type:'mcq',prompt:'Who painted The Scream?',options:['Edvard Munch','Egon Schiele','Paul Gauguin','Henri Matisse'],answer:0,f:1},
  {type:'tf',prompt:'The Great Wave off Kanagawa is a woodblock print.',answer:true,f:2},
  {type:'text',prompt:'Which shiny material did Klimt use in The Kiss?',accept:['gold','gold leaf'],display:'Gold leaf',placeholder:'Type the material',f:3},
  {type:'mcq',prompt:'In which city did Vermeer paint?',options:['Delft','Antwerp','Venice','Seville'],answer:0,f:4},
  {type:'tf',prompt:'In Las Meninas, Velázquez painted himself.',answer:true,f:5}],
 src:['MoMA: The Starry Night','National Museum of Norway: The Scream','The Met: The Great Wave off Kanagawa','Belvedere, Vienna: The Kiss','Mauritshuis: Girl with a Pearl Earring','Museo del Prado: Las Meninas']},

/* ---------- DEEPER (lvl 2) ---------- */
{id:'tec-comp',sub:'Technology',lvl:2,title:'How computing began',
 lead:'From a program written for a machine never built, to a phone in every pocket.',
 facts:[
  {ask:'Who published the first computer program?',k:'Ada Lovelace',g:3,t:'In **1843** **Ada Lovelace** published notes on Charles Babbage’s planned **Analytical Engine**, including a step-by-step method to compute **Bernoulli numbers**: often called the first computer program.'},
  {ask:'What did Alan Turing describe in 1936?',k:'A universal machine',g:3,t:'In **1936** **Alan Turing** described an imaginary machine that could carry out **any calculation** given the right instructions: the idea behind every computer.'},
  {ask:'Where was the transistor invented?',k:'Bell Labs',g:3,t:'In **1947** at **Bell Labs**, John Bardeen, Walter Brattain and William Shockley built the first **transistor**, the tiny switch inside every chip.'},
  {ask:'Who invented the World Wide Web?',k:'Tim Berners-Lee',g:2,t:'**Tim Berners-Lee** proposed the **World Wide Web** at **CERN** in **1989**; the first website went online in **1991**.'},
  {ask:'When was the first iPhone announced?',k:'2007',g:1,t:'**Steve Jobs** announced the first **iPhone** on **9 January 2007**: a phone, an iPod and an internet device in one.'}],
 qs:[{type:'mcq',prompt:'Who is often credited with the first published computer program?',options:['Ada Lovelace','Grace Hopper','Alan Turing','Charles Babbage'],answer:0,f:0},
  {type:'tf',prompt:'Turing’s 1936 machine was a real computer built in Manchester.',answer:false,f:1},
  {type:'mcq',prompt:'Where was the transistor invented?',options:['IBM','Bell Labs','MIT','Xerox PARC'],answer:1,f:2},
  {type:'mcq',prompt:'Where did Tim Berners-Lee propose the World Wide Web?',options:['Google','CERN','NASA','Stanford'],answer:1,f:3},
  {type:'order',prompt:'Put these in time order.',items:['Lovelace’s program','Turing’s machine','The transistor','The World Wide Web','The iPhone'],notes:['1843','1936','1947','1989','2007'],f:0}],
 src:['Britannica: Ada Lovelace; Alan Turing; Transistor; World Wide Web','CERN: The birth of the Web','Nobel Foundation: Physics 1956','Apple Newsroom: 9 January 2007']},

{id:'his-med',sub:'History',lvl:2,title:'The Middle Ages',
 lead:'Empires, a pandemic and a printing press: the thousand years between Rome and the modern world.',
 facts:[
  {ask:'When was Charlemagne crowned emperor?',k:'800',g:3,t:'On **Christmas Day 800**, Pope Leo III crowned **Charlemagne** emperor in Rome, reviving the idea of a Western empire.'},
  {ask:'How much of Europe did the Black Death kill?',k:'≈ 1/3 to 1/2',g:2,t:'The **Black Death** swept Europe from **1347 to 1351** and killed an estimated **30–50%** of its people.'},
  {ask:'What did Gutenberg’s press make possible?',k:'Mass-printed books',g:2,t:'Around **1440** in Mainz, **Johannes Gutenberg** developed printing with **movable metal type**. His **Bible** (about **1455**) was printed in around 180 copies.'},
  {ask:'What was the largest land empire in one piece?',k:'The Mongol Empire',g:3,t:'Founded by **Genghis Khan** in **1206**, the **Mongol Empire** became the **largest contiguous land empire** in history, from Korea to Eastern Europe.'},
  {ask:'When did Constantinople fall?',k:'1453',g:2,t:'On **29 May 1453**, Ottoman sultan **Mehmed II** took **Constantinople**, ending the Byzantine Empire.'}],
 qs:[{type:'mcq',prompt:'Who crowned Charlemagne emperor in 800?',options:['Pope Leo III','The Byzantine emperor','The King of England','The Caliph'],answer:0,f:0},
  {type:'mcq',prompt:'Roughly what share of Europe’s people died in the Black Death?',options:['5–10%','30–50%','70–80%','Almost all'],answer:1,f:1},
  {type:'text',prompt:'Who developed movable-type printing in Mainz?',accept:['gutenberg','johannes gutenberg'],display:'Johannes Gutenberg',placeholder:'Type the name',f:2},
  {type:'tf',prompt:'The Mongol Empire was the largest contiguous land empire in history.',answer:true,f:3},
  {type:'mcq',prompt:'In which year did Constantinople fall to the Ottomans?',options:['1066','1204','1453','1492'],answer:2,f:4}],
 src:['Britannica: Charlemagne; Black Death; Johannes Gutenberg; Mongol Empire; Fall of Constantinople']},

{id:'lit-wld',sub:'Literature',lvl:2,title:'World novels',
 lead:'A thousand-year-old novel from Japan, a man who wakes up as an insect, and a village that never was.',
 facts:[
  {ask:'Who wrote The Tale of Genji?',k:'Murasaki Shikibu',g:4,t:'**Murasaki Shikibu**, a lady of the Japanese court, wrote **The Tale of Genji** in the **early 1000s**. It is often called the **world’s first novel**.'},
  {ask:'Who wrote Crime and Punishment?',k:'Dostoevsky',g:2,t:'**Fyodor Dostoevsky**’s **Crime and Punishment** (**1866**) follows a poor student in St Petersburg who commits a murder and cannot escape his conscience.'},
  {ask:'Who wrote War and Peace?',k:'Leo Tolstoy',g:1,t:'**Leo Tolstoy**’s **War and Peace** (**1869**) follows Russian families through **Napoleon’s invasion** of 1812.'},
  {ask:'What does Gregor Samsa wake up as?',k:'A giant insect',g:2,t:'In **Franz Kafka**’s **The Metamorphosis** (**1915**), travelling salesman **Gregor Samsa** wakes up transformed into a **giant insect**.'},
  {ask:'Which novel is set in the town of Macondo?',k:'One Hundred Years of Solitude',g:3,t:'**Gabriel García Márquez**’s **One Hundred Years of Solitude** (**1967**) follows the Buendía family in the invented town of **Macondo**. He won the **Nobel Prize in 1982**.'},
  {ask:'Who wrote Faust?',k:'Goethe',g:3,t:'**Johann Wolfgang von Goethe** worked on **Faust**, the scholar who strikes a deal with the devil, for most of his life. **Part One** appeared in **1808**.'}],
 qs:[{type:'mcq',prompt:'Who wrote The Tale of Genji?',options:['Murasaki Shikibu','Sei Shōnagon','Matsuo Bashō','Yukio Mishima'],answer:0,f:0},
  {type:'mcq',prompt:'Who wrote Crime and Punishment?',options:['Tolstoy','Dostoevsky','Chekhov','Pushkin'],answer:1,f:1},
  {type:'tf',prompt:'War and Peace is set during Napoleon’s invasion of Russia.',answer:true,f:2},
  {type:'text',prompt:'Which author wrote The Metamorphosis?',accept:['kafka','franz kafka'],display:'Franz Kafka',placeholder:'Type the author',f:3},
  {type:'mcq',prompt:'In which invented town is One Hundred Years of Solitude set?',options:['Macondo','Comala','Yoknapatawpha','Castle Rock'],answer:0,f:4},
  {type:'tf',prompt:'Goethe’s Faust strikes a deal with the devil.',answer:true,f:5}],
 src:['Britannica: The Tale of Genji; Crime and Punishment; War and Peace; The Metamorphosis; One Hundred Years of Solitude; Faust','Nobel Foundation: Literature 1982']},

/* ---------- HARDEST (lvl 3) ---------- */
{id:'sci-mind',sub:'Physics',lvl:3,title:'Names behind the equations',
 lead:'The people whose names you meet in every science book, and the one idea each is remembered for.',
 facts:[
  {ask:'What is Euler’s identity?',k:'e^iπ + 1 = 0',g:4,t:'**Leonhard Euler**’s identity, **e^iπ + 1 = 0**, links five of maths’ most important numbers in one line.'},
  {ask:'What did young Gauss add up?',k:'1 to 100 = 5,050',g:3,t:'The story goes that schoolboy **Carl Friedrich Gauss** added 1 to 100 in moments: he paired the numbers (1 + 100, 2 + 99…) into **50 pairs of 101**, which makes **5,050**.'},
  {ask:'What did Maxwell show light is?',k:'An electromagnetic wave',g:4,t:'In **1865** **James Clerk Maxwell** unified electricity and magnetism and showed that **light is an electromagnetic wave**.'},
  {ask:'Who won Nobel Prizes in two different sciences?',k:'Marie Curie',g:2,t:'**Marie Skłodowska-Curie** won the **1903 Physics** and **1911 Chemistry** Nobel Prizes: the only person to win in **two different sciences**.'},
  {ask:'What was Schrödinger’s cat meant to show?',k:'Quantum weirdness',g:4,t:'In **1935** **Erwin Schrödinger** imagined a cat that, by quantum rules, would be **both alive and dead** until someone looks: to show how strange those rules are for everyday things.'},
  {ask:'What did Heisenberg’s principle say?',k:'Uncertainty',g:4,t:'**Werner Heisenberg**’s **uncertainty principle** (**1927**): the more precisely you know a particle’s **position**, the less precisely you can know its **momentum**.'}],
 qs:[{type:'mcq',prompt:'Which equation is Euler’s identity?',options:['E = mc²','e^iπ + 1 = 0','a² + b² = c²','F = ma'],answer:1,f:0},
  {type:'slider',prompt:'What is 1 + 2 + 3 + … + 100?',min:1000,max:10000,step:10,start:4000,answer:5050,tol:10,unit:'',f:1},
  {type:'tf',prompt:'Maxwell showed that light is an electromagnetic wave.',answer:true,f:2},
  {type:'mcq',prompt:'In which two sciences did Marie Curie win Nobel Prizes?',options:['Physics and Medicine','Chemistry and Medicine','Physics and Chemistry','Chemistry and Peace'],answer:2,f:3},
  {type:'tf',prompt:'Schrödinger used his cat to show how strange quantum rules look for everyday objects.',answer:true,f:4},
  {type:'mcq',prompt:'Heisenberg’s principle limits how precisely we can know a particle’s…',options:['colour and size','position and momentum','mass and charge','age and speed'],answer:1,f:5}],
 src:['Britannica: Leonhard Euler; Carl Friedrich Gauss (the 1–100 story is a well-known anecdote); James Clerk Maxwell; Schrödinger’s cat; Uncertainty principle','Nobel Foundation: Marie Curie facts']},

/* ---------- BASICS (lvl 0) ---------- */
{id:'b-mus',sub:'Music',lvl:0,basic:1,title:'Music basics',lead:'',
 facts:[{ask:'How many keys does a standard piano have?',k:'88',g:1,t:'A standard modern piano has **88 keys**: **52 white** and **36 black**.'},
  {ask:'How many lines does a musical staff have?',k:'5',g:1,t:'Music is written on a **staff** of **five lines**.'}],
 qs:[{type:'mcq',prompt:'How many keys does a standard piano have?',options:['76','88','92','100'],answer:1,f:0},{type:'mcq',prompt:'How many lines does a musical staff have?',options:['4','5','6','7'],answer:1,f:1}],src:['Britannica: Piano; Staff (music notation)']},
{id:'b-tec',sub:'Technology',lvl:0,basic:1,title:'Tech basics',lead:'',
 facts:[{ask:'What does “www” stand for?',k:'World Wide Web',g:1,t:'**www** stands for the **World Wide Web**.'},
  {ask:'How many bits are in a byte?',k:'8',g:1,t:'A **byte** is **8 bits**: eight 0s or 1s.'}],
 qs:[{type:'text',prompt:'What does “www” stand for?',accept:['world wide web'],display:'World Wide Web',placeholder:'Type the words',f:0},{type:'mcq',prompt:'How many bits are in a byte?',options:['4','8','10','16'],answer:1,f:1}],src:['CERN: The birth of the Web','Britannica: Byte']}
);
