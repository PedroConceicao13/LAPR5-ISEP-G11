import { type } from "os";
import  {IMapPersistence}  from "../../dataschema/IMapPersistence";
import mongoose from 'mongoose';

const mapSchema = new mongoose.Schema(
  {
    domainId: { type: String, unique: true },
    floorId: { type: String, unique: true },
    maze: { type: String},
    rooms: { type: String},
    ground: { type: String},
    wall: { type: String},
    player: { type: String},
  }
  ,{
    timestamps: true
  }
);

export default mongoose.model<IMapPersistence & mongoose.Document>('FloorMap', mapSchema);
