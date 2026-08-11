import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const addressSchema = new mongoose.Schema(
  {
    label: { type: String, trim: true, default: 'Home' },
    line1: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    pincode: { type: String, default: '' },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    password: { type: String, required: true, minlength: 6, select: false },
    phone: { type: String, default: '' },
    addresses: { type: [addressSchema], default: [] },
    role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.normalizeDefaults = function normalizeDefaults() {
  if (!this.addresses?.length) return;
  const defaults = this.addresses.filter((a) => a.isDefault);
  if (defaults.length === 0) {
    this.addresses[0].isDefault = true;
  } else if (defaults.length > 1) {
    let kept = false;
    this.addresses.forEach((a) => {
      if (a.isDefault && !kept) {
        kept = true;
      } else {
        a.isDefault = false;
      }
    });
  }
};

userSchema.methods.toSafeJSON = function toSafeJSON() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    phone: this.phone,
    addresses: (this.addresses || []).map((a) => ({
      id: a._id,
      label: a.label,
      line1: a.line1,
      city: a.city,
      state: a.state,
      pincode: a.pincode,
      isDefault: !!a.isDefault,
    })),
    role: this.role,
    createdAt: this.createdAt,
  };
};

export const User = mongoose.model('User', userSchema);
