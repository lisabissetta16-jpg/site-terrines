/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'poissons' | 'crustaces' | 'coquillages' | 'coffrets';
  badge?: string;
  ingredients: string;
  weight: string;
  origin: string;
  conservation: string;
}

export interface BoxConfig {
  size: 3 | 5 | 7;
  items: Product[];
  price: number;
}

export interface CartItem {
  id: string; // product ID or unique custom box ID ("custom-box-TIMESTAMP")
  type: 'product' | 'box';
  product?: Product;
  boxDetails?: {
    size: number;
    items: { product: Product; quantity: number }[];
    totalCost: number;
  };
  quantity: number;
  price: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number; // 1 to 5
  comment: string;
  date: string;
  productId: string; // "all" for general site reviews, or product ID
}

export interface OrderInfo {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  postalCode: string;
  city: string;
  status: 'pending' | 'shipped' | 'delivered';
  trackingNumber?: string;
  items: CartItem[];
  totalPrice: number;
  orderDate: string;
}
