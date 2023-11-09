import { Inject, Service } from "typedi";
import IRobotTypeRepo from "../services/IRepos/IRobotTypeRepo";
import { Document, FilterQuery, Model } from "mongoose";
import { IRobotTypePersistence } from "../dataschema/IRobotTypePersistence";
import { RobotType } from "../domain/robot_type/robotType";
import { RobotTypeMap } from "../mappers/RobotTypeMap";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";


@Service()
export default class RobotTypeRepo implements IRobotTypeRepo {
  constructor(
    @Inject("robotTypeSchema") private robotTypeSchema: Model<IRobotTypePersistence & Document>
  ) {
  }

  public async exists(robotType: RobotType): Promise<boolean> {
    const query = { domainId: robotType.id.toString() };
    const robotTypeDocument = await this.robotTypeSchema.findOne(query as FilterQuery<IRobotTypePersistence & Document>);

    return !!robotTypeDocument === true;
  }

  public async save(robotType: RobotType): Promise<RobotType> {
    const query = { domainId: robotType.id.toString() };
    const robotTypeDocument = await this.robotTypeSchema.findOne(query);

    try {
      if (robotTypeDocument === null) {
        const rawRobotType: any = RobotTypeMap.toPersistence(robotType);
        const robotTypeCreated = await this.robotTypeSchema.create(rawRobotType);

        return RobotTypeMap.toDomain(robotTypeCreated);
      } else {
        robotTypeDocument.description = robotType.code;
        robotTypeDocument.brand = robotType.brand;
        robotTypeDocument.model = robotType.model;
        robotTypeDocument.taskType = robotType.taskType;
        await robotTypeDocument.save();

        return robotType;
      }
    } catch (err) {
      throw err;
    }
  }

  public async findByDomainId(robotTypeId: UniqueEntityID | string): Promise<RobotType> {
    const query = { domainId: robotTypeId };
    const robotTypeRecord = await this.robotTypeSchema.findOne(query as FilterQuery<IRobotTypePersistence & Document>);
    if (robotTypeRecord != null) {
      return RobotTypeMap.toDomain(robotTypeRecord);
    } else {
      return null;
    }
  }

  public async findAll(): Promise<Array<RobotType>> {
    const robotTypeRecord = await this.robotTypeSchema.find();
    return robotTypeRecord.map((robotType) => RobotTypeMap.toDomain(robotType));
  }
}
