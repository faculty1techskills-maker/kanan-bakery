export type RoutePath = '/' | '/menu' | '/cakes' | '/about' | '/contact' | '/admin';

export type MenuCategory =
  | 'Birthday Cakes'
  | 'Pastries'
  | 'Cupcakes'
  | 'Cookies'
  | 'Breads'
  | 'Puffs & Snacks'
  | 'Chocolates & Desserts';

export type HomeFilterCategory = 'All' | 'Cakes' | 'Pastries' | 'Cupcakes' | 'Cookies' | 'Puffs & Snacks';

export type OrderStatus = 'New' | 'Baking' | 'Ready' | 'Delivered';

export interface BakeryProduct {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  homeFilter?: Exclude<HomeFilterCategory, 'All'>;
  description: string;
  image: string;
  alt: string;
  badge?: string;
  homeBadge?: string;
  cakeBadge?: string;
  cakeDescription?: string;
  featuredHome?: boolean;
  featuredCake?: boolean;
  inStock: boolean;
  showInQuickStock?: boolean;
}

export interface CategoryTile {
  id: string;
  title: string;
  bgClass: string;
  image: string;
  alt: string;
  homeFilter: HomeFilterCategory;
  menuFilter: MenuCategory | 'All';
  colSpanClass?: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

export interface BakeryOrder {
  id: string;
  customer: string;
  items: string;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface CustomCakeEnquiry {
  id: string;
  customerName: string;
  phone: string;
  occasion: string;
  flavour: string;
  weight: string;
  notes: string;
  status: 'Pending' | 'Accepted' | 'Quoted';
  summaryBadge: string;
  summaryLine: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  message: string;
  createdAt: string;
}

export const BAKERY_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrCZujX8yipMv4Qr_4AZPTpLdLqvlmTO0ZzEM7bqFVJDBVHLB8xIMz6KroHnrCTB0-47yIn3NekAdYU7qxiChMpNUE_Sr20xFQADwthCIGzfBSyh7Th3vwOGphiooVnTK5LW1-tP2Ih2DKqpZC7fm1tSWTby_64xSEFyyPlYEo0WbCukr6hIdzeP9DIQQa90oe7crNXZKBr1cbpVcQXFKpS_8i6gjYUItGtWEozDHJ0A6EBFgtDw_sb1iW1C',
  heroSpread: 'https://lh3.googleusercontent.com/aida/ALJJyrBAMs3SRsMQaMHmKN22ey5oM4VaQcFgAZo3OnW5HH69NVY6-w2CMWWP7p1E6LdqKiZUQMvB0ylxQxOFCT9C7boSFMZkdw-q6tU-4e5nQvgGow1F3s4EdPcLaxf3kj9ImWJT8xlG9KwSu8oBpm2bPtPz347Go6Cl2ePsWGn2Nmfy6zn4aQWmlqiaU2ESlK9jq4B59tmJI_eOKNQwdKvTo4XHZGrLxmCXjOXpCfekDF8Zr2jQv8irB9yZn8Uufg',
  catBirthdayCakes: 'https://lh3.googleusercontent.com/aida/ALJJyrBUGOChSan21rxd-XALL2CLiG6YlzxZgVLj3QpoEywNERCY5HnYDmo2D_U6cTi1cPNtZV_rjRwosnTS3vKUaiIMq-X1mUpFx08I0ZwBDRJUVNJ5tODwDEyuMtUfpFfCKtLB4YVTISwlbZi5w3S6ipXzwrjLhKSBCCDSFg2lvHOD3-L71o0q2q28hRgR6u9ZMzdkRjAhJkErvDkBGJcwX3EHvYMSiWqGMikf8ZpGYAic9m8pQJNh5uoLjWF9KxY',
  catPastries: 'https://lh3.googleusercontent.com/aida/ALJJyrDLophvm0LKSkZAjJcVnRmf9xnKjmkFUonfOItzidi3Ur2AVIq-4s6tgOulTthYQchZi7ofF2jufkDSpbsXt0CBVGeMtL1q07aKpsMQnBtov7YlLMQypdGkArGTjm98NxXbX1RSSUEp9y1dF4vUyHd1cluiIt7lgL4I7wE-3DxeQR5nHp-ziHfE2lakAPNfaOUaXyrDiLvIwrhkZFDdiUl0q8y3bFz1Bq86V7WkTczZpOYkBIiMZg',
  catCupcakes: 'https://lh3.googleusercontent.com/aida/ALJJyrAu29SAXIgOLZoW5qvYAHDQUGC_mye4AqQjRAHbci2Bw5POfu8W8psMmc6sdLL6peOK_KS-tjYhVySPGjVW_e7s6rCvcwSgQtKSpzpdhr6bzAbG2OvIbrZ9ni9xaBu5gUG6IaE-2Fz-iArysQ_ZXjZpJklptxO68vQICYH7G4WAXWcbx0YZ9M_LY-vKkabw1jLKE9oEdzhS5eOZZUj26nGQiQATpPX7fyph8EbZ2L5DsCzlZ0tZcA',
  catCookies: 'https://lh3.googleusercontent.com/aida/ALJJyrCsMGtdQBNe_3RcEb9pw0kOo2RtH53IzJ85Tdi2txoCfqsIGnj1On2PAsoMksqXt-qOW4yz9SDD7kmzyoD0PY5bGpxwlRquhB80NjM6SRMFSN9nHx17py0GPYUljecyk25Ci9PVuNe0t7cCKY2qSeaODKYFfUxi6MK7kBs0h8Iw9eAxCd9tBv9onLfYoIuS_3LWjQLPQ8njFFsNZChaETdzPP-Jq--zkLE_gAXSUrnzytxnMDIi',
  catBreads: 'https://lh3.googleusercontent.com/aida/ALJJyrAY0kGC1bd22D-3F9OUf6XhOVdK4FXlCE8z06SvQ2fHtmKevp6KFlAOwV40EeENCf8lvwzXDuElU372_SOUYOlIlL7vjF3JW_hjORvYewNvUahRgVgr_bCJIeFDZUNdnSEyS9xs1e_IKLHk-YH_up5FM-LFDRioAxKldkmWJD6tJI0iILGbzLhkrCJktDdl6y6kA9R61aKy45Jz1T_2B2cGB6ugg2Yr1w2IAxqV0PMLnohp3Po',
  catPuffsSnacks: 'https://lh3.googleusercontent.com/aida/ALJJyrAfr54uJX2t2mOaRrL2m12xfeazzQO0jlFVIcY7V7fDFAKvDO9qGTTGvAOUZIRdkByWI6F1Dy3l2mOVqcTpv3T6oIJLFm9MgeuWZSvR6jfjEsM9lTynLEX-h7cwws74MZhgmbKn2PdM3gJz-DAZYn49l-BSo2ZGSFuqljJUbYlad7btvbRIGcXVHODS-qwgoISYakMcNHCSvXY9v6EZ-sjlJZTon1MBhCtjTShCgKJQfMygOpLYq8sPp7Rd',
  catChocolates: 'https://lh3.googleusercontent.com/aida/ALJJyrByqObU_rgREOlcafr0E7LPsRE74XvSgRwxFnsaE2D8QWJmTvIHvrZJ9PM4RfwCQ-zlXK57XDu_96VXY9nlx8snYaMpfI_R_Vz9r31udAiVgy0K9gkG62p2SFqY0tGK952C7JvIJR7Fzs3KCqw57HtCAlEyslJ1OSRi7ZlsUPXRDcI3alwIzEM0gPXmJCb9Epodphqsqq_YuJzkiaxc3MtefP3KidDvtozuw5GAiIFafbJdGGEeUSP73g',
  prodChocolateTruffle: 'https://lh3.googleusercontent.com/aida/ALJJyrDaooUQuCCroYxi9dKigt1_U9_tsuzce8C1-cEKr56EPOmFhjEQ6VYuf43sKqKxORxiwBEXYndy24n_hsLB6lc_pKqbA2Y5NfvY6t4hrPmCsP_h6b5sUwBRyW6BSqpjop7Ox00fVO4_30xh4qJbqtIWcEXPRl62UoZ4ex_9_ETEtwzcFo-vYnqIrD-hsvaIiyB6zQke1_ofb87iBAO_W-tMQrhp0f--9aGeO1lT2K4WzT8kwBQPZOCDpCtI6ZnbTAxR',
  prodBlackForest: 'https://lh3.googleusercontent.com/aida/ALJJyrCqz0iJCMk2QDKiGdCwt5jru9Krumjpj5215wa-xrQNJ7LgcI231Wb9qBWe2iJpqb4NZQWGhDgWrSw33eJhzHpodDnd_lFoPq8xjIEwnmUFVBSPALqMm_ih0GrtF4gP1wAaNphRXzAK-2wk-uh0qPUfOlBVMKvEKaCqKXD5Y4o6xORR4WE3f0D2hEcHZYX3SRqP70gcgkTkeineM5GvWxzLZ4oupPCfUWhU22gtMFeMNNrwKg9bx7XUDWQLBA',
  prodRedVelvet: 'https://lh3.googleusercontent.com/aida/ALJJyrCtIwmEE6bZM6_5ZXMwFOEdv1zJoGp_Uof0OAvlFxjR8Mk25MPTW9i89AKhfF-ZZc8QizvCIHul2Cgwp6z5DaxsvnHPcK65BXbM30amg5RMx-x6gXhnq4yV29yvDnOrWJOCV-Z7bSPebLqR043zCeUqGecPUvjr4TXrQIg-xwkuOAL6YT8NKvqQb9_Sc8WMXAZWA6ZgzB2x_NQB-PXHNk0RVYVTuKQpZoGfm5cuIBljq1g38Gp2QY_I0Q',
  prodChocCupcake: 'https://lh3.googleusercontent.com/aida/ALJJyrAvpr7dwkdE3_AT3y7SzGVpojG2F27Blqycc4wTKsllZs6Ovp2K_iNVcWkpMMogVRQRGJRtZ8pDScPAme4N3ZUEIi-UaIKP9ngTR5xGtBBiqqG2B-EOMCCPpG4Gy6tIvsB0vdGu4vYEtvpIIPwgN0t3uj3-0NYEs_6PJBPEsi31y5vSVv6i_Rd5TTIP4S6lh3g5IixzuxfxULREocRP9_9aoFRjW9btgLcJ5txKbWy63UqIabM7gQlQ1VSO',
  prodButterCookies: 'https://lh3.googleusercontent.com/aida/ALJJyrC8jfEf_MSGkQtKuuY9nLdSRw5A-1D2sxMS18GgHUYfgchMGiY0XszkEXe6xyBGNy0QR_d6HT-RD2TAk4BVZE7Yaxti9l1ayX4t8IaJ6I43u01efiPAkTfo2k1898442utCnmLoO2iEOWeKKYeL0hIOxY5vijAPxAQFt9PvIAszSFRdWX8JnGCGY0zUSQnKVeGMusIaLKUQB3dvDsFM2dbXRlOrNnuJMaOI8YAe61gqL0K04jh9X_cE8KYUx4_l',
  prodVegPuff: 'https://lh3.googleusercontent.com/aida/ALJJyrCQmq0-hLDR1eYr0gB3pJ-59K-Tm3yWrZK7xk_BTSFndpkzSjSrq44fkeVYnV_MJp0WDMGJdkooqAbNii83QQ8w4cZX24DJuNBx7yLUJIGIhVI8cxlMao9d57SKaOMN9wafjCz4rozs7TZj9cof1LNHX1D8GPIYwnOxL9hlmxSAw_apIE6zPH0chti2msDCa5BDH1hjXvqdTfLlOOlJVk0b0P3uLe7D9F1df-8-MkbGJ8DKWiwHfxcJ',
  aboutInterior: 'https://lh3.googleusercontent.com/aida/ALJJyrByt9ScqgX0IYhmTdp3J1wPhPZKKuq7QvBAKzzyPHtza7sAuD4zd29CfacXs2psT-C9B83-3-3bN0CDVAf_ji4ePjKZB9wSwji6u_JIdEagDAPO5ErFP5xAwUVx8d3u2WFrvwHH1LXVFdR6KN3GGPq10IzZ8Bvki1FMSyhgNd2Y8H_IzDrLmhvv3Ooj_E3m3BSOfleyy6JarZuAr_GjquBNEl-HwR7GVP-3w7gEXPnpbwXWjGNP0Lxv4RoZMNEniQ8',
  celebrationCake: 'https://lh3.googleusercontent.com/aida/ALJJyrDru-plfZd0pywaYDhN-t6VhxXu5V82iTeCztNeZJZFar2RFFORh36SxKj2zZ0mjQE0ovqrcgX46SchArqDBwmi8UeVYI8fF5KbomDl80pkxcvAsyRi26zz6xyw3hL2nPVmzadpjSs9CAoCP76On8YZfpD8Fhy3aa7jWaUm01IQEmlC1gcmv4JTNVO9sNfNR4nBBpxmDe00VCyCvohJzSZgA_RKVc5JJQLWsB3O640_U25sI1FdDexURasF',
};

export const HOME_CATEGORIES: CategoryTile[] = [
  {
    id: 'cat-birthday-cakes',
    title: 'Birthday Cakes',
    bgClass: 'bg-pastel-pink',
    image: BAKERY_IMAGES.catBirthdayCakes,
    alt: 'Birthday Cakes',
    homeFilter: 'Cakes',
    menuFilter: 'Birthday Cakes',
  },
  {
    id: 'cat-pastries',
    title: 'Pastries',
    bgClass: 'bg-pastel-yellow',
    image: BAKERY_IMAGES.catPastries,
    alt: 'Pastries',
    homeFilter: 'Pastries',
    menuFilter: 'Pastries',
  },
  {
    id: 'cat-cupcakes',
    title: 'Cupcakes',
    bgClass: 'bg-pastel-mint',
    image: BAKERY_IMAGES.catCupcakes,
    alt: 'Cupcakes',
    homeFilter: 'Cupcakes',
    menuFilter: 'Cupcakes',
  },
  {
    id: 'cat-cookies',
    title: 'Cookies',
    bgClass: 'bg-pastel-lavender',
    image: BAKERY_IMAGES.catCookies,
    alt: 'Cookies',
    homeFilter: 'Cookies',
    menuFilter: 'Cookies',
  },
  {
    id: 'cat-breads',
    title: 'Breads',
    bgClass: 'bg-pastel-sky',
    image: BAKERY_IMAGES.catBreads,
    alt: 'Breads',
    homeFilter: 'All',
    menuFilter: 'Breads',
  },
  {
    id: 'cat-puffs',
    title: 'Puffs & Snacks',
    bgClass: 'bg-pastel-peach',
    image: BAKERY_IMAGES.catPuffsSnacks,
    alt: 'Puffs and Snacks',
    homeFilter: 'Puffs & Snacks',
    menuFilter: 'Puffs & Snacks',
  },
  {
    id: 'cat-chocolates',
    title: 'Chocolates',
    bgClass: 'bg-tertiary-container',
    image: BAKERY_IMAGES.catChocolates,
    alt: 'Chocolates and Desserts',
    homeFilter: 'All',
    menuFilter: 'Chocolates & Desserts',
    colSpanClass: 'col-span-2 sm:col-span-1',
  },
];

export const INITIAL_PRODUCTS: BakeryProduct[] = [
  {
    id: 'chocolate-truffle-cake',
    name: 'Chocolate Truffle Cake',
    price: 549,
    category: 'Birthday Cakes',
    homeFilter: 'Cakes',
    description: 'Rich chocolate sponge layered with silky ganache (500g).',
    image: BAKERY_IMAGES.prodChocolateTruffle,
    alt: 'Chocolate Truffle Cake',
    badge: 'Eggless Option',
    homeBadge: 'Bestseller',
    cakeBadge: '500g / 1kg',
    cakeDescription: 'Rich Belgian-style chocolate sponge with glossy ganache.',
    featuredHome: true,
    featuredCake: true,
    inStock: true,
    showInQuickStock: true,
  },
  {
    id: 'black-forest-cake',
    name: 'Black Forest Cake',
    price: 499,
    category: 'Birthday Cakes',
    homeFilter: 'Cakes',
    description: 'Whipped cream, dark chocolate curls, and juicy cherries (500g).',
    image: BAKERY_IMAGES.prodBlackForest,
    alt: 'Black Forest Cake',
    badge: 'Eggless Option',
    cakeBadge: '500g / 1kg',
    cakeDescription: 'Classic whipped cream, cherries & dark chocolate flakes.',
    featuredHome: true,
    featuredCake: true,
    inStock: true,
  },
  {
    id: 'red-velvet-pastry',
    name: 'Red Velvet Pastry',
    price: 95,
    category: 'Pastries',
    homeFilter: 'Pastries',
    description: 'Velvety cocoa sponge with tangy cream cheese frosting.',
    image: BAKERY_IMAGES.prodRedVelvet,
    alt: 'Red Velvet Pastry',
    badge: 'Single Slice',
    featuredHome: true,
    inStock: false,
    showInQuickStock: true,
  },
  {
    id: 'assorted-pastry-box',
    name: 'Assorted Pastry Box',
    price: 320,
    category: 'Pastries',
    homeFilter: 'Pastries',
    description: 'Box of 4 bakery-fresh pastries: Truffle, Pineapple, Black Forest & Red Velvet.',
    image: BAKERY_IMAGES.catPastries,
    alt: 'Assorted Pastry Box',
    badge: 'Box of 4',
    inStock: true,
  },
  {
    id: 'chocolate-cupcake',
    name: 'Chocolate Cupcake',
    price: 65,
    category: 'Cupcakes',
    homeFilter: 'Cupcakes',
    description: 'Moist chocolate cupcake topped with fudge swirl & golden pearls.',
    image: BAKERY_IMAGES.prodChocCupcake,
    alt: 'Chocolate Cupcake',
    badge: "Kids' Favourite",
    featuredHome: true,
    inStock: true,
  },
  {
    id: 'strawberry-cupcake-box',
    name: 'Strawberry Cupcake Box',
    price: 240,
    category: 'Cupcakes',
    homeFilter: 'Cupcakes',
    description: 'Box of 4 vanilla & chocolate cupcakes with pink strawberry buttercream.',
    image: BAKERY_IMAGES.catCupcakes,
    alt: 'Strawberry Swirl Cupcake Box',
    badge: 'Box of 4',
    inStock: true,
  },
  {
    id: 'butter-cookies',
    name: 'Butter Cookies',
    price: 160,
    category: 'Cookies',
    homeFilter: 'Cookies',
    description: 'Crisp, melt-in-mouth piped butter cookies baked for evening chai (250g).',
    image: BAKERY_IMAGES.prodButterCookies,
    alt: 'Butter Cookies',
    badge: '250g Pack',
    featuredHome: true,
    inStock: true,
  },
  {
    id: 'fresh-veg-puff',
    name: 'Fresh Veg Puff',
    price: 35,
    category: 'Puffs & Snacks',
    homeFilter: 'Puffs & Snacks',
    description: 'Hot, flaky golden puff pastry stuffed with spiced potatoes & peas.',
    image: BAKERY_IMAGES.prodVegPuff,
    alt: 'Fresh Veg Puff',
    badge: 'Hot & Crispy',
    homeBadge: 'Hot & Crispy',
    featuredHome: true,
    inStock: true,
    showInQuickStock: true,
  },
  {
    id: 'fresh-milk-bread',
    name: 'Fresh Milk Bread',
    price: 55,
    category: 'Breads',
    description: 'Soft, pillowy morning-baked milk bread loaf for sandwiches & toast.',
    image: BAKERY_IMAGES.catBreads,
    alt: 'Artisan Milk Bread and Pav',
    badge: '400g Loaf',
    inStock: true,
  },
  {
    id: 'chocolate-truffle-box',
    name: 'Chocolate Truffle Box',
    price: 280,
    category: 'Chocolates & Desserts',
    description: 'Assorted handmade dark & milk chocolate truffles and brownie bites.',
    image: BAKERY_IMAGES.catChocolates,
    alt: 'Handmade Chocolate Truffles',
    badge: 'Gift Pack',
    inStock: true,
  },
  {
    id: 'festive-drip-cake',
    name: 'Festive Drip Cake',
    price: 649,
    category: 'Birthday Cakes',
    homeFilter: 'Cakes',
    description: 'Playful chocolate drip cake with colourful sprinkles & buttercream swirls.',
    image: BAKERY_IMAGES.catBirthdayCakes,
    alt: 'Rainbow Sprinkle Birthday Cake',
    badge: 'Customisable',
    cakeBadge: 'Customisable',
    cakeDescription: 'Playful chocolate drip cake with colourful sprinkles & buttercream swirls.',
    featuredCake: true,
    inStock: true,
  },
];

export const INITIAL_ORDERS: BakeryOrder[] = [
  {
    id: 'KB-1042',
    customer: 'Aarav Shah',
    items: 'Chocolate Truffle Cake (500g)',
    total: 549,
    status: 'New',
    createdAt: '10:15 AM',
  },
  {
    id: 'KB-1041',
    customer: 'Priya Patel',
    items: '4x Fresh Veg Puff, Butter Cookies',
    total: 300,
    status: 'Baking',
    createdAt: '09:40 AM',
  },
  {
    id: 'KB-1040',
    customer: 'Neha Mehta',
    items: '2x Red Velvet Pastry, 2x Cupcakes',
    total: 320,
    status: 'Ready',
    createdAt: '09:05 AM',
  },
  {
    id: 'KB-1039',
    customer: 'Rohan Desai',
    items: 'Black Forest Cake (1kg)',
    total: 950,
    status: 'Baking',
    createdAt: '08:30 AM',
  },
];

export const INITIAL_ENQUIRIES: CustomCakeEnquiry[] = [
  {
    id: 'enq-1',
    customerName: 'Ananya Joshi',
    phone: '+91 98250 11223',
    occasion: 'Birthday',
    flavour: 'Chocolate Truffle',
    weight: '2 kg Eggless',
    notes: 'Birthday Theme • Chocolate Truffle • Pickup Tomorrow 5 PM',
    status: 'Pending',
    summaryBadge: '2 kg Eggless',
    summaryLine: 'Birthday Theme • Chocolate Truffle • Pickup Tomorrow 5 PM',
  },
  {
    id: 'enq-2',
    customerName: 'Karan Verma',
    phone: '+91 98251 44556',
    occasion: 'Anniversary',
    flavour: 'Red Velvet',
    weight: '1 kg',
    notes: 'Anniversary • Red Velvet • Pickup Friday 7 PM',
    status: 'Pending',
    summaryBadge: '1 kg',
    summaryLine: 'Anniversary • Red Velvet • Pickup Friday 7 PM',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '"Ordered a custom theme cake for my daughter\'s 6th birthday. It looked adorable and tasted super fresh!"',
    author: 'Priya Patel',
    location: 'Bharuch (Sample)',
  },
  {
    quote:
      '"Their evening veg puffs and butter cookies are a daily ritual at our house. Always crispy and warm."',
    author: 'Rohan Desai',
    location: 'Bharuch (Sample)',
  },
  {
    quote:
      '"The Chocolate Truffle Cake and Red Velvet pastries are unbeatable. Super easy WhatsApp ordering!"',
    author: 'Meera Shah',
    location: 'Bharuch (Sample)',
  },
];
