import { db } from '../firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { FirestoreProduct, Product } from '../types';

/**
 * Fetch published products for a specific category
 */
export const getPublishedProducts = async (categorySlug: string): Promise<Product[]> => {
  try {
    const productsRef = collection(db, 'products');
    const q = query(
      productsRef,
      where('categorySlug', '==', categorySlug),
      where('isPublished', '==', true)
    );
    
    const snapshot = await getDocs(q);
    const products: Product[] = snapshot.docs.map(doc => {
      const data = doc.data() as FirestoreProduct;
      return {
        id: data.id,
        name: data.name,
        nameAr: data.nameAr,
        description: data.description,
        descriptionAr: data.descriptionAr,
        image: data.imageUrls[0] || '', // Use first image as main image
        price: data.price,
        priceAr: data.priceAr,
        features: data.features,
        featuresAr: data.featuresAr,
        // Additional data for extended display
        imageUrls: data.imageUrls,
        videoUrls: data.videoUrls,
      } as Product;
    });
    
    // Sort by createdAt manually (client-side)
    products.sort((a, b) => {
      const aTime = (a as any).createdAt?.toMillis?.() || 0;
      const bTime = (b as any).createdAt?.toMillis?.() || 0;
      return bTime - aTime; // Descending order (newest first)
    });
    
    return products;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

/**
 * Convert Firestore product to Product type
 */
export const firestoreProductToProduct = (firestoreProduct: FirestoreProduct): Product => {
  return {
    id: firestoreProduct.id,
    name: firestoreProduct.name,
    nameAr: firestoreProduct.nameAr,
    description: firestoreProduct.description,
    descriptionAr: firestoreProduct.descriptionAr,
    image: firestoreProduct.imageUrls[0] || '',
    price: firestoreProduct.price,
    priceAr: firestoreProduct.priceAr,
    features: firestoreProduct.features,
    featuresAr: firestoreProduct.featuresAr,
  };
};
