import mongoose from "mongoose";
import {RegistryStatus} from "../../domain/user/registryStatus";
import {ISignupRequestRegistryPersistence} from "../../dataschema/ISignupRequestRegistryPersistence";

const SignupRequestRegistrySchema = new mongoose.Schema({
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
    unique: true
  },

  reason: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: Object.keys(RegistryStatus),
    required: true
  }
}, { timestamps: true });

export default mongoose.model<ISignupRequestRegistryPersistence & mongoose.Document>("SignupRequestRegistry", SignupRequestRegistrySchema);
