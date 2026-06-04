import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  title: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
  brand: string;
  category: mongoose.Types.ObjectId;
  specs: Record<string, string>;
  isFeatured: boolean;
}

const productSchema = new Schema<IProduct>(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    slug: {
      type: String,
      required: true,
      unique: true
    },

    description: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true
    },

    images: [
      {
        type: String
      }
    ],

    stock: {
      type: Number,
      default: 0
    },

    brand: {
      type: String
    },

    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },

    specs: {
      type: Map,
      of: String
    },

    isFeatured: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

export const Product = mongoose.model<IProduct>("Product", productSchema);
