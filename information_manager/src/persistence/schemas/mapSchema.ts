import mongoose from "mongoose";

const mapSchema = new mongoose.Schema(
  {
    domainId: {type: String, unique: true},
    floorId: {type: String},
    map: {type: Array},
  },
  {
    timestamps: true
  }
);

export default mongoose.model('Map', mapSchema);
