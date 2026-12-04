/* ================= PRONUNCIATION (v0.6) =================
   Hard-to-say names get a small speaker button. Tapping it opens a card with
   a respelling, the IPA, a note, and one button per accepted pronunciation.
   Each button plays the name with a native voice for that language if the
   device has one (iPhone ships many); otherwise an English voice reads a
   respelling built for text-to-speech, and the card says so honestly.
   Sources: Wikipedia IPA (native), Merriam-Webster / Dictionary.com (English),
   the Van Gogh Museum, Parks Australia, culture.pl, SpanishDict, Forvo.      */
const PRON=[
 /* m: regex source of the forms to match;  v: variants [label, BCP-47, text for native voice, English fallback respelling] */
 {m:'Van Gogh',ipa:'[vɑŋ ˈɣɔx]',r:'van KHOKH',note:'In Dutch, **gh** and **g** are a throaty “kh”, like *ch* in Scottish *loch*. The Van Gogh Museum asks for the Dutch way. In English you will also hear **van GOH** (US) and **van GOKH** or **van GOFF** (UK).',
  v:[['Dutch','nl-NL','Van Gogh','van Khokh'],['English (US)','en-US','van Go','van Go']]},
 {m:'Chichén Itzá|Chichen Itza',ipa:'[tʃiˈtʃen iˈtsa]',r:'chee-CHEN eet-SAH',note:'Stress the **second** syllable of each word. The name means “at the mouth of the well of the Itzá”.',v:[['Spanish (Mexico)','es-MX','Chichén Itzá','chee chen eet sah']]},
 {m:'Goethe',ipa:'[ˈɡøːtə]',r:'GUR-tuh (no r)',note:'**oe** is the German **ö**: say “ay” with rounded lips. There is no r sound, and it does not end in “-thee”.',v:[['German','de-DE','Goethe','gurtuh']]},
 {m:'Nietzsche',ipa:'[ˈniːtʃə]',r:'NEE-chuh',note:'The **tzsch** cluster is just “ch”.',v:[['German','de-DE','Nietzsche','neecha']]},
 {m:'Euler',ipa:'[ˈɔʏlɐ]',r:'OY-ler',note:'German **eu** sounds like “oy”, so Euler sounds like “oiler”, not “you-ler”.',v:[['German','de-CH','Euler','oiler']]},
 {m:'Descartes',ipa:'[dekaʁt]',r:'day-KART',note:'The final **s** is silent: “day-KART”.',v:[['French','fr-FR','Descartes','day cart']]},
 {m:'Keynes',ipa:'[keɪnz]',r:'KAYNZ',note:'Rhymes with **rains**, not “keens”.',v:[['English (UK)','en-GB',null,'canes']]},
 {m:'Hagia Sophia',ipa:'[aˈʝia soˈfia]',r:'HAH-jee-uh soh-FEE-uh',note:'Greek for “Holy Wisdom”, not a Saint Sophia. In Turkish it is **Ayasofya** (ah-yah-SOF-yah). English speakers also say HAY-jee-uh.',
  v:[['English','en-GB',null,'hah jee uh so fee uh'],['Greek','el-GR','Αγία Σοφία','ah yee ah so fee ah'],['Turkish','tr-TR','Ayasofya','ah yah sof yah']]},
 {m:'Dvořák',ipa:'[ˈdvɔr̝aːk]',r:'DVOR-zhahk',note:'**ř** is a sound found almost only in Czech: a rolled r and a “zh” at the same time.',v:[['Czech','cs-CZ','Dvořák','dvor zhahk']]},
 {m:'Tchaikovsky',ipa:'[tɕɪjˈkofskʲɪj]',r:'chy-KOF-skee',note:'Stress the **middle** syllable. In Russian: Чайковский.',v:[['Russian','ru-RU','Чайковский','chy kof skee']]},
 {m:'Munch',ipa:'[ˈmʊŋk]',r:'MOONK',note:'Norwegian, not English “munch”: the **ch** is a **k** sound.',v:[['Norwegian','nb-NO','Munch','moonk']]},
 {m:'Michelangelo',ipa:'[mikeˈlandʒelo]',r:'mee-keh-LAN-jeh-loh',note:'In Italian **ch** is a hard **k**. English often says my-kuhl-AN-juh-loh.',v:[['Italian','it-IT','Michelangelo','mee keh lan jeh loh']]},
 {m:'Uluṟu|Uluru',ipa:'[ʊlʊɻʊ]',r:'oo-loo-ROO (even stress)',note:'Parks Australia gives **oo-loo-roo**. The underlined **ṟ** is a curled-back r. You will also hear OO-luh-roo.',v:[['English (Australia)','en-AU',null,'oo loo roo']]},
 {m:'Anangu',ipa:'[ˈaɳaŋu]',r:'arn-ahng-oo',note:'The Aboriginal people of central Australia whose land includes Uluṟu.',v:[['English (Australia)','en-AU',null,'arn ahng oo']]},
 {m:'Machu Picchu',ipa:'[ˈmatʃu ˈpiktʃu]',r:'MAH-choo PEEK-choo',note:'Keep the **k** in Picchu: PEEK-choo, not “PEE-choo”. In Quechua the name means “old mountain”.',v:[['Spanish (Peru)','es-PE','Machu Picchu','mah choo peek choo']]},
 {m:'Huayna Picchu',ipa:'[ˈwajna ˈpiktʃu]',r:'WY-nah PEEK-choo',note:'Quechua for “young mountain”.',v:[['Spanish (Peru)','es-PE','Huayna Picchu','why nah peek choo']]},
 {m:'Velázquez',ipa:'[beˈlaθkeθ]',r:'beh-LATH-keth',note:'In Spain **z** sounds like English **th**; in Latin America it is an **s**: beh-LAHS-kehs. English: vuh-LAS-kez.',v:[['Spanish (Spain)','es-ES','Velázquez','beh lath keth'],['Spanish (Latin America)','es-MX','Velázquez','beh lahs kehs']]},
 {m:'Schrödinger',ipa:'[ˈʃʁøːdɪŋɐ]',r:'SHRUR-ding-er (no r in “ur”)',note:'**ö** is “ay” said with rounded lips.',v:[['German','de-AT','Schrödinger','shrur ding er']]},
 {m:'Gauss',ipa:'[ɡaʊs]',r:'GOWSS',note:'Rhymes with **house**.',v:[['German','de-DE','Gauß','gowss']]},
 {m:'Champollion',ipa:'[ʃɑ̃pɔljɔ̃]',r:'shahm-pol-YOHN',note:'French: **ch** is “sh”, and the final **n** is only a nasal hum.',v:[['French','fr-FR','Champollion','shahm pol yohn']]},
 {m:'Tutankhamun',ipa:'[ˌtuːtənkɑːˈmuːn]',r:'too-tahn-kah-MOON',note:'Nobody knows exactly how ancient Egyptian vowels sounded; this is the usual modern pronunciation.',v:[['English','en-GB',null,'too tahn kah moon']]},
 {m:'Gaudí',ipa:'[ɡəwˈði]',r:'gow-DEE',note:'Catalan; stress on the last syllable.',v:[['Catalan','ca-ES','Gaudí','gow dee']]},
 {m:'Sagrada Família',ipa:'[səˈɣɾaðə fəˈmiljə]',r:'suh-GRAH-thuh fuh-MEEL-yuh',note:'Catalan for “Holy Family”.',v:[['Catalan','ca-ES','Sagrada Família','suh grah thuh fuh meel yuh']]},
 {m:'Mendeleev',ipa:'[mʲɪnʲdʲɪˈlʲejɪf]',r:'men-deh-LAY-ef',note:'Stress on **LAY**; the final **v** sounds like **f**. English: MEN-duh-LAY-uff. In Russian: Менделеев.',v:[['Russian','ru-RU','Менделеев','men deh lay ef'],['English','en-GB',null,'men duh lay uff']]},
 {m:'Montesquieu',ipa:'[mɔ̃tɛskjø]',r:'mon-tes-KYUH',note:'French; English speakers often say MON-tuh-skyoo.',v:[['French','fr-FR','Montesquieu','mon tes kyuh']]},
 {m:'Weimar',ipa:'[ˈvaɪmaʁ]',r:'VY-mar',note:'German **w** is an English **v**; **ei** is “eye”.',v:[['German','de-DE','Weimar','vy mar']]},
 {m:'Le Havre',ipa:'[lə avʁ]',r:'luh AH-vruh',note:'The **H** is silent.',v:[['French','fr-FR','Le Havre','luh ahv ruh']]},
 {m:'Guernica|Gernika',ipa:'[ɡeɾˈnika]',r:'gair-NEE-kah',note:'In **gue** the u is silent, so it is a hard g. The Basque spelling is **Gernika**.',v:[['Spanish','es-ES','Guernica','gair nee kah'],['Basque','eu-ES','Gernika','gair nee kah']]},
 {m:'Utzon',ipa:'[ˈutsʌn]',r:'OOT-son',note:'Jørn Utzon was Danish: **u** is “oo” and **tz** is “ts”.',v:[['Danish','da-DK','Utzon','oot son']]},
 {m:'Cervantes',ipa:'[θeɾˈβantes]',r:'thair-BAHN-tess',note:'In Spain **c** before e is “th”, and **v** is close to a soft **b**. English: ser-VAN-teez.',v:[['Spanish (Spain)','es-ES','Cervantes','thair bahn tess']]},
 {m:'Quixote|Quijote',ipa:'[kiˈxote]',r:'kee-HOH-teh',note:'Spanish **x/j** is a throaty “h”. English often says kee-HOH-tee; the old English “KWIK-sot” still survives in the word *quixotic*.',v:[['Spanish','es-ES','Quijote','kee hoh teh']]},
 {m:'Alighieri',ipa:'[aliˈɡjɛːri]',r:'ah-lee-GYEH-ree',note:'Italian **gh** is a hard **g**.',v:[['Italian','it-IT','Dante Alighieri','dahn teh ah lee gyeh ree']]},
 {m:'Hokusai',ipa:'[hokɯsai]',r:'HOH-koo-sigh',note:'Japanese has almost no word stress: give each syllable the same weight. In Japanese: 北斎.',v:[['Japanese','ja-JP','葛飾北斎','hoh koo sigh']]},
 {m:'Klimt',ipa:'[ˈklɪmt]',r:'KLIMT',note:'One syllable; say every consonant.',v:[['German (Austria)','de-AT','Klimt','klimt']]},
 {m:'Vermeer',ipa:'[vərˈmeːr]',r:'ver-MEER',note:'Stress the **second** syllable.',v:[['Dutch','nl-NL','Vermeer','ver meer']]},
 {m:'Skłodowska',ipa:'[skwɔˈdɔfska]',r:'skwo-DOV-skah',note:'Polish **ł** sounds like English **w**, and **w** sounds like **v** (here **f**).',v:[['Polish','pl-PL','Skłodowska','skwo dov skah']]},
 {m:'Charlemagne',ipa:'[ʃaʁləmaɲ]',r:'SHAR-luh-mayn',note:'English **SHAR-luh-mayn**; in French the ending is like “man-y”: sharl-MAHN-yuh. In German he is **Karl der Große**.',v:[['English','en-GB',null,'shar luh mane'],['French','fr-FR','Charlemagne','sharl mahn yuh']]},
 {m:'Gutenberg',ipa:'[ˈɡuːtn̩bɛʁk]',r:'GOO-ten-bairk',note:'German: the final **g** is said as **k**.',v:[['German','de-DE','Gutenberg','goo ten bairk']]},
 {m:'Mehmed',ipa:'[ˈmehmet]',r:'MEH-met',note:'In Turkish the final **d** is said as **t**; modern spelling **Mehmet**.',v:[['Turkish','tr-TR','Mehmet','meh met']]},
 {m:'Epictetus',ipa:'[ˌɛpɪkˈtiːtəs]',r:'ep-ik-TEE-tus',note:'',v:[['English','en-GB',null,'ep ik tee tus']]},
 {m:'Cleisthenes',ipa:'[ˈklaɪsθəniːz]',r:'KLYS-thuh-neez',note:'Four syllables, stress on the first.',v:[['English','en-GB',null,'klice thuh neez']]},
 {m:'Murasaki Shikibu',ipa:'[mɯɾasaki ɕikʲibɯ]',r:'moo-rah-sah-kee shee-kee-boo',note:'Japanese, even stress. **Murasaki** means “purple”. In Japanese: 紫式部.',v:[['Japanese','ja-JP','紫式部','moo rah sah kee shee kee boo']]},
 {m:'Dostoevsky',ipa:'[dəstɐˈjefskʲɪj]',r:'dos-toy-EF-skee',note:'Stress on **EF**. In Russian: Достоевский.',v:[['Russian','ru-RU','Достоевский','dos toy ef skee']]},
 {m:'Tolstoy',ipa:'[tɐlˈstoj]',r:'tahl-STOY',note:'Stress the **second** syllable. In Russian: Толстой.',v:[['Russian','ru-RU','Толстой','tahl stoy']]},
 {m:'García Márquez',ipa:'[ɡaɾˈsi.a ˈmaɾkes]',r:'gar-SEE-ah MAR-kess',note:'Colombian Spanish: **z** is an **s**, and **qu** is a **k**.',v:[['Spanish (Colombia)','es-CO','García Márquez','gar see ah mar kess']]},
 {m:'Heisenberg',ipa:'[ˈhaɪzn̩bɛʁk]',r:'HY-zen-bairk',note:'German **ei** is “eye”; the final **g** is said as **k**.',v:[['German','de-DE','Heisenberg','hy zen bairk']]},
 {m:'Shah Jahan',ipa:'[ʃaːh dʒəˈhaːn]',r:'shah juh-HAHN',note:'Persian for “King of the World”.',v:[['Hindi','hi-IN','शाहजहाँ','shah juh hahn']]},
 {m:'Mumtaz Mahal',ipa:'[mʊmˈtaːz mɛˈɦɛl]',r:'moom-TAHZ muh-HAHL',note:'Persian for “jewel of the palace”.',v:[['Hindi','hi-IN','मुमताज़ महल','moom tahz muh hahl']]},
 {m:'Nabataeans',ipa:'[ˌnæbəˈtiːənz]',r:'nab-uh-TEE-unz',note:'',v:[['English','en-GB',null,'nab uh tee unz']]},
 {m:'Khufu',ipa:'[ˈkuːfuː]',r:'KOO-foo',note:'Greek writers called him **Cheops** (KEE-ops).',v:[['English','en-GB',null,'koo foo']]},
 {m:'Bach',ipa:'[bax]',r:'BAHKH',note:'German **ch** is a throaty “kh”, as in Scottish *loch*. Not “back”.',v:[['German','de-DE','Bach','bahkh']]},
 {m:'Beethoven',ipa:'[ˈbeːtˌhoːfn̩]',r:'BAYT-hoh-fn',note:'In German the **v** is an **f**. English says **BAY-toh-ven**.',v:[['German','de-DE','Beethoven','bayt hoh fen'],['English','en-GB',null,'bay toh ven']]},
 {m:'Mozart',ipa:'[ˈmoːtsaʁt]',r:'MOHT-sart',note:'German **z** is “ts”.',v:[['German (Austria)','de-AT','Mozart','moht sart']]},
 {m:'Salzburg',ipa:'[ˈzaltsbʊʁk]',r:'ZALTS-boork',note:'German **s** before a vowel is a **z**; **z** is “ts”.',v:[['German (Austria)','de-AT','Salzburg','zalts boork']]},
 {m:'Leipzig',ipa:'[ˈlaɪptsɪç]',r:'LIPE-tsikh',note:'The final **g** is a soft hiss, like the *h* in *huge* said hard.',v:[['German','de-DE','Leipzig','lipe tsikh']]},
 {m:'Saint-Rémy',ipa:'[sɛ̃ ʁemi]',r:'san ray-MEE',note:'The **t** in Saint is silent.',v:[['French','fr-FR','Saint-Rémy-de-Provence','san ray mee duh pro vahnss']]},
 {m:'Auyán-tepui',ipa:'[awˈʝan teˈpui]',r:'ow-YAHN teh-POO-ee',note:'A **tepui** is a flat-topped mountain, a word from the Pemón language.',v:[['Spanish (Venezuela)','es-VE','Auyán-tepui','ow yahn teh poo ee']]},
 {m:'Corcovado',ipa:'[koʁkoˈvadu]',r:'kor-ko-VAH-doo',note:'Brazilian Portuguese: a final **o** sounds like “oo”. It means “hunchback”.',v:[['Portuguese (Brazil)','pt-BR','Corcovado','kor ko vah doo']]},
 {m:'Mephistopheles',ipa:'[ˌmɛfɪˈstɒfɪliːz]',r:'mef-iss-TOF-uh-leez',note:'',v:[['English','en-GB',null,'mef iss tof uh leez'],['German','de-DE','Mephistopheles','meh fis toh feh les']]},
 {m:'Antonín',ipa:'[ˈantoɲiːn]',r:'AHN-to-nyeen',note:'Czech stress is always on the **first** syllable.',v:[['Czech','cs-CZ','Antonín','ahn to nyeen']]},
 {m:'Pyotr Ilyich',ipa:'[ˈpʲɵtr ɪˈlʲjitɕ]',r:'PYOH-tr il-YEECH',note:'',v:[['Russian','ru-RU','Пётр Ильич','pyoh tr il yeech']]},
 {m:'Katsushika',ipa:'[katsɯɕika]',r:'kah-tsoo-shee-kah',note:'The district of Edo (Tokyo) where Hokusai was born.',v:[['Japanese','ja-JP','葛飾','kah tsoo shee kah']]},
 {m:'Mauritshuis',ipa:'[ˈmʌurɪtsˌɦœys]',r:'MOW-rits-house',note:'Dutch **ui** has no English twin; “house” is close.',v:[['Dutch','nl-NL','Mauritshuis','mow rits house']]},
 {m:'Ljubljana',ipa:'[ljuˈbljàːna]',r:'lyoo-BLYAH-nah',note:'Slovenian **lj** is like the *lli* in *million*.',v:[['Slovenian','sl-SI','Ljubljana','lyoo blyah nah']]},
 {m:'Prešeren',ipa:'[pɾɛˈʃeːɾɛn]',r:'preh-SHEH-ren',note:'**š** is “sh”.',v:[['Slovenian','sl-SI','Prešeren','preh sheh ren']]},
 {m:'Triglav',ipa:'[ˈtɾiːɡlau̯]',r:'TREE-glow',note:'Final **v** sounds like a short **u**: TREE-glau.',v:[['Slovenian','sl-SI','Triglav','tree glau']]},
 {m:'Thucydides',ipa:'[θjuːˈsɪdɪdiːz]',r:'thoo-SID-ih-deez',note:'',v:[['English','en-GB',null,'thoo sid ih deez']]},
 {m:'Archimedes',ipa:'[ˌɑːkɪˈmiːdiːz]',r:'ar-kih-MEE-deez',note:'The **ch** is a **k**.',v:[['English','en-GB',null,'ar kih mee deez']]},
 {m:'Eratosthenes',ipa:'[ˌɛrəˈtɒsθəniːz]',r:'eh-ruh-TOS-thuh-neez',note:'',v:[['English','en-GB',null,'eh ruh toss thuh neez']]},
 {m:'Aristotle',ipa:'[ˈærɪstɒtl̩]',r:'AIR-ih-stot-ul',note:'In Greek: Aristotélēs.',v:[['English','en-GB',null,'air ih stot ul']]},
 {m:'Ptolemy',ipa:'[ˈtɒləmi]',r:'TOL-uh-mee',note:'The **P** is silent.',v:[['English','en-GB',null,'tol uh mee']]},
 {m:'Socrates',ipa:'[ˈsɒkrətiːz]',r:'SOK-ruh-teez',note:'Three syllables: the final **es** is “eez”.',v:[['English','en-GB',null,'sock ruh teez']]},
 {m:'Hypatia',ipa:'[haɪˈpeɪʃə]',r:'hy-PAY-shuh',note:'',v:[['English','en-GB',null,'hy pay shuh']]},
 {m:'Kafka',ipa:'[ˈkafka]',r:'KAHF-kah',note:'',v:[['German','de-DE','Kafka','kahf kah']]},
 {m:'Laozi|Lao Tzu',ipa:'[lǎu.tsɨ̀]',r:'low-DZUH',note:'Mandarin, with tones. In Chinese: 老子.',v:[['Chinese (Mandarin)','zh-CN','老子','low dzuh']]},
 {m:'Confucius',ipa:'[kənˈfjuːʃəs]',r:'kun-FYOO-shus',note:'A Latin form of **Kǒng Fūzǐ**, “Master Kong”.',v:[['English','en-GB',null,'kun fyoo shus'],['Chinese (Mandarin)','zh-CN','孔夫子','kong foo dzuh']]},
 {m:'Leeuwenhoek',ipa:'[ˈleːuʋə(n)ɦuk]',r:'LAY-ven-hook',note:'Dutch **oe** is “oo”; **eeuw** is “ay-oo”.',v:[['Dutch','nl-NL','Leeuwenhoek','lay ven hook']]},
 {m:'Lavoisier',ipa:'[lavwazje]',r:'lah-vwah-ZYAY',note:'French; the final **r** is silent.',v:[['French','fr-FR','Lavoisier','lah vwah zyay']]},
 {m:'Copernicus',ipa:'[kəˈpɜːnɪkəs]',r:'kuh-PUR-nih-kus',note:'In Polish he is **Kopernik** (ko-PER-neek).',v:[['English','en-GB',null,'kuh pur nih kus'],['Polish','pl-PL','Mikołaj Kopernik','ko per neek']]},
 {m:'Galileo',ipa:'[ɡaliˈlɛːo]',r:'gah-lee-LEH-oh',note:'Italian; English says gal-ih-LAY-oh.',v:[['Italian','it-IT','Galileo Galilei','gah lee leh oh']]},
 {m:'Seurat',ipa:'[sœʁa]',r:'sur-AH',note:'The **t** is silent.',v:[['French','fr-FR','Seurat','sur ah']]},
 {m:'Monet',ipa:'[mɔnɛ]',r:'moh-NAY',note:'The **t** is silent.',v:[['French','fr-FR','Monet','moh nay']]},
 {m:'Versailles',ipa:'[vɛʁsaj]',r:'vair-SY',note:'The **lles** sounds like “y”.',v:[['French','fr-FR','Versailles','vair sigh']]},
 {m:'Louvre',ipa:'[luvʁ]',r:'LOOV-ruh',note:'One syllable in French, with a soft r at the end.',v:[['French','fr-FR','Louvre','loov ruh']]},
 {m:'Reims',ipa:'[ʁɛ̃s]',r:'RANSS (nasal)',note:'Nothing like “reems”.',v:[['French','fr-FR','Reims','ranss']]},
 {m:'Bastille',ipa:'[bastij]',r:'bass-TEE',note:'**ille** sounds like “ee-y”.',v:[['French','fr-FR','Bastille','bass tee']]},
 {m:'Notre-Dame',ipa:'[nɔtʁə dam]',r:'NOH-truh DAHM',note:'',v:[['French','fr-FR','Notre-Dame','noh truh dahm']]}
];
const PRX=(()=>{const L=[];PRON.forEach((p,i)=>p.m.split('|').forEach(f=>L.push([f,i])));L.sort((a,b)=>b[0].length-a[0].length);
 const rx=new RegExp('(?<![\\p{L}\\p{M}])('+L.map(x=>x[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\p{M}])','giu');const map={};L.forEach(([f,i])=>map[f.toLowerCase()]=i);return {rx,map};})();
let PVOICES=[];function pronVoices(){try{PVOICES=speechSynthesis.getVoices()||[];}catch(e){}}
if('speechSynthesis' in window){pronVoices();try{speechSynthesis.addEventListener('voiceschanged',pronVoices);}catch(e){}}
function pronVoice(lang){if(!PVOICES.length)pronVoices();const l=lang.toLowerCase().replace('_','-'),b=l.split('-')[0];
 return PVOICES.find(v=>v.lang.toLowerCase().replace('_','-')===l)||PVOICES.find(v=>v.lang.toLowerCase().split(/[-_]/)[0]===b)||null;}
function pronSay(p,k,slow){try{if(!('speechSynthesis' in window))return 'none';const V=p.v[k],[lab,lang,nat,fb]=V;speechSynthesis.cancel();
 const vo=nat?pronVoice(lang):null,u=new SpeechSynthesisUtterance(vo?nat:fb);
 if(vo){u.voice=vo;u.lang=vo.lang;}else{const en=pronVoice(lang.startsWith('en')?lang:'en-GB');if(en){u.voice=en;u.lang=en.lang;}else u.lang='en-GB';}
 u.rate=slow?.62:.86;speechSynthesis.speak(u);return vo||!nat?'native':'approx';}catch(e){return 'none';}}
const PSKIP='button,input,textarea,select,svg,label,.pn,.pnpop,.opts,.olist,.match,.mcol,.tf,.est,.rc,[contenteditable],script,style,[data-nopron],.tabbar,.wb';
const PSEEN=new WeakSet();
function pronScan(root){if(!root||!root.querySelectorAll)return;const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
   if(PSEEN.has(n)||!n.nodeValue||n.nodeValue.length<3)return NodeFilter.FILTER_REJECT;const pe=n.parentElement;if(!pe||pe.closest(PSKIP))return NodeFilter.FILTER_REJECT;
   PRX.rx.lastIndex=0;return PRX.rx.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
 const nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
 nodes.forEach(n=>{PSEEN.add(n);const blk=n.parentElement.closest('p,li,.scap,.blk,.lead,.why,.hook,.qhook,.tdl,.sbody,div')||n.parentElement;
  const done=blk.__pron||(blk.__pron=new Set());const s=n.nodeValue;let last=0,out=[],hit=false;PRX.rx.lastIndex=0;let m;
  while((m=PRX.rx.exec(s))){const i=PRX.map[m[1].toLowerCase()];if(done.has(i))continue;done.add(i);hit=true;
   out.push(document.createTextNode(s.slice(last,m.index)));const sp=document.createElement('span');sp.className='pn';const t=document.createTextNode(m[1]);PSEEN.add(t);sp.appendChild(t);
   const b=document.createElement('button');b.className='pnb';b.type='button';b.dataset.p=i;b.setAttribute('aria-label','How to say '+m[1]);b.innerHTML=SPK;sp.appendChild(b);out.push(sp);last=m.index+m[1].length;}
  if(!hit)return;const tail=document.createTextNode(s.slice(last));PSEEN.add(tail);out.push(tail);out.forEach(x=>{if(x.nodeType===3)PSEEN.add(x);});n.replaceWith(...out);});}
let pronQ=0;function pronSoon(){if(pronQ)return;pronQ=requestAnimationFrame(()=>{pronQ=0;try{pronScan(document.body);}catch(e){}});}
function pronOpen(i,btn){const p=PRON[i];if(!p)return;let pop=document.getElementById('pnpop');if(!pop){pop=document.createElement('div');pop.id='pnpop';pop.className='pnpop';pop.setAttribute('role','dialog');document.body.appendChild(pop);}
 const term=p.m.split('|')[0];
 pop.innerHTML='<div class="pnh"><b>'+esc(term)+'</b><button class="pnx" aria-label="Close">×</button></div><div class="pnr">'+esc(p.r)+'</div><div class="pni">'+esc(p.ipa)+'</div>'+
  (p.note?'<p class="pnn">'+md(p.note)+'</p>':'')+'<div class="pnv">'+p.v.map((v,k)=>'<button class="pvb" data-k="'+k+'">'+SPK+'<span>'+esc(v[0])+'</span></button>').join('')+'</div>'+
  '<label class="pns"><input type="checkbox" id="pnslow"> Slowly</label><div class="pnmsg" aria-live="polite"></div>';
 pop.classList.add('on');document.body.classList.add('pnopen');
 const say=k=>{const r=pronSay(p,k,$('#pnslow')&&$('#pnslow').checked),V=p.v[k];pop.querySelectorAll('.pvb').forEach((b,j)=>b.classList.toggle('cur',j===k));
  pop.querySelector('.pnmsg').textContent=r==='none'?'This device has no speech voice. Read the respelling above.':r==='approx'?('No '+V[0]+' voice on this device, so an English voice reads the respelling. Settings › Accessibility › Spoken Content › Voices can add one.'):'';};
 pop.querySelector('.pnx').onclick=pronClose;pop.querySelectorAll('.pvb').forEach(b=>b.onclick=()=>say(+b.dataset.k));say(0);}
function pronClose(){const pop=document.getElementById('pnpop');if(pop)pop.classList.remove('on');document.body.classList.remove('pnopen');try{speechSynthesis.cancel();}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.pnb');if(b){e.preventDefault();e.stopPropagation();pronOpen(+b.dataset.p,b);return;}
 const pop=document.getElementById('pnpop');if(pop&&pop.classList.contains('on')&&!e.target.closest('.pnpop'))pronClose();},true);
try{new MutationObserver(recs=>{for(const r of recs){const t=r.target;if(t.nodeType===1&&(t.closest('svg,.art,.pnpop')||t.tagName==='svg'))continue;pronSoon();return;}}).observe(document.body,{childList:true,subtree:true,characterData:false});}catch(e){}
document.addEventListener('DOMContentLoaded',pronSoon);setTimeout(pronSoon,60);
