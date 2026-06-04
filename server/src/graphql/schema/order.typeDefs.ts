export const orderTypeDefs = /* GraphQL */ `
  enum PaymentStatus {
    pending
    paid
  }

  type OrderItem {
    product: Product!
    quantity: Int!
    price: Float!
  }

  type Order {
    id: ID!
    customerName: String!
    customerPhone: String!
    items: [OrderItem!]!
    totalAmount: Float!
    paymentStatus: PaymentStatus!
    createdAt: String!
    updatedAt: String!
  }

  input CreateOrderItemInput {
    productId: ID!
    quantity: Int!
  }

  input CreateOrderInput {
    customerName: String!
    customerPhone: String!
    items: [CreateOrderItemInput!]!
  }

  extend type Query {
    orders: [Order!]!
    order(id: ID!): Order
  }

  extend type Mutation {
    createOrder(input: CreateOrderInput!): Order!
    payOrder(orderId: ID!): Order!
  }
`;
