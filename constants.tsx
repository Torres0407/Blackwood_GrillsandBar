
import { MenuItem, GalleryItem, EventService } from './types';

export const MENU_ITEMS: MenuItem[] = [
  { 
    id: 1, 
    name: "Blackwood BBQ Ribs", 
    price: "₦ 18,500", 
    desc: "Slow-cooked pork ribs glazed with our secret smoky barbecue sauce, served with coleslaw and fries.", 
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsBCCKFuNSuYdmX7ujnQ8jiDLKjR8ipIVOEvw_v7Wyr8IO-MfvJibT1dEUaT632436NgUxZ2F9FJkXs2BOdnY2aCEqTJr-Y5hML3LqhErwhO45kKXi44gckdz6HIAHR-t7L8mhhvYAYnXmZMJEYDAAni4PKooUC6SRnFaTbId-TzRys58Vh8eASJ2DKH6oDgPlfn3arNv0Gt3JJuz-MlxPDbRBv7vt-eyyD77-8z5xv44iu26klwpI59_b7ogzahm6kxDSpTiTjw", 
    tag: "🔥 Spicy", 
    type: "Grills" 
  },
  { 
    id: 2, 
    name: "Suya Spiced Lamb Chops", 
    price: "₦ 22,000", 
    desc: "Tender lamb chops marinated in authentic northern Nigerian suya spice blend, grilled medium-rare.", 
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiz0zl71bXkTHczaQYYbRLf8avL70rSIZLEjYQu2COV5jm0f1kYTddGih4fk2zLT77RFCIzw5usOshQN69DWRPaxkOSDkbu1VAWV1edADSkmwbwE8JNcRN6VNDipW0Y5euEqyAOrKBaz5JsDqIHv0Iq5-Ss3h3lBACECa9cO1M4EFjCSvBfI77teQdnB0Qlv29kgSTD_qT2Ykg1F59IF1tTwOxyFQjcuEaE1Bvul_ZwbqPkhIb10cV_v6HURLqzEc-pmvwwW9Kig", 
    type: "Grills" 
  },
  { 
    id: 3, 
    name: "Flame-Grilled Chicken", 
    price: "₦ 12,500", 
    desc: "Half chicken marinated for 24 hours in lemon & herb or peri-peri sauce, served with spicy rice.", 
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHOlOSe0xtkc1Khvey6_ABVQiBEQvN8i6gs0Mpb9ZiypiCfPETeqmbAerqLy1ECSEOq9HoYrrIj0JLnJ2ACkBGr37N4RffwHiweeUxYjyMnl9E_XR_aYr7Ohxi2PCCzV2zz17FDTFI1aDQkhsT7M6Iot0mRTF2hW9OZ-whk4xAOmf3tUbvoyI1lZqKrkunOq1hrYqxtuYFrhVu1ToO4cNfHt9bwArnPENeVb7n2Ztq5GbGRSzzBOnA_3U49sCLClhpvzg1aDcDgw", 
    tag: "Chef's Special", 
    type: "Grills" 
  },
  { 
    id: 4, 
    name: "Jollof Rice Paella", 
    price: "₦ 16,000", 
    desc: "A luxurious twist on the classic. Smoky jollof rice cooked with prawns, calamari, mussels, and grilled chicken strips.", 
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8YVASGYlwHRbcAdurYW5xqeoGLx2_8XWUE2Mihf1h4rwhsLxycksYRmhriHzOCeZL20yqY5sl2ZwxqhtJpUH-yQRJybbV5hleTQnii4iNXbS-yvIYAXaVjQz9BaV9lqaD5IKXY3BdCK_laq-PJD80nGOmos4KkBjN3ciD61EwZhvzn3viTPtWIY7cGtmYEeptMr4J0dfOXWbnkO2DJa7r0gFamu04429J6dHbI7tIatF78G3t-JKvaFCrb8uWAH1liH6W58L_xw", 
    type: "Mains" 
  },
  { 
    id: 5, 
    name: "Truffle Mushroom Pasta", 
    price: "₦ 14,500", 
    desc: "Tagliatelle pasta tossed in a rich truffle cream sauce with wild mushrooms and parmesan shavings.", 
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCFMZvABs9BJGCw9P92Nk6xcKzk08HtxTuXIDsq4R49427tBZZc7qp3Ka0GUNDWd58-hIkjnkLaBy9veBR3p01PlqXdjaWqCa7TJq_RUM68LVqEcayYRNori_tZPuDbDTL0YaSNCP1j5jdGg5fZeajI38eJ4CIxuEbo5xuNtIORxLyLTm11wOtnHr1r1kJ--pANjV7d97daAtFoKIkDdpO-23PbKiR65iskA7wER9lnXQdMpwFV2huSXdV5KuGgAgoS6Uv3E4x9g", 
    tag: "🌱 Vegetarian", 
    type: "Mains" 
  },
  { 
    id: 6, 
    name: "Lagos Nights", 
    price: "₦ 6,000", 
    desc: "Vodka, blackberry liqueur, fresh lime juice, and a splash of sparkling wine.", 
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1q8_dl9MRbc9mRLpTOL6IMo1TSGUQteXTHtoezLbqbvqUg3yUKxXnm6lFQkW1TPD8P-UylW_SMwuFZf9vFLoXHg1PKstNUdlpavNgoiYFftQ6d9AngjM68H2zVvIpKuD0uueDPwgmZUFuMPY7KrMn1Ql0lTPq89ou03SBy6a8zTtP7EPxHvjcjtG7MvLnWSmcXzCtfF-JojPEDIyMd6IL7NHSBT6TsL8HUxpFptb_OUpPa_MlqIlNOf5U3SnuegYZJaOMk4k-yQ", 
    type: "Cocktails" 
  },
  { 
    id: 7, 
    name: "Smoked Old Fashioned", 
    price: "₦ 7,500", 
    desc: "Aged bourbon, maple syrup, angostura bitters, served with a hickory smoke infusion.", 
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8jVhY36NFCvaLKGXKvLUm_sftnSzHgMrxFpFAj89rAyA9pemb6LG4I96Sl5MndCALZHDguCVPFnh4r7oObriQGA4O8z61sTjLBDz2OTlNjLfxKKsuCss15gLss-SWJTHOtQ2GtW8gZTt-ARiHknmsvhz4f_jx_3aEP5ecswsCsploaV-cZAcqVfaJM_K9KE64y4WK8RrSIMjWljuUy9elTLAEmfVDKQpX_QIb36DjGSjdgG54yJY8sIBQUJyCuBPoLvjGhx1b6w", 
    type: "Cocktails" 
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRKzfLnRRv8YiexyfM0KDlYkxTCjir5ooSp8ynSGAp5OhXX27Qb7lyvzOnIiTLQrHxQhzZ3U24dxrO9dBk9_UDEOcnXvQnVWv22kYXs0iesdda4cK6a2UnIwA5FV44wmvv7ocW6zi6qfH-Sy_RUwVAvxW-_iVAOc5KqEfv1KgcXY98lKMTwNgnmTNi96wpsp6RMHuOBol0x8qt7O9PK5utnMlCKc-17YVmYqYjMgUjr9dnDIwyrGIV7X7iWZORBo9lyBUKJ7UYLw", cat: "Cocktails", title: "Smoked Old Fashioned"},
  {img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-7dAyrHu-3PabNkFb3ecQmckacZXryGje3JBWh1dc_Agpb_0NK-W1VtuHmcoJ00ALutWcpPEfoJeNuTn19I3__jnPRcT9Cm2ZZizYAFipbXmGQwgKHh54MFBc5EML0saZO3Xl74t-vpKi3o5RSElSHkULoK2PeawdCeGcF99XoYd53ieFb5utspWGykq3lJlHiuYQcwIAtu-gX4NqcfULg8K45eNiNAFzshr95dzU8kLYFhgyqSgihdwPNt9AUrGalb30bPu-ew", cat: "The Rooftop", title: "Friday Night Lights"},
  {img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc57CvMCrwb2Y8NwdO1AO40gUDmM41xvYsbweZzfZ6ZxMYAE9qY-dCS0n_ifC41bQvkw7__pkXxJGZlDLd_L612PspRFUdFnQlAHRFVIKALZRupbns0ltliXsRTlqZDSEvwNQOLku27Grk0qBfTprbZotmwjopAoAPdpnFDSn-8wnXaw0XR4AUa6f8WZ3DSivw1iA5KmbjF3OsC9K9LSTL2phvnKGa4cxOGdd8f8iy1xCLCObEt3hNfdOnTf8txsod9ke5wQJoKg", cat: "Culinary", title: "Signature Ribeye"},
  {img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMyQ_VnvzIx7MreuEIOGaBammilJE9eL4pP0rXa0X6cFWR1V0NKZbuKWLJMOn_sSaiHERAMHY4q4hlFWsQ0gWAcxyEiMhStQa3squ8E56q8NGY8Rah041znR49YeCWB0Il5-61hXPjGkCEJF9hp6ICG2NPKOfaw9Cl72BGRqTHPjIoVqWG6AgtL2WpRX6uDanPzd74TTibpvYtoqKEem9o9Rq49k3iVArgBhjPSb7dPPTHc_Uy08q-EZzsllt9oWM3Uc4QjSmnig", cat: "Events", title: "Afro-Beats & Chill"},
  {img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWJRKdcBQcmNXS2KnMTFQ1Hp58An_5GLNDjoz-OI4KkUgFUBq1q6aAIYEcnDPK-qdGT0qlDdKEZN4pFHreQH8AAPBCbidMnUtW-0PK1kIg2symaqqj5hNLIXjnKEHxOVeYywZODMvMJiwHiNWI9T9Z2oPDJdVB2RtEwyaBqqOuISLkpAMYbFD65Wxqv6_yogvHZX7CqLJmAjHBW6EG-T1yK7OZ8x7D2TCAs52_NQK0dL5o6O95cfcs_l0BfctpadGPaWzsGHgoig", cat: "The Rooftop", title: "VIP Lounge"},
  {img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhPHbh096VETnqsR9pDZFvBjD3AhEt4lFikzyMyY3MKb9IHF5B_2gneUi1iJRItb7kMaqPFBYjeJECU4ysb-fnu4l4dVc1KVuvzqkMO08yh5hRZWxe6MW9veqLT-dNZ-h-nVyxsC7jIWKNUAX1NIfH_5xsbxoyVDEBFoKuwVII3UBNW7ZtJcb86D1yqu1Xwyxk4YPmaRICTBwFKdNaCRxdV5mm1vlkfTOsRY2R_FPc4pU5Sw1xAnaHQvWIHcN8dSWB9EmpNeK7Hw", cat: "Culinary", title: "The Art of Plating"}
];

export const EVENT_SERVICES: EventService[] = [
  {
    title: "Corporate Events",
    description: "Impress clients in our exclusive private lounges with bespoke catering.",
    icon: "apartment",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPkpPCNOOZxX66Wajc-MoodxyNLpfiMStrVyTUlRDw_Bco2uwYgGohAEC9Fwvfd5zZjRuuk6acgfnAflm9_IYW1LcAqN2Cb2ZOzTGBEccOFye2ARDC3DzGlB8pLeetWmUvvL3RObEMT1IGE8hN_Zft9LK942yjiwL6IqaT5TSAXo8-zyrSQ7MdWfK2ceFeOthAmXRWj_f_j6j3WkamP_vKerZX61r5xhjMhe-34OKr8lB6np1v4F4a-_EgIhJjzQn4WPYTH43Q2Q"
  },
  {
    title: "Birthdays & Parties",
    description: "Unforgettable nights with curated DJ sets and custom celebrations.",
    icon: "celebration",
    featured: true,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOq0NrB-nAk8XJaA4TT2ZfAwrJ8iDJzMVi6-z2EtWRi9KRzb5JnMUa977i_3vHs-0mUDtuNCddTOMOEUpdLaNX5IgKbtfC7UL_Q5S-neuFE2yykNpcVy6I1Rw6qyzfoo2d1Bu2W1ZYEcgc_cQUw2S2zYsqZaVT1kICXHgcWusTv3Yd1W1Oji4W4fpwHUaX2wbVhlWPqgQIGYmucCK7P998DijflVvz-AMxgZ2yF-NEIcKqCKTeVI3-lHmNHPU7RC5qlOwfJLy3gA"
  },
  {
    title: "Private Dining",
    description: "Intimate culinary journeys for anniversaries and special occasions.",
    icon: "restaurant_menu",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiXbMDvlRQDWll5DqcbAyFyHeE6nLMDg4UYteFppgXjQYNWDcQa67xRg8qMghJ-4NqfBzq6JBiCAvbYNbDQD3BheMMFgJ6Pi4_RS4-eaohf-fBNNh1WJTFIfS8AoejGgWkOn1F0GgmtrZDdiCqrvTSAGa3QmP6EQ7alpb2cqYmX7rnKdagV0tGMMcZsjq6uG3vawVnU8kmkPTmm52iOAnxQNB9rq2Gf7whxm7D0zshn0MC0_L5Xb_RLNQAdcwOLWUJxu1WQIBjhQ"
  }
];
