export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type ProductSpec = {
  key: string;
  value: string;
};

export type Product = {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
  brand: string;
  category: Category;
  specs: ProductSpec[];
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
};
