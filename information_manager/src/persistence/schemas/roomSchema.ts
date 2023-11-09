import { IRoomPersistence } from "../../dataschema/IRoomPersistence";
import { RoomCategory } from "../../domain/room/roomCategory";
import mongoose from "mongoose";


const roomSchema = new mongoose.Schema(
    {
        domainId: {type : String, unique: true},
        roomNumber: {type : String, unique: true},
        floorId: {type : String, unique: true},
        roomCategory: {type : String, enum: Object.values(RoomCategory)},
        length: {type : Number},
        width: {type : Number},
        description: {type : String}
    },
    {
        timestamps: true
    }
);

export default mongoose.model<IRoomPersistence & mongoose.Document>('Room', roomSchema);
