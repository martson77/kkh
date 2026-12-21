export const site = {
  baseUrl: "https://www.kammarkorenhogalid.se",
  name: "Kammarkören Högalid",
  shortDescription: "En blandad kör på avancerad nivå i Högalidskyrkan.",
  description:
    "Kammarkören Högalid är en blandad kör på avancerad nivå i Stockholm. Upptäck nästa konsert, läs mer och spara datumet i din kalender.",
  email: "kammarkorenhogalid@gmail.com",
  facebook: "https://www.facebook.com/kammarkorenhogalid/?locale=sv_SE",
  instagram: "https://www.instagram.com/kammarkoren_hogalid/",
  gaId: "G-9V303433QV",
  googleVerification: "eP4VquGb-LcXUCL4y_VSRBXN8Eqhm_TilWk3hYbqidc",
  logo:
    "/assets/external/cdn.prod.website-files.com/66138d74ede779973813c4af/662f3c601910a54fd0f26a92_Hogalid.svg",
  favicon: "/favicon.svg",
  faviconType: "image/svg+xml",
  appleTouchIcon:
    "/assets/external/cdn.prod.website-files.com/66138d74ede779973813c4af/6669dcc1d337a8ce79c7c0fb_hogalidstornen.jpg",
  choirImage: "/assets/imported/kammarkoren-hogalid-hogalidskyrkan-2026.jpg",
  choirImageSocial: "/assets/imported/kammarkoren-hogalid-hogalidskyrkan-2026.jpg",
  choirImageAlt: "Kammarkören Högalid samlad framför altaret i Högalidskyrkan.",
  choirImageCredit: "Foto: Mats Edman",
  choirPerformanceImage: "/assets/imported/kammarkoren-hogalid-sjunger-2026.jpg",
  choirPerformanceImageAlt: "Sångare i Kammarkören Högalid sjunger framför altaret i Högalidskyrkan.",
  choirPerformanceImageCredit: "Foto: Mats Edman",
  conductorImage:
    "/assets/external/cdn.prod.website-files.com/66138d74ede779973813c4af/664a2888c21987b02377b42f_Benedikt-4-3.jpg",
  conductorImageAlt: "Benedikt Melichar, dirigent för Kammarkören Högalid.",
};

export const homePage = {
  hero: {
    eyebrow: "",
    title: "Kammarkören Högalid",
    lead:
      "Kammarkören Högalid är en blandad kör på avancerad nivå i Stockholm. Här finns aktuell konsertinformation, information om kören och om provsjungning.",
    highlights: [
      "Ca 25 sångare med höga ambitioner",
      "4–6 konserter och större projekt per år",
      "Högalidskyrkan på Södermalm i Stockholm",
    ],
  },
  nextConcertPanel: {
    eyebrow: "Nästa konsert",
    withTicketTitle: "Läs om konserten och biljetterna.",
    withoutTicketTitle: "Läs om programmet och lägg till konserten i kalendern.",
    // Shown automatically when no upcoming concert is left in `concerts`.
    empty: {
      eyebrow: "Kommande konserter",
      title: "Nya konserter publiceras snart.",
      copy:
        "Följ oss på Facebook eller Instagram, eller prenumerera på konsertkalendern, så får du veta när nästa konsert är klar.",
    },
  },
  about: {
    eyebrow: "Kort om kören",
    title: "En blandad kör med bred repertoar och tydlig konstnärlig profil.",
  },
  join: {
    eyebrow: "Sjung med oss",
    title: "Information för dig som vill provsjunga.",
  },
  conductor: {
    eyebrow: "Vår dirigent",
    title: "Benedikt Melichar är körens dirigent och konstnärliga ledare.",
  },
  archive: {
    eyebrow: "Tidigare program och nästa steg",
    title: "Tidigare program och kommande projekt.",
    lead:
      "Här finns ett urval av tidigare konserter och information om kommande projekt.",
  },
  social: {
    eyebrow: "Följ oss",
    title: "Se och hör mer från kören mellan konserterna.",
    lead:
      "Följ kören i sociala medier – eller ta steget och sjung med oss.",
    facebookCard: {
      label: "Facebook och Instagram",
      copy:
        "Här delar vi konsertbilder, korta klipp, evenemang och uppdateringar från körens arbete i Högalid.",
    },
    joinCard: {
      label: "Sjung med oss",
    },
  },
};

const misaTangoSocialVideo = {
  platform: "facebook",
  platformLabel: "Facebook Reel",
  layout: "vertical",
  aspectRatio: "9 / 16",
  width: 267,
  height: 476,
  title: "Misa Tango inför konserten",
  description:
    "Ett kort klipp inför Toner från Buenos Aires – Misa Tango i Högalidskyrkan.",
  url: "https://www.facebook.com/reel/1699917361154401/",
};

const passionConcertSocialVideo = {
  platform: "facebook",
  platformLabel: "Facebook",
  layout: "link",
  title: "Passionskonsert – Lidandets vägar",
  description:
    "Klipp från passionsprogrammet med Marcuspassion, Hiob och Stabat Mater.",
  url: "https://www.facebook.com/reel/2274917186371013/",
  embedUnavailable: true,
};

export const socialMedia = {
  facebookPage: {
    url: "https://www.facebook.com/kammarkorenhogalid",
    fallbackUrl: site.facebook,
    videosUrl: "https://www.facebook.com/kammarkorenhogalid/videos",
    // Only the page header: Facebook's timeline tab often renders empty.
    tabs: "",
    width: 500,
    height: 130,
  },
};

export const choirFacts = [
  {
    value: "Sedan 2017",
    label: "konstnärligt ledd av Benedikt Melichar",
  },
  {
    value: "Ca 25 sångare",
    label: "med höga ambitioner och stor körvana",
  },
  {
    value: "4–6 konserter/år",
    label: "utöver högmässor och större projekt",
  },
];

export const proofCards = [
  {
    title: "Förankrad i Högalid",
    body:
      "Kören är en del av Högalids församling och medverkar regelbundet i kyrkans musikliv på Södermalm.",
  },
  {
    title: "Bred repertoar",
    body:
      "Vi arbetar med musik från renässansen till samtida körmusik och växlar mellan a cappella, orgel och orkester.",
  },
  {
    title: "Tidigare program",
    body:
      "Händel, Arvo Pärt, Benjamin Britten, Olivier Messiaen, Matthew Peterson och Martín Palmeri är några av tonsättarna vi har arbetat med.",
  },
];

export const audienceQuotes = [
  {
    quote:
      "Det var en konsert som både lät stort och kändes nära. Man drogs in i musiken från första tonen.",
    attribution: "Konsertbesökare i Högalidskyrkan",
  },
  {
    quote:
      "Klang, närvaro och en otroligt fin känsla för rummet. Jag gick därifrån med musiken kvar i kroppen.",
    attribution: "Publikröst efter en konsert",
  },
  {
    quote:
      "Ambitiöst utan att bli svårtillgängligt. En varm och levande konsertupplevelse.",
    attribution: "Återkommande konsertbesökare",
  },
];

export const aboutPage = {
  intro:
    "Kammarkören Högalid bildades 2017 av körens dirigent och konstnärliga ledare Benedikt Melichar. Vi är en blandad kör på avancerad nivå med cirka 25 sångare.",
  paragraphs: [
    "Vi arbetar med både a cappella- och orkesterrepertoar och väljer musik som ställer höga krav på ensemble, stilkänsla och självständigt arbete.",
    "Tidigare har kören framfört verk av Georg Friedrich Händel, Arvo Pärt, Marc-Antoine Charpentier, Johann Joseph Fux, Olivier Messiaen och Benjamin Britten. Vid Högalidskyrkans återinvigning och 100-årsjubileum uruppförde kören Högalidsmässan, ett beställningsverk av Matthew Peterson.",
    "Kammarkören Högalid är en del av Högalids församling och utgår från Högalidskyrkan på Södermalm i Stockholm.",
  ],
  profileTitle: "Repertoar och profil",
  profileParagraphs: [
    "Kammarkören Högalid arbetar med både välkända och mindre kända verk, från a cappella till orkester, med tyngdpunkt i den klassiska körtraditionen.",
    "Vår repertoar sträcker sig från renässansen till samtida och nyskriven körmusik. Bland tonsättare vi har arbetat med finns Händel, Charpentier, Fux, Scarlatti, Britten, MacMillan och Matthew Peterson.",
    "Hos oss förenas musikalisk fördjupning, självständigt arbete och ett långsiktigt arbete med konserter och gudstjänstmedverkan i Högalid.",
  ],
};

export const conductorPage = {
  intro:
    "Benedikt Melichar är organist, kyrkomusiker och dirigent med en särskild förmåga att förena musikalisk upptäckarglädje med precision och stilkänsla.",
  paragraphs: [
    "Benedikt har varit kyrkomusiker i Högalids församling sedan hösten 2016. Han är utbildad kyrkomusiker på Högskolan för scen och musik i Göteborg och har studerat kördirigering på masternivå vid Kungl. Musikhögskolan i Stockholm.",
    "Han har deltagit i mästarklasser med Bernhard Sieberer och Konrad von Abel samt studerat orkesterdirigering för Tito Ceccherini. Som musiker rör han sig ledigt mellan kör, orgel, cembalo och orkesterarbete.",
    "Benedikt är uppvuxen i Innsbruck och grundade där stråkorkestern Sonarkraft, med fokus på repertoar från 1850 till 1950. I Högalids församling leder han bland annat Kammarkören Högalid, Högalids gosskör och Högalids unga röster.",
  ],
  quote:
    "Det bästa med Kammarkören Högalid är viljan att bemästra svåra stycken och den fina gemenskapen. Jag älskar att styra, inspirera och entusiasmera grupper för att gestalta musiken tillsammans.",
};

export const joinPage = {
  intro:
    "Kammarkören Högalid vänder sig till sångare med god körvana som vill arbeta självständigt och musicera på hög konstnärlig nivå.",
  paragraphs: [
    "Vi söker sångare med god notläsningsförmåga, säkert gehör och vana att arbeta självständigt mellan repetitionerna. Arbetet i kören kräver förberedelse, närvaro och intresse för både konsertrepertoar och kyrkomusik.",
    "Kammarkören Högalid tar vanligtvis in nya sångare i början av varje termin. Vi repeterar torsdagar 18.30–21.30 i Högalids församlingshus och arbetar både långsiktigt och projektbaserat med större produktioner.",
    "Förutom ordinarie repetitioner brukar vi ha en repetitionshelg i Stockholmsområdet i början av terminen. Kören medverkar i församlingens musikliv och framför normalt fyra till sex konserter per år.",
  ],
  auditionSteps: [
    "Skicka in en intresseanmälan via Svenska kyrkans formulär eller mejla oss direkt.",
    "Vi återkommer när nästa provsjungning planeras.",
    "Vid provsjungningen får du framföra en valfri solosång och en ensemblesång.",
    "Vi lyssnar också på omfång, gehör och a vista-läsning.",
  ],
  practicals: [
    "Repetitioner: torsdagar 18.30–21.30",
    "Plats: Högalids församlingshus, Stockholm",
    "Nivå: avancerad körvana och god notläsning",
  ],
  formUrl: "https://www.svenskakyrkan.se/hogalid/provsjungning",
  image: "/assets/imported/kammarkoren-hogalid-herrar-2026.jpg",
  imageAlt: "Herrar i Kammarkören Högalid sjunger ur noterna.",
  imageCredit: "Foto: Mats Edman",
};

// Shown as "Vanliga frågor" on /sjung-med-oss/ and published as FAQPage data.
// Write self-contained answers so they make sense when quoted on their own.
export const joinFaq = [
  {
    question: "Vilken nivå krävs för att sjunga i Kammarkören Högalid?",
    answer:
      "Kammarkören Högalid är en blandad kör på avancerad nivå med cirka 25 sångare. Vi söker dig som har god körvana, god notläsningsförmåga och säkert gehör, och som kan förbereda dig självständigt mellan repetitionerna.",
  },
  {
    question: "När och var repeterar kören?",
    answer:
      "Vi repeterar torsdagar kl 18.30–21.30 i Högalids församlingshus på Södermalm i Stockholm. I början av terminen brukar vi också ha en repetitionshelg i Stockholmsområdet.",
  },
  {
    question: "När tar kören in nya sångare?",
    answer:
      "Vi tar vanligtvis in nya sångare i början av varje termin. Vårterminen 2027 börjar torsdagen den 14 januari. Du kan skicka en intresseanmälan redan nu, så hör vi av oss när nästa provsjungning planeras.",
  },
  {
    question: "Hur går provsjungningen till?",
    answer:
      "Du sjunger en valfri solosång och en ensemblesång. Vi lyssnar också på omfång, gehör och a vista-läsning.",
  },
  {
    question: "Hur anmäler jag intresse?",
    answer: `Fyll i Svenska kyrkans formulär på ${joinPage.formUrl} eller mejla kören på ${site.email}.`,
  },
  {
    question: "Vilken musik sjunger kören?",
    answer:
      "Vi sjunger musik från renässansen till samtida och nyskriven körmusik, både a cappella och med orkester. Bland tonsättarna finns Monteverdi, Bach, Händel, Zelenka, Britten, Pärt och Palmeri. Allt kören har sjungit sedan 2017 finns på kammarkorenhogalid.se/repertoar.",
  },
  {
    question: "Hur många konserter gör kören?",
    answer:
      "Kören framför normalt fyra till sex konserter per år, de flesta i Högalidskyrkan på Södermalm, och medverkar dessutom i högmässor och större projekt i Högalids församling.",
  },
  {
    question: "Vem leder kören?",
    answer:
      "Benedikt Melichar, kyrkomusiker i Högalids församling, grundade kören 2017 och är dess dirigent och konstnärliga ledare.",
  },
];

export const recruitment = {
  active: true,
  season: "Våren 2027",
  statusLabel: "Vi välkomnar nya sångare",
  shortPitch:
    "Kammarkören Högalid söker sångare med god körvana som vill sjunga på hög konstnärlig nivå.",
  voicesWanted: [],
  desiredProfile: [
    "god notläsningsförmåga",
    "säkert gehör",
    "vana att arbeta självständigt mellan repetitionerna",
    "lust att arbeta långsiktigt med både konsert och gudstjänstmusik",
  ],
  campaignAngles: [
    "hög konstnärlig nivå och långsiktigt ensemblearbete",
    "bred repertoar från a cappella till orkesterprojekt",
    "torsdagsrepetitioner i Högalids församlingshus",
  ],
  responseNote: "Vi återkommer när nästa provsjungning planeras.",
  contactUrl: joinPage.formUrl,
};

export const automationSettings = {
  campaignLeadDays: [28, 14, 3],
  staleConcertThresholdDays: 45,
  generatedDir: "generated",
};

export const futureProjects = [
  {
    title: "Våren 2027",
    summary:
      "Vårterminen börjar den 14 januari. Under våren sjunger Kammarkören Högalid en konsert den 21 mars, medverkar i två högmässor och avslutar terminen med en miniturné till Norberg och Högalid i juni.",
    paragraphs: [
      "Vårterminen 2027 börjar med första repetitionen torsdagen den 14 januari. Vill du sjunga med oss är terminsstarten ett bra tillfälle att höra av dig.",
      "Kören medverkar i högmässan kl 11 söndagen den 21 februari och söndagen den 16 maj. Vårens första konsert är söndagen den 21 mars kl 16, och terminen avslutas med en miniturné i juni: konsert i Norberg lördagen den 5 juni kl 18 och i Högalidskyrkan söndagen den 6 juni kl 16.",
    ],
    bullets: [
      "Terminsstart torsdag 14 januari",
      "Högmässa söndag 21 februari kl 11",
      "Konsert söndag 21 mars kl 16",
      "Högmässa söndag 16 maj kl 11",
      "Konsert i Norberg lördag 5 juni kl 18",
      "Konsert i Högalidskyrkan söndag 6 juni kl 16",
    ],
    aboutNote:
      "Våren 2027 omfattar en konsert i mars, två högmässor och en miniturné i juni med konserter i Norberg och Högalidskyrkan.",
  },
];

export const concerts = [
  {
    slug: "palmeri-misa-tango",
    title: "Toner från Buenos Aires – Misa Tango",
    shortTitle: "Toner från Buenos Aires – Misa Tango",
    teaser: "Mässa med tangokänsla från Buenos Aires.",
    summary:
      "Martín Palmeris Misa Tango förenar mässans liturgiska tradition med rytm, närhet och nerv från Buenos Aires.",
    start: "2026-05-31T16:00:00+02:00",
    end: "2026-05-31T18:00:00+02:00",
    venue: "Högalidskyrkan",
    address: "Högalids kyrkväg 11, 117 30 Stockholm",
    transport: "Tunnelbana till Hornstull, följ sedan promenadstråket upp mot Högalidskyrkan.",
    price: "Fri entré",
    eventUrl:
      "https://www.facebook.com/events/h%C3%B6galidskyrkan/toner-fr%C3%A5n-buenos-aires-misa-tango/1299358691597878/",
    organizers: ["Högalids församling", "Kammarkören Högalid"],
    heroImage: "/assets/imported/concerts/toner-fran-buenos-aires-misa-tango.jpg",
    heroImageAlt: "Illustration av ett tangopar i rörelse.",
    socialImage: "/assets/imported/concerts/toner-fran-buenos-aires-misa-tango.jpg",
    posterImage: "/assets/imported/concerts/toner-fran-buenos-aires-misa-tango.jpg",
    posterPdfSource: "/assets/imported/concerts/affisch-musik-konsert-20260531-misa-tango.pdf",
    posterTitle: "Misa Tango – Toner från Buenos Aires",
    posterProgramText:
      "Martín Palmeri: Misa Tango. Susanna Reuter, mezzosopran; Mikael Augustsson, bandoneon; Leon Tscholl, piano; Högalids kammarorkester; Kammarkören Högalid; Benedikt Melichar och Niklas Tamm, dirigenter.",
    posterAccessText: "Fri entré, bidra gärna med en gåva till musik i Högalid",
    imageCredit: "Högalids församling / Kammarkören Högalid",
    socialVideo: misaTangoSocialVideo,
    description: [
      "Martín Palmeris Misa Tango är ett verk som låter mässans klassiska form möta den argentinska tangons driv, värme och skärpa. I Högalidskyrkan får verket en inramning där kör, kammarorkester och piano bär fram både den liturgiska tyngden och den rytmiska pulsen.",
      "Programmet vänder sig både till en van konsertpublik och till dig som är nyfiken på mötet mellan klassisk körmusik och tango.",
    ],
    program: ["Martín Palmeri (1965): Misa Tango"],
    performers: [
      "Kammarkören Högalid",
      "Högalids kammarorkester",
      "Susanna Reuter, mezzosopran",
      "Mikael Augustsson, bandoneon",
      "Leon Tscholl, piano",
      "Benedikt Melichar, dirigent",
      "Niklas Tamm, dirigent",
    ],
    planVisit: [
      {
        title: "Hitta hit",
        body:
          "Högalidskyrkan ligger på Södermalm i Stockholm. Adress: Högalids kyrkväg 11, 117 30 Stockholm.",
      },
      {
        title: "Resa hit",
        body:
          "Tunnelbana till Hornstull är smidigast. Räkna med en kort promenad upp till kyrkan.",
      },
      {
        title: "Biljetter och entré",
        body:
          "Konserten är gratis – fri entré för alla. Kom gärna i god tid så att du hinner hitta din plats före start.",
      },
    ],
  },
  {
    slug: "barockkonsert-hamburg",
    title: "Barockkonsert i Hamburg",
    shortTitle: "Barockkonsert i Hamburg",
    teaser: "Zelenka, Bernhard och J.S. Bach tillsammans med Johann Sebastian Bach-Chor.",
    summary:
      "Kammarkören Högalid gästade Kreuzkirche Ottensen i Hamburg för en barockkonsert tillsammans med Johann Sebastian Bach-Chor.",
    start: "2026-10-11T18:00:00+02:00",
    end: "2026-10-11T20:00:00+02:00",
    venue: "Kreuzkirche Ottensen",
    address: "Hamburg",
    transport:
      "Kreuzkirche Ottensen ligger i Hamburgs västra delar.",
    ticketUrl: "https://bach-chor-altona.reservix.de",
    ticketPrice: "18",
    ticketCurrency: "EUR",
    heroImage: "/assets/imported/concerts/hamburg-kreuzkirche.jpg",
    heroImageAlt: "Kreuzkirche Ottensen i Hamburg.",
    socialImage: "/assets/imported/concerts/hamburg-kreuzkirche.jpg",
    posterImage: "/assets/imported/concerts/hamburg-kreuzkirche.jpg",
    posterPdfSource: "/assets/imported/concerts/260819-zelenka-postkarte.pdf",
    imageCredit: "PodracerHH / Wikimedia Commons (CC BY-SA 3.0)",
    description: [
      "Den 11 oktober 2026 gästade Kammarkören Högalid Hamburg för ett gemensamt barockprogram tillsammans med Johann Sebastian Bach-Chor. Konserten var en del av ett utbyte mellan ensemblerna, och den 25 oktober framfördes programmet även i Högalidskyrkan.",
      "Programmet samlade verk av J.D. Zelenka, Christoph Bernhard och J.S. Bach och knöt samman mässa, motett och kantat i ett koncentrerat barockprogram.",
    ],
    program: [
      "Johann Sebastian Bach: Gott, der Herr, ist Sonn und Schild, BWV 79",
      "Johann David Heinichen: Sinfonia in D",
      "Christoph Bernhard: Herr, nun lässest du deinen Diener in Frieden fahren",
      "Johann Georg Pisendel: Sonata c-Moll",
      "Jan Dismas Zelenka: Missa Sancti Josephi, ZWV 14",
    ],
    performers: [
      "Kammarkören Högalid",
      "Johann Sebastian Bach-Chor Hamburg-Altona",
      "Elbipolis Barockorchester Hamburg",
      "Sophia Körber, sopran",
      "Anna Lubrich, sopran",
      "Julie Caffier, alt",
      "Timo Rößner, tenor",
      "Luciano Lodi, bas",
      "Eva Overlack, dirigent",
    ],
    planVisit: [
      {
        title: "Plats",
        body:
          "Konserten äger rum i Kreuzkirche Ottensen i Hamburg som del av körernas gemensamma utbyte hösten 2026.",
      },
      {
        title: "Program",
        body:
          "Kvällen samlar verk av Zelenka, Bernhard och J.S. Bach i ett gemensamt barockprogram för körer och ensemble.",
      },
      {
        title: "Biljetter",
        body:
          "Biljetter kostar från 18 euro och säljs via Reservix samt i mån av plats i entrén.",
      },
    ],
  },
  {
    slug: "barockkonsert-hogalid",
    title: "Bach & Zelenka",
    shortTitle: "Bach & Zelenka",
    teaser: "Zelenkas Missa Sancti Josephi samt musik av Bernhard och Bach.",
    summary:
      "Kammarkören Högalid och Johann Sebastian Bach-Chor från Hamburg möttes i Högalidskyrkan med vokalsolister och barockorkester.",
    start: "2026-10-25T16:00:00+01:00",
    end: "2026-10-25T18:00:00+01:00",
    price: "Fri entré",
    posterAccessText: "Fri entré",
    venue: "Högalidskyrkan",
    address: "Högalids kyrkväg 11, 117 30 Stockholm",
    transport:
      "Tunnelbana till Hornstull och därefter en kort promenad upp mot Högalidskyrkan.",
    organizers: ["Högalids församling", "Kammarkören Högalid"],
    heroImage: "/assets/imported/concerts/bach-zelenka-hogalidskyrkan.jpg",
    heroImageAlt:
      "Kammarkören Högalid sjunger i Högalidskyrkan, fotograferad bakifrån med kyrkbänkarna och orgeln i bakgrunden.",
    socialImage: "/assets/imported/concerts/bach-zelenka-hogalidskyrkan.jpg",
    posterImage: "/assets/imported/concerts/bach-zelenka-hogalidskyrkan.jpg",
    posterImageCredit: "Foto: Mats Edman",
    imageCredit: "Mats Edman",
    posterPdfSource: "/assets/imported/concerts/affisch-musik-konsert-20261025-zelenka-o-bach.pdf",
    posterTitle: "Bach & Zelenka",
    posterProgramText:
      "Zelenka – Missa Sancti Josephi samt musik av Bernhard och Bach. Agnes Auer, sopran; Rodrigo Sosa Dal Pozzo, alt; David Bergman, tenor; David Risberg, bas; Barockorkester, Ann Wallström, konsertmästare; Johann-Sebastian-Bach-Chor (Hamburg); Kammarkören Högalid; Benedikt Melichar, dirigent.",
    description: [
      "Den 25 oktober 2026 kom det gemensamma barockprogrammet från Hamburg till Högalidskyrkan. Kammarkören Högalid och Johann Sebastian Bach-Chor sjöng Jan Dismas Zelenkas Missa Sancti Josephi samt musik av Christoph Bernhard och J.S. Bach, tillsammans med fyra vokalsolister och barockorkester under ledning av Benedikt Melichar.",
      "Konserten var en del av körernas utbyte hösten 2026 och gav publiken i Högalid möjlighet att höra programmet som framfördes i Kreuzkirche Ottensen tidigare under månaden. Tack till alla som kom och lyssnade!",
    ],
    lunch: {
      title: "Lunch med Zelenka",
      start: "2026-10-22T12:30:00+02:00",
      venue: "Högalids församlingshus, stora salen",
      menu: "Bramborová polévka – tjeckisk potatissoppa",
      price: "50 kr (självkostnadspris)",
      description:
        "Benedikt Melichar och Åsa Bertilsson berättar om tonsättaren Jan Dismas Zelenka och hans mässa medan sopplunchen serveras.",
      concertNote: "Lunchen hålls tre dagar före konserten söndag 25 oktober kl. 16.00.",
    },
    program: [
      "Jan Dismas Zelenka: Missa Sancti Josephi, ZWV 14",
      "Christoph Bernhard: Herr, nun lässest du deinen Diener in Frieden fahren",
      "Johann Sebastian Bach: Gott, der Herr, ist Sonn und Schild, BWV 79",
    ],
    performers: [
      "Kammarkören Högalid",
      "Johann Sebastian Bach-Chor (Hamburg)",
      "Barockorkester",
      "Ann Wallström, konsertmästare",
      "Agnes Auer, sopran",
      "Rodrigo Sosa Dal Pozzo, alt",
      "David Bergman, tenor",
      "David Risberg, bas",
      "Benedikt Melichar, dirigent",
    ],
    planVisit: [
      {
        title: "Hitta hit",
        body:
          "Högalidskyrkan ligger på Södermalm i Stockholm. Adress: Högalids kyrkväg 11, 117 30 Stockholm.",
      },
      {
        title: "Resa hit",
        body:
          "Tunnelbana till Hornstull är smidigast. Räkna med en kort promenad upp till kyrkan.",
      },
      {
        title: "Biljetter och entré",
        body: "Konserten har fri entré. Välkommen!",
      },
    ],
  },
  {
    slug: "adventskonserter-2026",
    title: "Vi sjunger in advent",
    shortTitle: "Vi sjunger in advent",
    teaser: "Adventskonsert med mer än 100 sångare – två tillfällen på första advent.",
    summary:
      "Kammarkören Högalid sjöng in advent i Högalidskyrkan tillsammans med Högalids oratoriekör, Högalids unga röster och Högalids damkör, med Jonathan Jennesjö på trumpet. Insamlingskonsert till förmån för Act Svenska kyrkan.",
    // `start`/`end` mirror the first performance for scripts that only read one time.
    start: "2026-11-29T16:00:00+01:00",
    end: "2026-11-29T17:00:00+01:00",
    performances: [
      {
        start: "2026-11-29T16:00:00+01:00",
        end: "2026-11-29T17:00:00+01:00",
        ticketUrl:
          "https://www.tickster.com/se/sv/events/b02j1w2wp7j26uh/2026-11-29/vi-sjunger-in-advent-kl-16-00",
      },
      {
        start: "2026-11-29T18:00:00+01:00",
        end: "2026-11-29T19:00:00+01:00",
        ticketUrl:
          "https://www.tickster.com/se/sv/events/g8zph8chgu7cmeg/2026-11-29/vi-sjunger-in-advent-kl-18-00",
      },
    ],
    venue: "Högalidskyrkan",
    address: "Högalids kyrkväg 11, 117 30 Stockholm",
    transport:
      "Tunnelbana till Hornstull och därefter en kort promenad upp mot Högalidskyrkan.",
    // Each performance links to its own Tickster event; this parish page
    // lists both and is used where only one ticket link fits.
    ticketUrl:
      "https://www.tickster.com/se/sv/events/by/mz54l68t7gfrmjt/hogalids-forsamling",
    ticketPrice: "50",
    ticketCurrency: "SEK",
    price: "50 kr",
    posterProgramText:
      "Över 100 sångare: Högalids oratoriekör, unga röster och damkör samt Kammarkören Högalid. Jonathan Jennesjö, trumpet. Alexandra Wolfgang, Benedikt Melichar och Leon Tscholl, dirigenter.",
    posterAccessText:
      "Entré 50 kr, biljett via tickster.com (även barn). Intäkterna går till Act Svenska kyrkan.",
    posterFocusY: 0.64,
    organizers: ["Högalids församling", "Kammarkören Högalid"],
    heroImage: "/assets/imported/concerts/hogalid-exterior.jpg",
    heroImageAlt: "Högalidskyrkan utifrån i vinterljus.",
    socialImage: "/assets/imported/concerts/hogalid-exterior.jpg",
    posterImage: "/assets/imported/concerts/hogalid-exterior.jpg",
    imageCredit: "Arild Vågen / Wikimedia Commons (CC BY-SA 3.0)",
    description: [
      "På första advent, söndagen den 29 november 2026, fyllde mer än 100 sångare Högalidskyrkan med adventsmusik. Kammarkören Högalid, Högalids oratoriekör, Högalids unga röster och Högalids damkör sjöng tillsammans med trumpetaren Jonathan Jennesjö.",
      "Konserten gavs två gånger samma eftermiddag, kl 16.00 och kl 18.00. Dirigenter var Alexandra Wolfgang, Benedikt Melichar och Leon Tscholl.",
      "Det var en insamlingskonsert där intäkterna gick till Act Svenska kyrkan. Tack till alla som kom, lyssnade och bidrog!",
    ],
    programIntro: "Kammarkören Högalids del av programmet:",
    program: [
      "Otto Olsson: Advent",
      "Anders Bond: Bereden väg för Herran",
      "Georg Friedrich Händel: Dotter Sion",
      "Leon Tscholl (arr.): Veni, veni Emmanuel",
      "Gunnar Wennerberg: Gören portarna höga",
      "Marco Enrico Bossi: Cantate Domino",
      "Georg Friedrich Händel: O thou that tellest good tidings to Zion, ur Messias",
      "Claudio Monteverdi: Lauda Jerusalem, ur Mariavesper",
      "Ruben Liljefors: När det lider mot jul",
      "Hans Leo Hassler: Dixit Maria ad angelum",
    ],
    performers: [
      "Kammarkören Högalid",
      "Högalids oratoriekör",
      "Högalids unga röster",
      "Högalids damkör",
      "Jonathan Jennesjö, trumpet",
      "Alexandra Wolfgang, dirigent",
      "Benedikt Melichar, dirigent",
      "Leon Tscholl, dirigent",
    ],
    planVisit: [
      {
        title: "Hitta hit",
        body:
          "Högalidskyrkan ligger på Södermalm i Stockholm. Adress: Högalids kyrkväg 11, 117 30 Stockholm.",
      },
      {
        title: "Resa hit",
        body:
          "Tunnelbana till Hornstull är smidigast. Räkna med en kort promenad upp till kyrkan.",
      },
      {
        title: "Biljetter och entré",
        body:
          "Entrén var 50 kr och biljetterna såldes via Tickster. Intäkterna gick till Act Svenska kyrkan.",
      },
    ],
  },
  {
    slug: "monteverdis-mariavesper",
    title: "Monteverdis Mariavesper",
    shortTitle: "Monteverdis Mariavesper",
    teaser:
      "Tre körer, solister, stor barockorkester och flera orglar avslutade hösten 2026 i Högalidskyrkan.",
    summary:
      "Kammarkören Högalid, Högalids oratoriekör och Högalids unga röster framförde Monteverdis festliga 1600-talsverk med stor barockorkester och flera orglar. Insamlingskonsert till förmån för Act Svenska kyrkan.",
    // Tickster: doors open 15.30, the concert lasts about two hours.
    start: "2026-12-20T16:00:00+01:00",
    end: "2026-12-20T18:00:00+01:00",
    venue: "Högalidskyrkan",
    address: "Högalids kyrkväg 11, 117 30 Stockholm",
    transport:
      "Tunnelbana till Hornstull och därefter en kort promenad upp mot Högalidskyrkan.",
    ticketUrl:
      "https://www.tickster.com/se/sv/events/reh2y4w9h728e8n/2026-12-20/claudio-monteverdi-mariaevesper",
    ticketPrice: "150",
    ticketCurrency: "SEK",
    organizers: ["Högalids församling", "Kammarkören Högalid"],
    // Same image as the parish's official poster for the concert.
    heroImage: "/assets/imported/concerts/mariavesper-madonna.jpg",
    heroImageAlt:
      "Målning av Jungfru Maria i blå slöja med sänkt blick, mot en guldbakgrund med strålar och stjärnor.",
    // Mary's face sits in the right part of the wide image; keep it in view when cropped.
    heroImagePosition: "72% 45%",
    socialImage: "/assets/imported/concerts/mariavesper-madonna.jpg",
    posterImage: "/assets/imported/concerts/mariavesper-madonna.jpg",
    posterPdfSource: "/assets/imported/concerts/affisch-musik-konsert-20261220-mariavesper.pdf",
    posterTitle: "Monteverdi – Mariaevesper",
    posterProgramText:
      "Monteverdis festliga 1600-talsverk framförs med stor barockorkester och flera orglar samt Högalids oratoriekör, Högalids unga röster och Kammarkören Högalid; Andrea Oberparleiter och Eleonora Poigant, sopraner; Thomas Volle och Simon Frank, tenorer; Leon Tscholl och Benedikt Melichar, dirigenter.",
    posterAccessText:
      "Entré 150 kr via tickster.com. Intäkterna går till Act Svenska kyrkan.",
    imageCredit: "Högalids församling",
    description: [
      "Söndagen den 20 december 2026 avslutades hösten med Monteverdis Mariavesper i Högalidskyrkan – ett festligt 1600-talsverk och ett av den tidiga barockens mest betydande. Kammarkören Högalid, Högalids oratoriekör och Högalids unga röster framförde verket tillsammans med en stor barockorkester och flera orglar.",
      "Solister var sopranerna Andrea Oberparleiter och Eleonora Poigant och tenorerna Thomas Volle och Simon Frank. Leon Tscholl och Benedikt Melichar dirigerade.",
      "Samma dag inleddes med Lunch med Monteverdi i församlingshuset, där Karin Birgersson från Sveriges Radio och Åsa Bertilsson berättade om tonsättaren och verket över en sopplunch.",
      "Det var en insamlingskonsert där intäkterna gick till Act Svenska kyrkan, Svenska kyrkans internationella biståndsorganisation. Tack till alla som kom, lyssnade och bidrog!",
    ],
    program: ["Claudio Monteverdi (1567–1643): Mariavesper (Vespro della Beata Vergine, 1610)"],
    performers: [
      "Kammarkören Högalid",
      "Högalids oratoriekör",
      "Högalids unga röster",
      "Barockorkester och flera orglar",
      "Andrea Oberparleiter, sopran",
      "Eleonora Poigant, sopran",
      "Thomas Volle, tenor",
      "Simon Frank, tenor",
      "Leon Tscholl, dirigent",
      "Benedikt Melichar, dirigent",
    ],
    planVisit: [
      {
        title: "Hitta hit",
        body:
          "Högalidskyrkan ligger på Södermalm i Stockholm. Adress: Högalids kyrkväg 11, 117 30 Stockholm.",
      },
      {
        title: "Resa hit",
        body:
          "Tunnelbana till Hornstull är smidigast. Räkna med en kort promenad upp till kyrkan.",
      },
      {
        title: "Biljetter och entré",
        body:
          "Biljetterna kostade 150 kr och såldes via Tickster. Intäkterna gick till Act Svenska kyrkan.",
      },
    ],
  },
  {
    // Title, program and ticket link are not set yet; keep the slug when they are.
    slug: "varkonsert-2027",
    title: "Vårkonsert i Högalidskyrkan",
    shortTitle: "Vårkonsert i Högalidskyrkan",
    teaser: "Vårens första konsert med Kammarkören Högalid – program presenteras snart.",
    summary:
      "Kammarkören Högalid sjunger vårens första konsert i Högalidskyrkan söndagen den 21 mars 2027. Program och biljettinformation publiceras snart.",
    start: "2027-03-21T16:00:00+01:00",
    end: "2027-03-21T17:00:00+01:00",
    venue: "Högalidskyrkan",
    address: "Högalids kyrkväg 11, 117 30 Stockholm",
    transport:
      "Tunnelbana till Hornstull och därefter en kort promenad upp mot Högalidskyrkan.",
    organizers: ["Högalids församling", "Kammarkören Högalid"],
    heroImage: "/assets/imported/kammarkoren-hogalid-sjunger-2026.jpg",
    heroImageAlt: "Sångare i Kammarkören Högalid sjunger framför altaret i Högalidskyrkan.",
    socialImage: "/assets/imported/kammarkoren-hogalid-sjunger-2026.jpg",
    imageCredit: "Foto: Mats Edman",
    description: [
      "Söndagen den 21 mars 2027 kl 16 sjunger Kammarkören Högalid vårens första konsert i Högalidskyrkan under ledning av Benedikt Melichar.",
      "Programmet och information om biljetter publiceras här så snart de är klara. Lägg gärna till konserten i din kalender redan nu.",
    ],
    program: ["Programmet presenteras snart."],
    performers: ["Kammarkören Högalid", "Benedikt Melichar, dirigent"],
    planVisit: [
      {
        title: "Hitta hit",
        body:
          "Högalidskyrkan ligger på Södermalm i Stockholm. Adress: Högalids kyrkväg 11, 117 30 Stockholm.",
      },
      {
        title: "Resa hit",
        body:
          "Tunnelbana till Hornstull är smidigast. Räkna med en kort promenad upp till kyrkan.",
      },
      {
        title: "Biljetter och entré",
        body:
          "Information om biljetter och entré publiceras här så snart den är klar.",
      },
    ],
  },
  {
    // Title, program, exact venue and ticket link are not set yet; keep the slug when they are.
    slug: "konsert-norberg-2027",
    title: "Konsert i Norberg",
    shortTitle: "Konsert i Norberg",
    teaser: "Kammarkören Högalid på miniturné – första stopp Norberg.",
    summary:
      "Kören inleder miniturnén med en konsert i Norberg lördagen den 5 juni 2027 kl 18. Dagen efter sjunger kören i Högalidskyrkan.",
    start: "2027-06-05T18:00:00+02:00",
    // Approximate; update when the program is set.
    end: "2027-06-05T19:30:00+02:00",
    venue: "Norberg",
    address: "Norberg",
    organizers: ["Kammarkören Högalid"],
    heroImage: "/assets/imported/kammarkoren-hogalid-hogalidskyrkan-2026.jpg",
    heroImageAlt: "Kammarkören Högalid samlad framför altaret i Högalidskyrkan.",
    socialImage: "/assets/imported/kammarkoren-hogalid-hogalidskyrkan-2026.jpg",
    imageCredit: "Foto: Mats Edman",
    description: [
      "I juni ger sig Kammarkören Högalid ut på en miniturné. Första stopp är Norberg i Västmanland lördagen den 5 juni 2027 kl 18. Dagen efter, söndagen den 6 juni kl 16, sjunger kören i Högalidskyrkan i Stockholm.",
      "Program, konsertlokal och information om entré publiceras här så snart de är klara.",
    ],
    program: ["Programmet presenteras snart."],
    performers: ["Kammarkören Högalid", "Benedikt Melichar, dirigent"],
    planVisit: [
      {
        title: "Hitta hit",
        body: "Konserten hålls i Norberg. Exakt plats publiceras snart.",
      },
      {
        title: "Biljetter och entré",
        body: "Information om biljetter och entré publiceras här så snart den är klar.",
      },
    ],
  },
  {
    // Title, program and ticket link are not set yet; keep the slug when they are.
    slug: "sommarkonsert-2027",
    title: "Sommarkonsert i Högalidskyrkan",
    shortTitle: "Sommarkonsert i Högalidskyrkan",
    teaser: "Miniturnén avslutas hemma i Högalidskyrkan – program presenteras snart.",
    summary:
      "Kammarkören Högalid avslutar vårterminen och sin miniturné med en konsert i Högalidskyrkan söndagen den 6 juni 2027 kl 16. Program och biljettinformation publiceras snart.",
    start: "2027-06-06T16:00:00+02:00",
    end: "2027-06-06T17:30:00+02:00",
    venue: "Högalidskyrkan",
    address: "Högalids kyrkväg 11, 117 30 Stockholm",
    transport:
      "Tunnelbana till Hornstull och därefter en kort promenad upp mot Högalidskyrkan.",
    organizers: ["Högalids församling", "Kammarkören Högalid"],
    heroImage: "/assets/imported/kammarkoren-hogalid-hogalidskyrkan-2026.jpg",
    heroImageAlt: "Kammarkören Högalid samlad framför altaret i Högalidskyrkan.",
    socialImage: "/assets/imported/kammarkoren-hogalid-hogalidskyrkan-2026.jpg",
    imageCredit: "Foto: Mats Edman",
    description: [
      "Söndagen den 6 juni 2027 kl 16 avslutar Kammarkören Högalid vårterminen med en konsert i Högalidskyrkan. Det är andra stoppet på körens miniturné – dagen innan sjunger kören i Norberg.",
      "Programmet och information om biljetter publiceras här så snart de är klara. Lägg gärna till konserten i din kalender redan nu.",
    ],
    program: ["Programmet presenteras snart."],
    performers: ["Kammarkören Högalid", "Benedikt Melichar, dirigent"],
    planVisit: [
      {
        title: "Hitta hit",
        body:
          "Högalidskyrkan ligger på Södermalm i Stockholm. Adress: Högalids kyrkväg 11, 117 30 Stockholm.",
      },
      {
        title: "Resa hit",
        body:
          "Tunnelbana till Hornstull är smidigast. Räkna med en kort promenad upp till kyrkan.",
      },
      {
        title: "Biljetter och entré",
        body:
          "Information om biljetter och entré publiceras här så snart den är klar.",
      },
    ],
  },
  {
    title: "Passionskonsert – Lidandets vägar",
    shortTitle: "Passionskonsert – Lidandets vägar",
    teaser: "Marcuspassion, Hiob och Stabat Mater i ett passionstätt program.",
    summary:
      "Ett passionsprogram med Leon Tscholls Marcuspassion, Fanny Hensel Mendelssohns Hiob och Rheinbergers Stabat Mater.",
    start: "2026-03-08T16:00:00+01:00",
    venue: "Högalidskyrkan",
    performers: ["Kammarkören Högalid", "Benedikt Melichar, dirigent"],
    socialVideo: passionConcertSocialVideo,
  },
  {
    title: "Bach Juloratorium",
    shortTitle: "Bach Juloratorium",
    teaser: "Kantater 1, 3, 5 och 6.",
    summary:
      "Jublande körer och innerlig förundran i ett av de mest älskade verken i musikhistorien.",
    start: "2025-12-14T16:00:00+01:00",
    venue: "Högalidskyrkan",
    image:
      "/assets/external/cdn.prod.website-files.com/66138d74ede779973813c4af/673f3e4497ad5ca1eb93445e_bach-juloratoriet.jpg",
    imageAlt:
      "Målning till Bachs Juloratorium som användes i Kammarkören Högalids konsertmaterial.",
    performers: [
      "Kammarkören Högalid",
      "Barockorkester",
      "Elin Gabrielsson, konsertmästare",
      "Andrea Oberparleiter, sopran",
      "Elisabeth Irvine, alt",
      "Wilfried Rogl, tenor",
      "Clemens Kölbl, bas",
      "Benedikt Melichar, dirigent",
    ],
  },
  {
    title: "Acapella",
    shortTitle: "Acapella",
    teaser: "Mässa i A av Imogen Holst och musik för hösten.",
    summary:
      "Ett a cappella-program med Imogen Holsts Mässa i A och kontrasterande höstmusik.",
    start: "2025-10-26T16:00:00+02:00",
    venue: "Högalidskyrkan",
    performers: ["Kammarkören Högalid", "Benedikt Melichar, dirigent"],
  },
  {
    title: "Venetianskt eko",
    shortTitle: "Venetianskt eko",
    teaser:
      "Gabrieli, Monteverdi och Willaert tillsammans med brasskvartett och continuo.",
    summary:
      "Musik från den venetianska skolan med brasskvartett och continuo-ensemble.",
    start: "2025-05-24T18:00:00+02:00",
    venue: "Högalidskyrkan",
    performers: ["Kammarkören Högalid", "Benedikt Melichar, dirigent"],
  },
  {
    title: "Many Waters Cannot Quench Love",
    shortTitle: "Many Waters Cannot Quench Love",
    teaser: "Verk för kör och orgel av bland andra Ireland, Mendelssohn och Holst.",
    summary:
      "Kör- och orgelmusik av Ireland, Mendelssohn, MacMillan, Elgar och Gustav och Imogen Holst.",
    start: "2025-03-16T16:00:00+01:00",
    venue: "Högalidskyrkan",
    performers: [
      "Laura Orostica, sopran",
      "Carl Christiansson, orgel",
      "Kammarkören Högalid",
      "Benedikt Melichar, dirigent",
    ],
  },
  {
    title: "Juloratorium del I, III och VI, J.S. Bach",
    shortTitle: "Juloratorium del I, III och VI",
    teaser: "Bach i Högalidskyrkan med kör, unga röster och barockorkester.",
    summary:
      "Juloratorium med Kammarkören Högalid, Högalids unga röster och Ann Wallströms barockorkester.",
    start: "2024-12-15T16:00:00+01:00",
    venue: "Högalidskyrkan",
    ticketUrl:
      "https://www.tickster.com/se/sv/events/l0gtfzlyalggfv8/2024-12-15/js-bach-juloratoriet-del-1-3-och-6",
    image:
      "/assets/external/cdn.prod.website-files.com/66138d74ede779973813c4af/673f3e4497ad5ca1eb93445e_bach-juloratoriet.jpg",
    imageAlt:
      "Målning till Juloratorium del I, III och VI med Kammarkören Högalid.",
  },
  {
    title: "1:a adventskonserter",
    shortTitle: "1:a adventskonserter",
    teaser: "Kammarkören Högalid tillsammans med församlingens övriga körer.",
    summary:
      "Adventskonserter i Högalidskyrkan tillsammans med Högalids församlings övriga körer.",
    start: "2024-12-01T12:00:00+01:00",
    venue: "Högalidskyrkan",
  },
  {
    title: "En körbankett – Körmusik av kända orgeltonsättare",
    shortTitle: "En körbankett",
    teaser: "Bruckner, Sweelinck, Franck, Brahms, Boulanger, Olsson och Tscholl.",
    summary:
      "Ett rikt program av kända orgeltonsättare, från Bruckner till Tscholls uruppförande.",
    start: "2024-10-12T18:00:00+02:00",
    venue: "Högalidskyrkan",
    image:
      "/assets/external/cdn.prod.website-files.com/66138d74ede779973813c4af/66ff8b0643aabdc76e554ece_En-korbankett.png",
    imageAlt: "Affisch för konserten En körbankett.",
  },
  {
    title: "I love thee and thee alone – turné 2024",
    shortTitle: "I love thee and thee alone",
    teaser: "Engelsk och svensk folkmusik från nu och då.",
    summary:
      "Turné i Högalidskyrkan, Stora Tuna kyrka, Leksands kyrka och Alfvéngården tillsammans med Jessica Grape och John Martling.",
    start: "2024-06-08T17:00:00+02:00",
    venue: "Leksand, Borlänge och Stockholm",
    image:
      "/assets/external/cdn.prod.website-files.com/66138d74ede779973813c4af/66539cffeda5ab586841358f_Anders-Zorn.jpeg",
    imageAlt: "Bildmotiv för I love thee and thee alone-turnén.",
  },
  {
    title:
      "Jesu moder, kärlekens källa – Magnificat och Stabat mater",
    shortTitle: "Jesu moder, kärlekens källa",
    teaser: "Scarlatti, Pärt och en större ensemble i Högalidskyrkan.",
    summary:
      "Ett program med Alessandro Scarlatti, Domenico Scarlatti och Arvo Pärt tillsammans med sångsolister och continuo.",
    start: "2024-03-17T16:00:00+01:00",
    venue: "Högalidskyrkan",
  },
  {
    title: "Saint Nicolas, Benjamin Britten",
    shortTitle: "Saint Nicolas",
    teaser: "Kammarkören Högalid tillsammans med gosskör och damkör.",
    summary:
      "Benjamin Brittens Saint Nicolas med Kammarkören Högalid, Högalids gosskör och Högalids damkör.",
    start: "2023-12-17T16:00:00+01:00",
    venue: "Högalidskyrkan",
  },
  {
    title: "Kejsarrequiem i C-moll, J.J. Fux",
    shortTitle: "Kejsarrequiem i C-moll",
    teaser: "Fux i Högalidskyrkan med kör, konsertmästare och orgel.",
    summary:
      "J.J. Fux Kejsarrequiem i C-moll med Kammarkören Högalid, Ann Wallström och Leon Tscholl.",
    start: "2023-11-04T18:00:00+01:00",
    venue: "Högalidskyrkan",
  },
];
