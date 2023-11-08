import { IFloorPersistence } from "../../dataschema/IFloorPersistence";
import mongoose from "mongoose";
import { Building } from "../../domain/building/building";
import buildingSchema from "./buildingSchema";

const FloorSchema = new mongoose.Schema(
    {
        domainId: {type : String, unique: true},
        floorNumber: {type : Number},
        length: {type : Number},
        width: {type : Number},
        buildingCode: {type : String},
        description: {type : String},
    },
    {
        timestamps: true
    }
);

export default mongoose.model<IFloorPersistence & mongoose.Document>('Floor', FloorSchema);
