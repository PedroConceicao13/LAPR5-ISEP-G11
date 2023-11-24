import IRobotService from "../../../src/services/IServices/IRobotService";
import IRobotRepo from "../../../src/services/IRepos/IRobotRepo";
import IRobotTypeRepo from "../../../src/services/IRepos/IRobotTypeRepo";
import {anything, instance, mock, when} from "ts-mockito";
import RobotService from "../../../src/services/robotService";
import IRobotDTO from "../../../src/dto/IRobotDTO";
import {RobotStatus} from "../../../src/domain/robot/RobotStatus";
import {Robot} from "../../../src/domain/robot/robot";
import {expect} from "chai";
import {UniqueEntityID} from "../../../src/core/domain/UniqueEntityID";
import {Result} from "../../../src/core/logic/Result";
//@ts-ignore
import sinon from "sinon";

describe("RobotService", function() {
  let robotService: IRobotService;
  let robotRepo: IRobotRepo;
  let robotTypeRepo: IRobotTypeRepo;

  beforeEach(() => {
    robotRepo = mock<IRobotRepo>();
    robotTypeRepo = mock<IRobotTypeRepo>();
    robotService = new RobotService(instance(robotRepo), instance(robotTypeRepo))
  })

  afterEach(() => {
    robotRepo = null;
    robotTypeRepo = null;
    robotService = null;
  })

  it('should create a valid robot', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      description: "description",
      status: RobotStatus.ENABLED,
      robotTypeCode: "robotType"
    };

    when(robotRepo.save(anything())).thenResolve(Robot.create(robotDTO).getValue());

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isSuccess).to.be.true;
    expect(result.getValue().nickname).to.equal(robotDTO.nickname);
    expect(result.getValue().serialNumber).to.equal(robotDTO.serialNumber);
    expect(result.getValue().code).to.equal(robotDTO.code);
    expect(result.getValue().description).to.equal(robotDTO.description);
    expect(result.getValue().status).to.equal(robotDTO.status);
    expect(result.getValue().robotTypeCode).to.equal(robotDTO.robotTypeCode);
  });

  it('should not create a robot from null data', async () => {
    // Arrange
    const robotDTO: IRobotDTO = null;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from undefined data', async () => {
    // Arrange
    const robotDTO: IRobotDTO = undefined;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from empty data', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {} as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data without nickname', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve(null);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data without serialNumber', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve(null);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data without code', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve(null);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data without robotTypeId', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve(null);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with null nickname', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: null,
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve(null);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with undefined nickname', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: undefined,
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve(null);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with empty nickname', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve(null);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with too long nickname', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "1234567890123456789012345678901",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve(null);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with null serialNumber', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: null,
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with undefined serialNumber', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: undefined,
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with empty serialNumber', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should create a robot from data with too long serialNumber', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "123456789012345678901234567890123456789012345678901234567890123456789012345678901",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with null code', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: null,
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with undefined code', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: undefined,
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with empty code', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with too long code', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "1234567890123456789012345678901",
      robotTypeCode: "robotType"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with null robotTypeId', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: null
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with undefined robotTypeId', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: undefined
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should not create a robot from data with empty robotTypeId', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: ""
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should create a robot from data with null description', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType",
      description: null
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isSuccess).to.be.true;
  })

  it('should create a robot from data with undefined description', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType",
      description: undefined
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isSuccess).to.be.true;
  })

  it('should not create a robot from data with too long description', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType",
      description: "1234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456"
    } as IRobotDTO;

    when(robotRepo.save(anything())).thenResolve({} as Robot);

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it ('should fail to create if save throws an exception', async () => {
    // Arrange
    const robotDTO: IRobotDTO = {
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      description: "description",
      status: RobotStatus.ENABLED,
      robotTypeCode: "robotType"
    };

    when(robotRepo.save(anything())).thenReject(new Error("Error saving robot"));

    // Act
    const result = await robotService.createRobot(robotDTO);

    // Assert
    expect(result.isFailure).to.be.true;
  })

  it('should disable a valid robot', async () => {
    const id = new UniqueEntityID(123);

    const robot: Robot = Robot.create({
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO, id).getValue();

    when(robotRepo.findByCode(anything())).thenResolve(robot);
    when(robotRepo.save(anything())).thenResolve(robot);

    const result = await robotService.disableRobot(id.toString());

    expect(result.isSuccess).to.be.true;
  })

  it('should not disable a robot from null id', async () => {
    const id = new UniqueEntityID(123);

    const robot: Robot = Robot.create({
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO, id).getValue();

    when(robotRepo.findByCode(anything())).thenResolve(robot);
    when(robotRepo.save(anything())).thenResolve(robot);

    const result = await robotService.disableRobot(null);

    expect(result.isFailure).to.be.true;
  })

  it('should not disable a robot from undefined id', async () => {
    const id = new UniqueEntityID(123);

    const robot: Robot = Robot.create({
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO, id).getValue();

    when(robotRepo.findByCode(anything())).thenResolve(robot);
    when(robotRepo.save(anything())).thenResolve(robot);

    const result = await robotService.disableRobot(undefined);

    expect(result.isFailure).to.be.true;
  })

  it('should not disable a robot from empty id', async () => {
    const id = new UniqueEntityID(123);

    const robot: Robot = Robot.create({
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO, id).getValue();

    when(robotRepo.findByCode(anything())).thenResolve(robot);
    when(robotRepo.save(anything())).thenResolve(robot);

    const result = await robotService.disableRobot("");

    expect(result.isFailure).to.be.true;
  })

  it('should fail to disable if findByCode throws an exception', async () => {
    const id = new UniqueEntityID(123);

    const robot: Robot = Robot.create({
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO, id).getValue();

    when(robotRepo.findByCode(anything())).thenThrow(new Error("Error finding robot"));
    when(robotRepo.save(anything())).thenResolve(robot);

    const result = await robotService.disableRobot(id.toString());

    expect(result.isFailure).to.be.true;
  })

  it('should fail to disable if findByCode returns null', async () => {
    const id = new UniqueEntityID(123);

    when(robotRepo.findByCode(anything())).thenResolve(null);

    const result = await robotService.disableRobot(id.toString());

    expect(result.isFailure).to.be.true;
  })

  it('should fail to disable if save throws an exception', async () => {
    const id = new UniqueEntityID(123);

    const robot: Robot = Robot.create({
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO, id).getValue();

    when(robotRepo.findByCode(anything())).thenResolve(robot);
    when(robotRepo.save(anything())).thenThrow(new Error("Error saving robot"));

    const result = await robotService.disableRobot(id.toString());

    expect(result.isFailure).to.be.true;
  })

  it('should fail to disable if disable throws an exception', async () => {
    const id = new UniqueEntityID(123);

    const robot: Robot = Robot.create({
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO, id).getValue();

    when(robotRepo.findByCode(anything())).thenResolve(robot);

    const disableStub = sinon.stub(robot, 'disable');
    disableStub.throws(new Error("Error disabling robot"));

    const result = await robotService.disableRobot(id.toString());

    expect(result.isFailure).to.be.true;
  })

  it('should fail to disable if disable returns null', async () => {
    const id = new UniqueEntityID(123);

    const robot: Robot = Robot.create({
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO, id).getValue();

    when(robotRepo.findByCode(anything())).thenResolve(robot);

    const disableStub = sinon.stub(robot, 'disable');
    disableStub.returns(Result.fail(new Error("Error disabling robot")));

    const result = await robotService.disableRobot(id.toString());

    expect(result.isFailure).to.be.true;
  })

  it('should enable if trying to disable disabled robot', async () => {
    const id = new UniqueEntityID(123);

    const robot: Robot = Robot.create({
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType",
      status: RobotStatus.DISABLED
    } as IRobotDTO, id).getValue();

    when(robotRepo.findByCode(anything())).thenResolve(robot);

    const disableStub = sinon.stub(robot, 'enable');
    disableStub.returns(Result.ok<Robot>(robot));

    const result = await robotService.disableRobot(id.toString());

    expect(result.isSuccess).to.be.true;
  })

  it('should find all robots', async () => {
    let robot = Robot.create({
      nickname: "nickname",
      serialNumber: "serialNumber",
      code: "code",
      robotTypeCode: "robotType"
    } as IRobotDTO).getValue()

    when(robotRepo.findAll()).thenResolve([robot]);

    const result = await robotService.listAllRobots();

    expect(result.isSuccess).to.be.true;
  })

  it('should fail to find all robots if findAll throws an exception', async () => {
    when(robotRepo.findAll()).thenReject(new Error("Error finding robots"));

    const result = await robotService.listAllRobots();

    expect(result.isFailure).to.be.true;
  })
});
