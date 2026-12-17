/**
 * All texts on the site, per language. Dutch is the original.
 * TonnenFest, Tonnenstaffel, Tonnenschön and Tinkelwintermarkt are names and stay as they are.
 */
const nl = {
  locale: 'nl-BE',
  date: '29 mei 2027',
  dateLong: 'Zaterdag 29 mei 2027',
  description:
    'Tonnen rollen, staffels lopen en feesten in de tent. Stel je team samen voor de Tonnenstaffel of kom gezellig kijken, op zaterdag 29 mei 2027 bij Bistro Papillon in Kinrooi.',
  socialImageAlt: 'Het TonnenFest-logo voor een verlichte feesttent',
  skip: 'Naar de inhoud',
  menu: 'Menu',
  mainMenu: 'Hoofdmenu',
  languages: 'Taal',
  nav: {
    programme: 'Programma',
    relay: 'Tonnenstaffel',
    dressed: 'Tonnenschön',
    videos: "Video's",
    practical: 'Praktisch',
    partners: 'Partners',
  },
  followUs: 'Volg TonnenFest',
  hero: {
    title: 'Jouw team tegen de rest?',
    lead: 'Tonnen rollen, staffels lopen en feesten in de tent. Stel je team samen — of kom gezellig kijken!',
    team: 'Stel je team samen',
    programme: 'Bekijk het programma',
    strip: 'Deelnemen of supporteren',
  },
  programme: {
    title: 'Eén dag, vier keer ambiance',
    intro: 'Van de eerste tonnenstaffel tot het laatste lied: dit staat er op het programma. Exacte uren volgen.',
    relay: {
      title: 'Tonnenstaffel',
      text: 'Teams nemen het tegen elkaar op in een race met rollende tonnen.',
      alt: 'Teams rollen tonnen tijdens de tonnenstaffel',
    },
    dressed: {
      title: 'Tonnenschön',
      text: 'Wie is het mooist verkleed? Trek je mooiste outfit aan.',
      alt: 'Familie in dirndl en lederhosen',
    },
    dare: {
      title: 'Wie durft?',
      text: 'Een houten vat en een uitdagend parcours: kracht, behendigheid en teamwork.',
      alt: 'Deelnemer loopt over tonnen op het water',
    },
    ambiance: {
      title: 'Tonnen ambiance',
      text: 'Live muziek in de tent, lekker eten en drinken en een flinke dosis Beierse sfeer.',
      alt: 'Zanger op het podium achter drie houten tonnen',
    },
  },
  relay: {
    eyebrow: 'De tonnenstaffel',
    title: 'Stel je team samen!',
    text: "Verzamel je vrienden, collega's of buren voor de tonnenstaffel. Hoe het werkt:",
    steps: [
      'Teams van 6 tot 10 personen',
      'Voor vriendengroepen, verenigingen, schutterijen en bedrijven',
      'Voorinschrijven kan vanaf 27 december',
    ],
    button: 'Meer over de voorinschrijvingen',
    alt: 'Deelnemer in lederhosen duwt een ton vooruit',
  },
  dressed: {
    title: 'Wie is het mooist verkleed?',
    intro:
      'Dirndl, lederhosen of iets helemaal eigens: trek je mooiste outfit aan. Doe mee of kom gezellig kijken!',
    ladies: { caption: 'De dames', alt: 'Vrouw in dirndl danst' },
    kids: { caption: 'De kleine tonnenhelden', alt: 'Twee kinderen in klederdracht' },
    groups: { caption: 'Groepen & teams', alt: 'Dansende vrouwen in dirndl voor het podium' },
  },
  videos: {
    title: 'Rollen, sjouwen & proosten!',
    intro: 'Een voorproefje van wat je op TonnenFest mag verwachten.',
    names: {
      'jouw-team': 'Jouw team tegen de rest?',
      tonnenstaffel: 'Tonnenstaffel',
      'live-muziek': 'Live muziek in de tent',
      tonnenschon: 'Tonnenschön',
      'tonnen-rollen': 'Tonnen rollen',
      dansen: 'Dansen in de tent',
      'save-the-date': 'Save the date',
    },
  },
  follow: {
    eyebrow: 'Voorinschrijvingen',
    title: 'Vanaf 27 december',
    text: 'De voorinschrijvingen starten op 27 december op onze stand op de Tinkelwintermarkt. Je team hoeft dan nog niet compleet te zijn.',
    news: 'Volg TonnenFest en mis niets van de voorbereidingen.',
    button: 'Volg op',
  },
  practical: {
    when: 'Wanneer',
    where: 'Waar',
    map: 'Bekijk op de kaart',
    join: 'Meedoen',
    joinText: 'Teams van 6 tot 10 personen',
    watch: 'Kijken',
    watchText: 'Supporters zijn van harte welkom',
  },
  partners: {
    organisers: 'Een organisatie van',
    media: 'Mediapartners',
  },
};

export type Texts = typeof nl;

const fr: Texts = {
  locale: 'fr-BE',
  date: '29 mai 2027',
  dateLong: 'Samedi 29 mai 2027',
  description:
    'Faire rouler des tonneaux, courir des relais et faire la fête sous le chapiteau. Formez votre équipe ou venez encourager les autres, le samedi 29 mai 2027 au Bistro Papillon à Kinrooi.',
  socialImageAlt: 'Le logo TonnenFest devant un chapiteau illuminé',
  skip: 'Aller au contenu',
  menu: 'Menu',
  mainMenu: 'Menu principal',
  languages: 'Langue',
  nav: {
    programme: 'Programme',
    relay: 'Tonnenstaffel',
    dressed: 'Tonnenschön',
    videos: 'Vidéos',
    practical: 'Infos pratiques',
    partners: 'Partenaires',
  },
  followUs: 'Suivez TonnenFest',
  hero: {
    title: 'Votre équipe contre les autres ?',
    lead: 'Des tonneaux qui roulent, des relais et la fête sous le chapiteau. Formez votre équipe — ou venez profiter du spectacle !',
    team: 'Formez votre équipe',
    programme: 'Voir le programme',
    strip: 'Participer ou encourager',
  },
  programme: {
    title: 'Un jour, quatre fois l’ambiance',
    intro: 'De la première course de tonneaux à la dernière chanson : voici le programme. Les horaires précis suivront.',
    relay: {
      title: 'Tonnenstaffel',
      text: 'Le relais des tonneaux : les équipes s’affrontent dans une course de tonneaux roulants.',
      alt: 'Des équipes font rouler des tonneaux pendant le relais',
    },
    dressed: {
      title: 'Tonnenschön',
      text: 'Qui porte la plus belle tenue ? Sortez vos plus beaux costumes.',
      alt: 'Famille en dirndl et en culotte de cuir bavaroise',
    },
    dare: {
      title: 'Qui ose ?',
      text: 'Un tonneau en bois et un parcours exigeant : force, adresse et esprit d’équipe.',
      alt: 'Un participant marche sur des tonneaux flottants',
    },
    ambiance: {
      title: 'Ambiance garantie',
      text: 'Musique live sous le chapiteau, de quoi bien manger et boire, et une bonne dose d’ambiance bavaroise.',
      alt: 'Un chanteur sur scène derrière trois tonneaux en bois',
    },
  },
  relay: {
    eyebrow: 'Le relais des tonneaux',
    title: 'Formez votre équipe !',
    text: 'Réunissez vos amis, vos collègues ou vos voisins pour la Tonnenstaffel. Comment ça marche :',
    steps: [
      'Équipes de 6 à 10 personnes',
      'Pour les groupes d’amis, les associations, les guildes de tir et les entreprises',
      'Préinscriptions à partir du 27 décembre',
    ],
    button: 'En savoir plus sur les préinscriptions',
    alt: 'Un participant en culotte de cuir pousse un tonneau',
  },
  dressed: {
    title: 'Qui porte la plus belle tenue ?',
    intro:
      'Dirndl, culotte de cuir ou création personnelle : mettez votre plus belle tenue. Participez ou venez simplement regarder !',
    ladies: { caption: 'Les dames', alt: 'Une femme en dirndl danse' },
    kids: { caption: 'Les petits héros', alt: 'Deux enfants en costume traditionnel' },
    groups: { caption: 'Groupes & équipes', alt: 'Des femmes en dirndl dansent devant la scène' },
  },
  videos: {
    title: 'Rouler, porter & trinquer !',
    intro: 'Un avant-goût de ce qui vous attend à TonnenFest.',
    names: {
      'jouw-team': 'Votre équipe contre les autres ?',
      tonnenstaffel: 'Tonnenstaffel',
      'live-muziek': 'Musique live sous le chapiteau',
      tonnenschon: 'Tonnenschön',
      'tonnen-rollen': 'Faire rouler les tonneaux',
      dansen: 'Danse sous le chapiteau',
      'save-the-date': 'Save the date',
    },
  },
  follow: {
    eyebrow: 'Préinscriptions',
    title: 'Dès le 27 décembre',
    text: 'Les préinscriptions débutent le 27 décembre à notre stand au Tinkelwintermarkt. Votre équipe ne doit pas encore être au complet.',
    news: 'Suivez TonnenFest et ne manquez rien des préparatifs.',
    button: 'Suivre sur',
  },
  practical: {
    when: 'Quand',
    where: 'Où',
    map: 'Voir sur la carte',
    join: 'Participer',
    joinText: 'Équipes de 6 à 10 personnes',
    watch: 'Regarder',
    watchText: 'Les supporters sont les bienvenus',
  },
  partners: {
    organisers: 'Une organisation de',
    media: 'Partenaires médias',
  },
};

const en: Texts = {
  locale: 'en',
  date: '29 May 2027',
  dateLong: 'Saturday 29 May 2027',
  description:
    'Barrel rolling, relay races and a party in the tent. Put your team together or come and cheer, on Saturday 29 May 2027 at Bistro Papillon in Kinrooi, Belgium.',
  socialImageAlt: 'The TonnenFest logo in front of a lit festival tent',
  skip: 'Skip to content',
  menu: 'Menu',
  mainMenu: 'Main menu',
  languages: 'Language',
  nav: {
    programme: 'Programme',
    relay: 'Tonnenstaffel',
    dressed: 'Tonnenschön',
    videos: 'Videos',
    practical: 'Practical',
    partners: 'Partners',
  },
  followUs: 'Follow TonnenFest',
  hero: {
    title: 'Your team against the rest?',
    lead: 'Barrel rolling, relay races and a party in the tent. Put your team together — or come along and watch!',
    team: 'Put your team together',
    programme: 'See the programme',
    strip: 'Compete or cheer',
  },
  programme: {
    title: 'One day, four kinds of fun',
    intro: 'From the first barrel relay to the last song: this is what’s on. Exact times will follow.',
    relay: {
      title: 'Tonnenstaffel',
      text: 'The barrel relay: teams take each other on in a race with rolling barrels.',
      alt: 'Teams rolling barrels during the relay',
    },
    dressed: {
      title: 'Tonnenschön',
      text: 'Who is the best dressed? Put on your finest outfit.',
      alt: 'Family in dirndls and lederhosen',
    },
    dare: {
      title: 'Who dares?',
      text: 'A wooden barrel and a challenging course: strength, agility and teamwork.',
      alt: 'Contestant running across barrels floating on water',
    },
    ambiance: {
      title: 'Barrels of fun',
      text: 'Live music in the tent, good food and drink, and a hearty dose of Bavarian atmosphere.',
      alt: 'Singer on stage behind three wooden barrels',
    },
  },
  relay: {
    eyebrow: 'The barrel relay',
    title: 'Put your team together!',
    text: 'Round up your friends, colleagues or neighbours for the Tonnenstaffel. How it works:',
    steps: [
      'Teams of 6 to 10 people',
      'For groups of friends, clubs, marksmen’s guilds and companies',
      'Pre-registration opens on 27 December',
    ],
    button: 'More about pre-registration',
    alt: 'Contestant in lederhosen pushing a barrel',
  },
  dressed: {
    title: 'Who is the best dressed?',
    intro: 'Dirndl, lederhosen or something all your own: put on your finest outfit. Join in or just come and watch!',
    ladies: { caption: 'The ladies', alt: 'Woman dancing in a dirndl' },
    kids: { caption: 'The little barrel heroes', alt: 'Two children in traditional dress' },
    groups: { caption: 'Groups & teams', alt: 'Women in dirndls dancing in front of the stage' },
  },
  videos: {
    title: 'Roll, haul & raise a glass!',
    intro: 'A taste of what to expect at TonnenFest.',
    names: {
      'jouw-team': 'Your team against the rest?',
      tonnenstaffel: 'Tonnenstaffel',
      'live-muziek': 'Live music in the tent',
      tonnenschon: 'Tonnenschön',
      'tonnen-rollen': 'Barrel rolling',
      dansen: 'Dancing in the tent',
      'save-the-date': 'Save the date',
    },
  },
  follow: {
    eyebrow: 'Pre-registration',
    title: 'From 27 December',
    text: 'Pre-registration starts on 27 December at our stand at the Tinkelwintermarkt. Your team doesn’t have to be complete yet.',
    news: 'Follow TonnenFest and don’t miss any of the preparations.',
    button: 'Follow on',
  },
  practical: {
    when: 'When',
    where: 'Where',
    map: 'View on the map',
    join: 'Join in',
    joinText: 'Teams of 6 to 10 people',
    watch: 'Watch',
    watchText: 'Supporters are very welcome',
  },
  partners: {
    organisers: 'Organised by',
    media: 'Media partners',
  },
};

const de: Texts = {
  locale: 'de',
  date: '29. Mai 2027',
  dateLong: 'Samstag, 29. Mai 2027',
  description:
    'Fässer rollen, Staffeln laufen und im Festzelt feiern. Stellt euer Team zusammen oder kommt zum Zuschauen, am Samstag, 29. Mai 2027, im Bistro Papillon in Kinrooi, Belgien.',
  socialImageAlt: 'Das TonnenFest-Logo vor einem beleuchteten Festzelt',
  skip: 'Zum Inhalt',
  menu: 'Menü',
  mainMenu: 'Hauptmenü',
  languages: 'Sprache',
  nav: {
    programme: 'Programm',
    relay: 'Tonnenstaffel',
    dressed: 'Tonnenschön',
    videos: 'Videos',
    practical: 'Praktisches',
    partners: 'Partner',
  },
  followUs: 'TonnenFest folgen',
  hero: {
    title: 'Euer Team gegen den Rest?',
    lead: 'Fässer rollen, Staffeln laufen und im Festzelt feiern. Stellt euer Team zusammen — oder kommt zum Zuschauen!',
    team: 'Team zusammenstellen',
    programme: 'Zum Programm',
    strip: 'Mitmachen oder anfeuern',
  },
  programme: {
    title: 'Ein Tag, viermal Stimmung',
    intro: 'Von der ersten Fassstaffel bis zum letzten Lied: Das steht auf dem Programm. Genaue Uhrzeiten folgen.',
    relay: {
      title: 'Tonnenstaffel',
      text: 'Die Fassstaffel: Teams treten in einem Rennen mit rollenden Fässern gegeneinander an.',
      alt: 'Teams rollen Fässer bei der Staffel',
    },
    dressed: {
      title: 'Tonnenschön',
      text: 'Wer trägt das schönste Outfit? Zieht eure beste Tracht an.',
      alt: 'Familie in Dirndl und Lederhosen',
    },
    dare: {
      title: 'Wer traut sich?',
      text: 'Ein Holzfass und ein anspruchsvoller Parcours: Kraft, Geschick und Teamwork.',
      alt: 'Teilnehmer läuft über Fässer auf dem Wasser',
    },
    ambiance: {
      title: 'Bombenstimmung',
      text: 'Livemusik im Zelt, gutes Essen und Trinken und eine ordentliche Portion bayerische Stimmung.',
      alt: 'Sänger auf der Bühne hinter drei Holzfässern',
    },
  },
  relay: {
    eyebrow: 'Die Fassstaffel',
    title: 'Stellt euer Team zusammen!',
    text: 'Holt eure Freunde, Kollegen oder Nachbarn für die Tonnenstaffel zusammen. So funktioniert es:',
    steps: [
      'Teams von 6 bis 10 Personen',
      'Für Freundeskreise, Vereine, Schützenvereine und Firmen',
      'Voranmeldung ab dem 27. Dezember',
    ],
    button: 'Mehr zur Voranmeldung',
    alt: 'Teilnehmer in Lederhosen schiebt ein Fass',
  },
  dressed: {
    title: 'Wer trägt das schönste Outfit?',
    intro:
      'Dirndl, Lederhosen oder etwas ganz Eigenes: Zieht euer schönstes Outfit an. Macht mit oder kommt einfach zum Zuschauen!',
    ladies: { caption: 'Die Damen', alt: 'Frau im Dirndl tanzt' },
    kids: { caption: 'Die kleinen Fasshelden', alt: 'Zwei Kinder in Tracht' },
    groups: { caption: 'Gruppen & Teams', alt: 'Tanzende Frauen im Dirndl vor der Bühne' },
  },
  videos: {
    title: 'Rollen, schleppen & anstoßen!',
    intro: 'Ein Vorgeschmack auf das, was euch beim TonnenFest erwartet.',
    names: {
      'jouw-team': 'Euer Team gegen den Rest?',
      tonnenstaffel: 'Tonnenstaffel',
      'live-muziek': 'Livemusik im Zelt',
      tonnenschon: 'Tonnenschön',
      'tonnen-rollen': 'Fässer rollen',
      dansen: 'Tanzen im Zelt',
      'save-the-date': 'Save the date',
    },
  },
  follow: {
    eyebrow: 'Voranmeldung',
    title: 'Ab dem 27. Dezember',
    text: 'Die Voranmeldung startet am 27. Dezember an unserem Stand auf dem Tinkelwintermarkt. Euer Team muss dann noch nicht vollständig sein.',
    news: 'Folgt TonnenFest und verpasst nichts von den Vorbereitungen.',
    button: 'Folgen auf',
  },
  practical: {
    when: 'Wann',
    where: 'Wo',
    map: 'Auf der Karte ansehen',
    join: 'Mitmachen',
    joinText: 'Teams von 6 bis 10 Personen',
    watch: 'Zuschauen',
    watchText: 'Fans sind herzlich willkommen',
  },
  partners: {
    organisers: 'Veranstaltet von',
    media: 'Medienpartner',
  },
};

export const texts = { nl, fr, en, de };
export type Lang = keyof typeof texts;

export const languages: { code: Lang; name: string }[] = [
  { code: 'nl', name: 'Nederlands' },
  { code: 'fr', name: 'Français' },
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
];

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Dutch lives at the root, the other languages in their own folder. */
export const pathFor = (lang: Lang) => (lang === 'nl' ? base : `${base}${lang}/`);
