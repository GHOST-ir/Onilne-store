import { categoryResolvers } from "./category.resolver";
import { productResolvers } from "./product.resolver";
import { orderResolvers } from "./order.resolver";

export const resolvers = {
  Query: {
    healthCheck: () => "Server is healthy 🚀",
    ...categoryResolvers.Query,
    ...productResolvers.Query,
    ...orderResolvers.Query
  },

  Mutation: {
    ...categoryResolvers.Mutation,
    ...productResolvers.Mutation,
    ...orderResolvers.Mutation
  },

  Category: {
    ...categoryResolvers.Category
  },

  Product: {
    ...productResolvers.Product
  },

  Order: {
    ...orderResolvers.Order
  }
};
