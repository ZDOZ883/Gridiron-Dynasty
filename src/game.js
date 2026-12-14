{
const R=Math.random,rint=(a,b)=>a+Math.floor(R()*(b-a+1)),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const gauss=(m,s)=>{let u=0,v=0;while(!u)u=R();while(!v)v=R();return m+s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const pick=a=>a[Math.floor(R()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hashV=(s,a,b)=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return a+((h>>>0)%1000)/1000*(b-a)};
const KEY='gridiron_dynasty_v6';

/* ---------- league data: 2026 alignment, 138 FBS + 127 FCS ---------- */
const CONF={SEC:{g:'P4',cg:9},'Big Ten':{g:'P4',cg:9},'Big 12':{g:'P4',cg:9},ACC:{g:'P4',cg:9},American:{g:'G6',cg:8},'Sun Belt':{g:'G6',cg:8},'Mountain West':{g:'G6',cg:8},'Pac-12':{g:'G6',cg:8},MAC:{g:'G6',cg:8},CUSA:{g:'G6',cg:8},Independent:{g:'Ind',cg:0},
 'Big Sky':{g:'FCS',cg:8,ab:1},MVFC:{g:'FCS',cg:8,ab:1},CAA:{g:'FCS',cg:8,ab:1},UAC:{g:'FCS',cg:7,ab:1},SoCon:{g:'FCS',cg:8,ab:1},'Big South-OVC':{g:'FCS',cg:7,ab:1},Southland:{g:'FCS',cg:8,ab:1},Patriot:{g:'FCS',cg:8,ab:1},Pioneer:{g:'FCS',cg:8,ab:1},NEC:{g:'FCS',cg:8,ab:1},Ivy:{g:'FCS',cg:7,ab:1},MEAC:{g:'FCS',cg:5,ab:0},SWAC:{g:'FCS',cg:8,ab:0}};
const CONFS=Object.keys(CONF),LEAGUES=CONFS.filter(c=>c!=='Independent'),DV=c=>CONF[c].g==='FCS'?'FCS':'FBS';
const RAW={
SEC:'Alabama|ALA|93|9E1B32|AL;Arkansas|ARK|70|9D2235|AR;Auburn|AUB|77|0C2340|AL;Florida|UF|79|0021A5|FL;Georgia|UGA|95|BA0C2F|GA;Kentucky|UK|64|0033A0|KY;LSU|LSU|86|461D7C|LA;Mississippi State|MSST|62|660000|MS;Missouri|MIZ|74|F1B82D|MO;Oklahoma|OU|83|841617|OK;Ole Miss|MISS|84|CE1126|MS;South Carolina|SC|72|73000A|SC;Tennessee|TENN|82|FF8200|TN;Texas|TEX|92|BF5700|TX;Texas A&M|TAMU|84|500000|TX;Vanderbilt|VAN|63|866D4B|TN',
'Big Ten':'Illinois|ILL|70|E84A27|IL;Indiana|IND|85|990000|IN;Iowa|IOWA|72|FFCD00|IA;Maryland|MD|62|E03A3E|MD;Michigan|MICH|87|00274C|MI;Michigan State|MSU|63|18453B|MI;Minnesota|MINN|64|7A0019|MN;Nebraska|NEB|67|E41C38|NE;Northwestern|NW|58|4E2A84|IL;Ohio State|OSU|96|BB0000|OH;Oregon|ORE|90|154733|OR;Penn State|PSU|85|041E42|PA;Purdue|PUR|55|CEB888|IN;Rutgers|RUTG|56|CC0033|NJ;UCLA|UCLA|63|2D68C4|CA;USC|USC|83|990000|CA;Washington|UW|78|4B2E83|WA;Wisconsin|WIS|66|C5050C|WI',
'Big 12':'Arizona|ARIZ|64|CC0033|AZ;Arizona State|ASU|72|8C1D40|AZ;Baylor|BAY|66|154734|TX;BYU|BYU|75|002E5D|UT;Cincinnati|CIN|62|E00122|OH;Colorado|COLO|64|CFB87C|CO;Houston|HOU|63|C8102E|TX;Iowa State|ISU|69|C8102E|IA;Kansas|KU|58|0051BA|KS;Kansas State|KSU|70|512888|KS;Oklahoma State|OKST|62|FF7300|OK;TCU|TCU|69|4D1979|TX;Texas Tech|TTU|77|CC0000|TX;UCF|UCF|61|BA9B37|FL;Utah|UTAH|82|CC0000|UT;West Virginia|WVU|62|002855|WV',
ACC:'Boston College|BC|57|98002E|MA;California|CAL|58|003262|CA;Clemson|CLEM|84|F56600|SC;Duke|DUKE|64|003087|NC;Florida State|FSU|76|782F40|FL;Georgia Tech|GT|68|B3A369|GA;Louisville|LOU|70|AD0000|KY;Miami|MIA|85|005030|FL;NC State|NCST|63|CC0000|NC;North Carolina|UNC|65|7BAFD4|NC;Pittsburgh|PITT|64|003594|PA;SMU|SMU|71|0033A0|TX;Stanford|STAN|56|8C1515|CA;Syracuse|SYR|58|F76900|NY;Virginia|UVA|63|232D4B|VA;Virginia Tech|VT|62|630031|VA;Wake Forest|WAKE|55|9E7E38|NC',
American:'Army|ARMY|56|B5A36A|NY;Charlotte|CLT|42|046A38|NC;East Carolina|ECU|50|592A8A|NC;Florida Atlantic|FAU|46|003366|FL;Memphis|MEM|58|003087|TN;Navy|NAVY|57|00205B|MD;North Texas|UNT|57|00853E|TX;Rice|RICE|45|00205B|TX;Temple|TEM|42|9D2235|PA;Tulane|TUL|62|006747|LA;Tulsa|TLSA|45|002D72|OK;UAB|UAB|46|1E6B52|AL;USF|USF|57|006747|FL;UTSA|UTSA|54|0C2340|TX',
'Sun Belt':'App State|APP|52|222222|NC;Arkansas State|ARST|44|CC092F|AR;Coastal Carolina|CCU|47|006F71|SC;Georgia Southern|GASO|47|011E41|GA;Georgia State|GAST|40|0039A6|GA;James Madison|JMU|60|450084|VA;Louisiana|ULL|48|CE181E|LA;Louisiana Tech|LT|45|002F8B|LA;Marshall|MRSH|50|00B140|WV;Old Dominion|ODU|46|003057|VA;South Alabama|USA|46|00205B|AL;Southern Miss|USM|44|FFAB00|MS;Troy|TROY|46|8A2432|AL;UL Monroe|ULM|36|840029|LA',
'Mountain West':"Air Force|AFA|50|003087|CO;Hawai'i|HAW|45|024731|HI;Nevada|NEV|40|003366|NV;New Mexico|UNM|44|BA0C2F|NM;North Dakota State|NDSU|55|0A5640|ND;Northern Illinois|NIU|48|BA0C2F|IL;San José State|SJSU|45|0055A2|CA;UNLV|UNLV|53|CF0A2C|NV;UTEP|UTEP|39|FF8200|TX;Wyoming|WYO|44|492F24|WY",
'Pac-12':'Boise State|BSU|62|0033A0|ID;Colorado State|CSU|46|1E4D2B|CO;Fresno State|FRES|52|DB0032|CA;Oregon State|ORST|52|DC4405|OR;San Diego State|SDSU|50|A6192E|CA;Texas State|TXST|52|501214|TX;Utah State|USU|47|0F2439|UT;Washington State|WSU|54|981E32|WA',
MAC:'Akron|AKR|36|041E42|OH;Ball State|BALL|40|BA0C2F|IN;Bowling Green|BGSU|44|FE5000|OH;Buffalo|BUFF|43|005BBB|NY;Central Michigan|CMU|42|6A0032|MI;Eastern Michigan|EMU|40|046A38|MI;Kent State|KENT|35|002664|OH;Miami (OH)|M-OH|47|C3142D|OH;Ohio|OHIO|48|00694E|OH;Sacramento State|SAC|40|043927|CA;Toledo|TOL|50|15397F|OH;UMass|MASS|35|881C1C|MA;Western Michigan|WMU|45|6C4023|MI',
CUSA:'Delaware|DEL|42|00539F|DE;FIU|FIU|40|081E3F|FL;Jacksonville State|JVST|47|CC0000|AL;Kennesaw State|KENN|44|FDBB30|GA;Liberty|LIB|52|0A254E|VA;Middle Tennessee|MTSU|43|0066CC|TN;Missouri State|MOST|41|5E0009|MO;New Mexico State|NMSU|40|861F41|NM;Sam Houston|SHSU|40|F76902|TX;Western Kentucky|WKU|48|C60C30|KY',
Independent:'Notre Dame|ND|89|0C2340|IN;UConn|CONN|50|000E2F|CT',
'Big Sky':'Cal Poly|CPOL|38|154734|CA;Eastern Washington|EWU|44|A10022|WA;Idaho|IDHO|46|B3A369|ID;Idaho State|IDST|36|F47920|ID;Montana|MONT|55|70263C|MT;Montana State|MTST|58|003875|MT;Northern Arizona|NAU|40|003466|AZ;Northern Colorado|UNCO|32|013C65|CO;Portland State|PRST|33|154734|OR;Southern Utah|SUU|38|C8102E|UT;UC Davis|UCD|50|002855|CA;Utah Tech|UTU|30|BA1C21|UT;Weber State|WEB|42|492365|UT',
MVFC:'Illinois State|ILST|50|CE1126|IL;Indiana State|INST|34|00669A|IN;Murray State|MUR|30|002144|KY;North Dakota|UND|50|009A44|ND;Northern Iowa|UNI|46|4B116F|IA;South Dakota|SDAK|53|AD0000|SD;South Dakota State|SDST|60|0033A0|SD;Southern Illinois|SIU|48|720000|IL;Youngstown State|YSU|47|E21833|OH',
CAA:'UAlbany|ALBY|42|461660|NY;Bryant|BRY|34|1C1C1C|RI;Campbell|CAMP|36|F47920|NC;Elon|ELON|40|73000A|NC;Hampton|HAMP|36|00205B|VA;Maine|MNE|38|003263|ME;Monmouth|MONM|44|002D62|NJ;New Hampshire|UNH|45|003591|NH;North Carolina A&T|NCAT|37|004684|NC;Rhode Island|URI|48|75B2DD|RI;Sacred Heart|SHU|34|CE1141|CT;Stony Brook|STBK|40|990000|NY;Towson|TOW|40|FFBB00|MD',
UAC:'Abilene Christian|ACU|46|4F2683|TX;Austin Peay|APSU|42|C41E3A|TN;Central Arkansas|UCA|42|4F2D7F|AR;Eastern Kentucky|EKU|42|861F41|KY;North Alabama|UNA|36|46166B|AL;Tarleton State|TARL|56|4F2D7F|TX;West Florida|UWF|38|004C97|FL;West Georgia|UWG|34|0033A1|GA',
SoCon:'Chattanooga|UTC|44|00386B|TN;ETSU|ETSU|42|041E42|TN;Furman|FUR|42|582C83|SC;Mercer|MER|50|F76800|GA;Samford|SAM|38|0C2340|AL;Tennessee Tech|TNTC|46|4F2984|TN;The Citadel|CIT|32|3975B7|SC;VMI|VMI|28|AE122A|VA;Western Carolina|WCU|40|592C88|NC;Wofford|WOF|34|886E4C|SC',
'Big South-OVC':'Charleston Southern|CHSO|28|002855|SC;Eastern Illinois|EIU|34|004B83|IL;Gardner-Webb|GWU|32|BF2C37|NC;Lindenwood|LIN|30|222222|MO;Southeast Missouri|SEMO|40|C8102E|MO;Tennessee State|TNST|38|00539F|TN;UT Martin|UTM|40|0E1C3A|TN;Western Illinois|WIU|28|663399|IL',
Southland:'East Texas A&M|ETAM|30|00386C|TX;Houston Christian|HCU|32|00529B|TX;Incarnate Word|UIW|44|CB102E|TX;Lamar|LAM|46|E41C38|TX;McNeese|MCN|40|00529B|LA;Nicholls|NICH|38|C41230|LA;Northwestern State|NWST|28|492F92|LA;Southeastern Louisiana|SELA|42|006341|LA;Stephen F. Austin|SFA|48|3E2680|TX;UTRGV|RGV|40|F05023|TX',
Patriot:'Bucknell|BUCK|30|E87722|PA;Colgate|COLG|36|821019|NY;Fordham|FOR|36|860038|NY;Georgetown|GTWN|30|041E42|DC;Holy Cross|HC|40|602D89|MA;Lafayette|LAF|42|98002E|PA;Lehigh|LEH|46|653819|PA;Richmond|RICH|42|990000|VA;Villanova|NOVA|52|00205B|PA;William & Mary|W&M|42|115740|VA',
Pioneer:'Butler|BUT|26|13294B|IN;Davidson|DAV|28|AC1A2F|NC;Dayton|DAY|32|CE1141|OH;Drake|DRKE|36|004477|IA;Marist|MAR|26|C8102E|NY;Morehead State|MORE|28|005EB8|KY;Presbyterian|PRES|24|0060A9|SC;San Diego|SD|34|002868|CA;St. Thomas|STMN|38|500878|MN;Stetson|STET|24|0A5640|FL;Valparaiso|VALP|22|613318|IN',
NEC:'Central Connecticut|CCSU|32|1B49A2|CT;Chicago State|CHST|18|006633|IL;Duquesne|DUQ|40|041E42|PA;LIU|LIU|36|69B3E7|NY;Mercyhurst|MERC|26|00553E|PA;New Haven|UNHV|36|002D72|CT;Robert Morris|RMU|30|14234B|PA;Stonehill|STON|24|2F2A85|MA;Wagner|WAG|26|00483A|NY',
Ivy:'Brown|BRWN|30|4E3629|RI;Columbia|CLMB|32|9BCBEB|NY;Cornell|COR|30|B31B1B|NY;Dartmouth|DART|42|00693E|NH;Harvard|HARV|48|A51C30|MA;Penn|PENN|38|011F5B|PA;Princeton|PRIN|40|F58025|NJ;Yale|YALE|46|00356B|CT',
MEAC:'Delaware State|DSU|26|C41230|DE;Howard|HOW|38|003A63|DC;Morgan State|MORG|30|003A70|MD;Norfolk State|NSU|28|007A53|VA;North Carolina Central|NCCU|40|862633|NC;South Carolina State|SCST|42|862633|SC',
SWAC:'Alabama A&M|AAMU|32|660000|AL;Alabama State|ALST|36|C99700|AL;Alcorn State|ALCN|36|46166B|MS;Arkansas-Pine Bluff|UAPB|26|D4A017|AR;Bethune-Cookman|BCU|30|6C2F3F|FL;Florida A&M|FAMU|40|F47920|FL;Grambling State|GRAM|36|E2A600|LA;Jackson State|JKST|46|002147|MS;Mississippi Valley State|MVSU|20|006747|MS;Prairie View A&M|PVAM|38|4F2D7F|TX;Southern|SOU|40|4C9BCB|LA;Texas Southern|TXSO|30|860038|TX'};
const TEAMS=[];for(const c of CONFS)for(const x of RAW[c].split(';')){const [n,ab,pr,col,st]=x.split('|');TEAMS.push([n,ab,c,+pr,'#'+col,st])}
/* academic prestige: well-known academic schools get high grades, others land in a middle band */
const ACAD=Object.assign({},...'STAN NW DUKE VAN ND RICE HARV YALE PRIN CLMB PENN BRWN DART COR'.split(' ').map(a=>({[a]:.97})),...'MICH UCLA CAL USC GT WAKE BC UVA UNC ARMY NAVY AFA DAV GTWN W&M NOVA HC LEH LAF BUCK COLG FOR RICH UCD TUL SMU FUR UF TEX WIS ILL PUR OSU PSU MD UW UGA MIA BYU PITT SYR CPOL SD DAY BUT DRKE STMN'.split(' ').map(a=>({[a]:.82})));
const REG={};[['West','CA OR WA NV AZ UT ID MT WY CO NM HI'],['Southwest','TX OK LA AR'],['Midwest','OH MI IN IL WI MN IA MO KS NE ND SD KY'],['Southeast','FL GA AL MS TN SC NC'],['Northeast','PA NJ NY MD DE DC VA WV CT MA RI NH ME']].forEach(([r,s])=>s.split(' ').forEach(x=>REG[x]=r));

const RIVRAW="ALA|AUB|Iron Bowl;UGA|UF|Florida–Georgia game|1;TEX|OU|Red River Rivalry|1;MISS|MSST|Egg Bowl;TEX|TAMU|Lone Star Showdown;ALA|TENN|Third Saturday in October;ALA|LSU|Alabama–LSU rivalry;UGA|AUB|Deep South's Oldest Rivalry;TENN|VAN|Tennessee–Vanderbilt rivalry;UK|TENN|Kentucky–Tennessee rivalry;ARK|LSU|Battle for the Golden Boot;MIZ|ARK|Battle Line Rivalry;OSU|MICH|The Game;MICH|MSU|Paul Bunyan Trophy;MINN|WIS|Paul Bunyan's Axe;IOWA|NEB|Heroes Game;IND|PUR|Old Oaken Bucket;USC|UCLA|Victory Bell (USC–UCLA);ILL|NW|Land of Lincoln Trophy;IOWA|MINN|Floyd of Rosedale;UTAH|BYU|Holy War;KU|KSU|Sunflower Showdown;BAY|TCU|Revivalry;ARIZ|ASU|Territorial Cup;COLO|UTAH|Rumble in the Rockies;TTU|TCU|West Texas Championship;DUKE|UNC|Victory Bell (Duke–UNC);NCST|UNC|NC State–UNC rivalry;UVA|VT|Commonwealth Clash;CAL|STAN|Big Game;MIA|FSU|Miami–Florida State rivalry;PITT|SYR|Pitt–Syracuse rivalry;BC|SYR|Boston College–Syracuse rivalry;CLEM|SC|Palmetto Bowl;UF|FSU|Sunshine Showdown;UGA|GT|Clean, Old-Fashioned Hate;LOU|UK|Governor's Cup;IOWA|ISU|Cy-Hawk Trophy;ND|USC|Jeweled Shillelagh;ND|NAVY|Notre Dame–Navy series;ORE|ORST|Oregon–Oregon State rivalry;UW|WSU|Apple Cup;PITT|WVU|Backyard Brawl;COLO|CSU|Rocky Mountain Showdown;MIA|UF|Miami–Florida rivalry;ARMY|NAVY|Army–Navy Game|1;AFA|ARMY|Commander-in-Chief's Trophy (Air Force–Army);AFA|NAVY|Commander-in-Chief's Trophy (Air Force–Navy);BSU|FRES|Milk Can;USU|BYU|Old Wagon Wheel;APP|GASO|Deeper Than Hate;MEM|UAB|Memphis–UAB rivalry;TOL|BGSU|Battle of I-75;OHIO|M-OH|Battle of the Bricks;CMU|WMU|Victory Cannon;NEV|UNLV|Fremont Cannon;UNM|NMSU|Rio Grande Rivalry;TXST|UTSA|I-35 Rivalry;ULL|ULM|Louisiana–Monroe rivalry;TROY|USA|Battle for the Belt;TUL|USM|Battle for the Bell;RICE|HOU|Bayou Bucket;SDSU|FRES|Oil Can;WYO|CSU|Border War;MONT|MTST|Brawl of the Wild;SDAK|SDST|South Dakota Showdown;GRAM|SOU|Bayou Classic|1;FAMU|BCU|Florida Classic|1;HARV|YALE|The Game (Harvard–Yale);LAF|LEH|The Rivalry (Lafayette–Lehigh);IDHO|EWU|Idaho–Eastern Washington rivalry;WEB|IDST|Weber State–Idaho State rivalry;NAU|SUU|Grand Canyon Rivalry;JKST|ALCN|Soul Bowl;NCAT|NCCU|Aggie–Eagle Classic;HOW|MORG|Howard–Morgan State rivalry;FUR|WOF|Furman–Wofford rivalry;CIT|VMI|Military Classic of the South;UTC|ETSU|Chattanooga–ETSU rivalry;W&M|RICH|Capital Cup;CPOL|UCD|Golden Horseshoe;MCN|LAM|McNeese–Lamar rivalry;NICH|SELA|River Bell Classic;UNH|MNE|Brice-Cowell Musket;ALST|AAMU|Magic City Classic|1;PVAM|TXSO|Labor Day Classic";
const DT=['Normal','Impact','Star','Elite'],DTM=[.8,1,1.25,1.55],DTW={5:[25,35,28,12],4:[40,33,20,7],3:[55,28,13,4],2:[68,22,8,2]};
const TMN=['Born ready','Normal','Late bloomer'],TMW={OL:[12,38,50],DL:[18,47,35],EDGE:[18,47,35],TE:[20,50,30],K:[40,50,10],P:[40,50,10]},rollTM=pos=>{const w=TMW[pos]||[30,55,15];let x=R()*100;for(let i=0;i<3;i++){x-=w[i];if(x<=0)return i}return 1};
/* growth timing by year: born-ready players grow early, late bloomers (often linemen adding weight) grow later; strength program and facilities speed up late bloomers' early years */
function timing(p,t){const tm=p.tm==null?1:p.tm,y=p.y,boost=.25*gv(t,'fac')+(t.id===G.ut?.12*sk('strength'):0);let m=tm===0?[1.25,1.05,.85,.8][Math.min(y,4)-1]:tm===2?[.3+boost,.65+boost/2,1.9,2.1][Math.min(y,4)-1]:1;if(p.p==='OL'&&y<=2)m*=.85;return m}
const PHIL={bro:['Brotherhood','Culture first: keep the roster together and develop. Players are much less likely to transfer, chemistry builds, and lower-rated rosters play above their ratings. Two- and three-stars like the fit; NIL-hungry five-stars less so.'],bal:['Balanced','A mix of development and the open market.'],merc:['Mercenary','NIL first: chase the highest-rated recruits and transfers. NIL offers hit harder and you can reach higher, but players leave more easily and chemistry suffers.']};
function initPhil(t){if(t.phil)return;const T=tier(t);const w=T==='P4'?(t.pr>=85?[15,35,50]:[30,45,25]):T==='G6'?[40,45,15]:[50,45,5];let x=hashV(t.nm+'p',0,100),i=0;for(;i<2;i++){x-=w[i];if(x<=0)break}t.phil=t.ab==='UTAH'?'bro':['bro','bal','merc'][i];t.chem=t.phil==='bro'?.66:t.phil==='merc'?.44:.55}
const chemEdge=t=>((t.chem==null?.55:t.chem)-.5)*3*(t.phil==='bro'?1.3:1)*clamp(1+(66-t.r.ovr)/30,.6,1.6);
const rollDT=st=>{const w=DTW[st]||DTW[3];let x=R()*100;for(let i=0;i<4;i++){x-=w[i];if(x<=0)return i}return 0};
const POS={QB:[5,1],RB:[7,1],WR:[14,3],TE:[6,1],OL:[18,5],DL:[10,2],EDGE:[8,2],LB:[10,3],CB:[13,2],S:[10,2],K:[2,1],P:[2,1]};
/* player molds: what kind of player he is, which decides scheme fit */
const MOLDS={QB:['Pocket passer','Dual threat','Game manager'],RB:['Power back','Elusive back','Receiving back'],WR:['Deep threat','Possession','Slot'],TE:['Blocking TE','Receiving TE'],OL:['Pass protector','Road grader'],DL:['Nose tackle','Penetrator'],EDGE:['Speed rusher','Power end','Stand-up rusher'],LB:['Run stopper','Coverage LB'],CB:['Man corner','Zone corner','Slot corner'],S:['Box safety','Center fielder','Hybrid'],K:['Accurate','Big leg'],P:['Distance','Directional']};
const MW={QB:[45,33,22],RB:[38,40,22],WR:[34,36,30],CB:[38,37,25],S:[36,34,30],EDGE:[40,35,25]};
const rollM=pos=>{const w=MW[pos]||MOLDS[pos].map(()=>1),T=w.reduce((a,b)=>a+b,0);let x=R()*T;for(let i=0;i<w.length;i++){x-=w[i];if(x<=0)return i}return 0};
/* offensive schemes: starting slots, mold fit bonuses and play-calling pass rate */
const OL5=['OL','OL','OL','OL','OL'];
const OFF={pro:{n:'Pro style',sl:['QB',...OL5,'RB','TE','WR','WR','WR'],fit:{QB:{0:2,2:2,1:-1},RB:{0:1},TE:{0:1,1:1},OL:{0:1,1:1}},md:{pass:.5,run:.5},pr:.5,d:'Balanced under center: a pocket or game-manager QB, physical backs and tight ends.'},
 air:{n:'Air Raid',sl:['QB',...OL5,'RB','WR','WR','WR','WR'],fit:{QB:{0:3,1:0,2:-2},RB:{2:2},WR:{0:2,2:2},OL:{0:2,1:-1}},md:{pass:1.5,run:-1},pr:.55,d:'Four wide and throw it: needs a pocket passer, deep threats and slot receivers, and pass-protecting linemen.'},
 spread:{n:'Spread option',sl:['QB',...OL5,'RB','TE','WR','WR','WR'],fit:{QB:{1:4,0:-5,2:-2},RB:{1:2,0:0},WR:{2:1},OL:{1:1}},md:{run:1.5,pass:-.5},pr:.42,qr:.18,d:'Read option with a running quarterback: a slow pocket passer is a bad fit. Elusive backs and slot receivers thrive.'},
 power:{n:'Power run',sl:['QB',...OL5,'RB','TE','TE','WR','WR'],fit:{QB:{2:2,0:0,1:0},RB:{0:3,1:-1},TE:{0:3,1:-1},OL:{1:3,0:-2}},md:{run:2,pass:-1.5},pr:.38,d:'Two tight ends and a downhill back behind road graders. Game managers fit; finesse players don\'t.'},
 rpo:{n:'RPO spread',sl:['QB',...OL5,'RB','TE','WR','WR','WR'],fit:{QB:{1:2,0:1},RB:{2:2},WR:{2:1,1:1},TE:{1:1}},md:{pass:.75,run:.75},pr:.52,qr:.12,d:'Run-pass options: dual-threat or pocket QBs both work; receiving backs and possession receivers help.'}};
/* defensive slots: eligible positions (first is natural), mold bonuses */
const DS={DT:{e:['DL','EDGE'],f:{DL:{0:1,1:1},EDGE:{1:0,0:-2,2:-2}}},DE:{e:['EDGE','DL'],f:{EDGE:{0:2,1:2,2:0},DL:{1:0,0:-2}}},DL3:{e:['DL','EDGE'],f:{DL:{0:2,1:0},EDGE:{1:1,0:-1,2:-1}}},OLB:{e:['EDGE','LB'],f:{EDGE:{2:3,0:1,1:-1},LB:{1:0,0:-1}}},LB:{e:['LB','EDGE','S'],f:{LB:{0:1,1:1},EDGE:{2:0},S:{0:0}}},CB:{e:['CB','S'],f:{CB:{0:1,1:1,2:0},S:{2:-1}}},NB:{e:['CB','S'],np:1,f:{CB:{2:3,0:0,1:0},S:{2:3,0:-1,1:-1}}},S:{e:['S','CB'],f:{S:{0:1,1:1,2:1},CB:{1:0,2:-1}}}};
const DEF={'43':{n:'4-3',sl:['DT','DT','DE','DE','LB','LB','LB','CB','CB','S','S'],fit:{LB:{0:1},S:{0:1}},md:{rdef:1},d:'Four down linemen with defensive ends off the edge; three linebackers. Run stoppers and box safeties fit.'},
 '34':{n:'3-4',sl:['DL3','DL3','DL3','OLB','OLB','LB','LB','CB','CB','S','S'],fit:{DL:{0:1}},md:{rdef:1,pdef:.6},d:'Three linemen anchored by a nose tackle, with stand-up edge rushers playing outside linebacker.'},
 '425':{n:'4-2-5',sl:['DT','DT','DE','DE','LB','LB','CB','CB','S','S','NB'],fit:{LB:{1:1},S:{1:1}},md:{pdef:1.2,rdef:-.5},d:'Nickel base: a slot corner or hybrid safety plays the fifth DB. Speed rushers and coverage linebackers fit.'},
 '335':{n:'3-3-5',sl:['DL3','DL3','DL3','LB','LB','LB','CB','CB','S','S','NB'],fit:{LB:{1:1},S:{2:1}},md:{pdef:1,rdef:-.5},d:'Three linemen, three linebackers and five DBs. Coverage linebackers and hybrid safeties are key.'}};
const SPC={K:{e:['K','P'],f:{}},P:{e:['P','K'],f:{}}};
const POSL=Object.keys(POS),ROSTER=105,NREC=7000,OFFMAX=40;
const FN='Jalen Marcus Tyler DeShawn Caleb Bryce Jaxon Malik Trey Cole Isaiah Darius Ethan Jordan Kendrick Logan Mason Nate Owen Quinn Reggie Sam Tavion Xavier Zion Carson Drew Eli Gavin Hunter Jamal Kobe Luke Miles Noah Preston Ryan Shane Ty Wyatt Andre Brandon Cam Dante Garrett Javon Keon Levi Micah Roman Aiden Blake Chase Dylan Elijah Grant Jace Kai Landon Nico Omar Parker Reid Tristan'.split(' ');
const LN='Johnson Williams Brown Davis Miller Wilson Moore Taylor Anderson Thomas Jackson White Harris Martin Thompson Robinson Clark Lewis Walker Hall Allen Young King Wright Hill Green Adams Baker Nelson Carter Mitchell Perez Roberts Turner Phillips Campbell Parker Evans Edwards Collins Stewart Morris Rogers Reed Cook Bell Murphy Bailey Cooper Howard Ward Brooks Sanders Price Bennett Wood Barnes Ross Henderson Coleman Jenkins Perry Powell Long Patterson Hughes Washington Butler Simmons Foster Bryant Alexander Russell Griffin Hayes Myers Ford Graham Wallace Booker Dixon Fields Holmes Lowe Mack Owens Pierce Reeves Tate Vaughn Watts'.split(' ');
const STW={TX:14,FL:12,CA:10,GA:9,AL:4,LA:4,OH:5,PA:4,NC:4,SC:3,TN:3,VA:3,MI:3,OK:2,AZ:2,MS:3,IL:2,NJ:3,MD:2,KY:1,UT:1,CO:1,OR:1,WI:1,IA:1,NE:1,KS:1,AR:1,MO:2,IN:1,MN:1,WA:1,NY:1.5,NV:1,WV:1,MA:1,HI:.5,NM:.5,ID:.5,ND:.4,WY:.2,DE:.3,CT:.5,MT:.5,SD:.4,NH:.3,ME:.3,RI:.3,DC:.4};
const wpick=o=>{let s=0;for(const k in o)s+=o[k];let x=R()*s;for(const k in o){x-=o[k];if(x<=0)return k}return Object.keys(o)[0]};
const POSW=Object.fromEntries(POSL.map(p=>[p,POS[p][0]]));
const ROLES={HC:'Head coach',OC:'Offensive coordinator',DC:'Defensive coordinator'};

/* ---------- recruiting services: final-class star counts and rating scales ---------- */
const SVC={Rivals:{n:'Rivals',top:'Rivals300',topN:300,c:[32,368,2100],b:{5:[98,100],4:[90,97],3:[80,89]},nr:'NR',note:'32 five-stars and 400 blue-chips, on a 100-point scale. Rivals rates 3-, 4- and 5-stars; everyone else is unrated.'},
 '247Sports':{n:'247Sports',top:'Top247',topN:247,c:[32,368,2000],b:{5:[98,100],4:[90,97],3:[80,89],2:[70,79]},note:'32 five-stars and a 400 blue-chip cap, on a 100-point scale (70–79 two-stars).'},
 ESPN:{n:'ESPN',top:'ESPN 300',topN:300,c:[23,300,1800],b:{5:[90,94],4:[80,89],3:[70,79],2:[60,69]},note:'About two dozen five-stars and the ESPN 300, graded 60–100 (90+ five-stars).'}};

/* ---------- school grades (recruit priorities) ---------- */
const CATS={time:'Playing time',prox:'Proximity to home',nil:'NIL',pro:'Pro potential',champ:'Championship contender',cult:'Winning culture',fac:'Athletic facilities',acad:'Academic prestige',brand:'Brand exposure',stad:'Stadium atmosphere',coach:'Coach prestige',stab:'Coach stability',campus:'Campus lifestyle',trad:'Program tradition',conf:'Conference prestige'};
const PW_HI={cult:9,nil:16,pro:16,champ:14,brand:10,time:8,fac:8,coach:7,stad:5,prox:5,trad:4,conf:4,acad:3,stab:3,campus:3},PW_LO={cult:8,time:16,prox:14,nil:9,acad:8,stab:8,coach:7,pro:7,fac:6,champ:5,campus:6,brand:4,stad:4,trad:3,conf:3};
const DBN={5:.67,4:.57,3:.47,2:.37};
const LETTERS=[[.93,'A+'],[.87,'A'],[.82,'A-'],[.77,'B+'],[.72,'B'],[.67,'B-'],[.62,'C+'],[.57,'C'],[.52,'C-'],[.47,'D+'],[.42,'D'],[.37,'D-'],[-1,'F']];
const letter=v=>LETTERS.find(([x])=>v>=x)[1];
const FACT=['Basic','Competitive','Premier','Elite','National Powerhouse'],FACV=[.3,.46,.62,.78,.93];

/* ---------- money ---------- */
const FIN={P4:{rev:60000,rp:300,gate:3000,def:0,up:6000,cash:15000,bowl:2000,po:4000,nil:15000,step:1000},G6:{rev:14000,rp:80,gate:500,def:900,up:1200,cash:1500,bowl:1000,po:3000,nil:2500,step:250},FCS:{rev:1800,rp:25,gate:120,def:380,up:250,cash:300,bowl:600,po:150,nil:150,step:25}};

/* ---------- coach skill trees (inspired by NCAA 14 coach skills and College Football archetypes) ---------- */
const TREES=[
 {id:'rec',n:'Recruiter',roles:['HC'],perk:'Firm Handshake: +60 XP for every signee',sk:[['eye','Talent Evaluator','Scouting costs 5 → 3 → 2 → 1 points. Silver and up shows a recruit\'s top priority without scouting.'],['smooth','Smooth Talker','Calls and visits sway recruits 10% more per tier.'],['hours','Long Hours','+10 recruiting points every week per tier.'],['closer','Closer','Recruits commit 6 interest points sooner per tier. Gold adds a chance of an instant commit when you offer.']]},
 {id:'mot',n:'Motivator',roles:['HC'],perk:'Grow Together: +5 XP for every rating point your players gain in the offseason',sk:[['fire','Fire Up','All team ratings +0.5 per tier.'],['clutch','Clutch','Your team +1.5 in the 4th quarter and overtime per tier.'],['big','Big Game','+1.2 against ranked teams and in the postseason per tier.'],['retain','Players\' Coach','Juniors are 12% less likely to leave early per tier.']]},
 {id:'tac',n:'Tactician',roles:['HC'],perk:'Winner: +80 XP for every win',sk:[['setup','Setup Artist','Play action +1 per tier.'],['road','Road Warrior','Cancels 0.5 of the home team\'s edge per tier.'],['kick','Special Teams Ace','Field goals +3% and punts +2 yards per tier.'],['fourth','Short-Yardage Guru','Runs on 3rd and 4th and short +0.8 yards per tier.']]},
 {id:'dev',n:'Talent Developer',roles:['HC','OC','DC'],perk:'Draft Dividends: +250 XP for every player who leaves early for the draft',sk:[['strength','Strength Program','Offseason progression +10% per tier, and late bloomers reach playable weight sooner.'],['qbw','QB Whisperer','Quarterbacks gain 1 extra point per tier each offseason.'],['ready','Day-One Ready','Freshmen arrive +1.5 OVR per tier.'],['walkon','Walk-on Program','Walk-ons arrive +3 OVR per tier.']]},
 {id:'pb',n:'Program Builder',roles:['HC'],perk:'Winning Together: +150 XP for every school upgrade and prestige point gained',sk:[['grades','Builder','School upgrades cost 10% less per tier.'],['ad','AD\'s Favorite','The athletic director forgives 0.8 more wins of shortfall per tier.'],['media','Media Darling','Brand Exposure +5% and Coach Prestige +4% per tier.'],['pipeline','Pipelines','Interest +8% per tier with recruits from your state and region.']]},
 {id:'rain',n:'Rainmaker',roles:['HC'],perk:'Budget Booster: +100 to 400 XP for every payday: money games, postseason payouts and the yearly NIL haul',sk:[['booster','Booster Club','Yearly NIL collective money +12% per tier.'],['dealmaker','Deal Maker','NIL offers cost 10% less per tier.'],['fundraiser','Fundraiser','Media and conference revenue +4% per tier.'],['guarantee','Guarantee Negotiator','Money-game payouts +15% per tier.']]},
 {id:'off',n:'Offensive Scheme',roles:['HC','OC'],perk:'Points Machine: +60 XP every time your offense scores 30+',sk:[['cannon','Cannon','Passing offense +0.7 per tier.'],['wall','Great Wall','Offensive line +1 per tier: fewer sacks, better runs.'],['daylight','Daylight','Run offense +0.7 per tier.'],['hands','Sure Hands','Completion rate +1% per tier.']]},
 {id:'def',n:'Defensive Scheme',roles:['HC','DC'],perk:'Lockdown: +60 XP every time your defense allows 17 or fewer',sk:[['nofly','No Fly Zone','Pass defense +0.7 per tier.'],['roadclosed','Road Closed','Run defense +0.7 per tier.'],['charge','Pass Rush','Defensive line +1 per tier: more sacks.'],['ballhawk','Ball Hawk','Interception chance +0.5% per tier.']]}];
const SKT={};TREES.forEach(t=>t.sk.forEach(s=>SKT[s[0]]=t));
const ARCH={HC:['rec','mot','tac','dev','pb','rain'],OC:['off','dev'],DC:['def','dev']};
const TIER=['','Bronze','Silver','Gold'];

let G=null;const ui={tab:'home',rf:{pos:'',st:'',view:'all',sort:'stars'},rshow:30,box:null,confirmNew:0,msg:'',sconf:'Big Sky',srole:'HC',sarch:'rec',ssvc:'Rivals',stc:null,gf:'top',rkAll:0,rdv:null,bdv:null};
const TM=id=>G.teams[id],UT=()=>G.teams[G.ut],RC=id=>G.recIdx[id]||(G.ptIdx&&G.ptIdx[id]),role=()=>G.co.role,isHC=()=>G.co.role==='HC',SV=()=>SVC[G.svc];
const tier=t=>t.dv==='FCS'?'FCS':(CONF[t.cf].g==='P4'||t.ab==='ND')?'P4':'G6';
const tierB=t=>({P4:.2,G6:0,FCS:-.18})[tier(t)];
const skRaw=id=>(G&&G.co.sk[id])||0;
const sk=id=>SKT[id].roles.includes(role())?skRaw(id):0;
const lum=h=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return(.299*r+.587*g+.114*b)/255};
const txt=h=>lum(h)>.62?'#111':'#fff';
const abbrName=n=>{const i=n.indexOf(' ');return n[0]+'. '+n.slice(i+1)};
const money=k=>(k<0?'−':'')+(Math.abs(k)>=1000?'$'+(Math.abs(k)/1000).toFixed(Math.abs(k)>=10000?0:1)+'M':'$'+Math.round(Math.abs(k))+'K');
let CAVG={};const confAvgs=()=>{CAVG={};const s={},n={};for(const t of G.teams){s[t.cf]=(s[t.cf]||0)+t.pr;n[t.cf]=(n[t.cf]||0)+1}for(const c in s)CAVG[c]=s[c]/n[c]};
const expW=t=>clamp(6+(t.pr-(t.cf==='Independent'?60:CAVG[t.cf]||55))*.18+(t.pr-55)*.02,2,11);

/* ---------- coach XP ---------- */
const xpNeed=l=>400+150*(l-1);
function gainXP(n){if(!G||n<=0)return;const c=G.co;c.xp+=Math.round(n);while(c.lvl<50&&c.xp>=xpNeed(c.lvl)){c.xp-=xpNeed(c.lvl);c.lvl++;const p=c.lvl%5===0?2:1;c.cp+=p;G.news.unshift(`Level up! Coach level ${c.lvl}, +${p} coach point${p>1?'s':''}.`)}}
const archIs=id=>G.co.arch===id;
function skCost(id){const lv=skRaw(id);return lv>=3?0:lv+1+(SKT[id].id===G.co.arch?0:1)}
function buySkill(id){const c=skCost(id);if(!c||G.co.cp<c)return;G.co.cp-=c;G.co.sk[id]=skRaw(id)+1}

/* ---------- players & ratings ---------- */
const pnm=p=>typeof p.n==='number'?FN[p.n>>8]+' '+LN[p.n&255]:p.n;
function mkP(pos,yr,base){const o=clamp(Math.round(gauss(base+yr*3,6)),30,95);return{i:G.pid++,n:(rint(0,FN.length-1)<<8)|rint(0,LN.length-1),p:pos,m:rollM(pos),y:yr,o,pt:clamp(o+rint(0,22)-yr*3,o,99),dt:rollDT(3),tm:rollTM(pos)}}
let PIDX=new Map(),PTM=new Map();function buildPidx(){PIDX=new Map();PTM=new Map();for(const t of G.teams)for(const p of t.ro){if(p.i==null)p.i=G.pid++;if(p.m==null)p.m=rollM(p.p);PIDX.set(p.i,p);PTM.set(p.i,t.id)}}
const PP=id=>PIDX.get(id),mold=p=>MOLDS[p.p]?MOLDS[p.p][p.m||0]:'';
/* lineup: scheme slots filled by depth chart overrides, then best effective rating */
const slotDef=(side,k,t)=>side==='o'?{e:[k],f:{}}:side==='d'?DS[k]:SPC[k];


/* ---------- real-world program data ---------- */
// Athletic department revenue, fiscal 2024, $ millions (Knight-Newhouse College Athletics Database). Private schools don't report: '~' values are estimates.
const REV={ALA:234.8,ARK:170.6,AUB:194.4,UF:200.1,UGA:241.8,UK:201.7,LSU:220.3,MSST:127.2,MIZ:168,OU:208.8,MISS:149.3,SC:183.5,TENN:234.1,TEX:331.9,TAMU:266.4,ILL:174.1,IND:173.6,IOWA:173.2,MD:127.8,MICH:238.9,MSU:163.7,MINN:151.1,NEB:220.2,OSU:254.9,ORE:169.2,PSU:220.8,PUR:134.9,RUTG:136.8,UCLA:119,UW:190.9,WIS:190.6,ARIZ:134.5,ASU:144.1,CIN:96.7,COLO:146.6,HOU:88.2,ISU:122.1,KU:135.2,KSU:104.1,OKST:134.8,TTU:126.8,UCF:98.2,UTAH:109.8,WVU:108.3,CAL:116.8,CLEM:193.9,FSU:185,GT:141.8,LOU:150.6,NCST:133.2,UNC:164.5,UVA:153.5,VT:139.5,ARMY:68.3,CLT:53.5,ECU:68,FAU:56.2,MEM:67.5,UNT:53.4,UAB:43.3,USF:103.5,UTSA:52.9,APP:52,ARST:36.9,CCU:47,GASO:37.7,GAST:38.4,ULL:33.6,LT:22.9,MRSH:47.8,ODU:53,USA:39.3,USM:32.2,TROY:37.2,ULM:18.2,AFA:79.3,HAW:57.7,NEV:53.3,UNM:54.6,NIU:29.2,SJSU:44.2,UNLV:60.5,UTEP:39.1,WYO:54.8,BSU:68.4,CSU:73.5,FRES:56.1,ORST:120.3,SDSU:91.4,TXST:43.8,USU:55.8,WSU:89.5,AKR:36.6,BALL:32.4,BGSU:32.4,BUFF:42.3,CMU:36.4,EMU:37.2,KENT:32.4,'M-OH':40.3,OHIO:37.4,TOL:38.7,MASS:63.8,WMU:39.8,FIU:43.4,MTSU:52.4,NMSU:43.2,WKU:45.2,CONN:105.6};
const REVE={VAN:110,NW:140,USC:230,BAY:130,BYU:100,TCU:130,BC:100,DUKE:140,MIA:120,PITT:120,SMU:110,STAN:170,SYR:110,WAKE:90,NAVY:70,RICE:50,TEM:70,TUL:75,TLSA:45,JMU:60,NDSU:40,SAC:30,DEL:45,JVST:30,KENN:30,LIB:60,MOST:35,SHSU:30,ND:250,MTST:28,MONT:28,SDST:30,UND:26,SDAK:22,ILST:22,UNI:22,YSU:20,HOW:30,JKST:22,FAMU:22,VILL:30,NOVA:30,RICH:28,'W&M':30,HARV:30,YALE:30,PRIN:28,PENN:30,DART:25,COR:25,BRWN:25,CLMB:28,UCD:30,CPOL:25,EWU:20,IDHO:24,TARL:24,FUR:22,UTC:22};
const REVREF={P4:150,G6:50,FCS:16};
// Extra NIL money beyond revenue sharing, $K a year: big collectives, external deals and outside capital (Utah's $500M private-equity partnership, Texas Tech's booster-backed deals).
const NILX={UTAH:9000,TTU:16000,TEX:12000,OSU:9000,ORE:9000,MIA:8000,LSU:6000,UGA:6000,ALA:6000,TAMU:8000,TENN:5000,MICH:6000,SMU:6000,LOU:4000,OU:5000,ND:5000,USC:5000,FSU:3000,CLEM:3000,BYU:4000,ARIZ:2000,COLO:3000,KU:2000};
function nilAddT(t){if(!(t.id===G.ut&&isHC()))return Math.round(nilAddT0(t)*(1+.12*skC(t,'booster')));return nilAddT0(t)}
const rsCap=()=>Math.round(20500*Math.pow(1.04,Math.max(0,(G?G.yr:2025)-2025)));const FBS_SHARE={P4:.38,G6:.33,FCS:.3};const fbShare=t=>FBS_SHARE[tier(t)];
const deptShare=t=>{const fm=finM(t),T=tier(t);return T==="P4"?rsCap():T==='G6'?Math.round((3300+4000*fm)*rsCap()/20500):Math.round((130+200*fm)*rsCap()/20500)};
function nilAddT0(t){const fm=finM(t),T=tier(t);const share=Math.round(deptShare(t)*.75);
 const coll=Math.round(FIN[T].nil*(.3+t.pr/200)*Math.pow(fm,.8));return share+coll+(NILX[t.ab]||0)}
// Conference media deals ($K per school per year) and the season each deal runs through. 2025 distributions: Big Ten ~$76M, SEC ~$72M, ACC ~$43M (partial shares for Cal, Stanford, SMU), Big 12 ~$41M; Group of Six and FCS values are estimates.
const MEDIA0={'Big Ten':[76000,2029],SEC:[72400,2033],ACC:[43000,2035],'Big 12':[41000,2030],American:[7000,2030],'Mountain West':[4500,2031],'Pac-12':[5000,2031],'Sun Belt':[3000,2030],MAC:[1500,2026],CUSA:[1200,2029],Independent:[0,2099]};
const PARTIAL0={CAL:.45,STAN:.45,SMU:0,ND:0};
function initMedia(){if(G.media)return;G.media={};for(const c of CONFS){const m=MEDIA0[c]||[CONF[c].g==='FCS'?400:2000,2030];G.media[c]={pps:m[0],end:m[1],v0:null,hist:[]}}for(const t of G.teams){t.cf0=t.cf;t.sh=PARTIAL0[t.ab]??1}G.media._nd=50000}
const mediaOf=t=>{if(!G.media)return 0;if(t.ab==='ND'&&t.cf==='Independent')return G.media._nd||50000;const m=G.media[t.cf];return m?Math.round(m.pps*(t.sh??1)):0};
const media0=t=>{const m=MEDIA0[t.cf0||t.cf];if(t.ab==='ND')return 50000;return m?m[0]*(PARTIAL0[t.ab]??1):(CONF[t.cf0||t.cf]&&CONF[t.cf0||t.cf].g==='FCS'?400:2000)};
const revOf=t=>(REV[t.ab]??REVE[t.ab]??Math.round(REVREF[tier(t)]*(.7+t.pr/(t.dv==='FCS'?110:140))*10)/10)+(t.revAdj||0)+(G&&G.media?(mediaOf(t)-media0(t))/1000:0);
const confVal=c=>{const M=G.teams.filter(t=>t.cf===c);if(!M.length)return 0;return M.reduce((s,t)=>s+t.pr+20*(t.mom||0),0)/M.length+2.5*M.filter(t=>t.pr>=85).length+M.length*.4};
function mediaYear(){initMedia();for(const c of CONFS){const m=G.media[c];if(!m||c==='Independent')continue;const v=confVal(c);if(!v){m.pps=0;continue}if(m.v0==null){m.v0=v;continue}
  const early=Math.abs(v/m.v0-1)>.12&&R()<.3&&G.yr<m.end;if(G.yr<m.end&&!early)continue;const old=m.pps,g=clamp((v/m.v0-1)*1.6+.12+(R()-.5)*.1,-.35,.9);m.pps=Math.max(CONF[c].g==='FCS'?150:500,Math.round(old*(1+g)));m.end=G.yr+rint(5,8);m.v0=v;m.hist.unshift({y:G.yr+1,pps:m.pps,old,early});
  const big=CONF[c].g==='P4'||c===UT().cf;if(big)G.news.unshift(`${early?'Renegotiated early: ':''}The ${c} signs a new media deal: ${money(m.pps)} per school a year through ${m.end+1} (${m.pps>=old?'up':'down'} ${Math.abs(Math.round((m.pps/old-1)*100))}%).`)}
 for(const t of G.teams)if(t.sh<1&&t.shy&&G.yr>=t.shy){t.sh=1;t.shy=null}}
const revEst=t=>REV[t.ab]==null;
const finM=t=>clamp(revOf(t)/REVREF[tier(t)],.45,2.2);
// Academic standing: approximate tiers from the 2026 U.S. News rankings (national universities; service academies and Patriot/Ivy schools by their liberal-arts or national standing).
const ACADT={STAN:.98,NW:.97,DUKE:.97,VAN:.97,ND:.96,RICE:.96,HARV:.99,YALE:.99,PRIN:.99,CLMB:.98,PENN:.98,BRWN:.97,DART:.97,COR:.97,CAL:.95,UCLA:.95,MICH:.94,GTWN:.95,NAVY:.94,AFA:.92,ARMY:.92,USC:.92,UVA:.92,GT:.92,UNC:.91,UF:.9,TEX:.9,WAKE:.9,BC:.9,DAV:.9,'W&M':.89,COLG:.89,UW:.88,WIS:.88,ILL:.88,LAF:.88,HC:.87,RICH:.87,NOVA:.88,UGA:.86,PUR:.86,MD:.86,OSU:.85,BUCK:.86,LEH:.85,TUL:.84,MIA:.84,SMU:.83,UCD:.82,FOR:.8,PSU:.8,RUTG:.8,PITT:.8,SYR:.8,VT:.8,MINN:.8,FSU:.8,TAMU:.79,CLEM:.78,BYU:.78,CONN:.78,IND:.77,NCST:.77,FUR:.78,CPOL:.78,SD:.77,MSU:.76,BAY:.75,BUT:.75,TCU:.74,COLO:.74,IOWA:.74,HOW:.72,UTAH:.7,DAY:.7,DRKE:.7,STMN:.7,ORE:.66,ASU:.66,ISU:.66,USF:.66,CIN:.65,ARIZ:.65,AUB:.65,TENN:.65,SDSU:.65,MIZ:.64,OU:.64,NEB:.63,SC:.63,ALA:.62,KU:.62,UCF:.62,CSU:.62,ORST:.6,UK:.6,LSU:.6,ARK:.6,MISS:.6,HOU:.6,TEM:.6,TTU:.6,JMU:.6,LOU:.58,KSU:.58,OKST:.58,MSST:.55,WVU:.55,WSU:.55,DEL:.62,MASS:.62,BUFF:.55,'M-OH':.6,ECU:.5};
const acadOf=t=>ACADT[t.ab]??ACAD[t.ab]??hashV(t.nm,.38,.56);
const acadL=v=>v>=.93?'Elite (top 25 nationally)':v>=.85?'Top 50':v>=.75?'Top 100':v>=.6?'Top 200':'Regional / open access';
const admitNeed=t=>{const a=acadOf(t);return a>=.93?.5:a>=.85?.33:a>=.75?.18:0};
const acOf=r=>{if(r.ac==null){const rn=srng(((r.id||r.i||1)+11)*69069);r.ac=clamp(+(rn()*.7+rn()*.3+(r.pri&&r.pri.includes('acad')?.25:0)).toFixed(2),0,1)}return r.ac};
const admissible=(t,r)=>acOf(r)>=admitNeed(t);
const acL=v=>v>=.75?'Strong student':v>=.45?'Solid student':v>=.25?'Borderline':'Academic risk';

/* ---------- geography: state centers, altitude, climate ---------- */
const STLL={AL:[32.8,-86.8],AZ:[34.2,-111.7],AR:[34.9,-92.4],CA:[36.8,-119.4],CO:[39,-105.5],CT:[41.6,-72.7],DE:[39,-75.5],DC:[38.9,-77],FL:[28.6,-82.4],GA:[32.7,-83.4],HI:[21.3,-157.8],ID:[44.1,-114.6],IL:[40,-89.2],IN:[39.9,-86.3],IA:[42,-93.5],KS:[38.5,-98.4],KY:[37.5,-85.3],LA:[31,-92],ME:[45.4,-69.2],MD:[39,-76.8],MA:[42.3,-71.8],MI:[44.3,-85.4],MN:[46.3,-94.3],MS:[32.7,-89.7],MO:[38.4,-92.5],MT:[47,-109.6],NE:[41.5,-99.8],NV:[39.3,-116.6],NH:[43.7,-71.6],NJ:[40.2,-74.7],NM:[34.4,-106.1],NY:[42.9,-75.5],NC:[35.6,-79.4],ND:[47.5,-100.5],OH:[40.3,-82.8],OK:[35.6,-97.5],OR:[44,-120.5],PA:[40.9,-77.8],RI:[41.7,-71.5],SC:[33.9,-80.9],SD:[44.4,-100.2],TN:[35.9,-86.4],TX:[31.5,-99.3],UT:[39.3,-111.7],VT:[44,-72.7],VA:[37.5,-78.8],WA:[47.4,-120.5],WV:[38.6,-80.6],WI:[44.6,-89.9],WY:[43,-107.5]};
const ALT={UTAH:4657,BYU:4550,USU:4775,WEB:4460,SUU:5840,AFA:7258,WYO:7220,COLO:5345,CSU:5003,UNM:5100,NMSU:3900,NEV:4505,MTST:4820,UNCO:4675,IDST:4460,NAU:6910,UTEP:3740,MONT:3200,BSU:2730,UNLV:2030,UTU:2700,EWU:2350,IDHO:2570};
const COLD=new Set('MN WI MI IA ND SD NE MT WY ID UT CO NY MA VT NH ME PA OH IN IL CT RI NJ WA'.split(' ')),WARM=new Set('FL TX LA MS AL GA SC AZ CA HI'.split(' '));
const miles=(a,b)=>{const A=STLL[a]||[38,-95],B=STLL[b]||[38,-95],r=Math.PI/180,dl=(B[0]-A[0])*r,dg=(B[1]-A[1])*r,x=Math.sin(dl/2)**2+Math.cos(A[0]*r)*Math.cos(B[0]*r)*Math.sin(dg/2)**2;return a===b?120:Math.round(3959*2*Math.asin(Math.sqrt(x)))};
function gameEnv(g,H,A){if(g.n)return{n:1,txt:'Neutral site'};const w=G.wk,lat=(STLL[H.st]||[38])[0],dome=['SYR','UNLV','TLSA'].includes(H.ab)&&false;
 const rn=srng((G.yr*1000+w*50+H.id*7+A.id)>>>0),temp=Math.round(clamp(92-(lat-25)*1.5-(w-1)*2.6*(lat>37?1.25:.8)+(ALT[H.ab]?-(ALT[H.ab]-2000)/700:0)+(rn()-.5)*16,-5,100));
 const p=rn();let cond='Clear';if(p<.2)cond=temp<=33?'Snow':'Rain';else if(p<.3)cond='Wind';
 const alt=ALT[H.ab]||0,altE=alt>=3800&&!(ALT[A.ab]>=3500)?.4+(alt-3800)/3400*.6:0,mi=miles(H.st,A.st),trav=H.st==='HI'||A.st==='HI'?1:mi>2200?.7:mi>1500?.4:0,cold=w>=9&&COLD.has(H.st)&&WARM.has(A.st)&&temp<45?.5:0;
 return{t:temp,c:cond,alt,mi,altE,trav,cold}}
const wxTxt=e=>e.n?'':`${e.t}°F${e.c!=='Clear'?', '+e.c.toLowerCase():''}${e.alt>=3800?` · ${e.alt.toLocaleString()} ft`:''}${e.mi>1500?` · visitors traveled ${e.mi.toLocaleString()} mi`:''}`;
/* ---------- player attributes (0-99) ---------- */
const AK=['SPD','STR','AGI','AWR','THP','THA','CAR','CTH','RTE','BLK','PRS','TAK','COV','KPW','KAC'];
const AN={SPD:'Speed',STR:'Strength',AGI:'Agility',AWR:'Awareness',THP:'Throw power',THA:'Throw accuracy',CAR:'Ball carrying',CTH:'Catching',RTE:'Route running',BLK:'Blocking',PRS:'Pass rush',TAK:'Tackling',COV:'Coverage',KPW:'Kick power',KAC:'Kick accuracy'};
const AW={QB:{THA:.32,THP:.22,AWR:.28,SPD:.08,AGI:.05,CAR:.05},RB:{SPD:.25,AGI:.2,CAR:.2,STR:.12,CTH:.1,AWR:.08,BLK:.05},WR:{SPD:.25,CTH:.25,RTE:.25,AGI:.12,AWR:.08,STR:.05},TE:{CTH:.22,BLK:.25,STR:.15,RTE:.13,SPD:.1,AWR:.1,AGI:.05},
 OL:{BLK:.5,STR:.3,AWR:.15,AGI:.05},DL:{PRS:.3,STR:.3,TAK:.2,AWR:.1,AGI:.1},EDGE:{PRS:.35,SPD:.2,STR:.15,TAK:.15,AGI:.1,AWR:.05},LB:{TAK:.3,AWR:.25,SPD:.15,COV:.12,STR:.1,PRS:.08},CB:{COV:.4,SPD:.3,AGI:.15,AWR:.1,TAK:.05},S:{COV:.3,SPD:.2,TAK:.2,AWR:.2,AGI:.1},K:{KPW:.45,KAC:.5,AWR:.05},P:{KPW:.55,KAC:.4,AWR:.05}};
const AMOD={QB:[{THA:4,THP:3,SPD:-10,AGI:-5},{SPD:9,AGI:7,CAR:6,THP:-2,THA:-3},{AWR:5,THA:2,THP:-4}],RB:[{STR:8,CAR:4,SPD:-3,AGI:-4},{AGI:7,SPD:4,STR:-5},{CTH:9,RTE:5,STR:-4}],WR:[{SPD:7,RTE:-3},{CTH:6,RTE:3,SPD:-4},{AGI:6,RTE:4,STR:-4}],TE:[{BLK:8,STR:5,CTH:-5,SPD:-3},{CTH:6,RTE:5,SPD:3,BLK:-6}],
 OL:[{AGI:6,AWR:2,STR:-3},{STR:7,AGI:-5}],DL:[{STR:8,AGI:-6,SPD:-4},{AGI:6,PRS:4,STR:-4}],EDGE:[{SPD:7,AGI:4,STR:-5},{STR:7,PRS:2,SPD:-4},{COV:8,AGI:3,PRS:-3}],LB:[{TAK:5,STR:5,COV:-6},{COV:7,SPD:4,STR:-4}],CB:[{SPD:5,COV:3,AWR:-3},{AWR:6,COV:2,SPD:-3},{AGI:6,TAK:3,SPD:-2}],
 S:[{TAK:6,STR:4,COV:-4},{COV:5,SPD:4,TAK:-3},{}],K:[{KAC:7,KPW:-5},{KPW:8,KAC:-4}],P:[{KPW:7,KAC:-4},{KAC:7,KPW:-4}]};
const BASEA={QB:{SPD:62,STR:50},RB:{STR:62,THP:30,THA:25},WR:{STR:50,THP:30},TE:{THP:28},OL:{SPD:45,AGI:50,CTH:25,CAR:25},DL:{SPD:55,CTH:25,CAR:25,COV:30},EDGE:{CTH:30,COV:42},LB:{CTH:40,CAR:30,BLK:40},CB:{STR:48,CTH:55,PRS:30,BLK:30},S:{STR:55,CTH:55,PRS:38,BLK:35},K:{SPD:45,STR:40},P:{SPD:45,STR:42}};
function srng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const aget=(a,i)=>a.charCodeAt(i)-48,aenc=v=>v.map(x=>String.fromCharCode(48+clamp(Math.round(x),0,99))).join('');
function ovrAt(v,pos){const w=AW[pos];let s=0;for(const k in w)s+=w[k]*v[AK.indexOf(k)];return Math.round(s)}
function genA(p){const rn=srng((p.i||1)*2654435761),g=()=>(rn()+rn()+rn()-1.5)*2,w=AW[p.p],md=(AMOD[p.p]||[])[p.m||0]||{},bs=BASEA[p.p]||{};
 const PH=['SPD','STR','AGI','AWR'];const v=AK.map(k=>{if(w[k])return p.o+(md[k]||0)+g()*3;const ph=PH.includes(k);const b=bs[k]!=null?bs[k]:ph?p.o-12:30;return b+(md[k]||0)+g()*(ph?5:6)+(ph&&bs[k]!=null?(p.o-65)*.4:0)});
 return fitA(v,p.p,p.o)}
function fitA(v,pos,o){const w=AW[pos];for(let it=0;it<4;it++){const d=o-ovrAt(v,pos);if(!d)break;for(const k in w){const i=AK.indexOf(k);v[i]=clamp(v[i]+d,0,99)}}return v}
function attrs(p){if(!p.a){p.a=aenc(genA(p));p.ao=p.o;p.ap=p.p}if(p.ao!==p.o||p.ap!==p.p){const v=[...p.a].map((c,i)=>aget(p.a,i));const d=p.o-ovrAt(v,p.p);
  if(d){const w=AW[p.p],old=p.y>=4;for(const k in w){const i=AK.indexOf(k);const phys=['SPD','AGI'].includes(k);v[i]=clamp(v[i]+d*(phys&&d>0?(old?.3:.8):phys&&d<0?1:1.1),0,99)}fitA(v,p.p,p.o)}
  p.a=aenc(v);p.ao=p.o;p.ap=p.p}return p.a}
const A=(p,k)=>aget(attrs(p),AK.indexOf(k));
const avec=p=>{const a=attrs(p);return AK.map((k,i)=>aget(a,i))};
function bestMold(p,pos){const v=avec(p);let bm=0,bv=-1e9;(MOLDS[pos]||['']).forEach((m,i)=>{const md=(AMOD[pos]||[])[i]||{};let sc=0;for(const k in md)sc+=md[k]*(v[AK.indexOf(k)]-60)/10;if(sc>bv){bv=sc;bm=i}});return bm}
const projAt=(p,pos)=>clamp(ovrAt(avec(p),pos),0,99);
const ATTRFIT={spread:{QB:{SPD:.08}},rpo:{QB:{SPD:.05,THA:.03}},air:{WR:{RTE:.04,SPD:.03},QB:{THA:.05}},power:{OL:{STR:.05},RB:{STR:.04}},pro:{TE:{BLK:.04}},'34':{EDGE:{COV:.04},DL:{STR:.04}},'425':{CB:{SPD:.03},S:{SPD:.03}},'335':{LB:{COV:.04}},'43':{DL:{PRS:.03}}};
function attrFit(p,t,side){const sc=side==='o'?(t.sch||{}).o:side==='d'?(t.sch||{}).d:null,f=sc&&ATTRFIT[sc]&&ATTRFIT[sc][p.p];if(!f)return 0;let s=0;for(const k in f)s+=(A(p,k)-70)*f[k];return clamp(s,-2.5,2.5)}
function eff(p,side,k,t){const sd=slotDef(side,k,t);if(!sd||!sd.e.includes(p.p))return-99;const sch=side==='o'?OFF[(t.sch||{}).o||'pro']:side==='d'?DEF[(t.sch||{}).d||'43']:null;
 let v=p.o+((sd.f[p.p]||{})[p.m||0]||0)+(sch&&sch.fit[p.p]?(sch.fit[p.p][p.m||0]||0):0);if(sd.e[0]!==p.p&&!sd.np)v-=side==='s'?10:3;if(p.pc===G.yr)v-=2;return v+attrFit(p,t,side)}
function slotsOf(t){const o=OFF[(t.sch||{}).o||'pro'].sl,d=DEF[(t.sch||{}).d||'43'].sl;return[...o.map((k,i)=>['o',k,'o'+i]),...d.map((k,i)=>['d',k,'d'+i]),['s','K','K'],['s','P','P']]}
function lineup(t){const used=new Set(),L={},dc=t.dc||{},act=t.ro.filter(p=>(!p.lv||G.ph!=='off')&&!p.inj);
 const S=slotsOf(t);for(const [sd,k,key] of S){const id=dc[key],p=id!=null&&act.find(x=>x.i===id);if(p&&!used.has(p.i)&&eff(p,sd,k,t)>-99){L[key]=p.i;used.add(p.i)}}
 for(const [sd,k,key] of S){if(L[key]!=null)continue;let b=null,bv=-1e9;for(const p of act){if(used.has(p.i))continue;const v=eff(p,sd,k,t);if(v>bv){bv=v;b=p}}if(b&&bv>-99){L[key]=b.i;used.add(b.i)}}
 return L}
function depth(t){const b={};for(const p of POSL)b[p]=t.ro.filter(x=>x.p===p).sort((a,c)=>c.o-a.o);return b}
function rateWith(t,L){const ev={},S=slotsOf(t);for(const [sd,k,key] of S){const p=PP(L[key]);ev[key]=p?eff(p,sd,k,t):40}
 const so=OFF[(t.sch||{}).o||'pro'],sdf=DEF[(t.sch||{}).d||'43'],grp=(side,keys)=>{const a=S.filter(([s,k])=>s===side&&keys.includes(k)).map(x=>ev[x[2]]);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null};
 const qb=grp('o',['QB']),rb=grp('o',['RB']),wr=grp('o',['WR']),te=grp('o',['TE']),ol=grp('o',['OL']),ti=grp('d',['DT','DL3']),ed=grp('d',['DE','OLB'])??ti,lb=grp('d',['LB','OLB'])??55,cb=grp('d',['CB','NB']),sf=grp('d',['S']),qr=so.qr||.1;
 const r={pass:qb*.45+wr*.3+(te??wr)*.05+ol*.2+(so.md.pass||0),run:rb*(.45-qr)+ol*.45+(te??ol)*.05+qb*qr+(so.md.run||0),pdef:cb*.4+sf*.25+(ed*.6+ti*.4)*.2+lb*.15+(sdf.md.pdef||0),rdef:(ti*.5+ed*.5)*.45+lb*.4+sf*.15+(sdf.md.rdef||0),ol,dl:ed*.6+ti*.4,k:ev.K,p:ev.P};
 if(t.so&&t.sd){const se=staffEdge(t);r.pass+=se.o;r.run+=se.o;r.pdef+=se.d;r.rdef+=se.d}r.ovr=Math.round((r.pass+r.run+r.pdef+r.rdef)/4);return r}
function bestScheme(t){let bo='pro',bd='43',bv=-1e9;const sv=t.sch;for(const o in OFF){t.sch={o,d:bd};const r=rateWith(t,lineup(t));if(r.pass+r.run>bv){bv=r.pass+r.run;bo=o}}bv=-1e9;for(const d in DEF){t.sch={o:bo,d};const r=rateWith(t,lineup(t));if(r.pdef+r.rdef>bv){bv=r.pdef+r.rdef;bd=d}}t.sch=sv;return{o:bo,d:bd}}
function rate(t){if(!t.sch)t.sch={o:'pro',d:'43'};if(PIDX.size===0||!PIDX.has((t.ro[0]||{}).i))buildPidx();t.lu=lineup(t);t.r=rateWith(t,t.lu)}
/* game-day personnel from the lineup */
function names(t){const L=t.lu||lineup(t),S=slotsOf(t),ids=ks=>S.filter(([s,k])=>ks.includes(k)).map(x=>L[x[2]]).filter(x=>x!=null);
 const wr=S.filter(([s,k])=>s==='o'&&k==='WR').map(x=>L[x[2]]),te=S.filter(([s,k])=>s==='o'&&k==='TE').map(x=>L[x[2]]),q=PP(L.o0);
 const st=new Set(Object.values(L)),rb2=t.ro.filter(p=>p.p==='RB'&&!st.has(p.i)&&!(p.lv&&G.ph==='off')).sort((a,b)=>b.o-a.o)[0];
 const sp=id=>{const p=PP(id);return p?A(p,'SPD'):70},dbs=ids(['CB','NB','S']);
 return{spR:sp(ids(['RB'])[0]),spW:Math.max(...wr.map(sp),60),spD:dbs.length?dbs.reduce((s,id)=>s+sp(id),0)/dbs.length:70,qb:L.o0,qm:q?q.m:0,rb:ids(['RB'])[0],rb2:rb2?rb2.i:null,wr,te,k:L.K,p:L.P,dl:ids(['DT','DL3','DE','OLB']),lb:ids(['LB']),db:ids(['CB','NB','S']),qr:OFF[(t.sch||{}).o||'pro'].qr||.07,pr:OFF[(t.sch||{}).o||'pro'].pr}}

/* ---------- new game ---------- */
function newGame(tid,coach,rl,arch,svc){
 G={v:6,pid:1,yr:2027,wk:1,ph:'season',ut:tid,svc:svc||'Rivals',teams:[],sch:[],rec:[],news:[],champs:{},bk:{},natl:{},live:null,off:null,dev:null,hall:[],fin:null,
  co:{n:coach||'Coach',role:rl||'HC',arch:arch||ARCH[rl||'HC'][0],lvl:1,xp:0,cp:2,sk:{},yrs:0,w:0,l:0,cc:0,po:0,natl:0,bw:0,hot:0,hist:[],start:tid}};
 const tr=TREES.find(t=>t.id===G.co.arch);if(tr){G.co.sk[tr.sk[0][0]]=1;G.co.sk[tr.sk[1][0]]=1}
 G.rv=[];G.rimp={};G.teams=TEAMS.map((d,id)=>{const t={id,nm:d[0],ab:d[1],cf:d[2],dv:DV(d[2]),pr:d[3],c:d[4],st:d[5],ro:[],tg:[],dr:0,wh:[]};t.wc=clamp((t.pr-(DV(d[2])==='FCS'?15:30))/(DV(d[2])==='FCS'?50:68),.1,.92);t.hwr=clamp(t.wc+.05,.15,.92);
  for(const p of POSL){const n=POS[p][0],yrs=shuffle([...Array(n)].map((_,i)=>i%5+1));for(const y of yrs)t.ro.push(mkP(p,y,36+t.pr*.35+(t.dv==='FCS'?-2:CONF[t.cf].g==='G6'?2:0)))}
  rate(t);resetRec(t);return t});
 initRivals();G.teams.forEach(initPhil);buildPidx();G.teams.forEach(t=>{initPipe(t);ensureNo(t);t.sch=bestScheme(t);initStaff(t);initHC(t);initCoordSk(t.so);initCoordSk(t.sd);if(t.id!==G.ut)t.sch={o:t.so.sc,d:t.sd.sc};rate(t)});G.co.pe=ARCHP[G.co.arch]??0;userSch(UT());rate(UT());G.teams.forEach(pickCaptains);newContract(UT(),role());G.teams.forEach(seedNil);initMedia();confAvgs();if(isHC())initFin(UT());initFinAll();startSeason();
}
function mkFin(t){const T=FIN[tier(t)],fv=clamp(.15+t.pr/150+tierB(t),.05,.95);let fi=0;FACV.forEach((v,i)=>{if(Math.abs(v-fv)<Math.abs(FACV[fi]-fv))fi=i});return{cash:Math.round(T.cash*(.6+R()*.8)),lv:{fac:fi,stad:0,brand:0},inv:0,nil:0,led:[],last:null,crisis:0,tid:t.id}}
const finOf=t=>t.id===G.ut&&G.fin&&isHC()?G.fin:t.fin;
function initFinAll(){for(const t of G.teams)if(!t.fin&&!(t.id===G.ut&&G.fin&&isHC()))t.fin=mkFin(t)}
function initFin(t){if(t.fin){G.fin={...t.fin,plan:{n:t.dv==='FCS'?1:tier(t)==='G6'?1:0,tier:'P4'},nilAdd:0};delete t.fin;G.co.yrs=0;return}const T=FIN[tier(t)],fv=clamp(.15+t.pr/150+tierB(t),.05,.95);let fi=0;FACV.forEach((v,i)=>{if(Math.abs(v-fv)<Math.abs(FACV[fi]-fv))fi=i});
 G.fin={cash:T.cash,lv:{fac:fi,stad:0,brand:0},inv:0,nil:0,nilAdd:0,led:[],last:null,plan:{n:t.dv==='FCS'?1:tier(t)==='G6'?1:0,tier:'P4'},crisis:0,tid:t.id};G.co.yrs=0}
function resetRec(t){Object.assign(t,{rvw:0,rvl:0,cch:0,hgw:0,hgl:0,w:0,l:0,cw:0,cl:0,pf:0,pa:0,gp:0,res:[],cc:0,po:0,bowl:0,tg:[],rk:0,prk:0,nc:0,mgw:0})}
function seasonPreview(){const F=G.teams.filter(t=>t.dv==='FBS'),C=G.teams.filter(t=>t.dv==='FCS');const score=t=>t.r.ovr*1.4+t.pr*.4+(t.mom||0)*20+(t.wc||.5)*10;
 const poll=[...F].sort((a,b)=>score(b)-score(a)).slice(0,25).map(t=>t.id),fpoll=[...C].sort((a,b)=>score(b)-score(a)).slice(0,10).map(t=>t.id);
 const P=[];for(const t of F)for(const p of t.ro)if(['QB','RB','WR'].includes(p.p)&&!p.lv&&p.o>=72)P.push([p,t]);const heis=P.map(([p,t])=>[p,t,p.o*1.5+(poll.indexOf(t.id)>=0?(25-poll.indexOf(t.id))*.6:0)+(p.p==='QB'?6:0)+(p.hs&&p.hs.length?4:0)]).sort((a,b)=>b[2]-a[2]).slice(0,5).map(([p,t])=>({i:p.i,t:t.id,n:pnm(p),p:p.p,ln:p.hs&&p.hs[0]?p.hs[0].ln:`OVR ${p.o}, ${mold(p)}`}));
 const brk=[];for(const t of F)for(const p of t.ro)if(p.y<=2&&p.pt>=88&&p.o>=72)brk.push([p,t]);const brkL=brk.sort((a,b)=>b[0].pt-a[0].pt).slice(0,5).map(([p,t])=>({i:p.i,t:t.id,n:pnm(p),p:p.p,o:p.o}));
 const hot=F.filter(t=>t.hc&&t.id!==G.ut&&t.hc.yrs>=2&&((t.hc.sc||[0])[0]<-.1)).sort((a,b)=>(a.hc.sc[0]+(a.hc.sc[1]||0))-(b.hc.sc[0]+(b.hc.sc[1]||0))).slice(0,4).map(t=>t.id);
 const games=[];for(let w=1;w<=12;w++)for(const g of G.sch[w]||[]){const a=poll.indexOf(g.h),b=poll.indexOf(g.a);if(a>=0&&b>=0)games.push({w,h:g.h,a:g.a,v:50-a-b+(g.rv!=null?6:0)})}
 const cf={};for(const c of LEAGUES)if(CONF[c].g!=='FCS'){const M=mem(c);if(M.length)cf[c]=[...M].sort((a,b)=>score(b)-score(a))[0].id}
 for(const D of [F,C])[...D].sort((a,b)=>score(b)-score(a)).forEach((t,i)=>{t.rk=i+1;t.prk=i+1});
 G.prev={y:G.yr,poll,fpoll,heis,brk:brkL,hot,games:games.sort((a,b)=>b.v-a.v).slice(0,6),cf,u:poll.indexOf(G.ut)+1}}
function startSeason(){confAvgs();G.rec=genRecruits();buildSchedule();G.champs={};G.bk={};G.natl={};G.wk=1;G.ph='season';powerAll();G.teams.forEach(t=>t.prk=t.rk);seasonPreview();ui.prevSeen=0;
 G.news=[`Welcome to the ${G.yr} season. You're the ${ROLES[role()].toLowerCase()} at ${UT().nm}.`];
 for(const t of G.teams)if(t.fin&&!(t.id===G.ut&&isHC()&&G.fin))aiFinStart(t);
 if(G.fin&&isHC()){G.fin.led=[];const u=UT(),T=FIN[tier(u)],add=Math.round(nilAddT(u)*(1+.12*sk('booster')));const roll=Math.min(Math.max(0,G.fin.nil),Math.round(add*.5));if(G.fin.nil>roll)G.news.unshift(`${money(G.fin.nil-roll)} of unspent NIL money went back to boosters; only half a year's worth rolls over.`);G.fin.nil=roll+add;G.fin.nilSp=0;if(G.anil!=='off')autoPay();const pr=payroll(u);G.fin.nil-=pr;G.fin.pay=pr;G.news.unshift(`Football's 75% of revenue sharing (${money(Math.round(deptShare(u)*.75))}) and your collective put ${money(add)} into the NIL budget; ${money(pr)} went to current players' NIL deals.`);if(G.fin.nil<0)G.news.unshift(`Your NIL budget is ${money(-G.fin.nil)} short of what you promised the roster. Unpaid players are likelier to transfer.`);if(archIs('rain'))gainXP(Math.min(400,100+add/20))}
 const pp=G.co.pipe;if(pp&&G.yr<=pp.until){let n=0;for(const r of G.rec)if(r.s===pp.st||(REG[r.s]===REG[pp.st]&&R()<.4)){r.int[G.ut]=(r.int[G.ut]||0)+Math.round(pp.amt*(r.s===pp.st?1:.5));n++}if(n)G.news.unshift(`${n} recruits from your old stomping grounds already know you.`)}
 G.rp=rpMax();summerRec()}
function summerRec(){G._pre=G.yr;aiRecruit(true);const u0=G.ut,mine0=G.rec.filter(r=>r.c===u0).length;G.summer=1;
 for(let i=0;i<6;i++){if(isHC()&&G.ar!=='off'){G.rp=rpMax();autoRec()}aiRecruit();doCommits(false)}
 G.summer=0;G.rp=rpMax();G.recUsed=0;const n=G.rec.filter(r=>r.c!=null&&!r.tr).length,n4=G.rec.filter(r=>r.c!=null&&r.st>=4).length,t4=G.rec.filter(r=>r.st>=4).length,mine=G.rec.filter(r=>r.c===u0);
 if(isHC())G.news.push(`Summer recruiting (camps and June official visits): ${n} prospects committed nationally, including ${n4} of ${t4} 4★ and 5★ players. ${mine.length?`${mine.length} committed to ${UT().nm}${G.ar==='off'?'':' (handled by auto-recruit)'}: ${mine.sort((a,b)=>b.st-a.st).slice(0,4).map(r=>r.st+'★ '+r.p+' '+r.n).join(', ')}${mine.length>4?'…':''}.`:`None committed to ${UT().nm} yet.`}`)}

/* ---------- rivalries ---------- */
function initRivals(){const ix={};G.teams.forEach(t=>ix[t.ab]=t.id);G.rv=[];G.rimp={};
 for(const x of RIVRAW.split(';')){const [a,b,nm,n]=x.split('|');if(ix[a]==null||ix[b]==null)continue;G.rv.push({a:ix[a],b:ix[b],nm,n:n?1:0,w:{[ix[a]]:0,[ix[b]]:0},last:[],born:0})}}
const pk=(a,b)=>a<b?a+'-'+b:b+'-'+a;
const TROPHY={'MINN-WIS':"Paul Bunyan's Axe",'IOWA-MINN':'Floyd of Rosedale','IND-PUR':'Old Oaken Bucket','MICH-MINN':'Little Brown Jug','MICH-MSU':'Paul Bunyan Trophy','IOWA-NEB':'Heroes Trophy','IOWA-ISU':'Cy-Hawk Trophy','OU-TEX':'Golden Hat','ND-USC':'Jeweled Shillelagh','UCLA-USC':'Victory Bell','CAL-STAN':'The Axe','MISS-MSST':'Golden Egg','ARK-LSU':'Golden Boot','UW-WSU':'Apple Cup','ARIZ-ASU':'Territorial Cup','ILL-NW':'Land of Lincoln Trophy','ILL-PUR':'Purdue Cannon','IOWA-WIS':'Heartland Trophy','MINN-PSU':"Governor's Victory Bell",'ORE-ORST':'Platypus Trophy','UVA-VT':'Commonwealth Cup','MONT-MTST':'Great Divide Trophy','NDSU-SDST':'Dakota Marker','NDSU-UND':'Nickel Trophy','NEV-UNLV':'Fremont Cannon','CSU-WYO':'Bronze Boot','BYU-USU':'Old Wagon Wheel','HAW-SJSU':'Dick Tomey Legacy Trophy'};
const TRN=['Cup','Bell','Boot','Cannon','Lantern','Saddle','Shield','Spur','Anvil','Bucket','Hatchet','Oar'],TRA=['Wasatch','Prairie','Bayou','Mountain','Border','River','Canyon','Lakeshore','Desert','Bluegrass','Timber','Iron','Gulf','Piedmont','High Plains'];
function trophyFor(rv){if(rv.tr)return rv.tr;const A=TM(rv.a),B=TM(rv.b),k=[A.ab,B.ab].sort().join('-');rv.tr=TROPHY[k]||(rv.born?`The ${TRA[(rv.a*7+rv.b)%TRA.length]} ${TRN[(rv.a+rv.b*3)%TRN.length]}`:'');return rv.tr}
function trophyResult(rv,W,L){const tr=trophyFor(rv);if(!tr)return'';const keep=rv.hold===W;rv.hold=W;rv.hs=keep?(rv.hs||0)+1:1;rv.best=rv.best||{};if(rv.hs>(rv.best.n||0))rv.best={n:rv.hs,t:W};return keep?`${TM(W).nm} keeps the ${tr}${rv.hs>=3?` (${rv.hs} straight)`:''}.`:`${TM(W).nm} takes the ${tr} back from ${TM(L).nm}.`}
const rvOf=id=>(G.rv||[]).filter(r=>r.a===id||r.b===id);
const rvFind=(a,b)=>(G.rv||[]).findIndex(r=>(r.a===a&&r.b===b)||(r.a===b&&r.b===a));
const rvStreak=r=>{if(!r.last.length)return'';const w=r.last[0];let n=0;for(const x of r.last){if(x!==w)break;n++}return`${TM(w).ab} has won ${n} straight`};
function rivalHeat(g,H,A){if(H.dv!==A.dv)return;const W=TM(winner(g)),L=TM(loser(g)),k=pk(g.h,g.a);let i=0;
 if(H.rk<=25&&A.rk<=25)i+=3;if(g.k==='po')i+=5;if(g.k==='bowl')i+=2;if(Math.abs(g.hs-g.as)<=3||g.ot)i+=1;if(L.rk<=25&&W.rk>L.rk+10)i+=2;
 if(g.k==='reg'&&H.cf===A.cf&&H.cf!=='Independent'&&G.wk>=9&&H.cw+A.cw>=10)i+=1.5;if(i&&H.st===A.st)i+=.5;i*=H.cf===A.cf&&H.cf!=='Independent'?1.5:REG[H.st]===REG[A.st]?1:.6;if(i)G.rimp[k]=(G.rimp[k]||0)+i}
function addHeat(a,b,v,cap){if(a===b||TM(a).dv!==TM(b).dv)return;const k=pk(a,b);G.rcap=G.rcap||{};if(cap){const c=G.rcap[k]||0;if(c>=cap)return;v=Math.min(v,cap-c);G.rcap[k]=c+v}G.rimp[k]=(G.rimp[k]||0)+v}
function newRivals(){G.rcap={};for(const k in G.rimp){G.rimp[k]*=.82;if(G.rimp[k]<.5)delete G.rimp[k]}
 const c=Object.entries(G.rimp).filter(([k,v])=>v>=10).sort((a,b)=>b[1]-a[1]);let n=0;
 for(const [k,v] of c){if(n>=2)break;const [a,b]=k.split('-').map(Number);if(rvFind(a,b)>=0||rvOf(a).length>=4||rvOf(b).length>=4)continue;
  const A=TM(a),B=TM(b);{const nr={a,b,nm:`${A.nm}–${B.nm} rivalry`,n:0,w:{[a]:0,[b]:0},last:[],born:G.yr};G.rv.push(nr);trophyFor(nr);if(a===G.ut||b===G.ut)G.news.unshift(`A new trophy is born: ${A.nm} and ${B.nm} will play for ${nr.tr}.`)}delete G.rimp[k];n++;
  G.news.unshift(`A new rivalry is born: ${A.nm} and ${B.nm} will now meet every year after years of high-stakes games.`)}}

/* ---------- schedule (with money games) ---------- */
const mkG=(h,a,k,n)=>({h,a,k,n:n?1:0,done:0,hs:0,as:0});
const payout=(host,guest)=>{const a=tier(host),b=tier(guest);let p=0;if(b==='FCS')p=a==='P4'?rint(450,750):rint(200,350);else if(b==='G6'&&a==='P4')p=rint(1000,1900);if(p&&guest.id===G.ut&&isHC())p=Math.round(p*(1+.15*sk('guarantee')));return p};
function buildSchedule(){const S=[];for(let w=1;w<=17;w++)S[w]=[];
 const met=new Set(),key=(a,b)=>a<b?a+'-'+b:b+'-'+a,by={},rounds={},busy=[];for(let w=1;w<=12;w++)busy[w]=new Set();
 for(const t of G.teams)(by[t.cf]=by[t.cf]||[]).push(t.id);
 const covered=new Set();for(const c of LEAGUES){const ids=shuffle([...by[c]]);if(ids.length%2)ids.push(-1);const n=ids.length,rr=[];
  for(let r=0;r<n-1;r++){const pr=[];for(let k=0;k<n/2;k++)pr.push([ids[k],ids[n-1-k]]);rr.push(pr);ids.splice(1,0,ids.pop())}
  const rp=new Set((G.rv||[]).filter(r=>TM(r.a).cf===c&&TM(r.b).cf===c).map(r=>pk(r.a,r.b))),hasR=x=>x.some(([a,b])=>a>=0&&b>=0&&rp.has(pk(a,b)));
  const sh=shuffle(rr),withR=sh.filter(hasR),rest=sh.filter(x=>!hasR(x)),cg=Math.min(CONF[c].cg,n-1),pickd=[...withR.slice(0,cg),...rest].slice(0,cg);
  rounds[c]=[...pickd.filter(x=>!hasR(x)),...pickd.filter(hasR)];pickd.forEach(x=>x.forEach(([a,b])=>{if(a>=0&&b>=0)covered.add(pk(a,b))}))}
 const confWk=(t,w)=>t.cf!=='Independent'&&w>=3&&w<3+(rounds[t.cf]||[]).length;
 for(const r of shuffle([...(G.rv||[])])){const A=TM(r.a),B=TM(r.b);if(A.dv!==B.dv||(A.cf===B.cf&&A.cf!=='Independent'&&covered.has(pk(r.a,r.b))))continue;
  for(const w of [12,1,2,11]){if(!busy[w].has(r.a)&&!busy[w].has(r.b)&&!confWk(A,w)&&!confWk(B,w)){const g=r.n?mkG(r.a,r.b,'reg',1):R()<.5?mkG(r.a,r.b,'reg'):mkG(r.b,r.a,'reg');S[w].push(g);busy[w].add(r.a);busy[w].add(r.b);met.add(key(r.a,r.b));break}}}
 const TR={FCS:0,G6:1,P4:2};
 if(G.ooc&&isHC()){const u=UT();for(const q of G.ooc){const o=TM(q.id);if(!o||o.id===u.id||(o.cf===u.cf&&u.cf!=='Independent')||met.has(key(u.id,o.id)))continue;let home=q.h;if(home&&TR[tier(o)]>TR[tier(u)])home=false;
  for(const w of [1,2,12,11]){if(busy[w].has(u.id)||busy[w].has(o.id)||confWk(u,w)||confWk(o,w))continue;const g=home?mkG(u.id,o.id,'reg'):mkG(o.id,u.id,'reg');g.mg=payout(TM(g.h),TM(g.a));g.req=1;S[w].push(g);busy[w].add(u.id);busy[w].add(o.id);met.add(key(u.id,o.id));break}}}
 const hostN={},add=(w,h,a)=>{const g=mkG(h,a,'reg');g.mg=payout(TM(h),TM(a));S[w].push(g);busy[w].add(h);busy[w].add(a);met.add(key(h,a));hostN[h]=(hostN[h]||0)+1};
 const plan=G.fin&&isHC()?G.fin.plan:null,guests=[];
 for(const t of G.teams){const tr=tier(t);let n=0,tt=[];
  if(tr==='FCS'){if(t.id===G.ut&&plan){n=plan.n;tt=Array(n).fill(plan.tier)}else{const lo=t.fin&&t.fin.cash<FIN.FCS.up*1.5;n=R()<(lo?.35:.1)?2:R()<.88?1:0;tt=[...Array(n)].map(()=>R()<(lo?.75:.5)?'P4':'G6')}}
  else if(tr==='G6'&&t.cf!=='Independent'){n=t.id===G.ut&&plan?plan.n:R()<(t.fin&&t.fin.cash<FIN.G6.up*1.5?.35:.15)?2:R()<.6?1:0;tt=Array(n).fill('P4')}
  for(const x of tt)guests.push([t.id,x])}
 for(const [gid,ht] of shuffle(guests)){const ws=shuffle([1,2]).filter(w=>!busy[w].has(gid));
  for(const w of ws){const hs=shuffle(G.teams.filter(h=>tier(h)===ht&&!busy[w].has(h.id)&&!confWk(h,w)&&(hostN[h.id]||0)<(ht==='P4'?2:1)&&!met.has(key(h.id,gid))));if(hs.length){add(w,hs[0].id,gid);break}}}
 for(let w=1;w<=12;w++){const free=[];
  for(const c of CONFS){const cr=rounds[c]||[],ri=w-3;
   if(ri>=0&&ri<cr.length){for(const [a,b] of cr[ri]){if(a>=0&&b>=0&&met.has(key(a,b))){[a,b].forEach(x=>{if(!busy[w].has(x))free.push(x)});continue}if(a<0||b<0){const x=a<0?b:a;if(!busy[w].has(x))free.push(x);continue}if(busy[w].has(a)||busy[w].has(b)){[a,b].forEach(x=>{if(!busy[w].has(x))free.push(x)});continue}met.add(key(a,b));S[w].push(R()<.5?mkG(a,b,'reg'):mkG(b,a,'reg'))}}
   else free.push(...(by[c]||[]).filter(x=>!busy[w].has(x)))}
  let best=[];for(let tr=0;tr<25;tr++){const f=shuffle([...free]),left=new Set(f),pairs=[];
   for(const a of f){if(!left.has(a))continue;left.delete(a);const A=TM(a);let p=null;for(const b of left){const B=TM(b);if(A.dv===B.dv&&(A.cf!==B.cf||A.cf==='Independent')&&!met.has(key(a,b))){p=b;break}}if(p!=null){left.delete(p);pairs.push([a,p])}}
   if(pairs.length>best.length)best=pairs;if(pairs.length*2>=free.length-1)break}
  for(const [a,b] of best){met.add(key(a,b));const ta=tier(TM(a)),tb=tier(TM(b));let g;
   if(ta!==tb&&(ta==='P4'||tb==='P4')){const h=ta==='P4'?a:b,v=h===a?b:a;g=mkG(h,v,'reg');g.mg=payout(TM(h),TM(v))}else g=R()<.5?mkG(a,b,'reg'):mkG(b,a,'reg');S[w].push(g)}}
 G.sch=S;for(let w=1;w<=12;w++)for(const g of S[w]){const i=rvFind(g.h,g.a);if(i>=0){g.rv=i;if(G.rv[i].n)g.n=1}}}

/* ---------- game engine ---------- */
const MOD={inside:{run:-2,bal:0,pass:1.5,blitz:.5},outside:{run:-1,bal:0,pass:1.5,blitz:1},short:{run:1.5,bal:0,pass:-1.5,blitz:.5},deep:{run:2.5,bal:0,pass:-2.5,blitz:1.5},pa:{run:3,bal:.5,pass:-1.5,blitz:-2}};
const PB={short:{c:.68,y:6,sd:3.5,i:.022,s:.045},deep:{c:.40,y:24,sd:9,i:.05,s:.075},pa:{c:.55,y:14,sd:6,i:.033,s:.065}};
const fgP=(d,k)=>clamp(1.03-(d-20)*.015+(k-70)*.004,.05,.99);
const X0=()=>({cl:0,pa:0,fo:0,hd:0,bh:0,kb:0,pu:0});
function coachEdge(t,o,g,home){const r={pass:0,run:0,pdef:0,rdef:0,ol:0,dl:0},x=X0(),k=id=>skC(t,id);
 const big=(g.k==='po'||g.k==='bowl'||g.rv!=null||(o.dv===t.dv&&o.rk<=25))?1.2*k('big'):0,all=.5*k('fire')+big+(t.id===G.ut&&atAlma()?.4:0)+(t.id===G.ut&&isHC()||!t.hc?0:(t.hc.lv-70)/25+(t.hc.tr===0&&t.hc.alma===t.id?.4:0));
 r.pass=all+.7*k('cannon');r.run=all+.7*k('daylight')+.3*k('wall');r.pdef=all+.7*k('nofly');r.rdef=all+.7*k('roadclosed');r.ol=k('wall');r.dl=k('charge');
 Object.assign(x,{cl:1.5*k('clutch'),pa:k('setup'),fo:.8*k('fourth'),hd:.01*k('hands'),bh:.005*k('ballhawk'),kb:.03*k('kick'),pu:2*k('kick')});return[r,x]}
function newGS(g){const H=TM(g.h),A=TM(g.a),rec=R()<.5?0:1;const env=gameEnv(g,H,A);let hb=g.n?0:.8+1.4*gv(H,'stad')+(env.altE||0)+(env.trav||0)+(env.cold||0);if(!g.n)hb=Math.max(0,hb-.5*skC(A,'road'));
 [H,A].forEach(t=>{if(!t.lu)rate(t)});const [eh,xh]=coachEdge(H,A,g,1),[ea,xa]=coachEdge(A,H,g,0),adj=(r,b,e)=>({...r,pass:r.pass+b+e.pass,run:r.run+b+e.run,pdef:r.pdef+b+e.pdef,rdef:r.rdef+b+e.rdef,ol:r.ol+e.ol,dl:r.dl+e.dl,k:r.k||70,p:r.p||70});
 if(H.dv!==A.dv){const e=H.dv==='FCS'?eh:ea;e.pass+=1.1;e.run+=1.1;e.pdef+=1.1;e.rdef+=1.1}
 if(g.rv!=null)for(const e of [eh,ea]){e.pass+=1.5;e.run+=1.5;e.pdef+=1.5;e.rdef+=1.5}
 for(const [e,t] of [[eh,H],[ea,A]]){const c=chemEdge(t);e.pass+=c;e.run+=c;e.pdef+=c;e.rdef+=c}
 return{env,h:g.h,a:g.a,ab:[H.ab,A.ab],rt:[adj(H.r,hb,eh),adj(A.r,0,ea)],x:[xh,xa],nm:[names(H),names(A)],ps:{},s:[0,0],qs:[[0,0,0,0,0],[0,0,0,0,0]],q:1,clk:900,rec,pos:rec,ball:25,down:1,togo:10,los:25,ot:0,otT:0,otF:0,log:[],sc:[],st:[{py:0,ry:0,to:0,fd:0},{py:0,ry:0,to:0,fd:0}],over:false,n:0,rv:g.rv!=null?1:0,last:g.rv!=null?'Rivalry kickoff. The crowd is deafening.':'Kickoff. Touchback.'}}
function lg(gs,t,side,big){gs.last=t;gs.log.unshift({t,q:gs.ot?'OT':'Q'+gs.q,c:gs.ot?'':clk(gs.clk),b:big?1:0});if(gs.log.length>90)gs.log.pop();if(big===2)gs.sc.push({q:gs.ot?'OT':'Q'+gs.q,t,sc:gs.ab[0]+' '+gs.s[0]+', '+gs.ab[1]+' '+gs.s[1]})}
const clk=s=>Math.floor(s/60)+':'+String(Math.max(0,s%60)).padStart(2,'0');
function pts(gs,side,p){gs.s[side]+=p;gs.qs[side][Math.min(gs.q,5)-1]+=p}
function tick(gs,t){if(gs.ot)return;gs.clk-=t;if(gs.clk>0)return;gs.q++;gs.clk=900;
 if(gs.q===3){gs.pos=1-gs.rec;gs.ball=gs.los=25;gs.down=1;gs.togo=10;lg(gs,'Halftime. '+gs.ab[gs.pos]+' receives.',-1)}
 else if(gs.q===5){if(gs.s[0]!==gs.s[1]){gs.over=true;gs.q=4;gs.clk=0;lg(gs,'Final.',-1)}else{gs.ot=1;gs.otT=0;gs.otF=R()<.5?0:1;gs.pos=gs.otF;gs.ball=gs.los=75;gs.down=1;gs.togo=10;lg(gs,'End of regulation. Overtime!',-1)}}
 else lg(gs,'End of Q'+(gs.q-1)+'.',-1)}
function change(gs,side,ball,time){
 if(gs.ot){gs.otT++;if(gs.otT>=2){if(gs.s[0]!==gs.s[1]){gs.over=true;lg(gs,'Final in overtime.',-1);return}gs.ot++;gs.otT=0;side=gs.ot%2?gs.otF:1-gs.otF}else side=1-gs.pos;
  gs.pos=side;gs.ball=gs.los=75;gs.down=1;gs.togo=10;return}
 gs.pos=side;gs.ball=gs.los=ball;gs.down=1;gs.togo=Math.min(10,100-ball);tick(gs,time)}
const NM=id=>{const p=PP(id);return p?abbrName(pnm(p)):'Reserve'};
function ST(gs,id,k,v){if(id==null)return;const s=gs.ps[id]||(gs.ps[id]={});s[k]=(s[k]||0)+(v==null?1:v)}
function wpk(a,w){let T=0;for(let i=0;i<a.length;i++)T+=w[i]||.05;let x=R()*T;for(let i=0;i<a.length;i++){x-=w[i]||.05;if(x<=0)return a[i]}return a[0]}
const TK=(gs,N,kind)=>{const a=tackler(N,kind);ST(gs,a,'tk');if(R()<.28){let b=tackler(N,kind),k=0;while(b===a&&k<4){b=tackler(N,kind);k++}if(b!==a)ST(gs,b,'tk')}};
const tackler=(N,kind)=>kind==='run'?wpk([...N.lb,...N.db,...N.dl],[...N.lb.map(()=>.16),...N.db.map((_,i)=>i<2?.05:.09),...N.dl.map(()=>.06)]):wpk([...N.db,...N.lb],[...N.db.map(()=>.15),...N.lb.map(()=>.08)]);
function pat(gs,o){const N=gs.nm[o];if(gs.ot>=3){if(R()<.48){pts(gs,o,2);return' Two-point try good.'}return' Two-point try fails.'}ST(gs,N.k,'xpa');if(R()<.955+(gs.rt[o].k-70)*.002){pts(gs,o,1);ST(gs,N.k,'xpm');return' Kick is good.'}return' Kick is no good!'}
function play(gs,oc,dc){if(gs.over)return;gs.n++;
 if(!gs.ps)gs.ps={};const iv=gs.rv?1.25:1,o=gs.pos,d=1-o,Ro=gs.rt[o],Rd=gs.rt[d],No=gs.nm[o],Nd=gs.nm[d],Xo=gs.x?gs.x[o]:X0(),Xd=gs.x?gs.x[d]:X0(),late=(gs.q>=4||gs.ot)?(Xo.cl-Xd.cl)/6:0;let t='',y=0,time=0;
 if(oc==='punt'){if(gs.ot)oc='deep';else{const Pp=PP(No.p),net=Math.round(gauss(41.5+Xo.pu+((Ro.p||70)-70)*.15+(Pp&&Pp.m===0?2:0),6)),spot=gs.ball+net;let nb=spot>=100?20:100-spot;ST(gs,No.p,'pun');ST(gs,No.p,'puy',net);t=`${NM(No.p)} punts ${net} yards${spot>=100?' into the end zone, touchback':''}.`;
  if(spot<100&&R()<(Pp&&Pp.m===1?.035:.07)){const ret=rint(10,35);nb=Math.min(95,nb+ret);t+=` ${NM(pick(Nd.db))} returns it ${ret} yards.`}lg(gs,t,o);return change(gs,d,nb,rint(6,10))}}
 if(oc==='fg'){const dist=117-gs.ball,Kp=PP(No.k),p=Math.min(.99,fgP(dist-(Kp&&Kp.m===1&&dist>40?6:0)+(gs.env&&gs.env.c!=='Clear'&&!gs.env.n?(gs.env.c==='Wind'?6:4):0)-(gs.env&&gs.env.alt>=4500?3:0),Ro.k)+Xo.kb+(Kp&&Kp.m===0&&dist<=45?.04:0));ST(gs,No.k,'fga');
  if(R()<p){pts(gs,o,3);ST(gs,No.k,'fgm');lg(gs,`${NM(No.k)} ${dist}-yard field goal is GOOD.`,o,2);return change(gs,d,25,5)}
  lg(gs,`${NM(No.k)} ${dist}-yard field goal is no good.`,o,1);return change(gs,d,Math.max(20,100-gs.ball),5)}
 let m=MOD[oc][dc];if(oc==='pa')m+=Xo.pa;
 if(oc==='inside'||oc==='outside'){const adv=clamp((Ro.run-Rd.rdef)/6,-3,3)+late,sy=gs.togo<=2?(gs.down>=3?1.4+Xo.fo:.9):0;
  y=Math.round(oc==='inside'?gauss(3.5+adv*.8+m*.8+sy,2.9):gauss(3.1+adv*.8+m*.8+sy,5.2));if(R()<(.03+adv*.006+(m>0?.02:0)+clamp(((No.spR||70)-(Nd.spD||70))*.0008,-.012,.015))*iv)y+=rint(12,50);
  y=Math.min(Math.max(y,-5),100-gs.ball);time=rint(25,34);
  const qrun=No.qm===1?No.qr*1.5:No.qm===0?No.qr*.4:No.qr,rr=R(),ca=rr<qrun?No.qb:(No.rb2!=null&&rr<qrun+.42)?No.rb2:No.rb;
  if(R()<.012*iv*(gs.env&&gs.env.c==='Snow'?1.5:gs.env&&gs.env.c==='Rain'?1.3:1)){const sp=clamp(gs.ball+Math.max(0,y),1,99);gs.st[o].to++;ST(gs,ca,'fum');lg(gs,`${NM(ca)} fumbles! ${NM(pick(Nd.dl))} recovers.`,o,1);return change(gs,d,100-sp,time)}
  gs.st[o].ry+=y;ST(gs,ca,'car');ST(gs,ca,'ry',y);gs._ca=ca;if(gs.ball+y<100)TK(gs,Nd,'run');t=`${NM(ca)} ${ca===No.qb?'keeps it and runs':'runs'} ${oc==='inside'?'up the middle':'to the outside'} for ${y===0?'no gain':y<0?'a loss of '+(-y):y+' yard'+(y===1?'':'s')}.`}
 else{const B=PB[oc],adv=clamp((Ro.pass-Rd.pdef)/6,-2.4,2.4)+late,rcv=[...No.wr,...No.te,No.rb].filter(x=>x!=null),tgi=wpk(rcv,rcv.map((x,i)=>x===No.rb?.08:No.te.includes(x)?.14:[.25,.22,.17,.12][No.wr.indexOf(x)]||.1)),tg=NM(tgi);
  const sp=clamp(.8*(B.s+(dc==='blitz'?.06:0)-(Ro.ol-Rd.dl)*.003+(oc==='pa'&&dc==='run'?-.03:0))*(No.qm===1?.75:No.qm===0?1.1:1),.01,.22);
  if(R()<sp){y=Math.max(-rint(3,10),-gs.ball+1);time=rint(30,38);gs.st[o].py+=y;const sk=wpk([...Nd.dl,...Nd.lb],[...Nd.dl.map(x=>{const p=PP(x);return p&&p.p==='EDGE'?.18:.14}),...Nd.lb.map(()=>.09)]);ST(gs,sk,'sk');ST(gs,sk,'tk');t=`${NM(No.qb)} is sacked by ${NM(sk)} for a loss of ${-y}.`}
  else{const ip=.56*clamp((B.i+(dc==='pass'?.015:0)-adv*.004+Xd.bh)*(No.qm===2?.7:1),.005,.12);ST(gs,No.qb,'att');
   if(R()<ip*iv){const air=oc==='short'?rint(4,12):oc==='pa'?rint(10,25):rint(18,45),spot=gs.ball+air,nb=spot>=100?20:clamp(100-spot+rint(0,15),1,95),pk=wpk([...Nd.db,...Nd.lb],[...Nd.db.map(()=>.3),...Nd.lb.map(()=>.08)]);gs.st[o].to++;ST(gs,No.qb,'pi');ST(gs,pk,'dint');lg(gs,`${NM(No.qb)}'s pass for ${tg} is INTERCEPTED by ${NM(pk)}!`,o,1);return change(gs,d,nb,rint(8,15))}
   const wxp=gs.env&&gs.env.c==='Snow'?(oc==='deep'?.08:.04):gs.env&&gs.env.c==='Rain'?(oc==='deep'?.05:.02):gs.env&&gs.env.c==='Wind'&&oc==='deep'?.04:0;const cp=clamp(B.c+.025-wxp+(gs.down>=3?.06:0)+adv*.035+m*.03+Xo.hd+(oc==='short'&&dc==='blitz'?.05:0),.15,.93);
   if(R()<cp){y=Math.round(gauss(B.y+.2+(gs.down>=3&&gs.togo>=5?2.4:0)+adv*.7+m*.6+(No.qm===0&&oc==='deep'?2:0),B.sd));y=Math.max(y,oc==='short'?-1:3);if(R()<((oc==='deep'?.08+clamp(((No.spW||70)-(Nd.spD||70))*.002,-.03,.035):.04)+(m>0?.02:0))*iv)y+=rint(8,35);y=Math.min(y,100-gs.ball);time=rint(22,32);gs.st[o].py+=y;ST(gs,No.qb,'cmp');ST(gs,No.qb,'py',y);ST(gs,tgi,'rec');ST(gs,tgi,'rcy',y);gs._rc=tgi;if(gs.ball+y<100)TK(gs,Nd,'pass');
    t=`${NM(No.qb)} ${oc==='pa'?'fakes the handoff and hits':oc==='deep'?'goes deep to':'completes to'} ${tg} for ${y} yard${y===1?'':'s'}.`}
   else{time=rint(5,8);t=`${NM(No.qb)}${oc==='deep'?' throws deep,':oc==='pa'?' off play action,':''} incomplete for ${tg}.`}}}
 gs.ball+=y;
 if(gs.ball>=100){if(oc==='inside'||oc==='outside')ST(gs,gs._ca,'rtd');else{ST(gs,No.qb,'ptd');ST(gs,gs._rc,'rctd')}pts(gs,o,6);const p=pat(gs,o);lg(gs,t.replace(/\.$/,'')+' TOUCHDOWN '+gs.ab[o]+'!'+p,o,2);return change(gs,d,25,time)}
 if(gs.ball<=0){pts(gs,d,2);lg(gs,t+' SAFETY!',d,2);return change(gs,d,40,time)}
 if(y>=gs.togo){gs.down=1;gs.togo=Math.min(10,100-gs.ball);gs.st[o].fd++;t+=' First down.'}
 else{gs.down++;gs.togo-=y;if(gs.down>4){lg(gs,t+' Turnover on downs.',o,1);return change(gs,d,100-gs.ball,time)}}
 gs.los=gs.ball;lg(gs,t,o);tick(gs,time)}
function aiOff(gs){const o=gs.pos,lead=gs.s[o]-gs.s[1-o],late=gs.q>=4&&!gs.ot,t=gs.clk,fd=117-gs.ball;let go=false;
 if(!gs.ot&&(gs.q===2||gs.q===4)&&t<=25&&fd<=52&&(gs.q===2||(lead<=0&&lead>=-3)))return'fg';
 if(gs.down===4){
  if(gs.ot){if(fd<=48&&lead>=-3)return'fg';go=true}
  else if(late&&lead<0&&t<360&&!(lead>=-3&&fd<=48))go=true;
  else if(gs.togo<=2&&gs.ball>=35&&gs.ball<=97&&R()<.72)go=true;
  else if(gs.ball>=50&&gs.togo<=5&&R()<.55)go=true;
  else if(fd<=52)return'fg';
  if(!go)return'punt'}
 const spr=(gs.nm&&gs.nm[o]&&gs.nm[o].pr)||.5;let pb=(gs.togo>=8?.63:gs.togo<=3?.27:.45)+(spr-.5);if(gs.ball>=90)pb-=.15;if(late&&lead<0&&t<360)pb=.85;if(late&&lead>8)pb=.2;
 if(R()<pb){const x=R();return gs.togo>=12?(x<.4?'deep':x<.65?'pa':'short'):(x<.22?'deep':x<.47?'pa':'short')}
 return R()<.55?'inside':'outside'}
function aiDef(gs){const x=R();if(gs.togo>=8)return x<.45?'pass':x<.8?'bal':'blitz';if(gs.togo<=3)return x<.5?'run':x<.8?'bal':'blitz';return x<.25?'run':x<.7?'bal':x<.85?'pass':'blitz'}
const auto=gs=>play(gs,aiOff(gs),aiDef(gs));
function simFull(gs){while(!gs.over&&gs.n<800)auto(gs);if(!gs.over){pts(gs,R()<.5?0:1,3);gs.over=true}}

/* ---------- results, money & rankings ---------- */
function ledgerT(tm,lab,amt){if(tm.id===G.ut&&G.fin&&isHC())return ledger(lab,amt);const f=tm.fin;if(!f)return;f.cash+=amt;const e=f.led.find(x=>x.t===lab);if(e)e.a+=amt;else f.led.push({t:lab,a:amt})}
function ledger(t,amt){if(!G.fin||!isHC())return;G.fin.cash+=amt;const e=G.fin.led.find(x=>x.t===t);if(e)e.a+=amt;else G.fin.led.push({t,a:amt});if(amt>0&&archIs('rain')&&/payout/i.test(t))gainXP(Math.min(400,100+amt/20))}
function finish(w,i,gs){const g=G.sch[w][i];g.hs=gs.s[0];g.as=gs.s[1];g.done=1;g.ot=gs.ot?1:0;
 for(const id in gs.ps||{}){const p=PP(+id);if(!p)continue;const s=p.s||(p.s={});for(const k in gs.ps[id])s[k]=(s[k]||0)+gs.ps[id][k]}
 const H=TM(g.h),A=TM(g.a);if(g.h===G.ut||g.a===G.ut)g.box={qs:gs.qs,sc:gs.sc,st:gs.st,ot:gs.ot,ld:leaders(gs),env:gs.env};
 rec(H,A,g.hs,g.as,g);rec(A,H,g.as,g.hs,g);injuries(H,gs);injuries(A,gs);gameRecords(H,gs);gameRecords(A,gs);if(g.h===G.ut)resolveVisits(g);else if(g.k==='reg'&&!g.n&&H.tg&&H.tg.length&&G.ph!=='off')aiVisits(H,g);
 if(g.mg&&g.hs<g.as)A.mgw++;
 if(g.rv!=null&&G.rv[g.rv]){const rv=G.rv[g.rv],W=winner(g),L=loser(g);rv.tmsg=trophyResult(rv,W,L);rv.w[W]=(rv.w[W]||0)+1;rv.last.unshift(W);rv.last=rv.last.slice(0,10);TM(W).rvw=(TM(W).rvw||0)+1;TM(L).rvl=(TM(L).rvl||0)+1;
  for(const r of G.rec){if(r.c!=null)continue;if((r.s===TM(W).st||r.s===TM(L).st)&&r.int[W])r.int[W]=Math.round(r.int[W]*1.08)}
  if(W===G.ut)gainXP(150)}
 else if(g.k!=='ccg')rivalHeat(g,H,A);
 if(g.h===G.ut||g.a===G.ut){const home=g.h===G.ut,us=home?g.hs:g.as,th=home?g.as:g.hs,o=home?A:H,u=UT();
  if(us>th){gainXP(100+(o.dv===u.dv&&o.rk<=25?60:0)+(g.k==='po'||g.k==='bowl'?100:0)+(tier(o)!==tier(u)&&(tier(u)==='FCS'||tier(o)==='P4')?150:0)+(archIs('tac')?80:0))}else gainXP(25);
  if(archIs('off')&&us>=30)gainXP(60);if(archIs('def')&&th<=17)gainXP(60)}
 {if(!g.n){ledgerT(H,'Home game gates',Math.round(FIN[tier(H)].gate*Math.sqrt(finM(H))));if(g.mg)ledgerT(H,'Guarantees paid to visitors',-g.mg)}
  if(g.mg)ledgerT(A,'Money game payouts',g.mg);
  if(g.k==='po'||g.k==='bowl')for(const X of [H,A])ledgerT(X,'Postseason payouts',g.k==='po'?FIN[tier(X)].po:FIN[tier(X)].bowl)}}
function leaders(gs){const out=[];for(const side of [0,1]){const N=gs.nm[side],ps=gs.ps||{},ids=Object.keys(ps).map(Number).filter(id=>PTM.get(id)===(side?gs.a:gs.h));const top=(k)=>ids.filter(id=>ps[id][k]).sort((a,b)=>ps[b][k]-ps[a][k])[0];
 const q=top('py'),r=top('ry'),c=top('rcy'),t=top('tk');out.push([q!=null?`${NM(q)} ${ps[q].cmp||0}/${ps[q].att||0}, ${ps[q].py} yds${ps[q].ptd?', '+ps[q].ptd+' TD':''}${ps[q].pi?', '+ps[q].pi+' INT':''}`:'',r!=null?`${NM(r)} ${ps[r].car} car, ${ps[r].ry} yds${ps[r].rtd?', '+ps[r].rtd+' TD':''}`:'',c!=null?`${NM(c)} ${ps[c].rec} rec, ${ps[c].rcy} yds${ps[c].rctd?', '+ps[c].rctd+' TD':''}`:'',t!=null?`${NM(t)} ${ps[t].tk} tkl${ps[t].sk?', '+ps[t].sk+' sk':''}`:''])}return out}
function snaps(t){const L=t.lu||lineup(t),st=new Set(Object.values(L));for(const id of st){const p=PP(id);if(p){p.gs=(p.gs||0)+1;p.s=p.s||{};p.s.gp=(p.s.gp||0)+1}}for(const pos of POSL){const n=POS[pos][1];t.ro.filter(x=>x.p===pos&&!st.has(x.i)).sort((a,b)=>b.o-a.o).slice(0,Math.ceil(n/2)+(pos==='OL'||pos==='DL'||pos==='WR'?1:0)).forEach(p=>{p.gr=(p.gr||0)+1;p.s=p.s||{};p.s.gp=(p.s.gp||0)+1})}}
function rec(t,o,us,th,g){t.gp++;snaps(t);if(g.h===t.id&&!g.n){if(us>th)t.hgw=(t.hgw||0)+1;else t.hgl=(t.hgl||0)+1}if(us>th)t.w++;else t.l++;if(g.k==='reg'&&t.cf===o.cf&&t.cf!=='Independent'){if(us>th)t.cw++;else t.cl++}t.pf+=us;t.pa+=th;t.res.push([o.id,us,th])}
const winner=g=>g.hs>g.as?g.h:g.a,loser=g=>g.hs>g.as?g.a:g.h;
function powerAll(){for(const t of G.teams){const gp=t.res.length;let so=0,sw=0,mg=0,wl=0,n=0;
  for(const [o,us,th] of t.res){const ot=TM(o),won=us>th;if(ot.dv!==t.dv){wl+=t.dv==='FBS'?(won?.4:-1.5):(won?1.5:-.3);continue}n++;so+=ot.r.ovr;sw+=(ot.w+1)/(ot.w+ot.l+2);mg+=clamp(us-th,-24,24);wl+=won?1:-1}
  const base=t.dv==='FBS'?62:48;so=n?so/n:base;sw=n?sw/n:.5;mg=n?mg/n:0;const wf=Math.min(gp,12)/12;
  t.pow=wl*5+(so-base)*.9*wf+sw*10+mg*.4+t.r.ovr*(1.4-wf)+(t.cc?3:0)}
 for(const dv of ['FBS','FCS']){const D=G.teams.filter(t=>t.dv===dv);D.sort((a,b)=>b.pow-a.pow).forEach((t,i)=>t.rk=i+1);[...D].sort((a,b)=>b.r.ovr-a.r.ovr).forEach((t,i)=>t.cp=1-i/(D.length-1))}}
const rkS=t=>t.rk<=25?'#'+t.rk+' ':'';
const cpct=t=>t.cw+t.cl?t.cw/(t.cw+t.cl):0;
function confStand(c){return G.teams.filter(t=>t.cf===c).sort((a,b)=>cpct(b)-cpct(a)||(b.cw-a.cw)||(b.w-b.l)-(a.w-a.l)||a.rk-b.rk)}
function unitRanks(u){const T=G.teams.filter(t=>t.dv===u.dv&&t.gp),o=[...T].sort((a,b)=>b.pf/b.gp-a.pf/a.gp),d=[...T].sort((a,b)=>a.pa/a.gp-b.pa/b.gp);return{off:o.indexOf(u)+1,def:d.indexOf(u)+1,n:T.length}}

/* ---------- school grades ---------- */
const isU=t=>t.id===G.ut&&G.fin&&isHC();const atAlma=()=>G&&G.co&&G.co.alma!=null&&G.co.alma===G.ut;
const nilAmt=t=>{const f=finOf(t);return f?Math.max(0,f.nil):FIN[tier(t)].nil*(.5+t.pr/100)};const flv=(t,k)=>{const f=finOf(t);return f?f.lv[k]:0};
let NC={},NCk='';const needsC=t=>{const k=G.yr+'_'+G.wk;if(NCk!==k){NC={};NCk=k}return NC[t.id]||(NC[t.id]=needs(t))};
function gv(t,k,r){switch(k){
 case'fac':{const f=finOf(t);return f?FACV[f.lv.fac]:clamp(.15+t.pr/150+tierB(t),.05,.95)}
 case'stad':{const hw=t.hwr==null?.5:t.hwr,n=(t.hgw||0)+(t.hgl||0),cur=n?hw*.6+(t.hgw/n)*.4:hw;return clamp(.02+t.pr/260+tierB(t)*.8+.42*cur+.07*flv(t,'stad'),0,1)}
 case'brand':return clamp(.1+t.pr/200+tierB(t)*1.2+(t.rk<=25?(26-t.rk)*.008:0)+.07*flv(t,'brand')+(isU(t)?.05*sk('media'):0),0,1);
 case'acad':return acadOf(t);
 case'campus':return hashV(t.nm+'c',.3,.92);
 case'champ':return t.cp==null?.5:t.cp;
 case'cult':return t.wc==null?.5:t.wc;
 case'coach':{if(t.id===G.ut){const c=G.co;return clamp(.22+c.lvl*.012+c.natl*.08+c.cc*.03+c.po*.02+.04*sk('media'),0,1)}return clamp(t.pr/105,0,1)}
 case'stab':return t.id===G.ut?clamp(.3+.12*G.co.yrs,0,1):.6;
 case'conf':return clamp((CAVG[t.cf]||55)/90+(CONF[t.cf].g==='P4'?.1:0),0,1);
 case'time':{if(!r)return .5;const n=needsC(t)[r.p];return clamp(.3+.22*n,0,1)}
 case'pro':return clamp((t.r.ovr-52)/26+(t.dr||0)*.04,0,1);
 case'trad':return clamp(t.pr/100,0,1);
 case'prox':return !r?.5:r.s===t.st?1:REG[r.s]===REG[t.st]?.65:.25;
 case'nil':return clamp(Math.log10(Math.max(1,nilAmt(t)))/4.4,0,1)}return .5}

/* ---------- recruiting ---------- */
const CURVE=[[1,80],[32,73],[400,65],[1200,58],[2400,52],[4200,47],[7000,42]];
const curve=i=>{for(let k=1;k<CURVE.length;k++){const [a,x]=CURVE[k-1],[b,y]=CURVE[k];if(i<=b)return x+(y-x)*(i-a)/(b-a)}return 42};
function pickPri(st){const W={...(st>=4?PW_HI:PW_LO)},o=[];for(let i=0;i<3;i++){const k=wpick(W);o.push(k);delete W[k]}return o}
function genRecruits(){const P=[],S=SV();G.recIdx={};
 for(let i=1;i<=NREC;i++){const o=clamp(Math.round(curve(i)+gauss(0,1.5)),35,86),p=wpick(POSW);P.push({id:G.pid++,n:pick(FN)+' '+pick(LN),p,s:wpick(STW),o,pv:o+gauss(0,2.8),int:{},off:[],c:null,sc:0,vis:0,cl:0,nilU:0})}
 P.sort((a,b)=>b.pv-a.pv);const [c5,c4,c3]=S.c,pos={};
 P.forEach((r,i)=>{const st=i<c5?5:i<c5+c4?4:i<c5+c4+c3?3:2,lo=st===5?0:st===4?c5:st===3?c5+c4:c5+c4+c3,hi=st===5?c5:st===4?c5+c4:st===3?c5+c4+c3:NREC,b=S.b[st];
  r.st=st;r.nr=i+1;pos[r.p]=(pos[r.p]||0)+1;r.ppr=pos[r.p];r.svr=b?Math.round(b[1]-(b[1]-b[0])*(i-lo)/Math.max(1,hi-lo-1)):0;
  r.pt=clamp(r.o+rint(6,22)+(st-3)*2,r.o+3,99);r.dt=rollDT(st);r.tm=rollTM(r.p);r.m=rollM(r.p);r.pri=pickPri(st);r.db=R()<(st===5?.45:st===4?.35:.25)?1:0;
  r.nil=Math.round(nilInf()*(st===5?rint(800,2500):st===4?rint(150,700):st===3?rint(15,150):rint(0,20))*(r.pri.includes("nil")?1.3:1));delete r.pv});
 const byS={};G.teams.forEach(t=>(byS[t.st]=byS[t.st]||[]).push(t));
 P.forEach(r=>{const L=byS[r.s];if(L&&R()<.12){const w={};L.forEach(t=>w[t.id]=Math.max(1,t.pr-15)**2);r.hh=+wpick(w)}});
 P.forEach(r=>G.recIdx[r.id]=r);return P}
function ensureIdx(){refreshLeagues();if(G.teams)initMedia();if(!G.rv)initRivals();buildPidx();initFinAll();G.teams.forEach(t=>{initStaff(t);initHC(t);initCoordSk(t.so);initCoordSk(t.sd)});G.teams.forEach(initPipe);G.teams.forEach(t=>{ensureNo(t);if(!t.cap)pickCaptains(t)});G.teams.forEach(t=>initStaff(t));if(G.co.pe==null)G.co.pe=ARCHP[G.co.arch]??0;if(!G.co.ct)newContract(UT(),role());G.teams.forEach(initPhil);G.rimp=G.rimp||{};G.recIdx={};G.rec.forEach(r=>G.recIdx[r.id]=r);G.ptIdx={};(G.portal||[]).forEach(r=>G.ptIdx[r.id]=r);confAvgs()}
const rpMax=()=>70+Math.round(rpr(UT())*.8)+(isHC()?10*sk('hours')-(G.fin&&G.fin.crisis?10:0):0);
const DBfail=(t,r)=>r.db&&gv(t,r.pri[0],r)<DBN[r.st];
function recFit(t,r){const sch=t.sch||{o:'pro',d:'43'},m=r.m||0;if(['QB','RB','WR','TE','OL'].includes(r.p))return((OFF[sch.o].fit[r.p]||{})[m]||0);
 if(r.p==='K'||r.p==='P')return 0;const D=DEF[sch.d];let best=-9;for(const k of new Set(D.sl)){const sd=DS[k];if(!sd.e.includes(r.p))continue;const v=((sd.f[r.p]||{})[m]||0)+((D.fit[r.p]||{})[m]||0);if(v>best)best=v}return best===-9?-3:best}
const fitL=v=>v>=2?['Great scheme fit','good']:v>=1?['Good scheme fit','good']:v<=-2?['Poor scheme fit','bad']:['Fits the scheme',''];
const PIPE0={Utah:{CA:.45,HI:.8,AZ:.3},BYU:{CA:.5,HI:.7,AZ:.3},Oregon:{CA:.8,WA:.5},'Oregon State':{CA:.5},Washington:{CA:.6},USC:{TX:.3},UCLA:{TX:.2},'Ohio State':{PA:.5,NJ:.4,FL:.3},Michigan:{OH:.5,FL:.3},'Penn State':{NJ:.6,MD:.5},'Notre Dame':{OH:.3,IL:.4,CA:.3},Alabama:{GA:.5,FL:.4,LA:.3},Georgia:{FL:.6,SC:.3,AL:.3},Clemson:{GA:.5,NC:.4},LSU:{TX:.5,MS:.3},'Texas A&M':{LA:.4},Oklahoma:{TX:.8},'Texas Tech':{CA:.3},Colorado:{TX:.4,CA:.4},Arizona:{CA:.6},'Arizona State':{CA:.6},Hawaii:{CA:.4},'Boise State':{CA:.6,WA:.4},'Montana State':{WA:.5,ID:.4,CA:.3},Montana:{WA:.5,ID:.3,CA:.3},'Weber State':{CA:.5,HI:.3},Miami:{GA:.3},'Florida State':{GA:.5},Tennessee:{GA:.4,NC:.3}};
function initPipe(t){if(t.pipe)return;t.pipe={[t.st]:1};for(const s in REG)if(s!==t.st&&REG[s]===REG[t.st])t.pipe[s]=.3;Object.assign(t.pipe,PIPE0[t.nm]||{})}
const pipeOf=(t,st)=>(t.pipe||{})[st]||0;
function pipeSeason(){const by={};for(const r of G.rec)if(r.c!=null&&!r.tr){const o=by[r.c]||(by[r.c]={});o[r.s]=(o[r.s]||0)+(r.st>=4?1.5:1)}
 for(const t of G.teams){initPipe(t);const add=by[t.id]||{};const before=Object.entries(t.pipe).sort((a,b)=>b[1]-a[1])[0];for(const s of new Set([...Object.keys(t.pipe),...Object.keys(add)])){let v=(t.pipe[s]||0)*.9+(add[s]||0)*.045;if(s===t.st)v=Math.max(v,.8);v=Math.min(1.2,v);if(v<.05)delete t.pipe[s];else t.pipe[s]=+v.toFixed(3)}
  if(t.id===G.ut){const nw=Object.entries(add).filter(([s,n])=>n>=2&&s!==t.st&&(t.pipe[s]||0)>=.4&&(t.pipe[s]-(add[s]*.045))<.4).map(([s])=>s);if(nw.length)G.news.unshift(`New recruiting pipeline: ${nw.join(', ')}. Recruits from there now lean toward ${t.nm}.`)}}}
let _pcw=null,_pc={};
function posCrowd(t){const k=G.yr+'-'+G.wk+'-'+G.ph;if(_pcw!==k){_pcw=k;_pc={};for(const r of G.rec)if(r.c!=null&&r.st>=3){const o=_pc[r.c]||(_pc[r.c]={});(o[r.p]=o[r.p]||[]).push(r.st)}}return _pc[t.id]||{}}
const BRAND={Utah:-6,'Texas Tech':4,Oregon:3,Miami:3,Wisconsin:-3,'Kansas State':-5,Iowa:-5,'Iowa State':-4,BYU:-3,Cincinnati:-2,'Boise State':-2,Louisville:2,SMU:3,Duke:-2};
const rpr=t=>clamp(t.pr+(BRAND[t.nm]||0),15,99);
function pull(t,r){const wp=(t.w+1)/(t.w+t.l+2),tp=rpr(t);let m=Math.pow(.6+tp/125,1+(r.st-3)*.35)*(.85+wp*.3)*(1+.22*Math.min(1.2,pipeOf(t,r.s)))*(REG[r.s]===REG[t.st]||tp>=88||pipeOf(t,r.s)>=.3?1:.88)*(r.st>=4&&!r.tr?Math.pow((tp+20)/105,(r.st-3)*1.6):1);
 const w=[1.3,1,.7];r.pri.forEach((k,i)=>{m*=Math.pow(.7+.6*gv(t,k,r),w[i])});
 if(DBfail(t,r))m*=.35;if(!admissible(t,r))return 0;
 if((t.so&&t.so.pe===3)||(t.sd&&t.sd.pe===3))m*=1.04;
 if(t.phil==='bro'&&(isPer(r,'Loyal')||isPer(r,'Team-first')))m*=1.06;if(t.phil==='merc'&&isPer(r,'Mercenary'))m*=1.08;
 if(t.phil==='bro')m*=r.tr?1:r.st<=3?1.1:r.st>=5?.88:.96;else if(t.phil==='merc')m*=r.st>=4?1.12:.95;
 if(r.hh===t.id){const c=t.wc==null?.5:t.wc;m*=c>=.6?1.6+c:c>=.4?1.25:1.05}
 if(!r.tr&&r.st>=3){const cc=posCrowd(t);const n=(cc[r.p]||[]).filter(x=>x>=r.st&&x!==r.id).length;if(n)m*=Math.pow(.72,n);if(r.st>=4){let tot=0;for(const k in cc)tot+=cc[k].filter(x=>x>=r.st).length;const ex=tot-(r.st===5?2:8);if(ex>0)m*=Math.pow(.72,ex)}}
 m*=1+(t.hype||0);if(t.id===G.ut&&atAlma())m*=1.05;if(G.ph!=='off'&&G.wk>=4&&t.rk)m*=t.rk<=5?1.06:t.rk<=10?1.04:t.rk<=25?1.02:1;
 if(r.tr&&r.hh!==t.id&&!r.fol){const lvl=t.r?t.r.ovr:60,over=r.o-(lvl+6);if(over>0)m*=Math.max(.03,Math.pow(.8,over));if(t.dv==='FCS'&&r.o>=76)m*=.35;else if(tier(t)==='G6'&&r.o>=86)m*=.5}
 if(t.dv==='FCS'&&r.st>=3&&!r.tr)m*=(r.st>=4?.1:.4)*(1+Math.min(.6,(t.hype||0)*1.5));
 if(isU(t)&&(r.s===t.st||REG[r.s]===REG[t.st]||pipeOf(t,r.s)>=.4))m*=1+.08*sk('pipeline');return m}
function addInt(r,t,a){r.int[t.id]=(r.int[t.id]||0)+Math.round(a*pull(t,r))}
let _CM=null,_CMr=null;const commitsOf=t=>{if(!_CM||_CMr!==G.rec){_CM={};_CMr=G.rec;for(const r of G.rec)if(r.c!=null)(_CM[r.c]=_CM[r.c]||[]).push(r)}return(_CM[t.id]||[]).slice()};
const portalOf=t=>(G.portal||[]).filter(r=>r.c===t.id);
const stays=p=>p.y<5;
const keepP=p=>G.ph==='off'?!p.lv:stays(p);
const openSlots=t=>ROSTER-t.ro.filter(keepP).length-(t.nc||0);
function commit(r,tid){r.c=tid;{const kp=nilRefund(r,tid);if(kp)r.nilD=kp}if(_CM&&_CMr===G.rec)(_CM[tid]=_CM[tid]||[]).push(r);TM(tid).nc=(TM(tid).nc||0)+1;if(r.hh===tid&&!r.tr&&(tid===G.ut||r.st>=4))G.news.unshift(`Hometown hero: ${'★'.repeat(r.st)} ${r.p} ${r.n} stays home to play for ${TM(tid).nm}.`);else if(r.hh===G.ut&&tid!==G.ut&&!r.tr)G.news.unshift(`Hometown hero ${r.n} passed on ${UT().nm} for ${TM(tid).nm}. A stronger winning culture would have kept him home.`);if(r.tr&&tid===G.ut)G.news.unshift(`Transfer ${r.p} ${r.n} (OVR ${r.o}, from ${TM(r.from).nm}) is coming to ${UT().nm}.`);if(r.nilU&&tid!==G.ut&&G.fin){G.fin.nil+=r.nilU;r.nilU=0}
 if(tid===G.ut){gainXP(15*r.st+(archIs('rec')?60:0));if(r.nilU&&G.fin){G.fin.nilSp=(G.fin.nilSp||0)+r.nilU}}}
function needs(t){const n={};for(const p of POSL)n[p]=POS[p][0]-t.ro.filter(x=>x.p===p&&keepP(x)).length;for(const r of commitsOf(t))n[r.p]--;for(const r of portalOf(t))n[r.p]--;return n}
function posAvg(t){const m={};for(const p of POSL){const L=t.ro.filter(x=>x.p===p&&keepP(x));m[p]=L.length?L.reduce((s,x)=>s+x.o,0)/L.length:40}return m}
function startMin(t){const m={};for(const p of POSL){const L=t.ro.filter(x=>x.p===p&&keepP(x)).map(x=>x.o).sort((a,b)=>b-a);m[p]=L.length>=POS[p][1]?L[POS[p][1]-1]:40}for(const r of portalOf(t)){if(r.o>m[r.p])m[r.p]=r.o}return m}
const starRange=t=>{const p=rpr(t),r=t.dv==='FCS'?[2,p>=50?3:2]:[p>=70?3:2,p>=80?5:p>=62?4:3];if(t.phil==='merc'&&t.dv==='FBS')r[1]=Math.min(5,r[1]+1);return r};
/* AI programs recruit with the same logic and the same weekly point budget as auto-recruit */
function recVal(t,r,nd,lead){const near=r.s===t.st?2:pipeOf(t,r.s)>=.4?1.6:REG[r.s]===REG[t.st]?1:0,me=r.int[t.id]||0;
 return(nd[r.p]>0?Math.min(3,nd[r.p])*2:-5)+r.st*2.2+recFit(t,r)*1.3+near*1.2+(r.hh===t.id?6:0)+(me-lead)/30+pull(t,r)*2-(DBfail(t,r)?6:0)-(admissible(t,r)?0:99)}
let _LW=0;const leadOf=(r,tid)=>{if(r._lw!==_LW){let a=0,ai=-1,b=0;for(const k in r.int){const v=r.int[k];if(v>a){b=a;a=v;ai=+k}else if(v>b)b=v}r._lw=_LW;r._la=a;r._li=ai;r._lb=b}return r._li===tid?r._lb:r._la};
const callPri=(t,r)=>r.st*8+recFit(t,r)*2+(r.s===t.st?4:pipeOf(t,r.s)>=.4?3:REG[r.s]===REG[t.st]?2:0)-Math.max(0,leadOf(r,t.id)-(r.int[t.id]||0))/10;
const aiBudget=t=>Math.round(70+rpr(t)*.8)+10*skC(t,'hours')-(t.fin&&t.fin.crisis?10:0);
function aiRecruit(pre){_LW++;const pool=G.rec.filter(r=>r.c==null);if(!pool.length)return;const hi3=pool.filter(r=>r.st>=3),hi4=pool.filter(r=>r.st>=4),hi4F=G.ph!=='off'&&!G.summer&&G.wk>=4?G.rec.filter(r=>r.c!=null&&!r.tr&&!r.sg&&r.st>=3):[],BS={};for(const r of pool)(BS[r.s]=BS[r.s]||[]).push(r);
 for(const t of G.teams){if(t.id===G.ut&&isHC())continue;t.tg=t.tg.filter(id=>{const r=RC(id);if(!r||r.c!=null)return false;return r.hh===t.id||leadOf(r,t.id)-(r.int[t.id]||0)<90});
  const open=openSlots(t);if(open<=0&&!t.tg.length)continue;
  const [lo,hi]=starRange(t),nd=needsC(t),cap=Math.min(OFFMAX,Math.max(0,open)+12);let c3=t.dv==='FCS'?(t.pr>=55?7:3)-commitsOf(t).filter(r=>r.st>=3).length-t.tg.filter(id=>RC(id).st>=3).length:99;
  if(t.tg.length<cap-(pre?0:2)&&(pre||G.wk%2===1||t.tg.length<cap*.6)){const seen=new Set(t.tg),C0=[];const ps=new Set(Object.keys(t.pipe||{}).filter(x=>t.pipe[x]>=.4));if(hi>=3)for(const r of hi4)if(r.st<=Math.min(5,hi+1)&&!seen.has(r.id)){seen.add(r.id);C0.push(r)}
   ps.add(t.st);for(const st of ps)for(const r of BS[st]||[])if(r.c==null&&!seen.has(r.id)&&(r.st>=lo||r.s===t.st)&&(hi<3||r.st>=3||r.s===t.st)){seen.add(r.id);C0.push(r)}
   const smp=n=>{for(let k=0;k<n;k++){const r=k%3&&hi>=3?pick(hi3):pick(pool);if(r.c!=null||seen.has(r.id))continue;seen.add(r.id);C0.push(r)}};smp(t.dv==='FBS'?240:140);
   const cheap=r=>(nd[r.p]>0?Math.min(3,nd[r.p])*2:-5)+r.st*2.2+(r.s===t.st?2.4:pipeOf(t,r.s)>=.4?1.9:REG[r.s]===REG[t.st]?1.2:0)+(r.hh===t.id?6:0)+(r.st<=hi&&r.st>=lo?1:0);const C=C0.length>140?C0.map(r=>[r,cheap(r)+R()]).sort((a,b)=>b[1]-a[1]).slice(0,140).map(x=>x[0]):C0;
   const sc=r=>recVal(t,r,nd,leadOf(r,t.id));const core=[],reach=[];let bl=commitsOf(t).filter(r=>!r.tr&&r.st<lo).length+t.tg.filter(id=>RC(id).st<lo).length;for(const r of C){const d=leadOf(r,t.id)-(r.int[t.id]||0);if(DBfail(t,r))continue;
    if(r.st<=hi&&(r.st>=lo||(r.hh===t.id&&(t.dv==='FCS'||r.st>=lo-1)&&bl++<(hi>=5?1:hi>=4?2:4)))&&d<60)core.push([r,sc(r)]);else if(t.dv==='FBS'&&r.st<=5&&(r.st===hi+1||(r.st===hi&&d>=60))&&nd[r.p]>0&&d<130&&(r.s===t.st||pipeOf(t,r.s)>=.4||REG[r.s]===REG[t.st]||recFit(t,r)>=1||r.hh===t.id))reach.push([r,sc(r)])}
   core.sort((a,b)=>b[1]-a[1]);reach.sort((a,b)=>b[1]-a[1]);const nR=Math.max(1,Math.round(cap*.2))-t.tg.filter(id=>RC(id).st>hi).length;
   const addT=r=>{if(r.st>=3&&c3<=0)return;if(hi>=4&&r.st<hi-1&&G.wk<6&&r.hh!==t.id)return;if(r.st>=3)c3--;t.tg.push(r.id);if(!r.off.includes(t.id)){r.off.push(t.id);addInt(r,t,10)}};
   for(let k=0;k<nR&&k<reach.length&&t.tg.length<cap;k++)addT(reach[k][0]);for(const [r] of core){if(t.tg.length>=cap)break;addT(r)}}
  if(pre)continue;let b=aiBudget(t)-(t._vw===G.wk?t._vn*20:0);
  if(G.wk>=4&&hi>=4){const own=commitsOf(t).filter(r=>!r.tr&&!r.sg&&r.st>=hi-1&&leadOf(r,t.id)>(r.int[t.id]||0)*.8);for(const r of own.slice(0,3)){if(b<6)break;addInt(r,t,rint(8,12));b-=6}
   const fl=hi4F.filter(r=>r.c!==t.id&&r.st>=hi-1&&r.st<=hi&&openSlots(t)>0&&((r.int[t.id]||0)>=(r.int[r.c]||0)*.55||(TM(r.c).pr+8<=t.pr&&(r.s===t.st||pipeOf(t,r.s)>=.4||REG[r.s]===REG[t.st]||recFit(t,r)>=1)))).sort((a,b)=>b.st-a.st||(b.int[t.id]||0)-(a.int[t.id]||0)).slice(0,3);for(const r of fl){if(!r.off.includes(t.id))r.off.push(t.id);if(b<6)break;addInt(r,t,rint(8,12));b-=6}}const L=t.tg.map(RC).filter(r=>r&&r.c==null&&leadOf(r,t.id)-(r.int[t.id]||0)<90).map(r=>[r,callPri(t,r)]).sort((x,y)=>y[1]-x[1]);
  const fA=t.fin;if(fA&&fA.nil>0){let k=0;for(const [r] of L){if(k>=4)break;if(r.nilA&&r.nilA[t.id])continue;const np=r.pri.includes('nil');if(!np&&r.st<4)continue;const c=nilCost(r);if(c>0&&fA.nil-c>=FIN[tier(t)].nil*.2){fA.nil-=c;(r.nilA=r.nilA||{})[t.id]=c;addInt(r,t,30*(np?1.6:1)*(t.phil==='merc'?1.3:1));k++}}}
  const smA=1+.1*skC(t,'smooth');for(const [r] of L){if(b<6)break;addInt(r,t,rint(8,12)*smA);b-=6}}}
const CTH={5:450,4:360,3:260,2:200,1:200},urg=()=>G.ph==='off'||G.summer?1:G.wk>=13?.8:1-.012*Math.max(0,G.wk-4),cThr=(tid,st)=>(CTH[st]||200)*urg()*(1-.05*(tid===G.ut&&isHC()?sk('closer'):skC(TM(tid),'closer')));
function doCommits(final){const CC={};for(const r of G.rec)if(r.c!=null&&r.st>=4){const o=CC[r.c]||(CC[r.c]={t:{4:0,5:0},p:{}});o.t[r.st]++;o.p[r.p+r.st]=(o.p[r.p+r.st]||0)+1}
 const cf=(k,r)=>{if(r.st<4||r.tr)return 1;const o=CC[k];if(!o)return 1;const tot=r.st===5?o.t[5]:o.t[4]+o.t[5],ex=tot-(r.st===5?3:9),pp=(o.p[r.p+5]||0)+(r.st===4?o.p[r.p+4]||0:0);return Math.pow(.7,Math.max(0,ex))*Math.pow(.75,pp)};
 const order=final?[...G.rec].sort((a,b)=>b.st-a.st):G.rec;const RES={};if(!final)for(const r of G.rec){if(r.c!=null||r.st<4||r.tr)continue;for(const k of r.off){const T=TM(k),h=starRange(T)[1];if(r.st<h-1)continue;const me=r.int[k]||0;if(me>=leadOf(r,k)-40)RES[k]=(RES[k]||0)+1}}
 const hold=(k,r)=>{if(final||r.tr||r.hh===k)return false;const h=starRange(TM(k))[1];return h>=4&&r.st<h-1&&openSlots(TM(k))<=Math.ceil((RES[k]||0)*.5)};
 if(!final&&G.ph!=='off'&&!G.summer&&G.wk>=4){const fm=G.wk>=8?1:.5;for(const r of G.rec){if(r.c==null||r.tr||r.st<3||r.sg)continue;const cur=r.int[r.c]||0;let bk=-1,bv=0;for(const k of r.off){if(k===r.c)continue;const v=(r.int[k]||0)*cf(k,r);if(v>bv){bv=v;bk=k}}
   if(bk<0||bv<cur*.95||bv<cThr(bk,r.st)*.9||openSlots(TM(bk))<=0||R()>(bv>=cur*1.05?.35:.12)*fm)continue;const old=r.c,O=TM(old),N=TM(bk);O.nc=(O.nc||1)-1;r.c=null;_CM=null;commit(r,bk);r.flip=(r.flip||0)+1;
   if(old===G.ut)G.news.unshift(`Decommitment: ${'★'.repeat(r.st)} ${r.p} ${r.n} flips from ${O.nm} to ${N.nm}. Keep your top commits warm with calls.`);else if(bk===G.ut)G.news.unshift(`Flip! ${'★'.repeat(r.st)} ${r.p} ${r.n} decommits from ${O.nm} and signs with ${N.nm}.`);else if(r.st===5)G.news.unshift(`5★ ${r.p} ${r.n} flips from ${O.nm} to ${N.nm}.`)}}
 for(const r of order){if(r.c!=null)continue;const e=Object.entries(r.int).map(([k,v])=>[+k,Math.round(v*cf(+k,r))]).sort((a,b)=>b[1]-a[1]);if(!e.length)continue;const _c=commit;
  const cm=(r,k)=>{commit(r,k);if(r.st>=4&&!r.tr){const o=CC[k]||(CC[k]={t:{4:0,5:0},p:{}});o.t[r.st]++;o.p[r.p+r.st]=(o.p[r.p+r.st]||0)+1}};
  if(final){for(const [k] of e){if(r.off.includes(k)&&openSlots(TM(k))>0){cm(r,k);break}}}
  else{const [b,bv]=e[0],sv=e[1]?e[1][1]:0;if(bv>=cThr(b,r.st)&&(bv-sv>=bv*(G.wk>=13?.05:.12)||bv>=cThr(b,r.st)*1.6)&&r.off.includes(b)&&openSlots(TM(b))>0&&!hold(b,r)){cm(r,b);if(e[1]&&sv>=bv*.6&&r.st>=3)addHeat(b,e[1][0],r.st>=4?.5:.25,3);
   if(b===G.ut)G.news.unshift(`${'★'.repeat(r.st)} ${r.p} ${r.n} commits to ${UT().nm}!`);else if(r.st>=4&&r.int[G.ut]&&isHC())G.news.unshift(`You lost ${r.n} (${r.st}★ ${r.p}) to ${TM(b).nm}.`);else if(r.st===5)G.news.unshift(`5★ ${r.p} ${r.n} commits to ${TM(b).nm}.`)}}}}
function earlySign(){let n=0,m=0;const u=G.ut;for(const r of G.rec){if(r.c==null||r.tr)continue;const cur=r.int[r.c]||0,riv=Math.max(0,...Object.entries(r.int).filter(([k])=>+k!==r.c).map(([,v])=>v));if(riv>=cur*.85&&R()<.6)continue;r.sg=1;if(r.c===u){m++}n++}
 G.news.unshift(`Early signing period: ${n} committed recruits signed. ${m?`${m} signed with ${UT().nm}; they can no longer be flipped. `:''}Undecided prospects keep deciding through the playoffs, and the rest sign in February.`)}
function lateSign(){let n3;const left=G.rec.filter(r=>r.c==null).sort((a,b)=>a.nr-b.nr),T=[...G.teams].filter(t=>!(t.id===G.ut&&isHC())).sort((a,b)=>b.pr-a.pr),nd={},op={};n3={};T.forEach(t=>{nd[t.id]=needs(t);op[t.id]=openSlots(t);if(t.dv==='FCS')n3[t.id]=commitsOf(t).filter(r=>r.st>=3).length});
  for(const r of left){const t=T.find(t=>op[t.id]>0&&nd[t.id][r.p]>0&&starRange(t)[1]>=r.st&&(t.dv==='FBS'||r.st<=2||(t.pr>=50&&(n3[t.id]||0)<(t.pr>=58?5:t.pr>=54?3:1))));if(t){commit(r,t.id);nd[t.id][r.p]--;op[t.id]--;if(r.st>=3&&t.dv==='FCS')n3[t.id]=(n3[t.id]||0)+1}}
 for(const r of G.rec)if(r.nilU&&r.c!==G.ut&&G.fin){G.fin.nil+=r.nilU;r.nilU=0}}
const offersUsed=()=>G.rec.filter(r=>r.off.includes(G.ut)&&(r.c==null||r.c===G.ut)).length;
const recruitOpen=()=>G.ph!=='off';
const scoutCost=()=>[5,3,2,1][sk('eye')];
const nilInf=()=>Math.pow(1.04,Math.max(0,(G?G.yr:2025)-2027));
const nilCost=r=>Math.round(r.nil*(1-.1*sk('dealmaker')));
const portalOpen=()=>G.ph==='off'&&G.prd>=1&&G.prd<=3;
const ptPending=()=>(G.portal||[]).filter(r=>r.c==null&&r.off.includes(G.ut)).length;
const flipOK=r=>r.c!=null&&!r.tr&&!r.sg&&G.ph!=='off'&&G.wk>=4&&(r.c===G.ut||r.off.includes(G.ut));
function recAct(kind,id,auto){const r=RC(id),t=UT();if(!r||!isHC())return;if(r.c!=null&&!(flipOK(r)&&(kind==='call'||kind==='visit')))return;if(r.tr){if(!portalOpen())return;if(!auto)G.recUsed=1;
  if((kind==='offer'||kind==='offerp')&&!r.off.includes(G.ut)&&ptPending()<openSlots(t)+5&&openSlots(t)>0){r.off.push(G.ut);addInt(r,t,rint(25,40)*(1+.1*sk('smooth'))*(kind==='offerp'?1.5*trust():1));if(kind==='offerp')r.promU=1}
  else if(kind==='nil'&&!r.nilU&&G.fin){const c=nilCost(r);if(c>0&&G.fin.nil>=c){G.fin.nil-=c;r.nilU=c;addInt(r,t,30*(r.pri.includes('nil')?1.6:1)*(t.phil==='merc'?1.3:1))}}return}
 if(!recruitOpen())return;if(!auto)G.recUsed=1;const sm=1+.1*sk('smooth');
 if(kind==='scout'&&!r.sc&&G.rp>=scoutCost()){G.rp-=scoutCost();r.sc=1}
 else if(kind==='call'&&r.cl!==G.wk&&G.rp>=6){G.rp-=6;r.cl=G.wk;addInt(r,t,rint(8,12)*sm)}
 else if(kind==='visit'&&!r.vis&&G.rp>=20&&visitWeek()&&visitsThisWeek()<VMAX){G.rp-=20;r.vis=G.wk;addInt(r,t,rint(6,10)*sm)}
 else if(kind==='offer'&&!r.off.includes(G.ut)&&offersUsed()<OFFMAX&&openSlots(t)>0){r.off.push(G.ut);addInt(r,t,10);
  if(sk('closer')>=3&&R()<.08&&Math.max(0,...Object.values(r.int))===r.int[G.ut]&&openSlots(t)>0){commit(r,G.ut);G.news.unshift(`Instant commit! ${r.n} accepts your offer on the spot.`)}}
 else if(kind==='nil'&&!r.nilU&&G.fin){const c=nilCost(r);if(c>0&&G.fin.nil>=c){G.fin.nil-=c;r.nilU=c;addInt(r,t,25*(r.pri[0]==='nil'?2:r.pri.includes('nil')?1.6:1)*(t.phil==='merc'?1.3:1))}}}
function autoRec(){if(!isHC())return;const t=UT(),nd=needs(t),lead=r=>Math.max(0,...Object.entries(r.int).filter(([k])=>+k!==G.ut).map(([,v])=>v)),[lo,hi]=starRange(t),near=r=>r.s===t.st?2:pipeOf(t,r.s)>=.4?1.6:REG[r.s]===REG[t.st]?1:0;
 const val=r=>(nd[r.p]>0?Math.min(3,nd[r.p])*2:-5)+r.st*2.2+recFit(t,r)*1.3+near(r)*1.2+(r.hh===G.ut?6:0)+((r.int[G.ut]||0)-lead(r))/30+pull(t,r)*2-(DBfail(t,r)?6:0)-(admissible(t,r)?0:99);
 const cap=Math.min(OFFMAX,Math.max(0,openSlots(t))+12),open=G.rec.filter(r=>r.c==null&&!r.off.includes(G.ut)&&!DBfail(t,r));
 const VC=new Map(),V=r=>{let v=VC.get(r.id);if(v==null){v=val(r);VC.set(r.id,v)}return v};
 const core=open.filter(r=>r.st<=hi&&(r.st>=lo||r.hh===G.ut)&&lead(r)-(r.int[G.ut]||0)<60).sort((a,b)=>V(b)-V(a));
 const reach=t.dv==='FCS'?[]:open.filter(r=>(r.st===hi+1||(r.st===hi&&lead(r)-(r.int[G.ut]||0)>=60))&&r.st<=5&&nd[r.p]>0&&lead(r)-(r.int[G.ut]||0)<130&&(near(r)||recFit(t,r)>=1||r.hh===G.ut)).sort((a,b)=>V(b)-V(a));
 const nReach=Math.max(1,Math.round(cap*.2));let k=0;for(const r of reach){if(k>=nReach||offersUsed()>=cap)break;recAct('offer',r.id,1);k++}
 for(const r of core){if(offersUsed()>=cap)break;if(hi>=4&&r.st<hi-1&&G.wk<6&&G.ph!=='off'&&r.hh!==G.ut)continue;recAct('offer',r.id,1)}
 const mine=G.rec.filter(r=>r.c==null&&r.off.includes(G.ut)&&lead(r)-(r.int[G.ut]||0)<90).sort((a,b)=>callPri(t,b)-callPri(t,a));
 if(G.wk>=4){for(const r of commitsOf(t).filter(r=>!r.tr&&!r.sg&&r.st>=3&&lead(r)>(r.int[G.ut]||0)*.8).sort((a,b)=>b.st-a.st))if(G.rp>=6)recAct('call',r.id,1)}
 if(G.fin&&G.anil!=='off'){let k=0;const fl=FIN[tier(t)].nil*.2;for(const r of mine){if(k>=4)break;if(r.nilU)continue;const np=r.pri.includes('nil');if(!np&&r.st<4)continue;const c=nilCost(r);if(c>0&&G.fin.nil-c>=fl){recAct('nil',r.id,1);k++}}}
 for(const r of mine)if(G.rp>=26)recAct('visit',r.id,1);for(const r of mine)if(G.rp>=6)recAct('call',r.id,1)
 if(G.wk>=4)for(const r of G.rec.filter(r=>r.c!=null&&!r.sg&&r.c!==G.ut&&r.st>=Math.max(3,hi-1)&&r.off.includes(G.ut)&&(r.int[G.ut]||0)>=(r.int[r.c]||0)*.6).slice(0,2))if(G.rp>=6)recAct('call',r.id,1)}

const CPTS={5:100,4:62,3:34,2:14,1:6};
function classScores(){const by={},sum={};for(const r of G.rec)if(r.c!=null)(by[r.c]=by[r.c]||[]).push(CPTS[r.st]+Math.max(0,(SV().topN||0)-r.nr)*0);for(const k in by){by[k].sort((a,b)=>b-a);sum[k]=by[k].reduce((s,v,i)=>s+v*Math.pow(.92,i),0)}return sum}
const classRank=t=>{const S=classScores();return G.teams.filter(x=>x.dv===t.dv).map(x=>({id:x.id,s:S[x.id]||0})).sort((a,b)=>b.s-a.s).findIndex(x=>x.id===t.id)+1};
/* ---------- transfer portal ---------- */
const ptStars=o=>o>=80?5:o>=73?4:o>=63?3:2;
const retainCost=p=>Math.max(1,Math.round(FIN[tier(UT())].nil/105*(1+Math.max(0,p.o-58)/7)));
function riskMap(t){const M=new Map(),sm=startMin(t),bad=t.l>t.w;
 for(const pos of POSL){const L=t.ro.filter(x=>x.p===pos&&keepP(x)&&x.y<5).sort((a,b)=>b.o-a.o),n=POS[pos][1];
  L.forEach((p,i)=>{let r=.015;if(i>=n&&p.y>=2){r+=sm[pos]-p.o<=6?.18:i>=2*n?.06:.03}
   if(tier(t)!=='P4'&&p.o>=(t.dv==='FCS'?66:72))r+=.22;if(bad)r+=.03;if(t.cch)r+=.07;r*=1.3-.6*(t.wc==null?.5:t.wc);r*=t.phil==='bro'?.6:t.phil==='merc'?1.3:1;{const mv=mval(p,t);if(mv>20&&finOf(t)){const q=(p.nil||0)/mv;r*=q>=1?.6:1+(1-q)*.9}}r*=1.25-.5*(t.chem==null?.55:t.chem);r*=isPer(p,'Loyal')?.5:isPer(p,'Team-first')?.8:isPer(p,'Mercenary')?1.35:isPer(p,'Diva')&&i>=n?1.5:1;if(p.brk===G.yr)r+=.4;if(p.prom)r*=.35;if(p.keep)r*=.2;M.set(p,clamp(r,0,.6))})}return M}
function openPortal(){G.portal=[];G.ptIdx={};
 for(const t of G.teams){const M=riskMap(t);for(const [p,rk] of M){if(R()<rk){p.lv=3;const st=ptStars(p.o),pri=['time',...pickPri(st).filter(k=>k!=='time').slice(0,2)];
   const r={id:G.pid++,n:pnm(p),p:p.p,y:p.y,rs:p.rs||0,o:p.o,pt:p.pt,dt:p.dt||0,tm:p.tm,m:p.m,from:t.id,s:t.st,st,pri,db:R()<.3?1:0,nil:Math.round(nilInf()*(st===5?rint(900,2500):st===4?rint(250,900):st===3?rint(30,200):rint(0,25))),int:{},off:[],c:null,nilU:0,tr:1,sc:1};G.portal.push(r)}}}
 G.portal.sort((a,b)=>b.o-a.o).forEach((r,i)=>{r.nr=i+1;G.ptIdx[r.id]=r});G.prd=1}
function autoPortal(){const t=UT(),pa=posAvg(t),nd=needs(t);let open=openSlots(t)-ptPending();if(open<=0)return;
 const c=G.portal.filter(r=>r.c==null&&r.from!==G.ut&&!r.off.includes(G.ut)).map(r=>[(r.o-pa[r.p])+Math.max(0,nd[r.p])*5+pull(t,r)*4,r]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]);
 for(const [,r] of c.slice(0,open+3))recAct('offer',r.id,1)}
function portalRound(){if(!portalOpen())return;const rd=G.prd,pool=G.portal.filter(r=>r.c==null);
 for(const t of G.teams){if(t.id===G.ut&&isHC())continue;const pend=pool.filter(r=>r.off.includes(t.id)).length,open=openSlots(t)-Math.floor(pend*.6);if(open<=0)continue;
  const pa=posAvg(t),sm=startMin(t),nd=needs(t),c=[];for(const r of pool){if(r.from===t.id||r.off.includes(t.id)||(r.off.length>=4&&!(r.o>=80&&tier(t)==='P4'&&r.off.length<8))||r.o>sm[r.p]+8)continue;const sc=(r.o-pa[r.p])+Math.max(0,nd[r.p])*5;if(sc>0)c.push([sc*(.6+R()*.8),r])}
  c.sort((a,b)=>b[0]-a[0]);const lim=t.phil==='bro'?Math.min(open,4):t.phil==='merc'?Math.min(open,12):Math.min(open,8);for(const [sc,r] of c.slice(0,lim)){if(t.phil==='bro'&&sc<3)continue;r.off.push(t.id);addInt(r,t,rint(20,40)*(t.phil==='merc'?1.2:1))}}
 if(isHC()){const m=G.ar||'idle';if(m==='always'||(m==='idle'&&!G.recUsed))autoPortal()}G.recUsed=0;
 const pc=[.45,.7,1][rd-1];
 for(const r of shuffle(pool)){if(!r.off.length||R()>pc)continue;const o=r.off.filter(id=>openSlots(TM(id))>0).map(id=>[id,(r.int[id]||0)*(.85+R()*.3)]).sort((a,b)=>b[1]-a[1]);const need=r.o>=80?(rd<3?45:30):r.o>=70?(rd<3?20:10):0;if(o.length&&o[0][1]>=need)commit(r,o[0][0])}
 G.prd++;if(G.prd>3)closePortal()}
function closePortal(){for(const r of G.portal)if(r.c==null&&r.nilU&&G.fin){G.fin.nil+=r.nilU;r.nilU=0}lateSign();G.prd=4;
 const u=UT(),gone=G.portal.filter(r=>r.c==null).length;G.news.unshift(`The transfer portal is closed. ${G.portal.length-gone} of ${G.portal.length} players found new schools.`)}
function setPhil(v){const u=UT();if(!isHC()||!PHIL[v]||u.phil===v)return;u.phil=v;u.chem=clamp((u.chem==null?.55:u.chem)-(G.ph==='off'?.05:.12),0,1);G.news.unshift(`${u.nm} is now a ${PHIL[v][0]} program. Changing direction cost some chemistry.`)}
function acceptExt(){const x=G.off&&G.off.cy&&G.off.cy.ext;if(!x)return;G.co.ct={sal:x.sal,yrs:x.yrs};G.off.cy.ext=null;G.news.unshift(`You signed a ${x.yrs}-year extension at ${money(x.sal)} a year.`)}
function retain(i){const p=UT().ro[+i];if(!p||p.keep||!G.fin||!isHC()||G.ph==='off')return;const c=retainCost(p);if(G.fin.nil<c)return;G.fin.nil-=c;p.keep=1;G.fin.nilRet=(G.fin.nilRet||0)+c}

/* ---------- coaching staff ---------- */
const PERS=["Players' coach",'Disciplinarian','Innovator','Recruiter','Developer','Grinder'];
const PERD=['Close with players; boosts chemistry','Demands discipline; fewer mistakes','Creative play designer','Lives on the recruiting trail; +4% recruiting pull','Gets the most out of young players; +4% development','Old-school worker; pairs with tough, physical teams'];
const PC=[[.1,-.12,.03,.05,.08,0],[-.12,.1,-.03,0,.03,.08],[.03,-.03,.1,.03,0,-.12],[.05,0,.03,.1,0,-.02],[.08,.03,0,0,.1,.05],[0,.08,-.12,-.02,.05,.1]];
const ARCHP={rec:3,mot:0,tac:2,dev:4,pb:5,rain:3,off:2,def:1};
const coordSal=(t,lv)=>{const T=tier(t);return Math.round(T==='P4'?600+(lv-60)*60:T==='G6'?150+(lv-60)*12:Math.max(40,50+(lv-60)*4))};
function mkStaff(r,t,fit){const lv=clamp(Math.round(gauss(52+t.pr*.32,5)),48,92),sc=fit&&R()<.65?fit:pick(Object.keys(r==='OC'?OFF:DEF));const c={n:(rint(0,FN.length-1)<<8)|rint(0,LN.length-1),r,sc,pe:rint(0,5),lv,sal:coordSal(t,lv),yrs:0};if(typeof initCoordSk==='function'&&G&&G.teams){initCoordSk(c);coachMeta(c,t)}return c}
const snm=c=>c&&c.u?G.co.n:c?FN[c.n>>8]+' '+LN[c.n&255]:'Vacant';
function staffOf(t){const me=t.id===G.ut;if(G.co&&G.co.pe==null)G.co.pe=ARCHP[G.co.arch]??0;if(t.hpe==null)t.hpe=Math.floor(hashV(t.nm+'h',0,5.99));return{h:me&&isHC()?G.co.pe:t.hpe,o:me&&role()==='OC'?{u:1,sc:t.sch.o,pe:G.co.pe,lv:Math.min(92,62+G.co.lvl),yrs:G.co.yrs}:t.so,d:me&&role()==='DC'?{u:1,sc:t.sch.d,pe:G.co.pe,lv:Math.min(92,62+G.co.lvl),yrs:G.co.yrs}:t.sd}}
function syncOf(t){const S=staffOf(t);if(!S.o||!S.d)return .4;const h=S.h==null?0:S.h,o=S.o.pe,d=S.d.pe,sch=t.sch||{};
 let v=.5+PC[h][o]+PC[h][d]+PC[o][d]+(S.o.sc===sch.o?.08:-.15)+(S.d.sc===sch.d?.08:-.15)+Math.min(.12,.03*((S.o.yrs||0)+(S.d.yrs||0))/2)+((t.phil==='bro'&&(h===0||h===4))||(t.phil==='merc'&&(h===2||h===3))?.05:0);return clamp(v,0,1)}
function staffEdge(t){const S=staffOf(t);if(!S.o||!S.d)return{o:-1,d:-1};const sy=syncOf(t);return{o:(S.o.lv-70)/10+(sy-.5)*2,d:(S.d.lv-70)/10+(sy-.5)*2}}
function userSch(t){if(t.lockS)return;const b=bestScheme(t);t.sch={o:role()==='OC'||!t.so?b.o:t.so.sc,d:role()==='DC'||!t.sd?b.d:t.sd.sc}}
function initStaff(t){if(!t.sch)t.sch={o:'pro',d:'43'};if(t.hpe==null)t.hpe=Math.floor(hashV(t.nm+'h',0,5.99));if(!t.so)t.so=mkStaff('OC',t,t.sch.o);if(!t.sd)t.sd=mkStaff('DC',t,t.sch.d)}
function coordPool(){const u=UT();G.cpool=[];G.fa=G.fa||[];const F=G.fa.filter(c=>c.r!=='HC'||R()<.5).sort((a,b)=>b.lv-a.lv+(b.alma===u.id?8:0)-(a.alma===u.id?8:0)).slice(0,4);for(const c of F){const x={...c,r:c.r==='HC'?pick(['OC','DC']):c.r,fa:1};if(!(x.r==='OC'?OFF:DEF)[x.sc])x.sc=pick(Object.keys(x.r==='OC'?OFF:DEF));x.sal=Math.round(coordSal(u,x.lv));if(!x.sk)initCoordSk(x);G.cpool.push(x)}
 for(const r of ['OC','DC'])for(let i=0;i<5;i++){const c=mkStaff(r,u);c.lv=clamp(c.lv+rint(-8,10),48,92);c.sal=Math.round(coordSal(u,c.lv)*(.9+R()*.3));G.cpool.push(c)}}
function hireCoord(i){const c=G.cpool&&G.cpool[+i],u=UT();if(!c||!isHC())return;if(c.fa){G.fa=(G.fa||[]).filter(x=>x.id!==c.id);delete c.fa}c.mentor={u:1};const k=c.r==='OC'?'so':'sd';const old=u[k];if(old&&!old.vac&&G.fin)ledger('Coordinator severance',-Math.round(old.sal*.5));u[k]={...c,yrs:0};G.cpool.splice(+i,1);G.co.vac=(G.co.vac||[]).filter(x=>x!==c.r);G.news.unshift(`You hired ${snm(c)} as ${c.r==='OC'?'offensive':'defensive'} coordinator (${c.r==='OC'?OFF[c.sc].n:DEF[c.sc].n}, ${PERS[c.pe]}).`);if(!u.lockS)userSch(u);rate(u)}
function staffSeason(){for(const t of G.teams){initStaff(t);for(const k of ['so','sd']){const c=t[k];if(!c||c.vac)continue;c.yrs++;c.lv=Math.min(92,c.lv+rint(0,2));
  if((c.lvl||0)>=18&&(t.rk<=15)&&R()<.15&&!(t.id===G.ut&&role()===c.r)){if(t.id===G.ut&&isHC()){t[k]={...c,vac:1};G.co.vac=[...new Set([...(G.co.vac||[]),c.r])];G.news.unshift(`Your ${c.r==='OC'?'offensive':'defensive'} coordinator ${snm(c)} leaves for an NFL job. Hire a replacement on the Coach tab.`)}else t[k]=hireStaff(c.r,t,c.r==='OC'?t.sch.o:t.sch.d);continue}
  const hot=c.lv>=76&&(t.rk<=20||wpc(t)>=.75)&&t.dv==='FBS';if(hot&&R()<.3&&!(t.id===G.ut&&role()===c.r)){if(t.id===G.ut&&isHC()){t[k]={...c,vac:1,lv:50,pe:c.pe,sc:c.sc};G.co.vac=[...(G.co.vac||[]),c.r];G.news.unshift(`Your ${c.r==='OC'?'offensive':'defensive'} coordinator ${snm(c)} was hired away as a head coach. Hire a replacement on the Coach tab.`)}else t[k]=hireStaff(c.r,t,c.r==='OC'?t.sch.o:t.sch.d)}}
}
 if(G.fin&&isHC()){const u=UT(),sal=(u.so&&!u.so.vac?u.so.sal:0)+(u.sd&&!u.sd.vac?u.sd.sal:0);ledger('Coordinator salaries',-sal)}}
function fillVacancies(){const u=UT();for(const r of (G.co.vac||[])){const k=r==='OC'?'so':'sd',c=(G.cpool||[]).filter(x=>x.r===r).sort((a,b)=>b.lv-a.lv)[0]||mkStaff(r,u);u[k]={...c,yrs:0};G.news.unshift(`Your AD filled the ${r} job with ${snm(c)}.`)}G.co.vac=[]}

/* ---------- contracts ---------- */
const hcSal=t=>{const T=tier(t);return Math.round(T==='P4'?2500+t.pr*80:T==='G6'?500+t.pr*15:120+t.pr*4)};
function newContract(t,r){G.co.ct=r==='HC'?{sal:hcSal(t),yrs:5}:{sal:Math.round(coordSal(t,Math.min(92,62+G.co.lvl))*1.05),yrs:3}}
function contractYear(E){const c=G.co.ct;if(!c)return null;G.co.earn=(G.co.earn||0)+c.sal;c.yrs--;let ext=null,note='';
 if(c.yrs<=2&&E.sc>=1)ext={sal:Math.round(c.sal*(1.15+Math.min(.3,E.sc*.05))),yrs:5};
 if(c.yrs<=0&&!ext){if(E.sc<-.5)note='expired';else{c.yrs=2;note='renewed'}}return{ext,note}}
/* ---------- roster NIL pay ---------- */
const PMULT={QB:2.2,EDGE:1.3,WR:1.2,OL:1.1,CB:1.1,DL:1.1,RB:1,S:.9,LB:.9,TE:.8,K:.3,P:.3};
const mval=(p,t)=>p.o<60?0:Math.round(nilInf()*(isPer(p,'Mercenary')?1.25:isPer(p,'Loyal')?.85:1)*(p.o-58)**2*({P4:1.1,G6:.2,FCS:.02})[tier(t)]*(PMULT[p.p]||1)*((p.aw||[]).some(a=>a.startsWith(G.yr+' ')||a.startsWith((G.yr-1)+' '))?1.3:1));
const payroll=t=>t.ro.filter(p=>!p.lv).reduce((s,p)=>s+(p.nil||0),0);
function payPlayer(i){const u=UT(),p=u.ro.find(x=>x.i===+i);if(!p||!isHC())return;p.nil=mval(p,u)}
function autoPay(){const u=UT();if(!isHC()||!G.fin)return;let room=G.fin.nil*.7-payroll(u);for(const p of u.ro.filter(x=>!x.lv).sort((a,b)=>mval(b,u)-mval(a,u))){const v=mval(p,u),add=v-(p.nil||0);if(add<=0)continue;if(add>room)break;p.nil=v;room-=add}}
function seedNil(t){for(const p of t.ro){const v=mval(p,t);p.nil=v?Math.round(v*(.4+R()*.4)):0}}


/* ---------- injuries ---------- */
const INJT=['ankle sprain','hamstring','knee sprain','concussion','shoulder','high ankle sprain','hand','foot','back','torn ACL','broken leg','torn labrum'];
function rollInj(){const x=R();if(x<.45)return[1,rint(0,3)];if(x<.73)return[rint(2,3),rint(0,7)];if(x<.88)return[rint(4,6),rint(4,8)];return[99,rint(9,11)]}
function injuries(t,gs){const L=t.lu||{},st=new Set(Object.values(L)),out=[];
 for(const p of t.ro){if(p.inj||p.lv)continue;const sp=gs.ps&&gs.ps[p.i];const on=st.has(p.i),rot=!on&&sp;if(!on&&!rot)continue;
  const base=p.p==='K'||p.p==='P'?.002:p.p==='QB'?.02:p.p==='OL'?.024:.028;if(R()>=(on?base:base*.45))continue;
  const [w,k]=rollInj();p.inj=w;p.injw=G.wk;p.injt=INJT[k];t._dirty=1;if(w===99&&((p.s&&p.s.gp)||0)<=4)p.mh=1;out.push(p)}
 if(t.id===G.ut)for(const p of out)if(st.has(p.i))G.news.unshift(`Injury: ${p.p} ${pnm(p)} (${p.injt}) is ${p.inj===99?'out for the season'+(p.mh?'. He should get a medical hardship year':''):'out '+p.inj+' week'+(p.inj>1?'s':'')}.`)}
function heal(){for(const t of G.teams)for(const p of t.ro)if(p.inj&&p.injw!==G.wk&&p.inj<99){p.inj--;t._dirty=1;if(!p.inj){p.injt=null;if(t.id===G.ut&&st0(t,p))G.news.unshift(`${p.p} ${pnm(p)} is back from injury.`)}}}
const st0=(t,p)=>p.o>=(t.r?t.r.ovr-6:0);
const injList=t=>t.ro.filter(p=>p.inj&&!p.lv).sort((a,b)=>b.o-a.o);

/* ---------- Heisman watch and award races ---------- */
const HZ=([p,t])=>offSc(p)*(.6+wpc(t)*.6)*(t.rk<=10?1.15:1)*(tier(t)==='P4'?1.1:.88);
function heisWatch(n=5,dv='FBS'){const P=[];for(const t of G.teams)if(t.dv===dv)for(const p of t.ro)if(p.s&&p.s.gp&&['QB','RB','WR','TE'].includes(p.p))P.push([p,t]);
 const L=P.map(x=>[x,dv==='FBS'?HZ(x):offSc(x[0])*(.6+wpc(x[1])*.6)*(x[1].rk<=10?1.15:1)]).sort((a,b)=>b[1]-a[1]).slice(0,12);if(!L.length)return[];const k=Math.max(8,L[0][1]*.08),ex=L.map(x=>Math.exp((x[1]-L[0][1])/k)),T=ex.reduce((a,b)=>a+b,0);
 return L.slice(0,n).map((x,i)=>({p:x[0][0],t:x[0][1],od:ex[i]/T}))}
const AWD=[['Davey O\'Brien Award','QB',['QB'],offSc],['Doak Walker Award','RB',['RB'],offSc],['Biletnikoff Award','WR',['WR'],offSc],['John Mackey Award','TE',['TE'],offSc],['Bronko Nagurski Trophy','Defense',['DL','EDGE','LB','CB','S'],defSc],['Butkus Award','LB',['LB'],defSc],['Jim Thorpe Award','DB',['CB','S'],defSc],['Lou Groza Award','K',['K'],posSc],['Ray Guy Award','P',['P'],posSc]];
function awardRaces(){const P=[];for(const t of G.teams)if(t.dv==='FBS')for(const p of t.ro)if(p.s&&p.s.gp)P.push([p,t]);
 return AWD.map(([a,l,pos,f])=>[a,P.filter(([p])=>pos.includes(p.p)).sort((x,y)=>f(y[0],y[1])-f(x[0],x[1])).slice(0,3)])}
function heisNews(){if(G.wk<4||G.wk>12)return;const h=heisWatch(2);if(!h.length)return;const top=h[0].p.i;if(G.hzl!==top){G.hzl=top;G.news.unshift(`Heisman watch: ${pnm(h[0].p)}, ${h[0].p.p}, ${h[0].t.nm}, is the new front-runner (${lineOf(h[0].p)}).`)}}

/* ---------- jersey numbers, captains, milestones, hall of fame ---------- */
const NOR={QB:[[1,19]],RB:[[1,39]],WR:[[1,19],[80,89]],TE:[[80,89],[40,49]],OL:[[50,79]],DL:[[90,99],[50,59]],EDGE:[[90,99],[40,59]],LB:[[1,59]],CB:[[1,39]],S:[[1,49]],K:[[1,49],[90,99]],P:[[1,49],[90,99]]};
function ensureNo(t){const ret=new Set((t.ret||[]).map(x=>x.no)),cnt={};for(const p of t.ro)if(p.no)cnt[p.no]=(cnt[p.no]||0)+1;
 for(const p of t.ro){if(p.no&&!ret.has(p.no))continue;const rg=NOR[p.p]||[[1,99]];let best=null;for(let k=0;k<12;k++){const [a,b]=pick(rg),n=rint(a,b);if(ret.has(n))continue;if(!best||(cnt[n]||0)<(cnt[best]||0))best=n;if(!cnt[n])break}p.no=best||rint(1,99);cnt[p.no]=(cnt[p.no]||0)+1}}
function pickCaptains(t){const L=t.lu||lineup(t),ids=new Set(Object.values(L)),c=[];for(const side of ['o','d']){const keys=Object.keys(L).filter(k=>k[0]===side);keys.map(k=>PP(L[k])).filter(Boolean).sort((a,b)=>(b.o+b.y*5+(b.tf?-4:0)+(isPer(b,'Leader')?8:0)-(isPer(b,'Diva')?6:0))-(a.o+a.y*5+(a.tf?-4:0)+(isPer(a,'Leader')?8:0)-(isPer(a,'Diva')?6:0))).slice(0,2).forEach(p=>c.push(p.i))}
 t.cap=c;for(const id of c){const p=PP(id);if(p){p.cpt=(p.cpt||0)+1}}}
const capBonus=t=>{const C=(t.cap||[]).map(PP).filter(Boolean),L=new Set(Object.values(t.lu||{}));let s=C.reduce((s,p)=>s+(p.y>=4?.012:p.y>=3?.006:0)+(isPer(p,'Leader')?.01:0),0);let ld=0,dv=0,tf=0;for(const id of L){const p=PP(id);if(!p)continue;if(isPer(p,'Leader'))ld++;if(isPer(p,'Diva'))dv++;if(isPer(p,'Team-first'))tf++}return s+Math.min(.04,ld*.006)+Math.min(.03,tf*.003)-Math.min(.05,dv*.012)};
const MST={py:[3000,4000,5000],ry:[1000,1500,2000],rcy:[1000,1500],sk:[10,15],dint:[6,9],ptd:[30,40],rtd:[15,20],tk:[120,150]};
const MSL={py:'passing yards',ry:'rushing yards',rcy:'receiving yards',sk:'sacks',dint:'interceptions',ptd:'touchdown passes',rtd:'rushing touchdowns',tk:'tackles'};
function logMs(t,txt){t.ms=t.ms||[];t.ms.unshift({y:G.yr,w:G.wk,t:txt});t.ms=t.ms.slice(0,40)}
function gameRecords(t,gs){t.rb=t.rb||{s:{},c:{},g:{}};t.rb.g=t.rb.g||{};const o=TM(t.id===gs.h?gs.a:gs.h);
 for(const id in gs.ps||{}){if(PTM.get(+id)!==t.id)continue;const p=PP(+id),g=gs.ps[id];if(!p)continue;for(const k in RBK){const v=g[k]||0,cur=t.rb.g[k];if(v>=(k==='sk'||k==='dint'||k==='fgm'?3:k==='tk'?14:k.endsWith('td')?4:k==='py'?380:200)&&(!cur||v>cur.v)){const had=!!cur;t.rb.g[k]={v,n:pnm(p),y:G.yr,o:o.ab};if(had){const txt=`${pnm(p)} sets a school single-game record with ${v} ${RBK[k].toLowerCase()} vs ${o.nm}.`;logMs(t,txt);if(t.id===G.ut)G.news.unshift('Record: '+txt)}}}}}
function milestones(t){if(!t.rb)t.rb={s:{},c:{},g:{}};for(const p of t.ro){const s=p.s;if(!s)continue;p.ms=p.ms||{};
 for(const k in MST){const v=s[k]||0;for(const th of MST[k]){const key=k+th+'_'+G.yr;if(v>=th&&!p.ms[key]){p.ms[key]=1;const txt=`${pnm(p)} tops ${th.toLocaleString()} ${MSL[k]} this season.`;logMs(t,txt);if(t.id===G.ut)G.news.unshift('Milestone: '+txt)}}}
 for(const k in RBK){const v=s[k]||0,r=t.rb.s[k],key='sr'+k+G.yr;if(r&&v>r.v&&!p.ms[key]&&r.v>0){p.ms[key]=1;const txt=`${pnm(p)} breaks the school single-season ${RBK[k].toLowerCase()} record (${r.v}, ${esc0(r.n)} in ${r.y}).`;logMs(t,txt);if(t.id===G.ut)G.news.unshift('Record: '+txt)}
  const c=(p.ct&&p.ct[k]||0)+v,cr=t.rb.c[k],ck='cr'+k;if(cr&&c>cr.v&&!p.ms[ck]&&cr.v>0&&cr.n!==pnm(p)){p.ms[ck]=1;const txt=`${pnm(p)} becomes the school's career leader in ${RBK[k].toLowerCase()} (passing ${esc0(cr.n)}'s ${cr.v}).`;logMs(t,txt);if(t.id===G.ut)G.news.unshift('Record: '+txt)}}}}
const esc0=x=>String(x);
function hallOfFame(t){t.hof=t.hof||[];t.ret=t.ret||[];for(const p of t.ro){if(!p.lv)continue;const aw=p.aw||[];if(!aw.length&&!(p.dr&&p.dr.rd===1))continue;
 const he=aw.filter(a=>a.includes('Heisman')).length,aa=aw.filter(a=>a.endsWith('All-American')).length,cpy=aw.filter(a=>/(Offensive|Defensive) Player of the Year/.test(a)).length,nat=aw.filter(a=>!a.includes('All-')&&!a.includes('Heisman')&&!/(Offensive|Defensive) Player of the Year/.test(a)).length,ac=aw.filter(a=>a.includes('All-')&&!a.endsWith('All-American')).length;
 const recs=Object.values((t.rb&&t.rb.c)||{}).filter(r=>r.n===pnm(p)).length,sc=he*12+nat*5+aa*4+ac*.8+cpy*2+(G.hall.length>=5?recs*1.5:0)+(p.dr&&p.dr.rd===1?2:0)+(p.cpt||0)*.5;if(sc<8)continue;
 const why=[he?'Heisman Trophy':'',nat?nat+' national award'+(nat>1?'s':''):'',aa?aa+'× All-American':'',recs?recs+' school record'+(recs>1?'s':''):'',p.dr&&p.dr.rd===1?'1st-round pick':''].filter(Boolean).join(', ');
 t.hof.unshift({n:pnm(p),p:p.p,no:p.no,y:G.yr,fy:G.yr-p.y+1,why});const txt=`${pnm(p)} (${p.p}, #${p.no||'?'}) enters the ${t.nm} Hall of Fame: ${why}.`;logMs(t,txt);if(t.id===G.ut)G.news.unshift(txt);
 if((he||aa>=2)&&p.no&&!t.ret.some(x=>x.no===p.no)){t.ret.unshift({no:p.no,n:pnm(p),p:p.p,y:G.yr});const tx2=`${t.nm} retires No. ${p.no} for ${pnm(p)}.`;logMs(t,tx2);if(t.id===G.ut)G.news.unshift(tx2)}}}

/* ---------- visit weekends ---------- */
function aiVisits(H,g){const won=winner(g)===H.id,o=TM(g.a),mar=Math.abs(g.hs-g.as);let m=won?1+(o.rk<=25&&o.dv===H.dv?.35:0)+(g.rv!=null?.3:0)+(mar>=21?.15:0):(mar<=7?.6:.4);m*=.8+.4*gv(H,'stad');
 let n=0;H._vw=G.wk;H._vn=0;const vmx=Math.min(VMAX,Math.floor((aiBudget(H)-30)/20));_LW++;for(const id of H.tg.map(id=>[id,RC(id)?callPri(H,RC(id)):-1e9]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])){if(n>=vmx)break;const r=RC(id);if(!r||r.c!=null||(r.av||(r.av=[])).includes(H.id))continue;r.av.push(H.id);addInt(r,H,(rint(6,10)+rint(18,26)*m));n++;H._vn++}}
const visitWeek=()=>{if(G.ph==='off'||G.wk>12)return null;const i=ugIdx();if(i<0)return null;const g=G.sch[G.wk][i];return g.h===G.ut&&!g.n&&!g.done?g:null};
const visitsThisWeek=()=>G.rec.filter(r=>r.vis===G.wk&&!r.vr&&r.c==null).length,VMAX=8;
function resolveVisits(g){const u=UT(),V=G.rec.filter(r=>r.vis===G.wk&&!r.vr);if(!V.length)return;const won=winner(g)===G.ut,o=TM(g.a),mar=Math.abs(g.hs-g.as),sm=1+.1*sk('smooth'),stad=gv(u,'stad');
 let m=won?1+(o.rk<=25&&o.dv===u.dv?.35:0)+(g.rv!=null?.3:0)+(mar>=21?.15:0):(mar<=7?.6:.4);m*=.8+.4*stad;let n=0;
 for(const r of V){r.vr=1;if(r.c!=null)continue;addInt(r,u,rint(18,26)*sm*m);n++}
 G.news.unshift(`Visit weekend: ${n} recruit${n===1?'':'s'} saw ${won?'the win':'the loss'} vs ${o.nm}${won&&g.rv!=null?' in a rivalry game':''}. ${m>=1.3?'They left buzzing.':m>=.9?'It went well.':'The trip fell flat.'}`)}


/* ---------- AI program finances: same revenue, costs and choices as the player ---------- */
const scaleF=t=>finM(t);
const upCostT=(t,k)=>Math.round(FIN[tier(t)].up*(k==='fac'?2:1)*(finOf(t).lv[k]+1));
function aiFinClose(t){const f=t.fin,T=FIN[tier(t)],fm=finM(t),base=Math.round(fbShare(t)*revOf(t)*1000*(1+.04*skC(t,'fundraiser'))),op=base+(6*T.gate+T.def)*Math.sqrt(fm);
 ledgerT(t,"Football's share of athletic revenue",base);ledgerT(t,'Football operating costs',-Math.round(op));if(f.inv)ledgerT(t,'Facility & stadium upkeep',-Math.round(f.inv*.05));f.inv=Math.round(f.inv*.97);if(f.cash<0&&tier(t)!=='P4')ledgerT(t,'University support',Math.min(-f.cash,Math.round(revOf(t)*1000*fbShare(t)*.15)));
 f.last={led:f.led.slice(),cash:f.cash,y:G.yr};f.led=[];f.crisis=f.cash<-T.up*.5?1:0;if(f.cash<-2*T.up){const k=pick(['stad','brand'].filter(k=>f.lv[k]>0));if(k)f.lv[k]--}
 // spending decisions: keep a reserve, then upgrade what lags most, then feed NIL (more for Mercenary programs)
 const reserve=T.up*1.5;for(let n=0;n<2;n++){const opts=['fac','stad','brand'].filter(k=>f.lv[k]<upMax(k)).map(k=>[k,upCostT(t,k)]).filter(([,c])=>f.cash-c>=reserve);if(!opts.length)break;
  const want=k=>k==='fac'?(clamp(.15+t.pr/150+tierB(t),.05,.95)+.1-FACV[f.lv.fac])*3:k==='stad'?.35-.07*f.lv.stad:(t.phil==='merc'?.4:.25)-.07*f.lv.brand;opts.sort((a,b)=>want(b[0])-want(a[0]));const [k,c]=opts[0];if(want(k)<=0)break;f.cash-=c;f.lv[k]++;f.inv+=c}
 const share=t.phil==='merc'?.6:t.phil==='bro'?.25:.4;if(f.cash>reserve){const mv=Math.round((f.cash-reserve)*share);f.cash-=mv;f.nil+=mv}}
function aiFinStart(t){const f=t.fin,T=FIN[tier(t)],add=nilAddT(t);f.nil=Math.min(Math.max(0,f.nil),add*.5)+add;let room=f.nil*.7-payroll(t);
 for(const p of t.ro.filter(x=>!x.lv).sort((a,b)=>mval(b,t)-mval(a,t))){const v=mval(p,t),ad=v-(p.nil||0);if(ad<=0)continue;if(ad>room)break;p.nil=v;room-=ad}
 const pr=payroll(t);f.nil-=pr;f.pay=pr}
function nilRefund(r,tid){if(!r.nilA)return;for(const k in r.nilA){if(+k===tid)continue;const T=TM(+k),f=finOf(T);if(f)f.nil+=r.nilA[k]}const keep=r.nilA[tid]||0;r.nilA=null;return keep}

/* ---------- player personalities ---------- */
const PER=['Leader','Loyal','Team-first','Competitor','Diva','Mercenary','Draft-focused','Steady'];
const PERD2=['Vocal leader: lifts chemistry and makes a great captain','Loyal: rarely transfers and is easier to keep from leaving early','Team-first: helps chemistry and accepts position changes without a fuss','Competitor: develops a little faster','Diva: wants the spotlight; unhappy and likelier to transfer if he is not starting','Mercenary: follows the money; asks for more NIL and leaves if underpaid','Draft-focused: eyes the NFL; likelier to leave early and hard to talk out of it','Steady: no strong pull either way; an average teammate on every count'];
const PERW=[.08,.12,.13,.12,.07,.1,.1,.28];
function perOf(p){if(p.per==null){const rn=srng(((p.i||p.id||1)+7)*40503);let x=rn(),k=0;for(;k<PERW.length-1;k++){x-=PERW[k];if(x<=0)break}p.per=k}return p.per}
const isPer=(p,n)=>PER[perOf(p)]===n;
/* ---------- promises ---------- */
function promiseCheck(){for(const t of G.teams)for(const p of t.ro){const pr=p.prom;if(!pr||pr.y!==G.yr)continue;const share=(p.gs||0)/Math.max(1,t.gp);
  if(share>=.5){p.prom=null;if(t.id===G.ut)G.news.unshift(`Promise kept: ${pnm(p)} started ${p.gs} games, just as you said.`);continue}
  p.prom=null;p.brk=G.yr;t.chem=clamp((t.chem==null?.55:t.chem)-.04,0,1);if(t.id===G.ut){G.co.trust=clamp((G.co.trust==null?1:G.co.trust)-.15,.3,1);G.news.unshift(`Broken promise: ${pnm(p)} was promised a starting job and started only ${p.gs||0} games. Team chemistry and your credibility took a hit.`)}}}
const trust=()=>G.co.trust==null?1:G.co.trust;
function retChance(p,t,kind){let c=.28+(isPer(p,'Loyal')?.3:0)+(isPer(p,'Team-first')?.15:0)+(isPer(p,'Leader')?.08:0)-(isPer(p,'Draft-focused')?.25:0)-(isPer(p,'Mercenary')&&kind!=='nil'?.15:0)+(t.phil==='bro'?.05:0)-(p.o>=88?.3:p.o>=84?.12:0)+(kind==='nil'?.18:kind==='start'?.1:0);return clamp(c*trust(),.03,.9)}
function convince(i,kind){const u=UT(),p=u.ro.find(x=>x.i===+i);if(!p||p.lv!==2||p.ask||!isHC()||G.ph!=='off')return;if(openSlots(u)<=0){G.news.unshift(`No roster spot left to bring ${pnm(p)} back.`);return}
 const cost=kind==='nil'?Math.round(mval(p,u)*1.25):0;if(kind==='nil'&&G.fin.nil<cost)return;p.ask=kind;
 if(R()<retChance(p,u,kind)){p.lv=0;if(kind==='nil')p.nil=cost;if(kind==='start')p.prom={k:'start',y:G.yr+1};G.news.unshift(`${pnm(p)} is coming back for another season${kind==='nil'?` (NIL deal ${money(cost)})`:kind==='start'?' after your promise of a starting job':''}!`)}
 else G.news.unshift(`${pnm(p)} is staying in the NFL Draft.`)}
function promiseStart(i){const u=UT(),p=u.ro.find(x=>x.i===+i);if(!p||p.prom||!isHC()||G.ph==='off')return;p.prom={k:'start',y:G.yr+1};p.keep=1;G.news.unshift(`You promised ${pnm(p)} a starting job next season. Keep it, or he and the locker room will remember.`)}
/* ---------- position changes ---------- */
const canMove=()=>G.ph==='off'||(G.wk===1&&UT().gp===0);
function movePos(p,pos,t){if(p.p===pos)return;const o0=p.o,ap=avec(p);p.p=pos;p.m=bestMold({...p,a:aenc(ap),ao:p.o,ap:p.p},pos);p.a=aenc(ap);p.o=clamp(ovrAt(ap,pos),20,99);p.ao=p.o;p.ap=pos;p.pt=clamp(p.pt+(p.o-o0),p.o,99);
 if(!isPer(p,'Team-first'))p.pc=G.ph==='off'?G.yr+1:G.yr;if(isPer(p,'Diva'))t.chem=clamp((t.chem==null?.55:t.chem)-.02,0,1);p.mv=(p.mv||0)+1;t.dc=null;buildPidx()}
function userMove(i,pos){const u=UT(),p=u.ro.find(x=>x.i===+i);if(!p||!isHC()||!canMove()||!POS[pos])return;const o0=p.o,from=p.p;movePos(p,pos,u);rate(u);G.news.unshift(`${pnm(p)} moves from ${from} to ${pos} (${o0} → ${p.o} OVR, ${mold(p)}).${p.pc?' He will need a season to adjust (−2).':''}`)}
function aiMoves(t){const cnt={};for(const p of t.ro)if(!p.lv)cnt[p.p]=(cnt[p.p]||0)+1;const sm=startMin(t);let n=0;
 for(const pos of POSL){if(n>=3)break;if(pos==='K'||pos==='P'||pos==='QB')continue;const need=(cnt[pos]||0)<POS[pos][0]||sm[pos]<(t.r?t.r.ovr-8:60);if(!need)continue;
  let best=null,bv=0;for(const p of t.ro){if(p.lv||p.p===pos||p.p==='QB'||p.p==='K'||p.p==='P'||(cnt[p.p]||0)<=POS[p.p][0])continue;if(p.o>=sm[p.p]-1)continue;const v=projAt(p,pos);if(v>=sm[pos]-1&&v-p.o>bv-3&&v>bv){bv=v;best=p}}
  if(best){cnt[best.p]--;cnt[pos]=(cnt[pos]||0)+1;movePos(best,pos,t);n++}}}
/* ---------- awards, draft and history ---------- */
const BOWLS=['Citrus Bowl','Gator Bowl','Holiday Bowl','Alamo Bowl','Texas Bowl','Music City Bowl','Sun Bowl','Liberty Bowl','Las Vegas Bowl','Pinstripe Bowl','Military Bowl','Independence Bowl','Armed Forces Bowl','Birmingham Bowl','Gasparilla Bowl','First Responder Bowl','Fenway Bowl','New Mexico Bowl','LA Bowl',"Hawai'i Bowl",'Boca Raton Bowl','Camellia Bowl','Cure Bowl','Frisco Bowl','Myrtle Beach Bowl','Famous Idaho Potato Bowl','Bahamas Bowl','Arizona Bowl','Salute to Veterans Bowl','Tangerine Bowl','Bluebonnet Bowl','Aloha Bowl','Copper Bowl','Silicon Valley Bowl','Motor City Bowl'];
const CFPQ=['Rose Bowl','Sugar Bowl','Orange Bowl','Cotton Bowl'],CFPS=['Peach Bowl','Fiesta Bowl'];
const SK=['py','ptd','pi','cmp','att','car','ry','rtd','rec','rcy','rctd','tk','sk','dint','fgm','fga','pun','puy','gp'];
function lineOf(p){const s=p.s||{};if(p.p==='QB')return`${s.cmp||0}/${s.att||0}, ${s.py||0} yds, ${s.ptd||0} TD, ${s.pi||0} INT${s.ry>200?`, ${s.ry} rush`:''}`;if(p.p==='RB')return`${s.ry||0} rush yds, ${s.rtd||0} TD${s.rcy?`, ${s.rcy} rec yds`:''}`;if(p.p==='WR'||p.p==='TE')return`${s.rec||0} rec, ${s.rcy||0} yds, ${s.rctd||0} TD`;if(p.p==='K')return`${s.fgm||0}/${s.fga||0} FG`;if(p.p==='P')return`${s.pun?(s.puy/s.pun).toFixed(1):0} avg`;if(p.p==='OL')return`${s.gp||0} games, OVR ${p.o}`;return`${s.tk||0} tkl, ${s.sk||0} sk, ${s.dint||0} INT`}
const wpc=t=>t.w/Math.max(1,t.w+t.l);
function offSc(p){const s=p.s||{};return p.p==='QB'?(s.py||0)/22+(s.ptd||0)*4-(s.pi||0)*3+(s.ry||0)/10+(s.rtd||0)*5:p.p==='RB'?(s.ry||0)/9+(s.rtd||0)*5+(s.rcy||0)/15:(p.p==='WR'||p.p==='TE')?(s.rcy||0)/9+(s.rctd||0)*5:0}
function defSc(p){const s=p.s||{};return(s.tk||0)+(s.sk||0)*5+(s.dint||0)*7+p.o/4}
function posSc(p,t){if(p.p==='OL')return p.o*2+wpc(t)*20+(p.s&&p.s.gp||0);if(p.p==='K'){const s=p.s||{};return(s.fgm||0)*3+((s.fgm||0)/Math.max(1,s.fga||0))*30}if(p.p==='P'){const s=p.s||{};return s.pun>=15?s.puy/s.pun:0}return['QB','RB','WR','TE'].includes(p.p)?offSc(p):defSc(p)}
const AAS=[['QB',1],['RB',2],['WR',3],['TE',1],['OL',5],['DL',2],['EDGE',2],['LB',3],['CB',2],['S',2],['K',1],['P',1]];
function pickTeam(P){const out=[];for(const [pos,n] of AAS)P.filter(([p])=>p.p===pos).sort((a,b)=>posSc(b[0],b[1])-posSc(a[0],a[1])).slice(0,n).forEach(x=>out.push(x));return out}
function giveAward(p,t,a,y){p.aw=p.aw||[];p.aw.push(y+' '+a);t.aws=t.aws||[];t.aws.unshift({y,a,n:pnm(p),p:p.p})}
function seasonAwards(){const y=G.yr,A={y,list:[],aa:[],ac:{}},P={FBS:[],FCS:[]};for(const t of G.teams)for(const p of t.ro)if(p.s&&p.s.gp)P[t.dv].push([p,t]);
 const best=(L,f)=>L.slice().sort((a,b)=>f(b)-f(a))[0],rec=(a,[p,t])=>{if(!p)return;giveAward(p,t,a,y);A.list.push({a,n:pnm(p),p:p.p,t:t.id,ln:lineOf(p)})};
 const F=P.FBS,hz=HZ;
 const fin=F.filter(x=>['QB','RB','WR','TE'].includes(x[0].p)).sort((a,b)=>hz(b)-hz(a)).slice(0,4);
 if(fin[0]){rec('Heisman Trophy',fin[0]);A.heis={n:pnm(fin[0][0]),p:fin[0][0].p,t:fin[0][1].id,ln:lineOf(fin[0][0])};A.fin=fin.slice(1).map(([p,t])=>({n:pnm(p),p:p.p,t:t.id,ln:lineOf(p)}))}
 const by=(L,pos,f)=>best(L.filter(([p])=>pos.includes(p.p)),x=>f(x[0],x[1]));
 [['Davey O\'Brien Award',['QB'],offSc],['Doak Walker Award',['RB'],offSc],['Biletnikoff Award',['WR'],offSc],['John Mackey Award',['TE'],offSc],['Outland Trophy',['OL','DL'],(p,t)=>p.o*2+wpc(t)*20+(p.s.sk||0)*2],['Bronko Nagurski Trophy',['DL','EDGE','LB','CB','S'],defSc],['Butkus Award',['LB'],defSc],['Jim Thorpe Award',['CB','S'],defSc],['Lou Groza Award',['K'],posSc],['Ray Guy Award',['P'],posSc]].forEach(([a,pos,f])=>rec(a,by(F,pos,f)));
 rec('Freshman of the Year',best(F.filter(([p])=>p.y===1&&p.p!=='K'&&p.p!=='P'),x=>Math.max(offSc(x[0]),defSc(x[0])*1.5)));
 const C=P.FCS;rec('Walter Payton Award',best(C.filter(([p])=>['QB','RB','WR','TE'].includes(p.p)),x=>offSc(x[0])*(.6+wpc(x[1])*.6)));rec('Buck Buchanan Award',best(C.filter(([p])=>['DL','EDGE','LB','CB','S'].includes(p.p)),x=>defSc(x[0])));rec('Jerry Rice Award',best(C.filter(([p])=>p.y===1&&p.p!=='K'&&p.p!=='P'),x=>Math.max(offSc(x[0]),defSc(x[0])*1.5)));
 for(const dv of ['FBS','FCS']){const coy=G.teams.filter(t=>t.dv===dv).sort((a,b)=>((wpc(b)-expW(b)/12)+(G.natl[dv]===b.id?.2:0))-((wpc(a)-expW(a)/12)+(G.natl[dv]===a.id?.2:0)))[0];A[dv+'coy']=coy.id;if(coy.id===G.ut){G.co.coy=(G.co.coy||0)+1;G.news.unshift(`You're the ${dv} Coach of the Year!`);gainXP(500)}}
 pickTeam(F).forEach(([p,t])=>{giveAward(p,t,'All-American',y);A.aa.push({n:pnm(p),p:p.p,t:t.id,ln:lineOf(p)})});
 for(const c of LEAGUES){const L=[...F,...C].filter(([p,t])=>t.cf===c);const tm=pickTeam(L);tm.forEach(([p,t])=>giveAward(p,t,'All-'+c,y));if(c===UT().cf)A.ac[c]=tm.map(([p,t])=>({n:pnm(p),p:p.p,t:t.id,ln:lineOf(p)}))}
 A.aaF=[];pickTeam(C).forEach(([p,t])=>{giveAward(p,t,'FCS All-American',y);A.aaF.push({n:pnm(p),p:p.p,t:t.id,ln:lineOf(p)})});
 {const hb=C.filter(([p,t])=>t.cf==='MEAC'||t.cf==='SWAC');rec('Black College Football Player of the Year',best(hb.filter(([p])=>p.p!=='K'&&p.p!=='P'),x=>Math.max(offSc(x[0]),defSc(x[0])*1.4)*(.6+wpc(x[1])*.6)))}
 A.cp={};for(const c of LEAGUES){if(c==='Independent')continue;const L=[...F,...C].filter(([p,t])=>t.cf===c);const op=best(L.filter(([p])=>['QB','RB','WR','TE'].includes(p.p)),x=>offSc(x[0])*(.7+wpc(x[1])*.5)),dp=best(L.filter(([p])=>['DL','EDGE','LB','CB','S'].includes(p.p)),x=>defSc(x[0])*(.7+wpc(x[1])*.5));
  const o={};if(op){giveAward(op[0],op[1],c+' Offensive Player of the Year',y);o.o={n:pnm(op[0]),p:op[0].p,t:op[1].id,ln:lineOf(op[0])}}if(dp){giveAward(dp[0],dp[1],c+' Defensive Player of the Year',y);o.d={n:pnm(dp[0]),p:dp[0].p,t:dp[1].id,ln:lineOf(dp[0])}}A.cp[c]=o}
 G.aw=G.aw||{};G.aw[y]=A;if(A.heis)G.news.unshift(`Heisman Trophy: ${A.heis.n}, ${A.heis.p}, ${TM(A.heis.t).nm} (${A.heis.ln}).`);
 const mine=A.list.filter(x=>x.t===G.ut);if(mine.length)G.news.unshift(`Your award winners: ${mine.map(x=>`${x.n} (${x.a})`).join(', ')}.`);const aaN=A.aa.filter(x=>x.t===G.ut).length;if(aaN)G.news.unshift(`${aaN} of your players made the All-American team.`)}
function runDraft(){const y=G.yr,pool=[];for(const t of G.teams)for(const p of t.ro)if(p.lv===1||p.lv===2)pool.push([p,t]);
 const val=([p,t])=>p.o+((p.aw||[]).some(a=>a.startsWith(y+' Heisman'))?5:0)+((p.aw||[]).some(a=>a===y+' All-American')?3:0)+({QB:3,EDGE:2,OL:1,CB:1,K:-12,P:-12}[p.p]||0)+R()*3;
 const D=pool.filter(([p])=>p.o>=66).map(x=>[x,val(x)]).sort((a,b)=>b[1]-a[1]).slice(0,257);const fr=[],cnt={};
 D.forEach(([[p,t]],i)=>{const pk=i+1,rd=Math.min(7,Math.ceil(pk/32));p.dr={y,rd,pk};t.dp=t.dp||[];t.dp.unshift({y,n:pnm(p),p:p.p,rd,pk});cnt[t.id]=(cnt[t.id]||0)+1;if(pk<=32)fr.push({pk,n:pnm(p),p:p.p,t:t.id})});
 for(const t of G.teams)t.dr=(t.dr||0)*.75+(cnt[t.id]||0);G.draft=G.draft||{};G.draft[y]=fr;
 if(fr[0])G.news.unshift(`NFL Draft: ${TM(fr[0].t).nm} ${fr[0].p} ${fr[0].n} goes No. 1 overall.`);const n=cnt[G.ut]||0;if(n){G.news.unshift(`${n} of your players were drafted${D.find(([[p,t]])=>t.id===G.ut&&p.dr.rd===1)?', including a first-rounder':''}.`);if(archIs('dev'))gainXP(250*n)}return cnt[G.ut]||0}
const RBK={py:'Passing yards',ptd:'Passing TDs',ry:'Rushing yards',rtd:'Rushing TDs',rcy:'Receiving yards',rctd:'Receiving TDs',tk:'Tackles',sk:'Sacks',dint:'Interceptions',fgm:'Field goals'};
function recordBooks(){for(const t of G.teams){t.rb=t.rb||{s:{},c:{}};for(const p of t.ro){const s=p.s;if(!s)continue;for(const k in RBK){const v=s[k]||0;if(v&&(!t.rb.s[k]||v>t.rb.s[k].v))t.rb.s[k]={v,n:pnm(p),y:G.yr}}
  {const c={...(p.ct||{})};for(const k of SK)c[k]=(c[k]||0)+(s[k]||0);for(const k in RBK){const v=c[k]||0;if(v&&(!t.rb.c[k]||v>t.rb.c[k].v))t.rb.c[k]={v,n:pnm(p),y:G.yr}}}}
  t.th=t.th||[];t.th.unshift({y:G.yr,w:t.w,l:t.l,cw:t.cw,cl:t.cl,rk:t.rk,f:finishLabel(t),u:t.id===G.ut?role():''})}}
function archiveStats(t,me){for(const p of t.ro){const s=p.s;if(!s)continue;if(me||s.py||s.ry||s.rcy||s.tk>5||s.sk||s.dint||s.fgm||s.pun){const c=p.ct||(p.ct={});for(const k of SK)if(s[k])c[k]=(c[k]||0)+s[k]}
 const notable=me?(p.gs||0)>=3:(s.py>800||s.ry>400||s.rcy>400||s.tk>50||s.sk>5||s.dint>3||(p.aw||[]).some(a=>a.startsWith(G.yr+' ')));if(notable){p.hs=p.hs||[];p.hs.unshift({y:G.yr,t:t.ab,ln:lineOf(p),o:p.o});p.hs=p.hs.slice(0,6)}p.s=null}}


/* ---------- AI coaches: XP, levels, skill points, firing and hiring ---------- */
const PE2ARCH=['mot','tac','tac','rec','dev','def'];
const ptsThru=l=>{let p=2;for(let i=2;i<=l;i++)p+=i%5===0?2:1;return p};
const skCostA=(c,id,lv)=>lv+(SKT[id].id===c.arch?0:1);
function spendA(c,trees){let guard=0;while(c.cp>0&&guard++<40){let best=null,bc=99;for(const tid of trees){const T=TREES.find(x=>x.id===tid);if(!T)continue;for(const [id] of T.sk){const lv=(c.sk[id]||0)+1;if(lv>3)continue;const cost=skCostA(c,id,lv);if(cost<=c.cp&&cost<bc){bc=cost;best=id}}if(best)break}
  if(!best)break;c.sk[best]=(c.sk[best]||0)+1;c.cp-=bc}}
const hcTrees=c=>[c.arch,...(c.arch==='rec'?['mot','pb']:c.arch==='mot'?['tac','rec']:c.arch==='tac'?['off','def']:c.arch==='dev'?['rec','mot']:c.arch==='def'?['tac','mot']:['mot','tac']),'off','def','dev','pb','rain'];
function mkHC(t,lv){return coachMeta(mkHC0(t,lv),t)}
function mkHC0(t,lv){lv=lv??clamp(Math.round(gauss(48+t.pr*.32,5)),46,90);const pe=rint(0,5),c={n:(rint(0,FN.length-1)<<8)|rint(0,LN.length-1),lv,pe,arch:PE2ARCH[pe],lvl:clamp(Math.round((lv-46)/2.2),1,24),xp:0,cp:0,sk:{},yrs:0,w:0,l:0,sc:[]};c.cp=ptsThru(c.lvl);spendA(c,hcTrees(c));return c}
function initHC(t){if(t.hc){coachMeta(t.hc,t);coachMeta(t.so,t);coachMeta(t.sd,t);return}t.hc=mkHC(t);t.hc.pe=t.hpe??t.hc.pe;t.hc.arch=PE2ARCH[t.hc.pe];t.hc.sk={};t.hc.cp=ptsThru(t.hc.lvl);spendA(t.hc,hcTrees(t.hc));t.hc.yrs=rint(0,9);if(R()<.25){t.hc.alma=t.id;t.hc.tr=0}coachMeta(t.so,t);coachMeta(t.sd,t)}
function initCoordSk(c){if(!c||c.vac||c.sk)return;c.lvl=clamp(Math.round((c.lv-46)/2.6),1,20);c.xp=0;c.arch=c.r==='OC'?'off':'def';c.sk={};c.cp=ptsThru(c.lvl);spendA(c,[c.arch,'dev'])}
// skill tier a team's staff brings: user skills on the user's side of the ball, AI head coach and coordinators everywhere else (the better of HC and coordinator counts)
function skC(t,id){const tr=SKT[id].id,me=t.id===G.ut;let v=0;
 if(me&&SKT[id].roles.includes(role()))v=skRaw(id);
 if(!(me&&isHC())&&t.hc)v=Math.max(v,t.hc.sk[id]||0);
 const S=staffOf(t);if((tr==='off'||tr==='dev')&&S.o&&!S.o.u&&S.o.sk)v=Math.max(v,S.o.sk[id]||0);if((tr==='def'||tr==='dev')&&S.d&&!S.d.u&&S.d.sk)v=Math.max(v,S.d.sk[id]||0);return v}
function xpA(c,n){if(!c||c.vac||n<=0)return 0;c.xp=(c.xp||0)+Math.round(n);let ups=0;while(c.lvl<50&&c.xp>=xpNeed(c.lvl)){c.xp-=xpNeed(c.lvl);c.lvl++;c.cp+=c.lvl%5===0?2:1;ups++;c.lv=Math.min(92,c.lv+1)}return ups}
function aiCoachXP(){const offR={},defR={};for(const dv of ['FBS','FCS']){const D=G.teams.filter(t=>t.dv===dv&&t.gp);[...D].sort((a,b)=>b.pf/b.gp-a.pf/a.gp).forEach((t,i)=>offR[t.id]=1-i/D.length);[...D].sort((a,b)=>a.pa/a.gp-b.pa/b.gp).forEach((t,i)=>defR[t.id]=1-i/D.length)}
 for(const t of G.teams){const sc=divPct(t)-expW(t)/12,sg=commitsOf(t).reduce((a,r)=>a+15*r.st,0);
  if(!(t.id===G.ut&&isHC())&&t.hc){const c=t.hc;c.w+=t.w;c.l+=t.l;c.yrs++;c.sc=[+sc.toFixed(3),...(c.sc||[])].slice(0,4);
   const x=100*t.w+Math.max(0,150*sc*12)+(t.cc?300:0)+(t.po?300:0)+(G.natl[t.dv]===t.id?500:0)+sg+(c.arch==='tac'?80*t.w:c.arch==='rec'?60*commitsOf(t).length:c.arch==='mot'?200:0);
   if(xpA(c,x))spendA(c,hcTrees(c))}
  for(const k of ['so','sd']){const c=t[k];if(!c||c.vac)continue;if(t.id===G.ut&&role()===c.r)continue;initCoordSk(c);const rr=k==='so'?offR[t.id]:defR[t.id];if(xpA(c,300+900*(rr||0)+40*t.w))spendA(c,[c.arch,'dev'])}}}
const hcName=c=>c?FN[c.n>>8]+' '+LN[c.n&255]:'—';
const hcTop=c=>Object.entries(c.sk||{}).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([id,v])=>{const s=TREES.flatMap(T=>T.sk).find(x=>x[0]===id);return s[1]+' '+TIER[v]}).join(', ');


/* ---------- coach identities: alma maters, ambitions, coaching trees, free agents ---------- */
const CTRAIT=['Alma-mater pride','Climber','Steady'];
const CTRD=['Takes pride in building his alma mater: jumps at the chance to coach there and almost never leaves it, and his teams play with extra fire at home.','Treats every job as a stepping stone: easy to hire away and will leave after a good run for a bigger school.','A professional: weighs each job on its merits.'];
function coachMeta(c,t){if(!c||c.id)return c;G.cid=(G.cid||1)+1;c.id=G.cid;if(c.alma==null){const reg=t?REG[t.st]:null,pool=G.teams.filter(x=>!reg||R()<.35||REG[x.st]===reg);c.alma=pick(pool.length?pool:G.teams).id}if(c.tr==null){const x=R();c.tr=x<.25?0:x<.55?1:2}return c}
const almaOf=c=>c&&c.alma!=null?TM(c.alma):null;
function recordTree(mentor,disc,t){if(!mentor||!disc||(!mentor.u&&mentor.id==null))return;const k=mentor.u?'you':mentor.id;G.tree=G.tree||{};(G.tree[k]=G.tree[k]||[]).unshift({n:hcName(disc),t:t.id,y:G.yr+1,mn:mentor.u?G.co.n:hcName(mentor)});G.tree[k]=G.tree[k].slice(0,20);if(mentor.u)G.news.unshift(`Your coaching tree grows: ${hcName(disc)} becomes head coach at ${t.nm}.`)}
function faAdd(c){if(!c)return;G.fa=G.fa||[];c.fay=G.yr;delete c.taken;G.fa.push(c);if(G.fa.length>70)G.fa.splice(0,G.fa.length-70)}
function hireStaff(r,t,fit){G.fa=G.fa||[];const need=45+t.pr*.25;let best=-1,bv=-1e9;for(let i=0;i<G.fa.length;i++){const c=G.fa[i];if(c.r!==r&&!(c.r==='HC'&&R()<.3))continue;if(c.lv<need-6)continue;const v=c.lv+(c.alma===t.id?(c.tr===0?10:3):0)+R()*6;if(v>bv){bv=v;best=i}}
 if(best>=0&&R()<.55){const c=G.fa.splice(best,1)[0];c.r=r;c.yrs=0;if(!(r==='OC'?OFF:DEF)[c.sc])c.sc=fit&&(r==='OC'?OFF:DEF)[fit]?fit:pick(Object.keys(r==='OC'?OFF:DEF));c.sal=coordSal(t,c.lv);if(!c.sk||c.r!==r){delete c.sk;initCoordSk(c)}c.mentor=t.hc?{id:t.hc.id,n:t.hc.n}:null;return c}
 const c=mkStaff(r,t,fit);c.mentor=t.hc?{id:t.hc.id,n:t.hc.n}:null;return c}
function alumniCoaches(){G.alum=G.alum||[];for(const t of G.teams)for(const p of t.ro){if(p.lv!==1)continue;const good=(p.cpt||0)>=1||(p.aw||[]).length||((p.ct&&p.ct.gp)||0)>=30;if(good&&R()<(p.cpt?.2:(p.aw||[]).length?.1:.015))G.alum.push({n:p.n,p:p.p,t:t.id,y:G.yr+rint(3,7),per:perOf(p)})}
 if(G.alum.length>220)G.alum.splice(0,G.alum.length-220);const now=G.alum.filter(a=>a.y<=G.yr);G.alum=G.alum.filter(a=>a.y>G.yr);for(const a of now){const t=TM(a.t),r=['QB','RB','WR','TE','OL'].includes(a.p)?'OC':'DC',c=mkStaff(r,t,null);c.n=a.n;c.alma=t.id;c.tr=R()<.55?0:R()<.5?1:2;c.lv=clamp(Math.round(gauss(54,4)),48,64);delete c.sk;initCoordSk(c);c.fp={p:a.p,t:t.id};faAdd(c)}}
/* ---------- conference realignment ---------- */
function inviteAns(i,yes){const iv=(G.invites||[])[+i],u=UT();if(!iv)return;if(yes)payExit(u,iv.c);if(!yes&&mem(u.cf).length<=4&&u.cf!=='Independent'){G.news.unshift(`The ${u.cf} is falling apart: with only ${mem(u.cf).length} members left, staying isn't an option.`);return}G.invites.splice(+i,1);if(yes){moveConf(u,iv.c,iv.why,1);refreshLeagues();G.invites=[];G.news.unshift(`${u.nm} accepts and will play in the ${iv.c} next season.`)}else G.news.unshift(`${u.nm} declines the ${iv.c}'s invitation and stays in the ${u.cf}.`)}
const inviteCard=()=>{const L=G.invites||[];if(!L.length||!isHC()||G.ph!=='off')return'';const u=UT();return`<div class="card" style="border:2px solid var(--tc)"><h3>Conference invitation${L.length>1?'s':''}</h3>${L.map((iv,i)=>{const nt={...u,cf:iv.c,dv:DV(iv.c)},rv=revOf(u)+((G.media[iv.c]?G.media[iv.c].pps*(CONF[iv.c].g==='P4'&&CONF[u.cf].g!=='P4'?.5:1):0)-mediaOf(u))/1000+(u.dv==='FCS'&&DV(iv.c)==='FBS'?8:0);return`<div style="border-top:1px solid var(--line);padding:8px 0"><p><b>The ${esc(iv.c)}</b> invites ${esc(u.nm)} to join${iv.why?` <span class="sm mut">(${esc(iv.why)})</span>`:''}.</p><p class="sm">${CONF[iv.c].g!==CONF[u.cf].g?`Moves you from ${CONF[u.cf].g==='FCS'?'FCS':CONF[u.cf].g} to ${CONF[iv.c].g==='FCS'?'FCS':CONF[iv.c].g==='P4'?'Power 4':'Group of Six'}: athletic revenue about $${Math.round(rv)}M, a bigger revenue-share and NIL budget, and the recruiting limits of the new level.`:'Same level: new conference schedule, opponents and title race.'} Media money: ${money(mediaOf(u))} a year now, about ${money(Math.max(0,mediaOf(u)+gainYr(u,iv.c)))} in the ${esc(iv.c)}${CONF[iv.c].g==='P4'&&CONF[u.cf].g!=='P4'?' once the partial share ends':''}. Exit fee to leave the ${esc(u.cf)}: ${money(exitFee(u))}${yrsLeft(u.cf)<=1?' (its TV deal is expiring, so it\'s cheap)':` (its TV deal and grant of rights run ${yrsLeft(u.cf)+1} more years)`}; football's ${Math.round(fbShare(u)*100)}% share comes out of your budget. Current members: ${mem(iv.c).slice(0,8).map(t=>esc(t.ab)).join(', ')}${mem(iv.c).length>8?'…':''}.</p><div class="row"><button class="pri" data-a="inv" data-v="${i}:1">Accept</button><button data-a="inv" data-v="${i}:0">Decline</button></div></div>`}).join('')}</div>`};
function refreshLeagues(){const live=CONFS.filter(c=>c!=='Independent'&&G.teams.some(t=>t.cf===c));LEAGUES.length=0;LEAGUES.push(...live)}
const CAPC=c=>c==='SEC'||c==='Big Ten'?20:c==='Big 12'?(G.accGone?24:18):CONF[c].g==='P4'?18:CONF[c].g==='G6'?14:16;
const mem=c=>G.teams.filter(t=>t.cf===c);
const center=c=>{const M=mem(c);if(!M.length)return[38,-95];return[M.reduce((s,t)=>s+(STLL[t.st]||[38])[0],0)/M.length,M.reduce((s,t)=>s+(STLL[t.st]||[0,-95])[1],0)/M.length]};
const distC=(t,c)=>{const C=center(c),A=STLL[t.st]||[38,-95],r=Math.PI/180,dl=(C[0]-A[0])*r,dg=(C[1]-A[1])*r,x=Math.sin(dl/2)**2+Math.cos(A[0]*r)*Math.cos(C[0]*r)*Math.sin(dg/2)**2;return 3959*2*Math.asin(Math.sqrt(x))};
const tvVal=(t,c)=>t.pr+8*Math.log2(Math.max(5,revOf(t))/50)+3*(t.mom||0)*10+(c==='Big Ten'?28*acadOf(t)+(REG[t.st]==='West'?4:0):c==='SEC'?(['Southeast','Southwest'].includes(REG[t.st])?8:-10):0)-distC(t,c)/(c==='Big Ten'?600:250)+(t.ab==='ND'?(c==='Big Ten'?15:-20):0);
function moveConf(t,c,why,force){if(t.id===G.ut&&isHC()&&!force&&G.ph==='off'){if(c!==t.cf){t._inv=G.yr;G.invites=(G.invites||[]).filter(x=>x.c!==c);G.invites.push({c,why,y:G.yr});G.news.unshift(`Conference invitation: the ${c} wants ${t.nm} to join${why?' ('+why+')':''}. Accept or decline on the Home tab.`)}return}
 const from=t.cf,fdv=t.dv;t.cf=c;t.dv=DV(c);if(fdv==='FCS'&&t.dv==='FBS')t.revAdj=(t.revAdj||0)+8;if(CONF[c].g==='P4'&&CONF[from]?.g!=='P4'){t.sh=.5;t.shy=G.yr+3}else{t.sh=1;t.shy=null}
 G.realign=[{y:G.yr+1,t:t.id,from,to:c,why},...(G.realign||[])].slice(0,80);const big=CONF[c].g==='P4'||t.id===G.ut||c===UT().cf||from===UT().cf||fdv!==t.dv;if(big)G.news.unshift(`Realignment: ${t.nm} leaves the ${from} for the ${c}${why?' ('+why+')':''}, starting next season.`)}
const yrsLeft=c=>G.media&&G.media[c]?G.media[c].end-G.yr:5;
const exitFee=t=>{const m=G.media&&G.media[t.cf];if(!m||t.cf==='Independent')return 0;const yl=yrsLeft(t.cf);return yl<=1?Math.round(mediaOf(t)*.5):Math.round(mediaOf(t)*Math.min(3,yl)*(CONF[t.cf].g==='P4'?1:.6))};
const gainYr=(t,c)=>{const m=G.media&&G.media[c];return m?Math.round(m.pps*(CONF[c].g==='P4'&&CONF[t.cf].g!=='P4'?.75:1)-mediaOf(t)):0};
const willing=(t,c)=>gainYr(t,c)*4>exitFee(t)||mem(t.cf).length<=4;
function payExit(t,c){const fee=exitFee(t);if(!fee)return;const fb=Math.round(fee*fbShare(t));ledgerT(t,'Conference exit fee (football share)',-fb);t.revAdj=(t.revAdj||0)-(fee-fb)/3000}
function realign(){if(G.yr<2027)return;G.invites=[];
 for(const c of ['Big Ten','SEC','Big 12','ACC'])if(mem(c).length&&yrsLeft(c)===2&&mem(c).length<CAPC(c))G.news.unshift(`Expansion talk: with its TV deal up after ${G.media[c].end+1}, the ${c} is weighing new members to raise its next contract.`);let moves=0;const P4=['SEC','Big Ten','Big 12','ACC'].filter(c=>mem(c).length);
 // 1. Big Ten and SEC raids
 for(const c of ['Big Ten','SEC','Big 12']){const yl=yrsLeft(c),p=(c==='Big 12'?.02:.03)+(yl<=2?.32:yl<=3?.12:0);if(!mem(c).length||mem(c).length>=CAPC(c)||R()>p||moves>=4)continue;const M=mem(c),med=M.map(t=>tvVal(t,c)).sort((a,b)=>a-b)[M.length>>1];
  const C=G.teams.filter(t=>t._inv!==G.yr&&t.cf!==c&&(c==='Big 12'?(CONF[t.cf].g==='G6'||t.cf==='ACC'):(['Big 12','ACC'].includes(t.cf)||t.cf==='Independent'&&t.dv==='FBS'))&&tvVal(t,c)>=med-(c==='Big 12'?4:10)&&willing(t,c)).sort((a,b)=>tvVal(b,c)-tvVal(a,c));
  for(const t of C.slice(0,Math.min(2,CAPC(c)-M.length))){payExit(t,c);moveConf(t,c,`the ${c} expands ahead of its next TV deal`);moves++}if(C.length&&G.media[c]){G.media[c].end=Math.min(G.media[c].end,G.yr+1)}}
 // 2. ACC breakup when it is gutted or a media deal collapses
 const acc=mem('ACC');if(acc.length&&(acc.length<=12||(yrsLeft('ACC')<=1&&R()<.5))){G.accGone=1;G.news.unshift(acc.length<=12?'The ACC breaks apart after losing too many members: the rest scatter to the SEC, Big Ten and Big 12.':'The ACC\'s TV deal and grant of rights expire, and its members scatter to the SEC, Big Ten and Big 12.');
  for(const t of acc.sort((a,b)=>b.pr-a.pr)){const se=['Southeast'].includes(REG[t.st]),opts=(se?['SEC','Big Ten','Big 12','American']:['Big Ten','SEC','Big 12','American']).filter(c=>mem(c).length<CAPC(c)&&(c==='American'||CONF[c].g!=='P4'||tvVal(t,c)>40));moveConf(t,opts[0]||LEAGUES.filter(c=>CONF[c].g==='G6'&&mem(c).length<CAPC(c)).sort((a,b)=>distC(t,a)-distC(t,b))[0]||'American','ACC dissolves');moves++}}
 // 3. Power conferences backfill to a sustainable size
 for(const c of ['Big 12','ACC'].filter(c=>mem(c).length)){let k=0;while(mem(c).length<14&&k++<4){const C=G.teams.filter(t=>t._inv!==G.yr&&t.dv==='FBS'&&CONF[t.cf].g!=='P4'&&t.cf!==c&&distC(t,c)<1300).sort((a,b)=>tvVal(b,c)-tvVal(a,c));if(!C.length)break;moveConf(C[0],c,`${c} backfills`);moves++}}
 // 4. FCS programs move up when they are ready (like North Dakota State to the Mountain West)
 for(const t of G.teams.filter(t=>t._inv!==G.yr&&t.dv==='FCS'&&!['MEAC','SWAC','Ivy'].includes(t.cf)&&t.pr>=58&&finM(t)>=1.4&&(t.wc||0)>=.6).sort((a,b)=>b.pr-a.pr)){if(R()>.1)continue;
  const C=LEAGUES.filter(c=>CONF[c].g==='G6'&&mem(c).length<CAPC(c)&&distC(t,c)<1100).sort((a,b)=>distC(t,a)-distC(t,b));if(C.length){moveConf(t,C[0],'moves up to FBS');moves++;break}}
 // 5. Group of Six conferences refill from the FCS or from crowded neighbours
 for(const c of LEAGUES.filter(c=>CONF[c].g==='G6')){let k=0;while(mem(c).length<9&&k++<4){const C=G.teams.filter(t=>t._inv!==G.yr&&(t.dv==='FCS'&&!['MEAC','SWAC','Ivy'].includes(t.cf)&&t.pr>=48||CONF[t.cf].g==='G6'&&t.cf!==c&&mem(t.cf).length>11)&&distC(t,c)<1000).sort((a,b)=>b.pr-a.pr);if(!C.length)break;moveConf(C[0],c,C[0].dv==='FCS'?'moves up to FBS':`${c} rebuilds`);moves++}}
 // 6. Shrinking FCS leagues merge into a neighbour
 for(const c of LEAGUES.filter(c=>CONF[c].g==='FCS'&&!['MEAC','SWAC','Ivy'].includes(c))){const M=mem(c);if(M.length&&M.length<6){for(const t of M){const C=LEAGUES.filter(x=>x!==c&&CONF[x].g==='FCS'&&!['MEAC','SWAC','Ivy'].includes(x)&&mem(x).length<CAPC(x)).sort((a,b)=>distC(t,a)-distC(t,b));if(C[0])moveConf(t,C[0],`the ${c} folds`)}}}
 // 7. Notre Dame finally joins a conference
 if(G.teams.find(t=>t.ab==='ND'&&t.cf==='Independent')&&mem('Big Ten').length<CAPC('Big Ten')&&R()<.03)moveConf(G.teams.find(t=>t.ab==='ND'),'Big Ten','Notre Dame ends its independence');
 refreshLeagues();return moves}
/* ---------- coaching carousel ---------- */
function carousel(){const open=[];G.cmoves=[];
 for(const t of G.teams){t.cch=0;if(t.id===G.ut&&isHC())continue;initHC(t);const c=t.hc,sc=(c.sc||[])[0]??0,rec2=((c.sc||[])[0]??0)*.6+((c.sc||[])[1]??0)*.4,f=finOf(t);
  ctYear(t);let why=null;if(c.yrs>=2&&rec2<-.14&&R()<.65)why='fired';else if(c.yrs>=1&&sc<-.3&&R()<.4)why='fired';else if(f&&f.crisis&&sc<0&&R()<.25)why='fired';else if(R()<((c.car=(c.car??rint(2,14))+1)>=24?.35:c.car>=18?.12:c.car>=12?.04:.01))why='retired';else if(c.lvl>=24&&(c.sc||[0])[0]>.05&&R()<(G.natl[t.dv]===t.id?.22:.1))why='left for the NFL';else if(R()<.012&&!(c.tr===0&&c.alma===t.id))why='left';
  if(!why&&c.tr===1&&c.yrs>=2&&(c.sc||[0])[0]>.1&&t.pr<75&&R()<.2)why='left for a bigger job';
    if(why){const bo=why==='fired'?buyout(c):0;if(bo){ledgerT(t,'Coach buyouts',-bo)}open.push(t);G.cmoves.push({t:t.id,out:hcName(c),why,rec:`${c.w}-${c.l}`,bo});if(why==='fired'||why==='left for a bigger job'){const f2={...c,r:'HC',yrs:0};faAdd(f2)}}}
 G.openList=open.map(t=>t.id);
 const f=G.cmoves.filter(m=>TM(m.t).dv==='FBS');G.news.unshift(`Coaching carousel: ${G.cmoves.length} head coaching jobs open${f.length?', including '+f.sort((a,b)=>TM(b.t).pr-TM(a.t).pr).slice(0,4).map(m=>TM(m.t).nm).join(', '):''}.`);return G.cmoves.length}
const buyout=c=>c&&c.ct?Math.round(c.ct.sal*Math.max(0,c.ct.yrs)*.6):0;
function giveCt(c,t){c.ct={sal:Math.round(hcSal(t)*(.8+(c.lv-60)/80)),yrs:5}}
function ctYear(t){const c=t.hc;if(!c)return;if(!c.ct)giveCt(c,t);c.ct.yrs--;const sc=(c.sc||[0])[0];if(c.ct.yrs<=2&&sc>.08){c.ct={sal:Math.round(c.ct.sal*1.15),yrs:5}}if(c.ct.yrs<=0)c.ct.yrs=sc<-.05?0:2}
function hireAll(open){const done=new Set();let guard=0;open.sort((a,b)=>b.pr-a.pr);
 while(open.length&&guard++<400){const t=open.shift();if(done.has(t.id))continue;done.add(t.id);if(G._hold&&G._hold.has(t.id)){t.hcOpen=1;continue}
  const need=45+t.pr*.25,C=[];
  for(const o of G.teams){if(o.id===t.id)continue;for(const k of ['so','sd']){const c=o[k];if(!c||c.vac||(o.id===G.ut&&role()===c.r))continue;if(!c.taken&&(c.yrs||0)>=1&&c.lv>=need+4&&(o.pr>=t.pr-12||c.lv>=78))C.push({k:'co',o,c,v:c.lv+(c.lvl||0)*.2+(o.rk<=25?3:0)+R()*4})}
   if(o.id===G.ut&&isHC())continue;const h=o.hc;if(h&&!h.taken&&!(h.tr===0&&h.alma===o.id&&h.alma!==t.id)&&h.yrs>=(h.tr===1?1:2)&&o.pr+(h.tr===1?3:6)<=t.pr&&(h.sc||[0])[0]>.05&&h.lv>=need)C.push({k:'hc',o,c:h,v:h.lv+h.lvl*.25+((h.sc||[0])[0])*20+R()*4+(h.alma===t.id?(h.tr===0?12:4):0)+(h.tr===1?3:0)})}
  for(const f of (G.fa||[])){if(f.taken||f.lv<need-2)continue;C.push({k:'fa',c:f,v:f.lv+(f.lvl||0)*.2+(f.alma===t.id?(f.tr===0?12:4):0)-2+R()*4})}
  C.sort((a,b)=>b.v-a.v);const pickC=C.find(x=>R()<.7)||null;let nc;
  if(pickC&&pickC.k==='fa'){const f=pickC.c;f.taken=1;G.fa=G.fa.filter(x=>x!==f);nc={...mkHC(t,f.lv),n:f.n,id:f.id,alma:f.alma,tr:f.tr,mentor:f.mentor,sk:{...(f.sk||{})},lvl:Math.max(f.lvl||1,1),pe:f.pe??rint(0,5)};nc.arch=PE2ARCH[nc.pe];nc.cp=0;nc.from=f.r==='HC'?'former head coach':'free agent'+(f.fp?` (${TM(f.fp.t).ab} alum)`:'')}
  else if(pickC){if(pickC.k==='co'){const c=pickC.c;c.taken=1;nc=mkHC(t,c.lv);nc.n=c.n;nc.pe=c.pe;nc.arch=PE2ARCH[c.pe];nc.lvl=Math.max(c.lvl||1,nc.lvl);nc.sk={...(c.sk||{})};nc.cp=0;const o=pickC.o,key=pickC.k==='co'&&c.r==='OC'?'so':'sd';
    if(o.id===G.ut&&isHC()){o[key]={...c,vac:1};G.co.vac=[...new Set([...(G.co.vac||[]),c.r])];G.news.unshift(`${t.nm} hires your ${c.r==='OC'?'offensive':'defensive'} coordinator ${snm(c)} as head coach. Hire a replacement on the Coach tab.`)}else o[key]=hireStaff(c.r,o,c.r==='OC'?o.sch.o:o.sch.d);nc.from=`${o.ab} ${c.r}`;nc.id=c.id;nc.alma=c.alma;nc.tr=c.tr;nc.mentor=c.mentor;recordTree(o.id===G.ut&&isHC()?{u:1}:(o.hc||c.mentor),nc,t)}
   else{const o=pickC.o,bo=buyout(pickC.c);if(bo){ledgerT(t,'Coach buyouts',-bo);ledgerT(o,'Buyouts received',bo)}nc={...pickC.c,yrs:0,w:pickC.c.w,l:pickC.c.l,from:`${o.ab} HC`+(bo?`, ${money(bo)} buyout`:'')};pickC.c.taken=1;o.cch=1;G.cmoves.push({t:o.id,out:hcName(pickC.c),why:'hired away',rec:''});open.push(o);open.sort((a,b)=>b.pr-a.pr)}}
  else{nc=mkHC(t);nc.from='outside hire'}
  nc.yrs=0;nc.sc=[];nc.w=nc.w||0;nc.l=nc.l||0;giveCt(nc,t);t.hc=nc;t.hpe=nc.pe;t.cch=1;t.hcs=[{y:G.yr+1,n:hcName(nc),from:nc.from},...(t.hcs||[])].slice(0,12);if(R()<.4){t.phil=pick(['bro','bal','merc']);t.chem=Math.max(.3,(t.chem||.5)-.08)}
  if(R()<.6&&!(t.id===G.ut))t.so=hireStaff('OC',t,bestScheme(t).o);if(R()<.6&&t.id!==G.ut)t.sd=hireStaff('DC',t,bestScheme(t).d);initCoordSk(t.so);initCoordSk(t.sd);
  const m=G.cmoves.find(x=>x.t===t.id&&!x.inn);if(m)m.inn=`${hcName(nc)} (${nc.from}, Lv ${nc.lvl})`;
  if(t.pr>=70||t.cf===UT().cf||t.id===G.ut)G.news.unshift(`${t.nm} hires ${hcName(nc)} (${nc.from}) as head coach.`)}}
function fillOpenJobs(){const open=G.teams.filter(t=>t.hcOpen&&t.id!==G.ut);for(const t of G.teams)t.hcOpen=0;if(open.length)hireAll(open)}
function followCoach(oldT,newT){const cg=gv(oldT,'coach'),good=G.off&&!G.off.fired&&(G.off.E.sc>0||G.co.lvl>=6),fp=good?.2+.4*cg:.04+.08*cg;let hs=0,pl=0;
 for(const r of G.rec)if(r.c===oldT.id&&R()<fp&&openSlots(newT)>0){oldT.nc--;r.c=null;_CM=null;if(!r.off.includes(newT.id))r.off.push(newT.id);commit(r,newT.id);hs++}
 const elig=oldT.ro.filter(p=>!p.lv&&p.y<5).sort((a,b)=>b.o-a.o).slice(0,30);
 for(const p of elig){if(pl>=5||R()>fp*.5)continue;p.lv=3;const st=ptStars(p.o),r={id:G.pid++,n:pnm(p),p:p.p,m:p.m,dt:p.dt,tm:p.tm,y:p.y,rs:p.rs||0,o:p.o,pt:p.pt,from:oldT.id,s:oldT.st,st,pri:['coach','time','nil'],db:0,nil:0,int:{[newT.id]:130},off:[newT.id],c:null,nilU:0,tr:1,sc:1,fol:1};
  G.portal=G.portal||[];G.portal.push(r);G.ptIdx[r.id]=r;pl++;if(!portalOpen()&&openSlots(newT)>0)commit(r,newT.id)}
 G.co.pipe={st:oldT.st,until:G.yr+2,amt:Math.round(15+30*cg)};
 G.news.unshift(hs||pl?`${hs} of your commits and ${pl} player${pl===1?'':'s'} from ${oldT.nm} are following you to ${newT.nm}.`:`No one from ${oldT.nm} followed you to ${newT.nm}.`);
 if(good)G.news.unshift(`Recruits around ${oldT.st} remember you: they start next cycle more interested in ${newT.nm}.`)}

function midseason(){const ups=[];for(const t of G.teams){let ch=0;for(const pos of POSL){const n=POS[pos][1];t.ro.filter(x=>x.p===pos).sort((a,b)=>b.o-a.o).slice(0,n).forEach(p=>{if(p.y<=2&&p.tm!==2&&p.pt-p.o>=3&&R()<.35+.1*(p.dt||0)+(p.tm===0?.15:0)){const g=(p.dt||0)>=2?2:1;p.o+=g;ch=1;if(t.id===G.ut)ups.push(`${p.p} ${pnm(p)} +${g}`)}})}if(ch)rate(t)}
 if(ups.length)G.news.unshift(`Midseason growth: young starters improved — ${ups.slice(0,5).join(', ')}${ups.length>5?'…':''}.`)}

/* ---------- weeks & postseason ---------- */
const WKN=w=>w<=12?'Week '+w:['Playoff first round & bowls','Playoff second round','Playoff quarterfinals','Playoff semifinals','National championships'][w-13]||'Offseason';
const ugIdx=()=>(G.sch[G.wk]||[]).findIndex(g=>g.h===G.ut||g.a===G.ut);
const poGames=(w,dv)=>(G.sch[w]||[]).filter(g=>g.k==='po'&&g.dv===dv);
function autoWeek(){if(!isHC()||!recruitOpen())return;const m=G.ar||'idle';if(m==='always'||(m==='idle'&&!G.recUsed)){const b=G.rp;autoRec();if(G.rp<b)G.news.unshift(`Auto-recruit spent ${b-G.rp} recruiting points.`)}G.recUsed=0}
function advance(){if(G.ph==='off')return;if(G.wk===1&&!G._pre){G._pre=G.yr;aiRecruit(true)}else if(G.wk===1&&G._pre!==G.yr){G._pre=G.yr;aiRecruit(true)}autoWeek();const w=G.wk,S=G.sch[w]||[],before={};G.teams.forEach(t=>before[t.id]=t.rk);
 S.forEach((g,i)=>{if(!g.done){const gs=newGS(g);simFull(gs);finish(w,i,gs)}});G.live=null;
 for(const g of S){const W=TM(winner(g)),L=TM(loser(g));if(g.k==='bowl'){W.bowl=1;L.bowl=-1}if(w>=6)for(const r of commitsOf(L))if(!r.tr&&r.st>=3)r.int[L.id]=Math.round((r.int[L.id]||0)*(Math.abs(g.hs-g.as)>=21?.95:.97));
  if(g.rv!=null&&G.rv[g.rv]&&(g.h===G.ut||g.a===G.ut||W.rk<=10||L.rk<=10)){const rv=G.rv[g.rv];G.news.unshift(`${rv.nm}: ${W.nm} beats ${L.nm} ${Math.max(g.hs,g.as)}-${Math.min(g.hs,g.as)} and leads the series ${rv.w[W.id]}-${rv.w[L.id]} since ${rv.born||2027}.${rv.tmsg?' '+rv.tmsg:''}`);if(g.h!==G.ut&&g.a!==G.ut)continue}
  if(g.h===G.ut||g.a===G.ut){const won=W.id===G.ut;G.news.unshift(`${won?'Win':'Loss'}${g.bn?' in the '+g.bn:''}: ${W.nm} ${Math.max(g.hs,g.as)}, ${L.nm} ${Math.min(g.hs,g.as)}${g.ot?' (OT)':''}.${g.mg&&g.a===G.ut&&isHC()?' Your program collected '+money(g.mg)+'.':''}`)}
  else if(W.dv==='FCS'&&L.dv==='FBS')G.news.unshift(`FCS upset! ${W.nm} beats ${rkS(L)}${L.nm}, ${Math.max(g.hs,g.as)}-${Math.min(g.hs,g.as)}.`);
  else if(W.dv===L.dv&&before[L.id]<=10&&before[W.id]>before[L.id]+10&&L.dv===UT().dv)G.news.unshift(`Upset: ${before[W.id]<=25?'#'+before[W.id]+' ':''}${W.nm} knocks off #${before[L.id]} ${L.nm}, ${Math.max(g.hs,g.as)}-${Math.min(g.hs,g.as)}.`)}
 heal();milestones(UT());for(const t of G.teams){if(t.id!==G.ut&&(t.rk<=25||t.dv==='FBS'))milestones(t);if(t._dirty){rate(t);t._dirty=0}}heisNews();
 if(w===6)midseason();if(w===12)earlySign();
 aiRecruit();doCommits(false);G.teams.forEach(t=>t.prk=t.rk);powerAll();G.wk++;
 if(w===12)selectPost();
 else if(w===13){for(const dv of ['FBS','FCS']){const sd=G.bk[dv].seeds,P=poGames(13,dv);for(const s of [1,8,4,5,2,7,3,6]){const g1=P.find(g=>g.h===sd[16-s]);const x=mkG(sd[s-1],winner(g1),'po');x.dv=dv;G.sch[14].push(x)}}
  const sw=G.sch[13].find(g=>g.k==='ccg'),mc=G.champs.MEAC;if(sw){G.champs.SWAC=winner(sw);TM(winner(sw)).cc=1;if(mc!=null){const x=mkG(mc,winner(sw),'bowl',1);x.bn='Celebration Bowl';G.sch[14].push(x)}}}
 else if(w>=14&&w<=16){for(const dv of ['FBS','FCS']){const P=poGames(w,dv);for(let k=0;k<P.length;k+=2){const x=mkG(winner(P[k]),winner(P[k+1]),'po',dv==='FBS'||w===16);x.dv=dv;if(dv==='FBS')x.bn=w===14?CFPQ[(k/2+G.yr)%4]:w===15?CFPS[(k/2+G.yr)%2]:'CFP National Championship';else if(w===16)x.bn='FCS National Championship';G.sch[w+1].push(x)}}}
 else if(w===17){for(const dv of ['FBS','FCS']){const f=poGames(17,dv)[0];G.natl[dv]=winner(f);G.news.unshift(`${TM(G.natl[dv]).nm} wins the ${dv} national championship!`)}enterOff()}
 G.news=G.news.slice(0,16);G.rp=rpMax()}
function selectPost(){powerAll();
 for(const c of LEAGUES){const st=confStand(c);if(st[1]&&st[0].cw-st[1].cw<=1)addHeat(st[0].id,st[1].id,st[0].rk<=25&&st[1].rk<=25?3:2);if(c==='SWAC')continue;const s=st[0];s.cc=1;G.champs[c]=s.id;if(s.id===G.ut||CONF[c].g==='P4')G.news.unshift(`${s.nm} wins the ${c} title.`)}
 const sw=confStand('SWAC');G.sch[13].push(Object.assign(mkG(sw[0].id,sw[1].id,'ccg'),{bn:'SWAC Championship'}));
 const fbs=G.teams.filter(t=>t.dv==='FBS').sort((a,b)=>a.rk-b.rk),p4=LEAGUES.filter(c=>CONF[c].g==='P4'&&G.champs[c]!=null).map(c=>G.champs[c]),g6=fbs.find(t=>tier(t)==='G6').id;
 const comm=t=>t.rk+(tier(t)==='G6'?6+(t.l>=2?6:0):0);const fa=[...new Set([...p4,g6])],fs=[...fa,...fbs.filter(t=>!fa.includes(t.id)).sort((a,b)=>comm(a)-comm(b)).slice(0,24-fa.length).map(t=>t.id)].sort((a,b)=>TM(a).rk-TM(b).rk);
 const fcs=G.teams.filter(t=>t.dv==='FCS'&&!['MEAC','SWAC'].includes(t.cf)).sort((a,b)=>a.rk-b.rk),ca=LEAGUES.filter(c=>CONF[c].ab).map(c=>G.champs[c]);
 const cs=[...ca,...fcs.filter(t=>!ca.includes(t.id)).slice(0,24-ca.length).map(t=>t.id)].sort((a,b)=>TM(a).rk-TM(b).rk);
 for(const [dv,sd] of [['FBS',fs],['FCS',cs]]){G.bk[dv]={seeds:sd};sd.forEach(id=>TM(id).po=1);for(let k=9;k<=16;k++){const x=mkG(sd[k-1],sd[32-k],'po');x.dv=dv;G.sch[13].push(x)}}
 const el=fbs.filter(t=>!t.po&&t.w>=6).slice(0,70),used=new Set();
 for(const t of el){if(used.has(t.id))continue;const o=el.find(x=>x.id!==t.id&&!used.has(x.id)&&x.cf!==t.cf);if(!o)continue;used.add(t.id);used.add(o.id);G.sch[13].push(Object.assign(mkG(t.id,o.id,'bowl',1),{bn:BOWLS[Math.min(BOWLS.length-1,Math.floor(used.size/2)-1)]}))}
 const u=UT(),sd=G.bk[u.dv]?G.bk[u.dv].seeds:[];
 G.news.unshift(sd.includes(G.ut)?`You're in the ${u.dv} playoff as the #${sd.indexOf(G.ut)+1} seed!${sd.indexOf(G.ut)<8?' First-round bye.':''}`:used.has(G.ut)?'You earned a bowl bid.':u.dv==='FBS'&&u.w>=6?'Bowl eligible, but no bid this year.':`The ${u.dv} playoff field is set. You're not in it.`)}
function finishLabel(t){const dv=t.dv;if(G.natl[dv]===t.id)return dv+' national champions';const inG=w=>poGames(w,dv).some(g=>g.h===t.id||g.a===t.id);
 const r=inG(17)?'Lost in title game':inG(16)?'Playoff semifinal':inG(15)?'Playoff quarterfinal':inG(14)?'Playoff second round':inG(13)?'Playoff first round':'';if(r)return r;
 const b=t.bowl===1?'Won bowl game':t.bowl===-1?'Lost bowl game':'';if(t.cc)return'Conference champions'+(b?', '+b.toLowerCase():'');return b||(t.w>=6?'Winning season':'Losing season')}
function divPct(t){let w=0,n=0;for(const [o,us,th] of t.res){if(TM(o).dv!==t.dv)continue;n++;if(us>th)w++}return n?w/n:0}
function evalCoach(u){const ex=expW(u),rl=role(),N=G.teams.filter(t=>t.dv===u.dv).length;
 if(rl==='HC')return{ex,sc:(divPct(u)-ex/12)*12+.6*((u.rvw||0)-(u.rvl||0))+u.mgw*1.5+(u.cc?1.5:0)+(u.po?2:0)+(G.natl[u.dv]===u.id?3:0)-(G.fin&&G.fin.cash<0?1:0)};
 const ur=unitRanks(u),er=G.teams.filter(t=>t.dv===u.dv).sort((a,b)=>b.pr-a.pr).indexOf(u)+1,r=rl==='OC'?ur.off:ur.def;
 return{ex,er,r:r||N,n:ur.n||N,sc:(er-(r||N))/N*10+(u.po?1:0)}}
function jobOffers(u,sc,fired){const rl=role(),T=G.teams.filter(t=>t.id!==u.id),O=[];const pickN=(arr,n,r)=>shuffle(arr).slice(0,n).forEach(t=>O.push({id:t.id,r}));
 if(fired){if(rl==='HC'){pickN(T.filter(t=>t.pr<=u.pr-8),2,'HC');pickN(T.filter(t=>Math.abs(t.pr-u.pr)<=6),1,pick(['OC','DC']))}else pickN(T.filter(t=>t.pr<=u.pr-6),3,rl);
  if(!O.length)pickN([...T].sort((a,b)=>a.pr-b.pr).slice(0,10),3,rl);return O}
 if(sc<1.5)return O;const up=(u.po?20:15)+3*sk('media');
 if(rl==='HC'){const op=new Set(G.openList||[]);const A=T.filter(t=>op.has(t.id)&&t.pr>u.pr+2&&t.pr<=u.pr+up);pickN(A,3,'HC');if(O.length<2)pickN(T.filter(t=>!op.has(t.id)&&t.pr>u.pr+2&&t.pr<=u.pr+up),2-O.length,'HC')}
 else{pickN(T.filter(t=>t.pr>u.pr+2&&t.pr<=u.pr+up),2,rl);pickN(T.filter(t=>t.pr<=u.pr-6&&t.pr>=u.pr-25),sc>=3?2:1,'HC')}
 return O}
function enterOff(){doCommits(true);G.ph='off';
 const u=UT(),E=evalCoach(u),fin=finishLabel(u);let leavers=0;
 for(const t of G.teams){let n=0;for(const p of t.ro){const ret=1-.12*(t.id===G.ut?sk('retain'):skC(t,'retain'));p.lv=!stays(p)?1:(p.y>=3&&p.o>=80&&!p.prom&&R()<.35*ret*(isPer(p,'Draft-focused')?1.6:isPer(p,'Loyal')?.6:1))?2:0;p.ask=null;if(p.lv===2)n++}t.dr=(t.dr||0)*.75+n;if(t.id===G.ut)leavers=n}
 promiseCheck();pipeSeason();seasonAwards();recordBooks();staffSeason();aiCoachXP();alumniCoaches();if(isHC())coordPool();newRivals();carousel();realign();mediaYear();openPortal();const uo=UT().ro,dep={grad:uo.filter(p=>p.lv===1).length,draft:uo.filter(p=>p.lv===2).length,portal:G.portal.filter(r=>r.from===G.ut).map(r=>r.id)};
 G.hall.unshift({y:G.yr,FBS:G.natl.FBS,FCS:G.natl.FCS,heis:G.aw&&G.aw[G.yr]&&G.aw[G.yr].heis?{n:G.aw[G.yr].heis.n,t:G.aw[G.yr].heis.t,p:G.aw[G.yr].heis.p}:null,pk1:G.draft&&G.draft[G.yr]&&G.draft[G.yr][0]?{n:G.draft[G.yr][0].n,t:G.draft[G.yr][0].t}:null});
 G.co.w+=u.w;G.co.l+=u.l;if(u.cc)G.co.cc++;if(u.po)G.co.po++;if(G.natl[u.dv]===u.id)G.co.natl++;if(u.bowl===1)G.co.bw++;G.co.yrs++;
 const ur=unitRanks(u);G.co.hist.unshift({y:G.yr,tm:u.id,r:role(),w:u.w,l:u.l,fin,off:ur.off,def:ur.def});
 gainXP(Math.max(0,150*E.sc)+(u.cc?300:0)+(u.po?300:0)+(G.natl[u.dv]===u.id?1000:0)+0);
 const thr=-2.5-.8*sk('ad')-(atAlma()?.6:0);if(E.sc<=thr)G.co.hot++;else if(E.sc>=0)G.co.hot=0;const fired=G.co.hot>=2;
 let fsum=null;if(G.fin&&isHC()){const T=FIN[tier(u)],fm=finM(u),base=Math.round(fbShare(u)*revOf(u)*1000*(1+.04*sk('fundraiser'))),op=base/(1+.04*sk('fundraiser'))+(6*T.gate+T.def)*Math.sqrt(fm);ledger("Football's share of athletic revenue",base);ledger('Football operating costs',-Math.round(op));
  if(G.fin.inv)ledger('Facility & stadium upkeep',-Math.round(G.fin.inv*.05));G.fin.inv=Math.round(G.fin.inv*.97);if(G.fin.cash<0&&tier(u)!=='P4')ledger('University support',Math.min(-G.fin.cash,Math.round(revOf(u)*1000*fbShare(u)*.15)));
  fsum={cash:G.fin.cash};G.fin.last={led:G.fin.led.slice(),cash:G.fin.cash,y:G.yr};G.fin.crisis=G.fin.cash<0?1:0;
  if(G.fin.cash<-2*T.up){const k=pick(['stad','brand'].filter(k=>G.fin.lv[k]>0));if(k){G.fin.lv[k]--;fsum.cut=UPC[k][0]}}}
 for(const t of G.teams)if(t.fin&&t!==(isHC()?u:null))aiFinClose(t);
 const cu=UT().wc==null?.5:UT().wc;for(const t of G.teams){const sv=clamp(divPct(t)+.03*((t.rvw||0)-(t.rvl||0))+(t.cc?.08:0)+(t.po?.08:0)+(G.natl[t.dv]===t.id?.15:0)+(t.bowl===1?.03:0),0,1);t.wh=[Math.round(sv*100),...(t.wh||[])].slice(0,5);if(t.hgw+t.hgl)t.hwr=(t.hwr==null?.5:t.hwr)*.5+t.hgw/(t.hgw+t.hgl)*.5;t.wc=(t.wc==null?.5:t.wc)*.55+sv*.45;const inP=w=>poGames(w,t.dv).some(g=>g.h===t.id||g.a===t.id);const ss=G.natl[t.dv]===t.id?1:inP(17)?.8:inP(16)?.65:t.po?.45:t.rk<=10?.35:t.rk<=25?.22:t.cc?.18:t.w>t.l?.08:0;t.mom=(t.mom==null?.1:t.mom)*.62+ss*.38;t.hype=.25*t.mom}
 const prs={},exs={};for(const t of G.teams)exs[t.id]=expW(t);
 for(const t of G.teams){const ff=finOf(t),fac=ff?(FACV[ff.lv.fac]-clamp(.15+t.pr/150+tierB(t),.05,.95))*4+ff.lv.stad*.1+(ff.crisis?-.5:0):0;const d=clamp(Math.round((divPct(t)-exs[t.id]/12)*10+t.mgw+(t.cc?1:0)+(t.po?1.5:0)+(G.natl[t.dv]===t.id?2.5:0)+(t.bowl===1?.5:0)-(t.pr-(t.dv==='FBS'?62:40))*(t.dv==='FCS'?.08:.05)+fac+((t.wc==null?.5:t.wc)-.5)*2),-5,5);const dd=d*.6+((t.mom||0)-.2)*2,di=clamp(Math.floor(dd)+(R()<dd-Math.floor(dd)?1:0),-4,3);prs[t.id]=di;t.pr=clamp(t.pr+di,15,t.dv==='FCS'?64:99)}
 if(archIs('pb')&&prs[u.id]>0)gainXP(150*prs[u.id]);
 const cy=contractYear(E);let fired2=fired;if(cy&&cy.note==='expired'){fired2=true;G.news.unshift('Your contract expired and the school chose not to renew it.')}
 const offers=jobOffers(u,E.sc,fired2);G._hold=new Set(offers.filter(o=>o.r==='HC').map(o=>o.id));hireAll((G.openList||[]).map(TM));G._hold=null;G.openList=[];
 const cls=commitsOf(u).sort((a,b)=>b.st-a.st||b.o-a.o).map(r=>r.id),sum=classScores();
 const cr=G.teams.filter(t=>t.dv===u.dv).map(t=>({id:t.id,s:sum[t.id]||0})).sort((a,b)=>b.s-a.s).findIndex(x=>x.id===u.id)+1;
 G.off={fin,E,fired:fired2,cy,hot:G.co.hot,offers,prs,cls,cr,w:u.w,l:u.l,fsum,leavers,dep,cul:[cu,u.wc]}}
function takeJob(i){const O=G.off&&G.off.offers[+i];if(!O)return;const old=UT();G.news.unshift(`You leave ${old.nm} to become ${ROLES[O.r].toLowerCase()} at ${TM(O.id).nm}.`);
 const nt=TM(O.id);if(O.r==='HC'&&role()==='HC'||O.r===role())followCoach(old,nt);initPipe(nt);{const carried=[];for(const [st,v] of Object.entries(old.pipe||{})){if(v<.45)continue;const nv=+(v*.6).toFixed(3);if(nv>(nt.pipe[st]||0)){nt.pipe[st]=nv;carried.push(st)}}if(carried.length)G.news.unshift(`Your recruiting ties carry over: ${nt.nm} gains pipeline strength in ${carried.join(', ')}.`)}if(isHC()&&G.fin){old.fin={...G.fin};delete old.fin.plan;G.fin=null}if(G.co.ct&&G.co.ct.yrs>0){const bo=Math.round(G.co.ct.sal*G.co.ct.yrs*.5);if(G.off.fired){G.co.earn=(G.co.earn||0)+Math.round(G.co.ct.sal*G.co.ct.yrs*.6);G.news.unshift(`${old.nm} pays out ${money(Math.round(G.co.ct.sal*G.co.ct.yrs*.6))} on the rest of your contract.`)}else if(role()==='HC'&&bo){ledgerT(TM(O.id),'Coach buyouts',-bo);G.news.unshift(`${TM(O.id).nm} pays ${old.nm} a ${money(bo)} buyout to hire you.`);old.fin&&(old.fin.cash+=bo)}}
 if(O.r==='HC'&&role()!=='HC')G.co.pickArch=1;G.ut=O.id;G.co.role=O.r;G.co.yrs=0;G.off.offers=[];G.off.fired=false;G.co.hot=0;G.off.moved=`${ROLES[O.r]} at ${TM(O.id).nm}`;if(O.r==='HC'){initFin(UT());if(!payroll(UT()))seedNil(UT())}else{if(G.fin){old.fin=old.fin||{...G.fin}}G.fin=null}newContract(UT(),O.r);G.co.vac=[];const t2=UT();if(O.r!=='HC'){t2.sch=t2.sch||{o:'pro',d:'43'}}if(O.r==='HC')coordPool();t2.lockS=0;t2.dc=null;userSch(t2);rate(t2)}
function newSeason(){if(G.ph!=='off')return;if(G.off.fired&&!G.off.moved){G.off.over=1;return}
 while(portalOpen())portalRound();if(G.prd!==4){lateSign();G.prd=4}fillOpenJobs();
 {const u=UT();if(u.cf!=='Independent'&&mem(u.cf).length<=4&&(G.invites||[]).length)inviteAns(0,true);G.invites=[]}
 const devs=[],byT={},byP={};for(const r of G.rec)if(r.c!=null)(byT[r.c]=byT[r.c]||[]).push(r);for(const r of G.portal||[])if(r.c!=null)(byP[r.c]=byP[r.c]||[]).push(r);
 {const nD=runDraft();if(G.hall[0]&&G.draft&&G.draft[G.yr]&&G.draft[G.yr][0])G.hall[0].pk1={n:G.draft[G.yr][0].n,t:G.draft[G.yr][0].t}}
 for(const t of G.teams)hallOfFame(t);
 for(const t of G.teams)archiveStats(t,t.id===G.ut);
 for(const t of G.teams){const ret=t.ro.filter(p=>!p.lv).length/ROSTER,trIn=(byP[t.id]||[]).length,pb=t.phil==='bro'?.2:t.phil==='merc'?-.15:0,tgt=clamp(.45+pb+capBonus(t)+(syncOf(t)-.5)*.2+(ret-.7)*.8+((t.wc==null?.5:t.wc)-.5)*.3-trIn*(t.phil==='bro'?.004:.01),0,1);t.chem=clamp((t.chem==null?.55:t.chem)*.5+tgt*.5,0,1);t.lastRet=Math.round(ret*100);
  t.ro=t.ro.filter(p=>!p.lv);for(const r of byP[t.id]||[])t.ro.push({i:r.id,n:r.n,p:r.p,m:r.m||0,y:r.y,rs:r.rs,o:r.o,pt:r.pt,dt:r.dt||0,tm:r.tm,tf:1,nil:(t.id===G.ut?r.nilU:r.nilD)||0,per:r.per,prom:t.id===G.ut&&r.promU?{k:'start',y:G.yr+1}:null});const sy=syncOf(t),me=t.id===G.ut,dm=(1+.1*(me?sk('strength'):skC(t,'strength')))*(.95+.1*(t.wc==null?.5:t.wc))*(.95+.1*sy)*((t.so&&t.so.pe===4)||(t.sd&&t.sd.pe===4)?1.04:1),stt=new Set();for(const pos of POSL)t.ro.filter(x=>x.p===pos).sort((a,b)=>b.o-a.o).slice(0,POS[pos][1]).forEach(x=>stt.add(x));t.inc={hs:(byT[t.id]||[]).length,tr:(byP[t.id]||[]).length};
  const tg=Math.max(1,t.gp||12);for(const p of t.ro){const cpx=isPer(p,'Competitor')?1.06:1,b=p.o,pt=Math.min(1,((p.gs||0)+.4*(p.gr||0))/tg),g=Math.round(((p.pt-p.o)*(.2+R()*.25)*DTM[p.dt||0]*timing(p,t)+gauss(.5,1.5)+pt*(p.pt>p.o?3:1))*dm*cpx)+(p.p==='QB'?(me?sk('qbw'):skC(t,'qbw')):0);p.o=clamp(p.o+g,25,Math.min(99,p.pt+2+(pt>=.6?1:0)+(p.p==='QB'?(me?sk('qbw'):skC(t,'qbw')):0)));p.gs=0;p.gr=0;if(p.mh&&p.y<5){p.mh=0}else p.y++;p.mh=0;p.inj=0;p.injt=null;p.keep=0;if(me)devs.push({n:pnm(p),p:p.p,d:p.o-b,o:p.o,dt:p.dt||0,pt:Math.round(pt*100)})}
  for(const r of byT[t.id]||[]){const o=clamp(Math.round(r.o+1.5*(me?sk('ready'):skC(t,'ready'))+(r.tm===0?2:r.tm===2?-1:0)),30,99);t.ro.push({i:r.id,n:r.n,p:r.p,m:r.m||0,y:1,o,pt:Math.max(r.pt,o),dt:r.dt||0,tm:r.tm,fr:1,nil:(t.id===G.ut?r.nilU:r.nilD)||0})}
  if(!(t.id===G.ut&&isHC()))aiMoves(t);
  for(const p of POSL){while(t.ro.filter(x=>x.p===p).length<POS[p][0]){const w=mkP(p,0,30+t.pr*.2+3*(me?sk('walkon'):skC(t,'walkon')));w.y=1;w.wo=1;t.ro.push(w)}}
  while(t.ro.length>ROSTER){const over=POSL.filter(p=>t.ro.filter(x=>x.p===p).length>POS[p][0]);const pool=t.ro.filter(x=>over.includes(x.p)).sort((a,b)=>a.o-b.o);if(!pool.length)break;t.ro.splice(t.ro.indexOf(pool[0]),1)}
  resetRec(t)}
 if(archIs('mot'))gainXP(5*devs.reduce((s,d)=>s+Math.max(0,d.d),0));
 buildPidx();if(G.co.vac&&G.co.vac.length)fillVacancies();for(const t of G.teams){initStaff(t);ensureNo(t);if(t.id===G.ut)userSch(t);else{t.sch={o:t.so.sc,d:t.sd.sc};t.dc=null}rate(t);pickCaptains(t)}
 {const u=UT(),C=(u.cap||[]).map(PP).filter(Boolean);if(C.length)G.news.unshift(`Team captains: ${C.map(p=>`${p.p} ${pnm(p)}`).join(', ')}.`)}
 G.dev=devs.sort((a,b)=>b.d-a.d).slice(0,6);G.portal=[];G.ptIdx={};G.prd=0;G.yr++;G.off=null;startSeason()}
const UPC={fac:['Athletic Facilities','Five tiers from Basic to National Powerhouse. Raises the facilities grade, which recruits weigh, and lifts prestige a little each year.'],stad:['Stadium Atmosphere','Renovations, crowd experience and game-day operations. Winning at home matters most: the grade blends your recent home record with this season\'s. A louder stadium also means a bigger home-field edge (up to about +2 on game day).'],brand:['Brand Exposure','Marketing, media deals and primetime pushes. Raises the brand grade and helps NIL-minded recruits.']};
const upCost=k=>Math.round(FIN[tier(UT())].up*(k==='fac'?2:1)*(G.fin.lv[k]+1)*(1-.1*sk('grades')));
const upMax=k=>k==='fac'?4:5;
function upgrade(k){const f=G.fin;if(!f||!isHC()||f.lv[k]>=upMax(k))return;const c=upCost(k);if(f.cash<c)return;f.lv[k]++;f.inv+=c;ledger('School upgrades',-c);if(archIs('pb'))gainXP(150)}
function toNil(){const f=G.fin;if(!f||!isHC())return;const s=FIN[tier(UT())].step;if(f.cash<s)return;f.cash-=s;f.nil+=s;const e=f.led.find(x=>x.t==='Moved to NIL budget');if(e)e.a-=s;else f.led.push({t:'Moved to NIL budget',a:-s})}

/* ---------- save ---------- */
let saveT=null;
const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=32768)s+=String.fromCharCode.apply(null,u8.subarray(i,i+32768));return btoa(s)};
const DROP0=new Set(['gr','gs','mh','inj','keep','rs','wo','fr','tf','mv','cpt','pc','brk','gp','ao']),SKIPK=new Set(['recIdx','ptIdx','_dirty','_vw','_vn','_lw','_la','_li','_lb']);
const slim=function(k,v){if(SKIPK.has(k))return undefined;if(k==='ap'&&this&&this.p===v)return undefined;if(k==='ao'&&this&&this.o===v)return undefined;if(v===null&&k!=='')return undefined;if(v===0&&DROP0.has(k))return undefined;if((k==='ms'||k==='nilA')&&v&&typeof v==='object'&&Object.keys(v).length===0)return undefined;return v};
async function pack(o){const j=JSON.stringify(o,slim);if(typeof CompressionStream==='undefined')return j;const b=await new Response(new Blob([j]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();return'gz:'+b64(new Uint8Array(b))}
const e15=u8=>{let out=[],acc=0,bits=0;for(const b of u8){acc=(acc<<8)|b;bits+=8;while(bits>=15){bits-=15;out.push(String.fromCharCode(((acc>>bits)&0x7fff)+0x100))}acc&=(1<<bits)-1}let s=String.fromCharCode(bits+0x100)+out.join('');if(bits)s+=String.fromCharCode(((acc<<(15-bits))&0x7fff)+0x100);return s};
const d15=s=>{const tail=s.charCodeAt(0)-0x100,n=s.length-1-(tail?1:0);const bytes=[];let acc=0,bits=0;const tot=n*15+tail;let read=0;for(let i=1;i<s.length;i++){const v=s.charCodeAt(i)-0x100;const take=i===s.length-1&&tail?tail:15;acc=(acc<<take)|(take===15?v:v>>(15-take));bits+=take;while(bits>=8){bits-=8;bytes.push((acc>>bits)&255)}acc&=(1<<bits)-1}return new Uint8Array(bytes)};
async function gzBytes(j){return new Uint8Array(await new Response(new Blob([j]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer())}
async function packLocal(o){const j=JSON.stringify(o,slim);if(typeof CompressionStream==='undefined')return j;return'g15:'+e15(await gzBytes(j))}
async function unpack(s){s=s.trim();if(s.startsWith('g15:')){const u8=d15(s.slice(4));return JSON.parse(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).text())}if(!s.startsWith('gz:'))return JSON.parse(s[0]==='{'?s:decodeURIComponent(escape(atob(s))));const bin=atob(s.slice(3)),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);return JSON.parse(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).text())}
async function saveNow(){clearTimeout(saveT);try{if(G)localStorage.setItem(KEY,await packLocal(G))}catch(e){}}
function save(){clearTimeout(saveT);saveT=setTimeout(saveNow,400)}
async function load(){try{const s=localStorage.getItem(KEY);if(s){G=await unpack(s);ensureIdx();powerAll();return true}}catch(e){}return false}

/*TEST*/
if(typeof document!=='undefined'){
/* ---------- UI ---------- */
const $=s=>document.querySelector(s);
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
const potL=p=>p>=88?'A':p>=80?'B':p>=72?'C':'D';
const tn=(t,rk=true)=>`<span class="dot" style="background:${t.c}"></span>${rk?rkS(t):''}${esc(t.nm)}`;
const recS=t=>`${t.w}-${t.l}`;
const cfShort=c=>c==='Independent'?'Ind.':c==='Mountain West'?'MW':c;
const ord=n=>n+(['th','st','nd','rd'][(n%100>10&&n%100<14)?0:n%10<4?n%10:0]||'th');
const gl=(v,cls='')=>{const L=letter(v);return`<span class="gr g${L[0]} ${cls}">${L}</span>`};
function theme(){const t=G?UT():null;document.documentElement.style.setProperty('--tc',t?t.c:'#1c5a38');document.documentElement.style.setProperty('--tct',t?txt(t.c):'#fff')}
const TABS=[['home','Home'],['game','Game'],['sched','Schedule'],['recruit','Recruiting'],['coach','Coach'],['prog','Program'],['roster','Roster'],['top','Rankings'],['stand','Standings'],['hist','History'],['menu','Save']];
const cgroups=(sel,only)=>['FBS','FCS'].map(dv=>`<optgroup label="${dv}">${(only||CONFS).filter(c=>DV(c)===dv).map(x=>`<option ${x===sel?'selected':''}>${esc(x)}</option>`).join('')}</optgroup>`).join('');
const svcLine=r=>{const S=SV();return r.svr?`${S.n} ${r.svr}`:S.nr||''};
function render(){theme();const v=$('#view');
 if(!G){$('#nav').innerHTML='';$('#wk').textContent='';v.innerHTML=startView();return}
 $('#wk').innerHTML=`${G.yr} · ${esc(WKN(G.ph==='off'?18:G.wk))}${recruitOpen()&&isHC()?`<br>${G.rp} recruiting pts`:''}`;
 $('#nav').innerHTML=TABS.filter(([k])=>k!=='game'||G.live).map(([k,l])=>`<button data-a="tab" data-v="${k}" class="${ui.tab===k?'on':''}">${l}${k==='coach'&&G.co.cp?` (${G.co.cp})`:''}</button>`).join('');
 if(ui.tab==='game'&&!G.live)ui.tab='home';
 v.innerHTML=(ui.pv!=null?pvV():'')+({home:homeV,game:gameV,sched:schedV,roster:rosterV,recruit:recV,coach:coachV,top:topV,stand:standV,hist:histV,prog:progV,menu:menuV})[ui.tab]()}

function startView(){const c=ui.sconf,list=TEAMS.map((d,i)=>[d,i]).filter(([d])=>d[2]===c).sort((a,b)=>b[0][3]-a[0][3]);
 if(!ARCH[ui.srole].includes(ui.sarch))ui.sarch=ARCH[ui.srole][0];
 const roleBtn=(k,d)=>`<button class="${ui.srole===k?'pri':''}" data-a="srole" data-v="${k}" aria-pressed="${ui.srole===k}">${ROLES[k]}<small style="color:inherit;opacity:.85">${d}</small></button>`;
 const archBtn=id=>{const T=TREES.find(t=>t.id===id);return`<button class="${ui.sarch===id?'pri':''}" data-a="sarch" data-v="${id}" aria-pressed="${ui.sarch===id}">${T.n}<small style="color:inherit;opacity:.85">${esc(T.perk)}</small></button>`};
 return`<section class="start"><h1>Build a college football dynasty</h1><p>All 138 FBS and 127 FCS programs. Pick a coaching archetype, level up a skill tree, recruit against a real-world star count from Rivals, 247Sports or ESPN, and manage the money: school upgrades, an NIL budget, and money games that keep small programs alive.</p>
 <label class="sm" for="cname">Your coach's name</label><div class="row" style="max-width:420px"><input type="text" id="cname" value="${esc(ui.cname||'Coach Taylor')}" maxlength="30"></div>
 <label class="sm" for="salma">Your alma mater (optional)</label><div class="filters" style="max-width:420px"><select id="salma" data-s="salma"><option value="">No alma mater</option>${TEAMS.map((d,i)=>[d[0],i]).sort((a,b)=>a[0].localeCompare(b[0])).map(([n,i])=>`<option value="${i}" ${String(ui.salma)===String(i)?'selected':''}>${esc(n)}</option>`).join('')}</select></div><p class="note" style="margin-top:0">Coaching at your alma mater brings extra fire on game day (+0.4), a 5% recruiting boost and a more patient athletic director.</p></section>
 <h2>Choose your job</h2><div class="calls">${roleBtn('HC','Recruit, run the budget, call both sides')}${roleBtn('OC','Call the offense, earn a head job')}${roleBtn('DC','Call the defense, earn a head job')}</div>
 <h2>Choose your archetype</h2><p class="mut sm">Your archetype's skill tree costs 1 point less per tier, you start with Bronze in two of its skills, and its perk pays extra XP all career.</p><div class="calls">${ARCH[ui.srole].map(archBtn).join('')}</div>
 <h2>Recruiting service</h2><div class="filters"><select data-s="ssvc" aria-label="Recruiting service">${Object.keys(SVC).map(k=>`<option value="${k}" ${ui.ssvc===k?'selected':''}>${SVC[k].n}</option>`).join('')}</select></div><p class="sm mut">${esc(SVC[ui.ssvc].note)}</p>
 <h2>Choose your school</h2>
 <div class="filters"><select data-s="sconf" aria-label="Conference">${cgroups(c)}</select></div>
 <div class="card"><h3>${esc(c)} <span class="mut sm">${DV(c)} · ${list.length} teams${CONF[c].g==='FCS'&&!CONF[c].ab?' · plays for the Celebration Bowl':''}</span></h3><div class="teams">${list.map(([d,i])=>
 `<button class="tbtn" data-a="pick" data-v="${i}"><span class="sw" style="background:${d[4]};color:${txt(d[4])}">${esc(d[1])}</span><span><b>${esc(d[0])}</b><br><span class="sm mut">${d[3]>=86?'Powerhouse':d[3]>=74?'Contender':d[3]>=60?'Rebuild':d[3]>=46?'Long climb':d[3]>=34?'Underdog':'Ground zero'}</span></span><span class="pr">Prestige ${d[3]}</span></button>`).join('')}</div></div>`}

function xpBar(){const c=G.co;return`<div class="rbar"><span>Level ${c.lvl}</span><div class="meter"><i style="width:${c.lvl>=50?100:c.xp/xpNeed(c.lvl)*100}%"></i></div><b>${c.cp}</b></div><p class="note" style="margin:0">${c.lvl>=50?'Max level':`${c.xp}/${xpNeed(c.lvl)} XP to the next level`} · ${c.cp} coach point${c.cp===1?'':'s'} to spend</p>`}
function nextGameCard(){const i=ugIdx(),u=UT();
 if(G.ph==='off')return offCard();
 if(G.live&&!G.live.done)return`<div class="card"><h3>Game in progress</h3><p>${esc(G.live.gs.ab[0])} ${G.live.gs.s[0]}, ${esc(G.live.gs.ab[1])} ${G.live.gs.s[1]}</p><button class="pri" data-a="tab" data-v="game">Back to the game</button></div>`;
 let h=`<div class="card"><h3>${esc(WKN(G.wk))}</h3>`;
 if(i<0)h+=`<p class="mut">${G.wk>12?'No game for you this week.':'Bye week.'}</p><div class="row"><button class="pri" data-a="adv">Sim week</button>${G.wk>12?'<button data-a="simpost">Sim to offseason</button>':''}</div>`;
 else{const g=G.sch[G.wk][i],home=g.h===G.ut,o=TM(home?g.a:g.h),lbl=g.bn?g.bn[0].toUpperCase()+g.bn.slice(1)+' ':g.k==='po'?u.dv+' playoff ':'';
  const rvx=g.rv!=null&&G.rv[g.rv],rvl=rvx?`<p class="sm"><span class="tag" style="border-color:var(--bad)">Rivalry</span> <b>${esc(rvx.nm)}</b> · series ${rvx.w[G.ut]||0}-${rvx.w[o.id]||0}${rvx.last.length?' · '+esc(rvStreak(rvx)):''}. Both teams play up (+1.5), and big plays and turnovers are 25% more likely.</p>`:'';
  const envL=(()=>{const e=gameEnv(g,TM(g.h),TM(g.a)),h=TM(g.h).hc;const parts=[];if(!e.n)parts.push(wxTxt(e));if(o.hc&&!(o.id===G.ut))parts.push(`${esc(o.ab)} coach ${esc(hcName(o.hc))}${o.hc.alma===o.id?' (alum)':''}, Lv ${o.hc.lvl}${hcTop(o.hc)?': '+esc(hcTop(o.hc)):''}`);return parts.length?`<p class="sm mut">${parts.join(' · ')}</p>`:''})();
  const fx=(o.dv!==u.dv?`<p class="sm"><span class="tag">FCS vs FBS</span> ${u.dv==='FCS'?'Your team':esc(o.nm)} plays up against the bigger school (+1.1). Good FCS programs beat struggling FBS teams; in 2026, Montana State won 20-7 at Nevada.</p>`:'')+envL;
  const mg=rvl+fx+(g.mg?`<p class="sm"><span class="tag">Money game</span> ${home?`${esc(u.nm)} pays ${esc(o.nm)} ${money(g.mg)} to visit.`:`${esc(o.nm)} pays ${esc(u.nm)} ${money(g.mg)}.`}</p>`:'');
  if(g.done){const won=winner(g)===G.ut;h+=`<p class="cond" style="font-size:28px">${won?'<span class="good">WIN</span>':'<span class="bad">LOSS</span>'} ${Math.max(g.hs,g.as)}-${Math.min(g.hs,g.as)} ${g.n||home?'vs':'at'} ${esc(o.nm)}</p>${mg}<div class="row"><button data-a="box" data-v="${G.wk}:${i}">Box score</button><button class="pri" data-a="adv">Advance to next week</button></div>`}
  else{h+=`<p style="font-size:20px;margin:4px 0 8px"><b>${esc(lbl)}${g.n?'vs':home?'vs':'at'} ${tn(o)}</b> <span class="mut">(${recS(o)}, ${o.dv!==u.dv?o.dv+' ':''}${esc(cfShort(o.cf))})</span> <span class="tag">${PHIL[o.phil||'bal'][0]}</span></p>${mg}
   <div class="rbar"><span>${esc(u.ab)} OVR</span><div class="meter"><i style="width:${u.r.ovr}%"></i></div><b>${u.r.ovr}</b></div><div class="rbar"><span>${esc(o.ab)} OVR</span><div class="meter"><i style="width:${o.r.ovr}%;background:${o.c}"></i></div><b>${o.r.ovr}</b></div>
   <div class="row" style="margin-top:10px"><button class="pri" data-a="playlive">${role()==='OC'?'Call the offense':role()==='DC'?'Call the defense':'Coach the game'}</button><button data-a="adv">Sim game</button></div>`}}
 if(G.wk<12)h+=`<p class="note" style="margin-top:12px"><button data-a="simreg" style="min-height:40px">Sim to end of regular season</button></p>`;
 return h+'</div>'}
function offCard(){const O=G.off,u=UT(),E=O.E;if(O.over)return`<div class="card"><h2>Out of coaching</h2><p>No one would hire you. Your career ends with a ${G.co.w}-${G.co.l} record.</p><button class="pri" data-a="newgame">Start a new career</button></div>`;
 const pr=O.prs[u.id];let h=`<div class="card"><h2>${G.yr} season review</h2><p style="font-size:18px"><b>${O.w}-${O.l}</b> · ${esc(O.fin)}</p>`;
 if(O.moved)h+=`<p class="good"><b>New job: ${esc(O.moved)}.</b></p>`;
 else{h+=role()==='HC'?`<p class="sm">The AD expected about ${E.ex.toFixed(1)} wins. Prestige ${pr>=0?'+':''}${pr} → <b>${u.pr}</b>. Recruiting class: <b>${ord(O.cr)}</b> in the ${u.dv} (${O.cls.length} signees).${O.leavers?` ${O.leavers} underclassm${O.leavers>1?'en':'an'} declared for the NFL Draft.`:''}</p>`
  :`<p class="sm">Your ${role()==='OC'?'offense':'defense'} ranked <b>${ord(E.r)}</b> of ${E.n} in the ${u.dv} (${role()==='OC'?(u.pf/u.gp).toFixed(1)+' points scored':(u.pa/u.gp).toFixed(1)+' points allowed'} a game). With this roster, the expectation was about ${ord(E.er)}.</p>`;
 if(O.cul){const [a,b]=O.cul,L=x=>letter(x);h+=`<p class="sm">Winning culture: ${gl(a)} → ${gl(b)}${b>a+.02?' <span class="good">rising</span>':b<a-.02?' <span class="bad">slipping</span>':''}.</p>`}
 if(O.fsum)h+=`<p class="sm">Program funds now ${money(O.fsum.cash)}.${O.fsum.cash<0?` <span class="bad">Budget shortfall: recruiting points are cut next season${O.fsum.cut?`, and ${esc(O.fsum.cut)} lost a level`:''}.</span>`:''} The Program tab has the full ledger.</p>`;
 {const A=G.aw&&G.aw[G.yr],mine=A?A.list.filter(x=>x.t===u.id):[],aa=A?A.aa.filter(x=>x.t===u.id).length:0,dr=(u.dp||[]).filter(d=>d.y===G.yr);if(!O.moved&&(mine.length||aa||dr.length))h+=`<p class="sm">${mine.length?`Awards: ${mine.map(x=>`<b>${esc(x.n)}</b> (${esc(x.a)})`).join(', ')}. `:''}${aa?`${aa} All-American${aa>1?'s':''}. `:''}${dr.length?`${dr.length} player${dr.length>1?'s':''} drafted${dr[dr.length-1].rd===1?`, led by first-rounder ${esc(dr[dr.length-1].n)}`:''}. `:''}<button class="lnk" data-a="tab" data-v="hist">See history</button></p>`;
  if(A&&A.heis)h+=`<p class="sm">Heisman Trophy: <b>${esc(A.heis.n)}</b>, ${A.heis.p}, ${esc(TM(A.heis.t).nm)}.</p>`;
  const cy=O.cy;if(cy&&cy.ext&&!O.moved)h+=`<p class="good sm">The school offers a ${cy.ext.yrs}-year extension at ${money(cy.ext.sal)} a year. <button data-a="ext" style="min-height:36px;padding:4px 10px">Sign extension</button></p>`;else if(cy&&cy.note==='renewed')h+='<p class="sm">Your contract ran out; the school renewed it for two more years.</p>';
  if(isHC()&&(G.co.vac||[]).length)h+=`<p class="bad sm">Your ${G.co.vac.join(' and ')} job is open. <button class="lnk" data-a="tab" data-v="coach">Hire on the Coach tab</button></p>`}
 if(O.fired)h+=`<p class="bad"><b>You've been fired.</b> Two straight seasons well below expectations. Take one of these jobs to keep coaching.</p>`;
 else if(O.hot)h+=`<p class="bad">You're on the hot seat. Another season well below expectations and you're out.</p>`}
 if(!O.moved&&isHC()){const D=u.ro.filter(p=>p.lv===2);if(D.length)h+=`<h3>Declared for the NFL Draft</h3><p class="sm">The draft happens when the next season starts. You get one pitch per player: pay him NIL (costs 1.25× his market value) or promise a starting job. Loyal and team-first players listen; draft-focused ones and projected first-rounders rarely do.${trust()<1?` Broken promises have cost you credibility (${Math.round(trust()*100)}%).`:''}</p><table>${D.map(p=>{const c=Math.round(mval(p,u)*1.25);return`<tr><td>${plink(p)} <span class="sm mut">${p.p} · ${p.o} · ${PER[perOf(p)]}</span></td><td class="r">${p.ask?'<span class="sm mut">Pitched</span>':`<button data-a="conv" data-v="${p.i}:nil" ${G.fin.nil<c||openSlots(u)<=0?'disabled':''} style="min-height:36px;padding:4px 8px">NIL ${money(c)} · ${Math.round(retChance(p,u,'nil')*100)}%</button> <button data-a="conv" data-v="${p.i}:start" ${openSlots(u)<=0?'disabled':''} style="min-height:36px;padding:4px 8px">Start · ${Math.round(retChance(p,u,'start')*100)}%</button>`}</td></tr>`}).join('')}</table>`}
 if(O.dep&&!O.moved){const d=O.dep,lost=d.portal.map(RC).filter(Boolean);h+=`<h3>Roster turnover</h3><p class="sm">${d.grad} graduated, ${d.draft} declared for the draft, ${lost.length} entered the transfer portal${lost.length?': '+lost.slice(0,8).map(r=>`${r.p} ${esc(r.n)} (${r.o})`).join(', ')+(lost.length>8?'…':''):''}. ${openSlots(u)} open spots of ${ROSTER}.</p>`+(portalOpen()?`<div class="row"><button data-a="tab" data-v="recruit">Transfer portal (round ${G.prd} of 3)</button><button data-a="portal">Next portal round</button></div>`:`<p class="sm">Portal closed. Incoming transfers: ${portalOf(u).length}.</p>`)}
 if(O.offers.length){h+=`<h3>${O.fired?'Job offers':'Other schools want you'}</h3>`+O.offers.map((o,i)=>{const t=TM(o.id);return`<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding:8px 0"><span><b>${ROLES[o.r]}</b> · ${tn(t,false)} <span class="mut sm">${t.dv} ${esc(cfShort(t.cf))} · prestige ${t.pr} · about ${money(o.r==='HC'?hcSal(t):coordSal(t,Math.min(92,62+G.co.lvl)))} a year</span></span><button data-a="job" data-v="${i}">Take job</button></div>`}).join('')}
 h+=`<div class="row" style="margin-top:12px"><button class="pri" data-a="nextseason" ${O.fired&&!O.moved?'disabled':''}>Start ${G.yr+1} season</button></div><p class="note">Starting the season finishes any portal rounds left, then seniors graduate, players develop, and signees and transfers join the roster. Spend coach points and school money before you start.</p></div>`;
 const sg=O.cls.map(RC).filter(Boolean);if(sg.length&&!O.moved)h+=`<div class="card"><h3>Signing class</h3><table><tr><th>Player</th><th>Pos</th><th>${esc(SV().n)}</th><th class="r">OVR</th></tr>${sg.map(r=>`<tr><td>${esc(r.n)}</td><td>${r.p}</td><td><span class="stars">${'★'.repeat(r.st)}</span> ${r.svr||''}</td><td class="r">${r.o}</td></tr>`).join('')}</table></div>`;
 return h}
function homeV(){const u=UT(),cr=commitsOf(u),ur=unitRanks(u);
 const roleStat=role()==='OC'?`<div><b>${u.gp?(u.pf/u.gp).toFixed(1):'–'}</b>Points a game${u.gp?' · '+ord(ur.off):''}</div>`:role()==='DC'?`<div><b>${u.gp?(u.pa/u.gp).toFixed(1):'–'}</b>Allowed a game${u.gp?' · '+ord(ur.def):''}</div>`:`<div><b>${money(G.fin.cash)}</b>Funds</div><div><b>${money(G.fin.nil)}</b>NIL budget</div>`;
 let h=`<section class="hero"><h1>${rkS(u)}${esc(u.nm)}</h1><div class="sub">${ROLES[role()]} ${esc(G.co.n)} · Level ${G.co.lvl} ${esc(TREES.find(t=>t.id===G.co.arch).n)} · ${u.dv} ${esc(u.cf)}</div>
 <div class="stats"><div><b>${recS(u)}</b>Record</div>${u.cf!=='Independent'?`<div><b>${u.cw}-${u.cl}</b>Conference</div>`:''}<div><b>${u.r.ovr}</b>Team OVR</div><div><b>${u.pr}</b>Prestige</div>${roleStat}<div><b>${cr.length}</b>Commits</div>${u.inc?`<div><b>${u.inc.hs+u.inc.tr}</b>Last class (${u.inc.hs} HS, ${u.inc.tr} transfers)</div>`:''}</div></section>
 <div class="grid2"><div>${nextGameCard()}${inviteCard()}${G.wk<=2&&G.ph!=='off'?previewCard(false):''}${G.co.pickArch?'<div class="card"><h3>Pick your head-coach archetype</h3><p class="sm">You were promoted. Choose an archetype on the Coach tab.</p><button class="pri" data-a="tab" data-v="coach">Choose archetype</button></div>':''}${injCard()}${watchCard()}<div class="card"><h3>Coach progress</h3>${xpBar()}${G.co.cp?'<div class="row" style="margin-top:8px"><button data-a="tab" data-v="coach">Spend coach points</button></div>':''}</div></div><div>`;
 if(recruitOpen()&&isHC())h+=`<div class="card"><h3>Recruiting</h3><p class="sm">${G.rp} of ${rpMax()} points left this week · ${offersUsed()}/${OFFMAX} offers · ${Math.max(0,openSlots(u))} open scholarships · ${money(G.fin.nil)} NIL available</p><div class="row"><button data-a="tab" data-v="recruit">Recruiting board</button><button data-a="autorec">Auto-spend points</button></div>${arSel()}</div>`;
 if(G.dev&&G.wk<=2)h+=`<div class="card"><h3>Offseason development</h3>${G.dev.map(d=>`<div class="row sm" style="justify-content:space-between"><span>${d.p} ${esc(d.n)} <span class="mut">${DT[d.dt||0]}${d.pt?` · played ${d.pt}%`:''}</span></span><span><b class="${d.d>=0?'good':'bad'}">${d.d>=0?'+':''}${d.d}</b> → ${d.o}</span></div>`).join('')}</div>`;
 h+=`<div class="card"><h3>News</h3><ul class="log">${G.news.map(n=>`<li>${esc(n)}</li>`).join('')||'<li class="mut">Nothing yet.</li>'}</ul></div></div></div>`;return h}

/* game view */
function gameV(){const L=G.live,gs=L.gs,us=L.side,H=TM(gs.h),A=TM(gs.a),onO=gs.pos===us,rl=role(),mine=rl==='HC'||(rl==='OC'&&onO)||(rl==='DC'&&!onO);
 const x=gs.pos===0?gs.ball:100-gs.ball,fdx=gs.pos===0?Math.min(100,gs.ball+gs.togo):Math.max(0,100-gs.ball-gs.togo),pc=v=>(10+v)/120*100;
 const spot=gs.ball===50?'Midfield':gs.ball<50?gs.ab[gs.pos]+' '+gs.ball:gs.ab[1-gs.pos]+' '+(100-gs.ball);
 const dn=['1st','2nd','3rd','4th'][gs.down-1]+' & '+(gs.ball+gs.togo>=100?'Goal':gs.togo);
 const side=(t,i)=>`<div class="side ${i?'r':''}"><span class="ab" style="background:${t.c};color:${txt(t.c)}">${esc(t.ab)}</span><span class="ps ${gs.pos===i&&!gs.over?'on':''}"></span><span class="sc">${gs.s[i]}</span></div>`;
 let h=`<div class="sb"><div class="sbt">${side(H,0)}<div class="clock">${gs.over?'FINAL':gs.ot?'OT '+gs.ot:'Q'+gs.q+'<small>'+clk(gs.clk)+'</small>'}${gs.over&&gs.ot?'<small>OT</small>':''}</div>${side(A,1)}</div>
 ${gs.over?'':`<div class="situ">${dn} · ${esc(spot)}</div>`}
 <div class="field"><div class="ez" style="left:0;background:${H.c}"></div><div class="ez" style="right:0;background:${A.c}"></div>${gs.over?'':`<div class="los" style="left:${pc(x)}%"></div><div class="fd" style="left:${pc(fdx)}%"></div><div class="ball" style="left:${pc(x)}%"></div>`}</div></div>
 <p class="last">${esc(gs.last)}</p>`;
 if(gs.over){const won=gs.s[us]>gs.s[1-us];h+=`<div class="card"><h2 class="${won?'good':'bad'}">${won?'Victory!':'Defeat.'}</h2><button class="pri" data-a="done">Back to the office</button></div>`+boxHTML({qs:gs.qs,sc:gs.sc,st:gs.st,ot:gs.ot},gs.h,gs.a)}
 else if(!mine){h+=`<h3>The ${onO?'offense':'defense'} is on the field</h3><p class="sm mut">The ${onO?'offensive':'defensive'} coordinator is calling these plays. You're up when the ball changes hands.</p><div class="row" style="margin-bottom:12px"><button class="pri" data-a="aip">Next play</button><button data-a="aiu">Skip to my unit</button><button data-a="sime">Sim to final</button></div>`}
 else{const fd=117-gs.ball,fp=Math.round(Math.min(.99,fgP(fd,gs.rt[gs.pos].k)+(gs.x?gs.x[gs.pos].kb:0))*100);
  h+=onO?`<h3>Offense: call the play</h3><div class="calls">
   <button data-a="off" data-v="inside">Inside run<small>Steady, safe yards</small></button><button data-a="off" data-v="outside">Outside run<small>Boom or bust</small></button>
   <button data-a="off" data-v="short">Short pass<small>High percentage, beats the blitz</small></button><button data-a="off" data-v="deep">Deep shot<small>Big play, risky</small></button>
   <button data-a="off" data-v="pa">Play action<small>Punishes a stacked box${sk('setup')?' · Setup Artist':''}</small></button>
   ${gs.down===4&&!gs.ot?`<button data-a="off" data-v="punt">Punt<small>Flip the field</small></button>`:''}${fd<=60?`<button data-a="off" data-v="fg">Field goal<small>${fd} yds · ~${fp}%</small></button>`:''}</div>`
  :`<h3>Defense: call the front</h3><div class="calls">
   <button data-a="def" data-v="run">Stop the run<small>Load the box</small></button><button data-a="def" data-v="bal">Balanced<small>No big weakness</small></button>
   <button data-a="def" data-v="pass">Cover the pass<small>Drop eight, more picks</small></button><button data-a="def" data-v="blitz">Blitz<small>Sacks, but can get burned</small></button></div>`;
  h+=`<div class="row" style="margin-bottom:12px"><button data-a="simd">Sim this drive</button><button data-a="sime">Sim to final</button></div>`}
 h+=`<div class="card"><h3>Play by play</h3><ul class="log">${gs.log.slice(0,40).map(l=>`<li class="${l.b?'big':''}"><span class="q">${l.q} ${l.c}</span>${esc(l.t)}</li>`).join('')}</ul></div>`;return h}
function boxHTML(b,h,a){const H=TM(h),A=TM(a),q=i=>b.qs[i].slice(0,b.ot?5:4);
 return`<div class="card"><h3>Box score</h3>${b.env&&!b.env.n?`<p class="sm mut">${esc(wxTxt(b.env))}</p>`:''}<div class="scroll"><table><tr><th>Team</th><th>1</th><th>2</th><th>3</th><th>4</th>${b.ot?'<th>OT</th>':''}<th class="r">T</th></tr>
 ${[H,A].map((t,i)=>`<tr><td>${tn(t,false)}</td>${q(i).map(x=>`<td>${x}</td>`).join('')}<td class="r"><b>${b.qs[i].reduce((s,x)=>s+x,0)}</b></td></tr>`).join('')}</table></div>
 <table style="margin-top:10px"><tr><th>Stat</th><th class="r">${esc(H.ab)}</th><th class="r">${esc(A.ab)}</th></tr>
 ${[['Passing yds','py'],['Rushing yds','ry'],['First downs','fd'],['Turnovers','to']].map(([l,k])=>`<tr><td>${l}</td><td class="r">${b.st[0][k]}</td><td class="r">${b.st[1][k]}</td></tr>`).join('')}</table>${b.ld?`<h3 style="margin-top:10px">Leaders</h3>${[H,A].map((t,i)=>`<p class="sm"><b>${esc(t.ab)}</b> ${b.ld[i].filter(Boolean).map(esc).join(' · ')}</p>`).join('')}`:''}<table>
 <tr><td>Total yds</td><td class="r"><b>${b.st[0].py+b.st[0].ry}</b></td><td class="r"><b>${b.st[1].py+b.st[1].ry}</b></td></tr></table>
 <h3 style="margin-top:14px">Scoring</h3><ul class="log">${b.sc.map(s=>`<li><span class="q">${s.q}</span>${esc(s.t)} <span class="mut sm">(${esc(s.sc)})</span></li>`).join('')||'<li class="mut">No scoring.</li>'}</ul></div>`}

function schedV(){const rows=[],u=UT();for(let w=1;w<=17;w++)(G.sch[w]||[]).forEach((g,i)=>{if(g.h!==G.ut&&g.a!==G.ut)return;const home=g.h===G.ut,o=TM(home?g.a:g.h);
  const wl=w<=12?w:g.k==='bowl'?'Bowl':g.k==='ccg'?'Conf':['R1','R2','QF','SF','Final'][w-13];
  rows.push(`<tr class="${w===G.wk&&G.ph!=='off'?'me':''}"><td>${wl}</td><td>${g.n||home?'vs':'at'} ${tn(o)}${o.dv!==u.dv?` <span class="tag">${o.dv}</span>`:''}${g.mg?` <span class="tag">${home?'Pays ':'Earns '}${money(g.mg)}</span>`:''}${g.rv!=null&&G.rv[g.rv]?` <span class="tag" style="border-color:var(--bad)">${esc(G.rv[g.rv].nm)}</span>`:''}</td><td class="r">${g.done?`<button data-a="box" data-v="${w}:${i}" style="min-height:36px;padding:4px 10px"><b class="${winner(g)===G.ut?'good':'bad'}">${winner(g)===G.ut?'W':'L'}</b> ${home?g.hs:g.as}-${home?g.as:g.hs}${g.ot?' OT':''}</button>`:'<span class="mut">—</span>'}</td></tr>`)});
 let h=`<div class="grid2"><div class="card"><h2>${esc(u.nm)} schedule</h2><table><tr><th>Wk</th><th>Opponent</th><th class="r">Result</th></tr>${rows.join('')}</table></div><div>`;
 if(ui.box){const [w,i]=ui.box,g=G.sch[w]&&G.sch[w][i];if(g&&g.box)h+=boxHTML(g.box,g.h,g.a)}
 const wk=G.ph==='off'?17:G.wk;let S=G.sch[wk]||[];const rk25=t=>t.dv===u.dv&&t.rk<=25;
 if(ui.gf==='top')S=S.filter(g=>rk25(TM(g.h))||rk25(TM(g.a))||g.h===G.ut||g.a===G.ut||(g.k==='po'&&g.dv===u.dv)||g.k==='ccg'||g.bn==='Celebration Bowl'||(TM(g.a).dv==='FCS'&&TM(g.h).dv==='FBS'&&g.done&&g.as>g.hs));
 else if(ui.gf==='conf')S=S.filter(g=>TM(g.h).cf===u.cf||TM(g.a).cf===u.cf);else if(ui.gf==='mg')S=S.filter(g=>g.mg&&TM(g.a).dv==='FCS');
 h+=`<div class="card"><h3>${esc(WKN(wk))}</h3><div class="filters"><select data-s="gf" aria-label="Which games">${[['top','Top 25, playoffs & yours'],['conf','My conference'],['mg','FCS money games'],['all','All games']].map(([v,l])=>`<option value="${v}" ${ui.gf===v?'selected':''}>${l}</option>`).join('')}</select></div>
 <table>${S.map(g=>`<tr class="${g.h===G.ut||g.a===G.ut?'me':''}"><td>${tn(TM(g.a))}<br>${tn(TM(g.h))}${g.bn?` <span class="tag">${esc(g.bn)}</span>`:g.k==='po'?` <span class="tag">${g.dv} playoff</span>`:g.mg?` <span class="tag">${money(g.mg)} guarantee</span>`:''}</td><td class="r">${g.done?`${g.as}<br>${g.hs}`:'<span class="mut">TBD</span>'}</td></tr>`).join('')||'<tr><td class="mut">No games to show.</td></tr>'}</table></div>`;
 const bd=ui.bdv||u.dv;
 if(G.bk[bd])h+=`<div class="card"><h3>${bd} playoff bracket</h3><div class="row" style="margin-bottom:8px"><button data-a="bdv" data-v="${bd==='FBS'?'FCS':'FBS'}">Show ${bd==='FBS'?'FCS':'FBS'} bracket</button></div><p class="sm mut">Seeds: ${G.bk[bd].seeds.map((id,i)=>`${i+1}. ${esc(TM(id).ab)}`).join(' · ')}</p>${[13,14,15,16,17].map(w=>`<p class="sm" style="margin-bottom:2px"><b>${['First round','Second round','Quarterfinals','Semifinals','Championship'][w-13]}</b></p>`+(poGames(w,bd).map(g=>`<div class="sm">${tn(TM(g.h),false)} ${g.done?g.hs:''} — ${g.done?g.as:''} ${tn(TM(g.a),false)}</div>`).join('')||'<div class="sm mut">TBD</div>')).join('')}</div>`;
 return h+'</div></div>'}

function riskCard(){if(!isHC()||G.ph==='off')return'';const u=UT(),M=riskMap(u),L=[...M].filter(([p,r])=>r>=.1).sort((a,b)=>b[1]-a[1]).slice(0,10);
 return`<div class="card"><h3>Portal watch</h3><p class="sm">Players most likely to enter the transfer portal after the season: good backups stuck behind starters, and standouts who could play at a higher level. Spend NIL to keep them happy (cuts their risk by 80%), or promise a starting job next season. A promise is free, but if he starts less than half of next season's games, chemistry drops, he's likely to leave, and future promises are less believed. NIL available: <b>${money(G.fin.nil)}</b>.</p>
 <table>${L.map(([p,r])=>{const i=u.ro.indexOf(p),c=retainCost(p);return`<tr><td>${p.p} ${esc(pnm(p))}<br><span class="sm mut">OVR ${p.o} · ${['','Yr 1','Yr 2','Yr 3','Yr 4','Yr 5'][p.y]}</span></td><td class="r"><b class="${r>=.2?'bad':''}">${Math.round(r*100)}%</b></td><td class="r">${p.keep?(p.prom?'<span class="tag">Promised start</span>':'<span class="tag">Kept</span>'):`<button data-a="keep" data-v="${i}" ${G.fin.nil<c?'disabled':''} style="min-height:40px;padding:4px 10px">Keep ${money(c)}</button> <button data-a="promise" data-v="${p.i}" style="min-height:40px;padding:4px 10px">Promise start</button>`}</td></tr>`}).join('')||'<tr><td class="mut">No one looks likely to leave.</td></tr>'}</table></div>`}

/* ---------- feature UI: depth chart, player cards, staff, NIL, history ---------- */
const SLN={QB:'QB',RB:'RB',WR:'WR',TE:'TE',OL:'OL',DT:'DT',DE:'DE',DL3:'DL',OLB:'OLB',LB:'LB',CB:'CB',NB:'Nickel',S:'S',K:'K',P:'P'};
const OLN=['LT','LG','C','RG','RT'];
const plink=p=>`<button class="lnk" data-a="pv" data-v="${p.i}">${esc(pnm(p))}</button>`;
const canO=()=>isHC()||role()==='OC',canD=()=>isHC()||role()==='DC';
function slotLabels(t){const S=slotsOf(t),c={},ol=[];return S.map(([sd,k,key])=>{if(k==='OL'){ol.push(key);return[sd,k,key,OLN[ol.length-1]||'OL']}c[k]=(c[k]||0)+1;const n=S.filter(x=>x[1]===k&&x[0]===sd).length;return[sd,k,key,SLN[k]+(n>1?' '+c[k]:'')]})}

function watchCard(){if(G.ph==='off'||G.wk<2)return'';const dv=UT().dv,W=heisWatch(5,dv);if(!W.length)return'';
 return`<div class="card"><h3>${dv==='FBS'?'Heisman watch':'Walter Payton Award watch'}</h3><table>${W.map((h,i)=>`<tr class="${h.t.id===G.ut?'me':''}"><td>${i+1}</td><td>${plink(h.p)} <span class="sm mut">${h.p.p} · ${esc(h.t.ab)} ${recS(h.t)}</span><br><span class="sm">${esc(lineOf(h.p))}</span></td><td class="r"><b>${Math.max(1,Math.round(h.od*100))}%</b></td></tr>`).join('')}</table><p class="note">Odds come from production, team record and ranking${dv==='FBS'?', and Power 4 schedules get a bump':''}. Awards are handed out after the season.</p></div>`}
function injCard(){const u=UT(),L=injList(u);if(!L.length)return'';return`<div class="card"><h3>Injury report</h3><table>${L.slice(0,10).map(p=>`<tr><td>${plink(p)} <span class="sm mut">${p.p} · ${p.o}</span><br><span class="sm">${esc(p.injt||'')}</span></td><td class="r sm ${p.inj===99?'bad':''}">${p.inj===99?'Out for season':'Out '+p.inj+' wk'}${p.mh?'<br>Medical hardship':''}</td></tr>`).join('')}</table><p class="note">Injured players can't play; the depth chart fills their spot automatically. A season-ending injury in the first four games earns a medical hardship year, so the player doesn't lose eligibility.</p></div>`}
function depthV(){const u=UT(),L=u.lu||lineup(u),act=u.ro.filter(p=>(!p.lv||G.ph!=='off')&&!p.inj),so=OFF[u.sch.o],sd=DEF[u.sch.d],S=staffOf(u);
 const fitTag=(sc,st)=>st&&!st.u&&!st.vac?(st.sc===sc?' <span class="tag good">Coordinator\'s scheme</span>':` <span class="tag bad">Not your ${st.r||''} coordinator's scheme</span>`):'';
 const sel=(side,k,key,lab)=>{const cur=L[key],ok=side==='o'?canO():side==='d'?canD():isHC()||role()!=='DC'&&role()!=='OC'||true;const el=act.map(p=>[p,eff(p,side,k,u)]).filter(([,v])=>v>-99).sort((a,b)=>b[1]-a[1]).slice(0,10);
  if(cur!=null&&!el.some(([p])=>p.i===cur)){const p=PP(cur);if(p)el.unshift([p,eff(p,side,k,u)])}
  const cp=PP(cur);return`<tr><td class="sm"><b>${lab}</b></td><td>${ok?`<select data-s="dc:${key}" aria-label="${lab} starter" style="max-width:100%">${el.map(([p,v])=>`<option value="${p.i}" ${p.i===cur?'selected':''}>${Math.round(v)} · ${esc(pnm(p))} · ${p.p===(side==='s'?k:slotDef(side,k,u).e[0])?'':p.p+' '}${esc(mold(p))}</option>`).join('')}</select>`:cp?esc(pnm(cp)):'—'}</td><td class="r">${cp?`<b>${Math.round(eff(cp,side,k,u))}</b>${cp.p!==(side==='s'?k:slotDef(side,k,u).e[0])&&!(k==='NB'&&cp.p==='S')?' <span class="tag">out of position</span>':''}`:''}</td></tr>`};
 const SL=slotLabels(u),tbl=side=>`<table><tr><th>Slot</th><th>Starter</th><th class="r">Fit OVR</th></tr>${SL.filter(x=>x[0]===side).map(([sd2,k,key,lab])=>sel(sd2,k,key,lab)).join('')}</table>`;
 return`<div class="card"><h2>Schemes</h2><div class="grid2"><div><label class="sm" for="scho"><b>Offense</b></label><div class="filters"><select id="scho" data-s="scho" ${canO()?'':'disabled'}>${Object.keys(OFF).map(k=>`<option value="${k}" ${u.sch.o===k?'selected':''}>${OFF[k].n}</option>`).join('')}</select></div><p class="sm">${esc(so.d)}${fitTag(u.sch.o,S.o&&{...S.o,r:'offensive'})}</p></div>
 <div><label class="sm" for="schd"><b>Defense</b></label><div class="filters"><select id="schd" data-s="schd" ${canD()?'':'disabled'}>${Object.keys(DEF).map(k=>`<option value="${k}" ${u.sch.d===k?'selected':''}>${DEF[k].n}</option>`).join('')}</select></div><p class="sm">${esc(sd.d)}${fitTag(u.sch.d,S.d&&{...S.d,r:'defensive'})}</p></div></div>
 <div class="row"><button data-a="dcauto">Auto depth chart</button>${isHC()?`<button data-a="schstaff" ${u.lockS?'':'disabled'}>${u.lockS?"Run my coordinators' schemes":"Running coordinators' schemes"}</button>`:''}</div>
 <p class="note">Fit OVR is a player's rating in that slot: player molds fit some schemes better than others (a pocket passer loses value in the spread option; a dual threat gains), and anyone playing out of position loses 3 (a kicker or punter out of position loses 10). EDGE players line up at end in four-man fronts and at outside linebacker in a 3-4. Nickels are corners who can also cover the slot or play safety. Running a scheme your coordinator doesn't specialize in hurts staff sync. ${canO()&&canD()?'':'You set the side you coach; the head coach sets the other.'}</p></div>
 <div class="grid2"><div class="card"><h3>Offense · ${so.n}</h3>${tbl('o')}</div><div><div class="card"><h3>Defense · ${sd.n}</h3>${tbl('d')}</div><div class="card"><h3>Specialists</h3>${tbl('s')}</div></div></div>`}

function statLine(p,s){s=s||p.s||{};const o=[];if(s.att)o.push(`${s.cmp||0}/${s.att} passing, ${s.py||0} yds, ${s.ptd||0} TD, ${s.pi||0} INT`);if(s.car)o.push(`${s.car} carries, ${s.ry||0} yds, ${s.rtd||0} TD`);if(s.rec)o.push(`${s.rec} catches, ${s.rcy||0} yds, ${s.rctd||0} TD`);if(s.tk||s.sk||s.dint)o.push(`${s.tk||0} tackles, ${s.sk||0} sacks, ${s.dint||0} INT`);if(s.fga||s.xpa)o.push(`${s.fgm||0}/${s.fga||0} FG, ${s.xpm||0}/${s.xpa||0} XP`);if(s.pun)o.push(`${s.pun} punts, ${(s.puy/s.pun).toFixed(1)} avg`);return o.join(' · ')||'No stats yet'}
function pvV(){const p=PP(ui.pv);if(!p){ui.pv=null;return''}const t=PTM.get(p.i)!=null?TM(PTM.get(p.i)):UT(),me=t.id===G.ut,mv=mval(p,t);
 return`<div class="ov" role="dialog" aria-modal="true" aria-label="Player card"><div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${esc(pnm(p))}</h2><button data-a="pvx" aria-label="Close player card">Close</button></div>
 <p class="sm">${tn(t,false)} · #${p.no||'?'} · ${p.p} · ${esc(mold(p))} · Year ${p.y} of 5${(t.cap||[]).includes(p.i)?' · <b>Team captain</b>':p.cpt?` · captain ${p.cpt} season${p.cpt>1?'s':''}`:''}${p.inj?` · <span class="bad">${esc(p.injt||'injured')}, ${p.inj===99?'out for the season'+(p.mh?' (medical hardship: he keeps this year of eligibility)':''):'out '+p.inj+' week'+(p.inj>1?'s':'')}</span>`:''}${p.st?` · ${'★'.repeat(p.st)} recruit`:''}${p.tf?' · transfer':''}${p.wo?' · walk-on':''}</p>
 <div class="stats" style="color:inherit;margin-top:0"><div><b>${p.o}</b>OVR</div><div><b>${potL(p.pt)}</b>Potential</div><div><b>${DT[p.dt||0]}</b>Dev trait</div><div><b>${p.gs||0}</b>Starts</div></div>
 <p class="sm">Development timing: ${TMN[p.tm==null?1:p.tm]}${(p.aw||[]).length?' · <b>'+esc(p.aw.slice(-4).reverse().join(', '))+'</b>':''}${p.dr?` · Drafted ${p.dr.y}, round ${p.dr.rd}, pick ${p.dr.pk}`:''}</p>
 <p class="sm"><b>${PER[perOf(p)]}</b> · ${esc(PERD2[perOf(p)].split(': ')[1]||PERD2[perOf(p)])}${p.prom?` · <span class="tag">Promised a starting job in ${p.prom.y}</span>`:''}${p.pc&&p.pc>=G.yr?' · <span class="tag">Adjusting to new position (−2)</span>':''}</p>
 <div class="attrs">${(()=>{const v=avec(p),w=AW[p.p]||{},ks=[...Object.keys(w).sort((a,b)=>w[b]-w[a]),...AK.filter(k=>!w[k]&&['SPD','STR','AGI','AWR'].includes(k))];return ks.map(k=>{const x=v[AK.indexOf(k)];return`<div class="at"><span>${AN[k]}</span><div class="meter"><i style="width:${x}%;${x>=85?'':x<60?'background:var(--mut)':''}"></i></div><b>${x}</b></div>`}).join('')})()}</div>
 ${me&&isHC()&&canMove()?`<div class="filters"><select data-s="mv:${p.i}" aria-label="Change position"><option value="">Change position…</option>${POSL.filter(x=>x!==p.p).map(x=>`<option value="${x}">${x}: ${projAt(p,x)} OVR</option>`).sort((a,b)=>parseInt(b.split(': ')[1])-parseInt(a.split(': ')[1])).join('')}</select></div><p class="note" style="margin-top:0">Ratings at a new position come from his attributes. Most players need a season to adjust (−2); team-first players don't.</p>`:''}
 ${me&&isHC()?`<p class="sm">NIL deal <b>${money(p.nil||0)}</b> a year · market value ${money(mv)}${mv>20&&(p.nil||0)<mv?` <button data-a="pay" data-v="${p.i}" style="min-height:36px;padding:4px 10px">Pay market value (+${money(mv-(p.nil||0))})</button>`:''}</p>`:''}
 <h3>${G.yr} season</h3><p class="sm">${statLine(p)}</p>
 ${p.ct?`<h3>Career</h3><p class="sm">${statLine(p,(()=>{const c={...p.ct};for(const k of SK)c[k]=(c[k]||0)+((p.s||{})[k]||0);c.xpa=(p.ct.xpa||0);return c})())}</p>`:''}
 ${(p.hs||[]).length?`<table><tr><th>Year</th><th>Team</th><th>Line</th><th class="r">OVR</th></tr>${p.hs.map(h=>`<tr><td>${h.y}</td><td>${esc(h.t)}</td><td class="sm">${esc(h.ln)}</td><td class="r">${h.o}</td></tr>`).join('')}</table>`:''}</div></div>`}

function nilCard(){if(!isHC()||!G.fin)return'';const u=UT(),pr=payroll(u),L=u.ro.filter(p=>!p.lv).map(p=>[p,mval(p,u)]).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).slice(0,ui.nilAll?60:12);
 return`<div class="card"><h2>Roster NIL</h2><p class="sm">Payroll <b>${money(pr)}</b> a year · NIL budget ${money(G.fin.nil)}. Deals are paid from the NIL budget at the start of each season, after revenue sharing and collective money come in.</p>
 <table><tr><th>Player</th><th class="r">Deal</th><th class="r">Market</th><th></th></tr>${L.map(([p,v])=>`<tr><td>${plink(p)} <span class="sm mut">${p.p} · ${p.o}</span></td><td class="r ${(p.nil||0)<v*.7?'bad':''}">${money(p.nil||0)}</td><td class="r">${money(v)}</td><td class="r">${(p.nil||0)<v?`<button data-a="pay" data-v="${p.i}" style="min-height:36px;padding:4px 10px">Pay</button>`:'<span class="sm good">Paid</span>'}</td></tr>`).join('')}</table>
 <div class="row" style="margin-top:8px"><button data-a="autopay">Pay best players to market value</button><button data-a="nilall">${ui.nilAll?'Show fewer':'Show more'}</button></div>
 <p class="note">Market value depends on rating, position (quarterbacks and pass rushers cost most), recent awards and your division. Players paid below market are more likely to hit the transfer portal, especially at Mercenary programs; players paid in full rarely leave over money. Signees keep the NIL deal they were recruited with.</p></div>`}

const cmeta=c=>c&&!c.u&&!c.vac?`${almaOf(c)?esc(almaOf(c).ab)+(c.fp?' alum ('+c.fp.p+')':' alum'):''}${c.tr!=null?' · '+CTRAIT[c.tr]:''}${c.mentor&&!c.mentor.u&&c.mentor.n!=null?' · '+esc(FN[c.mentor.n>>8]+' '+LN[c.mentor.n&255])+' tree':c.mentor&&c.mentor.u?' · your tree':''}`:'';

function previewCard(full){const P=G.prev;if(!P||P.y!==G.yr)return'';const u=UT(),L=(arr,f)=>arr.map(f).join('');
 const row=(id,i)=>`<tr class="${id===G.ut?'me':''}"><td>${i+1}</td><td>${tn(TM(id),false)} <span class="sm mut">${esc(cfShort(TM(id).cf))}</span></td></tr>`;
 const top=full?P.poll:P.poll.slice(0,10);
 return`<div class="card" style="border-top:4px solid var(--tc)"><h2>${G.yr} Season Preview</h2><p class="sm">${u.dv==='FBS'?(P.u?`<b>${esc(u.nm)} opens at No. ${P.u}</b> in the preseason poll.`:`${esc(u.nm)} starts the year unranked.`):''}</p>
 <div class="grid2"><div><h3>Preseason Top ${top.length}</h3><table>${L(top,row)}</table>${full?'':'<button data-a="hp" data-v="prev" style="margin-top:6px">Full preview</button>'}</div>
 <div><h3>Heisman favorites</h3>${L(P.heis,h=>`<p class="sm"><b>${esc(h.n)}</b>, ${h.p}, ${esc(TM(h.t).ab)}<br><span class="mut">${esc(h.ln)}</span></p>`)}
 <h3>Games to circle</h3>${L(P.games.slice(0,full?6:3),g=>`<p class="sm">Week ${g.w}: ${tn(TM(g.a),false)} at ${tn(TM(g.h),false)}${(G.rv||[]).find(r=>(r.a===g.h&&r.b===g.a)||(r.a===g.a&&r.b===g.h))?' <span class="tag">Rivalry</span>':''}</p>`)||'<p class="sm mut">No top-25 showdowns on the slate.</p>'}
 ${full?`<h3>Conference favorites</h3>${L(Object.entries(P.cf),([c,id])=>`<p class="sm">${esc(c)}: ${tn(TM(id),false)}</p>`)}
 <h3>Breakout candidates</h3>${L(P.brk,b=>`<p class="sm">${esc(b.n)}, ${b.p}, ${esc(TM(b.t).ab)} <span class="mut">(OVR ${b.o})</span></p>`)}
 <h3>Coaches on the hot seat</h3>${L(P.hot,id=>`<p class="sm">${esc(hcName(TM(id).hc))}, ${tn(TM(id),false)} <span class="mut">(${TM(id).hc.w}-${TM(id).hc.l})</span></p>`)||'<p class="sm mut">Nobody, yet.</p>'}
 <h3>FCS preseason Top 10</h3><table>${L(P.fpoll,row)}</table>`:''}</div></div></div>`}
function trophyCard(){const u=UT(),T=(G.rv||[]).filter(r=>(r.a===u.id||r.b===u.id)&&trophyFor(r));if(!T.length)return'';return`<div class="card"><h3>Rivalry trophies</h3><table>${T.map(r=>{const o=r.a===u.id?r.b:r.a;return`<tr><td><b>${esc(r.tr)}</b><br><span class="sm">vs ${tn(TM(o),false)}${r.born?` · since ${r.born+1}`:''}</span></td><td class="r sm">${r.hold!=null?`Held by <b>${esc(TM(r.hold).ab)}</b>${r.hs>1?` (${r.hs} straight)`:''}`:'Up for grabs'}<br>Series ${r.w[u.id]||0}-${r.w[o]||0}${r.best&&r.best.n>=3?` · longest streak ${r.best.n} (${esc(TM(r.best.t).ab)})`:''}</td></tr>`}).join('')}</table></div>`}
function almaCard(){const c=G.co;return`<div class="card"><h3>Your alma mater</h3>${c.alma!=null?`<p class="sm">${tn(TM(c.alma),false)}${atAlma()?' · <b class="good">You coach here: extra fire on game day, a recruiting boost and a patient AD.</b>':''}</p>`:`<p class="sm">You haven't set one. You can pick it once.</p><div class="filters"><select data-s="setalma" aria-label="Alma mater"><option value="">Choose…</option>${[...G.teams].sort((a,b)=>a.nm.localeCompare(b.nm)).map(t=>`<option value="${t.id}">${esc(t.nm)}</option>`).join('')}</select></div>`}</div>`}
function treeCard(){const mine=(G.tree&&G.tree.you)||[];const T=Object.entries(G.tree||{}).filter(([k])=>k!=='you').sort((a,b)=>b[1].length-a[1].length).slice(0,5);
 return`<div class="card"><h3>Coaching trees</h3>${mine.length?`<p class="sm"><b>Your tree:</b> ${mine.map(d=>`${esc(d.n)} (${esc(TM(d.t).ab)}, ${d.y})`).join(', ')}</p>`:'<p class="sm mut">None of your assistants has become a head coach yet. Hire well and win, and other schools will come for them.</p>'}
 ${T.length?`<table>${T.map(([k,L])=>`<tr><td class="sm"><b>${esc(L[0].mn)}</b></td><td class="sm">${L.slice(0,4).map(d=>`${esc(d.n)} (${esc(TM(d.t).ab)})`).join(', ')}${L.length>4?' …':''}</td></tr>`).join('')}</table>`:''}
 <p class="note">Assistants who become head coaches join their mentor's tree. Coaches have alma maters: some take pride in building their old school (they jump at the job, rarely leave it, and their teams play with extra fire), climbers treat every job as a stepping stone, and the rest weigh each job on its merits. Fired coaches and former players who go into coaching wait in the free-agent pool.</p></div>`}
function carouselCard(){const M=(G.cmoves||[]).filter(m=>TM(m.t).dv==='FBS').sort((a,b)=>TM(b.t).pr-TM(a.t).pr).slice(0,14);if(!M.length)return'';return`<div class="card"><h3>Coaching carousel</h3><table>${M.map(m=>`<tr><td>${tn(TM(m.t),false)}</td><td class="sm">${esc(m.out)} (${m.why}${m.rec?', '+m.rec:''}${m.bo?', '+money(m.bo)+' buyout':''})<br>→ ${m.inn?esc(m.inn):'<i>job still open</i>'}</td></tr>`).join('')}</table><p class="note">Every head coach and coordinator in the game earns XP from wins, titles, recruiting and their unit's performance, levels up, and spends skill points just like you. Coaches who miss expectations or run programs into deficits get fired; successful coordinators and Group of Six head coaches get hired up.</p></div>`}
function staffCard(){const u=UT(),S=staffOf(u),sy=syncOf(u),se=staffEdge(u);
 const row=(lab,c,sch)=>c?`<tr><td><b>${lab}</b><br><span class="sm">${c.u?'You':esc(snm(c))}${c.vac?' <span class="tag bad">Vacant</span>':''}</span></td><td class="sm">${sch?esc(sch):''}<br>${PERS[c.pe]}${c.sk&&!c.u?'<br><span class="mut">'+esc(hcTop(c))+'</span>':''}${cmeta(c)?'<br><span class="mut">'+cmeta(c)+'</span>':''}</td><td class="r sm">${c.vac?'—':`Lv ${c.u?G.co.lvl:(c.lvl||c.lv)}`}<br>${c.u?'':money(c.sal||0)}</td></tr>`:'';
 const hcRow=`<tr><td><b>Head coach</b><br><span class="sm">${isHC()?'You':'Program HC'}</span></td><td class="sm">${PERS[S.h??0]}</td><td></td></tr>`;
 let h=`<div class="card"><h2>Coaching staff</h2><table>${hcRow}${row('Offensive coordinator',S.o,S.o&&OFF[S.o.sc]?OFF[S.o.sc].n:'')}${row('Defensive coordinator',S.d,S.d&&DEF[S.d.sc]?DEF[S.d.sc].n:'')}</table>
 <div class="rbar" style="margin-top:8px"><span>Staff sync ${gl(sy)}</span><div class="meter"><i style="width:${sy*100}%"></i></div><b>${Math.round(sy*100)}</b></div>
 <p class="sm">Game-day effect: offense ${se.o>=0?'+':''}${se.o.toFixed(1)}, defense ${se.d>=0?'+':''}${se.d.toFixed(1)}.</p>
 <p class="note">Sync rises when personalities mesh (a Players' coach and a Developer work well together; an Innovator and a Grinder clash), when each coordinator runs the scheme he specializes in, the longer the staff stays together, and when the head coach's style fits the program philosophy. High sync also helps development and chemistry. ${PERS.map((n,i)=>`${n}: ${PERD[i].toLowerCase()}.`).join(' ')}</p></div>`;
 if(isHC()&&(G.ph==='off'||(G.co.vac||[]).length)&&(G.cpool||[]).length)h+=`<div class="card"><h3>Coordinator market</h3>${(G.co.vac||[]).length?`<p class="bad sm">Vacancy: ${G.co.vac.join(', ')}. If you don't hire, your AD fills it when the season starts.</p>`:'<p class="sm">You can replace a coordinator; the old one gets half a year\'s salary as severance.</p>'}
 <table>${G.cpool.map((c,i)=>`<tr><td><b>${c.r}</b> ${esc(snm(c))}<br><span class="sm">${c.r==='OC'?OFF[c.sc].n:DEF[c.sc].n} · ${PERS[c.pe]}${c.fa?' · <b>free agent</b>':''}<br><span class="mut">${cmeta(c)}</span></span></td><td class="r sm">Lv ${c.lv}<br>${money(c.sal)}</td><td class="r"><button data-a="hire" data-v="${i}" style="min-height:36px;padding:4px 10px">Hire</button></td></tr>`).join('')}</table></div>`;
 const c=G.co.ct;if(c)h+=`<div class="card"><h3>Your contract</h3><p class="sm"><b>${money(c.sal)}</b> a year · ${c.yrs} year${c.yrs===1?'':'s'} left · career earnings ${money(G.co.earn||0)}</p><p class="note">Winning earns extension offers with raises once two or fewer years remain. A contract that runs out after a bad season is not renewed. Coordinator salaries come out of the program budget.</p></div>`;
 return h}

function leadersCard(){const dv=ui.rdv||UT().dv,k=ui.lk||'py',P=[];for(const t of G.teams)if(t.dv===dv)for(const p of t.ro)if(p.s&&p.s[k])P.push([p,t]);P.sort((a,b)=>b[0].s[k]-a[0].s[k]);
 return`<div class="card"><h2>${dv} stat leaders</h2><div class="filters"><select data-s="lk" aria-label="Stat">${Object.keys(RBK).map(x=>`<option value="${x}" ${x===k?'selected':''}>${RBK[x]}</option>`).join('')}</select></div>
 <table><tr><th>#</th><th>Player</th><th class="r">${RBK[k]}</th></tr>${P.slice(0,15).map(([p,t],i)=>`<tr class="${t.id===G.ut?'me':''}"><td>${i+1}</td><td>${plink(p)} <span class="sm mut">${p.p} · ${esc(t.ab)}</span></td><td class="r">${p.s[k]}</td></tr>`).join('')||'<tr><td colspan="3" class="mut">No games played yet this season.</td></tr>'}</table></div>`}

function histV(){const u=UT(),pg=ui.hp||'prog';const sw=`<div class="row" style="margin-bottom:10px"><button class="${pg==='prog'?'pri':''}" data-a="hp" data-v="prog">${esc(u.nm)}</button><button class="${pg==='awards'?'pri':''}" data-a="hp" data-v="awards">Awards</button><button class="${pg==='league'?'pri':''}" data-a="hp" data-v="league">National history</button>${G.prev&&G.prev.y===G.yr?`<button class="${pg==='prev'?'pri':''}" data-a="hp" data-v="prev">Season preview</button>`:''}</div>`;
 if(pg==='prev')return sw+previewCard(true);
 if(pg==='awards'){const ys=Object.keys(G.aw||{}).map(Number).sort((a,b)=>b-a),live=G.ph!=='off'&&G.wk>=2;if(live&&ui.awy!==-1&&!(ui.awy&&G.aw&&G.aw[ui.awy]))ui.awy=-1;
  const yearSel=`<div class="filters"><select data-s="awy" aria-label="Season">${live?`<option value="-1" ${ui.awy===-1?'selected':''}>${G.yr} award races (in progress)</option>`:''}${ys.map(v=>`<option value="${v}" ${v===ui.awy?'selected':''}>${v} season</option>`).join('')}</select></div>`;
  if(live&&ui.awy===-1){const W=heisWatch(5),Wf=heisWatch(3,'FCS'),RC0=awardRaces();return sw+yearSel+`<div class="grid2"><div><div class="card"><h2>Heisman watch</h2><table>${W.map((h,i)=>`<tr class="${h.t.id===G.ut?'me':''}"><td>${i+1}</td><td>${plink(h.p)} <span class="sm mut">${h.p.p} · ${esc(h.t.ab)} ${recS(h.t)}</span><br><span class="sm">${esc(lineOf(h.p))}</span></td><td class="r"><b>${Math.max(1,Math.round(h.od*100))}%</b></td></tr>`).join('')}</table></div><div class="card"><h3>Walter Payton Award watch (FCS)</h3><table>${Wf.map((h,i)=>`<tr class="${h.t.id===G.ut?'me':''}"><td>${i+1}</td><td>${plink(h.p)} <span class="sm mut">${h.p.p} · ${esc(h.t.ab)}</span><br><span class="sm">${esc(lineOf(h.p))}</span></td><td class="r"><b>${Math.max(1,Math.round(h.od*100))}%</b></td></tr>`).join('')}</table></div></div>
   <div class="card"><h3>Award races</h3><table>${RC0.map(([a,L])=>`<tr><td class="sm"><b>${esc(a)}</b></td><td class="sm">${L.map(([p,t],i)=>`${i+1}. ${plink(p)} (${esc(t.ab)})`).join('<br>')}</td></tr>`).join('')}</table></div></div>`}
  const y=ui.awy&&G.aw&&G.aw[ui.awy]?ui.awy:ys[0],A=y&&G.aw[y];if(!A)return sw+yearSel+'<div class="card"><p class="mut">Awards are handed out after the season.</p></div>';
  const tl=x=>`<b>${esc(x.n)}</b> <span class="sm">${x.p}, ${tn(TM(x.t),false)} · ${esc(x.ln)}</span>`;
  const uc=UT().cf,cps=A.cp&&A.cp[uc];return sw+yearSel+`
  <div class="grid2"><div><div class="card"><h2>${y} Heisman Trophy</h2>${A.heis?`<p>${tl(A.heis)}</p><h3>Finalists</h3>${A.fin.map(f=>`<p class="sm">${tl(f)}</p>`).join('')}`:''}</div>
  <div class="card"><h3>National awards</h3><table>${A.list.filter(x=>x.a!=='Heisman Trophy').map(x=>`<tr class="${x.t===G.ut?'me':''}"><td class="sm"><b>${esc(x.a)}</b></td><td class="sm">${esc(x.n)}, ${x.p}<br>${tn(TM(x.t),false)}</td></tr>`).join('')}
  ${cps?`<tr><td class="sm"><b>${esc(uc)} Offensive POY</b></td><td class="sm">${cps.o?esc(cps.o.n)+', '+cps.o.p+'<br>'+tn(TM(cps.o.t),false):''}</td></tr><tr><td class="sm"><b>${esc(uc)} Defensive POY</b></td><td class="sm">${cps.d?esc(cps.d.n)+', '+cps.d.p+'<br>'+tn(TM(cps.d.t),false):''}</td></tr>`:''}<tr><td class="sm"><b>FBS Coach of the Year</b></td><td class="sm">${tn(TM(A.FBScoy),false)}</td></tr><tr><td class="sm"><b>FCS Eddie Robinson Award</b></td><td class="sm">${tn(TM(A.FCScoy),false)}</td></tr></table></div></div>
  <div><div class="card"><h3>All-American first team</h3><table>${A.aa.map(x=>`<tr class="${x.t===G.ut?'me':''}"><td>${x.p}</td><td class="sm">${esc(x.n)} · ${esc(TM(x.t).ab)}</td></tr>`).join('')}</table></div>
  ${A.aaF?`<div class="card"><h3>FCS All-American first team</h3><table>${A.aaF.map(x=>`<tr class="${x.t===G.ut?'me':''}"><td>${x.p}</td><td class="sm">${esc(x.n)} · ${esc(TM(x.t).ab)}</td></tr>`).join('')}</table></div>`:''}${Object.entries(A.ac).map(([c,L])=>`<div class="card"><h3>All-${esc(c)} first team</h3><table>${L.map(x=>`<tr class="${x.t===G.ut?'me':''}"><td>${x.p}</td><td class="sm">${esc(x.n)} · ${esc(TM(x.t).ab)}</td></tr>`).join('')}</table></div>`).join('')}
  ${G.draft&&G.draft[y]?`<div class="card"><h3>${y+1} NFL Draft · first round</h3><table>${G.draft[y].map(d=>`<tr class="${d.t===G.ut?'me':''}"><td>${d.pk}</td><td class="sm">${esc(d.n)}, ${d.p} · ${esc(TM(d.t).ab)}</td></tr>`).join('')}</table></div>`:''}</div></div>`}
 if(pg==='league')return sw+treeCard()+`${(G.realign||[]).length?`<div class="card"><h2>Conference realignment</h2><table>${G.realign.slice(0,30).map(r=>`<tr><td>${r.y}</td><td>${tn(TM(r.t),false)}</td><td class="sm">${esc(r.from)} → <b>${esc(r.to)}</b>${r.why?'<br><span class="mut">'+esc(r.why)+'</span>':''}</td></tr>`).join('')}</table></div>`:''}<div class="card"><h2>National history</h2><table><tr><th>Year</th><th>FBS champion</th><th>FCS champion</th><th>Heisman</th><th>No. 1 pick</th></tr>${G.hall.map(x=>`<tr><td>${x.y}</td><td>${x.FBS!=null?tn(TM(x.FBS),false):''}</td><td>${x.FCS!=null?tn(TM(x.FCS),false):''}</td><td class="sm">${x.heis?`${esc(x.heis.n)}, ${x.heis.p} (${esc(TM(x.heis.t).ab)})`:''}</td><td class="sm">${x.pk1?`${esc(x.pk1.n)} (${esc(TM(x.pk1.t).ab)})`:''}</td></tr>`).join('')||'<tr><td colspan="5" class="mut">No seasons finished yet.</td></tr>'}</table></div>`;
 const th=u.th||[],tw=th.reduce((s,x)=>s+x.w,0),tl2=th.reduce((s,x)=>s+x.l,0),ttl=G.hall.filter(x=>x.FBS===u.id||x.FCS===u.id).length,rb=u.rb||{s:{},c:{}};
 const rbT=(o,lab)=>`<div class="card"><h3>${lab}</h3><table>${Object.keys(RBK).filter(k=>o[k]).map(k=>`<tr><td class="sm">${RBK[k]}</td><td class="r"><b>${o[k].v}</b></td><td class="sm">${esc(o[k].n)} (${o[k].y})</td></tr>`).join('')||'<tr><td class="mut">Records are set after each season.</td></tr>'}</table></div>`;
 return sw+`<div class="grid2"><div><div class="card"><h2>${esc(u.nm)} history</h2><div class="stats" style="color:inherit;margin-top:0"><div><b>${tw}-${tl2}</b>Since ${G.hall.length?G.hall[G.hall.length-1].y:G.yr}</div><div><b>${ttl}</b>National titles</div><div><b>${(u.dp||[]).length}</b>Draft picks</div><div><b>${(u.aws||[]).filter(a=>!a.a.startsWith('All-')).length}</b>National awards</div></div>
 <table><tr><th>Year</th><th>Rec</th><th>Finish</th></tr>${th.map(x=>`<tr><td>${x.y}</td><td>${x.w}-${x.l}${x.cw+x.cl?` <span class="sm mut">(${x.cw}-${x.cl})</span>`:''}</td><td class="sm">${esc(x.f)}${x.rk<=25?` · final #${x.rk}`:''}${x.u?' · <b>you</b>':''}</td></tr>`).join('')||'<tr><td colspan="3" class="mut">No seasons finished yet.</td></tr>'}</table></div>
 ${(u.hcs||[]).length?`<div class="card"><h3>Head coaches</h3><table>${u.hcs.map(h=>`<tr><td>${h.y}</td><td class="sm">${esc(h.n)} <span class="mut">(${esc(h.from||'')})</span></td></tr>`).join('')}</table></div>`:''}<div class="card"><h3>Award winners</h3><table>${(u.aws||[]).filter(a=>!a.a.startsWith('All-')||a.a==='All-American').slice(0,30).map(a=>`<tr><td>${a.y}</td><td class="sm"><b>${esc(a.a)}</b><br>${esc(a.n)}, ${a.p}</td></tr>`).join('')||'<tr><td class="mut">None yet.</td></tr>'}</table></div></div>
 <div>${(u.hof||[]).length||(u.ret||[]).length?`<div class="card"><h3>Hall of Fame</h3>${(u.ret||[]).length?`<p class="sm"><b>Retired numbers:</b> ${u.ret.map(r=>`No. ${r.no} ${esc(r.n)} (${r.p})`).join(' · ')}</p>`:''}<table>${(u.hof||[]).slice(0,30).map(h=>`<tr><td class="sm">${h.fy}–${h.y}</td><td class="sm"><b>${esc(h.n)}</b>, ${h.p}${h.no?' #'+h.no:''}<br>${esc(h.why)}</td></tr>`).join('')}</table></div>`:`<div class="card"><h3>Hall of Fame</h3><p class="sm mut">No inductees yet. Players with major awards, All-American honors and school records are inducted when they leave; Heisman winners and two-time All-Americans get their numbers retired.</p></div>`}
 ${(u.cap||[]).length?`<div class="card"><h3>${G.yr} captains</h3><p class="sm">${u.cap.map(PP).filter(Boolean).map(p=>`${plink(p)} (${p.p}, #${p.no||''})`).join(' · ')}</p><p class="note">Captains are picked each season from veteran starters. Upperclassman captains help team chemistry.</p></div>`:''}
 ${rbT(rb.s,'Single-season records')}${rbT(rb.c,'Career records')}${rbT((rb.g||{}),'Single-game records')}${(u.ms||[]).length?`<div class="card"><h3>Milestones and records</h3><table>${u.ms.slice(0,20).map(m=>`<tr><td class="sm">${m.y}</td><td class="sm">${esc(m.t)}</td></tr>`).join('')}</table></div>`:''}<div class="card"><h3>NFL Draft picks</h3><table>${(u.dp||[]).slice(0,30).map(d=>`<tr><td>${d.y+1}</td><td class="sm">${esc(d.n)}, ${d.p}</td><td class="r sm">Rd ${d.rd} · #${d.pk}</td></tr>`).join('')||'<tr><td class="mut">None yet.</td></tr>'}</table></div></div></div>`}

function rosterV(){const u=UT(),b=depth(u),r=u.r,fp=ui.rpos||'',rv=ui.rv||'ro',st=new Set(Object.values(u.lu||{}));
 const sw=`<div class="row" style="margin-bottom:10px"><button class="${rv==='ro'?'pri':''}" data-a="rv" data-v="ro">Roster</button><button class="${rv==='dc'?'pri':''}" data-a="rv" data-v="dc">Depth chart and schemes</button>${isHC()?`<button class="${rv==='nil'?'pri':''}" data-a="rv" data-v="nil">NIL</button>`:''}</div>`;
 if(rv==='dc')return sw+depthV();if(rv==='nil')return sw+nilCard();
 const bars=[['Pass offense',r.pass],['Run offense',r.run],['Pass defense',r.pdef],['Run defense',r.rdef],['Kicking',r.k]].map(([l,v])=>`<div class="rbar"><span>${l}</span><div class="meter"><i style="width:${v}%"></i></div><b>${Math.round(v)}</b></div>`).join('');
 const rows=POSL.filter(p=>!fp||p===fp).map(p=>`<tr class="grp"><td colspan="5">${p}</td></tr>`+b[p].map((x,i)=>`<tr class="${st.has(x.i)?'st':''}"><td>${st.has(x.i)?'●':''}</td><td><span class="sm mut">#${x.no||''}</span> ${plink(x)}${(u.cap||[]).includes(x.i)?' <span class="tag good">C</span>':''}${x.inj?` <span class="tag bad">${x.inj===99?'Out for season':'Out '+x.inj+' wk'}</span>`:''} <span class="sm mut">${esc(mold(x))}</span>${(x.dt||0)>=2?` <span class="tag ${x.dt===3?'good':''}">${DT[x.dt]}</span>`:''}${x.tm===0&&x.y<=2?' <span class="tag good">Born ready</span>':x.tm===2&&x.y<=3?` <span class="tag">${x.p==='OL'||x.p==='DL'?'Adding weight':'Late bloomer'}</span>`:''}${x.gs?` <span class="sm mut">${x.gs} GS</span>`:''}${x.wo?' <span class="tag">walk-on</span>':''}${x.fr&&x.y===1?' <span class="tag">signee</span>':''}${x.tf?' <span class="tag">transfer</span>':''}</td><td>${['','Yr 1','Yr 2','Yr 3','Yr 4','Yr 5'][x.y]||'Yr 5'}</td><td class="r">${x.o}</td><td class="r">${potL(x.pt)}</td></tr>`).join('')).join('');
 return sw+`<div class="grid2"><div><div class="card"><h2>Team ratings · ${r.ovr} OVR</h2><p class="sm">${OFF[u.sch.o].n} offense · ${DEF[u.sch.d].n} defense</p>${bars}<p class="note">Ratings come from your starters (●) in your current schemes; set them on the Depth chart tab. Tap a name for the player's card, stats and history. Potential grade shows how much a player can still grow. Coach skills add on top of these on game day. Under the NCAA's five-in-five rule, every player gets five seasons of competition, with no redshirts. Players grow each offseason toward their potential: faster with a Star or Elite development trait, and faster when they actually play (GS = games started; rotation players get partial credit). Young starters can also improve at midseason. Timing matters too: born-ready players arrive a little better and grow early, while late bloomers (about half of offensive linemen, who need to add weight and strength) grow slowly for two years and then surge. Better facilities and the Strength Program skill shorten that wait.</p></div>${riskCard()}</div>
 <div class="card"><h2>Roster (${u.ro.length} of ${ROSTER})</h2><div class="filters"><select data-s="rpos" aria-label="Position"><option value="">All positions</option>${POSL.map(p=>`<option ${fp===p?'selected':''}>${p}</option>`).join('')}</select></div><table><tr><th></th><th>Player</th><th>Yr</th><th class="r">OVR</th><th class="r">Pot</th></tr>${rows}</table></div></div>`}

const arSel=()=>`<div class="filters" style="margin-top:8px"><select data-s="ar" aria-label="Auto-recruit">${[['idle','Auto-recruit: only weeks I skip'],['always','Auto-recruit: spend leftover points every week'],['off','Auto-recruit: off']].map(([v,l])=>`<option value="${v}" ${(G.ar||'idle')===v?'selected':''}>${l}</option>`).join('')}</select></div>`;
function recCard(r,u){const S=SV(),e=Object.entries(r.int).map(([k,v])=>[+k,v]).sort((a,b)=>b[1]-a[1]);let top=e.slice(0,3);if(r.int[G.ut]&&!top.some(x=>x[0]===G.ut))top.push([G.ut,r.int[G.ut]]);
 const mx=Math.max(100,...top.map(x=>x[1])),mine=r.off.includes(G.ut)||r.int[G.ut];
 const gem=r.sc&&r.o-curve(r.nr)>=4?' <span class="tag good">Gem</span>':r.sc&&r.o-curve(r.nr)<=-4?' <span class="tag bad">Bust risk</span>':'';
 const rt=r.sc?`${PER[perOf(r)]} · ${acL(acOf(r))} · ${(()=>{const q={i:r.id,o:r.o,p:r.p,m:r.m||0,y:1};const v=avec(q),w=AW[r.p];return Object.keys(w).sort((a,b)=>w[b]-w[a]).slice(0,3).map(k=>k+' '+v[AK.indexOf(k)]).join(' ')})()} · OVR <b>${r.o}</b> · Pot ${potL(r.pt)} · Dev ${DT[r.dt||0]} · ${r.tm===2&&(r.p==='OL'||r.p==='DL')?'Needs to add weight':TMN[r.tm==null?1:r.tm]}${gem}`:`OVR ~${Math.round(curve(r.nr))-4}–${Math.round(curve(r.nr))+4}`;
 const known=r.sc?3:sk('eye')>=2?1:0;
 const pri=r.pri.map((k,i)=>i<known?`<span class="pri-i">${i===0&&r.db?'<b>Dealbreaker:</b> ':''}${CATS[k]} ${gl(gv(u,k,r),i===0&&DBfail(u,r)?'bad':'')}</span>`:'<span class="pri-i mut">Scout to reveal</span>').join('');
 const st=r.c!=null?`<span class="tag" style="border-color:${TM(r.c).c}">${r.sg?(r.c===G.ut?'Signed with you':'Signed with '+esc(TM(r.c).nm)):(r.c===G.ut?'Committed to you':'Committed to '+esc(TM(r.c).nm))}</span>`:'';
 const nr=r.svr&&r.nr<=S.topN?` · #${r.nr} ${S.top}`:'';
 return`<div class="rc ${mine?'mine':''}"><div class="top"><span class="nm">${esc(r.n)}</span><span class="stars">${stars(r.st)}</span><span class="tag">${r.p}</span><span class="sm">${esc(svcLine(r))}${nr} · #${r.ppr} ${r.p}</span><span class="sm mut">${r.s}${r.s===u.st?' · in-state':''}</span>${pipeOf(u,r.s)>=.4&&r.s!==u.st?'<span class="tag good">Pipeline state</span>':''}${admitNeed(u)?(admissible(u,r)?'':'<span class="tag bad">Not admissible</span>'):''}${(()=>{const f=fitL(recFit(u,r));return f[1]?`<span class="tag ${f[1]}">${f[0]}</span>`:''})()}${r.hh!=null?`<span class="tag ${r.hh===G.ut?'good':''}">Hometown hero: dreams of ${esc(TM(r.hh).nm)}</span>`:''}${st}</div>
  <div class="sm" style="margin-top:4px">${rt} · NIL ask ${money(r.nil)}${r.nilU?` · <b class="good">you offered ${money(r.nilU)}</b>`:''}</div>
  <div class="pris">${pri}</div>
  ${top.length?`<div class="ints">${top.map(([k,v])=>`<div class="it ${k===G.ut?'me':''}"><span>${esc(TM(k).ab)}${r.off.includes(k)?'':' (no offer)'}</span><div class="meter"><i style="width:${v/mx*100}%${k!==G.ut?';background:'+TM(k).c:''}"></i></div><span class="r">${v}</span></div>`).join('')}</div>`:'<p class="sm mut" style="margin:6px 0">No schools involved yet.</p>'}
  ${r.c==null?`<div class="acts"><button data-a="rc" data-v="scout:${r.id}" ${r.sc||G.rp<scoutCost()?'disabled':''}>Scout ${scoutCost()}</button><button data-a="rc" data-v="call:${r.id}" ${r.cl===G.wk||G.rp<6?'disabled':''}>${r.cl===G.wk?'Called':'Call 6'}</button><button data-a="rc" data-v="visit:${r.id}" ${r.vis||G.rp<20||!visitWeek()||visitsThisWeek()>=VMAX?'disabled':''}>${r.vis?(r.vr?'Visited':'Visiting this week'):visitWeek()?'Visit 20':'Visit: home games only'}</button><button class="${r.off.includes(G.ut)?'':'pri'}" data-a="rc" data-v="offer:${r.id}" ${r.off.includes(G.ut)||offersUsed()>=OFFMAX?'disabled':''}>${r.off.includes(G.ut)?'Offered':'Offer'}</button><button data-a="rc" data-v="nil:${r.id}" ${r.nilU||!nilCost(r)||G.fin.nil<nilCost(r)?'disabled':''}>${r.nilU?'NIL offered':'NIL '+money(nilCost(r))}</button></div>`:flipOK(r)?`<div class="acts">${r.c===G.ut?(leadOf(r,G.ut)>(r.int[G.ut]||0)*.8?'<span class="tag bad">Flip risk</span>':''):'<span class="tag">Flip target</span>'}<button data-a="rc" data-v="call:${r.id}" ${r.cl===G.wk||G.rp<6?'disabled':''}>${r.cl===G.wk?'Called':r.c===G.ut?'Keep warm 6':'Flip call 6'}</button>${r.c!==G.ut?`<button data-a="rc" data-v="visit:${r.id}" ${r.vis||G.rp<20||!visitWeek()||visitsThisWeek()>=VMAX?'disabled':''}>${r.vis?'Visited':'Flip visit 20'}</button>`:''}</div>`:''}</div>`}
function portalV(){const u=UT(),open=openSlots(u),sm=startMin(u),f=ui.pf||'';
 if(!portalOpen())return`<div class="card"><h2>Transfer portal closed</h2><p>${G.ph==='off'?'The portal window is over. Start the next season from the Home tab.':''}</p>${portalOf(u).length?`<h3>Incoming transfers</h3><table>${portalOf(u).map(r=>`<tr><td>${r.p} ${esc(r.n)}</td><td>OVR ${r.o}</td><td class="sm">from ${esc(TM(r.from).nm)}</td></tr>`).join('')}</table>`:''}</div>`;
 let L=G.portal.filter(r=>(!f||r.p===f)&&r.from!==G.ut);const tot=L.length;L=L.sort((a,b)=>(a.c!=null)-(b.c!=null)||b.o-a.o).slice(0,ui.rshow);
 const mine=portalOf(u);
 let h=`<div class="card"><h2>Transfer portal · round ${G.prd} of 3</h2><p class="sm"><b>${open}</b> open roster spot${open===1?'':'s'} of ${ROSTER} · ${ptPending()} pending offers · ${money(G.fin?G.fin.nil:0)} NIL · ${G.portal.length} players in the portal</p>
 <p class="note">Transfers' ratings are known. Offers are free but need an open roster spot, and you can't sign past ${ROSTER}. Each round, players pick from the offers they have, weighing your school grades and NIL. Unsigned high school recruits fill leftover spots when the portal closes.</p>
 <div class="row"><button class="pri" data-a="portal">${G.prd<3?'Next portal round':'Final round: close the portal'}</button><button data-a="autoportal">Auto-offer for my needs</button></div>
 ${mine.length?`<p class="sm" style="margin-top:10px"><b>Signed:</b> ${mine.map(r=>`${r.p} ${esc(r.n)} (${r.o})`).join(', ')}</p>`:''}
 <div class="filters" style="margin-top:10px"><select data-s="pf" aria-label="Position"><option value="">All positions</option>${POSL.map(p=>`<option ${f===p?'selected':''}>${p}</option>`).join('')}</select></div></div>`;
 h+=L.map(r=>{const e=Object.entries(r.int).map(([k,v])=>[+k,v]).sort((a,b)=>b[1]-a[1]).slice(0,3),mx=Math.max(100,...e.map(x=>x[1])),up=r.o-sm[r.p];
  return`<div class="rc ${r.off.includes(G.ut)?'mine':''}"><div class="top"><span class="nm">${esc(r.n)}</span><span class="stars">${stars(r.st)}</span><span class="tag">${r.p}</span><span class="sm">OVR <b>${r.o}</b> · Pot ${potL(r.pt)} · Dev ${DT[r.dt||0]} · ${TMN[r.tm==null?1:r.tm]} · ${['','Yr 1','Yr 2','Yr 3','Yr 4','Yr 5'][r.y]} · from ${esc(TM(r.from).nm)}</span>${r.c!=null?`<span class="tag">${r.c===G.ut?'Signed with you':'Signed with '+esc(TM(r.c).nm)}</span>`:''}</div>
  <div class="sm" style="margin-top:4px">${up>0?`<span class="good">Would start for you (+${up} over your weakest starter)</span>`:`Depth for you (${up} vs your weakest starter)`} · NIL ask ${money(r.nil)}</div>
  <div class="pris">${r.pri.map((k,i)=>`<span class="pri-i">${i===0&&r.db?'<b>Dealbreaker:</b> ':''}${CATS[k]} ${gl(gv(u,k,r),i===0&&DBfail(u,r)?'bad':'')}</span>`).join('')}</div>
  ${e.length?`<div class="ints">${e.map(([k,v])=>`<div class="it ${k===G.ut?'me':''}"><span>${esc(TM(k).ab)}</span><div class="meter"><i style="width:${v/mx*100}%${k!==G.ut?';background:'+TM(k).c:''}"></i></div><span class="r">${v}</span></div>`).join('')}</div>`:''}
  ${r.c==null&&isHC()?`<div class="acts"><button class="${r.off.includes(G.ut)?'':'pri'}" data-a="rc" data-v="offer:${r.id}" ${r.off.includes(G.ut)||open<=0||ptPending()>=open+5?'disabled':''}>${r.off.includes(G.ut)?(r.promU?'Offered + promise':'Offered'):'Offer'}</button>${r.off.includes(G.ut)?'':`<button data-a="rc" data-v="offerp:${r.id}" ${open<=0||ptPending()>=open+5?'disabled':''}>Offer + promise start</button>`}<button data-a="rc" data-v="nil:${r.id}" ${r.nilU||!nilCost(r)||!G.fin||G.fin.nil<nilCost(r)?'disabled':''}>${r.nilU?'NIL offered':'NIL '+money(nilCost(r))}</button></div>`:''}</div>`}).join('');
 if(tot>ui.rshow)h+=`<button data-a="more" style="width:100%">Show more (${tot-ui.rshow} left)</button>`;return h}
function recV(){if(G.ph==='off')return portalV();
 const u=UT(),S=SV();if(!isHC()){const cm=commitsOf(u).sort((a,b)=>b.st-a.st||b.o-a.o);return`<div class="card"><h2>Class of ${G.yr+1}</h2><p class="sm">As ${ROLES[role()].toLowerCase()}, the head coach runs recruiting. Here's who has committed so far.</p><table><tr><th>Player</th><th>Pos</th><th>${esc(S.n)}</th><th>From</th></tr>${cm.map(r=>`<tr><td>${esc(r.n)}</td><td>${r.p}</td><td><span class="stars">${'★'.repeat(r.st)}</span> ${r.svr||''}</td><td>${r.s}</td></tr>`).join('')||'<tr><td colspan="4" class="mut">No commits yet.</td></tr>'}</table></div>`}
 const f=ui.rf,nd=needs(u);let L=G.rec.filter(r=>(!f.pos||r.p===f.pos)&&(!f.st||r.st==f.st));
 if(f.view==='mine')L=L.filter(r=>r.off.includes(G.ut)||r.int[G.ut]||r.c===G.ut);else if(f.view==='open')L=L.filter(r=>r.c==null);else if(f.view==='commits')L=L.filter(r=>r.c===G.ut);else if(f.view==='home')L=L.filter(r=>r.s===u.st);else if(f.view==='hh')L=L.filter(r=>r.hh===G.ut);else if(f.view==='reach')L=L.filter(r=>r.c==null&&!DBfail(u,r)&&r.st<=starRange(u)[1]);
 const srt={stars:(a,b)=>a.nr-b.nr,int:(a,b)=>(b.int[G.ut]||0)-(a.int[G.ut]||0),need:(a,b)=>nd[b.p]-nd[a.p]||a.nr-b.nr,fit:(a,b)=>pull(u,b)-pull(u,a)};
 L.sort(srt[f.sort]);const tot=L.length;L=L.slice(0,ui.rshow);
 const cnt=[5,4,3,2].map(s=>G.rec.filter(r=>r.st===s).length);
 const opt=(k,v,l)=>`<option value="${v}" ${String(f[k])===String(v)?'selected':''}>${l}</option>`;
 let h=`<div class="card"><h2>Class of ${G.yr+1} · ${esc(S.n)}</h2><p class="sm">${G.rp} of ${rpMax()} points left · ${offersUsed()}/${OFFMAX} offers · ${commitsOf(u).length} commits · ${Math.max(0,openSlots(u))} open scholarships · <b>${money(G.fin.nil)}</b> NIL available</p>
 <p class="sm">${cnt[0]} five-stars, ${cnt[1]} four-stars, ${cnt[2]} three-stars and ${cnt[3]} ${S.nr?'unrated':'two-star'} prospects. Star ratings are ${esc(S.n)}'s opinion: scouting reveals true ratings, so you'll find gems and busts.</p>
 <p class="note">Each recruit weighs three of your school grades, and some treat the first as a dealbreaker: fail it and your pitch loses most of its pull. NIL offers spend from your NIL budget and pay back if he signs elsewhere. Calls 6 pts once a week · offers are free, and recruits only sign where they were offered.</p>
 ${(()=>{const vw=visitWeek();if(vw)return`<p class="sm"><b>Visit weekend:</b> vs ${esc(TM(vw.a).nm)} this week · ${visitsThisWeek()}/${VMAX} visits booked · 20 pts each. Visitors watch the game: a win (especially over a ranked team or a rival, or a blowout) and a loud stadium make a big impression; a loss falls flat.</p>`;let nx=null;for(let w=G.wk+1;w<=12;w++){const g=(G.sch[w]||[]).find(g=>g.h===G.ut&&!g.n);if(g){nx=[w,g];break}}return`<p class="sm"><b>Official visits</b> happen at home games. ${nx?`Next home game: week ${nx[0]} vs ${esc(TM(nx[1].a).nm)}.`:'No home games left this season.'}</p>`})()}
 <p class="sm"><b>Momentum</b> +${Math.round(35*(u.mom||0))}% · <b>Pipelines:</b> ${Object.entries(u.pipe||{}).filter(([s,v])=>v>=.4).sort((a,b)=>b[1]-a[1]).map(([s])=>s).join(', ')||'home state only'} · auto-recruit weighs need, stars, scheme fit, location and your odds, and chases a few reach targets.</p>
 <p class="sm"><b>Needs:</b> ${POSL.filter(p=>nd[p]>0).map(p=>`${p} ×${nd[p]}`).join(', ')||'None, roster is full'}</p>
 <div class="filters"><select data-f="view">${opt('view','all','All recruits')}${opt('view','reach','Good fits, no dealbreaker')}${opt('view','open','Uncommitted')}${opt('view','home','From '+u.st)}${opt('view','hh','Hometown heroes for us')}${opt('view','mine','My board')}${opt('view','commits','My commits')}</select>
 <select data-f="pos">${opt('pos','','All positions')}${POSL.map(p=>opt('pos',p,p)).join('')}</select>
 <select data-f="st">${opt('st','','All stars')}${[5,4,3,2].map(s=>opt('st',s,s+' stars')).join('')}</select>
 <select data-f="sort">${opt('sort','stars','Sort: national rank')}${opt('sort','fit','Sort: best fit for us')}${opt('sort','int','Sort: my interest')}${opt('sort','need','Sort: my needs')}</select></div>
 <button data-a="autorec">Auto-spend my points now</button>${arSel()}<p class="note">"Only weeks I skip" recruits for you whenever you advance a week without doing any recruiting yourself, including when you sim several weeks at once. It offers, visits and calls by need and fit, but never spends NIL money.</p></div>`;
 h+=L.map(r=>recCard(r,u)).join('')||'<p class="mut">No recruits match.</p>';
 if(tot>ui.rshow)h+=`<button data-a="more" style="width:100%">Show more (${tot-ui.rshow} left)</button>`;return h}

function archPick(){if(!G.co.pickArch)return'';return`<div class="card" style="border:2px solid var(--tc)"><h2>New head coach: pick your archetype</h2><p class="sm">You were promoted from coordinator, so you choose a head-coach archetype now, just like at the start of a career. Your existing skills stay. The new archetype's tree costs 1 point less per tier, you get a free Bronze in its first skill, and its perk pays extra XP from now on.</p><div class="calls">${ARCH.HC.map(id=>{const T=TREES.find(t=>t.id===id);return`<button data-a="parch" data-v="${id}">${T.n}<small style="color:inherit;opacity:.85">${esc(T.perk)}</small></button>`}).join('')}</div></div>`}
function coachV(){const c=G.co,arch=TREES.find(t=>t.id===c.arch);if(c.pickArch)return archPick();
 const tree=T=>{const act=T.roles.includes(role());return`<div class="card"><h3>${esc(T.n)}${T.id===c.arch?' <span class="tag">Your archetype</span>':''}</h3>${act?'':`<p class="note">Active only as ${T.roles.map(r=>ROLES[r].toLowerCase()).join(' or ')}. You can still invest now.</p>`}
  ${T.sk.map(([id,n,d])=>{const lv=skRaw(id),cost=skCost(id);return`<div class="skill"><div><b>${esc(n)}</b> <span class="pips">${[1,2,3].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join('')}</span> <span class="sm mut">${lv?TIER[lv]:'Locked'}</span><br><span class="sm">${esc(d)}</span></div>${lv<3?`<button data-a="buy" data-v="${id}" ${c.cp<cost?'disabled':''}>${TIER[lv+1]} · ${cost} pt${cost>1?'s':''}</button>`:'<span class="tag">Maxed</span>'}</div>`}).join('')}</div>`};
 return staffCard()+almaCard()+carouselCard()+treeCard()+`<div class="card"><h2>${/^coach /i.test(c.n)?"":"Coach "}${esc(c.n)} · ${ROLES[role()]}</h2><p class="sm"><b>${esc(arch.n)}</b> perk: ${esc(arch.perk)}.</p>${xpBar()}
 <p class="note">Earn XP by winning (more against ranked teams, in the postseason and in upsets), signing recruits, beating expectations and winning titles, plus your archetype's perk. Every level gives a coach point, two on every fifth level. Tiers cost 1, 2 and 3 points, plus 1 outside your archetype's tree.</p></div>
 <div class="grid2">${[arch,...TREES.filter(t=>t!==arch)].map(tree).join('')}</div>`}

function classBoard(){const dv=ui.rdv||UT().dv,S=classScores(),L=G.teams.filter(t=>t.dv===dv).map(t=>[t,S[t.id]||0]).sort((a,b)=>b[1]-a[1]).slice(0,25);const cnt=t=>{const b=[0,0,0,0,0,0];for(const r of commitsOf(t))b[r.st]++;return b};
 return`<div class="card"><h2>${dv} recruiting class rankings</h2><table><tr><th>#</th><th>Team</th><th class="r">5★/4★/3★</th><th class="r">Pts</th></tr>${L.map(([t,v],i)=>{const b=cnt(t);return`<tr class="${t.id===G.ut?'me':''}"><td>${i+1}</td><td>${tn(t,false)} <span class="sm mut">${commitsOf(t).length} commits${(t.mom||0)>=.35?' · 🔥 momentum':''}</span></td><td class="r sm">${b[5]}/${b[4]}/${b[3]}</td><td class="r">${Math.round(v)}</td></tr>`}).join('')}</table>${(()=>{if(UT().dv!==dv)return'';const r=classRank(UT());return r>25?`<p class="sm">${esc(UT().nm)} is #${r}.</p>`:''})()}<p class="note">Ranked like 247Sports: your best commits count most and each extra signee counts a bit less. Commitments can flip late in the cycle, so this board moves until signing day.</p></div>`}
function topV(){return `<div class="grid2"><div>${topV0()}${classBoard()}</div><div>${leadersCard()}</div></div>`}
function topV0(){const u=UT(),dv=ui.rdv||u.dv,all=G.teams.filter(t=>t.dv===dv),n=ui.rkAll?all.length:25,T=all.sort((a,b)=>a.rk-b.rk).slice(0,n);
 return`<div class="card"><h2>${dv} ${ui.rkAll?'power rankings':'Top 25'}</h2><div class="row" style="margin-bottom:10px"><button data-a="rdv" data-v="${dv==='FBS'?'FCS':'FBS'}">Show ${dv==='FBS'?'FCS':'FBS'}</button><button data-a="rkall">${ui.rkAll?'Show top 25':'Show all '+all.length}</button></div>
 <table><tr><th>#</th><th>Team</th><th>Rec</th><th class="r">Move</th></tr>${T.map(t=>{const d=t.prk-t.rk;return`<tr class="${t.id===G.ut?'me':''}"><td>${t.rk}</td><td>${tn(t,false)} <span class="sm mut">${esc(cfShort(t.cf))}</span></td><td>${recS(t)}</td><td class="r sm ${d>0?'good':d<0?'bad':'mut'}">${d>0?'▲'+d:d<0?'▼'+(-d):'–'}</td></tr>`}).join('')}</table>${!ui.rkAll&&u.dv===dv&&u.rk>25?`<p class="sm">${esc(u.nm)} is #${u.rk}.</p>`:''}</div>`}
function standV(){const u=UT(),c=ui.stc||(u.cf==='Independent'?'SEC':u.cf);
 return`<div class="filters"><select data-s="stc" aria-label="Conference">${cgroups(c,LEAGUES)}</select></div>
 <div class="card"><h2>${esc(c)} <span class="mut sm">${DV(c)}</span></h2><table><tr><th>Team</th><th>Conf</th><th>All</th><th class="r">PF-PA</th></tr>${confStand(c).map(t=>`<tr class="${t.id===G.ut?'me':''}"><td>${tn(t)}${G.champs[c]===t.id?' <span class="tag">Champion</span>':''}</td><td>${t.cw}-${t.cl}</td><td>${recS(t)}</td><td class="r sm">${t.pf}-${t.pa}</td></tr>`).join('')}</table>
 ${CONF[c].g==='FCS'?`<p class="note">${CONF[c].ab?'The champion earns an automatic bid to the 24-team FCS playoff.':'MEAC and SWAC champions meet in the Celebration Bowl instead of entering the FCS playoff.'+(c==='SWAC'?' The top two meet in the SWAC Championship first.':'')}</p>`:CONF[c].g==='P4'?'<p class="note">The champion earns an automatic bid to the 24-team playoff. Title games ended with playoff expansion, so the best conference record wins it.</p>':CONF[c].g==='G6'?'<p class="note">The highest-ranked Group of Six team gets an automatic playoff bid.</p>':''}</div>`}
function oocSlots(){const u=UT(),cg=u.cf==='Independent'?0:Math.min(CONF[u.cf].cg,G.teams.filter(t=>t.cf===u.cf).length-1),xr=rvOf(G.ut).filter(r=>{const o=TM(r.a===G.ut?r.b:r.a);return o.cf!==u.cf||u.cf==='Independent'}).length;return Math.max(0,(u.cf==='Independent'?12:12-cg)-xr)}
function oocCard(){if(!isHC())return'';const u=UT(),L=G.ooc||[],n=oocSlots(),TR={FCS:0,G6:1,P4:2},f=ui.oocf||(u.dv==='FCS'?'FBS':u.dv);
 const opts=G.teams.filter(t=>t.id!==u.id&&(t.cf!==u.cf||u.cf==='Independent')&&t.dv===f&&!L.some(q=>q.id===t.id)).sort((a,b)=>b.pr-a.pr);
 return`<div class="card"><h3>Non-conference schedule</h3><p class="sm">You have about <b>${n}</b> non-conference game${n===1?'':'s'} a season after conference games${n<12&&rvOf(G.ut).length?' and cross-conference rivals':''}. Pick opponents for <b>next season</b>; any open dates go to your AD and the money-game plan.</p>
 ${L.length?`<table>${L.map((q,i)=>{const o=TM(q.id),away=!q.h||TR[tier(o)]>TR[tier(u)],mg=away&&TR[tier(o)]>TR[tier(u)];return`<tr><td>${away?'at':'vs'} ${tn(o,false)} <span class="sm mut">${o.dv} ${esc(cfShort(o.cf))}</span>${mg?' <span class="tag good">They pay you</span>':!away&&TR[tier(o)]<TR[tier(u)]?' <span class="tag">You pay them</span>':''}</td><td class="r"><button data-a="oocdel" data-v="${i}" style="min-height:36px;padding:4px 10px">Remove</button></td></tr>`}).join('')}</table>`:'<p class="sm mut">No games requested yet.</p>'}
 ${L.length<n?`<div class="filters" style="margin-top:8px"><select data-s="oocf" aria-label="Division"><option value="FBS" ${f==='FBS'?'selected':''}>FBS opponents</option><option value="FCS" ${f==='FCS'?'selected':''}>FCS opponents</option></select><select id="oocT" aria-label="Opponent">${opts.map(t=>`<option value="${t.id}">${esc(t.nm)} (${esc(cfShort(t.cf))}, prestige ${t.pr})</option>`).join('')}</select><select id="oocH" aria-label="Site"><option value="1">Home</option><option value="0">Away</option></select></div><button data-a="oocadd">Add game</button>`:''}
 <p class="note">Bigger programs won't come to you: a request to host a higher-tier school becomes a road game, and a road game at a higher-tier school pays you a guarantee. Hosting a lower-tier school costs a guarantee but brings in a home gate. Requests apply when next season's schedule is made.</p></div>`}
function philCard(){const u=UT(),c=u.chem==null?.55:u.chem,e=chemEdge(u);
 return`<div class="card"><h3>Team culture · ${PHIL[u.phil||'bal'][0]}</h3><p class="sm">${esc(PHIL[u.phil||'bal'][1])}</p>
 <div class="rbar"><span>Chemistry ${gl(c)}</span><div class="meter"><i style="width:${c*100}%"></i></div><b>${e>=0?'+':''}${e.toFixed(1)}</b></div>
 <p class="note">Chemistry is worth ${e>=0?'+':''}${e.toFixed(1)} to every team rating on game day${u.r.ovr<66&&e>0?', more for an underrated roster like yours':''}. It grows when most of the roster returns${u.lastRet?` (${u.lastRet}% did last year)`:''} and when you win, and it drops with heavy transfer churn, especially for non-Brotherhood programs. It also lowers portal risk.</p>
 ${isHC()?`<div class="filters"><select data-s="phil" aria-label="Program philosophy">${Object.keys(PHIL).map(k=>`<option value="${k}" ${u.phil===k?'selected':''}>${PHIL[k][0]}</option>`).join('')}</select></div><p class="note">Changing philosophy costs chemistry: a little in the offseason, more during the season.</p>`:''}</div>`}
function rivalCard(){const u=UT(),R0=rvOf(G.ut),hot=Object.entries(G.rimp||{}).map(([k,v])=>[k.split('-').map(Number),v]).filter(([p])=>p.includes(G.ut)).sort((a,b)=>b[1]-a[1]).slice(0,4);
 return`<div class="card"><h3>Rivals</h3>${R0.length?`<table>${R0.map(r=>{const o=r.a===G.ut?r.b:r.a;return`<tr><td><b>${esc(r.nm)}</b>${trophyFor(r)?`<br><span class="sm">🏆 ${esc(r.tr)}${r.hold!=null?' · held by '+esc(TM(r.hold).ab):''}</span>`:''}<br><span class="sm">vs ${tn(TM(o),false)}${r.born?` · born ${r.born}`:''}</span></td><td class="r">${r.w[G.ut]||0}-${r.w[o]||0}<br><span class="sm mut">${r.last.slice(0,5).map(x=>x===G.ut?'W':'L').join(' ')}</span></td></tr>`}).join('')}</table>`:'<p class="sm mut">No rivals yet.</p>'}
 <h3 style="margin-top:12px">Heating up</h3><p class="note">Big games build heat: meetings while both are ranked, playoff and bowl games, close finishes, upsets, tight conference title races and recruiting battles over the same players. Conference foes build heat 1.5× faster, faraway teams from other conferences more slowly. Heat cools by about a fifth each year. At 10 a new annual rivalry is born (up to 4 rivals per school, at most 2 new rivalries a year).</p>
 ${hot.length?hot.map(([p,v])=>{const o=p[0]===G.ut?p[1]:p[0];return`<div class="rbar"><span>${esc(TM(o).ab)}</span><div class="meter"><i style="width:${Math.min(100,v/10*100)}%;background:var(--bad)"></i></div><b>${v.toFixed(1)}</b></div>`}).join(''):'<p class="sm mut">No heat with anyone yet.</p>'}</div>`}
function profileCard(){const u=UT(),a=acadOf(u),need=admitNeed(u);return`<div class="card"><h3>Program profile</h3><div class="grades"><div><span>Athletic revenue</span><b>$${revOf(u)}M${revEst(u)?' (est.)':''}</b></div><div><span>Budget size vs. ${tier(u)} peers</span><b>${Math.round(finM(u)*100)}%</b></div><div><span>Football's share of the department</span><b>~$${Math.round(revOf(u)*fbShare(u))}M (${Math.round(fbShare(u)*100)}%)</b></div><div><span>Revenue sharing (football / department)</span><b>${money(Math.round(deptShare(u)*.75))} / ${money(deptShare(u))}</b></div><div><span>Academic standing</span><b>${acadL(a)}</b></div><div><span>Admissions</span><b>${need>=.5?"Very selective":need>=.3?"Selective":need>0?"Some limits":"Open"}</b></div></div>
 <p class="note">Revenue is each athletic department's real fiscal 2024 total from the Knight-Newhouse College Athletics Database (private schools don't publish theirs, so those are estimates). Most of it pays for the whole department (other sports, scholarships, facilities, debt and staff); football runs on its share, about ${Math.round(fbShare(u)*100)}% of department spending at this level (an estimate). The department also pays the revenue-sharing pool: football gets 75%, as most schools allocate it, and the rest goes to basketball and other sports. Media and conference money grows the department, and football feels it through a bigger share, booster money and gates, not dollar for dollar. Academic standing is an approximate tier based on the 2026 U.S. News rankings. It sets the Academics grade recruits see, and selective schools can't admit every recruit: ${need?`about ${Math.round(need*100)}% of the academic scale is the bar here, and recruits below it show "Not admissible".`:'there is no admissions bar here.'}</p></div>`}
function mediaCard(){if(!G.media)return'';const u=UT(),m=G.media[u.cf],L=LEAGUES.filter(c=>CONF[c].g!=='FCS'&&G.media[c]).sort((a,b)=>G.media[b].pps-G.media[a].pps);
 return`<div class="card"><h3>Media deals</h3>${m?`<p class="sm">The ${esc(u.cf)} pays <b>${money(mediaOf(u))}</b> a year to ${esc(u.nm)}${u.sh<1?` (a ${Math.round(u.sh*100)}% partial share${u.shy?' until '+(u.shy+1):''})`:''}. The deal runs through ${m.end+1}.${m.hist[0]?` Last signed in ${m.hist[0].y}: ${m.hist[0].pps>=m.hist[0].old?'up':'down'} ${Math.abs(Math.round((m.hist[0].pps/m.hist[0].old-1)*100))}%.`:''}</p>`:''}
 <table><tr><th>Conference</th><th class="r">Per school</th><th class="r">Through</th></tr>${L.map(c=>`<tr class="${c===u.cf?'me':''}"><td class="sm">${esc(c)}</td><td class="r sm">${money(G.media[c].pps)}</td><td class="r sm">${G.media[c].end+1}</td></tr>`).join('')}</table>
 <p class="note">Each conference's TV deal is renegotiated when it expires, and sometimes early after big realignment. Realignment follows the TV money: power conferences expand mostly in the two years before their deal is up, adding schools that raise their next contract (a raid triggers an early renegotiation). Schools stay put while their own league's deal and grant of rights lock them in, because leaving early means an exit fee worth up to three years of media money; when a league's deal is about to expire, its members are free agents. The new value follows the league's strength: member prestige, recent success and how many national brands it has, plus market growth. Losing top schools can cut a deal; landing them can raise it. Schools joining a power conference start on a partial share for a few years. Media money feeds each school's revenue, so it shapes budgets, revenue sharing and NIL.</p></div>`}
function confFinCard(){const u=UT(),L=G.teams.filter(t=>t.cf===u.cf).sort((a,b)=>b.pr-a.pr);return`<div class="card"><h3>${esc(u.cf)} finances</h3><table><tr><th>School</th><th class="r">Revenue</th><th class="r">Fac/Stad/Brand</th><th class="r">NIL</th><th class="r">Cash</th></tr>${L.map(t=>{const f=finOf(t);if(!f)return'';return`<tr class="${t.id===G.ut?'me':''}"><td>${tn(t,false)}${f.crisis?' <span class="tag bad">Deficit</span>':''}</td><td class="r sm">$${Math.round(revOf(t))}M${revEst(t)?'*':''}</td><td class="r sm">${f.lv.fac}/${f.lv.stad}/${f.lv.brand}</td><td class="r sm">${money(Math.max(0,f.nil))}</td><td class="r sm">${money(f.cash)}</td></tr>`}).join('')}</table><p class="note">Every program runs on the same money rules as yours: media and conference revenue, home gates, money-game guarantees, postseason payouts, operating costs and upkeep. AI athletic directors keep a reserve, upgrade whatever lags most, and move the rest into NIL (Mercenary programs move the most). Schools that run deficits lose recruiting time and prestige. * = estimate (private school).</p></div>`}
function momCard(){const u=UT(),m=u.mom||0,P=Object.entries(u.pipe||{}).sort((a,b)=>b[1]-a[1]).slice(0,6);
 return`<div class="card"><h3>Recruiting momentum ${gl(m)}</h3><div class="rbar"><span>Momentum</span><div class="meter"><i style="width:${Math.min(100,m*100)}%"></i></div><b>+${Math.round(35*m)}%</b></div>
 <p class="note">Momentum builds from sustained success: a title, playoff runs, top-10 and top-25 finishes and conference titles each add to it, but only about 40% of a season counts, so one great year gives a bump and three or four in a row make you a recruiting power. It fades when you stop winning. Any program, not just yours, earns it the same way.</p>
 <h3 style="margin-top:12px">Recruiting pipelines</h3>${P.map(([s,v])=>`<div class="rbar"><span>${s}${s===u.st?' (home)':''}</span><div class="meter"><i style="width:${Math.min(100,v/1.5*100)}%"></i></div><b>+${Math.round(22*Math.min(1.2,v))}%</b></div>`).join('')}
 <p class="note">Every program starts with its home state, its region and a few real-world footprints (Utah in California and Hawai'i, Oklahoma in Texas). Signing players from a state grows that pipeline; neglect lets it fade. Recruits from outside your region and pipelines are a little harder to land unless you're a national power.</p></div>`}
function cultureCard(){const u=UT(),wc=u.wc==null?.5:u.wc;return`<div class="card"><h3>Winning culture ${gl(wc)}</h3><p class="sm">Built by winning over several seasons: about 45% comes from the latest season and the rest carries over, so turning a program around takes years. Titles, playoff trips and bowl wins add to it.</p>${(u.wh||[]).length?`<p class="sm">Recent seasons (win rate vs ${u.dv} opponents plus postseason credit): ${u.wh.map(x=>x+'%').join(' · ')}</p>`:''}<p class="note">A strong culture draws recruits and transfers who list it as a priority, keeps hometown heroes home (they pull hard toward a winning hometown school and barely at all toward a losing one), cuts portal departures by up to 30%, speeds player development by up to 5%, and lifts prestige each year. A losing culture does the opposite.</p></div>`}
function gradesCard(){const u=UT();return`<div class="card"><h3>School grades</h3><p class="sm mut">What recruits see. Playing time and proximity depend on each recruit; the rest are your school's. Home record: ${u.hgw||0}-${u.hgl||0} this season.</p><div class="grades">${Object.keys(CATS).filter(k=>k!=='time'&&k!=='prox').map(k=>`<div><span>${CATS[k]}</span>${gl(gv(u,k))}</div>`).join('')}</div></div>`}
function finCard(){const f=G.fin,u=UT(),T=FIN[tier(u)];if(!f)return'';
 const up=Object.keys(UPC).map(k=>{const [n,d]=UPC[k],c=upCost(k),mx=upMax(k);return`<div class="skill"><div><b>${n}</b> · ${k==='fac'?FACT[f.lv.fac]:'level '+f.lv[k]+'/'+mx} ${gl(gv(u,k))}<br><span class="sm mut">${d}</span></div>${f.lv[k]<mx?`<button data-a="upg" data-v="${k}" ${f.cash<c?'disabled':''}>${k==='fac'?FACT[f.lv.fac+1]:'Upgrade'} ${money(c)}</button>`:'<span class="tag">Maxed</span>'}</div>`}).join('');
 const plan=tier(u)!=='P4'?`<h3 style="margin-top:14px">Money games next season</h3><p class="sm">${u.dv==='FCS'?'Travel to an FBS school for a guarantee: about $450–750K from a Power Four school, $200–350K from a Group of Six school. You will probably lose, but the check can keep the program in the black, and an upset counts big with your AD.':'Road games at Power Four schools pay $1–1.9M.'}${sk('guarantee')?` Guarantee Negotiator adds ${15*sk('guarantee')}%.`:''}</p>
  <div class="filters"><select data-s="plann" aria-label="Number of money games">${[0,1,2].map(n=>`<option value="${n}" ${f.plan.n===n?'selected':''}>${n} money game${n===1?'':'s'}</option>`).join('')}</select>${u.dv==='FCS'?`<select data-s="plant" aria-label="Opponent level"><option value="P4" ${f.plan.tier==='P4'?'selected':''}>At Power Four schools</option><option value="G6" ${f.plan.tier==='G6'?'selected':''}>At Group of Six schools</option></select>`:''}</div><p class="note">Applies when next season's schedule is made.</p>`:'';
 const L=f.led;
 return`<div class="card"><h3>NIL budget · ${money(f.nil)}</h3><p class="sm">Revenue sharing and your collective add about ${money(Math.round(T.nil*(.5+u.pr/100)*(1+.12*sk('booster'))))} each season${tier(u)==='P4'?', roughly football\'s share of the $20.5M revenue-sharing cap':''}. Unspent money rolls over. Move program funds in to compete for bigger names.</p>
 <div class="row"><button data-a="tonil" ${f.cash<T.step?'disabled':''}>Move ${money(T.step)} to NIL</button>${f.nilSp?`<span class="sm mut">${money(f.nilSp)} committed to signees so far</span>`:''}</div></div>
 <div class="card"><h3>Program funds · ${money(f.cash)}</h3>${f.crisis?'<p class="bad sm">Budget shortfall last season: recruiting points are reduced by 10 this year.</p>':''}
 <p class="sm mut">${G.ph==='off'?'Season ledger':'This season so far'}</p><table>${L.map(e=>`<tr><td>${esc(e.t)}</td><td class="r ${e.a<0?'bad':'good'}">${e.a<0?'':'+'}${money(e.a)}</td></tr>`).join('')||'<tr><td class="mut">No money in or out yet.</td></tr>'}</table>
 <p class="note">Media and conference money (about ${money(T.rev+u.pr*T.rp)}) and operating costs settle at season's end, along with upkeep of 8% a year on everything you've built. The budget assumes 6 home gates of about ${money(T.gate)} each${T.def?`, and a ${tier(u)} program runs about ${money(T.def)} short a year without extra income`:''}.</p>
 <h3 style="margin-top:14px">School upgrades</h3>${up}${plan}</div>`}
function progV(){const u=UT(),c=G.co,E=evalCoach(u),ur=unitRanks(u);
 const exp=role()==='HC'?`The AD expects about <b>${E.ex.toFixed(1)} wins</b> a season at ${esc(u.nm)} (prestige ${u.pr}). Money-game upsets count extra.`:`Your ${role()==='OC'?'offense':'defense'} is ${u.gp?'<b>'+ord(role()==='OC'?ur.off:ur.def)+'</b> in the '+u.dv:'unranked so far'}. With this roster, the expectation is about <b>${ord(E.er)}</b>.`;
 return`<div class="grid2"><div><div class="card"><h2>${ROLES[role()]} ${esc(c.n)}</h2><div class="stats" style="color:inherit;margin-top:0"><div><b>${c.w}-${c.l}</b>Career</div><div><b>${c.cc}</b>Conf titles</div><div><b>${c.po}</b>Playoffs</div><div><b>${c.bw}</b>Bowl wins</div><div><b>${c.natl}</b>Natl titles</div></div>
 <p class="sm" style="margin-top:12px">${exp} ${c.hot?'<span class="bad">You are on the hot seat.</span>':'Job status: secure.'}</p>
 <p class="note">${role()==='HC'?'Beat expectations or reach the playoff and bigger programs call. Two straight seasons 2.5+ wins under expectations gets you fired.':'Beat the expectation and bigger schools offer coordinator jobs while smaller schools offer head coaching jobs. Two straight seasons far below it gets you fired.'}</p></div>${profileCard()}${mediaCard()}${philCard()}${momCard()}${trophyCard()}${confFinCard()}${rivalCard()}${cultureCard()}${gradesCard()}</div>
 <div>${isHC()?finCard():''}${oocCard()}<div class="card"><h3>Career history</h3><table><tr><th>Year</th><th>Job</th><th>Rec</th><th>Finish</th></tr>${c.hist.map(s=>`<tr><td>${s.y}</td><td>${esc(TM(s.tm).ab)} ${s.r}</td><td>${s.w}-${s.l}</td><td class="sm">${esc(s.fin)}${s.r!=='HC'?` · ${s.r==='OC'?'offense':'defense'} ${ord(s.r==='OC'?s.off:s.def)}`:''}</td></tr>`).join('')||'<tr><td colspan="4" class="mut">Your first season is under way.</td></tr>'}</table></div>
 <div class="card"><h3>National champions</h3><table><tr><th>Year</th><th>FBS</th><th>FCS</th></tr>${G.hall.map(x=>`<tr><td>${x.y}</td><td>${x.FBS!=null?tn(TM(x.FBS),false):''}</td><td>${x.FCS!=null?tn(TM(x.FCS),false):''}</td></tr>`).join('')||'<tr><td colspan="3" class="mut">None crowned yet.</td></tr>'}</table></div></div></div>`}
function menuV(){return`<div class="card"><h2>Save</h2><p class="sm">The game saves in this browser after every action. To move a dynasty to another device or keep a backup, copy the save code and paste it back here later. With 265 teams the code is long.</p>
 <div class="row"><button class="pri" data-a="copy">Copy save code</button><span class="sm" id="cmsg">${esc(ui.msg)}</span></div>
 <h3 style="margin-top:16px">Load a save code</h3><textarea id="code" rows="4" placeholder="Paste a save code"></textarea><div class="row" style="margin-top:8px"><button data-a="loadcode">Load</button></div></div>
 <div class="card"><h3>New career</h3>${ui.confirmNew?`<p class="bad">This erases the current dynasty in this browser.</p><div class="row"><button class="pri" data-a="newgame">Yes, start over</button><button data-a="cancelnew">Cancel</button></div>`:`<button data-a="asknew">Start a new career</button>`}</div>`}

/* actions */
const mineNow=()=>{const L=G.live,onO=L.gs.pos===L.side,rl=role();return rl==='HC'||(rl==='OC'&&onO)||(rl==='DC'&&!onO)};
const keepName=()=>{ui.cname=($('#cname')||{}).value};
const ACT={
 srole:v=>{keepName();ui.srole=v},sarch:v=>{keepName();ui.sarch=v},parch:v=>{const c=G.co;if(!c.pickArch||!ARCH.HC.includes(v))return;c.arch=v;c.pickArch=0;const T=TREES.find(t=>t.id===v);const f=T.sk[0][0];c.sk[f]=Math.max(c.sk[f]||0,1);G.news.unshift(`You're a ${T.n} head coach now: ${T.perk}.`)},
 pick:v=>{newGame(+v,($('#cname')||{}).value||'Coach',ui.srole,ui.sarch,ui.ssvc);G.co.alma=ui.salma!=null&&ui.salma!==''?+ui.salma:null;ui.tab='home';window.scrollTo(0,0)},
 tab:v=>{ui.tab=v;ui.rshow=30;ui.pv=null;window.scrollTo(0,0)},
 adv:()=>advance(),
 simreg:()=>{while(G.wk<=12&&G.ph!=='off')advance()},
 simpost:()=>{let k=0;while(G.ph!=='off'&&ugIdx()<0&&k<6){advance();k++}},
 playlive:()=>{const i=ugIdx();if(i<0)return;const g=G.sch[G.wk][i];G.live={w:G.wk,i,side:g.h===G.ut?0:1,gs:newGS(g)};ui.tab='game';window.scrollTo(0,0)},
 off:v=>{const L=G.live;if(L.gs.pos!==L.side||!mineNow())return;play(L.gs,v,aiDef(L.gs));endChk()},
 def:v=>{const L=G.live;if(L.gs.pos===L.side||!mineNow())return;play(L.gs,aiOff(L.gs),v);endChk()},
 aip:()=>{if(!mineNow())auto(G.live.gs);endChk()},
 aiu:()=>{const gs=G.live.gs;let k=0;while(!gs.over&&!mineNow()&&k<80){auto(gs);k++}endChk()},
 simd:()=>{const gs=G.live.gs,p=gs.pos;let k=0;while(!gs.over&&gs.pos===p&&k<60){auto(gs);k++}endChk()},
 sime:()=>{simFull(G.live.gs);endChk()},
 done:()=>{G.live=null;ui.tab='home';window.scrollTo(0,0)},
 box:v=>{ui.box=v.split(':').map(Number);ui.tab='sched'},
 rc:v=>{const [k,id]=v.split(':');recAct(k,+id)},portal:()=>portalRound(),oocadd:()=>{const t=+($('#oocT')||{}).value,h=($('#oocH')||{}).value==='1';if(isNaN(t))return;G.ooc=G.ooc||[];if(G.ooc.length<oocSlots()&&!G.ooc.some(q=>q.id===t))G.ooc.push({id:t,h})},oocdel:v=>{G.ooc.splice(+v,1)},autoportal:()=>{if(portalOpen())autoPortal()},keep:v=>retain(v),buy:v=>buySkill(v),tonil:()=>toNil(),
 conv:v=>{const [i,k]=v.split(':');convince(i,k)},inv:v=>{const [i,y]=v.split(':');inviteAns(i,y==='1')},promise:v=>promiseStart(v),
 pv:v=>{ui.pv=+v},pvx:()=>{ui.pv=null},rv:v=>{ui.rv=v},hp:v=>{ui.hp=v;if(v==='prev')ui.tab='hist'},nilall:()=>{ui.nilAll=!ui.nilAll},pay:v=>{payPlayer(v)},autopay:()=>autoPay(),hire:v=>hireCoord(v),ext:()=>acceptExt(),
 dcauto:()=>{const u=UT();u.dc=null;rate(u)},schstaff:()=>{const u=UT();u.lockS=0;userSch(u);u.dc=null;rate(u)},
 autorec:()=>autoRec(),more:()=>{ui.rshow+=30},rkall:()=>{ui.rkAll=!ui.rkAll},rdv:v=>{ui.rdv=v},bdv:v=>{ui.bdv=v},upg:v=>upgrade(v),
 job:v=>takeJob(v),nextseason:()=>{newSeason();ui.tab='home';window.scrollTo(0,0)},
 asknew:()=>{ui.confirmNew=1},cancelnew:()=>{ui.confirmNew=0},
 newgame:()=>{G=null;ui.confirmNew=0;try{localStorage.removeItem(KEY)}catch(e){}window.scrollTo(0,0)},
 copy:async()=>{const s=await pack(G);try{navigator.clipboard.writeText(s).then(()=>{ui.msg='Copied.';$('#cmsg').textContent=ui.msg},()=>{$('#code').value=s;ui.msg='Copy was blocked, so the code is in the box below. Select and copy it.';$('#cmsg').textContent=ui.msg})}catch(e){$('#code').value=s}},
 loadcode:async()=>{try{const g=await unpack($('#code').value);if(!g.teams||g.v!==6)throw 0;G=g;ensureIdx();powerAll();ui.tab='home';ui.msg='Loaded.'}catch(e){ui.msg='That save code could not be read.'}render()}
};
function endChk(){const L=G.live;if(L.gs.over&&!L.done){finish(L.w,L.i,L.gs);L.done=1}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;if(!ACT[a])return;
 ACT[a](b.dataset.v,b);if(a!=='copy'){if(a!=='loadcode')ui.msg='';if(G)save();render()}});
document.addEventListener('change',e=>{const s=e.target.closest('[data-f]');if(s){ui.rf[s.dataset.f]=s.value;ui.rshow=30;render();return}
 const t=e.target.closest('[data-s]');if(!t)return;const k=t.dataset.s;
 if(k==='setalma'){if(t.value!==''&&G.co.alma==null){G.co.alma=+t.value;save()}}
 else if(k.startsWith('mv:')){if(t.value){userMove(k.slice(3),t.value);save()}}
 else if(k.startsWith('dc:')){const u=UT(),key=k.slice(3),id=+t.value;u.dc=u.dc||{};for(const q in u.dc)if(u.dc[q]===id)delete u.dc[q];const L=u.lu||{};for(const q in L)if(L[q]===id&&q!==key&&u.dc[q]==null){}u.dc[key]=id;rate(u);save()}
 else if(k==='scho'||k==='schd'){const u=UT();u.sch={...u.sch,[k==='scho'?'o':'d']:t.value};u.lockS=1;rate(u);save()}
 else if(k==='lk'){ui.lk=t.value}else if(k==='awy'){ui.awy=+t.value}
 else if(k==='phil'){setPhil(t.value);save()}else if(k==='ar'){G.ar=t.value;save()}else if(k==='plann'){G.fin.plan.n=+t.value;save()}else if(k==='plant'){G.fin.plan.tier=t.value;save()}else{if(k==='sconf'||k==='ssvc'||k==='salma')keepName();if(k==='pf')ui.rshow=30;ui[k]=t.value}render()});
addEventListener('pagehide',()=>{saveNow()});
load().then(render);render();
}
}
