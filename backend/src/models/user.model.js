import mongoose from 'mongoose';
import { AUTH_PROVIDER, STATUS } from '../constants/enum.js';


const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true
    },
    contactNumber: {
      type: String
    },
    password: {
      type: String
    },
    provider: {
      type: String,
      enum: Object.values(AUTH_PROVIDER),
      default: AUTH_PROVIDER.LOCAL
    },
    providerId: {
      type: String
    },

    status: {
      type: String,
      enum: Object.values(STATUS),
      default: STATUS.ACTIVE
    }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
