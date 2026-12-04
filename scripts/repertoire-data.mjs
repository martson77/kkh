// Repertoar sedan körens start 2017. Driver sidan /repertoar/.
//
// Lägg till nya framföranden sist i rätt år (äldst först inom året) –
// sidan visar dem automatiskt med det senaste överst.
//
// Fält per framförande:
//   date      "YYYY-MM-DD" (utelämna om datumet är okänt)
//   alsoOn    fler datum för samma program, t.ex. ["2019-04-14"]
//   dateLabel egen datumtext när programmet gavs flera gånger
//   type      t.ex. "Konsert", "Högmässa", "Köresa"
//   name      konsertens titel om den har en
//   note      kort tilläggsinformation
//   venue     plats om det inte är Högalidskyrkan eller om den är värd att nämna
//   slugs     konsertsidor i site-data.mjs att länka till
//   works     [tonsättare, verk, { premiere: true } | { note: "orgel" }]
//             Tonsättare skrivs med fullständigt namn och på samma sätt varje
//             gång, så att tonsättarregistret blir rätt. Använd null för
//             traditionella sånger och okända tonsättare.

export const repertoirePage = {
  title: "Repertoar sedan 2017",
  lead:
    "Här finns allt Kammarkören Högalid har sjungit i konserter och gudstjänster sedan kören bildades – från renässansmotetter och barockens stora verk till nyskriven musik och uruppföranden.",
  // Större verk som lyfts fram överst. Åren räknas fram ur listan nedan.
  highlights: [
    { composer: "Claudio Monteverdi", title: "Mariavesper" },
    { composer: "Johann Sebastian Bach", title: "Johannespassionen" },
    { composer: "Johann Sebastian Bach", title: "Juloratoriet" },
    { composer: "Georg Friedrich Händel", title: "Messias", label: "Messias, del 1" },
    { composer: "Benjamin Britten", title: "Saint Nicolas" },
    { composer: "Johann Joseph Fux", title: "Kaiserrequiem" },
    { composer: "Maurice Duruflé", title: "Requiem" },
    { composer: "Carl Heinrich Graun", title: "Der Tod Jesu" },
    { composer: "Marc-Antoine Charpentier", title: "Te Deum" },
    { composer: "Jan Dismas Zelenka", title: "Missa Sancti Josephi" },
    { composer: "Martín Palmeri", title: "Misa Tango" },
    { composer: "Ariel Ramírez", title: "Misa criolla" },
  ],
};

// Namn som inte ska räknas som tonsättare i registret.
export const nonComposers = ["Gregoriansk sång", "Anonym"];

// Efternamn som inte är det sista ordet i namnet.
export const composerSortNames = {
  "Josquin des Prez": "Josquin",
  "Orlando di Lasso": "Lasso",
  "Ralph Vaughan Williams": "Vaughan Williams",
  "Giovanni Pierluigi da Palestrina": "Palestrina",
};

export const repertoireYears = [
  {
    year: 2017,
    note: "Kören bildades 2017 av Benedikt Melichar.",
    events: [
      {
        type: "Gudstjänst",
        works: [
          ["William Byrd", "Sing joyfully"],
          ["Thomas Weelkes", "When David heard"],
          ["Henry Purcell", "I was glad"],
        ],
      },
      {
        date: "2017-03-28",
        type: "Konsert",
        note: "Tillsammans med Eric Ericssons Kammarkör",
        works: [
          ["William Byrd", "Sing joyfully"],
          ["Thomas Weelkes", "When David heard"],
          ["Johann Sebastian Bach", "Lobet den Herrn, alle Heiden"],
        ],
      },
      {
        type: "Musikgudstjänst",
        works: [["Franz Liszt", "Missa choralis"]],
      },
      {
        date: "2017-05-21",
        type: "Vårkonsert",
        works: [
          ["William Byrd", "Sing joyfully"],
          ["Thomas Weelkes", "When David heard"],
          ["Georg Philipp Telemann", "Also hat Gott die Welt geliebt"],
          ["Hugo Distler", "Also hat Gott die Welt geliebt"],
          ["Hugo Distler", "Jesus Christus, unser Heiland"],
          ["Heinrich Schütz", "Verleih uns Frieden"],
          ["Heinrich Schütz", "Gib unsern Fürsten"],
          ["Hugo Distler", "Verleih uns Frieden"],
          ["Hugo Distler", "Nun bitten wir (SSA)"],
          ["Georg Friedrich Händel", "As pants the hart"],
          ["Hugo Distler", "Wie der Hirsch schreit"],
          ["Hans Leo Hassler", "Laudem dicite"],
        ],
      },
      {
        date: "2017-10-01",
        type: "Höstkonsert",
        works: [
          ["Antonio Vivaldi", "Gloria"],
          ["Knut Nystedt", "Missa brevis: Kyrie, Gloria"],
        ],
      },
      {
        date: "2017-10-15",
        type: "Högmässa",
        works: [["Knut Nystedt", "Missa brevis: Kyrie, Gloria, Sanctus"]],
      },
      {
        date: "2017-11-04",
        type: "Allhelgonakonsert",
        works: [["Johann David Heinichen", "Requiem"]],
      },
      {
        date: "2017-11-12",
        type: "Högmässa",
        works: [
          ["Bengt Hallberg", "Å, om jag kunde"],
          ["Johann David Heinichen", "Lux aeterna och Dona eis requiem (ur Requiem)"],
          ["Francesco Acquista", "Låt det eviga ljuset"],
        ],
      },
      {
        date: "2017-12-03",
        type: "Högmässa och adventskonsert",
        note: "Första advent",
        works: [
          ["Gregoriansk sång", "Hosanna filio David"],
          ["Zoltán Kodály", "Veni, veni Emmanuel"],
          ["Anders Öhrwall", "Dotter Sion"],
          ["Jens Klimek", "Ne timeas, Maria"],
          ["William Mathias", "Lift up your heads, O ye gates"],
          ["Paul Manz", "E'en so, Lord Jesus, quickly come"],
          ["Barry Rose", "Angelus ad virginem"],
          ["Edgar Pettman", "The angel Gabriel"],
          ["John Rutter", "Praise ye the Lord"],
          ["Otto Olsson", "Advent"],
          ["Anders Bond", "Bereden väg för Herran"],
          ["James E. Moore", "May the road rise to meet you"],
        ],
      },
    ],
  },
  {
    year: 2018,
    events: [
      {
        date: "2018-01-21",
        type: "Högmässa",
        works: [
          ["Camille Saint-Saëns", "Ave verum corpus"],
          ["Martin Nyström", "As the deer"],
          ["Max Reger", "O Maria, sei gegrüßt"],
          ["Johann Nepomuk David", "Agnus Dei"],
        ],
      },
      {
        date: "2018-02-04",
        type: "Konsert",
        works: [
          ["Max Reger", "Acht Marienlieder"],
          ["Charles Villiers Stanford", "Magnificat och Nunc dimittis"],
        ],
      },
      {
        date: "2018-03-25",
        type: "Konsert",
        works: [["Carl Heinrich Graun", "Der Tod Jesu"]],
      },
      {
        date: "2018-04-22",
        type: "Högmässa",
        works: [
          ["Heinrich Isaac", "Modicum et non videbitis me"],
          ["Charles Villiers Stanford", "Jubilate in C"],
          ["Martin Nyström", "As the deer"],
        ],
      },
      {
        date: "2018-05-18",
        type: "Konsert",
        works: [
          ["Morten Lauridsen", "Les chansons des roses"],
          ["Eric Whitacre", "Five Hebrew Love Songs"],
        ],
      },
      {
        date: "2018-09-16",
        type: "Gudstjänst",
        works: [
          ["Knut Nystedt", "I will praise thee, O Lord"],
          ["Ola Gjeilo", "Unicornis captivatur"],
          ["Eric Whitacre", "Five Hebrew Love Songs, nr 1, 2 och 5"],
        ],
      },
      {
        date: "2018-10-07",
        type: "Konsert",
        works: [
          ["Zoltán Kodály", "Laudes organi"],
          ["Johann Sebastian Bach", "Lobet den Herrn, alle Heiden"],
          ["Knut Nystedt", "I will praise thee, O Lord"],
          ["Knut Nystedt", "Praise the Lord"],
          ["Ola Gjeilo", "Unicornis captivatur"],
        ],
      },
      {
        date: "2018-11-03",
        type: "Gudstjänst",
        works: [["Knut Nystedt", "Missa brevis"]],
      },
      {
        date: "2018-12-13",
        type: "Luciakonserter",
        note: "Två konserter",
        works: [
          [null, "O salutaris hostia"],
          [null, "Stig in, Lucia, stig in"],
          [null, "Sancta Lucia"],
          [null, "Lusse lelle"],
          [null, "Goder afton"],
          [null, "Tärnans visa"],
          [null, "Lussepolska"],
          [null, "Himlen hänger stjärnsvart"],
          [null, "Stjärngossarnas visa"],
          ["Stureborg", "Sankt Staffans visa"],
          ["Hugo Alfvén", "Sankt Staffans visa"],
          [null, "Vittskövlevisan"],
          [null, "Nu tändas tusen juleljus"],
        ],
      },
      {
        date: "2018-12-16",
        type: "Konsert",
        works: [["Georg Friedrich Händel", "Dettingen Te Deum"]],
      },
    ],
  },
  {
    year: 2019,
    events: [
      {
        date: "2019-01-27",
        type: "Högmässa",
        works: [
          ["Hugo Distler", "Herren, vår Gud, är en konung"],
          ["Martin Nyström", "As the deer"],
          ["Johann Nepomuk David", "Agnus Dei"],
        ],
      },
      {
        date: "2019-02-24",
        type: "Högmässa",
        works: [
          ["Camille Saint-Saëns", "Ave verum corpus"],
          ["Sven-David Sandström", "Som en ström"],
          ["John Rutter", "God be in my head"],
        ],
      },
      {
        date: "2019-03-24",
        type: "Konsert",
        works: [
          ["William Byrd", "Magnificat ur The Great Service"],
          ["Franz Schubert", "Mässa nr 2"],
          ["Arvo Pärt", "Magnificat"],
          ["Hans Leo Hassler", "Dixit Maria ad angelum"],
        ],
      },
      {
        date: "2019-04-13",
        alsoOn: ["2019-04-14"],
        dateLabel: "13 och 14 april",
        type: "Konserter",
        note: "Samarbete med Stockholms Kammarkör",
        works: [["Johann Sebastian Bach", "Johannespassionen"]],
      },
      {
        date: "2019-05-16",
        alsoOn: ["2019-05-19"],
        dateLabel: "16–19 maj",
        type: "Köresa",
        venue: "Innsbruck",
        works: [
          ["Ariel Ramírez", "Misa criolla"],
          ["Eric Whitacre", "Five Hebrew Love Songs"],
          ["Anton Bruckner", "Locus iste"],
          ["Johann Sebastian Bach", "Wohl mir, dass ich Jesum habe"],
          ["Hugo Alfvén", "Och jungfrun hon går i ringen"],
          ["Hugo Alfvén", "Uti vår hage"],
          ["Adolf Fredrik Lindblad", "En sommarafton"],
          ["Evert Taube", "Så skimrande var aldrig havet"],
          ["Anders Öhrwall", "I denna ljuva sommartid"],
          ["Waldemar Åhlén", "Sommarpsalm"],
          ["Adolf Fredrik Lindblad", "Längtan till landet"],
        ],
      },
      {
        date: "2019-06-16",
        type: "Vårfestival",
        works: [
          ["Anonym", "Alta Trinità beata"],
          ["Asmussen", "Oh, what a day"],
          ["Eriksson", "Den blida vår är inne"],
          ["Anders Öhrwall", "I denna ljuva sommartid"],
          ["Waldemar Åhlén", "Sommarpsalm"],
          ["Franz Biebl", "Ave Maria"],
          ["Johann Sebastian Bach", "Jesu, meine Freude"],
          ["Eric Whitacre", "Five Hebrew Love Songs"],
        ],
      },
      {
        date: "2019-09-29",
        type: "Högmässa",
        works: [["Wolfgang Amadeus Mozart", "Missa brevis i D-dur, KV 194"]],
      },
      {
        date: "2019-11-02",
        type: "Högmässa",
        works: [
          ["Maurice Duruflé", "Sanctus, Lux aeterna och In paradisum ur Requiem"],
          ["Norman", "Jordens oro viker"],
        ],
      },
      {
        date: "2019-11-02",
        type: "Konsert",
        note: "Samarbete med Stockholms Kammarkör",
        works: [
          ["Maurice Duruflé", "Requiem"],
          ["Louis Vierne", "Messe solennelle för kör och två orglar"],
        ],
      },
      {
        date: "2019-12-08",
        type: "Högmässa",
        works: [
          ["Maurice Duruflé", "Ubi caritas"],
          ["William Byrd", "Sing joyfully"],
          ["Henry Purcell", "I was glad"],
          ["Giuseppe Verdi", "Pater noster"],
        ],
      },
      {
        date: "2019-12-14",
        alsoOn: ["2019-12-15"],
        dateLabel: "14 och 15 december",
        type: "Konserter",
        works: [["Giovanni Alberto Ristori", "Messa per il Santissimo Natale"]],
      },
    ],
  },
  {
    year: 2020,
    note: "Körverksamheten gjorde uppehåll från den 17 mars till sommaren på grund av pandemin.",
    events: [
      {
        date: "2020-02-02",
        type: "Konsert",
        works: [
          ["Francis Poulenc", "Salve Regina"],
          ["Sven-Erik Bäck", "Som hjorten"],
          ["Franz Biebl", "Ave Maria"],
          ["Max Reger", "O Maria"],
          ["Felix Mendelssohn", "Herr, nun lässest du deinen Diener"],
          ["Antonín Dvořák", "Mässa i D-dur"],
        ],
      },
      {
        date: "2020-03-08",
        type: "Högmässa",
        works: [
          ["Sven-Erik Bäck", "Se, vi gå upp till Jerusalem"],
          ["John Stainer", "God so loved the world"],
          ["Anton Bruckner", "Christus factus est"],
        ],
      },
      {
        date: "2020-09-27",
        type: "Konsert",
        works: [
          ["Josquin des Prez", "In te Domine speravi"],
          ["Francis Poulenc", "Tu es Petrus"],
          ["Josef Rheinberger", "Abendlied"],
          ["Josef Rheinberger", "Mässa för dubbelkör i Ess-dur"],
        ],
      },
    ],
  },
  {
    year: 2021,
    note:
      "Under våren 2021 var all körverksamhet inställd på grund av pandemin. Hösten 2021 var Högalidskyrkan stängd för renovering, och kören sjöng i andra kyrkor och lokaler.",
    events: [
      {
        date: "2021-10-03",
        type: "Konsert",
        venue: "Sofia kyrka",
        works: [
          ["Benjamin Britten", "Te Deum in C"],
          ["Orlando di Lasso", "Cor meum"],
          ["William Byrd", "Non nobis, Domine"],
          ["Giovanni Pierluigi da Palestrina", "Gloriosi principes"],
          ["Thomas Tallis", "In pace"],
          ["John Sheppard", "In manus tuas"],
        ],
      },
      {
        date: "2021-11-06",
        type: "Tre korta konserter",
        venue: "Högalids kolumbarium",
        works: [
          ["Orlando di Lasso", "Cor meum"],
          ["William Byrd", "Non nobis, Domine"],
          ["Giovanni Pierluigi da Palestrina", "Gloriosi principes"],
          ["Thomas Tallis", "In pace"],
          ["John Sheppard", "In manus tuas"],
        ],
      },
      {
        date: "2021-11-28",
        type: "Högmässa",
        venue: "Högalids församlingssal",
        works: [
          ["Paul Manz", "E'en so, Lord Jesus, quickly come"],
          ["Otto Olsson", "Advent"],
          ["Georg Friedrich Händel", "Dotter Sion"],
          ["William Mathias", "Lift up your heads, O ye gates"],
        ],
      },
      {
        date: "2021-12-19",
        type: "Konsert",
        venue: "Uppenbarelsekyrkan",
        works: [
          ["Francesco Durante", "Magnificat i B-dur"],
          ["Johann David Heinichen", "Mässa i D-dur"],
        ],
      },
    ],
  },
  {
    year: 2022,
    events: [
      {
        date: "2022-03-27",
        type: "Konsert",
        venue: "Gustav Vasa kyrka",
        works: [
          ["Claudio Monteverdi", "Magnificat secondo"],
          ["Claudio Monteverdi", "Messa a quattro voci"],
          ["Grzegorz Gerwazy Gorczycki", "Completorium"],
        ],
      },
      {
        date: "2022-05-08",
        type: "Högmässa",
        works: [
          ["Johannes Brahms", "Waldesnacht"],
          ["Maurice Duruflé", "Tantum ergo"],
          ["Anton Bruckner", "Locus iste"],
        ],
      },
      {
        date: "2022-06-05",
        type: "Konsert",
        venue: "S:t Jacobs kyrka",
        works: [
          ["Johannes Brahms", "Der bucklichte Fiedler"],
          ["Johannes Brahms", "Das Mädchen"],
          ["Johannes Brahms", "Waldesnacht"],
          ["Maurice Duruflé", "Tantum ergo"],
          ["Anton Bruckner", "Locus iste"],
          ["Olivier Messiaen", "O sacrum convivium"],
          ["Hugo Alfvén", "Dalvisa"],
          ["Lars-Erik Larsson", "Förklädd gud, satserna 2 och 6"],
        ],
      },
      {
        date: "2022-09-18",
        type: "Högmässa",
        works: [
          ["William Byrd", "Justorum animae"],
          ["Claudio Monteverdi", "Cantate Domino"],
          ["Otto Olsson", "Ad Dominum (Psalm 120)"],
          ["Charles Villiers Stanford", "Beati quorum via"],
        ],
      },
      {
        date: "2022-10-09",
        type: "Konsert",
        venue: "Sofia kyrka",
        works: [
          ["William Byrd", "Justorum animae"],
          ["Claudio Monteverdi", "Cantate Domino"],
          ["Otto Olsson", "Ad Dominum (Psalm 120)"],
          ["Charles Villiers Stanford", "Beati quorum via"],
          ["Benjamin Britten", "Rejoice in the Lamb"],
          ["Marc-Antoine Charpentier", "Te Deum"],
        ],
      },
      {
        date: "2022-11-05",
        type: "Högmässa",
        works: [
          ["Benjamin Britten", "Concord"],
          ["John Dowland", "Now, O now I needs must part"],
          ["Sara Wennerberg-Reuter", "Stilla komme och välkomna"],
        ],
      },
      {
        date: "2022-12-04",
        type: "Konsert",
        venue: "Kungsholms kyrka",
        works: [
          ["Zoltán Kodály", "Veni, veni Emmanuel"],
          ["Georg Friedrich Händel", "Messias, del 1 och Halleluja-kören"],
        ],
      },
    ],
  },
  {
    year: 2023,
    events: [
      {
        date: "2023-02-19",
        type: "Högmässa",
        works: [
          [null, "An Irish blessing"],
          ["Thomas Tallis", "If ye love me"],
          ["Edvard Grieg", "Ave maris stella"],
        ],
      },
      {
        date: "2023-03-26",
        type: "Konsert",
        works: [
          ["Antonio Lotti", "Magnificat"],
          ["Edvard Grieg", "Ave maris stella"],
          ["Giuseppe Verdi", "Ave Maria"],
          ["Max Reger", "Mutter, ach in meinem Herzen"],
          ["Sergej Rachmaninov", "Bogoroditse Devo"],
          ["Francis Poulenc", "Salve Regina"],
          ["James MacMillan", "St Patrick's Magnificat"],
        ],
      },
      {
        date: "2023-05-28",
        type: "Musikmässa",
        works: [
          ["Aleksandr Gretjaninov", "Missa Sancti Spiritus"],
          ["Anton Bruckner", "Locus iste"],
        ],
      },
      {
        date: "2023-06-11",
        type: "Återinvigning av Högalidskyrkan",
        works: [
          ["Matthew Peterson", "Högalidsmässan", { premiere: true }],
          ["Anton Bruckner", "Locus iste"],
        ],
      },
      {
        date: "2023-10-08",
        type: "Högmässa",
        works: [
          ["Alessandro Scarlatti", "Exsultate Deo"],
          ["Lodovico Viadana", "Exsultate justi"],
          ["Maurice Duruflé", "Ubi caritas"],
        ],
      },
      {
        date: "2023-11-04",
        type: "Konsert",
        name: "Kejsarrequiem i c-moll",
        works: [["Johann Joseph Fux", "Kaiserrequiem"]],
      },
      {
        date: "2023-12-03",
        type: "Första advent",
        venue: "Vasamuseet",
        works: [
          ["Anders Bond", "Bereden väg för Herran"],
          ["Georg Joseph Vogler", "Hosianna, Davids son"],
          ["Ivar Widéen", "Betlehems stjärna"],
          ["Thomas Helmore", "Veni, veni Emmanuel"],
          ["Ruben Liljefors", "När det lider mot jul"],
          ["Georg Friedrich Händel", "Dotter Sion"],
        ],
      },
      {
        type: "Adventskonsert",
        works: [
          ["Agnestig", "Adventstid (med barnkör)"],
          ["Morten Lauridsen", "O nata lux"],
          ["Fredrik Sixten", "Ropa ut din glädje"],
          ["Thomas Helmore", "Veni, veni Emmanuel"],
          ["Gunnar Wennerberg", "Gören portarna höga"],
          ["Anders Bond", "Bereden väg för Herran"],
          ["Otto Olsson", "Advent"],
          ["Ruben Liljefors", "När det lider mot jul"],
        ],
      },
      {
        date: "2023-12-17",
        type: "Konsert",
        name: "Saint Nicolas",
        works: [["Benjamin Britten", "Saint Nicolas"]],
      },
    ],
  },
  {
    year: 2024,
    events: [
      {
        date: "2024-02-25",
        type: "Högmässa",
        works: [
          ["Anton Bruckner", "Os justi"],
          ["Josef Rheinberger", "Wie lieblich sind deine Wohnungen"],
          ["Sven-David Sandström", "Hör mitt rop"],
          ["Felix Mendelssohn", "Verleih uns Frieden"],
        ],
      },
      {
        date: "2024-03-17",
        type: "Konsert",
        name: "Jesu moder, kärlekens källa",
        works: [
          ["Alessandro Scarlatti", "Magnificat"],
          ["Arvo Pärt", "Magnificat"],
          ["Domenico Scarlatti", "Stabat Mater"],
        ],
      },
      {
        date: "2024-04-21",
        type: "Högmässa",
        works: [
          ["Charles Villiers Stanford", "The Blue Bird"],
          ["Matthias Sköld", "Vår"],
          ["Hugo Distler", "Herren, vår Gud, är en konung"],
          ["William Byrd", "Non nobis, Domine"],
        ],
      },
      {
        date: "2024-05-26",
        dateLabel: "Maj–juni",
        type: "Konsertturné",
        name: "I love thee and thee alone",
        venue: "Högalidskyrkan 26 maj, Stora Tuna kyrka 7 juni och Leksands kyrka 8 juni",
        works: [
          ["Ralph Vaughan Williams", "The turtle dove"],
          ["Matthias Sköld", "Vår"],
          ["Anna Cederberg-Orreteg", "En vänlig grönskas rika dräkt"],
          ["Gustav Holst", "I love my love"],
          ["Charles Villiers Stanford", "The Blue Bird"],
          ["John Dowland", "Say, love"],
          ["John Dowland", "Now, O now I needs must part"],
          ["Hugo Alfvén", "Dalvisa"],
          ["Hugo Alfvén", "Vallvisa"],
          ["Matthew Peterson", "Sommar i bergen"],
          ["Grete Pedersen", "Bruremarsj fra Valsøyfjord"],
          ["Hugo Alfvén", "Uti vår hage"],
          ["Hugo Alfvén", "Och jungfrun hon går i ringen"],
          ["Ralph Vaughan Williams", "Three Part-songs"],
          ["Nils Lindberg", "Shall I compare thee"],
        ],
      },
      {
        date: "2024-06-08",
        type: "Konsert",
        venue: "Alfvénsgården",
        works: [
          ["Hugo Alfvén", "Dalvisa"],
          ["Hugo Alfvén", "Vallvisa"],
          ["Hugo Alfvén", "Uti vår hage"],
          ["Hugo Alfvén", "Och jungfrun hon går i ringen"],
        ],
      },
      {
        date: "2024-09-15",
        type: "Högmässa",
        works: [
          ["Egil Hovland", "Kom och se vad Gud har gjort"],
          ["Josquin des Prez", "In te Domine speravi"],
          ["Jacques Arcadelt", "Il bianco e dolce cigno"],
          ["Sven-David Sandström", "Gud som haver barnen kär"],
        ],
      },
      {
        date: "2024-10-12",
        type: "Konsert",
        name: "En körbankett – Körmusik av kända orgeltonsättare",
        works: [
          ["Jan Pieterszoon Sweelinck", "Ecce prandium"],
          ["César Franck", "Dextera Domini"],
          ["César Franck", "Prélude, fugue et variation", { note: "orgel" }],
          ["Olivier Messiaen", "O sacrum convivium"],
          ["Anton Bruckner", "Os justi"],
          ["Anton Bruckner", "Locus iste"],
          ["Johannes Brahms", "Geistliches Lied"],
          ["Lili Boulanger", "Hymne au soleil"],
          ["Otto Olsson", "Ad Dominum (Psalm 120)"],
          ["Leon Tscholl", "Psalm 65", { premiere: true }],
        ],
      },
      {
        date: "2024-12-01",
        type: "Adventskonserter",
        note: "Tillsammans med församlingens övriga körer",
        works: [
          ["Otto Olsson", "Advent"],
          ["Georg Friedrich Händel", "Dotter Sion"],
          ["Anders Bond", "Bereden väg för Herran"],
          ["Hahn", "Nu väntar"],
          ["Georg Friedrich Händel", "O thou that tellest good tidings to Zion (ur Messias)"],
          ["Agnestig", "Adventstid"],
          ["Zoltán Kodály", "Veni, veni Emmanuel"],
          ["Louis Vierne", "Gloria"],
        ],
      },
      {
        date: "2024-12-15",
        type: "Konsert",
        name: "Juloratorium",
        note: "Med Ann Wallströms barockorkester och solister",
        works: [["Johann Sebastian Bach", "Juloratoriet, del 1, 3 och 6"]],
      },
    ],
  },
  {
    year: 2025,
    events: [
      {
        date: "2025-02-02",
        type: "Högmässa",
        works: [
          ["Jacques Arcadelt", "Ave Maria"],
          ["Felix Mendelssohn", "Herr, nun lässest du deinen Diener"],
          ["Franz Schubert", "Salve Regina"],
        ],
      },
      {
        date: "2025-03-16",
        type: "Konsert",
        name: "Many Waters Cannot Quench Love",
        note: "Solister: Laura Orostica och Christian Wegmann",
        works: [
          ["Edward Elgar", "O salutaris hostia"],
          ["Imogen Holst", "Kyrie och Gloria ur Mass in A minor"],
          ["James MacMillan", "A new song"],
          ["William Byrd", "Non nobis, Domine"],
          ["William Walton", "Jubilate Deo"],
          ["Felix Mendelssohn", "Hear my prayer"],
          ["John Ireland", "Greater love hath no man"],
          ["Billy Joel", "And so it goes"],
        ],
      },
      {
        date: "2025-04-13",
        type: "Högmässa",
        works: [
          ["Fredrik Sixten", "Du som gick före oss"],
          ["Sven-David Sandström", "Gläd dig och jubla"],
          ["Edward Elgar", "O salutaris hostia"],
          ["Anders Bond", "Bereden väg för Herran"],
        ],
      },
      {
        date: "2025-05-24",
        type: "Konsert",
        name: "Venetianskt eko",
        works: [
          ["Giovanni Gabrieli", "Jubilate Deo"],
          ["Andrea Gabrieli", "Usquequo Domine"],
          ["Giovanni Croce", "Ave virgo sponsa"],
          ["Heinrich Isaac", "Vocem iucunditatis"],
          ["Giovanni Gabrieli", "Plaudite, omnis terra"],
          ["Adrian Willaert", "Memento Domine David"],
          ["Claudio Monteverdi", "Laudate Dominum secondo"],
          ["Heinrich Schütz", "Magnificat"],
        ],
      },
      {
        date: "2025-09-28",
        type: "Högmässa",
        works: [
          [null, "Come hither"],
          ["Henry Purcell", "Remember not, Lord, our offences"],
          ["Imogen Holst", "Agnus Dei"],
          ["Thomas Tallis", "If ye love me"],
        ],
      },
      {
        date: "2025-10-26",
        type: "Konsert",
        name: "Acapella",
        works: [
          ["Henry Purcell", "Remember not, Lord, our offences"],
          ["Imogen Holst", "Mass in A minor"],
          ["Josef Rheinberger", "Tonus peregrinus op. 98, sats I–II", { note: "orgel" }],
          ["Pēteris Vasks", "Dona nobis pacem"],
          ["Frank Bridge", "Music, when soft voices die"],
          ["Imogen Heap", "Hide and seek"],
        ],
      },
      {
        date: "2025-11-30",
        type: "Adventskonsert",
        note: "Första advent",
        works: [
          ["John Rutter", "Gloria"],
          ["Eric Ball", "The kingdom triumphant"],
          ["Johann Sebastian Bach", "Wie soll ich dich empfangen"],
          ["Gunnar Wennerberg", "Gören portarna höga"],
          ["Marco Enrico Bossi", "Cantate Domino"],
          ["Otto Olsson", "Advent"],
          ["Anders Bond", "Bereden väg för Herran"],
        ],
      },
      {
        date: "2025-12-14",
        type: "Konsert",
        name: "Bach Juloratorium",
        works: [["Johann Sebastian Bach", "Juloratoriet, del 1, 3, 5 och 6"]],
      },
    ],
  },
  {
    year: 2026,
    events: [
      {
        date: "2026-02-01",
        type: "Högmässa",
        works: [
          ["Sven-David Sandström", "Lägg ditt liv i Herrens hand"],
          ["John Stainer", "God so loved the world"],
          ["Johann Nepomuk David", "Agnus Dei"],
          [null, "An Irish blessing"],
        ],
      },
      {
        date: "2026-03-08",
        type: "Konsert",
        name: "Passionskonsert – Lidandets vägar",
        works: [
          ["Josef Rheinberger", "Stabat Mater"],
          ["Leon Tscholl", "Marcuspassion"],
          ["Fanny Hensel", "Hiob"],
        ],
      },
      {
        date: "2026-04-26",
        type: "Högmässa",
        works: [
          ["Heinrich Schütz", "Cantate Domino"],
          ["Charles Villiers Stanford", "Jubilate Deo"],
          ["Maurice Duruflé", "Ubi caritas"],
          ["Sven-David Sandström", "Det är gott"],
        ],
      },
      {
        date: "2026-05-31",
        type: "Konsert",
        name: "Toner från Buenos Aires – Misa Tango",
        slugs: ["palmeri-misa-tango"],
        works: [["Martín Palmeri", "Misa Tango"]],
      },
      {
        date: "2026-10-11",
        alsoOn: ["2026-10-25"],
        dateLabel: "11 och 25 oktober",
        type: "Konserter",
        name: "Bach & Zelenka",
        note: "Tillsammans med Johann Sebastian Bach-Chor från Hamburg",
        venue: "Kreuzkirche Ottensen i Hamburg och Högalidskyrkan",
        slugs: ["barockkonsert-hamburg", "barockkonsert-hogalid"],
        works: [
          ["Johann Sebastian Bach", "Gott, der Herr, ist Sonn und Schild, BWV 79"],
          ["Christoph Bernhard", "Herr, nun lässest du deinen Diener in Frieden fahren"],
          ["Jan Dismas Zelenka", "Missa Sancti Josephi, ZWV 14"],
        ],
      },
      {
        date: "2026-11-08",
        type: "Högmässa",
        works: [
          ["Maurice Duruflé", "Notre Père"],
          ["Olofson", "Vår fader"],
          ["Christoph Bernhard", "Herr, nun lässest du deinen Diener in Frieden fahren (utdrag)"],
          ["Claudio Monteverdi", "Ave maris stella (ur Mariavesper)"],
        ],
      },
      {
        date: "2026-11-29",
        type: "Adventskonserter",
        name: "Vi sjunger in advent",
        slugs: ["adventskonserter-2026"],
        works: [
          ["Otto Olsson", "Advent"],
          ["Anders Bond", "Bereden väg för Herran"],
          ["Georg Friedrich Händel", "Dotter Sion"],
          ["Leon Tscholl", "Veni, veni Emmanuel (arr.)"],
          ["Gunnar Wennerberg", "Gören portarna höga"],
          ["Marco Enrico Bossi", "Cantate Domino"],
          ["Georg Friedrich Händel", "O thou that tellest good tidings to Zion (ur Messias)"],
          ["Claudio Monteverdi", "Lauda Jerusalem (ur Mariavesper)"],
          ["Ruben Liljefors", "När det lider mot jul"],
          ["Hans Leo Hassler", "Dixit Maria ad angelum"],
        ],
      },
      {
        date: "2026-12-08",
        type: "Konsert",
        venue: "Vasamuseet",
        works: [
          ["Claudio Monteverdi", "Ave maris stella (ur Mariavesper)"],
          ["Claudio Monteverdi", "Cantate Domino"],
          ["Hans Leo Hassler", "Dixit Maria ad angelum"],
        ],
      },
      {
        date: "2026-12-20",
        type: "Konsert",
        name: "Monteverdis Mariavesper",
        slugs: ["monteverdis-mariavesper"],
        works: [["Claudio Monteverdi", "Mariavesper (Vespro della Beata Vergine)"]],
      },
    ],
  },
];
