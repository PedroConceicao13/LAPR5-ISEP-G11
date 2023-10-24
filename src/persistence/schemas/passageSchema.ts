import mongoose from "mongoose";
import {IPassagePersistence} from "../../dataschema/IPassagePersistence";

const PassageSchema = new mongoose.Schema(
  {
    domainId: {type: String, unique: true},
    buildingA: {type: String},
    floorA: {type: Number},
    buildingB: {type: String},
    floorB: {type: Number},
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IPassagePersistence & mongoose.Document>('Passage', PassageSchema);
