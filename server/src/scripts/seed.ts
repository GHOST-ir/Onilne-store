import { connectToDatabase } from "../db/mongoose";
import { Category } from "../models/Category";
import { Product } from "../models/Product";
import { slugify } from "../utils/slugify";

const runSeed = async () => {
  await connectToDatabase();

  console.log("🌱 Seeding database...");

  await Category.deleteMany({});
  await Product.deleteMany({});

  const categories = await Category.insertMany([
    { name: "keyboards", slug: "keyboards" },
    { name: "mouses", slug: "mouses" },
    { name: "monitors", slug: "monitors" },
    { name: "motherboards", slug: "motherboards" },
    { name: "graphic cards", slug: "graphic-cards" },
    { name: "ram", slug: "ram" },
    { name: "ssd", slug: "ssd" },
    { name: "power", slug: "power" }
  ]);

  const categoryMap: Record<string, any> = {};
  categories.forEach((c) => {
    categoryMap[c.slug] = c._id;
  });

  const products = [
    // keyboards
    { title: "ROG Azoth", price: 249.99, brand: "ASUS", category: categoryMap["keyboards"], image: "../../../client/public/products-images/rog-azoth-black-750x750.jpg" },
    { title: "Razer Huntsman V3 Pro", price: 229.99, brand: "Razer", category: categoryMap["keyboards"], image: "/products-images/Huntsman.jpg" },

    // mouses
    { title: "Logitech G502 X Plus", price: 159.99, brand: "Logitech", category: categoryMap["mouses"], image: "/products-images/G502X.webp" },
    { title: "ROG Spatha X", price: 149.99, brand: "ASUS", category: categoryMap["mouses"], image: "/products-images/SpathaX.jpg" },

    // monitors
    { title: "Samsung Odyssey Neo G8", price: 1199.99, brand: "Samsung", category: categoryMap["monitors"], image: "/products-images/Odyssey.jpg" },
    { title: "ROG PG27UCDM", price: 1299.99, brand: "ASUS", category: categoryMap["monitors"], image: "/products-images/PG27UCDM.webp" },

    // motherboards
    { title: "Z890 AORUS MASTER", price: 599.99, brand: "Gigabyte", category: categoryMap["motherboards"], image: "/products-images/Z890AORUS.webp" },
    { title: "MSI MPG X870E Carbon", price: 499.99, brand: "MSI", category: categoryMap["motherboards"], image: "/products-images/X870E.webp" },
    { title: "ROG Crosshair X870E Apex", price: 699.99, brand: "ASUS", category: categoryMap["motherboards"], image: "/products-images/CrosshairX870E.webp" },

    // GPUs
    { title: "Sapphire Nitro Plus Radeon RX 7900 XTX OC Vapor X", price: 1099.99, brand: "Sapphire", category: categoryMap["graphic-cards"], image: "/products-images/RX7900XTX.jpg" },
    { title: "ROG Strix GeForce RTX 5070 Ti OC", price: 899.99, brand: "ASUS", category: categoryMap["graphic-cards"], image: "/products-images/RTX5070Ti.webp" },
    { title: "MSI GeForce RTX 5080 OC Gaming Trio", price: 1199.99, brand: "MSI", category: categoryMap["graphic-cards"], image: "/products-images/RTX5080.jpg" },
    { title: "Aorus Radeon RX 9070 XT Elite", price: 999.99, brand: "Gigabyte", category: categoryMap["graphic-cards"], image: "/products-images/RX9070XT.jpg" },

    // RAM
    { title: "Trident Z5 Royal RGB CL32 6400MHz DDR5 64GB", price: 399.99, brand: "G.Skill", category: categoryMap["ram"], image: "/products-images/Trident64GB.webp" },
    { title: "G.SKILL Trident Z5 RGB CL36 6000MHz DDR5 32GB", price: 199.99, brand: "G.Skill", category: categoryMap["ram"], image: "/products-images/G.SKILL32GB.jpg" },

    // SSD
    { title: "MSI SPATIUM M371 NVMe 1TB", price: 79.99, brand: "MSI", category: categoryMap["ssd"], image: "/products-images/NVMe1TB.jpg" },

    // PSU
    { title: "DeepCool PN1000D 80 Plus Gold 1000W", price: 199.99, brand: "DeepCool", category: categoryMap["power"], image: "/products-images/DeepCool1000W.jpg" },
    { title: "ROG Strix 1200W 80 Plus Platinum", price: 329.99, brand: "ASUS", category: categoryMap["power"], image: "/products-images/Strix1200W.webp" },
    { title: "ROG Thor 1000P2 80 Plus Platinum", price: 359.99, brand: "ASUS", category: categoryMap["power"], image: "/products-images/Thor1000W.jpg" }
  ];

  for (const product of products) {
    await Product.create({
      title: product.title,
      slug: slugify(product.title),
      description: product.title,
      price: product.price,
      images: [product.image], // اینجا مپ کردیم
      stock: 20,
      brand: product.brand,
      category: product.category,
      specs: {},
      isFeatured: true // برای اینکه توی هوم پیج ببینیمشون، فعلا همه رو true کردم
    });
  }

  console.log("✅ Database seeded successfully with images!");

  process.exit(0);
};

runSeed().catch((err) => {
  console.error(err);
  process.exit(1);
});
