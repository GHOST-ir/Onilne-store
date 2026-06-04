import { Product } from "../../models/Product";
import { Category } from "../../models/Category";
import { slugify } from "../../utils/slugify";

export const productResolvers = {
  Query: {
    // پیاده‌سازی کوئری محصولات با قابلیت فیلتر، جستجو و صفحه‌بندی
    products: async (
      _: any,
      { search, category, brand, minPrice, maxPrice, page = 1, limit = 12 }: any
    ) => {
      const query: any = {};

      // جستجو در عنوان محصول (Case-insensitive)
      if (search) {
        query.title = { $regex: search, $options: "i" };
      }

      // فیلتر بر اساس برند
      if (brand) {
        query.brand = { $regex: brand, $options: "i" };
      }

      // فیلتر بر اساس محدوده قیمت
      if (minPrice !== undefined || maxPrice !== undefined) {
        query.price = {};
        if (minPrice !== undefined) query.price.$gte = minPrice;
        if (maxPrice !== undefined) query.price.$lte = maxPrice;
      }

      // فیلتر بر اساس اسلاگ دسته‌بندی
      if (category) {
        const foundCategory = await Category.findOne({ slug: category });
        if (foundCategory) {
          query.category = foundCategory._id;
        } else {
          // اگر دسته‌بندی پیدا نشد، یک آرایه خالی برگردان
          return [];
        }
      }

      const skip = (page - 1) * limit;

      return await Product.find(query)
        .populate("category")
        .sort({ createdAt: -1 }) // جدیدترین‌ها اول
        .skip(skip)
        .limit(limit);
    },

    featuredProducts: async () => {
      return await Product.find({ isFeatured: true }).populate("category").limit(10);
    },

    product: async (_: any, { slug }: { slug: string }) => {
      return await Product.findOne({ slug }).populate("category");
    },
  },

  Mutation: {
    createProduct: async (_: any, { input }: any) => {
      const slug = slugify(input.title);
      const product = new Product({
        ...input,
        slug,
        category: input.categoryId, // تبدیل ID ورودی به فیلد مدل
      });
      await product.save();
      return await product.populate("category");
    },
  },
};
