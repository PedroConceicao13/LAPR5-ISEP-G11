import mongoose from "mongoose";

const SessionSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  token: {
    type: String,
    required: true,
    index: true,
  },
  expirationDate: {
    type: Date,
    required: true,
  },
}, { timestamps: true });

export default mongoose.model("Session", SessionSchema);
