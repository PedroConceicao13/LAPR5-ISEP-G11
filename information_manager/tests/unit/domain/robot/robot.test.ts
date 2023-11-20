import {Robot} from "../../../../src/domain/robot/robot";
import IRobotDTO from "../../../../src/dto/IRobotDTO";
// @ts-ignore
import assert from "assert";
import {RobotStatus} from "../../../../src/domain/robot/RobotStatus";

describe('Robot', () => {
  // create testing
  it('should return a valid robot', async () => {
    const nickname = 'robotTeste';
    const serialNumber = '123456789';
    const code = '123456789';
    const robotTypeCode = 'type';

    const robotDTO = {
      nickname: nickname,
      serialNumber: serialNumber,
      code: code,
      robotTypeCode: robotTypeCode
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isSuccess);
    assert(robot.getValue().nickname === nickname);
    assert(robot.getValue().serialNumber === serialNumber);
    assert(robot.getValue().code === code);
    assert(robot.getValue().robotTypeCode === robotTypeCode);
  });

  it('should return a valid robot with description', async () => {
    const nickname = 'robotTeste';
    const serialNumber = '123456789';
    const code = '123456789';
    const robotTypeCode = 'Type';
    const description = 'robotTesteDescription';

    const robotDTO = {
      nickname: nickname,
      serialNumber: serialNumber,
      code: code,
      robotTypeCode: robotTypeCode,
      description: description
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isSuccess);
    assert(robot.getValue().code === robotDTO.code);
  });

  it('should return a valid robot when description is null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: 'Type',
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
      robotTypeCode: 'Type',
      description: undefined
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isSuccess);
  });

  it('should return a fail when dto is null', async () => {
    const robot = Robot.create(null);

    assert(robot.isFailure);
  })

  it('should return a fail when dto is undefined', async () => {
    const robot = Robot.create(undefined);

    assert(robot.isFailure);
  })

  it('should return a fail when nickname is null', async () => {
    const robotDTO = {
      nickname: null,
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: 'Type'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when serialNumber is null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: null,
      code: '123456789',
      robotTypeCode: 'Type'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when code is null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: null,
      robotTypeCode: 'Type'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when robotTypeId is null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: null
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when nickname is undefined', async () => {
    const robotDTO = {
      nickname: undefined,
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: 'Type'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when serialNumber is undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: undefined,
      code: '123456789',
      robotTypeCode: 'Type'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when code is undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: undefined,
      robotTypeCode: 'Type'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it('should return a fail when robotTypeId is undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: undefined
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when nickname is bigger than 30 characters', async () => {
    const robotDTO = {
      nickname: 'robotTeste123456789012345678901234567890',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: 'Type'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when serialNumber is bigger than 50 characters', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789012345678901234567890123456789012345678901',
      code: '123456789',
      robotTypeCode: 'Type'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when code is bigger than 30 characters', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '1234567890123456789012345678901',
      robotTypeCode: 'Type'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when description is bigger than 250 characters', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: 'Type',
      description: 'a'.repeat(251)
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when nickname is empty', async () => {
    const robotDTO = {
      nickname: '',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: 'Type',
      description: 'description'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when serialNumber is empty', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '',
      code: '123456789',
      robotTypeCode: 'Type',
      description: 'description'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when code is empty', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '',
      robotTypeCode: 'Type',
      description: 'description'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when robotTypeId is empty', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: '',
      description: 'description'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return a valid robot when description is empty', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: 'Type',
      description: ''
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isSuccess);
  });

  // disable testing
  it ('should disable a robot', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: 'Type'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();

    assert(robot.status === RobotStatus.ENABLED);
    // @ts-ignore
    robot.disable();
    // @ts-ignore
    assert(robot.status === RobotStatus.DISABLED);
  });

  // id testing
  it ('should return a valid robot with id', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: 'Type'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();

    assert(robot.id !== null);
  });

  it('should enable the robot', function () {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeCode: 'Type',
      status: RobotStatus.DISABLED
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();

    assert(robot.status == RobotStatus.DISABLED);
    // @ts-ignore
    robot.enable();
    // @ts-ignore
    assert(robot.status == RobotStatus.ENABLED);
  });
});
