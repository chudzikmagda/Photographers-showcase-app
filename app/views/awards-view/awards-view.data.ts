import type { Languages } from '~/contexts/types/languages.types';

import type { AwardRecord, AwardsCardConfig } from './awards-view.types';

const awardRecords: AwardRecord[] = [
  {
    id: 'tradition-in-lens-2026-second-place',
    images: ['/images/awards/magda-chudzik-rzemioslo-tradycja-w-obiektywie-2026.webp'],
    year: 2026,
    tagDescription: { pl: '2 miejsce', en: '2nd place' },
    awards: [
      {
        title: { pl: 'Tradycja w obiektywie', en: 'Tradition Through the Lens' },
        organizer: { pl: 'Festiwal Mikołajki Folkowe', en: 'Mikołajki Folkowe Festival' },
        date: '12.2026',
        result: { pl: '2 miejsce', en: '2nd place' },
      },
    ],
  },
  {
    id: 'tradition-in-lens-2026-distinction',
    images: ['/images/awards/magda-chudzik-grabarka-tradycja-w-obiektywie-2026.webp'],
    year: 2026,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Tradycja w obiektywie', en: 'Tradition Through the Lens' },
        organizer: { pl: 'Festiwal Mikołajki Folkowe', en: 'Mikołajki Folkowe Festival' },
        date: '12.2026',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'glimpses-of-podlasie-2026',
    images: [
      '/images/awards/magda-chudzik-krol-biebrzy-1.webp',
      '/images/awards/magda-chudzik-krol-biebrzy-2.webp',
      '/images/awards/magda-chudzik-krol-biebrzy-3.webp',
      '/images/awards/magda-chudzik-krol-biebrzy-4.webp',
      '/images/awards/magda-chudzik-krol-biebrzy-5.webp',
      '/images/awards/magda-chudzik-krol-biebrzy-6.webp',
      '/images/awards/magda-chudzik-krol-biebrzy-7.webp',
      '/images/awards/magda-chudzik-krol-biebrzy-8.webp',
      '/images/awards/magda-chudzik-krol-biebrzy-9.webp',
    ],
    year: 2026,
    tagDescription: { pl: '3 miejsce', en: '3rd place' },
    awards: [
      {
        title: { pl: 'Migawki z Podlasia', en: 'Glimpses of Podlasie' },
        organizer: { pl: 'Bialska Galeria Fotografii', en: 'Biała Photography Gallery' },
        date: '12.2026',
        result: {
          pl: '3 miejsce w kategorii Fotoreportaż',
          en: '3rd place in the Photojournalism category',
        },
      },
    ],
  },
  {
    id: 'pearls-of-polish-nature-2026',
    images: ['/images/awards/magda-chudzik-landscape-photography-33.webp'],
    year: 2026,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Perły polskiej przyrody', en: 'Pearls of Polish Nature' },
        organizer: { pl: 'Wdecki Park Krajobrazowy', en: 'Wda Landscape Park' },
        date: '10.2026',
        result: {
          pl: 'Wyróżnienie w kategorii Krajobraz',
          en: 'Honorable mention in the Landscape category',
        },
      },
    ],
  },
  {
    id: 'sfotohutowani-2026-camera',
    images: ['/images/awards/magda-chudzik-nowa-huta-district-krakow.webp'],
    year: 2026,
    tagDescription: { pl: '3 miejsce', en: '3rd place' },
    awards: [
      {
        title: { pl: 'sFOTOhutowani', en: 'sFOTOhutowani' },
        organizer: {
          pl: 'Ośrodek Kultury Kraków-Nowa Huta',
          en: 'Kraków-Nowa Huta Cultural Centre',
        },
        date: '10.2026',
        result: {
          pl: '3 miejsce w kategorii Aparat fotograficzny',
          en: '3rd place in the Camera category',
        },
      },
    ],
  },
  {
    id: 'sfotohutowani-2026-smartphone',
    images: ['/images/awards/magda-chudzik-czyzyny-krakow.webp'],
    year: 2026,
    tagDescription: { pl: '3 miejsce', en: '3rd place' },
    awards: [
      {
        title: { pl: 'sFOTOhutowani', en: 'sFOTOhutowani' },
        organizer: {
          pl: 'Ośrodek Kultury Kraków-Nowa Huta',
          en: 'Kraków-Nowa Huta Cultural Centre',
        },
        date: '10.2026',
        result: {
          pl: '3 miejsce w kategorii Smartfon',
          en: '3rd place in the Smartphone category',
        },
      },
    ],
  },
  {
    id: 'swiatlosila-emotions-2026',
    images: ['/images/awards/magda-chudzik-krol-biebrzy-z-psem.webp'],
    year: 2026,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Światłosiła', en: 'Światłosiła' },
        organizer: { pl: 'Cyfrowe.pl', en: 'Cyfrowe.pl' },
        date: '09.2026',
        result: {
          pl: 'Wyróżnienie w kategorii Emocje',
          en: 'Honorable mention in the Emotions category',
        },
      },
    ],
  },
  {
    id: 'river-people-2026',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-002.webp'],
    year: 2026,
    tagDescription: { pl: '2 miejsce', en: '2nd place' },
    awards: [
      {
        title: { pl: 'Rzeka-Ludzie', en: 'River-People' },
        organizer: { pl: 'Dom Kultury Zameczek', en: 'Zameczek Cultural Centre' },
        date: '09.2026',
        result: { pl: '2 miejsce', en: '2nd place' },
      },
    ],
  },
  {
    id: 'interfoto-moment-2026',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-003.webp'],
    year: 2026,
    tagDescription: { pl: '3 miejsce', en: '3rd place' },
    awards: [
      {
        title: { pl: 'Konkurs "Moment"', en: '"Moment" Competition' },
        organizer: { pl: 'Interfoto', en: 'Interfoto' },
        date: '03.2026',
        result: { pl: '3 miejsce', en: '3rd place' },
      },
    ],
  },
  {
    id: 'mathematics-in-focus-2025',
    images: ['/images/awards/magda-chudzik-landscape-photography-05.webp'],
    year: 2025,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Matematyka w obiektywie', en: 'Mathematics Through the Lens' },
        organizer: { pl: 'Uniwersytet Szczeciński', en: 'University of Szczecin' },
        date: '12.2025',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'fotoforma-2025',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-001.webp'],
    year: 2025,
    tagDescription: { pl: '', en: '' },
    awards: [
      {
        title: { pl: 'Po prostu fotografia', en: 'Simply Photography' },
        organizer: { pl: 'Fotoforma.pl', en: 'Fotoforma.pl' },
        date: '10.2025',
        result: { pl: '1 miejsce', en: '1st place' },
      },
      {
        title: { pl: 'Światłosiła', en: 'Światłosiła' },
        organizer: { pl: 'Cyfrowe.pl', en: 'Cyfrowe.pl' },
        date: '09.2025',
        result: {
          pl: '2 miejsce w kategorii Decydujący moment',
          en: '2nd place in the Decisive Moment category',
        },
      },
    ],
  },
  {
    id: 'holidays-with-nature-2025',
    images: ['/images/awards/magda-chudzik-landscape-photography-40.webp'],
    year: 2025,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: {
          pl: 'Wakacje z naturą. Od gór do morza - krajobrazy Polski',
          en: 'Holidays with Nature. From the Mountains to the Sea - Landscapes of Poland',
        },
        organizer: {
          pl: 'Generalna Dyrekcja Ochrony Środowiska',
          en: 'General Directorate for Environmental Protection',
        },
        date: '09.2025',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'holidays-with-camera-2024',
    images: ['/images/awards/magda-chudzik-landscape-photography-36.webp'],
    year: 2024,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Wakacje z aparatem', en: 'Holidays with a Camera' },
        organizer: { pl: 'Fabryka Sztuki', en: 'Art Factory' },
        date: '11.2024',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'sfotohutowani-2024-camera',
    images: ['/images/awards/magda-chudzik-nowa-huta.webp'],
    year: 2024,
    tagDescription: { pl: '1 miejsce', en: '1st place' },
    awards: [
      {
        title: { pl: 'sFOTOhutowani', en: 'sFOTOhutowani' },
        organizer: {
          pl: 'Ośrodek Kultury Kraków-Nowa Huta',
          en: 'Kraków-Nowa Huta Cultural Centre',
        },
        date: '10.2024',
        result: {
          pl: '1 miejsce w kategorii Aparat fotograficzny',
          en: '1st place in the Camera category',
        },
      },
    ],
  },
  {
    id: 'sfotohutowani-2024-drone',
    images: ['/images/awards/magda-chudzik-przylasek-rusiecki-krakow.webp'],
    year: 2024,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'sFOTOhutowani', en: 'sFOTOhutowani' },
        organizer: {
          pl: 'Ośrodek Kultury Kraków-Nowa Huta',
          en: 'Kraków-Nowa Huta Cultural Centre',
        },
        date: '10.2024',
        result: {
          pl: 'Wyróżnienie w kategorii Dron',
          en: 'Honorable mention in the Drone category',
        },
      },
    ],
  },
  {
    id: 'photo-of-the-year-2023',
    images: ['/images/awards/magda-chudzik-venice-black-and-white-photography.webp'],
    year: 2023,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Zdjęcie roku', en: 'Photo of the Year' },
        organizer: { pl: 'Zamojskie Towarzystwo Fotograficzne', en: 'Zamość Photography Society' },
        date: '12.2023',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'polish-landscape-ketrzyn-2023',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-003.webp'],
    year: 2023,
    tagDescription: { pl: '', en: '' },
    awards: [
      {
        title: { pl: 'Pejzaż polski', en: 'Polish Landscape' },
        organizer: { pl: 'Kętrzyńskie Centrum Kultury', en: 'Kętrzyn Cultural Centre' },
        date: '11.2023',
        result: {
          pl: 'Wyróżnienie w kategorii Pejzaż miejski',
          en: 'Honorable mention in the Cityscape category',
        },
      },
      {
        title: {
          pl: 'Black And White Photo Awards Contest',
          en: 'Black And White Photo Awards Contest',
        },
        organizer: { pl: 'B&W IPA', en: 'B&W IPA' },
        date: '08.2023',
        result: { pl: 'Wyróżnienie', en: 'Honorable Mention' },
      },
    ],
  },
  {
    id: 'narwianski-nature-festival-2023',
    images: ['/images/awards/magda-chudzik-pieniny-sunrise-in-the-mountains.webp'],
    year: 2023,
    tagDescription: { pl: '3 miejsce', en: '3rd place' },
    awards: [
      {
        title: { pl: 'Polska przyroda', en: 'Polish Nature' },
        organizer: { pl: 'Narwiański Festiwal Przyrodniczy', en: 'Narew Nature Festival' },
        date: '10.2023',
        result: { pl: '3 miejsce', en: '3rd place' },
      },
    ],
  },
  {
    id: 'sfotohutowani-2023',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-014.webp'],
    year: 2023,
    tagDescription: { pl: '3 miejsce', en: '3rd place' },
    awards: [
      {
        title: { pl: 'sFOTOhutowani', en: 'sFOTOhutowani' },
        organizer: {
          pl: 'Ośrodek Kultury Kraków-Nowa Huta',
          en: 'Kraków-Nowa Huta Cultural Centre',
        },
        date: '10.2023',
        result: { pl: '3 miejsce', en: '3rd place' },
      },
    ],
  },
  {
    id: 'photo-of-the-year-2022',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-003.webp'],
    year: 2022,
    tagDescription: { pl: '1 miejsce', en: '1st place' },
    awards: [
      {
        title: { pl: 'Zdjęcie roku', en: 'Photo of the Year' },
        organizer: { pl: 'Zamojskie Towarzystwo Fotograficzne', en: 'Zamość Photography Society' },
        date: '12.2022',
        result: { pl: 'I miejsce', en: '1st place' },
      },
    ],
  },
  {
    id: 'perfect-picture-2022',
    images: ['/images/awards/magda-chudzik-landscape-photography-01.webp'],
    year: 2022,
    tagDescription: { pl: '', en: '' },
    awards: [
      {
        title: { pl: 'Perfect Picture', en: 'Perfect Picture' },
        organizer: { pl: 'Telewizja TVN', en: 'TVN' },
        date: '12.2022',
        result: {
          pl: '1 miejsce w kategorii krajobrazy',
          en: '1st place in the Landscapes category',
        },
      },
      {
        title: { pl: 'Light is an art', en: 'Light is an art' },
        organizer: { pl: 'Jurajski Festiwal Fotograficzny', en: 'Jura Photography Festival' },
        date: '03.2022',
        result: { pl: '5 miejsce', en: '5th place' },
      },
    ],
  },
  {
    id: 'pearls-of-polish-nature-2022',
    images: ['/images/awards/magda-chudzik-roztoczanski-park-narodowy.webp'],
    year: 2022,
    tagDescription: { pl: '2 miejsce', en: '2nd place' },
    awards: [
      {
        title: { pl: 'Perły polskiej przyrody', en: 'Pearls of Polish Nature' },
        organizer: { pl: 'Wdecki Park Krajobrazowy', en: 'Wda Landscape Park' },
        date: '10.2022',
        result: { pl: '2 miejsce', en: '2nd place' },
      },
    ],
  },
  {
    id: 'poland-is-beautiful-2022',
    images: [
      '/images/awards/magda-chudzik-street-photography-urban-photo-architecture-020.webp',
      '/images/awards/magda-chudzik-street-photography-urban-photo-architecture-021.webp',
    ],
    year: 2022,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Polska jest piękna', en: 'Poland Is Beautiful' },
        organizer: {
          pl: 'Stowarzyszenie Fotograficzne "Przeciw Nicości"',
          en: '"Przeciw Nicości" Photography Association',
        },
        date: '10.2022',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'sfotohutowani-2022',
    images: [
      '/images/awards/magda-chudzik-street-photography-urban-photo-architecture-009.webp',
      '/images/awards/magda-chudzik-street-photography-urban-photo-architecture-034.webp',
    ],
    year: 2022,
    tagDescription: { pl: '1 miejsce', en: '1st place' },
    awards: [
      {
        title: { pl: 'sFOTOhutowani', en: 'sFOTOhutowani' },
        organizer: {
          pl: 'Ośrodek Kultury Kraków-Nowa Huta',
          en: 'Kraków-Nowa Huta Cultural Centre',
        },
        date: '09.2022',
        result: { pl: '1 miejsce', en: '1st place' },
      },
    ],
  },
  {
    id: 'fotoeko-2022',
    images: ['/images/awards/magda-chudzik-pieniny-sunrise-in-the-mountains.webp'],
    year: 2022,
    tagDescription: { pl: '2 miejsce', en: '2nd place' },
    awards: [
      {
        title: { pl: 'Foto-eko', en: 'Foto-eko' },
        organizer: {
          pl: 'Towarzystwo Ochrony Przyrody "Salamandra"',
          en: '"Salamandra" Society for Nature Conservation',
        },
        date: '09.2022',
        result: { pl: '2 miejsce', en: '2nd place' },
      },
    ],
  },
  {
    id: 'moods-of-the-vistula-2022',
    images: ['/images/awards/magda-chudzik-wisla-w-krakowie.webp'],
    year: 2022,
    tagDescription: { pl: '2 miejsce', en: '2nd place' },
    awards: [
      {
        title: { pl: 'Klimaty Wisły', en: 'Moods of the Vistula' },
        organizer: { pl: 'III Płockie Dni Fotografii', en: '3rd Płock Photography Days' },
        date: '08.2022',
        result: { pl: '2 miejsce', en: '2nd place' },
      },
    ],
  },
  {
    id: 'light-is-an-art-2022-fourth-place',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-001.webp'],
    year: 2022,
    tagDescription: { pl: '4 miejsce', en: '4th place' },
    awards: [
      {
        title: { pl: 'Light is an art', en: 'Light is an art' },
        organizer: { pl: 'Jurajski Festiwal Fotograficzny', en: 'Jura Photography Festival' },
        date: '03.2022',
        result: { pl: '4 miejsce', en: '4th place' },
      },
    ],
  },
  {
    id: 'paris-street-photo-awards-2021',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-004.webp'],
    year: 2021,
    tagDescription: { pl: '', en: '' },
    awards: [
      {
        title: { pl: 'Paris Street Photo Awards', en: 'Paris Street Photo Awards' },
        organizer: { pl: '', en: '' },
        date: '12.2021',
        result: { pl: '2 miejsce', en: '2nd place' },
      },
      {
        title: { pl: 'Zdjęcie roku', en: 'Photo of the Year' },
        organizer: { pl: 'Zamojskie Towarzystwo Fotograficzne', en: 'Zamość Photography Society' },
        date: '09.2021',
        result: { pl: '1 miejsce', en: '1st place' },
      },
    ],
  },
  {
    id: 'forest-for-people-2021',
    images: ['/images/awards/magda-chudzik-landscape-photography-19.webp'],
    year: 2021,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Dla lasu, dla ludzi', en: 'For the Forest, for the People' },
        organizer: { pl: 'Lasy Państwowe', en: 'State Forests' },
        date: '10.2021',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'life-is-beautiful-2020',
    images: ['/images/awards/magda-chudzik-krakow-in-the-morning.webp'],
    year: 2020,
    tagDescription: { pl: '1 miejsce', en: '1st place' },
    awards: [
      {
        title: { pl: 'Życie jest piękne', en: 'Life Is Beautiful' },
        organizer: { pl: 'Kieleckie Centrum Kultury', en: 'Kielce Cultural Centre' },
        date: '11.2020',
        result: { pl: '1 miejsce', en: '1st place' },
      },
    ],
  },
  {
    id: 'biennale-monuments-2020',
    images: [
      '/images/awards/magda-chudzik-street-photography-urban-photo-architecture-039.webp',
      '/images/awards/magda-chudzik-street-photography-urban-photo-architecture-025.webp',
      '/images/awards/magda-chudzik-street-photography-urban-photo-architecture-026.webp',
      '/images/awards/magda-chudzik-urban-picture.webp',
    ],
    year: 2020,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: {
          pl: 'Międzynarodowe Biennale Fotografii ZABYTKI',
          en: 'MONUMENTS International Photography Biennale',
        },
        organizer: { pl: 'Zamojskie Towarzystwo Fotograficzne', en: 'Zamość Photography Society' },
        date: '10.2020',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'national-geographic-photo-contest-2020',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-003.webp'],
    year: 2020,
    tagDescription: { pl: '1 miejsce', en: '1st place' },
    awards: [
      {
        title: {
          pl: 'Wielki Konkurs National Geographic',
          en: 'National Geographic Grand Competition',
        },
        organizer: { pl: '', en: '' },
        date: '10.2020',
        result: {
          pl: '1 miejsce w kategorii Miasto i Woda',
          en: '1st place in the City and Water category',
        },
      },
      {
        title: {
          pl: 'Le Prix de la Photographie de Paris (PX3)',
          en: 'Le Prix de la Photographie de Paris (PX3)',
        },
        organizer: { pl: '', en: '' },
        date: '09.2020',
        result: {
          pl: 'Wyróżnienie w kategorii Architektura / Mosty',
          en: 'Honorable Mention in Architecture/Bridges',
        },
      },
      {
        title: { pl: 'Wojnicz Photo Print', en: 'Wojnicz Photo Print' },
        organizer: {
          pl: 'Wojnickie Towarzystwo Fotograficzne Fotum',
          en: 'Fotum Wojnicz Photography Society',
        },
        date: '07.2020',
        result: { pl: 'Srebrny medal FIAP', en: 'FIAP Silver Medal' },
      },
    ],
  },
  {
    id: 'fotoeko-2020-distinction',
    images: ['/images/awards/magda-chudzik-landscape-photography-33.webp'],
    year: 2020,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: {
          pl: 'Ogólnopolski Konkurs Fotografii Przyrodniczej FOTO-EKO',
          en: 'FOTO-EKO National Nature Photography Competition',
        },
        organizer: {
          pl: 'Polskie Towarzystwo Ochrony Przyrody "Salamandra"',
          en: '"Salamandra" Polish Society for Nature Conservation',
        },
        date: '09.2020',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'px3-2020-bronze',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-001.webp'],
    year: 2020,
    tagDescription: { pl: 'Brązowa nagroda', en: 'Bronze Winner' },
    awards: [
      {
        title: {
          pl: 'Le Prix de la Photographie de Paris (PX3)',
          en: 'Le Prix de la Photographie de Paris (PX3)',
        },
        organizer: { pl: '', en: '' },
        date: '09.2020',
        result: {
          pl: 'Brązowa nagroda w kategorii Architektura / Mosty',
          en: 'Bronze Winner in Architecture/Bridges',
        },
      },
    ],
  },
  {
    id: 'salon-artistic-photography-zary-2019',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-003.webp'],
    year: 2019,
    tagDescription: { pl: '', en: '' },
    awards: [
      {
        title: {
          pl: 'Krajowy Salon Fotografii Artystycznej',
          en: 'National Salon of Art Photography',
        },
        organizer: { pl: 'Żarski Dom Kultury', en: 'Żary Cultural Centre' },
        date: '12.2019',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
      {
        title: { pl: 'Tylko jedno zdjęcie', en: 'Only One Photo' },
        organizer: {
          pl: 'Jarosławski Ośrodek Kultury i Sztuki',
          en: 'Jarosław Centre for Culture and Art',
        },
        date: '09.2019',
        result: { pl: 'Srebrny medal FIAP', en: 'FIAP Silver Medal' },
      },
      {
        title: { pl: 'Urban Photo Awards', en: 'Urban Photo Awards' },
        organizer: { pl: '', en: '' },
        date: '09.2019',
        result: { pl: 'Zdjęcie finałowe', en: 'Final image' },
      },
    ],
  },
  {
    id: 'polish-landscape-ketrzyn-2019',
    images: ['/images/awards/magda-chudzik-landscape-photography-33.webp'],
    year: 2019,
    tagDescription: { pl: '3 miejsce', en: '3rd place' },
    awards: [
      {
        title: { pl: 'Pejzaż Polski', en: 'Polish Landscape' },
        organizer: { pl: 'Kętrzyńskie Centrum Kultury', en: 'Kętrzyn Cultural Centre' },
        date: '11.2019',
        result: { pl: '3 miejsce', en: '3rd place' },
      },
    ],
  },
  {
    id: 'tokyo-international-foto-awards-2019',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-001.webp'],
    year: 2019,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Tokyo International Foto Awards', en: 'Tokyo International Foto Awards' },
        organizer: { pl: '', en: '' },
        date: '01.2019',
        result: {
          pl: 'Wyróżnienie w kategorii Architektura / Mosty',
          en: 'Honorable mention in Architecture/Bridges',
        },
      },
    ],
  },
  {
    id: 'world-of-colors-2019',
    images: ['/images/awards/magda-chudzik-landscape-photography-01.webp'],
    year: 2019,
    tagDescription: { pl: '2 miejsce', en: '2nd place' },
    awards: [
      {
        title: { pl: 'Świat kolorów', en: 'World of Colors' },
        organizer: { pl: 'swiatobrazu.pl', en: 'swiatobrazu.pl' },
        date: '01.2019',
        result: { pl: '2 miejsce', en: '2nd place' },
      },
    ],
  },
  {
    id: 'urban-photo-awards-2018',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-008.webp'],
    year: 2018,
    tagDescription: { pl: 'Zdjęcie finałowe', en: 'Final picture' },
    awards: [
      {
        title: { pl: 'Urban Photo Awards', en: 'Urban Photo Awards' },
        organizer: { pl: '', en: '' },
        date: '2018',
        result: { pl: 'Zdjęcie finałowe', en: 'Final picture' },
      },
    ],
  },
  {
    id: 'art-of-nature-2018',
    images: ['/images/awards/magda-chudzik-landscape-photography-04.webp'],
    year: 2018,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: {
          pl: 'Międzynarodowy Festiwal "Sztuka Natury"',
          en: '"Art of Nature" International Festival',
        },
        organizer: { pl: '', en: '' },
        date: '12.2018',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'omf-olsztyn-2018-nature',
    images: [
      '/images/awards/magda-chudzik-south-moravia-1.webp',
      '/images/awards/magdalena-chudzik-landscape-photography-black-and-white-16.webp',
      '/images/awards/magdalena-chudzik-landscape-photography-black-and-white-18.webp',
      '/images/awards/magda-chudzik-south-moravia.webp',
    ],
    year: 2018,
    tagDescription: { pl: '2 miejsce', en: '2nd place' },
    awards: [
      {
        title: { pl: 'Otwarte Mistrzostwa Fotograficzne', en: 'Open Photography Championships' },
        organizer: {
          pl: 'Miejski Ośrodek Kultury w Olsztynie',
          en: 'Olsztyn Municipal Cultural Centre',
        },
        date: '11.2018',
        result: { pl: '2 miejsce w kategorii Natura', en: '2nd place in the Nature category' },
      },
    ],
  },
  {
    id: 'omf-olsztyn-2018-distinction',
    images: [
      '/images/awards/magda-chudzik-landscape-photography-55.webp',
      '/images/awards/magda-chudzik-baltic-sea.webp',
    ],
    year: 2018,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Otwarte Mistrzostwa Fotograficzne', en: 'Open Photography Championships' },
        organizer: {
          pl: 'Miejski Ośrodek Kultury w Olsztynie',
          en: 'Olsztyn Municipal Cultural Centre',
        },
        date: '11.2018',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'omf-olsztyn-2018-architecture',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-002.webp'],
    year: 2018,
    tagDescription: { pl: '2 miejsce', en: '2nd place' },
    awards: [
      {
        title: { pl: 'Otwarte Mistrzostwa Fotograficzne', en: 'Open Photography Championships' },
        organizer: {
          pl: 'Miejski Ośrodek Kultury w Olsztynie',
          en: 'Olsztyn Municipal Cultural Centre',
        },
        date: '11.2018',
        result: {
          pl: '2 miejsce w kategorii Architektura',
          en: '2nd place in the Architecture category',
        },
      },
    ],
  },
  {
    id: 'monovision-photography-awards-2018',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-001.webp'],
    year: 2018,
    tagDescription: { pl: '', en: '' },
    awards: [
      {
        title: { pl: 'Monovision Photography Awards', en: 'Monovision Photography Awards' },
        organizer: { pl: '', en: '' },
        date: '07.2018',
        result: {
          pl: 'Wyróżnienie w kategorii Architektura',
          en: 'Honorable mention in Architecture',
        },
      },
      {
        title: {
          pl: 'International Photographer of the Year 2017',
          en: 'International Photographer of the Year 2017',
        },
        organizer: { pl: '', en: '' },
        date: '02.2018',
        result: {
          pl: '3 miejsce w kategorii Architektura',
          en: '3rd place in the Architecture category',
        },
      },
      {
        title: { pl: 'Urban Photo Awards', en: 'Urban Photo Awards' },
        organizer: { pl: '', en: '' },
        date: '2018',
        result: { pl: 'Zdjęcie finałowe', en: 'Final picture' },
      },
    ],
  },
  {
    id: 'chromatic-awards-2017',
    images: ['/images/awards/magda-chudzik-landscape-photography-06.webp'],
    year: 2017,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Chromatic Awards', en: 'Chromatic Awards' },
        organizer: { pl: '', en: '' },
        date: '12.2017',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'art-of-nature-2017',
    images: ['/images/awards/magda-chudzik-pieniny-mountains.webp'],
    year: 2017,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: {
          pl: 'Międzynarodowy Festiwal "Sztuka Natury"',
          en: '"Art of Nature" International Festival',
        },
        organizer: { pl: '', en: '' },
        date: '12.2017',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'nd-awards-2017',
    images: ['/images/awards/magdalena-chudzik-landscape-photography-black-and-white-01.webp'],
    year: 2017,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'ND Awards', en: 'ND Awards' },
        organizer: { pl: '', en: '' },
        date: '11.2017',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'national-salon-artistic-photography-zary-2017-prize',
    images: ['/images/awards/magdalena-chudzik-landscape-photography-black-and-white-03.webp'],
    year: 2017,
    tagDescription: { pl: '2 miejsce', en: '2nd place' },
    awards: [
      {
        title: {
          pl: 'Krajowy Salon Fotografii Artystycznej',
          en: 'National Salon of Art Photography',
        },
        organizer: { pl: '', en: '' },
        date: '11.2017',
        result: {
          pl: '2 miejsce i Brązowy Medal Fotoklubu RP',
          en: '2nd place and Bronze Medal of Fotoklub RP',
        },
      },
    ],
  },
  {
    id: 'pearls-of-polish-nature-2017',
    images: ['/images/awards/magda-chudzik-landscape-photography-19.webp'],
    year: 2017,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Perły polskiej przyrody', en: 'Pearls of Polish Nature' },
        organizer: { pl: 'Wdecki Park Krajobrazowy', en: 'Wda Landscape Park' },
        date: '11.2017',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'hydropolis-2017',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-001.webp'],
    year: 2017,
    tagDescription: { pl: 'Grand Prix', en: 'Grand Prix' },
    awards: [
      {
        title: { pl: 'Konkurs Hydropolis', en: 'Hydropolis Competition' },
        organizer: {
          pl: 'Centrum Edukacji Ekologicznej we Wrocławiu',
          en: 'Environmental Education Centre in Wrocław',
        },
        date: '10.2017',
        result: { pl: 'Grand Prix', en: 'Grand Prix' },
      },
    ],
  },
  {
    id: 'fotoeko-2017',
    images: ['/images/awards/magda-chudzik-landscape-photography-14.webp'],
    year: 2017,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: { pl: 'Foto-eko', en: 'Foto-eko' },
        organizer: {
          pl: 'Towarzystwo Ochrony Przyrody "Salamandra"',
          en: '"Salamandra" Society for Nature Conservation',
        },
        date: '09.2017',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'science-and-art-festival-krakow-2017',
    images: ['/images/awards/magda-chudzik-bieszczady.webp'],
    year: 2017,
    tagDescription: { pl: '3 miejsce', en: '3rd place' },
    awards: [
      {
        title: { pl: 'Natura i człowiek', en: 'Nature and People' },
        organizer: {
          pl: 'Festiwal Nauki i Sztuki w Krakowie',
          en: 'Kraków Festival of Science and Art',
        },
        date: '05.2017',
        result: { pl: '3 miejsce', en: '3rd place' },
      },
    ],
  },
  {
    id: 'art-of-nature-2016',
    images: ['/images/awards/magda-chudzik-landscape-photography-05.webp'],
    year: 2016,
    tagDescription: { pl: '1 miejsce', en: '1st place' },
    awards: [
      {
        title: {
          pl: 'Międzynarodowy Festiwal "Sztuka Natury"',
          en: '"Art of Nature" International Festival',
        },
        organizer: { pl: '', en: '' },
        date: '12.2016',
        result: { pl: '1 miejsce', en: '1st place' },
      },
    ],
  },
  {
    id: 'landscapes-of-the-world-2016',
    images: ['/images/awards/magda-chudzik-landscape-photography-17.webp'],
    year: 2016,
    tagDescription: { pl: 'Wstążka FIAP', en: 'FIAP ribbon' },
    awards: [
      {
        title: {
          pl: 'Międzynarodowy Konkurs Fotograficzny „Krajobrazy Świata”',
          en: '"Landscapes of the World" International Photography Competition',
        },
        organizer: { pl: 'Fotoklub RP', en: 'Fotoklub RP' },
        date: '12.2016',
        result: { pl: 'Wstążka FIAP', en: 'FIAP ribbon' },
      },
    ],
  },
  {
    id: 'polish-landscape-ketrzyn-2016',
    images: ['/images/awards/magda-chudzik-landscape-photography-52.webp'],
    year: 2016,
    tagDescription: { pl: '3 miejsce', en: '3rd place' },
    awards: [
      {
        title: {
          pl: 'Ogólnopolski Konkurs Fotografii "Pejzaż Polski"',
          en: '"Polish Landscape" National Photography Competition',
        },
        organizer: { pl: 'Kętrzyńskie Centrum Kultury', en: 'Kętrzyn Cultural Centre' },
        date: '11.2016',
        result: { pl: '3 miejsce', en: '3rd place' },
      },
    ],
  },
  {
    id: 'space-definition-2016',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-001.webp'],
    year: 2016,
    tagDescription: { pl: '', en: '' },
    awards: [
      {
        title: {
          pl: 'Międzynarodowe Biennale Krajobrazu - Definicja Przestrzeni / Space Definition',
          en: 'International Landscape Biennale - Space Definition',
        },
        organizer: {
          pl: 'Biuro Wystaw Artystycznych w Kielcach',
          en: 'Kielce Art Exhibitions Office',
        },
        date: '11.2016',
        result: {
          pl: 'Srebrny Medal Fotoklubu RP Stowarzyszenie Twórców',
          en: 'Silver Medal of Fotoklub RP Association of Artists',
        },
      },
      {
        title: {
          pl: 'Wojnicz International Salon of Photography',
          en: 'Wojnicz International Salon of Photography',
        },
        organizer: {
          pl: 'Wojnickie Towarzystwo Fotograficzne Fotum',
          en: 'Fotum Wojnicz Photography Society',
        },
        date: '11.2016',
        result: { pl: 'Niebieska wstążka FIAP', en: 'Blue Ribbon FIAP' },
      },
      {
        title: {
          pl: 'Olsztyńskie Mistrzostwa Fotografii',
          en: 'Olsztyn Photography Championships',
        },
        organizer: {
          pl: 'Miejski Ośrodek Kultury w Olsztynie',
          en: 'Olsztyn Municipal Cultural Centre',
        },
        date: '10.2016',
        result: { pl: 'Srebrne Szkło - Architektura', en: 'Silver Glass - Architecture' },
      },
    ],
  },
  {
    id: 'fotoeko-2016',
    images: ['/images/awards/magda-chudzik-landscape-photography-19.webp'],
    year: 2016,
    tagDescription: { pl: '', en: '' },
    awards: [
      {
        title: { pl: 'Foto-eko', en: 'Foto-eko' },
        organizer: {
          pl: 'Towarzystwo Ochrony Przyrody "Salamandra"',
          en: '"Salamandra" Society for Nature Conservation',
        },
        date: '11.2016',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'carpathian-faces-2016',
    images: [
      '/images/awards/magda-chudzik-landscape-photography-21.webp',
      '/images/awards/magda-chudzik-slovakia.webp',
    ],
    year: 2016,
    tagDescription: { pl: '2 miejsce', en: '2nd place' },
    awards: [
      {
        title: { pl: 'Karpackie Oblicza', en: 'Faces of the Carpathians' },
        organizer: { pl: 'Centrum Kultury w Przemyślu', en: 'Przemyśl Cultural Centre' },
        date: '10.2016',
        result: { pl: '2 miejsce', en: '2nd place' },
      },
    ],
  },
  {
    id: 'olsztyn-photography-championship-2016-architecture',
    images: ['/images/awards/magdalena-chudzik-landscape-photography-black-and-white-05.webp'],
    year: 2016,
    tagDescription: { pl: '', en: '' },
    awards: [
      {
        title: {
          pl: 'Olsztyńskie Mistrzostwa Fotografii',
          en: 'Olsztyn Photography Championships',
        },
        organizer: { pl: '', en: '' },
        date: '10.2016',
        result: { pl: 'Brązowe Szkło - Natura', en: 'Bronze Glass - Nature' },
      },
    ],
  },
  {
    id: 'my-small-and-big-travels-2016',
    images: ['/images/awards/magda-chudzik-landscape-photography-38.webp'],
    year: 2016,
    tagDescription: { pl: '3 miejsce', en: '3rd place' },
    awards: [
      {
        title: {
          pl: 'Ogólnopolski Konkurs Fotografii Podróżniczej i Turystycznej - Moje Podróże Małe i Duże',
          en: 'National Travel and Tourism Photography Competition - My Journeys, Near and Far',
        },
        organizer: {
          pl: 'Gminny Ośrodek Kultury w Suszcu',
          en: 'Suszec Municipal Cultural Centre',
        },
        date: '10.2016',
        result: { pl: '3 miejsce', en: '3rd place' },
      },
    ],
  },
  {
    id: 'swietokrzyskie-enchants-2016',
    images: ['/images/awards/magda-chudzik-ponidzie.webp'],
    year: 2016,
    tagDescription: { pl: '1 miejsce', en: '1st place' },
    awards: [
      {
        title: { pl: 'Ach, Świętokrzyskie czaruje', en: 'Ah, Świętokrzyskie Charms' },
        organizer: { pl: 'WDK Kielce', en: 'Kielce Regional Cultural Centre' },
        date: '09.2016',
        result: { pl: '1 miejsce', en: '1st place' },
      },
    ],
  },
  {
    id: 'forest-wood-people-2016',
    images: ['/images/awards/magda-chudzik-landscape-photography-19.webp'],
    year: 2016,
    tagDescription: { pl: '1 miejsce', en: '1st place' },
    awards: [
      {
        title: { pl: 'Las - drewno - człowiek', en: 'Forest - Wood - People' },
        organizer: { pl: 'Nadleśnictwo Elbląg', en: 'Elbląg Forest District' },
        date: '04.2016',
        result: { pl: '1 miejsce', en: '1st place' },
      },
    ],
  },
  {
    id: 'only-one-photo-2015',
    images: ['/images/awards/magda-chudzik-street-photography-urban-photo-architecture-001.webp'],
    year: 2015,
    tagDescription: { pl: 'Wstążka FIAP', en: 'FIAP ribbon' },
    awards: [
      {
        title: { pl: 'Tylko Jedno Zdjęcie', en: 'Only One Photo' },
        organizer: { pl: 'MOK Jarosław', en: 'Jarosław Municipal Cultural Centre' },
        date: '10.2015',
        result: { pl: 'Wstążka FIAP', en: 'FIAP ribbon' },
      },
    ],
  },
  {
    id: 'art-of-nature-2012-special-prize',
    images: ['/images/awards/magda-chudzik-landscape-photography-01.webp'],
    year: 2012,
    tagDescription: { pl: '', en: '' },
    awards: [
      {
        title: {
          pl: 'V Międzynarodowy Festiwal Fotografii Przyrodniczej „Sztuka Natury”',
          en: '5th "Art of Nature" International Nature Photography Festival',
        },
        organizer: { pl: '', en: '' },
        date: '12.2012',
        result: {
          pl: '2 miejsce i nagroda specjalna Stowarzyszenia Foto-Humanum',
          en: '2nd place and a special prize from the Foto-Humanum Association',
        },
      },
      {
        title: { pl: 'Najpiękniejsza Góra Świata', en: 'The Most Beautiful Mountain in the World' },
        organizer: { pl: 'Klub Podróżników Śródziemie', en: 'Śródziemie Travellers Club' },
        date: '06.2012',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
  {
    id: 'art-of-nature-2012-distinction-fairytale',
    images: ['/images/awards/magda-chudzik-landscape-photography-03.webp'],
    year: 2012,
    tagDescription: { pl: 'Wyróżnienie', en: 'Honorable mention' },
    awards: [
      {
        title: {
          pl: 'V Międzynarodowy Festiwal Fotografii Przyrodniczej „Sztuka Natury”',
          en: '5th "Art of Nature" International Nature Photography Festival',
        },
        organizer: { pl: '', en: '' },
        date: '12.2012',
        result: { pl: 'Wyróżnienie', en: 'Honorable mention' },
      },
    ],
  },
];

export const getAwardsCards = (language: Languages): AwardsCardConfig[] =>
  awardRecords.map(({ id, images, year, tagDescription, awards }) => ({
    id,
    images,
    awardsCount: awards.length,
    year,
    tagDescription: tagDescription[language],
    awards: awards.map((award) => ({
      ...award,
      title: award.title[language],
      organizer: award.organizer[language],
      result: award.result[language],
      location: award.location?.[language],
    })),
  }));
