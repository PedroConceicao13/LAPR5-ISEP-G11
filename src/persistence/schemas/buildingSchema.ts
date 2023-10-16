import { IBuildingPersistence } from "../../dataschema/IBuildingPersistence";
import mongoose from "mongoose";

const BuildingSchema = new mongoose.Schema(
    {
        domainId: {type : String, unique: true},
        buildingCode: {type : String, unique: true},
        name: {type : String, unique: true},
        maxLength: {type : Number},
        maxWidth: {type : Number},
        description: {type : String}
    },
    {
        timestamps: true
    }
);

export default mongoose.model<IBuildingPersistence & mongoose.Document>('Building', BuildingSchema);