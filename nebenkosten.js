// Nebenkosten: was zum Endpreis (Reisepreis und Flüge) noch dazukommt. Eigene Schätzung, hier ändern, dann `npm run seiten`.
// Der Vergleich zeigt sie als eigene Zeile unter dem Endpreis; der Endpreis selbst bleibt Reisepreis plus Flüge.
// Nichts davon steckt im Reisepreis des Veranstalters (notIncluded der Reisedatei) oder in den Flügen aus flights.js.
// Je Reise:
//  visa   Einreise und Visa: eur je Person (auch je Kind), fester Betrag, nur der Kurs ist gerundet
//  tips   Trinkgeld: Zeilen [wer, Tage, US-Dollar je Tag], je Gruppe (die Richtwerte gelten für ein Paar oder eine Familie zusammen)
//  meals  Mittag- und Abendessen, die nicht im Programm stehen: Zeilen [Land, Zahl der Mahlzeiten, Euro je Erwachsenem]; Kinder bis 11 Jahre zählen halb
// Für alle Reisen gleich: health (Auslandskrankenversicherung, Jahresvertrag für die Familie) und cancel (Reiserücktritt mit Reiseabbruch als Anteil am Endpreis).
// Mahlzeiten gezählt: je Tag Mittag- und Abendessen, abzüglich der Mahlzeiten laut Programm (`meal` der Tage); Frühstück ist ab Tag 2 im Reisepreis.
// Preis je Mahlzeit: die Hälfte dessen, was Wise (Daten von Numbeo) für ein Drei-Gänge-Essen für zwei im mittleren Restaurant nennt.
const USD=1.0662,IDR=19899; // 1 € = 1,0662 US-Dollar (EZB, 29.12.2026, wie in flights.js) = 19.899 Rupiah (Banque de France, 11.12.2026, wie in diy.js)
const usd=n=>Math.round(n/USD),idr=n=>Math.round(n/IDR);
module.exports={
 asOf:'31.12.2026',
 fx:'Umgerechnet mit 1 € = 1,0662 US-Dollar (EZB, 29.12.2026) = 19.899 Rupiah (Banque de France, 11.12.2026)',
 health:{eur:35,text:'Auslandskrankenversicherung als Jahresvertrag für die Familie, rund 35 €. Habt ihr schon eine, entfällt der Betrag.',src:['ruv','vz']},
 cancel:{pct:0.037,text:'Reiserücktritt mit Reiseabbruch, gerechnet mit 3,7 % vom Endpreis. Das ist hochgerechnet aus einem Beispiel der Stiftung Warentest (112 € bei 3.000 € Reisepreis); der echte Beitrag hängt von Tarif und Preisstufe ab. Die Versicherung ist freiwillig.',src:['test']},
 sources:{
  aaLaos:['Auswärtiges Amt, Laos','https://www.auswaertiges-amt.de/de/service/laender/laos-node/laossicherheit/201048'],
  aaVietnam:['Auswärtiges Amt, Vietnam','https://www.auswaertiges-amt.de/de/service/laender/vietnam-node/vietnamsicherheit/217274'],
  aaIndonesien:['Auswärtiges Amt, Indonesien','https://www.auswaertiges-amt.de/de/service/laender/indonesien-node/indonesiensicherheit-212396'],
  aaSingapur:['Auswärtiges Amt, Singapur','https://www.auswaertiges-amt.de/de/service/laender/singapur-node/singapursicherheit-225412'],
  ruv:['R+V, Reisekrankenversicherung für Familien (ab 33,60 € im Jahr)','https://www.ruv.de/reiseversicherung/reisekrankenversicherung-familie'],
  vz:['Verbraucherzentrale NRW (Familientarife ab rund 20 € im Jahr, Stand 16.02.2026)','https://www.verbraucherzentrale.nrw/node/13885'],
  test:['Stiftung Warentest, Reiserücktrittsversicherung','https://www.test.de/Reiseruecktrittsversicherung-5171444-0/'],
  etgVietnam:['Experience Travel Group, Trinkgeld in Vietnam','https://www.experiencetravelgroup.com/blog/tipping-guidelines-vietnam'],
  etgIndonesien:['Experience Travel Group, Trinkgeld in Indonesien','https://www.experiencetravelgroup.com/blog/tipping-guidelines-indonesia/'],
  wiseHanoi:['Wise, Lebenshaltungskosten Hanoi 2026','https://wise.com/us/cost-of-living/vietnam/hanoi'],
  wiseVientiane:['Wise, Lebenshaltungskosten Vientiane 2026','https://wise.com/us/cost-of-living/laos/vientiane'],
  wiseBali:['Wise, Lebenshaltungskosten Bali 2026','https://wise.com/us/cost-of-living/indonesia/bali'],
  wiseSingapur:['Wise, Lebenshaltungskosten Singapur 2026','https://wise.com/us/cost-of-living/singapore/singapore']
 },
 trips:{
  'laos-vietnam':{
   visa:{eur:usd(50),text:'Laos: E-Visum für 50 US-Dollar je Person; für Kinder ist keine Ermäßigung genannt, das Kind ist voll gerechnet. Bei der Einreise am Flughafen kostet das Visum 40 US-Dollar. Vietnam: bis 45 Tage ohne Visum.',src:['aaLaos','aaVietnam']},
   tips:{rows:[['Reiseleitung',12,8.5],['Fahrer',12,3.5]].map(r=>[r[0],r[1],r[2],usd(r[1]*r[2])]),
    text:'Richtwert für Vietnam je Gruppe und Tag: Reiseleitung 7 bis 10 US-Dollar, Fahrer 3 bis 4 US-Dollar. Gerechnet ist die Mitte für die 12 Tage mit Programm oder Fahrt. Für Laos lag kein eigener Richtwert vor, dort gilt derselbe Satz als Annahme. Trinkgeld für die Schiffsbesatzung ist nicht eingerechnet.',src:['etgVietnam']},
   meals:{rows:[['Laos',11,8],['Vietnam',13,12]],
    text:'24 Mittag- und Abendessen stehen nicht im Programm: 11 in Laos zu rund 8 € je Erwachsenem, 13 in Vietnam zu rund 12 €. Im Programm enthalten sind die Streetfood-Tour, ein Mittagessen in Mai Chau und zwei Mahlzeiten auf dem Schiff.',src:['wiseVientiane','wiseHanoi']}},
  'bali':{
   visa:{eur:idr(500000)+idr(150000),text:'Indonesien: Visum bei der Einreise für 500.000 Rupiah und Touristenabgabe für Bali von 150.000 Rupiah, beides je Person. Ob Kinder weniger zahlen, steht dort nicht; das Kind ist voll gerechnet. Singapur: bis 90 Tage ohne Visum.',src:['aaIndonesien','aaSingapur']},
   tips:{rows:[['Reiseleitung bei Ausflügen',3,12],['Fahrer',6,7.5]].map(r=>[r[0],r[1],r[2],usd(r[1]*r[2])]),
    text:'Richtwert für Indonesien je Tag: Reiseleitung rund 12 US-Dollar, Fahrer 7 bis 8 US-Dollar, nichts für reine Flughafentransfers. Gerechnet sind 6 Tage mit Fahrer und 3 Ausflüge mit Reiseleitung; an wie vielen Tagen wirklich eine Reiseleitung dabei ist, nennt das Programm nicht genau.',src:['etgIndonesien']},
   meals:{rows:[['Singapur',4,31],['Bali',20,14]],
    text:'24 Mittag- und Abendessen stehen nicht im Programm: 4 in Singapur zu rund 31 € je Erwachsenem, 20 auf Bali zu rund 14 €. Im Programm enthalten sind ein Mittagessen im Dorf bei Ubud und die Foodie-Tour.',src:['wiseSingapur','wiseBali']}}
 }
};
