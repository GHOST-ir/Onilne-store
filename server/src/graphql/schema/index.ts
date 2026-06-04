import { categoryTypeDefs } from "./category.typeDefs";
import { productTypeDefs } from "./product.typeDefs";
import { orderTypeDefs } from "./order.typeDefs";

const baseTypeDefs = /* GraphQL */ `
  type Query {
    healthCheck: String!
  }

  type Mutation {
    _empty: String
  }
`;

export const typeDefs = [
  baseTypeDefs,
  categoryTypeDefs,
  productTypeDefs,
  orderTypeDefs
];
