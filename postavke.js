/* =========================================================
   POSTAVKE ZASLONA – OŠ Ludina
   Ovu datoteku mijenjaš rijetko (satnica, ključ za temperaturu).
   Rasporede mijenjaš u mapi "slike", a obavijesti u "obavijesti.txt".
   ========================================================= */

var POSTAVKE = {

  naslov: "OŠ Ludina",

  // Satnica predmetne nastave: [početak, kraj] svakog sata
  satnicaPredmetna: [
    ["8:00", "8:30"],
    ["8:35", "9:05"],
    ["9:10", "9:40"],
    ["10:00", "10:30"],
    ["10:35", "11:05"],
    ["-", "-"],
    ["-", "-"]
  ],

  // Satnica razredne nastave
  satnicaRazredna: [
    ["8:00", "8:30"],
    ["8:35", "9:05"],
    ["9:25", "9:55"],
    ["10:00", "10:30"],
    ["10:35", "11:05"],
    ["-", "-"],
    ["-", "-"]
  ],

  // Koliko sekundi se prikazuje svaka slika (ako u slike.txt nije drugačije zadano)
  trajanjeSlike: 15,

  // TEMPERATURA
  // 1) Školska meteostanica (Weather Underground)
  stanica: "IVELIK6",
  // API ključ: wunderground.com → prijava vlasnika stanice → "API Keys".
  // Ako je prazno (ili stanica ne šalje podatke), koristi se Open-Meteo.
  wuKljuc: "041dd97bada647339dd97bada6d733bc",

  // 2) Rezerva: Open-Meteo (bez ključa) – procjena za ove koordinate
  mjesto: "Velika Ludina",
  sirina: 45.613,
  duzina: 16.620,

  // OBAVIJESTI iz Google tablice (Datoteka → Dijeli → Objavi na webu → CSV).
  // Stupci: A = obavijest, B = prikazuj od (datum), C = prikazuj do (datum).
  // Ako tablica nije dostupna, koristi se obavijesti.txt. Ako je prazno, koristi se samo obavijesti.txt.
  obavijestiTablica: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQRKitnHlxAyD_ArTnayRKkcRK8XNwQVPltXMUfJmG-vk8MT6yT6ohCTThf7mjTFtYecZsrUn83Efbe/pub?output=csv",

  // Svakih koliko minuta se ponovno učitavaju obavijesti i popis slika
  osvjezavanjeMin: 5
};
