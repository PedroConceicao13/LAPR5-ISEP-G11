import { IRoomPersistence } from "../../dataschema/IRoomPersistence";
import mongoose from "mongoose";


const roomSchema = new mongoose.Schema(
    {
        domainId: {type : String, unique: true},
        roomNumber: {type : String, unique: true},
        category: {type : String},
        length: {type : Number},
        width: {type : Number},
        description: {type : String}
    },
    {
        timestamps: true
    }
);

export default mongoose.model<IRoomPersistence & mongoose.Document>('Room', roomSchema);