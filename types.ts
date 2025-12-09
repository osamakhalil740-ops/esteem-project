export type Language = 'en' | 'ar';

export interface Translation {
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
    categories: string;
    cta: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    tagline: string;
  };
  whyUs: {
    title: string;
    items: string[];
  };
  about: {
    title: string;
    description: string;
    vision: { title: string; text: string };
    mission: { title: string; text: string };
    values: { title: string; text: string };
  };
  services: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      features: string[];
    }>;
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      phone: string;
      message: string;
      submit: string;
    };
    info: {
      phone: string;
      email: string;
      address: string;
      whatsapp: string;
    };
  };
  footer: {
    rights: string;
  };
  categories: {
    title: string;
    subtitle: string;
    viewAll: string;
    explore: string;
    backToCategories: string;
    filterBy: string;
    sortBy: string;
    allItems: string;
    contactTitle: string;
    selectCategory: string;
    paints: {
      name: string;
      shortDesc: string;
      description: string;
      filterColor: string;
      filterType: string;
      filterBrand: string;
    };
    cars: {
      name: string;
      shortDesc: string;
      description: string;
      filterType: string;
      filterBrand: string;
      specifications: string;
    };
    bedding: {
      name: string;
      shortDesc: string;
      description: string;
      filterType: string;
      filterSize: string;
      filterMaterial: string;
    };
    restaurants: {
      name: string;
      shortDesc: string;
      description: string;
      filterCuisine: string;
      filterLocation: string;
      menu: string;
      rating: string;
    };
    clothes: {
      name: string;
      shortDesc: string;
      description: string;
      filterGender: string;
      filterType: string;
      filterSize: string;
    };
    shoes: {
      name: string;
      shortDesc: string;
      description: string;
      filterType: string;
      filterSize: string;
      filterBrand: string;
    };
  };
}

// Backend Types
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  createdAt: any; // Firestore Timestamp
}

export interface AdminUser {
  email: string;
  role: 'admin' | 'super-admin';
  createdAt: any; // Firestore Timestamp
  createdBy?: string;
}

export type MessageStatus = 'new' | 'read' | 'replied' | 'archived';

export interface MessageFilter {
  status?: MessageStatus;
  searchQuery?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

// Category Types
export interface CategoryItem {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
  description: string;
  descriptionAr: string;
  shortDesc: string;
  shortDescAr: string;
  icon: string;
  heroImage: string;
  color: string;
  gradient: string;
}

export interface Product {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  image: string;
  price?: string;
  priceAr?: string;
  features?: string[];
  featuresAr?: string[];
  specifications?: { key: string; keyAr: string; value: string; valueAr: string }[];
  category?: string;
  brand?: string;
  color?: string;
  type?: string;
  size?: string;
  rating?: number;
  imageUrls?: string[];
  videoUrls?: string[];
}

// Firestore Product (Database Structure)
export interface FirestoreProduct {
  id: string;
  categoryId: string;
  categorySlug: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  imageUrls: string[];
  videoUrls: string[];
  price?: string;
  priceAr?: string;
  features?: string[];
  featuresAr?: string[];
  isPublished: boolean;
  createdBy: string;
  createdAt: any; // Firestore Timestamp
  updatedAt: any; // Firestore Timestamp
}

// Upload file type
export interface UploadFile {
  file: File;
  preview: string;
  type: 'image' | 'video';
  uploadProgress?: number;
}