/**
 * Customer rating metadata returned for a product.
 */
export interface ProductRating {
  rate: number;
  count: number;
}

/**
 * Product representation from the Fake Store API.
 */
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
}
