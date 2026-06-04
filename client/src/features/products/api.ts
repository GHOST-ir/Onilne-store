import { graphqlRequest } from "../../lib/graphql";
import type { Product } from "./types";

type ProductsQueryData = {
  products: Product[];
};

export type GetProductsVariables = {
  search?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
};

const PRODUCTS_QUERY = /* GraphQL */ `
  query Products(
    $search: String
    $category: String
    $brand: String
    $minPrice: Float
    $maxPrice: Float
    $page: Int
    $limit: Int
  ) {
    products(
      search: $search
      category: $category
      brand: $brand
      minPrice: $minPrice
      maxPrice: $maxPrice
      page: $page
      limit: $limit
    ) {
      id
      title
      slug
      description
      price
      images
      stock
      brand
      isFeatured
      createdAt
      updatedAt
      category {
        id
        name
        slug
      }
      specs {
        key
        value
      }
    }
  }
`;

export async function getProducts(variables: GetProductsVariables = {}) {
  const data = await graphqlRequest<ProductsQueryData, GetProductsVariables>(
    PRODUCTS_QUERY,
    variables
  );

  return data.products;
}
