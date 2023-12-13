import { IUserPersistence } from '../../dataschema/IUserPersistence';
import mongoose from 'mongoose';
import { UserRole } from "../../domain/user/userRole";

const User = new mongoose.Schema(
  {
    domainId: {
      type: String,
      unique: true
    },

    firstName: {
      type: String,
      required: [true, 'Please enter first name'],
      index: true,
    },

    lastName: {
      type: String,
      required: [true, 'Please enter last name'],
      index: true,
    },

    email: {
      type: String,
      lowercase: true,
      unique: true,
      index: true,
    },

    phone: {
      type: String,
      required: [true, 'Please enter phone number'],
    },

    nif: {
      type: String,
      required: false,
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.USER,
    },
  },
  { timestamps: true },
);

export default mongoose.model<IUserPersistence & mongoose.Document>('User', User);
