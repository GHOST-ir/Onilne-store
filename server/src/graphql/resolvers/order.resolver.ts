import { Product } from "../../models/Product";
import { Order } from "../../models/Order";

type CreateOrderItemInput = {
  productId: string;
  quantity: number;
};

type CreateOrderArgs = {
  input: {
    customerName: string;
    customerPhone: string;
    items: CreateOrderItemInput[];
  };
};

type OrderParent = {
  _id: unknown;
};

export const orderResolvers = {
  Query: {
    orders: async () => {
      return Order.find()
        .populate({
          path: "items.product",
          populate: {
            path: "category"
          }
        })
        .sort({ createdAt: -1 });
    },

    order: async (_parent: unknown, args: { id: string }) => {
      return Order.findById(args.id).populate({
        path: "items.product",
        populate: {
          path: "category"
        }
      });
    }
  },

  Mutation: {
    createOrder: async (_parent: unknown, args: CreateOrderArgs) => {
      const { customerName, customerPhone, items } = args.input;

      if (!items.length) {
        throw new Error("Order must have at least one item");
      }

      const orderItems = [];
      let totalAmount = 0;

      for (const item of items) {
        if (item.quantity <= 0) {
          throw new Error("Quantity must be greater than zero");
        }

        const product = await Product.findById(item.productId);

        if (!product) {
          throw new Error(`Product not found: ${item.productId}`);
        }

        if (product.stock < item.quantity) {
          throw new Error(`Not enough stock for product: ${product.title}`);
        }

        const itemTotal = product.price * item.quantity;
        totalAmount += itemTotal;

        orderItems.push({
          product: product._id,
          quantity: item.quantity,
          price: product.price
        });
      }

      const order = await Order.create({
        customerName,
        customerPhone,
        items: orderItems,
        totalAmount,
        paymentStatus: "pending"
      });

      return order.populate({
        path: "items.product",
        populate: {
          path: "category"
        }
      });
    },

    payOrder: async (_parent: unknown, args: { orderId: string }) => {
      const order = await Order.findById(args.orderId);

      if (!order) {
        throw new Error("Order not found");
      }

      if (order.paymentStatus === "paid") {
        throw new Error("Order is already paid");
      }

      for (const item of order.items) {
        const product = await Product.findById(item.product);

        if (!product) {
          throw new Error("Product not found while paying order");
        }

        if (product.stock < item.quantity) {
          throw new Error(`Not enough stock for product: ${product.title}`);
        }

        product.stock -= item.quantity;
        await product.save();
      }

      order.paymentStatus = "paid";
      await order.save();

      return order.populate({
        path: "items.product",
        populate: {
          path: "category"
        }
      });
    }
  },

  Order: {
    id: (parent: OrderParent) => String(parent._id)
  }
};
