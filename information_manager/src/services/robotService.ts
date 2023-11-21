import {Inject, Service} from "typedi";
import config from "../../config";
import IRobotService from "./IServices/IRobotService";
import IRobotRepo from "./IRepos/IRobotRepo";
import IRobotTypeRepo from "./IRepos/IRobotTypeRepo";

import {Result} from "../core/logic/Result";
import IRobotDTO from "../dto/IRobotDTO";
import {Robot} from "../domain/robot/robot";
import {RobotMap} from "../mappers/RobotMap";
import {RobotStatus} from "../domain/robot/RobotStatus";


@Service()
export default class RobotService implements IRobotService {
  constructor(
    @Inject(config.repos.robot.name) private robotRepo: IRobotRepo,
    @Inject(config.repos.robotType.name) private robotTypeRepo: IRobotTypeRepo
  ) {
  }

  public async createRobot(robotDTO: IRobotDTO): Promise<Result<IRobotDTO>> {
    try {
      const robotOrError = await Robot.create(robotDTO);

      if (robotOrError.isFailure) {
        return Result.fail<IRobotDTO>("Error creating robot.");
      }

      const robotResult = robotOrError.getValue();

      await this.robotRepo.save(robotResult);

      const robotDTOResult = RobotMap.toDTO(robotResult) as IRobotDTO;
      return Result.ok<IRobotDTO>(robotDTOResult);
    } catch (e) {
      return Result.fail<IRobotDTO>(e.message);
    }
  }

  public async disableRobot(code: string): Promise<Result<IRobotDTO>> {
    try {
      if (code === null || code === undefined || code === "") {
        return Result.fail<IRobotDTO>("Code must be provided.");
      }

      const robot = await this.robotRepo.findByCode(code);
      if (robot === null || robot === undefined) {
        return Result.fail<IRobotDTO>("Robot not found.");
      }

      let robotOrError: Result<Robot>;

      if(robot.status === RobotStatus.DISABLED){
        robotOrError = robot.enable();
      } else {
        robotOrError = robot.disable();
      }

      if (robotOrError.isFailure) {
        return Result.fail<IRobotDTO>("Error disabling/enabling robot.");
      }

      const robotResult = robotOrError.getValue();

      await this.robotRepo.save(robotResult);

      const robotDTOResult = RobotMap.toDTO(robotResult) as IRobotDTO;
      return Result.ok<IRobotDTO>(robotDTOResult);
    } catch (e) {
      return Result.fail<IRobotDTO>(e.message);
    }
  }

  public async listAllRobots(): Promise<Result<IRobotDTO[]>> {
    try {
      const robots = await this.robotRepo.findAll();
      const robotDTOs = robots.map((robot) => {
        return RobotMap.toDTO(robot);
      }) as IRobotDTO[];

      return Result.ok<IRobotDTO[]>(robotDTOs);
    } catch (e) {
      return Result.fail<IRobotDTO[]>(e.message);
    }
  }
}
