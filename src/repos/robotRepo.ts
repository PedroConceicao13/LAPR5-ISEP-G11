import {Inject, Service} from 'typedi';

import {Document, FilterQuery, Model} from 'mongoose';
import { IRobotPersistence } from "../dataschema/IRobotPersistence";
import { RobotId } from "../domain/RobotId";
import { Robot } from "../domain/robot";
import IRobotRepo from "../services/IRepos/IRobotRepo";
import { RobotMap } from "../mappers/RobotMap";

@Service()
export default class RobotRepo implements IRobotRepo {
  private models: any;

  constructor(
    @Inject('robotSchema') private robotSchema: Model<IRobotPersistence & Document>,
  ) {
  }

  private createBaseQuery(): any {
    return {
      where: {},
    }
  }

  public async exists(robot: Robot): Promise<boolean> {
    const idX = robot.id instanceof RobotId ? (<RobotId>robot.id).toValue() : robot.id;

    const query = { domainId: idX };
    const robotDocument = await this.robotSchema.findOne(query as FilterQuery<IRobotPersistence & Document>);

    return !!robotDocument === true;

  }

  public async save(robot: Robot): Promise<Robot> {
    const query = { domainId: robot.id.toString() };

    const robotDocument = await this.robotSchema.findOne(query);

    try {
      if (robotDocument === null) {
        const rawRobot: any = RobotMap.toPersistence(robot);

        console.log(rawRobot)

        const robotCreated = await this.robotSchema.create(rawRobot);

        return RobotMap.toDomain(robotCreated);
      } else {
        robotDocument.nickname = robot.nickname;
        robotDocument.serialNumber = robot.serialNumber;
        robotDocument.code = robot.code;
        robotDocument.description = robot.description;
        robotDocument.status = robot.status;
        robotDocument.robotTypeId = robot.robotTypeId;
        await robotDocument.save();

        return robot;
      }
    } catch (err) {
      throw err;
    }
  }

  public async findByDomainId(robotId: RobotId | string): Promise<Robot> {
    const query = { domainId: robotId };
    const robotRecord = await this.robotSchema.findOne(query as FilterQuery<IRobotPersistence & Document>);

    if (robotRecord === null) {
      return RobotMap.toDomain(robotRecord);
    } else {
      return null;
    }
  }

  // For commit identification purposes only
  public async findAll(): Promise<Array<Robot>> {

    const robotRecord = await this.robotSchema.find();

    if (robotRecord === null) {
      return null;
    } else {
      return robotRecord.map((item) => RobotMap.toDomain(item));
    }
  }

  public async findByCode(code: string): Promise<Robot> {
    const query = {code: code};
    const robotRecord = await this.robotSchema.findOne(query as FilterQuery<IRobotPersistence & Document>);
    if (robotRecord === null) {
      return null;
    } else {
      return RobotMap.toDomain(robotRecord);
    }
  }

}
