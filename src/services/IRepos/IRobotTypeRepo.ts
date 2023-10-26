import {RobotType} from '../../domain/robotType';

export default interface IRobotTypeRepo {
    save (robotType: RobotType): Promise<RobotType>;
    findByDomainId (robotTypeId: string ): Promise<RobotType>;
    findAll (): Promise<Array<RobotType>>;
}