import mongoose from "mongoose";
import {IPassagePersistence} from "../../dataschema/IPassagePersistence";

const PassageSchema = new mongoose.Schema(
  {
    domainId: {type: String, unique: true},
    floorAId: {type: String},
    floorBId: {type: String},
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IPassagePersistence & mongoose.Document>('Passage', PassageSchema);
