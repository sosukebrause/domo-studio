import {
  ArtisanPartner,
  ExpertDestination,
  MultiDayJourney,
  ServiceOffering,
} from '../types';

export const IMAGES = {
  heroRyokan: '/src/assets/images/hero_japan_onsen_ryokan_1795330020065.jpg',
  alpineHakuba: '/src/assets/images/experience_alpine_hakuba_1795330020274.jpg',
  oitaBuddha: '/src/assets/images/experience_oita_stone_buddha_1795330020118.jpg',
  nambuIronware: '/src/assets/images/artisan_nambu_ironware_1795330020053.jpg',
  tokyoJimbocho: '/src/assets/images/blog_tokyo_jimbocho_1795330020351.jpg',
} as const;

export const CONTACT_INFO = {
  email: 'info@domocommunications.com',
  phone: '+1 310-488-2799',
  phoneHref: 'tel:+13104882799',
  responsePledge: 'We respond to every inquiry within two business days.',
  offices: [
    {
      city: 'Tokyo',
      role: 'Field Operations, Itinerary Research & Artisan Liaison',
      description:
        'Ground coordination across Honshu and Kyushu, direct introductions to master craftspeople, and on-call local hosting.',
    },
    {
      city: 'Los Angeles',
      role: 'Client Advisory, U.S. Cultural Partnerships & Education Abroad',
      description:
        'North American trip planning consultations, university study-tour production, and international brand storytelling.',
    },
  ],
};

export const EXPERT_DESTINATIONS: ExpertDestination[] = [
  {
    id: 'tokyo',
    name: 'Tokyo',
    japaneseName: '東京',
    prefecture: 'Tokyo Metropolis',
    regionLabel: 'Kanto',
    placesQuery: 'Tokyo, Japan',
    specialty: 'Literary Quarters, Artisan Studios & Backstreet Gastronomy',
    summary:
      'Beyond the neon crossroads lies a quieter capital of second-hand bookshops in Jimbocho, neighborhood ramen counters with decades of lineage, Kodo incense salons, and family-run craft workshops.',
    bestSeasons: 'Year-round · Peak in Spring & Late Autumn',
    signatureExperiences: [
      'Guided antiquarian walks through Jimbocho and Yanaka',
      'Private Kodo incense listening sessions and calligraphy salons',
      'Market-to-table tastings with local chefs',
    ],
    recommendedJourneyId: 'tokyo-kusatsu-posttowns',
  },
  {
    id: 'kusatsu',
    name: 'Kusatsu',
    japaneseName: '草津温泉',
    prefecture: 'Gunma Prefecture',
    regionLabel: 'Joshinetsu Highlands',
    placesQuery: 'Kusatsu Onsen, Gunma, Japan',
    specialty: 'Volcanic Mineral Springs & Traditional Ryokan Culture',
    summary:
      'Famed across Japan for its abundant, sulfur-rich volcanic waters and timber Yubatake field, Kusatsu rewards unhurried travelers who pair morning mountain walks with historic wooden bathhouses.',
    bestSeasons: 'Autumn Foliage & Winter Snow Soaks',
    signatureExperiences: [
      'Private ryokan bath architecture and yumomi water-cooling traditions',
      'Sainokawara gorge thermal river walks',
      'Highland cycling toward volcanic passes',
    ],
    recommendedJourneyId: 'tokyo-kusatsu-posttowns',
  },
  {
    id: 'hakuba',
    name: 'Hakuba',
    japaneseName: '白馬村',
    prefecture: 'Nagano Prefecture',
    regionLabel: 'Northern Japanese Alps',
    placesQuery: 'Hakuba, Nagano, Japan',
    specialty: 'Deep Alpine Powder, Backcountry Touring & Summer Ridges',
    summary:
      'Anchored beneath the dramatic 3,000-meter peaks of the Northern Alps, Hakuba blends world-class winter powder skiing with tranquil mountain lodges, soba-making farmhouses, and green-season ridge trails.',
    bestSeasons: 'Jan–Mar (Powder) · Jul–Oct (Alpine Cycling & Hiking)',
    signatureExperiences: [
      'Guided off-piste and valley skiing across Hakuba resorts',
      'Green-season gravel and road cycling through alpine valleys',
      'Post-ski cedar onsen retreats and Shinshu soba dining',
    ],
    recommendedJourneyId: 'alps-hakuba-shigakogen',
  },
  {
    id: 'shiga-kogen',
    name: 'Shiga Kogen',
    japaneseName: '志賀高原',
    prefecture: 'Nagano Prefecture',
    regionLabel: 'Joshinetsu Kogen National Park',
    placesQuery: 'Shiga Kogen, Yamanouchi, Nagano, Japan',
    specialty: 'High-Altitude Snow, Forest Therapy & Quiet Hot Spring Valleys',
    summary:
      'As a UNESCO Biosphere Reserve at elevations above 1,500 meters, Shiga Kogen preserves vast primeval birch and conifer forests, interconnected ski slopes, and serene valley hot springs near Yamanouchi.',
    bestSeasons: 'Dec–Apr (Skiing) · May–Oct (Forest Therapy)',
    signatureExperiences: [
      'Guided shinrin-yoku forest therapy trails around alpine lakes',
      'Inter-valley ski safaris across 18 linked mountain areas',
      'Quiet stays in classic timber ski inns and nearby historic spas',
    ],
    recommendedJourneyId: 'alps-hakuba-shigakogen',
  },
  {
    id: 'beppu',
    name: 'Beppu',
    japaneseName: '別府',
    prefecture: 'Oita Prefecture',
    regionLabel: 'Eastern Kyushu',
    placesQuery: 'Beppu, Oita, Japan',
    specialty: 'Thermal Wonderland, Bungo Straits Seafood & Stone Reliefs',
    summary:
      'Set where the Bungo Straits meet steaming volcanic foothills, Beppu is Japan’s undisputed hot spring capital—famous equally for its eight mineral bath districts, extraordinary coastal seafood, and proximity to Oita’s 1,000-year-old stone Buddhas.',
    bestSeasons: 'Oct–May · Mild Coastal Winters',
    signatureExperiences: [
      'Neighborhood bathhouse hopping across Kannawa and Myoban',
      'Bungo Channel seasonal seafood feasts and steam-cooked kaiseki',
      'Private excursions to the Usuki & Bungo Ono magaibutsu stone reliefs',
    ],
    recommendedJourneyId: 'kyushu-beppu-stone-reliefs',
  },
  {
    id: 'aizu-fukushima',
    name: 'Aizu Fukushima',
    japaneseName: '会津若松',
    prefecture: 'Fukushima Prefecture',
    regionLabel: 'Tohoku Borderlands',
    placesQuery: 'Aizuwakamatsu, Fukushima, Japan',
    specialty: 'Samurai Heritage, Lacquerware Artisans & Secluded Onsen',
    summary:
      'Surrounded by misty mountain passes in western Fukushima, the former castle domain of Aizu preserves deep samurai traditions, century-old sake breweries, Aizu-nuri lacquerware studios, and quiet riverside hot springs.',
    bestSeasons: 'Spring Cherry Blossoms · Autumn Maples · Deep Winter',
    signatureExperiences: [
      'Visits with Aizu lacquerware and traditional candle craftspeople',
      'Sake cellar tastings in historic Edo-period storehouses',
      'Secluded snowy onsen stays in Higashiyama and Ashinomaki',
    ],
    recommendedJourneyId: 'aizu-fukushima-heritage',
  },
];

export const EXPERIENCE_SERVICES: ServiceOffering[] = [
  {
    index: '01',
    title: 'Custom Tours & Excursions',
    subtitle: 'Tailored around curiosity rather than checklists',
    description:
      'Every itinerary begins with a conversation about pace, seasonal rhythm, and personal interests. Whether navigating Tokyo’s backstreet antiquarian quarters or charting rural valleys in Kyushu and Tohoku, we design private journeys built around meaningful encounters rather than crowded bus routes.',
    details: [
      'Private bilingual guidance and regional rail or vehicle logistics',
      'Curated ryokan, heritage machiya, and boutique lodging selection',
      'Flexible pacing with unhurried time for photography and conversation',
    ],
    featuredIn: 'Tokyo, Aizu Fukushima, Beppu & Oita',
  },
  {
    index: '02',
    title: 'Hidden Hot Spring Sojourns',
    subtitle: 'Historic mineral waters beyond the tourist circuit',
    description:
      'Japan’s onsen culture is as varied as its volcanic geology. Drawing on decades of firsthand exploration—from steaming sulfur springs in Kusatsu and the thermal bay of Beppu to secluded mountain inns in Nagano and Fukushima—we match each traveler with authentic waters and hospitable hosts.',
    details: [
      'Access to classic wooden bathhouses and family-run mountain inns',
      'Guidance on spring mineral profiles, etiquette, and private kashikiri baths',
      'Multi-onsen circuits connecting Kusatsu, Bessho, and Kyushu thermal towns',
    ],
    featuredIn: 'Kusatsu, Beppu, Shiga Kogen, Aizu Fukushima',
  },
  {
    index: '03',
    title: 'Skiing & Bicycling Expeditions',
    subtitle: 'Active immersion across Japan’s alpine corridors',
    description:
      'In winter, we lead riders into the deep powder bowls and quiet tree runs of Hakuba and high-altitude Shiga Kogen. From spring through autumn, we pivot to scenic road and gravel cycling along river valleys, historic Edo post-towns, and terraced rural hillsides.',
    details: [
      'Guided powder and inter-resort ski logistics in Nagano and Tohoku',
      'Support-vehicle cycling routes with luggage forwarding between inns',
      'Seamless pairing of active mountain days with restorative evening soaks',
    ],
    featuredIn: 'Hakuba, Shiga Kogen, Nagano Highlands',
  },
  {
    index: '04',
    title: 'Forest Therapy Walking',
    subtitle: 'Shinrin-yoku among ancient cedar and beech groves',
    description:
      'Developed in Japan as a restorative practice rooted in mountain reverence, forest therapy invites you to slow down and engage every sense. We guide unhurried walks beneath towering cedars in the Joshinetsu highlands, rural Tamba, and mossy Kyushu bamboo vales.',
    details: [
      'Quiet half-day and full-day walks on low-impact forest paths',
      'Seasonal botanical observation and mindful breathwork breaks',
      'Open-air tea service prepared with local mountain spring water',
    ],
    featuredIn: 'Shiga Kogen, Kusatsu, Bungo Ono',
  },
  {
    index: '05',
    title: 'Pilgrim Trail Treks',
    subtitle: 'Footpaths shaped by centuries of devotion and trade',
    description:
      'Walk historic stone-paved highways once traveled by monks, merchants, and samurai. From the Edo-era Nakasendo and Unnojuku post-towns of Nagano to ancient mountain temple routes and Kunisaki stone Buddha paths in Oita, every step carries living history.',
    details: [
      'Curated multi-day point-to-point walking stages with bag transfers',
      'Historical briefings on Kamakura and Edo-period spiritual sites',
      'Overnight hospitality in historic wayfarer inns',
    ],
    featuredIn: 'Nagano Post-Towns, Oita Kunisaki Peninsula',
  },
  {
    index: '06',
    title: 'Foraging & Cooking with Local Chefs',
    subtitle: 'Seasonal mountain sansai and coastal craft cuisine',
    description:
      'Japanese regional cuisine begins in the soil and tide. Join local chefs and rural collectives to forage spring mountain vegetables, explore dawn fish markets along the Bungo Straits in Beppu, and cook seasonal dishes in intimate farmhouse and studio kitchens.',
    details: [
      'Guided visits to regional fish markets and organic farming collectives',
      'Hands-on soba milling, dashi preparation, and seasonal fermentation',
      'Chef-hosted dinners celebrating regional sake and ceramic tableware',
    ],
    featuredIn: 'Beppu, Usuki, Nagano, Tokyo',
  },
  {
    index: '07',
    title: 'Tranquility & Slow Travel Visits',
    subtitle: 'Extended stays with artisans, historians, and quiet towns',
    description:
      'At the heart of Domo Communications is the belief that travel is richest when you linger. We arrange unhurried studio visits with Nambu Tekki ironworkers, kimono dyers, thatched-roof builders, and quiet castle-town communities where genuine relationships take root.',
    details: [
      'Private introductions to multi-generational artisan studios',
      'Small-group cultural dialogues with dedicated bilingual interpretation',
      'Deliberate low-transit itineraries prioritizing depth over distance',
    ],
    featuredIn: 'All Six Expert Regions & Partner Studios',
  },
];

export const MULTI_DAY_JOURNEYS: MultiDayJourney[] = [
  {
    id: 'tokyo-kusatsu-posttowns',
    title: 'Capital Contrasts & Volcanic Springs',
    duration: '6 Days / 5 Nights',
    daysCount: 6,
    regions: ['Tokyo', 'Kusatsu'],
    pace: 'Unhurried · Cultural & Thermal',
    season: 'Autumn, Winter & Spring',
    image: IMAGES.tokyoJimbocho,
    imageAlt: 'Historic twilight street and bookshop in Tokyo',
    excerpt:
      'Begin in Tokyo’s quiet literary neighborhoods and Kodo incense rooms before ascending into the steaming volcanic highlands of Kusatsu and Edo-era post towns.',
    highlights: [
      'Private antiquarian book & craft walk through Tokyo’s Jimbocho district',
      'Bilingual Kodo incense listening workshop in a traditional tatami salon',
      'Two nights in a historic cedar ryokan overlooking Kusatsu’s mineral valleys',
      'Day excursion to preserved Edo silkworm architecture in Unnojuku',
    ],
    inclusions: [
      '5 nights curated boutique hotel & traditional ryokan accommodation',
      'Express rail & private highland transfers',
      'Daily breakfast & 3 multi-course kaiseki dinners',
      'Domo cultural host & private workshop fees',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Quiet Tokyo Orientation',
        location: 'Tokyo',
        summary:
          'Private airport greeting and settling into an intimate neighborhood hotel away from tourist hubs, followed by a relaxed evening izakaya supper.',
      },
      {
        day: 2,
        title: 'Jimbocho Booksellers & The Way of Incense',
        location: 'Tokyo',
        summary:
          'Morning exploration of Jimbocho’s historic print shops and paper ateliers, paired with an afternoon Kodo incense listening session.',
      },
      {
        day: 3,
        title: 'Ascent to the Volcanic Highlands',
        location: 'Kusatsu Onsen',
        summary:
          'Scenic mountain rail journey into Gunma Prefecture. Check into a timber ryokan and experience Kusatsu’s famous high-mineral baths before dinner.',
      },
      {
        day: 4,
        title: 'Forest Walks & Bathhouse Architecture',
        location: 'Kusatsu Onsen',
        summary:
          'Morning walk through Sainokawara thermal gorge, artisan sweet tasting, and private afternoon soak in cedar open-air rotenburo.',
      },
      {
        day: 5,
        title: 'Edo Post-Town Solace',
        location: 'Unnojuku & Highlands',
        summary:
          'Cross the scenic highland pass to walk the quiet preserved streetscape of Unnojuku, returning to Tokyo by Shinkansen in the late afternoon.',
      },
      {
        day: 6,
        title: 'Morning Craft & Departure',
        location: 'Tokyo',
        summary:
          'Final curated gallery or market visit before seamless airport transfer.',
      },
    ],
  },
  {
    id: 'alps-hakuba-shigakogen',
    title: 'Japanese Alps Powder & Biosphere Stillness',
    duration: '7 Days / 6 Nights',
    daysCount: 7,
    regions: ['Hakuba', 'Shiga Kogen'],
    pace: 'Active · Alpine & Forest',
    season: 'Jan–Mar (Ski) or Jul–Oct (Cycling & Forest Therapy)',
    image: IMAGES.alpineHakuba,
    imageAlt: 'Sunlit birch forest and powder snow in the Japanese Alps near Hakuba',
    excerpt:
      'Traverse Nagano’s premier alpine corridors—combining guided skiing or green-season cycling in Hakuba with forest therapy and high-altitude trails in Shiga Kogen.',
    highlights: [
      '3 days of guided terrain in Hakuba Valley tailored to winter ski or summer ride',
      'Forest therapy walk beneath primeval birch groves in Shiga Kogen UNESCO reserve',
      'Hands-on Shinshu buckwheat soba workshop with a mountain innkeeper',
      'Restorative evening soaks in historic Yamanouchi hot spring villages',
    ],
    inclusions: [
      '6 nights mountain lodge & family-owned onsen inn stays',
      'Certified bilingual mountain or cycling guide',
      'Luggage forwarding between Hakuba and Shiga Kogen',
      'Daily breakfast & regional mountain dinners',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Into the Northern Alps',
        location: 'Hakuba',
        summary:
          'Shinkansen to Nagano and private valley transfer to Hakuba. Gear fitting, orientation, and wood-fired alpine dinner.',
      },
      {
        day: 2,
        title: 'High Ridges & Birch Glades',
        location: 'Hakuba',
        summary:
          'Full day exploring Hakuba’s powder bowls (winter) or scenic mountain passes (summer/autumn) with local mountain guide.',
      },
      {
        day: 3,
        title: 'Valley Craft & Soba Traditions',
        location: 'Hakuba',
        summary:
          'Morning excursion followed by an afternoon soba-making session in a preserved farmhouse and evening onsen soak.',
      },
      {
        day: 4,
        title: 'Crossing to the Shiga Kogen Reserve',
        location: 'Shiga Kogen',
        summary:
          'Transfer east into Joshinetsu Kogen National Park. Afternoon introductory trail walk around snow-rimmed or emerald alpine ponds.',
      },
      {
        day: 5,
        title: 'Inter-Valley Expedition',
        location: 'Shiga Kogen',
        summary:
          'Full day linking Shiga Kogen’s quiet high-elevation runs or guided shinrin-yoku forest therapy paths.',
      },
      {
        day: 6,
        title: 'Historic Valley Hot Springs',
        location: 'Yamanouchi / Bessho Foothills',
        summary:
          'Descend to a centuries-old hot spring village for slow walking, temple visits, and a farewell kaiseki feast.',
      },
      {
        day: 7,
        title: 'Return to Tokyo',
        location: 'Nagano to Tokyo',
        summary:
          'Morning stroll and bullet train return to Tokyo Station.',
      },
    ],
  },
  {
    id: 'kyushu-beppu-stone-reliefs',
    title: 'Kyushu Thermal Coast & Ancient Stone Buddhas',
    duration: '6 Days / 5 Nights',
    daysCount: 6,
    regions: ['Beppu'],
    pace: 'Contemplative · Heritage & Culinary',
    season: 'Year-Round (Ideal Oct–May)',
    image: IMAGES.oitaBuddha,
    imageAlt: 'Ancient moss-covered Buddhist stone reliefs carved into volcanic rock in Oita',
    excerpt:
      'Discover eastern Kyushu’s extraordinary union of volcanic hot springs, Bungo Straits seafood gastronomy, and thousand-year-old Buddhist carvings etched into forested cliffs.',
    highlights: [
      'Guided circuit of Beppu’s classic local bathhouses and steam-cooking traditions',
      'Bungo Channel seafood tasting featuring rare coastal catches with local chefs',
      'Private heritage tour of the National Treasure stone Buddhas in Usuki',
      'Quiet pilgrimage to the hidden Miyasako, Sugao, and Kumano magaibutsu reliefs',
    ],
    inclusions: [
      '5 nights coastal thermal ryokan & boutique heritage stays',
      'Private driver-guide throughout Oita and Bungo Ono',
      'All regional culinary tastings and heritage site access',
      'Curated reading dossier on Heian & Kamakura stone carving',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival on Beppu Bay',
        location: 'Beppu',
        summary:
          'Fly or rail into Oita and settle into a tranquil ryokan above Beppu Bay. Evening walk through Kannawa’s steaming stone lanes.',
      },
      {
        day: 2,
        title: 'Thermal Culture & Bungo Seafood',
        location: 'Beppu',
        summary:
          'Morning mineral bath exploration and bamboo-craft studio visit, followed by an unforgettable Bungo Straits seafood dinner.',
      },
      {
        day: 3,
        title: 'Castle Town & National Treasures of Usuki',
        location: 'Usuki',
        summary:
          'Day journey south to Meiji-era merchant lanes, Usuki’s organic farming heritage, and the moss-framed cedar groves housing the Usuki Stone Buddhas.',
      },
      {
        day: 4,
        title: 'The Hidden Reliefs of Bungo Ono',
        location: 'Bungo Ono',
        summary:
          'Explore the infrequently visited Miyasako and Sugao reliefs near Harajiri Falls—peaceful, uncrowded encounters with 800-year-old art.',
      },
      {
        day: 5,
        title: 'Kunisaki Peninsula & Kumano Magaibutsu',
        location: 'Kunisaki Peninsula',
        summary:
          'Climb ancient stone steps through cedar forest to the monumental cliff-carved Fudo Myo-oo and return for a final bayfront soak.',
      },
      {
        day: 6,
        title: 'Morning Baths & Departure',
        location: 'Beppu / Oita',
        summary:
          'Final seaside breakfast and transfer to Oita Airport or Shinkansen connection.',
      },
    ],
  },
  {
    id: 'aizu-fukushima-heritage',
    title: 'Samurai Artisans & Mountain Springs of Aizu',
    duration: '5 Days / 4 Nights',
    daysCount: 5,
    regions: ['Aizu Fukushima'],
    pace: 'Intimate · Craft & Slow Living',
    season: 'Spring, Autumn & Snowy Winter',
    image: IMAGES.heroRyokan,
    imageAlt: 'Traditional wooden ryokan veranda overlooking misty mountains and hot springs',
    excerpt:
      'Step off the main rail corridor into western Fukushima’s mountain basin—meeting lacquerware and sake artisans while lodging beside secluded river gorges.',
    highlights: [
      'Private studio visits with Aizu-nuri lacquerware and painted-candle masters',
      'Curated tasting inside a 19th-century kura storehouse sake brewery',
      'Snowy or maple-framed riverside hot spring lodging in Higashiyama Onsen',
      'Walking tour of historic merchant streets and thatched-roof post village Ouchi-juku',
    ],
    inclusions: [
      '4 nights riverside ryokan & heritage lodging',
      'Private bilingual artisan liaison and regional transport',
      'Studio demonstrations and brewery tastings',
      'Daily breakfast & Aizu seasonal mountain cuisine',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Gateway to the Aizu Basin',
        location: 'Aizu-Wakamatsu',
        summary:
          'Bullet train north to Koriyama and scenic rail into Aizu. Afternoon stroll along Nanokamachi’s historic merchant quarters.',
      },
      {
        day: 2,
        title: 'Lacquerware & Storehouse Sake Craft',
        location: 'Aizu-Wakamatsu',
        summary:
          'Spend the morning in intimate conversation with local Aizu-nuri artisans, followed by a private cellar tour and tasting with master brewers.',
      },
      {
        day: 3,
        title: 'Thatched Roofs of Ouchi-juku',
        location: 'Minami-Aizu',
        summary:
          'Journey south to the Edo-period thatched post town of Ouchi-juku, savoring hearth-cooked mountain fare before retreating to Higashiyama Onsen.',
      },
      {
        day: 4,
        title: 'Gorge Walks & Quiet Sojourn',
        location: 'Higashiyama & Ashinomaki',
        summary:
          'Unhurried forest walk along the rushing mountain river, afternoon tea in a traditional wooden lounge, and twilight mineral bath.',
      },
      {
        day: 5,
        title: 'Farewell & Return South',
        location: 'Aizu to Tokyo',
        summary:
          'Leisurely morning soak and comfortable rail return to Tokyo.',
      },
    ],
  },
];

export const ARTISAN_SPOTLIGHTS: ArtisanPartner[] = [
  {
    name: 'Morihisa Suzuki Studio',
    category: 'Nambu Tekki Cast Ironware',
    location: 'Morioka, Iwate',
    description:
      'A renowned fifteen-generation family studio producing hand-cast iron tea kettles since the earliest Edo period, where demand is such that commissions are scheduled years in advance.',
  },
  {
    name: 'Yamakatsu (Nakamura Shoten)',
    category: 'Bokashizome & Kuromontsuki Kimono Dyeing',
    location: 'Nagoya, Aichi',
    description:
      'Dedicated masters of labor-intensive, hand-crafted silk kimono dyeing and traditional black-and-white crested kuromontsuki fabrics.',
  },
  {
    name: 'Oigen Foundry',
    category: 'Traditional Iron Cookware',
    location: 'Oshu, Iwate',
    description:
      'Leading Nambu Tekki cookware makers preserving centuries-old ironworking heritage and advocating globally for authentic Japanese craft trademarks.',
  },
  {
    name: 'Tatami Kobo Noguchi',
    category: 'Contemporary Igusa Rush & Tatami-Beri',
    location: 'Japan',
    description:
      'Artisanal tatami makers blending naturally woven igusa rush with bespoke jacquard border fabrics tailored to modern interiors.',
  },
];

export const CLIENTS_AND_FRIENDS = [
  { name: 'M-Cross International', sector: 'Marketing & Cross-Border Strategy' },
  { name: 'IDOM, Inc.', sector: 'Mobility & Enterprise Communications' },
  { name: 'Rottar', sector: 'Creative Product Partner' },
  { name: 'Videri Chocolate Factory', sector: 'Artisan Food & Craft' },
  { name: 'Eco-Drive Sales and Leasing', sector: 'Automotive Services' },
  { name: 'Oigen Foundry', sector: 'Nambu Tekki Ironware Heritage' },
  { name: 'Nakamura Shoten (Yamakatsu)', sector: 'Hand-Dyed Kimono & Textiles' },
  { name: 'Kasai Restaurant Summit', sector: 'Culinary Education' },
  { name: 'Sanyo HC', sector: 'Processed Denim & Textile Craft' },
];

export const EDUCATION_ABROAD_FIELDS = [
  'CGI & Digital Animation',
  'TV & Movie Production',
  'Contemporary & Studio Dance',
  'Culinary Arts & Hospitality',
];
