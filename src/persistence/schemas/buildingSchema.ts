import { IBuildingPersistence } from "../../dataschema/IBuildingPersistence";
import mongoose from "mongoose";

const BuildingSchema = new mongoose.Schema(
    {
        domainId: {type : String, unique: true},
        name: {type : String, unique: true},
        maxLength: {type : Number},
        maxWidth: {type : Number}
    },
    {
        timestamps: true
    }
);

export default mongoose.model<IBuildingPersistence & mongoose.Document>('Building', BuildingSchema);