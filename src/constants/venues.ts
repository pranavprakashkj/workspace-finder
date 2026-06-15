export interface Review {
  reviewerName: string;
  role: string;
  rating: number;
  timeAgo: string;
  comment: string;
  avatarText: string;
  images?: string[];
}

export interface Venue {
  id: string;
  name: string;
  type: 'Coworking' | 'Cafe' | 'Quiet Zone';
  rating: number;
  reviewsCount: number;
  distance: string;
  area: string;
  address: string;
  wifiSpeed: string;
  occupancyStatus: 'Plenty of Seats' | 'Moderately Busy' | 'Nearly Full' | 'Open Now';
  occupancyColor: 'success' | 'warning' | 'danger' | 'success';
  about: string;
  image: string;
  gallery: string[];
  amenities: { name: string; icon: string; detail: string }[];
  reviews: Review[];
  latitude: number; // percentage positions for styled-components map simulation
  longitude: number;
  markerIcon: string;
  saved: boolean;
  busynessData: number[]; // 12 numbers representing hours from 8 AM to 7 PM
}

export const MOCK_VENUES: Venue[] = [
  {
    id: 'kinetic-hub',
    name: 'The Kinetic Hub',
    type: 'Coworking',
    rating: 4.9,
    reviewsCount: 124,
    distance: '0.4 mi',
    area: 'Midtown Innovation District',
    address: 'Midtown Innovation District, London, Floor 14',
    wifiSpeed: '450 Mbps',
    occupancyStatus: 'Plenty of Seats',
    occupancyColor: 'success',
    about: 'Designed specifically for the flow state. Located in the heart of the Shoreditch business district, our floor-14 sanctuary combines high-performance technology with organic design elements. Whether you need a focused sprint in our soundproofed booths or a collaborative afternoon in the atrium, our spaces adapt to your professional rhythm.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3InIJBQ6hBJm8I3ni8WsxVsUkWAUuNglsqfi0Vyo3bzc2khPnEYzmvR_C9_GitdbMMwKJOGCw-x9KdmnoX4x8Uy3CX4uE1DIXMr0zDJy29TeSpvFS_g6jvMQRWg6ZN5Rl15OfUqVFA8hGGSAsxQHDiLLuIqCRzfhKIqnmvlZDpVreT_U2DIoEf3fDz-dSKk2mK66WmYmMLVb1YR_ccfAyPgcKhdencpg4HgbucGUSTI2BoRDffbiV1j_mx0JtgPyHoT-m2Pkh',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCK6hmX4jej9Otc6RSDTTJdqnUQr7hnNyBaL4PVYR15XTyE5EczQ3gY9CIqRvd6jiUGG8Zw3L1dM4ohIMbbDXNozG-DyC746GG6OEcEBe6gDHdOCp3Q07vOfHN6Hp3N_hQpSvKITb7y8hNNfL-ZVPDNUkbarrFsckMvhM368U-CYVeJZ4txdrfoyQ2bOEk1TLzQrvGpI1JJiYt5Rv8bINUJ0JOJCdkworILCDH8yzNazJLwfk14_wfTnutPPPNo8RR23DwPjfWi',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCcO6CkYW2I8MNphpnV7lpuPxULO0T0bGe85JPO5OkJpRkVUJJ4DFNR-SMa9UQCrt9P-m4s6i-mLJWaWU2y3xvraNKRXAVgFkyGTl84zCB8fj8TjoExzj-ilCOnUyJOEzEnSYbvq8eAna20x9-cewdjFI98pJ1IvR9h7zJDlPk2nk_RW2Ejz1UCNwcAOEOAV3BPgVrJVQTqru9jSHhNughjzvigtO27OSvBtLc3kShRVEZXK3Bj1n4wpK-_8It0zZmaQS3ORIwz',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDIJj25zqOqrfCZFUWemFjRu4azRQjOEis8o9K5Jf-gCwT7odcYjZjgJhRcwU1L-C67DxPaTim1a9ExopV93ptKRyB34-8jTF-UKmIpcCbX4fp8HYMXdnzn7L6B1gXGSS2IlHZ5qVYUDbpDGfjKO60VaT5isbykX_iwxnNAQTdLonNuFnaYbOmdAC0MJ4lnzOVVu9Lowpfc1JUCNu6bAX_ggUI9QaGS0JbWMoAvQqjH6SV8-My2o0q_eWD6rOy_efzRhUMXcj6r',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAfc1rngHI0z5mWTWlnWuhaVDZSEcsvP9UNQYuuzN5i2cW6g-Q4Uk6lEybwmraHYMrUEKK4jAWBnaOa6EPgnhz_p6-w996kXcA8At5lRL3D3_qcGN_sNkH7xx61_KyOOQN35jb-UXpa8R2uozj6ckRwXicWToIwID-HB8ZrAEqyeRnHLjV3G2XWCC1IS1g-pXGzYxaHd1eLsRURIeoEEf9VIoLUEpfL8hPuX-uahwxfTuwDPItViw1ceKi7mHE696NIUZ5LICEt'
    ],
    amenities: [
      { name: 'Giga-WiFi', icon: 'wifi_tethering', detail: '1.2 Gbps Dedicated' },
      { name: 'Ergonomic', icon: 'chair_alt', detail: 'Herman Miller Chairs' },
      { name: 'Private Booths', icon: 'meeting_room', detail: 'Soundproofed' },
      { name: 'Barista Bar', icon: 'coffee', detail: 'Unlimited Brews' }
    ],
    reviews: [
      {
        reviewerName: 'Marcus Sterling',
        role: 'Software Engineer',
        rating: 5,
        timeAgo: '2 days ago',
        comment: 'The internet speed here is genuinely insane. I was able to push several Docker images in seconds. The coffee is top-tier too.',
        avatarText: 'MS',
        images: [
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCzqHla_2IksoCNmpFYSL2y9dDsJxbQkgkHR9zhPDbr10B46hSSHZVfh9JEkg46z5a_OEwOVTMKdUevSfGbd_x02EkCiFqKapimcmJUzgpGx2z9CRkJwh_2-DcPweoN5MUizVeDAKrB5sC80tq07mJ_auP1-qdmpaLe0il7OJseTP0OiB9vBmKl4sxzu-pQURPvUqkdiOcyy8TqBE6jpTJKOIcufbp5iVH_kidgQ_69imQZWzsqRN0wxJ_7VtAjq8N9nZkM23GB',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDVGTfWG6aDQou7AlwKE0wbbQpahXt3-_ALiQWdxs8wmbt2RS3Xqar77ExYrjJ5Gno41wfkOmWHc7x2zcoRIwjQpxEOhLStC9xGAC0tvlRxogjBpk2eM6VUJ7BMlAUxzTboGHAbLXfja9UQ3_QpsraiZckOaqlA_96NApeCNb6-gaWyguMmluYxMNdxc37_mepUKDUfoi6-mf_TRl7XlAm3VrFH0Vn4wj0OPma21WuDjvHrRGmKitAIVVqFvG7BN3roj8_EfGi0'
        ]
      },
      {
        reviewerName: 'Angela Liu',
        role: 'Product Designer',
        rating: 4,
        timeAgo: '1 week ago',
        comment: 'Found the focus booths perfect for deep work sessions. The air quality and lighting are surprisingly comfortable for 6+ hour stays.',
        avatarText: 'AL'
      }
    ],
    latitude: 40,
    longitude: 50,
    markerIcon: 'rocket_launch',
    saved: true,
    busynessData: [20, 35, 60, 85, 95, 80, 70, 55, 40, 30, 20, 10]
  },
  {
    id: 'brew-byte',
    name: 'Brew & Byte',
    type: 'Cafe',
    rating: 4.7,
    reviewsCount: 89,
    distance: '0.8 mi',
    area: 'Downtown District',
    address: '102 Broadway St, New York, NY',
    wifiSpeed: '85 Mbps',
    occupancyStatus: 'Moderately Busy',
    occupancyColor: 'warning',
    about: 'A cozy, high-end boutique cafe with warm amber lighting and exposed brick walls. Industrial-style hanging pendant lights illuminate dark wood tables where people are working on laptops. The scene is intimate and welcoming, featuring a premium espresso machine and minimalist decor.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbfr_I1RVGuZscs8VxptilXfZTmVMfc54_9e0Sk9BzptQ17-urDR6eqlau9Fzori7pPslR5vRFgHmrGSk79HawQ-bPOAYJLzBP6VnbejnlrR8hz3LXvzwjT2x0ruNKt0mPFwYDI60BHoFp_pTT9JyeQCXVt61pdb-4YorD9NDO46CFy3LSYdHpW5rrJlETyUv-31C0q3yuNLb_Nwwcjg8kLsMZNhH-q_GC0epnhQlsSbZsKr6-AiwxUF-GBulymeQGGlGJI4Gb',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCbfr_I1RVGuZscs8VxptilXfZTmVMfc54_9e0Sk9BzptQ17-urDR6eqlau9Fzori7pPslR5vRFgHmrGSk79HawQ-bPOAYJLzBP6VnbejnlrR8hz3LXvzwjT2x0ruNKt0mPFwYDI60BHoFp_pTT9JyeQCXVt61pdb-4YorD9NDO46CFy3LSYdHpW5rrJlETyUv-31C0q3yuNLb_Nwwcjg8kLsMZNhH-q_GC0epnhQlsSbZsKr6-AiwxUF-GBulymeQGGlGJI4Gb'
    ],
    amenities: [
      { name: 'Stable WiFi', icon: 'wifi', detail: '85 Mbps Verified' },
      { name: 'Power Outlets', icon: 'power', detail: 'At window seats' },
      { name: 'Fine Pastries', icon: 'bakery_dining', detail: 'Baked daily' },
      { name: 'Specialty Coffee', icon: 'local_cafe', detail: 'Single origin' }
    ],
    reviews: [
      {
        reviewerName: 'John Doe',
        role: 'Freelance Writer',
        rating: 5,
        timeAgo: '3 days ago',
        comment: 'Great espresso, fast internet. The music is a bit loud but headphones solve that. Definitely coming back.',
        avatarText: 'JD'
      }
    ],
    latitude: 55,
    longitude: 35,
    markerIcon: 'local_cafe',
    saved: true,
    busynessData: [15, 30, 45, 65, 75, 85, 90, 70, 50, 40, 25, 10]
  },
  {
    id: 'nexus-hub',
    name: 'The Nexus Hub',
    type: 'Coworking',
    rating: 4.8,
    reviewsCount: 76,
    distance: '1.2 mi',
    area: 'Tech Plaza',
    address: 'Shibuya City, Tokyo, Japan',
    wifiSpeed: '210 Mbps',
    occupancyStatus: 'Open Now',
    occupancyColor: 'success',
    about: 'An expansive industrial-style coworking loft with high ceilings and white-painted brick. The space is filled with ergonomic workstations, communal lounges, and glass-walled meeting rooms. A bright, airy atmosphere created by large skylights and minimalist furniture.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1wwDMtsJSkv6JMKOOXrXtGOBgUBHYgfy8o8yz0quIhhwlw3--rik6fNmP6ek4rd6JHLCMqoIMhvKLuEn7ETo21X-bdnFAQv9ZQv1ocoRwbQ0T_9zRygU2bzfX6daEl1ZOzg3LUMzJgqVPRRh91jwWUBC3f4Gv-0kG3Am5TL6NWa4QafaiI8j8nbberqX20cvU2LuhJew9VtRpwSzhiIJMzN9zAuCkO-9ZNYYJR2rtBTFU212_Zp__vDFFDLsWZ6qTvtKkrXnq',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD1wwDMtsJSkv6JMKOOXrXtGOBgUBHYgfy8o8yz0quIhhwlw3--rik6fNmP6ek4rd6JHLCMqoIMhvKLuEn7ETo21X-bdnFAQv9ZQv1ocoRwbQ0T_9zRygU2bzfX6daEl1ZOzg3LUMzJgqVPRRh91jwWUBC3f4Gv-0kG3Am5TL6NWa4QafaiI8j8nbberqX20cvU2LuhJew9VtRpwSzhiIJMzN9zAuCkO-9ZNYYJR2rtBTFU212_Zp__vDFFDLsWZ6qTvtKkrXnq'
    ],
    amenities: [
      { name: 'Fiber WiFi', icon: 'wifi', detail: '210 Mbps stable' },
      { name: 'Printing', icon: 'print', detail: 'Free b/w prints' },
      { name: 'Coffee', icon: 'coffee', detail: 'Unlimited drip coffee' },
      { name: 'Ergonomic Chair', icon: 'chair_alt', detail: 'Comfortable seating' }
    ],
    reviews: [
      {
        reviewerName: 'Hiroshi Sato',
        role: 'Data Scientist',
        rating: 4,
        timeAgo: '4 days ago',
        comment: 'Spacious place with lots of natural light. Power sockets are everywhere. Fast WiFi.',
        avatarText: 'HS'
      }
    ],
    latitude: 20,
    longitude: 60,
    markerIcon: 'business_center',
    saved: false,
    busynessData: [10, 25, 40, 50, 60, 70, 75, 80, 60, 45, 30, 15]
  },
  {
    id: 'solitude-station',
    name: 'Solitude Station',
    type: 'Quiet Zone',
    rating: 4.7,
    reviewsCount: 43,
    distance: '2.1 mi',
    area: 'Uptown Arts',
    address: 'Uptown Arts, Chicago, IL',
    wifiSpeed: '120 Mbps',
    occupancyStatus: 'Moderately Busy',
    occupancyColor: 'warning',
    about: 'An ultra-modern private study lounge designed as a quiet zone. It features sound-dampening acoustic panels in geometric patterns on the walls, individual work pods with warm task lighting, and premium leather seating. The environment is calm and serene, perfect for heads-down focused tasks.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJAaSabepFwYfs-yp5yDdnwH04X5rpdSUesrn3vEZ-tS8e54x5U077flgwhikmy447uRLD2TO4iExacKZHiOow3ufBZxgMTZTyp-ir1VRdmMhH3Jqghqte8VBhgiJn7fJjhFpwAigs5-4vRcVwP2SmMdUs08077TZqyBMdusb2DXK3Wsg5bcz7L8_VkdgrJ7mmtEWwGPMOwC_DlnMcSvDRSp_WCifk21mOXFuSGprQEu7cQjk0wHctOqF1i1ac2dhwSjGu3cLr',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJAaSabepFwYfs-yp5yDdnwH04X5rpdSUesrn3vEZ-tS8e54x5U077flgwhikmy447uRLD2TO4iExacKZHiOow3ufBZxgMTZTyp-ir1VRdmMhH3Jqghqte8VBhgiJn7fJjhFpwAigs5-4vRcVwP2SmMdUs08077TZqyBMdusb2DXK3Wsg5bcz7L8_VkdgrJ7mmtEWwGPMOwC_DlnMcSvDRSp_WCifk21mOXFuSGprQEu7cQjk0wHctOqF1i1ac2dhwSjGu3cLr'
    ],
    amenities: [
      { name: 'Quiet Zone', icon: 'volume_off', detail: 'Silent environment' },
      { name: 'Climate Control', icon: 'ac_unit', detail: 'Individually regulated' },
      { name: 'Ergonomic Pod', icon: 'chair_alt', detail: 'Privacy partitions' },
      { name: 'Secure Wi-Fi', icon: 'vpn_lock', detail: 'Encrypted network' }
    ],
    reviews: [
      {
        reviewerName: 'Clara Oswald',
        role: 'Research Analyst',
        rating: 5,
        timeAgo: '2 weeks ago',
        comment: 'Absolutely perfect for writing reports. No distractions, silent neighbors. Speed is decent.',
        avatarText: 'CO'
      }
    ],
    latitude: 70,
    longitude: 25,
    markerIcon: 'volume_off',
    saved: true,
    busynessData: [5, 10, 20, 45, 60, 50, 40, 55, 65, 30, 15, 5]
  }
];
