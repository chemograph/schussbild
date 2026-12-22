// Vereinskalender als eigener Bereich der App. Läuft im Shadow DOM, damit sich Stile und ids nicht mit dem Schussbild mischen.
// Aufruf: window.kalenderZeigen(element) beim ersten Öffnen des Bereichs.
window.kalenderZeigen=host=>{if(host.shadowRoot)return;const R=host.attachShadow({mode:'open'});
R.innerHTML=`<style>
:host([hidden]){display:none!important}
:host{display:block;--bg:light-dark(#fff,#111a14);--soft:light-dark(#eef5ef,#1a271e);--ink:light-dark(#17231b,#e9f1ea);--mut:light-dark(#4d5e53,#a9bbae);--line:light-dark(#c9d9cc,#33473a);
--green:#0d6e1f;--gtext:light-dark(#0d6e1f,#8fd3a0);
--free:light-dark(#eef5ef,#1a2b20);--busy:light-dark(#f8dcd2,#54291e);--busyt:light-dark(#8c2f14,#ffbfa8);--open:light-dark(#ffe9ae,#54430f);--opent:light-dark(#6b4c00,#ffdd85)}
*{box-sizing:border-box;min-width:0}
.k{background:var(--bg);color:var(--ink);font:16px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums lining-nums;overflow-x:clip}
.w{max-width:1240px;margin:auto;padding-inline:max(16px,4vw)}
h2{font-size:26px;line-height:1.1;margin:0;font-weight:800}h3{font-size:19px;margin:0}
button,input,select{font:inherit;color:inherit}
button{cursor:pointer;min-height:44px;border:1px solid var(--line);background:var(--bg);border-radius:6px;padding:6px 14px}
button:focus-visible,select:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid #e0a100;outline-offset:2px}
button[aria-pressed=true],.seg button[aria-pressed=true]{background:var(--green);border-color:var(--green);color:#fff}
.stat{background:var(--soft)}.stat .w{padding-block:16px}
.now b{display:block;font-size:28px;line-height:1.15;font-weight:800}
.now p{margin:4px 0 0}
.frei{background:var(--free);color:var(--gtext)}.belegt{background:var(--busy);color:var(--busyt)}.offen{background:var(--open);color:var(--opent)}
.sync{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;padding-block:12px;font-size:16px;border-bottom:1px solid var(--line)}
.sync p{margin:0;flex:1 1 260px}
.fil{padding-block:16px 6px;display:grid;gap:10px}
.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.chip{display:inline-flex;align-items:center;gap:8px;padding:6px 12px 6px 9px}
.chip i{width:15px;height:15px;border-radius:4px;background:var(--c);flex:none}
.chip[aria-pressed=true]{background:var(--soft);border-color:var(--gtext);color:var(--ink);font-weight:700}
.chip[aria-pressed=false]{color:var(--mut);text-decoration:line-through}.chip[aria-pressed=false] i{background:none;border:2px solid var(--c)}
.seg{display:flex}.seg button{border-radius:0;margin-left:-1px}.seg button:first-child{border-radius:6px 0 0 6px;margin:0}.seg button:last-child{border-radius:0 6px 6px 0}
.lnk{border:0;background:none;text-decoration:underline;color:var(--gtext);padding-inline:8px}
.bar{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;padding-block:12px}
.nav{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.nav button.a{width:44px;padding:0;font-size:22px}
.key{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:15px;color:var(--mut);margin:0 0 12px}
.key span::before{content:"";display:inline-block;width:14px;height:14px;border-radius:3px;margin-right:6px;vertical-align:-2px;border:1px solid var(--line);background:var(--k)}
.two{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;padding-bottom:36px}
.two.m{grid-template-columns:minmax(0,1fr) 300px}
.mon{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;align-content:start}
.mon>b{font-size:15px;text-align:center;color:var(--mut);font-weight:700}
.day{display:flex;flex-direction:column;align-items:stretch;gap:3px;text-align:left;min-height:104px;padding:5px 6px;border:1px solid transparent;border-radius:6px;line-height:1.2}
.day.frei,.day.belegt,.day.offen{color:var(--ink)}
.day .n{display:flex;justify-content:space-between;gap:4px;font-weight:700}
.day small{font-size:13px;font-weight:500}.day.frei small{color:var(--gtext)}.day.belegt small{color:var(--busyt)}.day.offen small{color:var(--opent)}
.day.past{opacity:.62}.day.today .n span:first-child{background:var(--green);color:#fff;border-radius:4px;padding:0 6px}
.day[aria-pressed=true]{background:var(--x);color:var(--ink);border:2px solid var(--gtext);opacity:1}
.day.frei{--x:var(--free)}.day.belegt{--x:var(--busy)}.day.offen{--x:var(--open)}
.t{display:inline-block;font-size:13px;line-height:1.3;font-weight:700;border-radius:4px;padding:1px 5px;border:2px solid var(--c);background:var(--c);color:var(--f);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:100%}
.wk .t,.li .t{vertical-align:middle}.day .t{white-space:normal}.t.A{background:var(--bg);color:var(--ink)}
.t.x,.x{text-decoration:line-through}
.ev{display:grid;grid-template-columns:minmax(0,1fr);gap:2px;padding:10px 0;border-top:1px solid var(--line);margin:0;list-style:none}
.ev .t{font-size:15px;justify-self:start}.ev p{margin:0;overflow-wrap:anywhere}.ev small{font-size:15px;color:var(--mut)}
ul{margin:0;padding:0}
aside .st{padding:8px 12px;border-radius:6px;margin:8px 0;font-weight:700}
.wk{display:grid;grid-template-columns:128px minmax(0,1fr);gap:6px 14px;padding:12px 0;border-top:1px solid var(--line)}
.wk h3 small{display:block;font-size:15px;font-weight:500;color:var(--mut)}
.tr{position:relative;background:var(--free);border-radius:6px;overflow:hidden;height:var(--h)}
.tr.o{background:repeating-linear-gradient(135deg,var(--open) 0 12px,var(--bg) 12px 18px)}
.tr s{position:absolute;top:0;bottom:0;width:1px;background:var(--line)}
.tr em{position:absolute;left:10px;top:50%;translate:0 -50%;font-style:normal;font-weight:700;color:var(--gtext);background:var(--free);padding:0 6px}
.tr.o em{color:var(--opent);background:var(--open);border-radius:4px}
.bl{position:absolute;height:28px;border-radius:4px;background:var(--c);color:var(--f);font-size:14px;font-weight:700;line-height:28px;padding-left:7px;white-space:nowrap;overflow:hidden}
.bl.e{-webkit-mask:linear-gradient(90deg,#000 70%,#0005);mask:linear-gradient(90deg,#000 70%,#0005)}
.hr{position:relative;height:20px;font-size:14px;color:var(--mut)}.hr span{white-space:nowrap;position:absolute;translate:-50%}.hr span:first-child{translate:0}.hr span:last-child{translate:-100%}
.wk .d{grid-column:2;display:flex;flex-wrap:wrap;gap:4px 14px;font-size:15px}.wk .d span span{margin-right:5px}
.li{display:grid;grid-template-columns:118px 112px minmax(0,1fr);gap:4px 14px;padding:9px 0;border-top:1px solid var(--line);align-items:baseline}
.li .t{font-size:15px;justify-self:start}#list h2{margin:22px 0 8px}
footer{border-top:4px solid var(--green);background:var(--soft)}footer .w{padding-block:18px 28px;font-size:16px}footer p{margin:0 0 6px;max-width:78ch}
@media(max-width:900px){.two.m{grid-template-columns:minmax(0,1fr)}}
@media(max-width:640px){.day{min-height:62px;padding:4px;gap:4px}.day small,.day .n span+span{display:none}.day .t{width:14px;height:14px;font-size:0;padding:0;border-radius:4px}.day .g{display:flex;flex-wrap:wrap;gap:3px}
.wk{grid-template-columns:minmax(0,1fr)}.wk .d{grid-column:1}.wk h3 small{display:inline;margin-left:8px}.wk.hd h3{display:none}
.li{grid-template-columns:minmax(0,1fr) auto}.li p{grid-column:1/-1}}
@media(min-width:641px){.day .g{display:grid;gap:3px;justify-items:start}}
.li p{margin:0}
</style><div class="k"><section class="stat"><div class="w"><div class="now" id="now"></div></div></section>
<main class="w">
<div class="sync"><p id="sync" role="status"></p><button id="ref" hidden>Neu laden</button></div>
<div class="fil"><div class="row" id="chips"></div><div class="row"><div class="seg" id="ha"></div><button class="lnk" id="all">Alle an</button><button class="lnk" id="none">Alle aus</button></div></div>
<div class="bar"><div class="nav"><button class="a" id="prev" aria-label="Zurück">‹</button><button id="tod">Heute</button><button class="a" id="next" aria-label="Weiter">›</button><h2 id="ttl"></h2></div><div class="seg" id="vw"></div></div>
<p class="key"><span style="--k:var(--free)">frei</span><span style="--k:var(--busy)">belegt</span><span style="--k:var(--open)">Heimkampf, Uhrzeit offen</span><span style="--k:var(--ink)">gefüllt: im Haus</span><span style="--k:var(--bg)">nur Rahmen: auswärts</span></p>
<div class="two" id="two"><div id="list"></div><aside id="side"></aside></div>
</main>
<footer><div class="w"><p>Heimkämpfe, Training und Jugend belegen das Haus, Auswärtskämpfe nicht. Die Filter ändern nur, welche Termine du siehst, nie die Anzeige belegt oder frei.</p><p>„Frei“ heißt: Im Vereinskalender steht nichts. Endzeiten sind geschätzt (Wettkampf und Training je 2 Stunden).</p><p id="jug"></p></div></footer></div>`;
const SNAP=[["LG 1","A","2026-10-04","10:00","15:00","Wettkampftag bei Laaber","10:00 gegen SG Wilhelm Tell Laaber 1, 13:30 gegen SSG Weiherhammer 1"],
["LP 2","H","2026-10-07","19:30","21:30","Kgl. priv. SG Waldsassen 2",""],
["LG 4","H","2026-10-09","19:00","21:00","SV Groschlattengrün 2",""],
["LG 2","H","2026-10-09","20:00","22:00","SG 1925 Moosbach 1",""],
["LG 3","H","2026-10-09","20:00","22:00","SG Tirschenreuth 2",""],
["LP 1","H","2026-10-16","20:00","22:00","In Treue fest Gebhardsreuth 1",""],
["LG 5","H","2026-10-16","20:00","22:00","SV Wildenau 5",""],
["LP 3","H","2026-10-16","20:00","22:00","SV Wildenau 2",""],
["LP Auflage","A","2026-10-18","","","ZSG Königshütte 1",""],
["LG 3","A","2026-10-21","20:00","22:00","SV Schönhaid 1",""],
["LP 2","A","2026-10-21","20:30","22:30","SG Liebenstein 1",""],
["LG 4","A","2026-10-23","20:00","22:00","SV Griesbach 3",""],
["LG 1","A","2026-10-25","11:30","16:30","Wettkampftag bei Waldthurn","11:30 gegen Freischütz Zeitlarn 1, 15:00 gegen SV 1956 Waldthurn 1"],
["LP 1","A","2026-10-26","19:30","21:30","SV Ringelstein Ottengrün 1",""],
["LP 3","A","2026-10-29","19:00","21:00","SG Bärnau 1",""],
["LG 5","A","2026-10-30","20:00","22:00","SG Liebenstein 3",""],
["LP 2","H","2026-11-04","19:30","21:30","SV Großensees 1",""],
["LG 4","H","2026-11-06","19:00","21:00","SV Wildenau 4",""],
["LG 2","H","2026-11-06","20:00","22:00","St. Thomas Oberlind 2",""],
["LG 3","H","2026-11-06","20:00","22:00","SV Hundsbach 1",""],
["LP Auflage","H","2026-11-08","","","Kgl. priv. SG Mitterteich 1",""],
["LP 1","H","2026-11-13","20:00","22:00","St. Thomas Oberlind 1",""],
["LG 5","H","2026-11-13","20:00","22:00","SV Mähring 4",""],
["LP 2","A","2026-11-18","20:30","22:30","SV Wildenau 1",""],
["LG 2","A","2026-11-20","20:00","22:00","SV 1861 Wildenau 1",""],
["LG 3","A","2026-11-20","20:00","22:00","SV Wondreb 1",""],
["LG 4","A","2026-11-20","20:00","22:00","SV Mähring 3",""],
["LG 1","A","2026-11-22","11:30","16:30","Wettkampftag bei Oberlind","11:30 gegen Altbachschützen Hausen 1, 15:00 gegen St. Thomas Oberlind 1"],
["LP 1","A","2026-11-25","19:30","21:30","SV Groschlattengrün 1",""],
["LG 5","A","2026-11-27","19:00","21:00","SV Schönhaid 2",""],
["LP 3","H","2026-11-27","20:00","22:00","SV Ottengrün 2",""],
["LP Auflage","A","2026-11-29","","","SV Schönhaid 1",""],
["Training","H","2026-12-02","19:00","21:00","",""],
["LP 2","H","2026-12-02","19:30","21:30","SG Tirschenreuth 2",""],
["Jugend","H","2026-12-04","17:30","19:00","",""],
["LG 4","H","2026-12-04","19:00","21:00","SV Hundsbach 2",""],
["LG 2","H","2026-12-04","20:00","22:00","Eichenlaub Neustadt 1",""],
["LG 3","H","2026-12-04","20:00","22:00","SV Wildenau 3",""],
["Jugend","H","2026-12-09","18:00","19:00","",""],
["Training","H","2026-12-09","19:00","21:00","",""],
["LP 1","H","2026-12-11","20:00","22:00","SV Luhetal Kaimling 1",""],
["LG 5","A","2026-12-11","20:00","22:00","SV Pechbrunn 1",""],
["LP 3","H","2026-12-11","20:00","22:00","Kgl. priv. SG Mitterteich 2",""],
["LG 1","A","2026-12-13","11:30","15:00","Wettkampftag bei Laaber","11:30 gegen SSG Weiherhammer 1, 13:30 gegen Drei Tannen Lehen 1"],
["Training","H","2026-12-16","19:00","21:00","",""],
["Jugend","H","2026-12-18","17:30","19:00","mit kleiner Weihnachtsfeier",""],
["LG 2","A","2026-12-18","20:00","22:00","SG Grünthal Liebenstein 1",""],
["Training","H","2026-12-23","19:00","21:00","",""],
["Training","H","2026-12-30","19:00","21:00","",""],
["Training","H","2027-01-06","19:00","21:00","",""],
["Training","H","2027-01-13","19:00","21:00","",""],
["LG 3","A","2027-01-15","19:00","21:00","SG Tirschenreuth 2",""],
["LG 4","A","2027-01-15","19:00","21:00","SV Groschlattengrün 2",""],
["LG 2","A","2027-01-15","20:00","22:00","SV 1956 Waldthurn 2",""],
["LP 2","A","2027-01-15","20:00","22:00","Kgl. priv. SG Waldsassen 2",""],
["Training","H","2027-01-20","19:00","21:00","",""],
["LP 3","A","2027-01-20","20:00","22:00","SV Wildenau 2",""],
["LP 1","A","2027-01-22","20:00","22:00","In Treue fest Gebhardsreuth 1",""],
["LG 5","A","2027-01-22","20:00","22:00","SV Wildenau 5",""],
["LG 1","A","2027-01-24","10:00","15:00","Wettkampftag bei Zeitlarn","10:00 gegen Freischütz Zeitlarn 1, 13:30 gegen SV 1956 Waldthurn 1"],
["Training","H","2027-01-27","19:00","21:00","",""],
["LP 2","H","2027-01-27","19:30","21:30","SG Liebenstein 1",""],
["LG 4","H","2027-01-29","19:00","21:00","SV Griesbach 3",""],
["LG 3","H","2027-01-29","20:00","22:00","SV Schönhaid 1",""],
["LG 2","A","2027-01-30","19:30","21:30","SG 1925 Moosbach 1",""],
["LP Auflage","H","2027-01-31","","","ZSG Königshütte 1",""],
["Training","H","2027-02-03","19:00","21:00","",""],
["LG 5","H","2027-02-05","20:00","22:00","SG Liebenstein 3",""],
["LP 3","H","2027-02-05","20:00","22:00","SG Bärnau 1",""],
["Training","H","2027-02-10","19:00","21:00","",""],
["LG 3","A","2027-02-12","20:00","22:00","SV Hundsbach 1",""],
["LG 4","A","2027-02-12","20:00","22:00","SV Wildenau 4",""],
["LP 2","A","2027-02-12","20:00","22:00","SV Großensees 1",""],
["Training","H","2027-02-17","19:00","21:00","",""],
["LG 5","A","2027-02-19","19:00","21:00","SV Mähring 4",""],
["LP 1","H","2027-02-19","20:00","22:00","SV Ringelstein Ottengrün 1",""],
["LP Auflage","A","2027-02-21","","","Kgl. priv. SG Mitterteich 1",""],
["Training","H","2027-02-24","19:00","21:00","",""],
["LP 2","H","2027-02-24","19:30","21:30","SV Wildenau 1",""],
["LG 4","H","2027-02-26","19:00","21:00","SV Mähring 3",""],
["LG 2","A","2027-02-26","20:00","22:00","St. Thomas Oberlind 2",""],
["LG 3","H","2027-02-26","20:00","22:00","SV Wondreb 1",""],
["Training","H","2027-03-03","19:00","21:00","",""],
["LP 3","A","2027-03-05","19:30","21:30","SV Ottengrün 2",""],
["LP 1","A","2027-03-05","20:00","22:00","St. Thomas Oberlind 1",""],
["LG 5","H","2027-03-05","20:00","22:00","SV Schönhaid 2",""],
["LP 2","A","2027-03-08","20:00","22:00","SG Tirschenreuth 2",""],
["Training","H","2027-03-10","19:00","21:00","",""],
["LG 2","H","2027-03-12","20:00","22:00","SV 1861 Wildenau 1",""],
["LG 3","A","2027-03-12","20:00","22:00","SV Wildenau 3",""],
["LG 4","A","2027-03-12","20:00","22:00","SV Hundsbach 2",""],
["LP Auflage","H","2027-03-14","","","SV Schönhaid 1",""],
["LG 1","A","2027-03-14","10:00","14:00","Wettkampftag bei Weiherhammer","10:00 gegen St. Thomas Oberlind 1, 12:30 gegen Altbachschützen Hausen 1"],
["Training","H","2027-03-17","19:00","21:00","",""],
["LP 1","H","2027-03-19","20:00","22:00","SV Groschlattengrün 1",""],
["LP 3","A","2027-03-19","20:00","22:00","Kgl. priv. SG Mitterteich 2",""],
["LG 5","H","2027-03-19","20:00","22:00","SV Pechbrunn 1",""],
["Training","H","2027-03-24","19:00","21:00","",""],
["Training","H","2027-03-31","19:00","21:00","",""],
["LP 1","A","2027-04-02","20:00","22:00","SV Luhetal Kaimling 1",""],
["LG 1","H","2027-04-04","10:00","16:30","Wettkampftag Oberpfalzliga","10:00 gegen SG Wilhelm Tell Laaber 1, 15:00 gegen Drei Tannen Lehen 1. Beide Gruppen schießen in Fuchsmühl, Stände ganztägig belegt."],
["Training","H","2027-04-07","19:00","21:00","",""],
["LG 2","A","2027-04-09","20:00","22:00","Eichenlaub Neustadt 1",""],
["Training","H","2027-04-14","19:00","21:00","",""],
["Training","H","2027-04-21","19:00","21:00","",""],
["LG 2","H","2027-04-23","20:00","22:00","SG Grünthal Liebenstein 1",""],
["Training","H","2027-04-28","19:00","21:00","",""],
["Training","H","2027-05-05","19:00","21:00","",""],
["LG 2","H","2027-05-07","20:00","22:00","SV 1956 Waldthurn 2",""],
["Training","H","2027-05-12","19:00","21:00","",""],
["Training","H","2027-05-19","19:00","21:00","",""],
["Training","H","2027-05-26","19:00","21:00","",""],
["Training","H","2027-06-02","19:00","21:00","",""],
["Training","H","2027-06-09","19:00","21:00","",""],
["Training","H","2027-06-16","19:00","21:00","",""],
["Training","H","2027-06-23","19:00","21:00","",""],
["Training","H","2027-06-30","19:00","21:00","",""],
["Training","H","2027-07-07","19:00","21:00","",""],
["Training","H","2027-07-14","19:00","21:00","",""],
["Training","H","2027-07-21","19:00","21:00","",""],
["Training","H","2027-07-28","19:00","21:00","",""],
["Training","H","2027-08-04","19:00","21:00","",""],
["Training","H","2027-08-11","19:00","21:00","",""],
["Training","H","2027-08-18","19:00","21:00","",""],
["Training","H","2027-08-25","19:00","21:00","",""]];
const SNAPDAY='22.12.2026',SRV='Google Calendar';
// [Kurzname, Farbe, Textfarbe]
const T=[['LG 1','#d50000','#fff'],['LG 2','#c23c12','#fff'],['LG 3','#f6bf26','#17231b'],['LG 4','#ea8b83','#17231b'],['LG 5','#8e24aa','#fff'],['LP 1','#3f51b5','#fff'],['LP 2','#0277b0','#fff'],['LP 3','#a9b4ec','#17231b'],['LP Auflage','#0b6b35','#fff'],['Training','#5a5f5c','#fff'],['Jugend','#45c48a','#17231b'],['Sonstiges','#6d4c33','#fff']];
const col=k=>T.find(t=>t[0]===k)||[k,'#444','#fff'];
const $=i=>R.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const p2=n=>String(n).padStart(2,'0'),D=s=>new Date(s+'T12:00:00Z'),I=d=>isNaN(d)?'':d.toISOString().slice(0,10),add=(s,n)=>{const d=D(s);d.setUTCDate(d.getUTCDate()+n);return I(d)};
const F=(s,o)=>D(s).toLocaleDateString('de-DE',{timeZone:'UTC',...o}),long=s=>F(s,{weekday:'long',day:'numeric',month:'long',year:'numeric'}),short=s=>F(s,{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric'});
const bf=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const berlin=x=>{const o=Object.fromEntries(bf.formatToParts(new Date(x)).map(p=>[p.type,p.value]));return[`${o.year}-${o.month}-${o.day}`,`${o.hour}:${o.minute}`]};
const min=t=>+t.slice(0,2)*60+ +t.slice(3),mon=s=>add(s,-((D(s).getUTCDay()+6)%7));
let [today,nowT]=berlin(Date.now());
const y0=+today.slice(0,4)-(+today.slice(5,7)<9?1:0),R0=y0+'-09-01',R1=(y0+1)+'-12-31';
// Termin: k Gruppe, h H|A, d Tag, s Beginn, e Ende, t Text, n Notiz, est Ende geschätzt, all ganztägig, x entfällt
const SNAPEV=SNAP.map(([k,h,d,s,e,t,n])=>({k,h,d,s,e,t,n,est:!!e}));let EV=SNAPEV,live=null,bad=[];
let S={off:[],ha:'',v:'m',d:today};
try{const o=JSON.parse(localStorage.getItem('sb-kalender')||'{}');for(const k of['off','ha','v'])if(k in o)S[k]=o[k]}catch{}
const save=()=>{try{localStorage.setItem('sb-kalender',JSON.stringify({off:S.off,ha:S.ha,v:S.v}))}catch{}};
const by=(a,b)=>(a.d+(a.s||'00'))<(b.d+(b.s||'00'))?-1:1;
const house=d=>EV.filter(e=>e.d===d&&e.h==='H'&&!e.x).sort(by);
const vis=e=>!S.off.includes(e.k)&&(!S.ha||S.ha===e.h);
const open=e=>!e.s&&!e.all;
function state(d){const h=house(d);if(!h.length)return['frei','frei'];
 if(h.some(e=>e.all))return['belegt','ganztägig belegt'];
 const t=h.filter(e=>e.s);if(!t.length)return['offen','Uhrzeit offen'];
 // zusammenhängende Zeiten zusammenfassen
 const r=[];for(const e of t){const l=r.at(-1);if(l&&e.s<=l[1]){if(e.e>l[1]){l[1]=e.e;l[2]=e.est}}else r.push([e.s,e.e,e.est])}
 return['belegt',r.map(x=>`${hm(x[0])} bis ${x[2]?'ca. ':''}${hm(x[1])} Uhr`).join(', ')+(h.some(open)?', dazu Uhrzeit offen':'')]}
const hm=t=>t.replace(/^0/,'').replace(':00',''),when=e=>e.all?'ganztägig':e.s?`${hm(e.s)} bis ${e.est?'ca. ':''}${hm(e.e)} Uhr`:'Uhrzeit offen';
const what=e=>e.t?(/^(Wettkampftag|mit )/.test(e.t)||!/^L[GP]/.test(e.k)?e.t:(e.h==='H'?'gegen ':'bei ')+e.t):'';
const tag=(e,x='')=>{const c=col(e.k);return`<span class="t ${e.h} ${e.x?'x':''}" style="--c:${c[1]};--f:${c[2]}">${esc(e.k)}${x}</span>`};
function now(){const h=EV.filter(e=>e.d===today&&!e.x).sort(by),t=EV.filter(e=>e.h==='H'&&!e.x&&(e.d>today||e.d===today&&(!e.e||e.e>nowT))).sort(by)[0],g=EV.filter(e=>/^L[GP]/.test(e.k)&&!e.x&&(e.d>today||e.d===today&&(!e.e||e.e>nowT))).sort(by)[0];
 const l=e=>`${short(e.d)}, ${e.s?hm(e.s)+' Uhr':when(e)}: ${esc(e.k)} ${esc(what(e))}`;
 $('now').innerHTML=`<b>${long(today)}</b><p>${h.length?'Heute: '+h.map(e=>`${esc(e.k)} ${when(e)}${e.h==='A'?' (auswärts)':''}`).join(', '):'Heute keine Termine'}</p>${t?`<p>Nächster Termin im Haus: ${l(t)}</p>`:''}${g?`<p>Nächster Wettkampf: ${l(g)} (${g.h==='H'?'heim':'auswärts'})</p>`:''}`}
function side(){const d=S.d,st=state(d),l=EV.filter(e=>e.d===d).sort(by),v=l.filter(vis);
 $('side').innerHTML=`<h2>${F(d,{weekday:'long',day:'numeric',month:'long'})}</h2><p class="st ${st[0]}">Schützenhaus: ${st[0]==='belegt'&&!/^ganz/.test(st[1])?'belegt '+st[1]:st[1]}</p><ul>${v.map(e=>`<li class="ev">${tag(e)}<p class="${e.x?'x':''}"><b>${when(e)}</b> ${esc(what(e))}</p><small>${e.x?'entfällt':e.h==='H'?'im Schützenhaus':'auswärts'}${e.n?'. '+esc(e.n):''}</small></li>`).join('')}</ul>${l.length>v.length?`<p>${l.length-v.length} weitere ausgeblendet durch Filter.</p>`:l.length?'':'<p>Keine Termine eingetragen.</p>'}`}
function month(){const m=S.d.slice(0,7),a=mon(m+'-01');let h=['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>`<b>${x}</b>`).join('');
 for(let i=0;i<42;i++){const d=add(a,i);if(i%7===0&&i&&d.slice(0,7)>m)break;if(d.slice(0,7)!==m){h+='<span></span>';continue}
 const st=state(d),v=EV.filter(e=>e.d===d&&vis(e)).sort(by);
 h+=`<button class="day ${st[0]} ${d<today?'past':''} ${d===today?'today':''}" data-d="${d}" aria-pressed="${d===S.d}" aria-label="${long(d)}, ${st[0]} ${st[0]==='frei'?'':st[1]}${v.length?', '+v.map(e=>esc(e.k)+(e.h==='H'?' heim':' auswärts')).join(', '):''}"><span class="n"><span>${+d.slice(8)}</span></span><small>${st[1]}</small><span class="g">${v.map(e=>tag(e,e.s?', '+hm(e.s)+' Uhr':'')).join('')}</span></button>`}
 $('list').className='mon';$('list').innerHTML=h;side()}
function week(){const a=mon(S.d),ds=[...Array(7)].map((_,i)=>add(a,i)),t=ds.flatMap(house).filter(e=>e.s),lo=Math.min(16,...t.map(e=>Math.floor(+e.s.slice(0,2)/2)*2)),pc=m=>(m/60-lo)/(24-lo)*100;
 const hs=[];for(let x=lo;x<=24;x+=lo<12?4:2)hs.push(x);if(hs.at(-1)!==24)hs.push(24);
 let h=`<div class="wk hd" style="border:0;padding-bottom:0"><h3></h3><div class="hr">${hs.map(x=>`<span style="left:${pc(x*60)}%">${x} Uhr</span>`).join('')}</div></div>`;
 for(const d of ds){const H=house(d),L=[],o=H.some(open),v=EV.filter(e=>e.d===d&&vis(e)).sort(by);let b='';
 for(const e of H){if(!e.s&&!e.all)continue;const s=e.all?lo*60:min(e.s),z=e.all?1440:min(e.e)||1440;let i=L.findIndex(q=>q<=s);if(i<0)i=L.length;L[i]=z;const c=vis(e)?col(e.k):['belegt','#777','#fff'];
 b+=`<span class="bl ${e.est?'e':''}" style="--c:${c[1]};--f:${c[2]};top:${4+i*32}px;left:${pc(s)}%;width:${pc(z)-pc(s)}%" title="${esc(c[0]+' '+when(e))}">${esc(c[0])}</span>`}
 h+=`<div class="wk"><h3>${F(d,{weekday:'long'})}<small>${F(d,{day:'numeric',month:'long'})}${d===today?', heute':''}</small></h3><div class="tr ${o?'o':''}" style="--h:${Math.max(1,L.length)*32+4}px">${hs.slice(1,-1).map(x=>`<s style="left:${pc(x*60)}%"></s>`).join('')}${b}${!H.length?'<em>frei</em>':o&&!b?'<em>Heimkampf, Uhrzeit offen</em>':''}</div>${v.length?`<div class="d">${v.map(e=>`<span class="${e.x?'x':''}">${tag(e)}${when(e)} ${esc(what(e))}${e.h==='A'?' (auswärts)':''}</span>`).join('')}</div>`:''}</div>`}
 $('list').className='';$('list').innerHTML=h}
const cur=()=>EV.filter(e=>vis(e)&&e.d>=S.d.slice(0,7)+'-01'&&e.d.slice(0,7)===S.d.slice(0,7)).sort(by);
function list(){const l=cur();$('list').className='';$('list').innerHTML=l.map(e=>`<div class="li"><b>${short(e.d)}</b>${tag(e)}<p class="${e.x?'x':''}"><b>${when(e)}</b> ${esc(what(e))} ${e.h==='A'?'(auswärts)':'(im Schützenhaus)'}</p></div>`).join('')||'<p>In diesem Monat gibt es mit diesen Filtern keine Termine.</p>'}
function draw(){now();
 const ks=T.filter(t=>t[0]!=='Sonstiges'||EV.some(e=>e.k==='Sonstiges')).map(t=>t[0]);for(const e of EV)if(!ks.includes(e.k))ks.push(e.k);
 $('chips').innerHTML=ks.map(k=>`<button class="chip" data-k="${esc(k)}" aria-pressed="${!S.off.includes(k)}" style="--c:${col(k)[1]}"><i></i>${esc(k)}</button>`).join('');
 $('ha').innerHTML=[['','Heim und auswärts'],['H','Nur Heim'],['A','Nur auswärts']].map(x=>`<button data-h="${x[0]}" aria-pressed="${S.ha===x[0]}">${x[1]}</button>`).join('');
 $('vw').innerHTML=[['m','Monat'],['w','Woche'],['l','Liste']].map(x=>`<button data-v="${x[0]}" aria-pressed="${S.v===x[0]}">${x[1]}</button>`).join('');
 const a=mon(S.d);$('ttl').textContent=S.v==='w'?`${F(a,{day:'numeric',month:'short'})} bis ${F(add(a,6),{day:'numeric',month:'short',year:'numeric'})}`:F(S.d,{month:'long',year:'numeric'});
 $('two').className='two '+(S.v==='m'?'m':'');$('side').hidden=S.v!=='m';
 $('prev').disabled=(S.v==='w'?a:S.d.slice(0,7)+'-01')<=R0;$('next').disabled=(S.v==='w'?add(a,7):S.d.slice(0,7)+'-31')>=R1;
 ({m:month,w:week,l:list})[S.v]();
 const j=EV.filter(e=>e.k==='Jugend').map(e=>e.d).sort().at(-1);$('jug').textContent=j?`Jugendtraining ist bis ${F(j,{day:'numeric',month:'long',year:'numeric'})} eingetragen. Spätere Termine kommen monatlich und können an freien Tagen noch fehlen.`:''}
function go(n){let d;if(S.v==='w')d=add(S.d,7*n);else{const[y,m]=S.d.split('-');d=I(new Date(Date.UTC(+y,+m-1+n,1,12)));if(d.slice(0,7)===today.slice(0,7))d=today}S.d=d<R0?R0:d>R1?R1:d;draw()}
R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const q=b.dataset;
 if(q.k){S.off=S.off.includes(q.k)?S.off.filter(x=>x!==q.k):[...S.off,q.k]}else if('h'in q)S.ha=q.h;else if(q.v)S.v=q.v;else if(q.d){S.d=q.d}
 else if(b.id==='all')S.off=[],S.ha='';else if(b.id==='none')S.off=[...T.map(t=>t[0]),...new Set(EV.map(x=>x.k))];
 else if(b.id==='prev')return go(-1);else if(b.id==='next')return go(1);else if(b.id==='tod')S.d=today;else if(b.id==='ref')return load();else return;
 save();const id=q.d?`[data-d="${q.d}"]`:q.k?`[data-k="${CSS.escape(q.k)}"]`:'h'in q?`[data-h="${q.h}"]`:q.v?`[data-v="${q.v}"]`:'';draw();if(id)R.querySelector(id)?.focus({preventScroll:true})});

// --- Google Kalender (nur lesen) ---
const pay=r=>{let p=r?.payload;if(typeof p==='string')try{p=JSON.parse(p)}catch{}if(p&&typeof p==='object')return p;for(const b of r?.content||[])try{return JSON.parse(b.text)}catch{}throw{code:'upstream_error'}};
function conv(k,e){const ti=String(e.summary||''),out=[];if(e.status==='cancelled')return out;
 if(k==='Sonstiges'&&/^\s*\[(HEIM|AUSWÄRTS)\]/i.test(ti))return out; // alte Doppel der Mannschaftskalender
 const away=/\[AUSWÄRTS\]/i.test(ti)||!/\[HEIM\]/i.test(ti)&&/^L[GP]/.test(k)&&e.location&&!/Fuchsmühl/i.test(e.location);
 let t=ti.replace(/^\s*\[[^\]]*\]\s*/,'');if(/^L[GP]/.test(k))t=t.replace(/^[^·]*·\s*/,'').replace(/^(gegen|bei)\s+/,'');else if(k==='Training')t=t.replace(/^Training\s*(Mittwoch)?\s*/i,'');else if(k==='Jugend')t=t.replace(/^Jugendtraining\s*/i,'');
 const desc=String(e.description||''),b={k,h:away?'A':'H',t,n:'',est:/^L[GP]/.test(k)||/Endzeit geschätzt/i.test(desc),x:/entfällt|abgesagt/i.test(ti)};
 const w=desc.match(/Wettkampftag: ([^]*?)\.(?= *(?:Alle |Beide |Endzeit|Quelle|$))/);if(w)b.n=w[1];
 if(e.start?.date){for(let d=e.start.date,i=0;d<(e.end?.date||add(e.start.date,1))&&i<60;d=add(d,1),i++)out.push({...b,d,s:'',e:'',all:k==='Sonstiges'});return out}
 if(!e.start?.dateTime)return out;const[a,s]=berlin(e.start.dateTime),[z,f]=berlin(e.end?.dateTime||e.start.dateTime);
 if(a===z)out.push({...b,d:a,s,e:f>s?f:'24:00'});else for(let d=a,i=0;d<=z&&i<60;d=add(d,1),i++)if(d<z||f>'00:00')out.push({...b,d,s:d===a?s:'00:00',e:d===z?f:'24:00'});
 return out}
const MSG={needs_reauth:'Die Anmeldung bei Google ist abgelaufen. Bitte in claude.ai unter Einstellungen, Connectors neu verbinden.',server_not_connected:'Google Kalender ist hier nicht verbunden. Das geht in claude.ai unter Einstellungen, Connectors.',selection_required:'Mehrere Google-Verbindungen gefunden. Bitte die mit dem Vereinskonto auswählen.',approval_required:'Der Zugriff auf Google Kalender wurde nicht erlaubt. Mit „Neu laden“ fragt die Seite noch einmal.',not_in_manifest:'Der Zugriff auf Google Kalender ist für diese Seite nicht erlaubt.',consent_required:'Der Zugriff auf Google Kalender wurde nicht erlaubt. Mit „Neu laden“ fragt die Seite noch einmal.',json:'Die aktuellen Termine sind gerade nicht erreichbar. Bitte später neu laden.',nocal:'Im verbundenen Google-Konto liegen die Vereinskalender nicht. Bitte das Vereinskonto verbinden.'};
const say=m=>$('sync').textContent=m;let busy=false,mcp;
// Öffentliche Fassung: .github/workflows/termine.yml holt die Google-Kalender stündlich in den Zweig „termine“.
const JSONURL='https://raw.githubusercontent.com/chemograph/schussbild/termine/termine.json';
async function oeffentlich(){let r,alt=false;
 try{r=await fetch(JSONURL,{cache:'no-cache'});if(!r.ok)throw 0}catch{alt=true;r=await caches.match(JSONURL).catch(()=>{});if(!r)throw{code:'json'}}
 if(!alt)try{(await caches.open('sb-termine')).put(JSONURL,r.clone())}catch{}
 const j=await r.json(),neu=Object.entries(j.kalender).flatMap(([k,l])=>l.flatMap(e=>conv(k,e)));if(!neu.length)throw{code:'json'};
 const da=Object.keys(j.kalender);bad=j.fehlt||[];EV=[...SNAPEV.filter(e=>!da.includes(e.k)),...neu];[today,nowT]=berlin(Date.now());const[d,t]=berlin(j.stand);
 say(`Stand der Termine: ${F(d,{day:'2-digit',month:'2-digit',year:'numeric'})}, ${hm(t)} Uhr, aus dem Vereinskalender.`+(bad.length?` Älterer Stand bei: ${bad.join(', ')}.`:'')+(alt?' Gerade kein Internet, das ist die zuletzt geladene Fassung.':''))}
async function load(){if(busy)return;busy=true;$('ref').disabled=true;say('Termine werden geholt …');
 try{mcp??=await window.claude?.use?.('mcp');if(!mcp){await oeffentlich();throw null}

 const call=async(t,i)=>{for(let n=0;;n++)try{return pay(await mcp.callTool(SRV,t,i,{cache:false}))}catch(e){if(n||!e.retryable)throw e;await new Promise(r=>setTimeout(r,Math.min(e.retryAfterMs||1500,8000)))}};
 const cs=((await call('list_calendars',{pageSize:250})).calendars||[]).map(c=>{const n=String(c.summary||''),m=n.match(/^Fuchsmühl (LG \d+|LP \d+|LP Auflage|Training|Jugend)/);return{id:c.id,k:m?m[1]:n==='Schützenhaus Fuchsmühl'?'Sonstiges':''}}).filter(c=>c.k);
 if(!cs.some(c=>c.k!=='Sonstiges'))throw{code:'nocal'};
 const got={},err=[],q=[...cs];let last;
 await Promise.all([1,2,3,4].map(async()=>{for(let c;c=q.shift();)try{let tok,l=[];do{const r=await call('list_events',{calendarId:c.id,startTime:R0+'T00:00:00',endTime:add(R1,1)+'T00:00:00',pageSize:50,orderBy:'startTime',...(tok?{pageToken:tok}:{})});l.push(...(r.events||[]));tok=r.nextPageToken}while(tok);(got[c.k]??=[]).push(...l.flatMap(e=>conv(c.k,e)))}catch(e){last=e;err.push(c.k)}}));
 if(!Object.keys(got).length)throw last;
 const miss=T.map(t=>t[0]).filter(k=>k!=='Sonstiges'&&!cs.some(c=>c.k===k));bad=[...new Set([...err,...miss])];
 EV=[...EV.filter(e=>bad.includes(e.k)),...Object.entries(got).filter(([k])=>!bad.includes(k)).flatMap(x=>x[1])];
 [today,nowT]=berlin(Date.now());live=nowT;
 say(`Stand: Google Kalender, geholt um ${nowT} Uhr.`+(bad.length?` Nicht geladen: ${bad.join(', ')}. Dort steht noch der ältere Stand.`:''))
 }catch(e){if(e)say((live?`Stand: Google Kalender, geholt um ${live} Uhr. `:`Stand der Termine: ${SNAPDAY}, gespeicherte Fassung. `)+(MSG[e?.code]??'Google Kalender antwortet gerade nicht. Bitte später neu laden.'))}
 busy=false;$('ref').disabled=false;$('ref').hidden=false;draw()}
draw();load();
};
