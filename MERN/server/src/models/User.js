import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    provider: { type: String, required: true },
    providerId: { type: String, required: true, index: true },
    name: { type: String },
    email: { type: String, index: true },
    photo: { type: String }
  },
  { timestamps: true }
);

userSchema.index({ provider: 1, providerId: 1 }, { unique: true });

const User = mongoose.model('User', userSchema);
export default User;
