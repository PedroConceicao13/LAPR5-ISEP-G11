import { ILiftPersistence } from "../../dataschema/ILiftPersistence";
import mongoose from "mongoose";

const LiftSchema = new mongoose.Schema(
    {
        domainId: {type : String, unique: true},
        buildingCode : {type: String, unique: true}
    },
    {
        timestamps: true
    }
);

export default mongoose.model<ILiftPersistence & mongoose.Document>('Lift', LiftSchema);