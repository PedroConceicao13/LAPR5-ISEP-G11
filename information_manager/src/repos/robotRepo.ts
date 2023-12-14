import { Inject, Service } from "typedi";

import { Document, FilterQuery, Model } from "mongoose";
import { IRobotPersistence } from "../dataschema/IRobotPersistence";
import { Robot } from "../domain/robot/robot";
import IRobotRepo from "../services/IRepos/IRobotRepo";
import { RobotMap } from "../mappers/RobotMap";
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

@Service()
export default class RobotRepo implements IRobotRepo {
  constructor(
    @Inject("robotSchema") private robotSchema: Model<IRobotPersistence & Document>
  ) {
  }

  public async exists(robotId: string): Promise<boolean> {
    const query = { domainId: robotId };
    const robotDocument = await this.robotSchema.findOne(query as FilterQuery<IRobotPersistence & Document>);

    return !!robotDocument === true;

  }

  public async save(robot: Robot): Promise<Robot> {
    const query = { domainId: robot.id.toString() };

    const robotDocument = await this.robotSchema.findOne(query);

    try {
      if (robotDocument === null) {
        const rawRobot: any = RobotMap.toPersistence(robot);

        console.log(rawRobot);

        const robotCreated = await this.robotSchema.create(rawRobot);

        return RobotMap.toDomain(robotCreated);
      } else {
        robotDocument.nickname = robot.nickname;
        robotDocument.serialNumber = robot.serialNumber;
        robotDocument.code = robot.code;
        robotDocument.description = robot.description;
        robotDocument.status = robot.status;
        robotDocument.robotTypeCode = robot.robotTypeCode;
        await robotDocument.save();

        return robot;
      }
    } catch (err) {
      throw err;
    }
  }

  public async findByDomainId(robotId: UniqueEntityID | string): Promise<Robot> {
    const query = { domainId: robotId };
    const robotRecord = await this.robotSchema.findOne(query as FilterQuery<IRobotPersistence & Document>);

    return RobotMap.toDomain(robotRecord);
  }

  public async findAll(): Promise<Array<Robot>> {
    const robotRecord = await this.robotSchema.find();

    if (robotRecord !== null) return robotRecord.map((robot) => RobotMap.toDomain(robot));
    return null;
  }

  public async findByCode(code: string): Promise<Robot> {
    const query = { code: code };
    const robotRecord = await this.robotSchema.findOne(query as FilterQuery<IRobotPersistence & Document>);

    return RobotMap.toDomain(robotRecord);
  }

}
