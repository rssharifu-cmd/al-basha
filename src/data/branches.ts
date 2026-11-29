import { BranchConfig } from '../types/restaurant';

export const ACTIVE_BRANCH_ID = 'muruj-al-amir';

export const BRANCHES: BranchConfig[] = [
  {
    id: 'muruj-al-amir',
    isActiveRelease: true,
    name: {
      ar: 'مطعم الباشا',
      en: 'Al Basha Restaurant',
    },
    branchName: {
      ar: 'فرع مروج الأمير',
      en: 'Muruj Al Amir Branch',
    },
    city: {
      ar: 'تبوك، المملكة العربية السعودية',
      en: 'Tabuk, Saudi Arabia',
    },
    address: {
      ar: 'شارع البازعي، حي مروج الأمير، تبوك 47311',
      en: 'Al Bazaei Street, Muruj Al Amir, Tabuk 47311',
    },
    postalCode: '47311',
    telephoneDisplay: '+966 14 422 4004',
    telephoneHref: 'tel:+966144224004',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Al+Basha+Restaurant+Muruj+Al+Amir+Tabuk&query_place_id=ChIJuwtYdmmzqRUROzKubpvPwSM',
    googlePlaceId: 'ChIJuwtYdmmzqRUROzKubpvPwSM',
    wazeUrl:
      'https://www.waze.com/live-map/directions?to=place.ChIJuwtYdmmzqRUROzKubpvPwSM',
    restaurantGuruUrl:
      'https://ru.restaurantguru.com/mtam-albasha-fra-almrwj-alamyr-Tabuk',
    hungerStationUrl:
      'https://hungerstation.com/sa-ar/restaurants/regions/%D8%AA%D8%A8%D9%88%D9%83/%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%B2%D9%87/albasha-restaurants-116837',
    coordinates: {
      lat: 28.3998,
      lng: 36.5715,
    },
    services: [
      { ar: 'جلسات داخلية للعائلات والأفراد', en: 'Dine-in Seating' },
      { ar: 'طلبات خارجية واستلام من الفرع', en: 'Takeaway & Branch Pickup' },
    ],
    openingHours: [
      {
        id: 'regular',
        days: {
          ar: 'السبت – الخميس',
          en: 'Sat – Thu',
        },
        hours: {
          ar: '11:00 صباحاً – 01:00 بعد منتصف الليل',
          en: '11:00 – 01:00',
        },
        pendingConfirmation: false,
      },
      {
        id: 'friday',
        days: {
          ar: 'الجمعة',
          en: 'Friday',
        },
        hours: {
          ar: '13:15 ظهراً – 01:00 بعد منتصف الليل',
          en: '13:15 – 01:00',
        },
        pendingConfirmation: true,
      },
    ],
  },
];

export function getActiveBranch(branchId: string = ACTIVE_BRANCH_ID): BranchConfig {
  const active = BRANCHES.find((b) => b.id === branchId && b.isActiveRelease);
  return active ?? BRANCHES[0];
}
