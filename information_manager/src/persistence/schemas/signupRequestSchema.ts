import mongoose from "mongoose";
import {ISignupRequestPersistence} from "../../dataschema/ISignupRequestPersistence";

const SignupRequestSchema = new mongoose.Schema(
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
      required: [true, 'Please enter NIF'],
    },

    password: {
      type: String,
      required: true
    }
  },
  { timestamps: true },
);

export default mongoose.model<ISignupRequestPersistence & mongoose.Document>("SignupRequest", SignupRequestSchema);
