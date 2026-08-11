import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    compareAtPrice: { type: Number, default: null },
    images: [{ type: String }],
    category: {
      type: String,
      enum: ['bites', 'powder', 'combos'],
      default: 'bites',
    },
    featured: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 0 },
    badges: [{ type: String }],
    benefits: [{ type: String }],
  },
  { timestamps: true }
);

export const Product = mongoose.model('Product', productSchema);
