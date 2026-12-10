export type PageId = 'home' | 'packages' | 'flights-hotels' | 'visa-passport';

export interface TourPackage {
  id: string;
  title: string;
  customiserName: string;
  category: 'family' | 'enthusiast';
  badgeText: string;
  badgeTone: 'gold' | 'plum';
  duration: string;
  route: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  startingPrice?: string;
}

export interface VisaChecklistItem {
  id: string;
  label: string;
  processingTime: string;
  assistanceLabel: string;
  details: string;
}

export const WHATSAPP_NUMBER = '918301814424';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const BRAND_ASSETS = {
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrASgm7F6bMRkLkdHpy67t9YEjA7A5KC6m2JdWiZ4Kn9hE9kDhYfiVtRKcJXJU1ynmX0JJ7oYiMaFvYZVHzqKORvWqzevT06ABi9Fq9iQaZJnRjn3UCQ3oku1en1Vk5z_h1xJlUNZmA7Mul3aMX1py0LY-uPMXXBYLS8wkxpR49yw6YTIodbanHp3z31rgPQTgz-RHCrLjpBinTrOr561I5orTuYZyrzbV3sivnKOu3DdzX6IZSSyQCd1w',
  heroAmalfiUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrCHeDYAz-b3zbyhfdEG2zMbyDFZDWt_vxPpOXKIF35ZjBz5z9VqE-KzMtulDEQLYq7pGSBHd7mdaHxyaghFiVPy6E-HKciZ8CMPV7IQsHbVq6oAQDjji_AvEKm8xxxnw272CV_vriyaabOJ4jXdB1B3lM_sGjrhHzTBre84qx8Xi4vKr239CYH1MTYI3sAbHV5kTg5-Z5b7Rn-8x__CNU3SizTetyMbFAzCmkOM2X6aLCbzPGMlQYOL6P9CFQ',
};

export const SIGNATURE_PACKAGES: TourPackage[] = [
  {
    id: 'sig-swiss',
    title: 'Swiss Alps Family Rail',
    customiserName: 'Swiss Alps Family Rail (7N / 8D)',
    category: 'family',
    badgeText: 'Family Favorite',
    badgeTone: 'gold',
    duration: '8 Days / 7 Nights',
    route: 'Zurich · Lucerne · Zermatt',
    description:
      'First-class Swiss Travel Pass, glacier cable cars, and lakeside family chalets with breakfast included.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCSqVucpPTSE0_FVgj2C8hRUMtUAxi8lXsa_OMQLYsoRRNf2aERSVepbR92A3R7A5ok6askbQ2ab2vnQ-xw-p3gBt5IvC_pRpRX2S6s4sWPZmZTZuTuPCsA18HwD8UUJo-sW5Sq-RrLJ1DSezyPjBgEa0n3WYWgfu_nLPj33CZD72zpEdrsSvT_E13x-6DRDeXQLfQBR257QKeAH0kan5_VKe80E7MARriZzVt6G4fX3jrCY8X4kQ4',
    imageAlt: 'Scenic mountain train in the Swiss Alps',
  },
  {
    id: 'sig-japan',
    title: 'Japan Heritage & Rail',
    customiserName: 'Japan Heritage & Rail (9N / 10D)',
    category: 'enthusiast',
    badgeText: 'Travel Enthusiast',
    badgeTone: 'plum',
    duration: '10 Days / 9 Nights',
    route: 'Tokyo · Kyoto · Hakone',
    description:
      'Shinkansen green car passes, private tea ceremony in Gion, and ryokan stay near Mount Fuji.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA5jOd34XZfB7h7zH2-WwLAuj1nYlvRa96xto1xdm5I_daRBT0IsYvhalnXn9QxHF4Txa3zUwMCrTDaoTtHY0d7oOSnpH7uT27GDVKJIXa7cW_mpZaHXTDIx1r9pRO9-bDSHIz1l6oD8OhFYcCIxR_MT5uimYqitr9xl_xZf06hAK0dOjrkazS7dXb8rAXMTeRchxgcDhqin_yue0ldimrCG7fbVdlTKsybDn4-KX7dj435Cv8pPsXvSFNl',
    imageAlt: 'Lantern-lit wooden street in Kyoto',
  },
  {
    id: 'sig-bali',
    title: 'Bali Private Villa Escape',
    customiserName: 'Bali Private Villa Escape (5N / 6D)',
    category: 'family',
    badgeText: 'Multi-Gen Retreat',
    badgeTone: 'gold',
    duration: '6 Days / 5 Nights',
    route: 'Ubud · Nusa Dua',
    description:
      'Two-bedroom pool villas, dedicated chauffeur, gentle rice-terrace walks, and kid-safe coastal clubs.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBAgg-5lgSFso3kOHRTW9V32b_aB3Wm411ppB4pnr8ykyEhgU5CQjjX5qmJYMyh0brbZ74YbaR2Mv38Gdy4iu9lM39haHD_Jc4NvzR_DbiwhFKCsiy_1fz9mQ5FGgppgYPFjsImfjmkdczePnLX6mpiRYyq4B6LEKO36Hces1M-ep1NJj770uzkyWwRM1G0m0xO82JsjWwyLnsKRNwa34ipd6tX-4wJtZzQ6b1jKXNdGcoZzDMq3jc',
    imageAlt: 'Tropical family resort villa pool in Bali',
  },
];

export const ALL_TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'kerala',
    title: 'Kerala Backwaters',
    customiserName: 'Kerala (5N / 6D)',
    category: 'family',
    badgeText: 'Family Favorite',
    badgeTone: 'gold',
    duration: '5 Nights / 6 Days',
    route: 'Munnar · Alleppey · Kochi',
    description:
      'Private houseboat cruise, misty Munnar tea estates, and kid-friendly wildlife sanctuary visits.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD3WBhl7VJz6525Ekk89bYFsibyFCUrvpuJeSoL-BP6OGONvNOOb5OxWB64fN_l9--4OviRy7J_DhMmqUmmGNgp6UyvBbRZH5opEhljqUai3k-g9LB0eIcvm0agKhlqYKFI-eQqxIi0298D8eEzOnjzAAVLLgw2EhN_T7fgARY56uCmj60lRDOY0De0hY-zRPCWI7nkTLBAt7ReMlEYxoLOhr90HAZQ9FF4lEPeeVNwPyTa_Q',
    imageAlt: 'Kerala backwaters wooden houseboat',
    startingPrice: '5N / 6D · Custom',
  },
  {
    id: 'rajasthan',
    title: 'Rajasthan Palaces',
    customiserName: 'Rajasthan (6N / 7D)',
    category: 'family',
    badgeText: 'Royal Heritage',
    badgeTone: 'gold',
    duration: '6 Nights / 7 Days',
    route: 'Jaipur · Jodhpur · Udaipur',
    description:
      'Heritage haveli stays, Amber Fort private tour, Lake Pichola boat ride, and desert folk dinner.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBwbu4bbggVRIZnJxj-vEl6F8YSJxuYnWZPSc94NWhHMrLvzKeJL8Trut-6Z0ZdUZLtxQ9MuSsMG1iREM5y7m0Wgi17fbpvt74YxvpTfL_NsMFeKUFY1HW8GBWtt8gp-omN5vLgasGZ_4w3VZ7PyzgKAczeB5kok0UGXvM3d9U9R2821ycL3tmJJUR2w3HYo3ZZ0lAWsH_P9ZDWfupl8cI3tLS-r5RP323bH3Y3gnZ83cy_92B3jg',
    imageAlt: 'Rajasthan heritage palace overlooking lake',
    startingPrice: '6N / 7D · Custom',
  },
  {
    id: 'europe',
    title: 'Grand Europe',
    customiserName: 'Europe (10N / 11D)',
    category: 'family',
    badgeText: 'Schengen Ready',
    badgeTone: 'gold',
    duration: '10 Nights / 11 Days',
    route: 'Paris · Swiss · Italy',
    description:
      'High-speed rail across Paris, Lucerne, Venice & Rome with family suites and Schengen visa filing.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCSqVucpPTSE0_FVgj2C8hRUMtUAxi8lXsa_OMQLYsoRRNf2aERSVepbR92A3R7A5ok6askbQ2ab2vnQ-xw-p3gBt5IvC_pRpRX2S6s4sWPZmZTZuTuPCsA18HwD8UUJo-sW5Sq-RrLJ1DSezyPjBgEa0n3WYWgfu_nLPj33CZD72zpEdrsSvT_E13x-6DRDeXQLfQBR257QKeAH0kan5_VKe80E7MARriZzVt6G4fX3jrCY8X4kQ4',
    imageAlt: 'Scenic European alpine train',
    startingPrice: '10N / 11D · Custom',
  },
  {
    id: 'egypt',
    title: 'Egypt & Nile Cruise',
    customiserName: 'Egypt (7N / 8D)',
    category: 'enthusiast',
    badgeText: 'Travel Enthusiast',
    badgeTone: 'plum',
    duration: '7 Nights / 8 Days',
    route: 'Cairo · Luxor · Aswan',
    description:
      'Giza Pyramids with Egyptologist guide, 4-night deluxe Nile cruise, and Abu Simbel excursion.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA0O71bGaJhZADFvbR8Qdca4RKFntPgktWDbzSntvzbkdhWKBmpdbqPomlDeBIjw4SQi923t53uJrwe5L8zFt9FtcENYJOWDgSOmj5M2zaSQVG4d1xwzTyT8vGUvNUGqiC7P0Y4bifJ4mGzfWTGSa_zeDtMe0S3_I2KKswGI4P7MILHvTchMxcT8Bce7YmK48tep2Va2rqkGb7wfrejYg7n6Ed4MAUnFJ_ngrOijq-mqTeZ',
    imageAlt: 'Nile felucca sailboat in Egypt',
    startingPrice: '7N / 8D · Custom',
  },
  {
    id: 'japan',
    title: 'Japan Heritage & Rail',
    customiserName: 'Japan (10N / 8D)',
    category: 'enthusiast',
    badgeText: 'Travel Enthusiast',
    badgeTone: 'plum',
    duration: '10 Nights / 8 Days',
    route: 'Tokyo · Kyoto · Hakone',
    description:
      'Shinkansen bullet train passes, Gion tea ceremony, Mount Fuji views, and Japan e-Visa support.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA5jOd34XZfB7h7zH2-WwLAuj1nYlvRa96xto1xdm5I_daRBT0IsYvhalnXn9QxHF4Txa3zUwMCrTDaoTtHY0d7oOSnpH7uT27GDVKJIXa7cW_mpZaHXTDIx1r9pRO9-bDSHIz1l6oD8OhFYcCIxR_MT5uimYqitr9xl_xZf06hAK0dOjrkazS7dXb8rAXMTeRchxgcDhqin_yue0ldimrCG7fbVdlTKsybDn4-KX7dj435Cv8pPsXvSFNl',
    imageAlt: 'Kyoto historic wooden street at dusk',
    startingPrice: '10N / 8D · Custom',
  },
  {
    id: 'bali',
    title: 'Bali Private Villa',
    customiserName: 'Bali (6N / 7D)',
    category: 'family',
    badgeText: 'Multi-Gen Retreat',
    badgeTone: 'gold',
    duration: '6 Nights / 7 Days',
    route: 'Ubud · Nusa Dua',
    description:
      'Two-bedroom pool villas, dedicated chauffeur, Nusa Penida island day trip, and sunset dinners.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBAgg-5lgSFso3kOHRTW9V32b_aB3Wm411ppB4pnr8ykyEhgU5CQjjX5qmJYMyh0brbZ74YbaR2Mv38Gdy4iu9lM39haHD_Jc4NvzR_DbiwhFKCsiy_1fz9mQ5FGgppgYPFjsImfjmkdczePnLX6mpiRYyq4B6LEKO36Hces1M-ep1NJj770uzkyWwRM1G0m0xO82JsjWwyLnsKRNwa34ipd6tX-4wJtZzQ6b1jKXNdGcoZzDMq3jc',
    imageAlt: 'Bali private family pool villa',
    startingPrice: '6N / 7D · Custom',
  },
  {
    id: 'vietnam',
    title: 'Vietnam North to South',
    customiserName: 'Vietnam (8N / 9D)',
    category: 'enthusiast',
    badgeText: 'Travel Enthusiast',
    badgeTone: 'plum',
    duration: '8 Nights / 9 Days',
    route: 'Hanoi · Da Nang · Ho Chi Minh',
    description:
      'Overnight Ha Long Bay cruise, Hoi An lantern town, Ba Na Hills, and Mekong Delta boat tour.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDs_I_x9YqIqzutxlXp2_jY6HNDVTwRE3lT-MOCHpjuNy608bb_C9xPlPqSA8WalA35h9JEh0nQER1d_adyNxHA5nFsZUyoWi0bykHPTwEsMQAISvKl6JExWRWMICIRyf4RLbC-fFtshB79VryFGsT_8s7EjKHrImP4Ri7kEa4L6ciKjRlqrF-nI3WqN-BF5eprnd0ACuX2o4YTl8h8qhUk6lfP1IqcAcgxnAa-Bku9Gf0NRQ',
    imageAlt: 'Ha Long Bay limestone karsts in Vietnam',
    startingPrice: '8N / 9D · Custom',
  },
  {
    id: 'singapore',
    title: 'Singapore City & Sentosa',
    customiserName: 'Singapore (5N / 6D)',
    category: 'family',
    badgeText: 'Family Favorite',
    badgeTone: 'gold',
    duration: '5 Nights / 6 Days',
    route: 'Marina Bay · Sentosa',
    description:
      'Universal Studios, Gardens by the Bay, Night Safari, and seamless Singapore visa processing.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCRHnZ7-5jVWeTvjq7Sg2zOb5vco97UmMuKgNQT3DXccTuxBnDHij0OFBU2R6GTD6zo_IRDIWNakFPt0F8BeYspobknNAz8PMx3a49ys-BgsbsZDzFN0VtxgZzQ0rMIydk4nLaq8LGRQzMZneZcpuymEYgQOrf-K2-erTyAfq1Q2ZiCpryncNec-HaZn3mjc7nr0jKbrPjaKXNORMLH-EWcD4FXDsHXWtWraM71k1XXMokngN7d6A',
    imageAlt: 'Singapore Marina Bay waterfront at twilight',
    startingPrice: '5N / 6D · Custom',
  },
  {
    id: 'malaysia',
    title: 'Malaysia Highlights',
    customiserName: 'Malaysia (4N / 5D)',
    category: 'family',
    badgeText: 'Easy Getaway',
    badgeTone: 'gold',
    duration: '4 Nights / 5 Days',
    route: 'Kuala Lumpur · Genting',
    description:
      'Petronas Twin Towers, Batu Caves, Genting Highlands cable car, and family theme park access.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBTT0djpDeshGdM0DydT5G1yD5MFrGJvNpwRCJQUso3-RimlUq8uFKfmykQnSQsst-8DgOAn68S2vl9jSHxlMD7b6A-5j8iaMbmPUlNtYz6xRLZW-ql4m8x1gU7DY8GDQ8onRdMuPWSUpTXLFGA4GXLdRVl0m8nmE8A0VBEzp6IuDGMzyK5D805NoDFoZsySQMpe9eq2tRYPOTIY-yiolOmeQZrLsn2dRk6SP8jOIkiYKVwb4ZW',
    imageAlt: 'Kuala Lumpur skyline and gardens',
    startingPrice: '4N / 5D · Custom',
  },
  {
    id: 'golden-triangle',
    title: 'Golden Triangle',
    customiserName: 'Golden Triangle',
    category: 'family',
    badgeText: 'Classic Circuit',
    badgeTone: 'gold',
    duration: '5 Nights / 6 Days',
    route: 'Delhi · Agra · Jaipur',
    description:
      'Sunrise Taj Mahal visit, Old Delhi heritage walk, Pink City bazaars, and private chauffeur.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB5CxNFLAG1Qt8yxZDwa5bQUmia3xCNalsgcBKf3KeBuWPE3jQfXvQaGA6_eXYaqawyqwopz5Q38Jiuxd42nyBiCuR2NoCtp5nYOLGkIxgGut8uEQLol4Iqo-xAewXrlPYmhsfuut9uwWlRemk_pSGd_cWiYu82bhHOEH4sD3bm4KdEnfaHULXX23fXrAzxJGrWb6RCkCTLkvW8O-hIWxt_srx98HVdaYO26ySNviqqWUXsmnMOnMGkOrXGHs0',
    imageAlt: 'Taj Mahal in Agra at sunrise',
    startingPrice: '5N / 6D · Custom',
  },
  {
    id: 'azerbaijan',
    title: 'Azerbaijan Discovery',
    customiserName: 'Azerbaijan (5N / 6D)',
    category: 'enthusiast',
    badgeText: 'Caucasus Explorer',
    badgeTone: 'plum',
    duration: '5 Nights / 6 Days',
    route: 'Baku · Gabala · Shahdag',
    description:
      'Baku Old City, Gobustan mud volcanoes, Gabala mountain cable cars, and ASAN e-Visa.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAJ_ZfZisoAAi-HFCPufvc_aQHpHdfi9ScVz9copPCMnQp_71oafjnKMeQelcSStsPcklpzSC3NbmWAwdfLwXMOIqiN_mapGqHkXV_sUFEhcLu8AhN679silO09wW-mmRIPQnseDo96ATEyW1mS5--tyNo5iKkNEMqoVeCiKfnqEfrIIKvyjIlAIIpqrszP5HNOBj4IBkcWlJXsSDz06Llt88Pl0HejEl1idRwGuG3GJAfp-ywL7Pk',
    imageAlt: 'Baku Azerbaijan Old City and skyline',
    startingPrice: '5N / 6D · Custom',
  },
  {
    id: 'uzbekistan',
    title: 'Uzbekistan Silk Road',
    customiserName: 'Uzbekistan (5N / 6D)',
    category: 'enthusiast',
    badgeText: 'Silk Road',
    badgeTone: 'plum',
    duration: '5 Nights / 6 Days',
    route: 'Tashkent · Samarkand · Bukhara',
    description:
      'Afrosiyob high-speed train, Samarkand Registan Square, Bukhara bazaars, and e-Visa filing.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBbz9jmiJIycAnc7dCpjE1gUC9DD387GAjhPOP5_hNgQaO9bpesl24lq64ovjDplJT1Y7Z2hEquyY0xtUmXwfj4k5a71XR-NslKhO69aTt2BdZHYD3LysS51mQrMlSAcCMI1PvS8M4Al0eT1tHWfz2Q7snNR_hgxK1P9hE4QSotG3ZI1JYae1HuvHaoER_1RXW7oeSdVXy6hUZYMu9z2z5N_SeZTnlhNtKVZhhhyN_Hk7isY1IH-TQ',
    imageAlt: 'Registan Square turquoise domes in Samarkand',
    startingPrice: '5N / 6D · Custom',
  },
  {
    id: 'thailand',
    title: 'Thailand Classics',
    customiserName: 'Thailand (4N / 5D)',
    category: 'family',
    badgeText: 'Family Favorite',
    badgeTone: 'gold',
    duration: '4 Nights / 5 Days',
    route: 'Bangkok · Pattaya',
    description:
      'Coral Island speedboat tour, Safari World & Marine Park, Chao Phraya dinner cruise, and temple walks.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBFQF7iRCa36MnmmsexSry9adNw-ibSHxIRBlUBG_0L2Ob5_tXd6bPV7l--GNkP2CUpSfE16PhlH0dtDH3k-Cs70fYWmVq5heWMAfdQkN-iQ_iMjgzB1PTRKieVBZSt1QNiiucb6A7nwUw4p_XGEwW_k5c6PBisvCBN3o42L-b_icaXlvG-JoMB-OpIUsg1yr0hCUBrQRmq22rYwOEZOMC26s6NeTUbsn4ANkq4uXMJLSWR30YU',
    imageAlt: 'Bangkok Grand Palace and Chao Phraya riverfront',
    startingPrice: '4N / 5D · Custom',
  },
  {
    id: 'phuket-krabi',
    title: 'Phuket & Krabi',
    customiserName: 'Phuket & Krabi (5N / 6D)',
    category: 'enthusiast',
    badgeText: 'Island Escape',
    badgeTone: 'plum',
    duration: '5 Nights / 6 Days',
    route: 'Phuket · Phi Phi · Krabi',
    description:
      'Phi Phi & Four Islands longtail cruise, Railay Beach cliffs, Old Phuket Town, and beachfront resorts.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBEjxALHrlVGUGVLooLOgjufh-ULFaTIVNDiP9BgJzh7kCjF0w-EQbPb-g9G3tNa-wvKOHkyDBHpZGe-glLewg5P7aLpj4YiG-BPYTR2V_xI_QQc4tOyHV4DZ9_zO8sou0ZxWmsjfTaK1BB6NAp5_c3MSgTI9GBVGW4jW9ewoaFRbD44MLXKnn4zIvcT9GIXR1INdGsPHKDnFElzwslHuLQSUu4ZemLDNwIeGlRpR-qycs1DETR-vSxbe0',
    imageAlt: 'Turquoise lagoon and limestone cliffs in Krabi and Phuket',
    startingPrice: '5N / 6D · Custom',
  },
  {
    id: 'turkey',
    title: 'Turkey Wonders',
    customiserName: 'Turkey (6N / 7D)',
    category: 'family',
    badgeText: 'Iconic Horizon',
    badgeTone: 'gold',
    duration: '6 Nights / 7 Days',
    route: 'Istanbul · Cappadocia · Pamukkale',
    description:
      'Bosphorus cruise, Hagia Sophia & Grand Bazaar, Cappadocia cave suites, and sunrise balloon views.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCB1P96Jx5NHcrpyZrLwJ1Eo_OXZFu-h7HwCC5aV4avXNg516JAzJKJJ8KCQXZRgXCGUoTBHgpH9TIUGJL76H3s5QbXN_CJWx15JAqCITLKu7XaP8gWrjgn5dsR7b-EP7QHS8DLytlo65uaxGq4Ia-V556gIv9cmY5bphqT_WVWmr6_hF_8K8J3mqI3U5VKl4odJlNz7rNj797vnWvbDxW3t97ZmNh2B_QvXBFYc50YS7yz',
    imageAlt: 'Hot air balloons at sunrise over Cappadocia, Turkey',
    startingPrice: '6N / 7D · Custom',
  },
  {
    id: 'montenegro',
    title: 'Montenegro Coast',
    customiserName: 'Montenegro (6N / 7D)',
    category: 'enthusiast',
    badgeText: 'Adriatic Gem',
    badgeTone: 'plum',
    duration: '6 Nights / 7 Days',
    route: 'Kotor · Budva · Durmitor',
    description:
      'Bay of Kotor boat tour, Budva Old Town, Lovćen mountain views, and Black Lake alpine walks.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAYhuwq6el5adLTMvY7uiSwMjA0Zfi_qtwOGoslqe_jSOfsZiGcO4ZKoWcLzu70CzjqYpxDqggN6Hn005deoH1si5HVYzLEamqNS2nMrsxQzPhOIsINP3E3tXB_YnyCFwewxAG8kedW_VI4EF86EUQI4OSW-OdpB5e-leq-MBhQjAUBLWTGxKsas4jKjMwOMII20yEZWCO7Ik3wafo0yLOGk8HG_Vpr9DxSUbkJB2BV3VxU',
    imageAlt: 'Kotor Bay fjord and historic stone town in Montenegro',
    startingPrice: '6N / 7D · Custom',
  },
  {
    id: 'morocco',
    title: 'Morocco Explorer',
    customiserName: 'Morocco (6N / 7D)',
    category: 'enthusiast',
    badgeText: 'Imperial Cities',
    badgeTone: 'gold',
    duration: '6 Nights / 7 Days',
    route: 'Marrakech · Fes · Sahara',
    description:
      'Marrakech souks & boutique riads, Chefchaouen blue alleys, Atlas passes, and luxury desert camp.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBaGnm1_5k1at82DvoGuYn_uZDzwvv3PqxdDi3Axph3tNkstDuj-57ETPEVEU_S12BC_0sgHQCSPrObscSwRk-LjmN80qazBFZPe1gnrTRcFESgSYrS4nAEry7XrMYTy3-vDZxwoGO3TgmeRpinPlvSJWzTAqywuM_alrhRQHpWMOXzWdZJY_E0FBGs_Glrled7sHMerDl9en4pinjgHA4uQVcFRwTPQ1_SCCzZQqPBpp0ZeQM',
    imageAlt: 'Historic riad courtyard and Atlas Mountains in Marrakech, Morocco',
    startingPrice: '6N / 7D · Custom',
  },
];

export const VISA_CHECKLISTS: Record<string, VisaChecklistItem> = {
  schengen: {
    id: 'schengen',
    label: 'Schengen (Europe) — Tourist / Family',
    processingTime: 'Processing: 10–15 Working Days',
    assistanceLabel: 'Advisor Assisted',
    details:
      'Includes: VFS slot booking, confirmed flight & hotel itinerary, travel insurance, and cover letter drafting.',
  },
  uk: {
    id: 'uk',
    label: 'United Kingdom — Standard Visitor',
    processingTime: 'Processing: 12–15 Working Days',
    assistanceLabel: 'Advisor Assisted',
    details:
      'Includes: UKVI online form, financial & employment letter templates, and TLS/VFS biometrics slot.',
  },
  japan: {
    id: 'japan',
    label: 'Japan — e-Visa / Tourist',
    processingTime: 'Processing: 5–7 Working Days',
    assistanceLabel: 'Express e-Visa',
    details:
      'Includes: Japan e-Visa portal filing, day-by-day itinerary sheet, and hotel confirmation bundle.',
  },
  uae: {
    id: 'uae',
    label: 'UAE (Dubai) — 30 / 60-Day Tourist',
    processingTime: 'Processing: 2–4 Working Days',
    assistanceLabel: 'Express e-Visa',
    details:
      'Includes: 30/60-day tourist e-Visa issuance, family sponsorship check, and OK-to-Board airline update.',
  },
};
