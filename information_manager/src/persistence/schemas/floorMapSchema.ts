import mongoose from "mongoose";
import { IFloorMapPersistence } from "../../dataschema/IFloorMapPersistence";

export const floorMapSchema = new mongoose.Schema(
  {
    domainId: { type: String, unique: true },
    floorId: { type: String, unique: true },
    map: { type: String },
  },
  {
    timestamps: true
  }
);

export default mongoose.model<IFloorMapPersistence & mongoose.Document>('FloorMap', floorMapSchema);
