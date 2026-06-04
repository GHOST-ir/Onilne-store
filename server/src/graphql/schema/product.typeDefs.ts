export const productTypeDefs = /* GraphQL */ `
  type ProductSpec {
    key: String!
    value: String!
  }

  input ProductSpecInput {
    key: String!
    value: String!
  }

  type Product {
    id: ID!
    title: String!
    slug: String!
    description: String!
    price: Float!
    images: [String!]!
    stock: Int!
    brand: String!
    category: Category!
    specs: [ProductSpec!]!
    isFeatured: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  input CreateProductInput {
    title: String!
    description: String!
    price: Float!
    images: [String!]
    stock: Int
    brand: String!
    categoryId: ID!
    specs: [ProductSpecInput!]
    isFeatured: Boolean
  }

  extend type Query {
    products(
      search: String
      category: String
      brand: String
      minPrice: Float
      maxPrice: Float
      page: Int
      limit: Int
    ): [Product!]!

    featuredProducts: [Product!]!
    product(slug: String!): Product
  }

  extend type Mutation {
    createProduct(input: CreateProductInput!): Product!
  }
`;
