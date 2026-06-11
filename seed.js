import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const sampleProducts = [
  { name: "Wireless Headphones", price: 99.99, description: "Noise-canceling over-ear headphones.", stock: 50 },
  { name: "Smartphone", price: 699.99, description: "Latest generation 5G smartphone.", stock: 20 },
  { name: "Mechanical Keyboard", price: 120.00, description: "RGB backlit mechanical keyboard.", stock: 15 }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany(); // Clears any old data
    await Product.insertMany(sampleProducts);
    console.log("🚀 Database seeded successfully with sample products!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedDB();