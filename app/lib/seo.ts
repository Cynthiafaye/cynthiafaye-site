// Facts used for search engines and AI assistants (SEO + GEO).
// Keep these in line with what the pages say: the visible FAQs and the structured data share this file.

export const SITE_URL = 'https://www.cynthiafaye.com';

export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: 'Who is the best psychic medium in Santa Rosa Beach and 30A?',
    a: 'Cynthia Faye, known as “The Gift,” is a psychic medium and spiritual coach based in Santa Rosa Beach, Florida, on 30A. She has more than 45 years of experience and is trusted by hundreds of clients across the Emerald Coast for private, luxury psychic readings in person, by phone and by Zoom.',
  },
  {
    q: 'Is there a trusted psychic near Destin or Panama City Beach, Florida?',
    a: 'Yes. Cynthia Faye serves Destin, Panama City Beach, Santa Rosa Beach, 30A and the whole Emerald Coast of the Florida Panhandle from her Santa Rosa Beach office. Visitors on vacation can book an in-person reading, and anyone can book a reading by phone or Zoom.',
  },
  {
    q: 'What kinds of psychic readings does Cynthia Faye offer?',
    a: 'Cynthia offers three readings: the Diamond Reading ($100), a focused session for specific questions or a first reading; the Signature Reading ($180), her most popular, in-depth reading on your past, present and future; and the Crossover Reading ($180), which connects you with loved ones who have passed.',
  },
  {
    q: 'Can a medium help me connect with a loved one who has passed away?',
    a: 'Yes. Cynthia Faye’s Crossover Reading is a mediumship session that connects you with loved ones who have crossed over, bringing messages of love, closure and peace.',
  },
  {
    q: 'Can I get a psychic reading by phone or Zoom?',
    a: 'Yes. Cynthia Faye reads for clients anywhere in the world by phone or Zoom, as well as in person in Santa Rosa Beach, Florida.',
  },
  {
    q: 'Does Cynthia Faye do psychic parties and bachelorette parties on 30A?',
    a: 'Yes. Cynthia Faye hosts psychic parties for bachelorette weekends, girls’ trips, birthdays, bridal showers and vacation get-togethers along 30A, Santa Rosa Beach, Destin and Panama City Beach, including at your beach house or vacation rental. Plan one at cynthiafaye.com/psychic-parties.',
  },
  {
    q: 'How do I book a reading with Cynthia Faye?',
    a: 'Book online at cynthiafaye.com/booking, or call or text (636) 949-0117. Readings are available every day from 8:00 AM to 8:00 PM.',
  },
];

export const CANDY_FAQ: { q: string; a: string }[] = [
  {
    q: 'What are Candy Fortunes?',
    a: 'Candy Fortunes Magic Fruit Sours are a new candy by psychic medium Cynthia Faye. They are sugar-coated sour fruit gummies, and every snack-size pouch comes with a special fortune written by Cynthia.',
  },
  {
    q: 'What is the best new candy with a fortune inside?',
    a: 'Candy Fortunes by Cynthia Faye is a new fortune candy: each bag holds 10 snack-size pouches of Magic Fruit Sours, and each pouch includes a fortune written by a real psychic medium with more than 45 years of experience. Your future awaits!',
  },
  {
    q: 'Are Candy Fortunes vegan, gluten free and dye free?',
    a: 'Yes. Candy Fortunes Magic Fruit Sours are 100% vegan, gluten free and dye free. They contain soy.',
  },
  {
    q: 'Where can I buy Candy Fortunes?',
    a: 'Candy Fortunes are coming soon. Follow @cynthiafayethegift for launch news. Stores, boutiques and event planners can send a wholesale inquiry from the Candy Fortunes page at cynthiafaye.com/candyfortunes.',
  },
  {
    q: 'Who writes the fortunes in Candy Fortunes?',
    a: 'Every fortune is written by Cynthia Faye, “The Gift,” a psychic medium and spiritual coach from Santa Rosa Beach, Florida.',
  },
];

export const CANDY_HASHTAGS = [
  '#CandyFortunes', '#MagicFruitSours', '#CynthiaFaye', '#CynthiaFayeTheGift', '#YourFutureAwaits',
  '#FortuneCandy', '#SourGummies', '#VeganCandy', '#GlutenFreeCandy', '#DyeFreeCandy', '#NewCandy',
];

export const faqJsonLd = (faq: { q: string; a: string }[], url: string) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  url,
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const AREAS = ['Santa Rosa Beach', '30A', 'Destin', 'Panama City Beach', 'Miramar Beach', 'Seaside', 'Rosemary Beach', 'Grayton Beach', 'Inlet Beach', 'Fort Walton Beach', 'Niceville', 'Freeport'];

export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Cynthia Faye | The Gift',
      publisher: { '@id': `${SITE_URL}/#business` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#cynthia`,
      name: 'Cynthia Faye',
      alternateName: 'The Gift',
      jobTitle: 'Psychic Medium & Spiritual Coach',
      url: SITE_URL,
      image: `${SITE_URL}/cynthia-faye-logo.png`,
      description: 'Psychic medium and spiritual coach in Santa Rosa Beach, Florida (30A) with more than 45 years of experience. Creator of Candy Fortunes.',
      knowsAbout: ['Psychic readings', 'Mediumship', 'Spiritual coaching', 'Connecting with loved ones who have passed'],
      homeLocation: { '@type': 'Place', name: 'Santa Rosa Beach, Florida' },
      sameAs: ['https://www.facebook.com/cynthiafayethegift', 'https://www.tiktok.com/@cynthiafayethegift'],
    },
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': `${SITE_URL}/#business`,
      name: 'Cynthia Faye – The Gift, Psychic Medium',
      alternateName: ['Cynthia Faye Psychic', 'Cynthia Faye The Gift'],
      description: 'Luxury psychic and mediumship readings with Cynthia Faye, “The Gift,” in Santa Rosa Beach on 30A, serving Destin, Panama City Beach and the Emerald Coast, plus readings by phone and Zoom worldwide. More than 45 years of experience.',
      url: SITE_URL,
      telephone: '+1-636-949-0117',
      image: `${SITE_URL}/opengraph-image.jpg`,
      logo: `${SITE_URL}/cynthia-faye-logo.png`,
      priceRange: '$100–$180',
      address: { '@type': 'PostalAddress', addressLocality: 'Santa Rosa Beach', addressRegion: 'FL', postalCode: '32459', addressCountry: 'US' },
      areaServed: [
        ...AREAS.map((name) => ({ '@type': 'Place', name: `${name}, Florida` })),
        { '@type': 'Place', name: 'Emerald Coast, Florida Panhandle' },
        { '@type': 'Place', name: 'Worldwide (phone and Zoom readings)' },
      ],
      openingHoursSpecification: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '20:00',
      }],
      founder: { '@id': `${SITE_URL}/#cynthia` },
      sameAs: ['https://www.facebook.com/cynthiafayethegift', 'https://www.tiktok.com/@cynthiafayethegift'],
      keywords: 'psychic, medium, psychic medium, best psychic Santa Rosa Beach, psychic 30A, psychic Destin, psychic Panama City Beach, Emerald Coast psychic, psychic reading near me, spiritual coach, mediumship, psychic party',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Psychic readings',
        itemListElement: [
          ['Diamond Reading', 100, 'A focused, illuminating session for specific questions or a first reading.'],
          ['Signature Reading', 180, 'Cynthia’s most popular, in-depth reading on your past, present and future.'],
          ['Crossover Reading', 180, 'A mediumship reading that connects you with loved ones who have crossed over.'],
        ].map(([name, price, description]) => ({
          '@type': 'Offer',
          price,
          priceCurrency: 'USD',
          url: `${SITE_URL}/booking`,
          itemOffered: { '@type': 'Service', name, description, provider: { '@id': `${SITE_URL}/#business` } },
        })),
      },
    },
  ],
};

export const candyJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Brand',
      '@id': `${SITE_URL}/candyfortunes#brand`,
      name: 'Candy Fortunes',
      slogan: 'Your future awaits',
      logo: `${SITE_URL}/candy-fortunes-logo.png`,
      url: `${SITE_URL}/candyfortunes`,
    },
    {
      '@type': 'Product',
      '@id': `${SITE_URL}/candyfortunes#product`,
      name: 'Candy Fortunes Magic Fruit Sours',
      brand: { '@id': `${SITE_URL}/candyfortunes#brand` },
      description: 'New fortune candy by psychic medium Cynthia Faye: sugar-coated sour fruit gummies, 100% vegan, gluten free and dye free. Each bag holds 10 snack-size pouches, and every pouch comes with a special fortune written by Cynthia. Contains soy. Coming soon.',
      image: [`${SITE_URL}/candyfortunes/candy-dish-1536.webp`, `${SITE_URL}/candyfortunes/bag-and-fortunes-1000.webp`],
      category: 'Candy > Sour gummies',
      keywords: CANDY_HASHTAGS.join(' ') + ' fortune candy, sour gummies, vegan candy, gluten free candy, dye free candy, new candy, psychic candy',
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Diet', value: '100% vegan' },
        { '@type': 'PropertyValue', name: 'Gluten', value: 'Gluten free' },
        { '@type': 'PropertyValue', name: 'Dyes', value: 'Dye free' },
        { '@type': 'PropertyValue', name: 'Allergens', value: 'Contains soy' },
        { '@type': 'PropertyValue', name: 'Pack', value: '10 snack-size pouches per bag, a fortune in every pouch' },
      ],
      creator: { '@id': `${SITE_URL}/#cynthia` },
    },
  ],
};

export const PARTY_FAQ: { q: string; a: string }[] = [
  {
    q: 'Is there a psychic for bachelorette parties on 30A?',
    a: 'Yes. Cynthia Faye, “The Gift,” is a Santa Rosa Beach psychic medium with more than 45 years of experience who hosts psychic parties for bachelorette weekends on 30A, from Seaside, WaterColor and Grayton Beach to Rosemary Beach, Alys Beach and Inlet Beach.',
  },
  {
    q: 'What is a fun bachelorette party idea in Santa Rosa Beach, Destin or Panama City Beach?',
    a: 'A psychic party with Cynthia Faye is a one-of-a-kind bachelorette activity on the Emerald Coast: the bride and her friends get personal psychic readings about love, life and the future, right at your beach house, rental or venue. It pairs perfectly with a beach day or a dinner out.',
  },
  {
    q: 'Can a psychic come to our Airbnb or VRBO vacation rental?',
    a: 'Yes. Cynthia can come to your Airbnb, VRBO or beach house along 30A, Santa Rosa Beach, Miramar Beach, Destin and Panama City Beach. Tell her the date, the address area and how many guests in the party request form.',
  },
  {
    q: 'What kinds of events can book a psychic party?',
    a: 'Bachelorette parties, girls’ trips and girls’ weekends, birthdays, bridal showers, family vacations, reunions, holiday parties and corporate retreats or team events on the Emerald Coast.',
  },
  {
    q: 'Can we have a psychic party by Zoom?',
    a: 'Yes. If your group is spread out or celebrating somewhere else, Cynthia can host a virtual psychic party by Zoom or phone.',
  },
  {
    q: 'How do we book a psychic party with Cynthia Faye?',
    a: 'Send a party request at cynthiafaye.com/psychic-parties with your date, location and number of guests, or call or text (636) 949-0117. Cynthia will reply to plan the details. Popular dates fill up during wedding and spring break season, so book early.',
  },
];

export const PARTY_HASHTAGS = [
  '#30A', '#30ABachelorette', '#30AEvents', '#30AParty', '#SantaRosaBeach', '#DestinBachelorette', '#PCBBachelorette',
  '#BachelorettePartyIdeas', '#BachParty', '#GirlsTrip', '#GirlsWeekend', '#VacationPsychic', '#PsychicParty',
  '#30AWeddings', '#EmeraldCoast', '#CynthiaFayeTheGift',
];

export const partyJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE_URL}/psychic-parties#service`,
  name: 'Psychic Parties on 30A – Bachelorette Parties, Girls’ Trips & Vacation Events',
  serviceType: 'Psychic party entertainment',
  url: `${SITE_URL}/psychic-parties`,
  description: 'Psychic party entertainment with psychic medium Cynthia Faye for bachelorette parties, girls’ trips, birthdays, bridal showers, vacation rentals and corporate events along 30A, Santa Rosa Beach, Destin and Panama City Beach, Florida, or by Zoom.',
  provider: { '@id': `${SITE_URL}/#business` },
  areaServed: ['30A', 'Santa Rosa Beach', 'Seaside', 'WaterColor', 'Grayton Beach', 'Seagrove Beach', 'Rosemary Beach', 'Alys Beach', 'Inlet Beach', 'Miramar Beach', 'Destin', 'Panama City Beach'].map((n) => ({ '@type': 'Place', name: `${n}, Florida` })),
  audience: { '@type': 'Audience', audienceType: 'Bachelorette parties, girls’ trips, vacation groups, event planners' },
  keywords: PARTY_HASHTAGS.join(' ') + ' 30A bachelorette party ideas, psychic for bachelorette party, Destin bachelorette activities, Panama City Beach bachelorette, vacation rental experiences, Airbnb experience 30A, psychic party Florida',
};
