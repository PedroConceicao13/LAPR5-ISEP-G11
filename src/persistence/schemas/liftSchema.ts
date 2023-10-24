import { ILiftPersistence } from "../../dataschema/ILiftPersistence";
import mongoose from "mongoose";

const LiftSchema = new mongoose.Schema(
    {
        domainId: {type : String, unique: true},
        buildingCode: {type : String},
        liftCode: {type : String},
        floorIds: {type : [String], unique: true},
        brand: {type : String},
        model: {type : String},
        serialNumber: {type : String},
        description: {type : String},
        
    },
    {
        timestamps: true
    }
);

export default mongoose.model<ILiftPersistence & mongoose.Document>('Lift', LiftSchema);