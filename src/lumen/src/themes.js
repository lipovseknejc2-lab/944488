/* ================= THEME LIBRARY =================
   Every fact below was checked against an authoritative source (encyclopaedias,
   official institutions, museums, standards bodies, peer-reviewed or university
   references). Sources are listed per theme. Facts that could not be verified
   were left out. Markup: **text** = highlighted key term.                         */
const SUBJ={Geography:'#0CA678',History:'#D9480F',Politics:'#C2255C',Philosophy:'#7048E8','Art history':'#E8590C',Architecture:'#1C7ED6',Mathematics:'#2F9E44',Physics:'#3B5BDB',Mixed:'#868E96'};
const THEMES=[
/* ---------------- GEOGRAPHY ---------------- */
{id:'geo-ext',sub:'Geography',lvl:1,title:'Earth’s extremes',
 lead:'The **highest**, **deepest** and **largest** places on the planet, and one summit that beats Everest in a surprising way.',
 facts:[
  {ask:'How high is Mount Everest?',k:'8,848.86 m',t:'Mount Everest’s official height, declared jointly by **China and Nepal in December 2020**. It sits on their shared border.'},
  {ask:'Which summit is farthest from Earth’s centre?',k:'Chimborazo',t:'Earth **bulges at the equator**, so Ecuador’s **Chimborazo** reaches farther from Earth’s centre than Everest, even though it is lower above sea level.'},
  {ask:'What is the world’s deepest lake?',k:'1,620 m',t:'Russia’s **Lake Baikal** is the deepest lake on Earth and also the **oldest**, at around **25 million years**.'},
  {ask:'How much fresh water does Baikal hold?',k:'≈ 1/5',t:'Baikal holds about **one-fifth of the fresh water** on Earth’s surface.'},
  {ask:'What is the largest lake by area?',k:'386,400 km²',t:'The **Caspian Sea** is the largest inland body of water. It borders **Russia, Kazakhstan, Turkmenistan, Iran and Azerbaijan**.'},
  {ask:'How much of Earth’s surface is water?',k:'≈ 71%',t:'About **71%** of Earth’s surface is covered by water, nearly all of it ocean.'}
 ],
 qs:[
  {type:'mcq',prompt:'What is the highest mountain above sea level?',options:['K2','Mount Everest','Kangchenjunga','Kilimanjaro'],answer:1,f:0,
   flip:{type:'mcq',prompt:'Which mountain’s summit is farthest from Earth’s centre?',options:['Mount Everest','Chimborazo','Denali','Mont Blanc'],answer:1,f:1}},
  {type:'slider',prompt:'How high is Mount Everest, in metres?',min:6000,max:10000,step:10,start:8000,answer:8849,tol:100,unit:' m',f:0},
  {type:'mcq',prompt:'Which is the deepest lake on Earth?',options:['Lake Superior','Lake Victoria','Lake Baikal','Lake Tanganyika'],answer:2,f:2,
   flip:{type:'mcq',prompt:'Lake Baikal holds about how much of the fresh water on Earth’s surface?',options:['1/50','1/20','1/5','1/2'],answer:2,f:3}},
  {type:'multi',prompt:'Which of these countries border the Caspian Sea?',options:['Iran','Turkey','Kazakhstan','Azerbaijan','Georgia'],answer:[0,2,3],f:4},
  {type:'order',prompt:'Order these lakes by area, largest first.',items:['Caspian Sea','Lake Superior','Lake Victoria','Lake Baikal'],notes:['386,400 km²','82,100 km²','69,484 km²','31,500 km²'],f:4,
   why:'The **Caspian Sea** dwarfs everything else. **Superior** and **Victoria** follow; **Baikal** is smaller in area but by far the **deepest**.'},
  {type:'tf',prompt:'Lake Baikal is the oldest lake on Earth.',answer:true,f:2},
  {type:'tf',prompt:'Everest’s summit is the point farthest from Earth’s centre.',answer:false,f:1},
  {type:'slider',prompt:'About how much of Earth’s surface is covered by water?',min:0,max:100,step:1,start:50,answer:71,tol:5,unit:'%',f:5}
 ],
 src:['Britannica: Mount Everest; Lake Baikal; World’s largest lakes','National Geographic: new height of Everest (2020)','NOAA Ocean Service: highest point from Earth’s centre','UNESCO World Heritage Centre: Lake Baikal','USGS Water Science School']},

{id:'geo-slo',sub:'Geography',lvl:1,title:'Slovenia in a nutshell',
 lead:'A young country with an old mountain at its heart: **independence in 1991**, the **EU in 2004**, the **euro in 2007**.',
 facts:[
  {ask:'When did Slovenia declare independence?',k:'25 June 1991',t:'Slovenia **declared independence from Yugoslavia** on 25 June 1991. Fighting began the next day and lasted about **ten days**.'},
  {ask:'How many voted for independence?',k:'88.2%',t:'In the **December 1990 plebiscite**, 88.2% of the electorate voted for an independent Slovenia.'},
  {ask:'What is Slovenia’s highest peak?',k:'2,864 m',t:'**Triglav**, in the Julian Alps, is Slovenia’s highest mountain and a national symbol.'},
  {ask:'When did Slovenia join NATO and the EU?',k:'2004',t:'Slovenia joined **NATO on 29 March 2004** and the **EU on 1 May 2004**.'},
  {ask:'Which new EU member adopted the euro first?',k:'1 Jan 2007',t:'Slovenia was the **first of the new member states** to adopt the euro, and in 2008 the first to hold the **EU Council presidency**.'},
  {ask:'Where do Slovenia’s big rivers go?',k:'Sava & Drava',t:'Slovenia’s major rivers, the **Sava and the Drava**, flow south-east and eventually join the **Danube**.'}
 ],
 tl:[['Plebiscite on independence',1990,'Dec 1990'],['Declaration of independence',1991,'25 June 1991'],['Slovenia joins the EU',2004,'1 May 2004'],['Slovenia adopts the euro',2007,'1 Jan 2007'],['First EU Council presidency',2008,'Jan–Jun 2008']],
 qs:[
  {type:'text',prompt:'What is the name of Slovenia’s highest mountain?',accept:['triglav'],display:'Triglav',placeholder:'Type the mountain',f:2,
   flip:{type:'slider',prompt:'How high is Triglav, Slovenia’s highest peak, in metres?',min:1500,max:4000,step:1,start:2500,answer:2864,tol:40,unit:' m',f:2}},
  {type:'multi',prompt:'Which countries share a border with Slovenia?',options:['Italy','Austria','Switzerland','Hungary','Croatia','Serbia'],answer:[0,1,3,4],
   why:'Slovenia borders **Italy, Austria, Hungary and Croatia**, and has a short coastline on the **Adriatic Sea**.'},
  {type:'tf',prompt:'Of the countries that joined the EU in 2004, Slovenia was the first to adopt the euro.',answer:true,f:4},
  {type:'mcq',prompt:'In the 1990 plebiscite, about what share of voters chose independence?',options:['52%','67%','88%','99%'],answer:2,f:1},
  {type:'mcq',prompt:'Which river do the Sava and the Drava eventually join?',options:['Rhine','Danube','Po','Vistula'],answer:1,f:5},
  {type:'tf',prompt:'Slovenia joined NATO and the EU in the same year.',answer:true,f:3}
 ],
 src:['Government of Slovenia (gov.si, slovenia.si): Important dates for Slovenia','European Parliament: Slovenia and the enlargement of the EU','EUR-Lex: opinion on Slovenia (1994)','Britannica: History of Slovenia']},

{id:'geo-cap',sub:'Geography',lvl:1,title:'Capitals that surprise',
 lead:'Many capitals are **not the biggest city**. Planned capitals and old compromises explain most of them.',
 facts:[
  {ask:'Is Sydney Australia’s capital?',k:'Canberra',t:'Australia’s capital is **Canberra**, a planned city, not Sydney, the largest.'},
  {ask:'Is Rio Brazil’s capital?',k:'Brasília',t:'Brazil’s capital is **Brasília**, a planned capital, not São Paulo or Rio de Janeiro.'},
  {ask:'Is Istanbul Turkey’s capital?',k:'Ankara',t:'Turkey’s capital is **Ankara**. Istanbul is the largest city but not the capital.'},
  {ask:'Is Lagos Nigeria’s capital?',k:'Abuja',t:'Nigeria’s capital is **Abuja**, not Lagos, the largest city.'}
 ],
 pairs:[['Australia','Canberra','Not Sydney, the largest city.'],['Canada','Ottawa','Not Toronto, the largest city.'],['Brazil','Brasília','Not São Paulo or Rio de Janeiro.'],['Turkey','Ankara','Not Istanbul, the largest city.'],['Switzerland','Bern','Not Zurich, the largest city.'],['Nigeria','Abuja','Not Lagos, the largest city.'],['New Zealand','Wellington','Not Auckland, the largest city.'],['Morocco','Rabat','Not Casablanca, the largest city.'],['Pakistan','Islamabad','Not Karachi, the largest city.'],['Vietnam','Hanoi','Not Ho Chi Minh City, the largest city.']],
 pl:{f:'What is the capital of {a}?',r:'{b} is the capital of which country?',m:'Match each country to its capital.',mr:'Match each capital to its country.'},
 qs:[
  {type:'text',prompt:'What is the capital of Canada?',accept:['ottawa'],display:'Ottawa',placeholder:'Type the city',why:'Canada’s capital is **Ottawa**, not Toronto, the largest city.'},
  {type:'text',prompt:'What is the capital of Switzerland?',accept:['bern','berne'],display:'Bern',placeholder:'Type the city',why:'Switzerland’s capital is **Bern**, not Zurich, the largest city.'}
 ],
 src:['National government websites of each country','Britannica country profiles']},

/* ---------------- HISTORY ---------------- */
{id:'his-rome',sub:'History',lvl:2,title:'Rome: rise and fall',
 lead:'From **Augustus**, the first emperor, to the boy emperor deposed in **476**, and the eastern half that lasted until **1453**.',
 facts:[
  {ask:'When did Augustus become emperor?',k:'27 BCE',t:'Octavian took the name **Augustus** and became the **first Roman emperor**, ruling as *princeps*, “first citizen”.'},
  {ask:'When was Rome sacked by the Visigoths?',k:'410',t:'The **Visigoths sacked Rome in 410**, as the Western empire began to fall.'},
  {ask:'Who was the last Western emperor?',k:'476',t:'The Germanic chieftain **Odoacer** deposed the boy emperor **Romulus Augustulus** in 476, traditionally the end of the Western Roman Empire.'},
  {ask:'What happened to the Eastern empire?',k:'1453',t:'The richer **Eastern Roman Empire** carried on as the **Byzantine Empire** until Constantinople fell to **Mehmed II** on 29 May 1453.'},
  {ask:'When did the Colosseum open?',k:'AD 80',t:'The **Colosseum** opened in Rome in AD 80, more than a century into the age of emperors.'}
 ],
 tl:[['Augustus becomes the first emperor',-27,'27 BCE'],['The Colosseum opens',80,'AD 80'],['The Visigoths sack Rome',410,'410'],['The last Western emperor is deposed',476,'476'],['Hagia Sophia is completed',537,'537'],['Constantinople falls to the Ottomans',1453,'1453']],
 qs:[
  {type:'mcq',prompt:'Who deposed the last Western Roman emperor in 476?',options:['Attila','Odoacer','Alaric','Constantine'],answer:1,f:2,
   flip:{type:'mcq',prompt:'Who was the last emperor of the Western Roman Empire?',options:['Romulus Augustulus','Julius Caesar','Justinian','Nero'],answer:0,f:2}},
  {type:'mcq',prompt:'Before he became Augustus, Rome’s first emperor was known as…',options:['Octavian','Mark Antony','Caligula','Pompey'],answer:0,f:0},
  {type:'tf',prompt:'The whole Roman Empire, east and west, ended in 476.',answer:false,f:3},
  {type:'text',prompt:'Augustus ruled as “princeps”. What does princeps mean?',accept:['first citizen','the first citizen'],display:'First citizen',placeholder:'Two words',f:0},
  {type:'mcq',prompt:'Which Ottoman sultan conquered Constantinople in 1453?',options:['Suleiman','Mehmed II','Osman I','Selim I'],answer:1,f:3}
 ],
 src:['Britannica: Augustus; Roman Empire; Odoacer; Fall of Constantinople','World History Encyclopedia: Odoacer; Western Roman Empire']},

{id:'his-turn',sub:'History',lvl:1,title:'Turning points',
 lead:'Moments that changed how people are **ruled**, how they **die**, and how they **work**: 1215 to 1789.',
 facts:[
  {ask:'When was Magna Carta sealed?',k:'15 June 1215',t:'**King John** sealed Magna Carta at **Runnymede**. Its lasting idea: even the **ruler is subject to the law**.'},
  {ask:'How deadly was the Black Death?',k:'≈ 25 million',t:'About 25 million people are estimated to have died in Europe from plague between **1347 and 1351**.'},
  {ask:'What did Watt add to the steam engine?',k:'1769',t:'**James Watt** patented a **separate condenser** in 1769, making steam engines far more efficient.'},
  {ask:'When was the US Declaration of Independence adopted?',k:'4 July 1776',t:'Congress **adopted** it on 4 July. Delegates began **signing on 2 August 1776**.'},
  {ask:'What happened on 14 July 1789?',k:'14 July 1789',t:'Parisians **stormed the Bastille**, a prison seen as a symbol of royal tyranny, an opening event of the **French Revolution**.'}
 ],
 tl:[['Magna Carta is sealed',1215,'1215'],['The Black Death reaches Europe',1347,'1347'],['Gutenberg’s printing press',1440,'c. 1440'],['Watt patents his separate condenser',1769,'1769'],['US Declaration of Independence',1776,'1776'],['Storming of the Bastille',1789,'1789']],
 qs:[
  {type:'mcq',prompt:'Which English king sealed Magna Carta in 1215?',options:['Henry VIII','King John','Richard I','William I'],answer:1,f:0},
  {type:'tf',prompt:'All the delegates signed the Declaration of Independence on 4 July 1776.',answer:false,f:3},
  {type:'mcq',prompt:'James Watt’s big improvement to the steam engine was…',options:['a separate condenser','the first piston','burning coal instead of wood','the railway locomotive'],answer:0,f:2},
  {type:'mcq',prompt:'The Bastille, stormed in 1789, was…',options:['a royal palace','a prison seen as a symbol of tyranny','the French parliament','a cathedral'],answer:1,f:4},
  {type:'slider',prompt:'About how many people died in Europe in the Black Death (1347–1351)?',min:1,max:100,step:1,start:50,answer:25,tol:5,unit:' million',f:1},
  {type:'tf',prompt:'Magna Carta stated that the king must follow the law.',answer:true,f:0}
 ],
 src:['UK National Archives: Magna Carta','US National Archives: Declaration of Independence; Magna Carta','Britannica: Black Death; James Watt; Storming of the Bastille']},

/* ---------------- POLITICS ---------------- */
{id:'pol-demo',sub:'Politics',lvl:2,title:'The birth of democracy',
 lead:'Athens tied power to **where you lived**, not **who your family was**. Two thousand years later came the **separation of powers**.',
 facts:[
  {ask:'Who is called the father of Athenian democracy?',k:'508 BCE',t:'**Cleisthenes** reformed Athens in 508 BCE, basing politics on **place**, not **family and clan**.'},
  {ask:'How many tribes did he create?',k:'10 tribes',t:'He replaced 4 old blood tribes with **10 local tribes**, each mixing city, coast and hill areas, and enlarged the council (**boule**) to **500 members**.'},
  {ask:'What was his guiding principle?',k:'isonomia',t:'He based his reforms on *isonomia*: **equal rights for all** citizens.'},
  {ask:'Who laid the earlier foundations?',k:'594 BCE',t:'Decades earlier, the archon **Solon** laid the foundations for democracy in Athens.'},
  {ask:'Which three powers should be separate?',k:'1748',t:'In *The Spirit of Laws*, **Montesquieu** argued that **legislative, executive and judicial** powers should be independent to protect liberty.'},
  {ask:'How long did the first Magna Carta last?',k:'10 weeks',t:'Just 10 weeks after it was sealed in 1215, **Pope Innocent III annulled Magna Carta**, and England fell into civil war. Its ideas survived anyway.'}
 ],
 tl:[['Solon’s reforms in Athens',-594,'594 BCE'],['Cleisthenes’ democratic reforms',-508,'508 BCE'],['Magna Carta is sealed',1215,'1215'],['Montesquieu’s The Spirit of Laws',1748,'1748'],['US Declaration of Independence',1776,'1776']],
 qs:[
  {type:'mcq',prompt:'Who is often called “the father of Athenian democracy”?',options:['Pericles','Cleisthenes','Solon','Socrates'],answer:1,f:0,
   flip:{type:'mcq',prompt:'Cleisthenes reorganised Athenian citizens into how many tribes?',options:['4','10','12','30'],answer:1,f:1}},
  {type:'mcq',prompt:'After Cleisthenes, how many members did the Athenian council (boule) have?',options:['50','100','500','1,000'],answer:2,f:1},
  {type:'mcq',prompt:'Isonomia, the principle behind his reforms, means…',options:['rule by the wise','equal rights for all','rule by one person','free trade'],answer:1,f:2},
  {type:'multi',prompt:'Which powers did Montesquieu say should be kept separate?',options:['Legislative','Military','Executive','Religious','Judicial'],answer:[0,2,4],f:4},
  {type:'tf',prompt:'The Pope annulled Magna Carta within months of it being sealed.',answer:true,f:5},
  {type:'tf',prompt:'Under Cleisthenes, political rights were based on family and clan.',answer:false,f:0}
 ],
 src:['Britannica: Cleisthenes of Athens; The Spirit of Laws','World History Encyclopedia: Athenian democracy timeline','US National Archives: Magna Carta']},

{id:'pol-thk',sub:'Politics',lvl:3,title:'Thinkers of power',
 lead:'Five books that still shape how we argue about **power**, **rights** and **the state**.',
 facts:[
  {ask:'When was The Prince published?',k:'1532',t:'Machiavelli wrote **The Prince** in 1513, but it was **published only after his death**, in 1532.'},
  {ask:'Did Machiavelli think good rulers keep power?',k:'Power ≠ goodness',t:'For Machiavelli, **being good does not secure power**; a ruler may need qualities that ordinary morality rejects.'},
  {ask:'How does Hobbes escape chaos?',k:'1651',t:'In **Leviathan**, Hobbes argued that people **hand their rights to a sovereign** through a contract, to escape a lawless war of all against all.'},
  {ask:'What drives each kind of government?',k:'virtue · honour · fear',t:'Montesquieu gave each government a principle: **republic → virtue**, **monarchy → honour**, **despotism → fear**.'}
 ],
 pairs:[['The Prince','Niccolò Machiavelli','Written in 1513, published after his death in 1532.'],['Leviathan','Thomas Hobbes','Published in 1651.'],['The Spirit of Laws','Montesquieu','Published in 1748; argues for the separation of powers.'],['The Social Contract','Jean-Jacques Rousseau','Published in 1762.'],['On Liberty','John Stuart Mill','Published in 1859.'],['The Republic','Plato','Plato outlines an ideal state.']],
 pl:{f:'Who wrote “{a}”?',r:'Which book did {b} write?',m:'Match each book to its author.',mr:'Match each author to a book.'},
 tl:[['The Prince is written',1513,'1513'],['Leviathan',1651,'1651'],['The Spirit of Laws',1748,'1748'],['The Social Contract',1762,'1762'],['On Liberty',1859,'1859']],
 qs:[
  {type:'match',prompt:'Match each type of government to the principle Montesquieu gave it.',left:['Republic','Monarchy','Despotism'],right:['Virtue','Honour','Fear'],f:3},
  {type:'tf',prompt:'The Prince was published while Machiavelli was alive.',answer:false,f:0},
  {type:'mcq',prompt:'In Leviathan, how do people escape the chaos of life without government?',options:['By returning to nature','By handing their rights to a sovereign','By trading freely','By electing judges'],answer:1,f:2},
  {type:'tf',prompt:'Machiavelli argued that a good ruler is automatically a powerful one.',answer:false,f:1}
 ],
 src:['Stanford Encyclopedia of Philosophy: Machiavelli; Sovereignty; Mill','Britannica: The Prince; The Spirit of Laws; Political philosophy']},

{id:'pol-cold',sub:'Politics',lvl:1,title:'The Wall that split Europe',
 lead:'Built **overnight in 1961**, opened on **9 November 1989**: the Berlin Wall stood for **28 years**.',
 facts:[
  {ask:'When did the Berlin Wall go up?',k:'13 Aug 1961',t:'East Germany built the **Berlin Wall on the night of 12–13 August 1961** to stop its people leaving for the West.'},
  {ask:'How many had fled before it was built?',k:'≈ 2.5 million',t:'Between **1949 and 1961** about 2.5 million East Germans fled to the West, many of them skilled workers.'},
  {ask:'When did the Wall open?',k:'9 Nov 1989',t:'On 9 November 1989 East Germany **opened its borders**, and crowds began tearing down the Wall.'},
  {ask:'Who said “tear down this wall”?',k:'1987',t:'In a **1987 Berlin speech**, US President **Ronald Reagan** called on Soviet leader **Mikhail Gorbachev** to “tear down this wall”.'},
  {ask:'When did Germany reunify?',k:'1990',t:'East and West Germany **reunified in 1990**, less than a year after the Wall fell.'}
 ],
 tl:[['The Berlin Wall is built',1961,'1961'],['Reagan: “Tear down this wall”',1987,'1987'],['The Berlin Wall opens',1989,'1989'],['Germany reunifies',1990,'1990'],['Slovenia declares independence',1991,'1991']],
 qs:[
  {type:'tf',prompt:'The Berlin Wall stood for less than 30 years.',answer:true,f:2,why:'It stood from **1961 to 1989**: about **28 years**.'},
  {type:'mcq',prompt:'Why did East Germany build the Berlin Wall?',options:['To defend against an invasion','To stop its own people leaving for the West','To mark a new currency zone','To control floods'],answer:1,f:1},
  {type:'mcq',prompt:'Which US president urged Gorbachev to “tear down this wall”?',options:['John F. Kennedy','Ronald Reagan','Richard Nixon','Bill Clinton'],answer:1,f:3},
  {type:'slider',prompt:'About how many East Germans fled West between 1949 and 1961?',min:0,max:10,step:.1,start:5,answer:2.5,tol:.5,unit:' million',f:1}
 ],
 src:['US Office of the Historian: Fall of Communism in Eastern Europe, 1989','Britannica: Berlin Wall; Berlin crisis of 1961; German reunification','UN Visitor Centre: Berlin Wall']},

/* ---------------- PHILOSOPHY ---------------- */
{id:'phi-greek',sub:'Philosophy',lvl:1,title:'The Greek founders',
 lead:'One chain of teachers, **Socrates → Plato → Aristotle**, and the schools that grew from it.',
 facts:[
  {ask:'Who taught whom?',k:'Socrates → Plato → Aristotle',t:'**Plato** studied under **Socrates** and later taught **Aristotle**.'},
  {ask:'What did Plato found?',k:'c. 387 BCE',t:'Plato founded the **Academy** in Athens, which many consider the **first Western university**.'},
  {ask:'Who did Aristotle tutor?',k:'Alexander',t:'Aristotle spent **20 years** at Plato’s Academy, then became tutor to the young **Alexander the Great**.'},
  {ask:'What school did Aristotle found?',k:'335 BCE',t:'Back in Athens he founded the **Lyceum**; its members were called **Peripatetics**. He also **invented formal logic**.'},
  {ask:'Where does “Stoicism” get its name?',k:'Stoa Poikilē',t:'**Zeno of Citium** founded Stoicism around **300 BCE**, teaching at the **painted porch** (Stoa Poikilē) in Athens.'},
  {ask:'Who were the great Roman-era Stoics?',k:'Seneca · Epictetus · Marcus Aurelius',t:'Later Stoics include **Seneca**, **Epictetus** (a former slave) and the emperor **Marcus Aurelius**, author of the *Meditations*.'}
 ],
 pairs:[['founded the Academy','Plato'],['founded the Lyceum','Aristotle'],['founded Stoicism','Zeno of Citium'],['wrote the Meditations','Marcus Aurelius'],['was a former slave who taught Stoicism','Epictetus']],
 pl:{f:'Who {a}?',r:'What is {b} known for?',m:'Match each thinker to what they did.',mr:'Match each achievement to the thinker.',flipA:true},
 qs:[
  {type:'order',prompt:'Put these in teacher-to-student order.',items:['Socrates','Plato','Aristotle','Alexander the Great'],notes:['Taught Plato','Taught Aristotle','Tutored Alexander','Pupil of Aristotle'],f:0},
  {type:'tf',prompt:'Stoicism is named after a painted porch in Athens.',answer:true,f:4},
  {type:'text',prompt:'Members of Aristotle’s school, the Lyceum, were known as the…',accept:['peripatetics','peripatetic','the peripatetics'],display:'Peripatetics',placeholder:'One word',f:3},
  {type:'mcq',prompt:'How long did Aristotle study at Plato’s Academy?',options:['2 years','5 years','20 years','40 years'],answer:2,f:2}
 ],
 src:['Britannica: Plato; Aristotle; Academy; Stoicism','Stanford Encyclopedia of Philosophy: Stoicism','Internet Encyclopedia of Philosophy: Plato’s Academy; Aristotle']},

{id:'phi-mod',sub:'Philosophy',lvl:2,title:'Modern minds',
 lead:'Doubt, reason and happiness: **Descartes**, **Kant**, **Bentham** and **Mill**.',
 facts:[
  {ask:'Who said “I think, therefore I am”?',k:'1637',t:'**René Descartes** made doubt his method: you can doubt everything except that **you are doubting**, so you must exist (*Discourse on Method*, 1637).'},
  {ask:'When did Kant publish his big critique?',k:'1781',t:'**Immanuel Kant** published the *Critique of Pure Reason* in 1781, asking what reason **can and cannot know**.'},
  {ask:'Who coined “utilitarian”?',k:'1781',t:'**Jeremy Bentham** coined the name “utilitarian” in 1781. Utilitarianism judges actions by whether they **promote happiness**.'},
  {ask:'What were Mill’s “higher pleasures”?',k:'1861',t:'In *Utilitarianism*, **John Stuart Mill** argued that **pleasures of the intellect** are worth more than simple pleasures.'},
  {ask:'What does On Liberty defend?',k:'1859',t:'Mill’s *On Liberty* (1859) defends **individual freedom** of thought and action.'}
 ],
 pairs:[['“I think, therefore I am”','René Descartes'],['Critique of Pure Reason','Immanuel Kant'],['coining the word “utilitarian”','Jeremy Bentham'],['“higher pleasures” of the mind','John Stuart Mill'],['the separation of powers','Montesquieu']],
 pl:{f:'Which thinker is linked to {a}?',r:'{b} is best known for…',m:'Match each idea to its thinker.',mr:'Match each thinker to an idea.',flipA:true},
 tl:[['Descartes’ Discourse on Method',1637,'1637'],['Hobbes’ Leviathan',1651,'1651'],['Kant’s Critique of Pure Reason',1781,'1781'],['Mill’s On Liberty',1859,'1859'],['Mill’s Utilitarianism',1861,'1861']],
 qs:[
  {type:'mcq',prompt:'Utilitarianism judges an action mainly by…',options:['the intention behind it','whether it follows a rule','its consequences for overall happiness','what tradition says'],answer:2,f:2},
  {type:'tf',prompt:'Jeremy Bentham coined the word “utilitarian”.',answer:true,f:2},
  {type:'tf',prompt:'Mill thought all pleasures are equal in value.',answer:false,f:3},
  {type:'mcq',prompt:'What did Descartes find he could not doubt?',options:['That the world exists','That he exists while he is thinking','That his senses are reliable','That mathematics is true'],answer:1,f:0}
 ],
 src:['Stanford Encyclopedia of Philosophy: Bentham; History of Utilitarianism; Mill’s moral and political philosophy','Internet Encyclopedia of Philosophy: Mill: Ethics; Kant','Britannica: Utilitarianism']},

/* ---------------- ART HISTORY ---------------- */
{id:'art-ren',sub:'Art history',lvl:1,title:'Renaissance masters',
 lead:'**Michelangelo**, **Leonardo** and **Raphael**, often working within a few years, and sometimes a few doors, of each other.',
 facts:[
  {ask:'When did Michelangelo paint the Sistine ceiling?',k:'1508–1512',t:'**Pope Julius II** commissioned it. Michelangelo, who saw himself as **mainly a sculptor**, spent about **four years** on it.'},
  {ask:'When did he return to the chapel?',k:'1536–1541',t:'Decades later he painted the **Last Judgment** on the chapel’s altar wall.'},
  {ask:'Where is Leonardo’s Last Supper?',k:'Milan',t:'Leonardo painted the **Last Supper** (1495–98) for **Santa Maria delle Grazie** in Milan. It has badly **deteriorated**.'},
  {ask:'What did Raphael paint nearby?',k:'c. 1509–11',t:'While Michelangelo worked on the ceiling, **Raphael** painted the **School of Athens** in the Vatican’s Stanza della Segnatura.'},
  {ask:'When did Michelangelo carve David?',k:'1501–04',t:'His **David** stands in the **Galleria dell’Accademia, Florence**; his **Pietà** (1499) is in St Peter’s.'},
  {ask:'When was the Mona Lisa painted?',k:'c. 1503–19',t:'Leonardo worked on the **Mona Lisa** over many years.'}
 ],
 pairs:[['Sistine Chapel ceiling','Michelangelo'],['The Last Supper','Leonardo da Vinci'],['School of Athens','Raphael'],['David','Michelangelo'],['Mona Lisa','Leonardo da Vinci'],['Pietà (St Peter’s)','Michelangelo']],
 pl:{f:'Who created the “{a}”?',r:'Which of these is by {b}?',m:'Match each work to its artist.',mr:'Match each artist to a work.'},
 tl:[['Leonardo begins the Last Supper',1495,'1495'],['Michelangelo’s Pietà',1499,'1499'],['Michelangelo completes David',1504,'1504'],['Sistine Chapel ceiling completed',1512,'1512'],['The Last Judgment completed',1541,'1541']],
 qs:[
  {type:'tf',prompt:'Michelangelo thought of himself mainly as a painter.',answer:false,f:0},
  {type:'mcq',prompt:'Which pope commissioned the Sistine Chapel ceiling?',options:['Julius II','Leo X','Sixtus IV','Clement VII'],answer:0,f:0},
  {type:'mcq',prompt:'In which city is Leonardo’s Last Supper?',options:['Florence','Rome','Milan','Venice'],answer:2,f:2},
  {type:'match',prompt:'Match each work to where you can see it.',left:['The Last Supper','David','Sistine Chapel ceiling'],right:['Milan','Florence','Vatican City'],f:4},
  {type:'slider',prompt:'About how many years did Michelangelo spend painting the Sistine ceiling?',min:1,max:10,step:1,start:6,answer:4,tol:0,unit:' years',f:0}
 ],
 src:['Vatican Museums: Sistine Chapel history','Britannica: Sistine Chapel; Michelangelo; Renaissance art','Smarthistory: Ceiling of the Sistine Chapel; School of Athens']},

{id:'art-mod',sub:'Art history',lvl:2,title:'Modern art moments',
 lead:'An **insult** that named a movement, a **scream** that opened Expressionism, and a **mural** against war.',
 facts:[
  {ask:'Which painting named Impressionism?',k:'1872',t:'Monet’s **Impression, Sunrise** gave the movement its name when critic **Louis Leroy** mocked it in 1874.'},
  {ask:'How many Impressionist exhibitions were there?',k:'8 shows',t:'Between **1874 and 1886** the group staged **eight exhibitions** as an alternative to the official Salon.'},
  {ask:'What does The Scream mark?',k:'1893',t:'Munch’s **The Scream** marks a turning point from **Symbolism to Expressionism**. It hangs in the **National Museum, Oslo**.'},
  {ask:'What inspired Guernica?',k:'26 April 1937',t:'The **bombing of Gernika** in the Spanish Civil War inspired **Picasso’s Guernica**, made for the Spanish Pavilion at the **1937 Paris World’s Fair**.'},
  {ask:'Where did Guernica wait for democracy?',k:'1981',t:'Picasso left Guernica at **MoMA, New York** until democracy returned to Spain. It came home in 1981 and hangs in the **Reina Sofía, Madrid**.'},
  {ask:'What melts in Dalí’s famous painting?',k:'1931',t:'In **The Persistence of Memory** (MoMA), hard objects like **watches go limp** in a dreamscape.'}
 ],
 pairs:[['Impression, Sunrise','Claude Monet'],['The Starry Night','Vincent van Gogh'],['The Scream','Edvard Munch'],['Guernica','Pablo Picasso'],['The Persistence of Memory','Salvador Dalí']],
 pl:{f:'Who painted “{a}”?',r:'Which painting is by {b}?',m:'Match each painting to its painter.',mr:'Match each painter to a painting.'},
 tl:[['Impression, Sunrise',1872,'1872'],['The first Impressionist exhibition',1874,'1874'],['The Starry Night',1889,'1889'],['The Scream',1893,'1893'],['The Persistence of Memory',1931,'1931'],['Guernica',1937,'1937']],
 qs:[
  {type:'tf',prompt:'The name “Impressionism” started as a mocking insult.',answer:true,f:0},
  {type:'match',prompt:'Match each painting to the museum that holds it.',left:['Guernica','The Scream (1893)','The Persistence of Memory','Impression, Sunrise'],right:['Reina Sofía, Madrid','National Museum, Oslo','MoMA, New York','Musée Marmottan, Paris'],f:4},
  {type:'mcq',prompt:'Picasso painted Guernica for…',options:['a church in Madrid','the Spanish Pavilion at the 1937 Paris World’s Fair','the Museum of Modern Art','a private collector'],answer:1,f:3},
  {type:'mcq',prompt:'The Scream marks a shift from Symbolism toward…',options:['Cubism','Expressionism','Impressionism','Pop Art'],answer:1,f:2}
 ],
 src:['Britannica: Impression, Sunrise; Impressionism; Guernica','MoMA: The Persistence of Memory; The Starry Night','Museo Reina Sofía: Guernica','Nasjonalmuseet (Oslo): The Scream','Smarthistory: Impression, Sunrise']},

/* ---------------- ARCHITECTURE ---------------- */
{id:'arc-anc',sub:'Architecture',lvl:2,title:'Temples, domes and Gothic light',
 lead:'The **Parthenon**’s columns, **Hagia Sophia**’s floating dome, and the **pointed arch** that let cathedrals soar.',
 facts:[
  {ask:'When was the Parthenon built?',k:'447–432 BCE',t:'Architects **Ictinus and Callicrates** built it under **Pericles**, with the sculptor **Phidias** overseeing. It is the high point of the **Doric order**.'},
  {ask:'How many columns line the Parthenon?',k:'8 × 17',t:'Its colonnade has **8 columns on each end and 17 on each side**.'},
  {ask:'How do you tell Doric from Ionic?',k:'Doric vs Ionic',t:'A **Doric** column has a plain, dish-shaped capital and **no base**. An **Ionic** capital has paired **scrolls**.'},
  {ask:'How fast was Hagia Sophia built?',k:'532–537',t:'Emperor **Justinian I** had it built in under six years, designed by **Anthemius of Tralles and Isidorus of Miletus**. Its huge dome rests on **pendentives**.'},
  {ask:'What has Hagia Sophia been used as?',k:'church → mosque → museum → mosque',t:'A church from **537**, a **mosque from 1453**, a **museum from 1935**, and a **mosque again from 2020**.'},
  {ask:'Where did Gothic architecture begin?',k:'c. 1135–44',t:'The rebuilt east end of the **abbey of Saint-Denis**, near Paris, under **Abbot Suger**, was an early showcase of Gothic: **ribbed vaults, pointed arches and flying buttresses**.'}
 ],
 qs:[
  {type:'multi',prompt:'Which features are typical of Gothic architecture?',options:['Pointed arches','Flying buttresses','Onion domes','Ribbed vaults','Glass curtain walls'],answer:[0,1,3],f:5},
  {type:'order',prompt:'Put Hagia Sophia’s uses in time order.',items:['Orthodox church','Mosque','Museum','Mosque again'],notes:['from 537','from 1453','from 1935','from 2020'],f:4},
  {type:'mcq',prompt:'Which classical order does the Parthenon use?',options:['Ionic','Corinthian','Doric','Tuscan'],answer:2,f:0},
  {type:'tf',prompt:'A Doric column has no base.',answer:true,f:2},
  {type:'mcq',prompt:'Which emperor had Hagia Sophia built in 532–537?',options:['Constantine I','Justinian I','Mehmed II','Theodosius I'],answer:1,f:3},
  {type:'tf',prompt:'Hagia Sophia took more than 50 years to build.',answer:false,f:3},
  {type:'match',prompt:'Match each building to its architect(s).',left:['Parthenon','Hagia Sophia','Sagrada Família','Sydney Opera House'],right:['Ictinus & Callicrates','Anthemius & Isidorus','Antoni Gaudí','Jørn Utzon']}
 ],
 src:['Britannica: Parthenon; Hagia Sophia; Western architecture (Early Gothic)','Smarthistory: Greek architectural orders; Hagia Sophia']},

{id:'arc-mod',sub:'Architecture',lvl:1,title:'Modern icons',
 lead:'A tower for a **revolution’s 100th birthday**, a church **still unfinished**, and an opera house **14 times over budget**.',
 facts:[
  {ask:'Why was the Eiffel Tower built?',k:'1889',t:'Gustave Eiffel built it for the **1889 Exposition Universelle**, marking **100 years since the French Revolution**. It took about **2 years, 2 months and 5 days**.'},
  {ask:'When did the Sagrada Família begin?',k:'19 March 1882',t:'Work began under architect **Francisco de Paula del Villar**. **Gaudí took over in 1883**; it was unfinished at his death in **1926**, and building continues.'},
  {ask:'What was the Bauhaus?',k:'1919–1933',t:'A German school of design and architecture founded by **Walter Gropius**. Members included **Klee, Kandinsky, Breuer and Mies van der Rohe**.'},
  {ask:'How over budget was the Sydney Opera House?',k:'$7M → $102M',t:'**Jørn Utzon** won the 1957 competition. Costs grew from an estimated **$7 million to $102 million**; Utzon resigned in 1966 and it opened on **20 October 1973**.'},
  {ask:'How tall is the Burj Khalifa?',k:'828 m',t:'Dubai’s **Burj Khalifa** is the **world’s tallest building**.'}
 ],
 pairs:[['Eiffel Tower','Gustave Eiffel'],['Sagrada Família','Antoni Gaudí'],['Sydney Opera House','Jørn Utzon'],['Bauhaus building in Dessau','Walter Gropius']],
 pl:{f:'Who designed the {a}?',r:'What did {b} design?',m:'Match each building to its designer.',mr:'Match each designer to a building.'},
 tl:[['Sagrada Família is begun',1882,'1882'],['Eiffel Tower is completed',1889,'1889'],['The Bauhaus is founded',1919,'1919'],['Sydney Opera House opens',1973,'1973'],['Opera House becomes a UNESCO site',2007,'2007']],
 qs:[
  {type:'tf',prompt:'Gaudí was the first architect of the Sagrada Família.',answer:false,f:1},
  {type:'slider',prompt:'How tall is the Burj Khalifa, in metres?',min:300,max:1200,step:1,start:600,answer:828,tol:30,unit:' m',f:4},
  {type:'mcq',prompt:'The Eiffel Tower was built to celebrate…',options:['the end of the Napoleonic Wars','100 years since the French Revolution','the first Paris Metro line','the new century'],answer:1,f:0},
  {type:'mcq',prompt:'The Sydney Opera House’s cost grew from about $7 million to…',options:['$15 million','$40 million','$102 million','$500 million'],answer:2,f:3},
  {type:'multi',prompt:'Who was part of the Bauhaus?',options:['Paul Klee','Wassily Kandinsky','Antoni Gaudí','Ludwig Mies van der Rohe','Claude Monet'],answer:[0,1,3],f:2}
 ],
 src:['Official Eiffel Tower website: key figures; origins','Sagrada Família (official): history of the temple','Britannica: Bauhaus; Sydney Opera House; Antoni Gaudí','UNESCO World Heritage Centre: Sydney Opera House']},

/* ---------------- MATHEMATICS ---------------- */
{id:'mat-prime',sub:'Mathematics',lvl:2,title:'Primes and proof',
 lead:'The atoms of arithmetic, and a **2,300-year-old proof** that they **never run out**.',
 facts:[
  {ask:'What is a prime number?',k:'2, 3, 5, 7, 11…',t:'A **prime** is a whole number greater than 1 that **divides only by 1 and itself**. That is why **1 is not prime**.'},
  {ask:'Do the primes ever run out?',k:'c. 300 BCE',t:'In the *Elements* (Book IX), **Euclid** proved there is **no largest prime**, one of the first known proofs by contradiction.'},
  {ask:'How does Euclid’s proof work?',k:'p₁ × p₂ × … × pₙ + 1',t:'Suppose the primes stop at pₙ. **Multiply them all and add 1.** That number leaves remainder 1 when divided by each of them, so its prime factors must be **new primes**. Contradiction.'},
  {ask:'Why are primes “building blocks”?',k:'12 = 2 × 2 × 3',t:'Every whole number above 1 is a **product of primes in exactly one way**: the fundamental theorem of arithmetic.'},
  {ask:'Who proved π is irrational?',k:'1761',t:'**Johann Lambert** proved that **π is irrational**: it cannot be written as a fraction, and its decimals never repeat.'},
  {ask:'How quickly do primes thin out?',k:'x ÷ ln x',t:'The **prime number theorem** says the count of primes up to x is roughly x ÷ ln x. Primes get **rarer but never stop**.'}
 ],
 qs:[
  {type:'multi',prompt:'Which of these numbers are prime?',options:['2','9','17','21','29','51'],answer:[0,2,4],f:0,why:'**2, 17 and 29** are prime. 9 = 3 × 3, 21 = 3 × 7 and **51 = 3 × 17**.'},
  {type:'tf',prompt:'1 is a prime number.',answer:false,f:0},
  {type:'text',prompt:'How many prime numbers are there from 1 to 10?',accept:['4','four'],display:'4 (2, 3, 5, 7)',placeholder:'Type a number',f:0},
  {type:'mcq',prompt:'Euclid showed there are infinitely many primes by…',options:['checking every number up to a million','assuming a largest prime and reaching a contradiction','drawing primes on a circle','using calculus'],answer:1,f:2},
  {type:'mcq',prompt:'Who proved in 1761 that π is irrational?',options:['Euclid','Johann Lambert','Isaac Newton','Archimedes'],answer:1,f:4},
  {type:'mcq',prompt:'What is 60 written as a product of primes?',options:['2 × 30','2 × 2 × 3 × 5','4 × 15','2 × 3 × 10'],answer:1,f:3},
  {type:'text',prompt:'What is the smallest prime number?',accept:['2','two'],display:'2',placeholder:'Type a number',f:0,why:'**2** is the smallest prime, and the **only even** one.'}
 ],
 src:['Britannica: Prime; Euclid; Prime number theorem','MacTutor History of Mathematics (University of St Andrews): Prime numbers; Squaring the circle','NRICH (University of Cambridge): Introduction to proof by contradiction']},

{id:'mat-geo',sub:'Mathematics',lvl:1,title:'Shapes and constants',
 lead:'Why a triangle always makes **180°**, why **3-4-5** is special, and how big **π**, **e** and **φ** really are.',
 facts:[
  {ask:'What do a triangle’s angles add up to?',k:'180°',t:'On a flat surface the three angles of any triangle add up to **180°**. Each extra side adds another 180°, so a square’s angles total **360°**.'},
  {ask:'What does Pythagoras’ theorem say?',k:'a² + b² = c²',t:'In a **right-angled triangle**, the square of the longest side equals the sum of the squares of the other two. Classic example: **3, 4, 5**.'},
  {ask:'What is the area of a circle?',k:'π r²',t:'A circle’s area is **π × radius²**; its circumference is **2 π r**.'},
  {ask:'How big are the famous constants?',k:'√2 < φ < e < π',t:'**√2 ≈ 1.414**, the golden ratio **φ ≈ 1.618**, **e ≈ 2.718** and **π ≈ 3.142**.'},
  {ask:'What is each angle of a regular hexagon?',k:'120°',t:'A hexagon’s angles total (6 − 2) × 180° = **720°**, so each of six equal angles is **120°**. Three meet at a point to make 360°, so hexagons **tile with no gaps**.'}
 ],
 qs:[
  {type:'order',prompt:'Order these numbers from smallest to largest.',items:['√2','φ (golden ratio)','e','π'],notes:['≈ 1.414','≈ 1.618','≈ 2.718','≈ 3.142'],f:3},
  {type:'mcq',prompt:'A right triangle has short sides 6 and 8. How long is the longest side?',options:['10','12','14','48'],answer:0,f:1,why:'6² + 8² = 36 + 64 = **100**, and √100 = **10**. It is the 3-4-5 triangle, doubled.'},
  {type:'slider',prompt:'What do the interior angles of a hexagon add up to?',min:180,max:1080,step:90,start:360,answer:720,tol:0,unit:'°',f:4},
  {type:'text',prompt:'What do the three angles of a triangle add up to, in degrees?',accept:['180','180 degrees','180deg'],display:'180°',placeholder:'Type a number',f:0},
  {type:'mcq',prompt:'A circle has radius 3. What is its area?',options:['6π','9π','3π','12π'],answer:1,f:2,why:'Area = π r² = π × 3² = **9π**. (6π is the circumference.)'},
  {type:'tf',prompt:'Each interior angle of a regular hexagon is 120°.',answer:true,f:4}
 ],
 src:['Euclid’s Elements (classical geometry, Books I and IX)','NRICH (University of Cambridge)','MacTutor History of Mathematics']},

/* ---------------- PHYSICS ---------------- */
{id:'phy-mot',sub:'Physics',lvl:2,title:'Motion, gravity and light',
 lead:'**Galileo**’s telescope, **Newton**’s three laws, and the one speed that is fixed **exactly by definition**.',
 facts:[
  {ask:'When were Newton’s laws published?',k:'1687',t:'Newton’s **Principia** set out **three laws of motion** and **universal gravitation**, joining physics on Earth and in the sky.'},
  {ask:'What are Newton’s three laws?',k:'Inertia · F = ma · Reaction',t:'1) A body keeps its motion unless a **force** acts. 2) **Force = mass × acceleration**. 3) Every action has an **equal and opposite reaction**.'},
  {ask:'What did Galileo see in January 1610?',k:'4 moons',t:'Through his telescope **Galileo** found **four moons orbiting Jupiter**, proof that not everything circles Earth. He also saw the **phases of Venus**.'},
  {ask:'How fast is light?',k:'299,792,458 m/s',t:'The metre is **defined by light**, so its speed in a vacuum is **exactly** 299,792,458 m/s: about **300,000 km every second**.'},
  {ask:'Why did Newton develop his laws?',k:'ellipses',t:'Newton developed his laws partly to explain why **planetary orbits are ellipses**, not circles.'}
 ],
 qs:[
  {type:'match',prompt:'Match each of Newton’s laws to its idea.',left:['First law','Second law','Third law'],right:['Things keep moving unless a force acts','Force = mass × acceleration','Equal and opposite reaction'],f:1},
  {type:'slider',prompt:'How fast does light travel, in kilometres per second?',min:100000,max:500000,step:1000,start:200000,answer:299792,tol:6000,unit:' km/s',f:3},
  {type:'tf',prompt:'The speed of light in a vacuum is now fixed exactly, by definition.',answer:true,f:3},
  {type:'mcq',prompt:'Which planet’s moons did Galileo discover in 1610?',options:['Saturn','Mars','Jupiter','Venus'],answer:2,f:2},
  {type:'mcq',prompt:'You push a heavy box and a light box with the same force. Which speeds up more?',options:['The heavy box','The light box','Both the same','Neither'],answer:1,f:1,why:'**F = ma**, so a = F ÷ m. With the same force, the **smaller mass gets the bigger acceleration**.'},
  {type:'tf',prompt:'When you push on a wall, the wall pushes back on you just as hard.',answer:true,f:1}
 ],
 src:['Britannica: Principia; Newton’s laws of motion; Galileo','NASA: Planetary motion; Discovery of the Galilean satellites (JPL)','BIPM: The SI Brochure (9th ed.)','NIST: SP 330, the International System of Units']},

{id:'phy-atom',sub:'Physics',lvl:3,title:'Inside the atom',
 lead:'Twenty-five years that cracked matter open: the **electron**, the **nucleus** and **relativity**.',
 facts:[
  {ask:'Who discovered the electron?',k:'1897',t:'**J.J. Thomson** showed that cathode rays are streams of tiny negative particles: **electrons**. Nobel Prize, 1906.'},
  {ask:'What did the gold-foil experiment show?',k:'1911',t:'A few alpha particles fired at **gold foil** bounced almost straight back. **Rutherford** concluded the atom has a tiny, heavy **nucleus**, about **100,000 times smaller** than the atom.'},
  {ask:'What did Einstein publish in 1905?',k:'E = mc²',t:'In 1905 Einstein published **special relativity**, which links mass and energy, plus papers on the **photoelectric effect** and **Brownian motion**.'},
  {ask:'What is gravity in general relativity?',k:'1915',t:'**General relativity** treats gravity not as a pull at a distance but as the **curving of space-time**.'},
  {ask:'What did Einstein win his Nobel Prize for?',k:'1921',t:'Einstein’s Nobel Prize was for explaining the **photoelectric effect**, **not for relativity**.'},
  {ask:'Who discovered radioactivity?',k:'1896',t:'**Henri Becquerel** discovered radioactivity in 1896; the word itself was coined by **the Curies**.'}
 ],
 pairs:[['discovering the electron','J.J. Thomson'],['discovering the atomic nucleus','Ernest Rutherford'],['the theory of relativity','Albert Einstein'],['discovering radioactivity','Henri Becquerel']],
 pl:{f:'Who is credited with {a}?',r:'What is {b} credited with?',m:'Match each scientist to the discovery.',mr:'Match each discovery to the scientist.',flipA:true},
 tl:[['Radioactivity is discovered',1896,'1896'],['The electron is discovered',1897,'1897'],['Special relativity',1905,'1905'],['The atomic nucleus',1911,'1911'],['General relativity',1915,'1915'],['Einstein’s Nobel Prize',1921,'1921']],
 qs:[
  {type:'tf',prompt:'Einstein won his Nobel Prize for the theory of relativity.',answer:false,f:4},
  {type:'mcq',prompt:'In Rutherford’s experiment, alpha particles were fired at…',options:['gold foil','a glass prism','liquid mercury','a magnet'],answer:0,f:1},
  {type:'mcq',prompt:'Compared with the whole atom, the nucleus is about…',options:['half the size','10 times smaller','100,000 times smaller','the same size'],answer:2,f:1},
  {type:'mcq',prompt:'In general relativity, gravity is…',options:['a force carried by light','the curving of space-time','magnetism between planets','an illusion of motion'],answer:1,f:3},
  {type:'text',prompt:'Which particle did J.J. Thomson discover in 1897?',accept:['electron','electrons','the electron'],display:'The electron',placeholder:'One word',f:0}
 ],
 src:['NobelPrize.org: The Nobel Prizes in Physics 1901–2000','Britannica: Atomic model; Relativity; J.J. Thomson; Albert Einstein','American Physical Society: A brief review of 20th-century physics','NASA HEASARC: history timeline']},

/* ---------------- MIXED (from the beta) ---------------- */
{id:'mix-start',sub:'Mixed',lvl:1,title:'Surprising starters',
 lead:'Myths, misconceptions and **one fact about your own brain** to start your tree.',
 facts:[
  {ask:'Which planet spins fastest?',k:'≈ 10 hours',t:'**Jupiter** turns once in about 10 hours, the shortest day of any planet, even though it is the largest.'},
  {ask:'Which study methods work best?',k:'Test + space',t:'A major review (Dunlosky et al., 2013) rated **self-testing** and **spaced practice** most effective. Rereading and highlighting help much less.'}
 ],
 qs:[
  {type:'mcq',prompt:'Which planet has the shortest day?',options:['Mercury','Earth','Jupiter','Venus'],answer:2,f:0},
  {type:'tf',prompt:'The Great Wall of China can be seen from the Moon with the naked eye.',answer:false,why:'The Moon is about **384,000 km** away; from there no human-made structure can be seen unaided. The wall is long but only **a few metres wide**.'},
  {type:'multi',prompt:'Which of these animals are mammals?',options:['Dolphin','Shark','Bat','Penguin','Platypus'],answer:[0,2,4],why:'**Dolphins, bats and the platypus** are mammals; the platypus even **lays eggs**. Sharks are fish and penguins are birds.'},
  {type:'text',prompt:'What is the chemical symbol for gold?',accept:['au'],display:'Au',placeholder:'Type the symbol',why:'**Au** comes from Latin *aurum*. Silver is **Ag** (*argentum*), iron is **Fe** (*ferrum*).'},
  {type:'mcq',prompt:'Which organ uses about 20% of your body’s energy but is only about 2% of your weight?',options:['Heart','Liver','Brain','Lungs'],answer:2,why:'Your **brain** is about 2% of body weight but uses roughly **20% of its energy**, even at rest.'},
  {type:'tf',prompt:'Lightning never strikes the same place twice.',answer:false,why:'Lightning often hits the same spot. New York’s **Empire State Building** is struck around **20 times a year**.'},
  {type:'slider',prompt:'How many bones does an adult human have?',min:100,max:400,step:1,start:250,answer:206,tol:10,unit:'',why:'An adult has **206 bones**. Babies start with around 300 parts that fuse as they grow.'},
  {type:'multi',prompt:'Which study methods does research rate as most effective?',options:['Testing yourself','Rereading your notes','Spreading study over several days','Highlighting key lines'],answer:[0,2],f:1},
  {type:'mcq',prompt:'Who wrote the novel “Nineteen Eighty-Four”?',options:['Aldous Huxley','George Orwell','Ray Bradbury','Ernest Hemingway'],answer:1,why:'**George Orwell** published it in **1949**, giving us “Big Brother”. Huxley wrote *Brave New World*.'}
 ],
 src:['NASA Solar System Exploration','USGS; US National Weather Service','Dunlosky et al. (2013), Psychological Science in the Public Interest']}
];
