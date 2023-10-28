import {Robot} from "../../../src/domain/robot";
import IRobotDTO from "../../../src/dto/IRobotDTO";
import assert from "assert";
import {RobotStatus} from "../../../src/domain/RobotStatus";

describe('Robot', () => {
  // create testing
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

  it ('should return fail when nickname is empty', async () => {
    const robotDTO = {
      nickname: '',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'Type id',
      description: '123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when serialNumber is empty', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '',
      code: '123456789',
      robotTypeId: 'Type id',
      description: '123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when code is empty', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '',
      robotTypeId: 'Type id',
      description: '123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return fail when robotTypeId is empty', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: '',
      description: '123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO);

    assert(robot.isFailure);
  });

  it ('should return a valid robot when description is empty', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'Type id',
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
      robotTypeId: 'Type id'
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
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();

    assert(robot.id !== null);
  });

  // set testing
  it ('should set the nickname of the robot', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.nickname = 'newNickname';
    assert(robot.nickname === 'newNickname');
  });

  it ('should set the serialNumber of the robot', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.serialNumber = 'newSerialNumber';
    assert(robot.serialNumber === 'newSerialNumber');
  });

  it ('should set the code of the robot', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'Type id',
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.code = 'newCode';
    assert(robot.code === 'newCode');
  });

  it ('should set the typeId of the robot', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      robotTypeId: 'typeId'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.robotTypeId = 'newTypeId';
    assert(robot.robotTypeId === 'newTypeId');
  });

  it ('should set the description of the robot', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.description = 'newDescription';
    assert(robot.description === 'newDescription');
  });

  it ('should set the status of the robot', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    assert(robot.status !== RobotStatus.DISABLED);
    robot.status = RobotStatus.DISABLED;
    assert(robot.status === RobotStatus.DISABLED);
  });

  it ('should not set the nickname of the robot as null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.nickname = null;
    assert(robot.nickname === 'robotTeste');
  });

  it ('should not set the serialNumber of the robot as null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.serialNumber = null;
    assert(robot.serialNumber === '123456789');
  });

  it ('should not set the code of the robot as null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.code = null;
    assert(robot.code === '123456789');
  });

  it ('should not set the typeId of the robot as null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'typeId'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.robotTypeId = null;
    assert(robot.robotTypeId === 'typeId');
  });

  it ('should not set the description of the robot as null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.description = null;
    assert(robot.description === 'description');
  });

  it ('should not set the status of the robot as null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.status = null;
    assert(robot.status === RobotStatus.ENABLED);
  });

  it ('should not set the nickname of the robot as undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.nickname = undefined;
    assert(robot.nickname === 'robotTeste');
  });

  it ('should not set the serialNumber of the robot as undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.serialNumber = undefined;
    assert(robot.serialNumber === '123456789');
  });

  it ('should not set the code of the robot as undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.code = undefined;
    assert(robot.code === '123456789');
  });

  it ('should not set the typeId of the robot as undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'typeId'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.robotTypeId = undefined;
    assert(robot.robotTypeId === 'typeId');
  });

  it ('should not set the status of the robot as null', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.status = undefined;
    assert(robot.status === RobotStatus.ENABLED);
  });

  it ('should not set the description of the robot as undefined', async () => {
    const robotDTO = {
      nickname: 'robotTeste',
      serialNumber: '123456789',
      code: '123456789',
      description: 'description',
      robotTypeId: 'Type id'
    } as IRobotDTO;

    const robot = Robot.create(robotDTO)?.getValue();
    robot.description = undefined;
    assert(robot.description === 'description');
  });
});
