import { Mapper } from "../core/infra/Mapper";

import { Document, Model } from 'mongoose';

import { UniqueEntityID} from "../core/domain/UniqueEntityID";
import { Robot } from "../domain/robot";
import IRobotDTO from "../dto/IRobotDTO";
import { IRobotPersistence } from "../dataschema/IRobotPersistence";

export class RobotMap extends Mapper<Robot> {

  public static toDTO(robot: Robot): IRobotDTO{
    return{
      nickname: robot.nickname,
      serialNumber: robot.serialNumber,
      code: robot.code,
      description: robot.description,
      status: robot.status,
      robotTypeId: robot.robotTypeId
    } as IRobotDTO;
  }

  public static toDomain (robot: any | Model<IRobotPersistence & Document>): Robot{
    const robotOrError = Robot.create(
      robot,
      new UniqueEntityID(robot.domainId)
    );

    robotOrError.isFailure ? console.log(robotOrError.error) : '';

    return robotOrError.isSuccess ? robotOrError.getValue() : null;
  }

  public static toPersistence (robot: Robot): any {
    return{
      domainId: robot.id.toString(),
      nickname : robot.nickname,
      serialNumber: robot.serialNumber,
      code: robot.code,
      description: robot.description,
      status: robot.status,
      robotTypeId: robot.robotTypeId
    }
  }
}
