import { Category } from "../../models/Category";
import { slugify } from "../../utils/slugify";

type CreateCategoryArgs = {
  input: {
    name: string;
  };
};

export const categoryResolvers = {
  Query: {
    categories: async () => {
      return Category.find().sort({ createdAt: -1 });
    }
  },

  Mutation: {
    createCategory: async (_parent: unknown, args: CreateCategoryArgs) => {
      const slug = slugify(args.input.name);

      const existingCategory = await Category.findOne({ slug });

      if (existingCategory) {
        throw new Error("Category already exists");
      }

      const category = await Category.create({
        name: args.input.name,
        slug
      });

      return category;
    }
  },

  Category: {
    id: (parent: { _id: unknown }) => String(parent._id)
  }
};
