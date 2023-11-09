import mongoose from "mongoose";

import { IRobotPersistence } from "../../dataschema/IRobotPersistence";
import { RobotStatus } from "../../domain/robot/RobotStatus";

const RobotSchema = new mongoose.Schema(
  {
    domainId: {type : String, unique: true},
    nickname: {type : String, unique: true},
    serialNumber: {type : String, unique: true},
    description: {type : String, unique: true},
    description: {type : String},
    status: {type : String, enum: Object.values(RobotStatus)},
    robotTypeId: {type : String},

  },
  {
    timestamps: true
  }
);

export default mongoose.model<IRobotPersistence & mongoose.Document>('Robot', RobotSchema);
