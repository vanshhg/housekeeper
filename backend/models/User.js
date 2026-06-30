const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const SERVICE_CATEGORIES = [
  'Cooking',
  'Cleaning',
  'Gardening',
  'Babysitting',
  'Driver',
  'All Services',
];

const userSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ['worker', 'client', 'admin'],
      required: true,
    },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, unique: true, trim: true },
    email: { type: String, sparse: true, trim: true, lowercase: true },
    password: { type: String, required: true, minlength: 6, select: false },
    gender: { type: String, enum: ['Male', 'Female', 'Other'] },
    age: { type: Number },
    dateOfBirth: { type: Date },
    categoryNeeded: { type: String, enum: SERVICE_CATEGORIES },
    skills: [{ type: String }],
    address: { type: String, trim: true },
    profileImage: { type: String, default: '' },
    isVerified: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false },
    availability: {
      type: String,
      enum: ['available', 'busy', 'offline'],
      default: 'available',
    },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toPublicJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
module.exports.SERVICE_CATEGORIES = SERVICE_CATEGORIES;
