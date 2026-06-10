/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  image: string;
  badge?: string;
  details?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  emailAddress: string;
  streetAddress: string;
  city: string;
  state: string;
  zip: string;
}

export interface UserSession {
  loggedIn: boolean;
  email?: string;
  fullName?: string;
}

export type ViewMode = "home" | "checkout" | "auth";
