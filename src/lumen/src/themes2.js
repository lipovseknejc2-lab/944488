/* ================= LIBRARY: NEW BRANCHES (v0.4) =================
   Same rules as before: every fact was checked against an official or
   authoritative source (central banks, EU law, NASA/ESA, Britannica, national
   governments, university and museum references). Sources are listed per theme.
   New fields:
     g     how widely known a fact is, 1 (nearly everyone) … 5 (specialist).
           It sets the question's difficulty on Lumen's 0–10 scale.
     why   a "why" question built from the fact: {q, a, x:[wrong reasons]}.
     basic marks the hidden "basics" themes used as surprise anchors.
   Markup in teaching text: **key term**, !!watch out!!, __context__, ~aside~. */
Object.assign(SUBJ,{Economics:'#E67700','Money & life':'#0B7285',Biology:'#5C940D',Chemistry:'#AE3EC9',Astronomy:'#364FC7',Literature:'#A61E4D'});
THEMES.push(
/* ---------------- ECONOMICS ---------------- */
{id:'eco-mkt',sub:'Economics',lvl:1,title:'How markets work',
 lead:'Why prices move: **scarcity**, **choices** and the meeting of **supply and demand**.',
 facts:[
  {ask:'What is opportunity cost?',k:'The next-best option you give up',g:2,t:'Every choice has a hidden price: the **opportunity cost** is the value of the **best alternative you gave up**. An evening studying costs you the evening out.',
   why:{q:'Why does every choice have an opportunity cost?',a:'Because time and money are scarce, choosing one thing means giving up another',x:['Because the government taxes every decision','Because prices always rise over time','Because banks charge interest on choices']}},
  {ask:'What usually happens to price when demand rises and supply stays the same?',k:'Price rises',g:2,t:'More buyers chasing the **same amount** of a good pushes its **price up**. That is the law of **supply and demand**.',
   why:{q:'Why do concert tickets cost more when a star is suddenly popular?',a:'Demand rises while the number of seats stays fixed',x:['Venues must charge more by law','Popular music costs more to play','Ticket printing costs more']}},
  {ask:'Who wrote The Wealth of Nations, and when?',k:'Adam Smith, 1776',g:3,t:'Scottish philosopher **Adam Smith** published **The Wealth of Nations in 1776**. It is often called the founding book of modern economics.'},
  {ask:'What does GDP measure?',k:'Total value of final goods and services',g:3,t:'**Gross domestic product** is the total market value of all **final goods and services produced** in a country in a period, usually a year or a quarter.',
   why:{q:'Why does GDP count only final goods, not every part along the way?',a:'To avoid counting the same value twice',x:['Because parts are tax-free','Because parts are made abroad','Because final goods are cheaper']}},
  {ask:'What is inflation?',k:'A general rise in prices',g:2,t:'**Inflation** is a general, sustained rise in prices, so each euro **buys less** than before. Falling prices are called **deflation**.'}
 ],
 qs:[
  {type:'mcq',prompt:'You choose to study instead of going to a concert. What is your opportunity cost?',options:['The concert you gave up','The price of your books','Nothing, studying is free','The concert ticket’s tax'],answer:0,f:0},
  {type:'mcq',prompt:'Demand for a product rises, but supply stays the same. What usually happens to its price?',options:['It rises','It falls','It stays the same','It becomes zero'],answer:0,f:1,
   flip:{type:'mcq',prompt:'Supply of a product suddenly falls, demand stays the same. What usually happens to its price?',options:['It rises','It falls','It stays exactly the same','It halves'],answer:0,f:1}},
  {type:'mcq',prompt:'Who wrote The Wealth of Nations (1776)?',options:['Adam Smith','Karl Marx','John Maynard Keynes','David Ricardo'],answer:0,f:2},
  {type:'tf',prompt:'GDP measures the total value of final goods and services produced in a country.',answer:true,f:3},
  {type:'tf',prompt:'During inflation, the same amount of money buys more than before.',answer:false,f:4},
  {type:'slider',prompt:'In what year was The Wealth of Nations published?',min:1700,max:1850,step:1,start:1780,answer:1776,tol:5,unit:'',f:2}
 ],
 src:['Britannica: Opportunity cost; Supply and demand; Adam Smith; Gross domestic product','European Central Bank: What is inflation? (ECB Explainers)','IMF Finance & Development: Back to Basics series']},

{id:'eco-cb',sub:'Economics',lvl:2,title:'Central banks and the euro',
 lead:'Who looks after the euro, what **2%** means, and why **interest rates** move prices.',
 facts:[
  {ask:'What inflation rate does the ECB aim for?',k:'2% over the medium term',g:3,t:'Since its **2021 strategy review**, the ECB aims for **2% inflation over the medium term**, and the target is **symmetric**: too low is as bad as too high.',
   why:{q:'Why does the ECB aim for 2% inflation rather than 0%?',a:'A small positive rate gives a safety margin against harmful deflation',x:['Because 0% inflation is illegal in the EU','Because prices must double every ten years','Because banks set the target for the ECB']}},
  {ask:'How many EU countries use the euro (2026)?',k:'21',g:3,t:'**Bulgaria** joined on **1 January 2026**, becoming the **21st** member of the euro area.'},
  {ask:'When did euro notes and coins enter circulation?',k:'1 January 2002',g:3,t:'The euro was launched for accounts and markets on **1 January 1999**; **cash** followed on **1 January 2002**.'},
  {ask:'Where is the European Central Bank?',k:'Frankfurt',g:3,t:'The ECB, set up in **1998**, has its headquarters in **Frankfurt am Main**, Germany.'},
  {ask:'What do higher interest rates usually do to inflation?',k:'They help bring it down',g:4,t:'Higher rates make **borrowing dearer** and **saving more attractive**, so spending slows and price rises ease over time.',
   why:{q:'Why do central banks raise interest rates when inflation is high?',a:'Dearer borrowing cools spending, which eases pressure on prices',x:['Higher rates print more money','Higher rates lower all taxes','Higher rates make imports free']}},
  {ask:'Which price index does the ECB use?',k:'HICP',g:5,t:'Euro-area inflation is measured with the **Harmonised Index of Consumer Prices (HICP)**, comparable across all member countries.'}
 ],
 qs:[
  {type:'slider',prompt:'What inflation rate does the ECB aim for over the medium term?',min:0,max:6,step:.5,start:3,answer:2,tol:0,unit:'%',f:0},
  {type:'tf',prompt:'The ECB’s 2% target is a ceiling: any inflation below 2% is always fine.',answer:false,f:0},
  {type:'mcq',prompt:'Which country became the euro area’s 21st member on 1 January 2026?',options:['Bulgaria','Romania','Poland','Czechia'],answer:0,f:1},
  {type:'mcq',prompt:'In which city is the European Central Bank?',options:['Frankfurt','Brussels','Luxembourg','Strasbourg'],answer:0,f:3},
  {type:'mcq',prompt:'When did euro banknotes and coins first circulate?',options:['1 Jan 2002','1 Jan 1999','1 Jan 1992','1 Jan 2007'],answer:0,f:2,
   flip:{type:'mcq',prompt:'The euro first existed only in accounts and markets. From which date?',options:['1 Jan 1999','1 Jan 2002','1 Jan 1995','1 Jan 2004'],answer:0,f:2}},
  {type:'mcq',prompt:'A central bank raises interest rates. What does it usually hope happens to inflation?',options:['It falls','It rises','Nothing','It doubles'],answer:0,f:4}
 ],
 tl:[['Euro launched in accounts and markets',1999,'1999'],['Euro cash enters circulation',2002,'2002'],['Slovenia adopts the euro',2007,'2007'],['ECB adopts symmetric 2% target',2021,'2021'],['Bulgaria joins the euro',2026,'2026']],
 src:['ECB: Monetary policy strategy statement (8 July 2021)','ECB press release: Bulgaria introduces the euro (1 January 2026)','ECB: Our history; The euro banknotes','ECB: Measuring inflation – the HICP']},

{id:'eco-ideas',sub:'Economics',lvl:3,title:'Crashes, crises and big ideas',
 lead:'From the **1929 crash** to **Bretton Woods** and **2008**: the ideas born from economic shocks.',
 facts:[
  {ask:'What event in October 1929 opened the Great Depression?',k:'Wall Street Crash',g:3,t:'The **Wall Street Crash of October 1929** marked the start of the **Great Depression**, the worst economic slump of the industrial world.'},
  {ask:'Which 1936 book argued governments should boost demand in a slump?',k:'Keynes’s General Theory',g:4,t:'**John Maynard Keynes** published **The General Theory of Employment, Interest and Money in 1936**, arguing that weak demand could keep unemployment high.',
   why:{q:'Why did Keynes argue governments should spend in a deep slump?',a:'When private demand collapses, public spending can replace it and support jobs',x:['Because governments never pay back debt','Because spending always lowers prices','Because markets are illegal in slumps']}},
  {ask:'Which 1944 conference created the IMF and World Bank?',k:'Bretton Woods',g:4,t:'At **Bretton Woods**, New Hampshire, in **July 1944**, 44 nations agreed the post-war system that created the **IMF** and the **World Bank**.'},
  {ask:'What did Ricardo explain in 1817?',k:'Comparative advantage',g:5,t:'**David Ricardo** (1817) showed that two countries both gain from trade if each specialises where its **opportunity cost is lower**: **comparative advantage**.',
   why:{q:'Why can two countries both gain from trade even if one is better at everything?',a:'Each specialises where its opportunity cost is lowest, so total output rises',x:['Because trade always weakens the stronger country','Because tariffs pay for both','Because money is printed for exports']}},
  {ask:'Which bank’s collapse in September 2008 deepened the financial crisis?',k:'Lehman Brothers',g:4,t:'**Lehman Brothers** filed for bankruptcy on **15 September 2008**, the largest bankruptcy in US history at the time.'},
  {ask:'In which year did German hyperinflation peak?',k:'1923',g:4,t:'In **1923**, prices in Weimar Germany rose so fast that money was nearly worthless; a new currency, the **Rentenmark**, ended it.'}
 ],
 qs:[
  {type:'mcq',prompt:'Who wrote The General Theory of Employment, Interest and Money (1936)?',options:['John Maynard Keynes','Milton Friedman','Adam Smith','Friedrich Hayek'],answer:0,f:1},
  {type:'mcq',prompt:'Which two institutions were created at Bretton Woods in 1944?',options:['IMF and World Bank','EU and ECB','UN and NATO','WTO and OECD'],answer:0,f:2},
  {type:'tf',prompt:'Comparative advantage means a country should only trade if it is better at everything.',answer:false,f:3},
  {type:'mcq',prompt:'Which bank filed for bankruptcy on 15 September 2008?',options:['Lehman Brothers','Goldman Sachs','Deutsche Bank','Northern Rock'],answer:0,f:4},
  {type:'mcq',prompt:'Germany’s hyperinflation peaked in which year?',options:['1923','1929','1933','1945'],answer:0,f:5}
 ],
 tl:[['Ricardo explains comparative advantage',1817,'1817'],['German hyperinflation peaks',1923,'1923'],['Wall Street Crash',1929,'1929'],['Keynes publishes the General Theory',1936,'1936'],['Bretton Woods conference',1944,'1944'],['Lehman Brothers collapses',2008,'2008']],
 src:['Britannica: Great Depression; Keynesian economics; Bretton Woods Conference; Comparative advantage','IMF: History of the IMF','Federal Reserve History: The Great Depression; The Fall of Lehman Brothers','Deutsche Bundesbank: The 1923 hyperinflation']},

/* ---------------- MONEY & LIFE (personal finance) ---------------- */
{id:'fin-basic',sub:'Money & life',lvl:1,title:'Your money, the basics',
 lead:'**Budgets**, **net pay**, **emergency funds** and the three questions that test money sense worldwide.',
 facts:[
  {ask:'What is net pay?',k:'Pay after tax and contributions',g:2,t:'**Gross pay** is what you earn; **net pay** is what reaches your account after **income tax and social contributions** are taken off.'},
  {ask:'What is an emergency fund for?',k:'Unexpected costs without borrowing',g:2,t:'An **emergency fund** is savings kept for surprises, like a repair or losing a job, so you do not need **expensive debt**.',
   why:{q:'Why keep an emergency fund instead of using a credit card for surprises?',a:'Card debt charges high interest; savings cover the shock for free',x:['Credit cards cannot pay for repairs','Savings earn more than any investment','Banks require an emergency fund by law']}},
  {ask:'€100 earns 2% a year for 5 years. More or less than €102?',k:'More than €102',g:3,t:'This is the first of the **“Big Three”** questions (Lusardi & Mitchell). Interest is earned **every year**, so after 5 years you have about **€110**, far more than €102.',
   why:{q:'Why is the answer more than €102?',a:'You earn 2% every year, and each year’s interest also earns interest',x:['Because banks add a bonus after five years','Because inflation adds to savings','Because interest is paid only once']}},
  {ask:'Inflation 2%, savings interest 1%: after a year can you buy more or less?',k:'Less',g:3,t:'The second **Big Three** question. If prices rise **faster** than your interest, your money’s **buying power falls**.'},
  {ask:'Is one company’s stock usually safer than a stock fund?',k:'No, a fund is usually safer',g:3,t:'The third **Big Three** question. A fund holds **many companies**, so one failure hurts less: **diversification**.'},
  {ask:'What is a budget?',k:'A plan for income and spending',g:1,t:'A **budget** plans where your money goes: what comes **in**, what goes **out**, and what you **save**.'}
 ],
 qs:[
  {type:'mcq',prompt:'You put €100 in a savings account at 2% a year. After 5 years, how much is there?',options:['More than €102','Exactly €102','Less than €102'],answer:0,f:2},
  {type:'mcq',prompt:'Your savings earn 1% a year, while inflation is 2%. After one year, your money buys…',options:['Less than today','More than today','Exactly the same'],answer:0,f:3},
  {type:'tf',prompt:'Buying a single company’s stock usually gives a safer return than a stock fund.',answer:false,f:4},
  {type:'mcq',prompt:'Your contract says €2,000 a month, but €1,450 reaches your account. What is the €1,450 called?',options:['Net pay','Gross pay','Bonus','Overtime'],answer:0,f:0,
   flip:{type:'mcq',prompt:'Pay before tax and contributions are deducted is called…',options:['Gross pay','Net pay','Take-home pay','Allowance'],answer:0,f:0}},
  {type:'tf',prompt:'An emergency fund helps you avoid expensive debt when something unexpected happens.',answer:true,f:1},
  {type:'mcq',prompt:'A plan of your income, spending and saving is called…',options:['A budget','A mortgage','A dividend','A pension'],answer:0,f:5}
 ],
 src:['Lusardi & Mitchell: Financial Literacy around the World (J. Pension Econ. Finance, 2011); Stanford IFDM “The Big Three”','OECD/INFE: Core competencies framework on financial literacy for adults','European Commission: Financial literacy']},

{id:'fin-credit',sub:'Money & life',lvl:2,title:'Borrowing and interest',
 lead:'How **interest compounds**, why the **APR** matters, and what the EU guarantees on your savings.',
 facts:[
  {ask:'What is compound interest?',k:'Interest on interest',g:3,t:'**Compound interest** is interest earned on both your money **and the interest already added**, so growth speeds up over time.'},
  {ask:'At 6% a year, roughly how long until money doubles?',k:'≈ 12 years',g:4,t:'The **Rule of 72**: divide 72 by the yearly rate. **72 ÷ 6 = 12 years**. It is an approximation for **compound** growth.',
   why:{q:'Why does the Rule of 72 only work for compound interest?',a:'Doubling comes from growth on growth, which simple interest does not have',x:['Because 72 is the legal maximum rate','Because banks round every rate to 72','Because simple interest never doubles money']}},
  {ask:'What does the APR on a loan show?',k:'Total yearly cost of credit',g:4,t:'Under EU consumer-credit law, lenders must show the **annual percentage rate of charge (APR)**: the **total cost of the credit** (interest and fees) as a yearly percentage, so offers can be **compared**.',
   why:{q:'Why compare loans by APR rather than by the interest rate alone?',a:'APR includes fees as well as interest, so it shows the full cost',x:['APR is always the lower number','Interest rates are secret by law','APR is set by the ECB']}},
  {ask:'How much of your bank deposits does the EU guarantee?',k:'€100,000 per bank',g:4,t:'EU rules protect deposits **up to €100,000 per depositor, per bank**, through national **deposit guarantee schemes** funded by the banks.'},
  {ask:'What happens if you pay only the minimum on a credit card?',k:'Debt shrinks slowly; interest piles up',g:3,t:'Paying only the **minimum** leaves most of the balance to keep **charging interest**, so the debt can take years to clear and cost far more.'}
 ],
 qs:[
  {type:'slider',prompt:'Rule of 72: at 8% a year, about how many years until your money doubles?',min:2,max:20,step:1,start:10,answer:9,tol:0,unit:' years',f:1},
  {type:'mcq',prompt:'Which number tells you the total yearly cost of a loan, including fees?',options:['APR (annual percentage rate of charge)','The monthly payment','The loan amount','The bank’s profit'],answer:0,f:2},
  {type:'mcq',prompt:'Up to how much per depositor and per bank are EU savings guaranteed?',options:['€100,000','€10,000','€50,000','€1,000,000'],answer:0,f:3},
  {type:'tf',prompt:'Compound interest means earning interest on interest you already earned.',answer:true,f:0,
   flip:{type:'tf',prompt:'Simple interest pays interest on earlier interest too.',answer:false,f:0}},
  {type:'tf',prompt:'Paying only the minimum on a credit card clears the debt quickly and cheaply.',answer:false,f:4}
 ],
 src:['Directive 2008/48/EC on credit agreements for consumers, Art. 3 and 19 (APR)','European Commission & EBA: Deposit guarantee schemes (€100,000)','U.S. SEC Investor.gov: Rule of 72; compound interest','Federal Reserve Bank of St. Louis: How does compound interest work?']},

{id:'fin-invest',sub:'Money & life',lvl:3,title:'Investing and risk',
 lead:'**Shares**, **bonds** and **funds**: what you own, what you lend, and why **spreading risk** works.',
 facts:[
  {ask:'What does a share (stock) give you?',k:'Part-ownership of a company',g:3,t:'A **share** is a slice of **ownership** in a company. Its value rises and falls with the company and the market.'},
  {ask:'What is a bond?',k:'A loan to a government or company',g:4,t:'Buying a **bond** means **lending money** to a government or company, which promises to pay **interest** and return the money later.'},
  {ask:'What does an index fund do?',k:'Tracks a whole market index',g:4,t:'An **index fund** holds the shares in an index, like the **Euro Stoxx 50**, to match the market’s return at **low cost**.'},
  {ask:'Higher possible return usually means…',k:'Higher risk',g:3,t:'**Risk and return go together**: investments that can earn more can usually **lose more** too.',
   why:{q:'Why do riskier investments tend to offer higher returns?',a:'Investors demand extra reward for accepting a bigger chance of loss',x:['The law guarantees risky investments','Risky companies always grow faster','Banks top up risky returns']}},
  {ask:'Does past performance guarantee future returns?',k:'No',g:3,t:'Regulators require the warning that **past performance is not a reliable indicator of future results**.'},
  {ask:'Why do fees matter so much over decades?',k:'They compound too',g:4,t:'A yearly fee is taken **every year**, so like interest it **compounds**: a small percentage can eat a large share of long-term growth.'}
 ],
 qs:[
  {type:'mcq',prompt:'Buying a bond means you…',options:['Lend money and receive interest','Own part of a company','Insure your savings','Borrow from the bank'],answer:0,f:1,
   flip:{type:'mcq',prompt:'Buying a share means you…',options:['Own part of a company','Lend money to a government','Open a savings account','Guarantee a fixed return'],answer:0,f:0}},
  {type:'tf',prompt:'Investments with higher possible returns usually carry higher risk.',answer:true,f:3},
  {type:'tf',prompt:'If a fund grew 20% last year, it is guaranteed to grow this year.',answer:false,f:4},
  {type:'mcq',prompt:'A fund that simply holds all the companies in a market index is called…',options:['An index fund','A hedge fund','A savings bond','A pension'],answer:0,f:2},
  {type:'mcq',prompt:'Why can a 1.5% yearly fee cost so much over 30 years?',options:['It compounds, like interest','It is charged only once','It grows with inflation only','It is tax-free'],answer:0,f:5}
 ],
 src:['ESMA & EU PRIIPs Regulation: key information documents and performance warnings','U.S. SEC Investor.gov: Stocks; Bonds; Index funds; How fees and expenses affect your portfolio','Stanford IFDM: Risk diversification explained']},

/* ---------------- BIOLOGY ---------------- */
{id:'bio-body',sub:'Biology',lvl:1,title:'The human body',
 lead:'**206 bones**, a **four-chambered** heart, and the organ you are looking at right now.',
 facts:[
  {ask:'How many bones does an adult human have?',k:'206',g:2,t:'An adult skeleton has **206 bones**. Babies are born with more, around 270, which **fuse** as they grow.',
   why:{q:'Why does a baby have more bones than an adult?',a:'Some bones fuse together as the body grows',x:['Adults lose bones through injury','Babies grow extra bones that fall out','Bones dissolve after childhood']}},
  {ask:'What is the body’s largest organ?',k:'The skin',g:2,t:'The **skin** is the largest organ. It protects you, controls temperature and senses touch.'},
  {ask:'How many chambers does the human heart have?',k:'4',g:2,t:'Two **atria** receive blood and two **ventricles** pump it out: four chambers in all.'},
  {ask:'Which blood cells carry oxygen?',k:'Red blood cells',g:2,t:'**Red blood cells** carry oxygen using the protein **haemoglobin**, which also makes them red.',
   why:{q:'Why is blood red?',a:'Haemoglobin, the oxygen-carrying protein in red blood cells, contains iron that looks red',x:['Because it contains red dye from food','Because veins are red','Because white cells turn red in air']}},
  {ask:'How many chromosomes are in most human cells?',k:'46 (23 pairs)',g:3,t:'Most human cells hold **46 chromosomes** in **23 pairs**, one set from each parent.'}
 ],
 qs:[
  {type:'slider',prompt:'How many bones are in an adult human skeleton?',min:100,max:400,step:1,start:250,answer:206,tol:4,unit:'',f:0},
  {type:'mcq',prompt:'What is the largest organ of the human body?',options:['Skin','Liver','Brain','Lungs'],answer:0,f:1},
  {type:'mcq',prompt:'How many chambers does the human heart have?',options:['4','2','3','6'],answer:0,f:2},
  {type:'mcq',prompt:'Which protein in red blood cells carries oxygen?',options:['Haemoglobin','Insulin','Keratin','Collagen'],answer:0,f:3},
  {type:'mcq',prompt:'How many chromosomes are in most human cells?',options:['46','23','48','64'],answer:0,f:4},
  {type:'tf',prompt:'Babies are born with fewer bones than adults.',answer:false,f:0}
 ],
 src:['Britannica: Human skeleton; Skin; Heart; Red blood cell; Chromosome','NIH National Human Genome Research Institute: Chromosomes fact sheet','NHS: How the heart works']},

{id:'bio-life',sub:'Biology',lvl:2,title:'Life’s big ideas',
 lead:'**Cells**, **evolution**, **DNA** and a mould that changed medicine.',
 facts:[
  {ask:'When was On the Origin of Species published?',k:'1859',g:3,t:'**Charles Darwin** published **On the Origin of Species in 1859**, explaining evolution by **natural selection**.',
   why:{q:'Why does natural selection change a species over time?',a:'Individuals with helpful inherited traits survive and reproduce more, passing those traits on',x:['Animals choose to change their bodies','Traits learned in life are always inherited','Species change only after mass extinctions']}},
  {ask:'When was the double-helix structure of DNA published?',k:'1953',g:3,t:'**Watson and Crick** published the **double helix** in **1953**, building on X-ray images from **Rosalind Franklin** and Maurice Wilkins.'},
  {ask:'What does photosynthesis produce?',k:'Sugar and oxygen',g:2,t:'Plants use **light**, **water** and **carbon dioxide** to make **glucose**, releasing **oxygen**.',
   why:{q:'Why do plants release oxygen?',a:'Photosynthesis splits water to use its hydrogen; oxygen is the leftover',x:['Plants breathe in oxygen and store it','Oxygen comes from the soil through roots','Leaves make oxygen only at night']}},
  {ask:'Who discovered penicillin, and when?',k:'Alexander Fleming, 1928',g:3,t:'In **1928** **Alexander Fleming** noticed a mould killing bacteria on a dish: the first true **antibiotic**, penicillin.'},
  {ask:'Which part of the cell releases energy from food?',k:'Mitochondria',g:3,t:'**Mitochondria** carry out cellular respiration, releasing energy stored in sugar.'}
 ],
 qs:[
  {type:'mcq',prompt:'Who published On the Origin of Species in 1859?',options:['Charles Darwin','Gregor Mendel','Louis Pasteur','Alfred Wegener'],answer:0,f:0},
  {type:'mcq',prompt:'Whose X-ray images were key to finding DNA’s double helix?',options:['Rosalind Franklin','Marie Curie','Barbara McClintock','Dorothy Hodgkin'],answer:0,f:1},
  {type:'multi',prompt:'Which of these does a plant need for photosynthesis?',options:['Light','Water','Carbon dioxide','Nitrogen gas','Oxygen'],answer:[0,1,2],f:2},
  {type:'mcq',prompt:'Who discovered penicillin in 1928?',options:['Alexander Fleming','Louis Pasteur','Edward Jenner','Robert Koch'],answer:0,f:3},
  {type:'mcq',prompt:'Which part of a cell releases energy from food?',options:['Mitochondria','Nucleus','Cell wall','Ribosome'],answer:0,f:4}
 ],
 tl:[['Fleming discovers penicillin',1928,'1928'],['Darwin publishes On the Origin of Species',1859,'1859'],['Double helix of DNA published',1953,'1953'],['Human Genome Project declared complete',2003,'2003']],
 src:['Britannica: Charles Darwin; DNA; Photosynthesis; Penicillin; Mitochondrion','Nature (1953) 171:737 Watson & Crick','National Human Genome Research Institute: Human Genome Project (completed 2003)']},

/* ---------------- CHEMISTRY ---------------- */
{id:'chem-el',sub:'Chemistry',lvl:2,title:'Elements and the periodic table',
 lead:'**118 elements**, one Russian chemist’s table, and why gold is **Au**.',
 facts:[
  {ask:'Who published the periodic table in 1869?',k:'Dmitri Mendeleev',g:3,t:'**Dmitri Mendeleev** published his table in **1869**, leaving **gaps for elements not yet discovered** and predicting their properties.',
   why:{q:'Why did Mendeleev leave gaps in his table?',a:'He predicted elements that had not yet been discovered',x:['He ran out of space on the page','Some elements were banned','He forgot to measure them']}},
  {ask:'How many elements are officially named?',k:'118',g:3,t:'There are **118** confirmed and named elements; the four newest were named by **IUPAC in 2016**.'},
  {ask:'What is the most abundant element in the universe?',k:'Hydrogen',g:3,t:'**Hydrogen** makes up roughly three-quarters of normal matter by mass. On Earth’s crust, **oxygen** is the most abundant.'},
  {ask:'Why is gold’s symbol Au?',k:'From Latin aurum',g:3,t:'Many symbols come from Latin: **Au** from **aurum** (gold), **Fe** from **ferrum** (iron), **Na** from **natrium** (sodium).'},
  {ask:'What is the pH of pure water?',k:'7 (neutral)',g:3,t:'At 25 °C pure water has **pH 7**: neutral. Below 7 is **acidic**, above 7 is **basic** (alkaline).'},
  {ask:'Why do noble gases rarely react?',k:'Full outer electron shell',g:4,t:'**Noble gases** (helium, neon, argon…) have a **full outer shell** of electrons, so they have little drive to react.',
   why:{q:'Why do noble gases like neon hardly ever react?',a:'Their outer electron shell is already full',x:['They are too heavy to move','They are always frozen','They have no electrons at all']}}
 ],
 qs:[
  {type:'mcq',prompt:'Who published the first widely recognised periodic table in 1869?',options:['Dmitri Mendeleev','John Dalton','Antoine Lavoisier','Marie Curie'],answer:0,f:0},
  {type:'slider',prompt:'How many elements are officially named today?',min:80,max:150,step:1,start:100,answer:118,tol:0,unit:'',f:1},
  {type:'mcq',prompt:'What is the most abundant element in the universe?',options:['Hydrogen','Oxygen','Helium','Carbon'],answer:0,f:2,
   flip:{type:'mcq',prompt:'What is the most abundant element in Earth’s crust, by mass?',options:['Oxygen','Silicon','Iron','Hydrogen'],answer:0,f:2}},
  {type:'mcq',prompt:'Which element has the symbol Fe?',options:['Iron','Fluorine','Lead','Francium'],answer:0,f:3},
  {type:'tf',prompt:'A solution with pH 3 is basic (alkaline).',answer:false,f:4},
  {type:'mcq',prompt:'Which of these is a noble gas?',options:['Neon','Nitrogen','Chlorine','Sodium'],answer:0,f:5}
 ],
 pairs:[['Au','Gold'],['Fe','Iron'],['Na','Sodium'],['Ag','Silver'],['Pb','Lead'],['K','Potassium']],
 pl:{f:'Which element has the symbol {a}?',r:'What is the chemical symbol for {b}?',m:'Match each symbol to its element.',mr:'Match each element to its symbol.'},
 src:['IUPAC: Periodic Table of Elements; naming of elements 113, 115, 117 and 118 (2016)','Royal Society of Chemistry: Periodic table; Mendeleev','Britannica: Hydrogen; Noble gas; pH','USGS: Elements of Earth’s crust']},

/* ---------------- ASTRONOMY ---------------- */
{id:'ast-sol',sub:'Astronomy',lvl:1,title:'Our Solar System',
 lead:'**Eight planets**, one demoted dwarf, and light that left the Sun **eight minutes** ago.',
 facts:[
  {ask:'How many planets are in the Solar System?',k:'8',g:2,t:'Since the **IAU’s 2006** definition, there are **eight planets**. **Pluto** was reclassified as a **dwarf planet**.',
   why:{q:'Why was Pluto reclassified as a dwarf planet in 2006?',a:'It has not cleared its orbit of other objects',x:['It stopped orbiting the Sun','It was found to be a moon of Neptune','It is made of ice instead of rock']}},
  {ask:'What is the largest planet?',k:'Jupiter',g:1,t:'**Jupiter** is the largest planet: more than **twice the mass** of all the other planets combined.'},
  {ask:'How long does sunlight take to reach Earth?',k:'≈ 8 minutes',g:3,t:'Sunlight travels about 150 million km, taking roughly **8 minutes 20 seconds**. You always see the Sun **as it was**.'},
  {ask:'Which is the hottest planet?',k:'Venus',g:3,t:'**Venus** is hotter than Mercury, though farther from the Sun: its thick **CO₂ atmosphere** traps heat.',
   why:{q:'Why is Venus hotter than Mercury, which is closer to the Sun?',a:'Venus’s thick carbon-dioxide atmosphere traps heat',x:['Venus has active volcanoes on every surface','Venus spins faster','Mercury reflects all light']}},
  {ask:'When did humans first land on the Moon?',k:'20 July 1969',g:2,t:'**Apollo 11** landed on **20 July 1969**; Neil Armstrong and Buzz Aldrin walked on the Moon.'},
  {ask:'How far is the Moon from Earth, on average?',k:'≈ 384,400 km',g:4,t:'The Moon orbits about **384,400 km** away on average; its distance changes because the orbit is an **ellipse**.'}
 ],
 qs:[
  {type:'mcq',prompt:'Which is the largest planet in the Solar System?',options:['Jupiter','Saturn','Neptune','Earth'],answer:0,f:1},
  {type:'mcq',prompt:'Which planet is the hottest?',options:['Venus','Mercury','Mars','Jupiter'],answer:0,f:3},
  {type:'slider',prompt:'About how many minutes does sunlight take to reach Earth?',min:0,max:60,step:1,start:30,answer:8,tol:1,unit:' min',f:2},
  {type:'tf',prompt:'Pluto is still officially the ninth planet.',answer:false,f:0},
  {type:'slider',prompt:'In what year did Apollo 11 land on the Moon?',min:1950,max:2000,step:1,start:1975,answer:1969,tol:0,unit:'',f:4},
  {type:'mcq',prompt:'Roughly how far away is the Moon?',options:['384,000 km','38,400 km','3.8 million km','150 million km'],answer:0,f:5}
 ],
 src:['NASA Science: Solar System; Jupiter; Venus; Moon','IAU Resolution B5 (2006): definition of a planet','NASA: Apollo 11 mission overview']},

{id:'ast-deep',sub:'Astronomy',lvl:3,title:'Stars, galaxies, light-years',
 lead:'How far is the **nearest star**, how old is the **universe**, and what is a **light-year**?',
 facts:[
  {ask:'What is a light-year?',k:'A distance, not a time',g:3,t:'A **light-year** is the **distance** light travels in a year: about **9.46 trillion km**.',
   why:{q:'Why is a light-year a unit of distance, even though it contains “year”?',a:'It is how far light travels in one year',x:['It is how long a star lives','It is how long light takes to cross the Sun','It is a year on another planet']}},
  {ask:'What is the nearest star after the Sun?',k:'Proxima Centauri',g:4,t:'**Proxima Centauri**, a dim **red dwarf**, is about **4.2 light-years** away in the Alpha Centauri system.'},
  {ask:'How old is the universe?',k:'≈ 13.8 billion years',g:4,t:'Measurements of the **cosmic microwave background** (ESA’s **Planck** mission) give an age of about **13.8 billion years**.'},
  {ask:'What is our galaxy called?',k:'The Milky Way',g:2,t:'We live in the **Milky Way**, a barred spiral galaxy with **hundreds of billions of stars**.'},
  {ask:'Who showed in 1929 that galaxies move away from us?',k:'Edwin Hubble',g:4,t:'In **1929** **Edwin Hubble** found that farther galaxies recede faster: evidence the **universe is expanding**.'},
  {ask:'What is the nearest large galaxy?',k:'Andromeda',g:4,t:'The **Andromeda galaxy** is about **2.5 million light-years** away and is visible to the naked eye on dark nights.'}
 ],
 qs:[
  {type:'tf',prompt:'A light-year measures time.',answer:false,f:0},
  {type:'mcq',prompt:'Which is the nearest star to the Sun?',options:['Proxima Centauri','Sirius','Betelgeuse','Polaris'],answer:0,f:1},
  {type:'slider',prompt:'About how old is the universe, in billions of years?',min:1,max:30,step:.1,start:10,answer:13.8,tol:.3,unit:' bn',f:2},
  {type:'mcq',prompt:'Who found in 1929 that distant galaxies are moving away from us?',options:['Edwin Hubble','Albert Einstein','Carl Sagan','Galileo Galilei'],answer:0,f:4},
  {type:'mcq',prompt:'What is the nearest large galaxy to the Milky Way?',options:['Andromeda','Triangulum','Sombrero','Whirlpool'],answer:0,f:5},
  {type:'slider',prompt:'About how many light-years away is Proxima Centauri?',min:0,max:20,step:.1,start:8,answer:4.2,tol:.2,unit:' ly',f:1}
 ],
 src:['NASA Science: Proxima Centauri; Andromeda galaxy; Light-year','ESA Planck: age of the universe (13.8 billion years)','Britannica: Edwin Hubble; Milky Way Galaxy']},

/* ---------------- LITERATURE ---------------- */
{id:'lit-cls',sub:'Literature',lvl:2,title:'Books that shaped the world',
 lead:'From **Homer** to **Orwell**, with a stop at the poem that became **Slovenia’s anthem**.',
 facts:[
  {ask:'Which two epics are attributed to Homer?',k:'Iliad and Odyssey',g:2,t:'The **Iliad** (the Trojan War) and the **Odyssey** (Odysseus’s journey home) are the two great epics attributed to **Homer**.'},
  {ask:'When was the first part of Don Quixote published?',k:'1605',g:4,t:'**Miguel de Cervantes** published Part One of **Don Quixote in 1605** and Part Two in 1615. It is often called the first modern novel.'},
  {ask:'Which poem’s 7th stanza is Slovenia’s anthem?',k:'Zdravljica (A Toast)',g:3,t:'**France Prešeren** wrote **Zdravljica in 1844**. Its **seventh stanza**, set to music by Stanko Premrl, became the anthem; the law fixing it was passed in **1990**.',
   why:{q:'Why is the Zdravljica stanza seen as an anthem of friendship between nations?',a:'It toasts all peoples who long for a day when strife is banished from the world',x:['It celebrates a military victory','It praises a Slovenian king','It was written for the EU']}},
  {ask:'When did Shakespeare live?',k:'1564–1616',g:3,t:'**William Shakespeare** was born in **1564** in Stratford-upon-Avon and died in **1616**.'},
  {ask:'Who wrote the Divine Comedy?',k:'Dante Alighieri',g:3,t:'**Dante** wrote the **Divine Comedy** (Inferno, Purgatorio, Paradiso) in the early **14th century**, helping shape the Italian language.'},
  {ask:'When was Orwell’s Nineteen Eighty-Four published?',k:'1949',g:3,t:'**George Orwell** published **Nineteen Eighty-Four in 1949**, giving us “Big Brother” and “thoughtcrime”.'}
 ],
 qs:[
  {type:'mcq',prompt:'Which poet wrote Zdravljica, whose 7th stanza is Slovenia’s anthem?',options:['France Prešeren','Ivan Cankar','Srečko Kosovel','Oton Župančič'],answer:0,f:2},
  {type:'mcq',prompt:'Who wrote Don Quixote?',options:['Miguel de Cervantes','Lope de Vega','Dante Alighieri','Giovanni Boccaccio'],answer:0,f:1},
  {type:'multi',prompt:'Which of these are attributed to Homer?',options:['Iliad','Odyssey','Aeneid','Divine Comedy'],answer:[0,1],f:0},
  {type:'mcq',prompt:'Who wrote the Divine Comedy?',options:['Dante Alighieri','Petrarch','Virgil','Ovid'],answer:0,f:4},
  {type:'mcq',prompt:'In which year was Nineteen Eighty-Four published?',options:['1949','1984','1932','1961'],answer:0,f:5},
  {type:'tf',prompt:'Shakespeare died in 1616.',answer:true,f:3}
 ],
 pairs:[['Don Quixote','Cervantes'],['Divine Comedy','Dante'],['Hamlet','Shakespeare'],['Nineteen Eighty-Four','Orwell'],['War and Peace','Tolstoy'],['Zdravljica','Prešeren']],
 pl:{f:'Who wrote “{a}”?',r:'Which of these did {b} write?',m:'Match each work to its author.',mr:'Match each author to their work.'},
 tl:[['Dante’s Divine Comedy (early 14th c.)',1320,'c. 1320'],['Don Quixote, Part One',1605,'1605'],['Shakespeare dies',1616,'1616'],['Prešeren writes Zdravljica',1844,'1844'],['Orwell’s Nineteen Eighty-Four',1949,'1949']],
 src:['Britannica: Homer; Don Quixote; William Shakespeare; Dante; George Orwell','Government of the Republic of Slovenia (gov.si): The Slovenian anthem; National symbols','RTV Slovenija: 25th birthday of the Slovenian anthem']},

/* ---------------- BASICS: surprise anchors ----------------
   Deliberately simple general knowledge. After the learner's Maximum is found,
   one of these is slipped in after a hard question: an unexpected, easy
   question is distinctive, and prediction errors (surprise) are linked to
   stronger memory encoding. Wrong answers here bring more basics back gently. */
{id:'b-geo',sub:'Geography',lvl:0,basic:1,title:'Geography basics',lead:'',facts:[
  {ask:'What is the largest ocean?',k:'The Pacific',g:1,t:'The **Pacific** is the largest and deepest ocean, larger than all land on Earth combined.'},
  {ask:'What is the capital of France?',k:'Paris',g:1,t:'**Paris** is France’s capital and largest city.'},
  {ask:'Which is the longest river in Africa?',k:'The Nile',g:1,t:'The **Nile** flows north through eleven countries into the Mediterranean.'}],
 qs:[{type:'mcq',prompt:'What is the largest ocean on Earth?',options:['Pacific','Atlantic','Indian','Arctic'],answer:0,f:0},
  {type:'text',prompt:'What is the capital of France?',accept:['Paris'],display:'Paris',placeholder:'Type the city',f:1},
  {type:'mcq',prompt:'Which river flows through Egypt?',options:['Nile','Amazon','Danube','Ganges'],answer:0,f:2}],
 src:['Britannica: Pacific Ocean; Paris; Nile River']},
{id:'b-ast',sub:'Astronomy',lvl:0,basic:1,title:'Sky basics',lead:'',facts:[
  {ask:'What is Earth’s natural satellite called?',k:'The Moon',g:1,t:'Earth has one natural satellite: **the Moon** (Latin **Luna**).'},
  {ask:'What is the closest star to Earth?',k:'The Sun',g:1,t:'The **Sun** is a star, and it is by far the closest one to Earth.'}],
 qs:[{type:'text',prompt:'What is Earth’s natural satellite called?',accept:['the moon','moon','luna'],display:'The Moon',placeholder:'Type the name',f:0},
  {type:'mcq',prompt:'Which star is closest to Earth?',options:['The Sun','Proxima Centauri','Sirius','Polaris'],answer:0,f:1}],
 src:['NASA Science: Earth’s Moon; The Sun']},
{id:'b-mat',sub:'Mathematics',lvl:0,basic:1,title:'Number basics',lead:'',facts:[
  {ask:'How many days are in a leap year?',k:'366',g:1,t:'A leap year adds **29 February**, giving **366 days**.'},
  {ask:'What is 7 × 8?',k:'56',g:1,t:'**7 × 8 = 56**. A trick: 5, 6, 7, 8 → 56 = 7 × 8.'}],
 qs:[{type:'mcq',prompt:'How many days are in a leap year?',options:['366','365','364','360'],answer:0,f:0},
  {type:'mcq',prompt:'What is 7 × 8?',options:['56','54','63','48'],answer:0,f:1}],
 src:['Royal Museums Greenwich: Leap years']},
{id:'b-sci',sub:'Physics',lvl:0,basic:1,title:'Science basics',lead:'',facts:[
  {ask:'At what temperature does water freeze?',k:'0 °C',g:1,t:'At normal sea-level pressure, pure water freezes at **0 °C** and boils at **100 °C**.'},
  {ask:'What pulls objects towards Earth?',k:'Gravity',g:1,t:'**Gravity** pulls masses together; Earth’s pull gives objects their weight.'}],
 qs:[{type:'slider',prompt:'At what temperature (°C) does pure water freeze?',min:-20,max:20,step:1,start:5,answer:0,tol:0,unit:' °C',f:0},
  {type:'mcq',prompt:'What force pulls a dropped apple to the ground?',options:['Gravity','Magnetism','Friction','Electricity'],answer:0,f:1}],
 src:['Britannica: Water; Gravity']},
{id:'b-bio',sub:'Biology',lvl:0,basic:1,title:'Life basics',lead:'',facts:[
  {ask:'What gas do plants take in for photosynthesis?',k:'Carbon dioxide',g:1,t:'Plants take in **carbon dioxide** and release **oxygen**.'},
  {ask:'What do bees make from nectar?',k:'Honey',g:1,t:'Honeybees turn flower **nectar** into **honey**.'}],
 qs:[{type:'mcq',prompt:'Which gas do plants take in to make their food?',options:['Carbon dioxide','Oxygen','Helium','Nitrogen'],answer:0,f:0},
  {type:'mcq',prompt:'What do honeybees make from nectar?',options:['Honey','Wax only','Pollen','Milk'],answer:0,f:1}],
 src:['Britannica: Photosynthesis; Honey']},
{id:'b-his',sub:'History',lvl:0,basic:1,title:'History basics',lead:'',facts:[
  {ask:'In which city is the Colosseum?',k:'Rome',g:1,t:'The **Colosseum** stands in the centre of **Rome**.'},
  {ask:'Who painted the Mona Lisa?',k:'Leonardo da Vinci',g:1,t:'**Leonardo da Vinci** painted the Mona Lisa; it hangs in the **Louvre**, Paris.'}],
 qs:[{type:'mcq',prompt:'In which city is the Colosseum?',options:['Rome','Athens','Istanbul','Madrid'],answer:0,f:0},
  {type:'mcq',prompt:'Who painted the Mona Lisa?',options:['Leonardo da Vinci','Michelangelo','Raphael','Van Gogh'],answer:0,f:1}],
 src:['Britannica: Colosseum; Mona Lisa']},
{id:'b-eco',sub:'Money & life',lvl:0,basic:1,title:'Money basics',lead:'',facts:[
  {ask:'What currency does Slovenia use?',k:'The euro',g:1,t:'Slovenia has used the **euro** since **1 January 2007**.'},
  {ask:'If something costs €8 and you pay €10, how much change?',k:'€2',g:1,t:'**€10 − €8 = €2**.'}],
 qs:[{type:'mcq',prompt:'Which currency does Slovenia use?',options:['Euro','Tolar','Kuna','Dinar'],answer:0,f:0},
  {type:'mcq',prompt:'You pay €10 for something that costs €8. How much change do you get?',options:['€2','€3','€1','€18'],answer:0,f:1}],
 src:['Banka Slovenije: Introduction of the euro']},
{id:'b-lit',sub:'Literature',lvl:0,basic:1,title:'Story basics',lead:'',facts:[
  {ask:'Who wrote Romeo and Juliet?',k:'William Shakespeare',g:1,t:'**Romeo and Juliet** is one of **Shakespeare’s** early tragedies.'}],
 qs:[{type:'mcq',prompt:'Who wrote Romeo and Juliet?',options:['William Shakespeare','Charles Dickens','Jane Austen','Homer'],answer:0,f:0}],
 src:['Britannica: Romeo and Juliet']}
);

/* "why" questions and memory hooks added to earlier themes (same sources as those themes) */
const WHY_ADD={
 'geo-ext':{1:{q:'Why is Chimborazo’s summit farther from Earth’s centre than Everest’s?',a:'Earth bulges at the equator, and Chimborazo is almost on it',x:['Chimborazo is taller above sea level','Everest is slowly sinking','The Andes float on the ocean']},
            5:{q:'Why do we call Earth the “blue planet”?',a:'About 71% of its surface is covered by water',x:['Its atmosphere is made of blue gas','Most of its rocks are blue','It reflects light from Neptune']}},
 'pol-cold':{0:{q:'Why did East Germany build the Berlin Wall in 1961?',a:'To stop millions of its people fleeing to the West',x:['To keep Western armies out of Berlin','To mark a new national border agreed with the West','To protect Berlin from floods']}},
 'phy-mot':{3:{q:'Why do we see lightning before we hear thunder?',a:'Light travels far faster than sound',x:['Thunder happens later than lightning','Our eyes work faster than our ears','Sound is blocked by clouds at first']}},
 'mat-prime':{1:{q:'Why can the list of primes never end?',a:'Multiply all known primes and add 1: the result has a prime factor missing from the list',x:['Because every odd number is prime','Because computers keep finding them','Because 1 counts as a prime']}},
 'his-rome':{1:{q:'Why was the sack of Rome in 410 such a shock?',a:'The city had not fallen to a foreign enemy for about 800 years',x:['Rome was the newest city in Europe','It ended the Eastern empire','The Visigoths destroyed every building']}}
};
Object.keys(WHY_ADD).forEach(id=>{const T=THEMES.find(t=>t.id===id);if(!T)return;Object.entries(WHY_ADD[id]).forEach(([i,w])=>{if(T.facts[i])T.facts[i].why=w;});});
