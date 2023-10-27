import {Robot} from "../../../src/domain/robot";
import IRobotDTO from "../../../src/dto/IRobotDTO";
import assert from "assert";

describe('Robot', () => {
  it('should return a valid robot', async () => {
    const nickname = 'robotTeste';
    const serialNumber = '123456789';
    const code = '123456789';
    const robotTypeId = 'Type id';

    const robotDTO = {
      nickname: nickname,
      serialNumber: serialNumber,
      code: code,
      robotTypeId: robotTypeId
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    console.log(robot);

    assert(robot.isSuccess);
    assert(robot.getValue().nickname === nickname);
    assert(robot.getValue().serialNumber === serialNumber);
    assert(robot.getValue().code === code);
    assert(robot.getValue().robotTypeId === robotTypeId);
  });

  it('should return a valid robot with description', async () => {
    const nickname = 'robotTeste';
    const serialNumber = '123456789';
    const code = '123456789';
    const robotTypeId = 'Type id';
    const description = 'robotTesteDescription';

    const robotDTO = {
      nickname: nickname,
      serialNumber: serialNumber,
      code: code,
      robotTypeId: robotTypeId,
      description: description
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isSuccess);
    assert(robot.getValue().description === robotDTO.description);
  });

  it('should return a valid robot when description is null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'Type id',
      description: null
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isSuccess);
  });

  it('should return a valid robot when description is undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'Type id',
      description: undefined
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isSuccess);
  });

  it('should return a fail when nickname is null', async () => {
    const robotDTO = {
      nickname: null,
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when serialNumber is null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: null,
      code: '123456789',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when code is null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: null,
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when robotTypeId is null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: null
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when nickname is undefined', async () => {
    const robotDTO = {
      nickname: undefined,
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when serialNumber is undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: undefined,
      code: '123456789',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when code is undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: undefined,
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when robotTypeId is undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: undefined
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when nickname is bigger than 30 characters', async () => {
    const robotDTO = {
      nickname: 'robotTeste123456789012345678901234567890',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when serialNumber is bigger than 50 characters', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789012345678901234567890123456789012345678901',
      code: '123456789',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when code is bigger than 30 characters', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '1234567890123456789012345678901',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when description is bigger than 255 characters', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'Type id',
      description: '1234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });
});
