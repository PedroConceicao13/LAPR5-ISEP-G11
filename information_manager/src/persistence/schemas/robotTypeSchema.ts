import mongoose from "mongoose";
import { TaskType } from "../../domain/robot_type/taskType";
import { IRobotTypePersistence } from "../../dataschema/IRobotTypePersistence";



const RobotTypeSchema = new mongoose.Schema(
    {
        domainId: {type : String, unique: true},
        description: {type : String, unique: true},
        brand: {type : String},
        model: {type : String},
        taskType: {type : [String], enum: Object.values(TaskType)},
    },
    {
        timestamps: true
    }
);

export default mongoose.model<IRobotTypePersistence & mongoose.Document>('RobotType', RobotTypeSchema);
