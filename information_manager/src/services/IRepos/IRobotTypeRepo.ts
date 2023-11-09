import {RobotType} from '../../domain/robot_type/robotType';

export default interface IRobotTypeRepo {
    save (robotType: RobotType): Promise<RobotType>;
    findByDomainId (robotTypeId: string ): Promise<RobotType>;
    findAll (): Promise<Array<RobotType>>;
}
