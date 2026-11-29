export type Locale = 'ar' | 'en';

export type MenuCategoryId =
  | 'appetizers-salads'
  | 'rotisserie-stews'
  | 'soups'
  | 'shawarma-sandwiches'
  | 'family-meals'
  | 'grills'
  | 'tagines'
  | 'seafood'
  | 'rice'
  | 'fresh-juices';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface MenuCategory {
  id: MenuCategoryId;
  name: BilingualText;
  description: BilingualText;
  featuredImage: string;
}

export interface MenuItem {
  id: string;
  categoryId: MenuCategoryId;
  name: BilingualText;
  description?: BilingualText;
  imagePath: string;
  sourceUrl: string;
  referencePriceSar: number;
  available: boolean;
  featured?: boolean;
  familyHighlight?: boolean;
}

export type GalleryKind = 'interior' | 'food' | 'beverage';

export interface GalleryPhoto {
  id: string;
  kind: GalleryKind;
  title: BilingualText;
  alt: BilingualText;
  imagePath: string;
  sourceUrl: string;
}

export interface BranchHours {
  id: string;
  days: BilingualText;
  hours: BilingualText;
  pendingConfirmation?: boolean;
}

export interface BranchConfig {
  id: string;
  isActiveRelease: boolean;
  name: BilingualText;
  branchName: BilingualText;
  city: BilingualText;
  address: BilingualText;
  postalCode: string;
  telephoneDisplay: string;
  telephoneHref: string;
  googleMapsUrl: string;
  googlePlaceId: string;
  wazeUrl: string;
  restaurantGuruUrl: string;
  hungerStationUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  services: BilingualText[];
  openingHours: BranchHours[];
}

export interface AssetManifestEntry {
  id: string;
  kind: 'brand' | 'gallery' | 'menu';
  localPath: string | null;
  sourceUrl: string;
  status: 'downloaded' | 'failed';
  bytes?: number;
  error?: string;
}
