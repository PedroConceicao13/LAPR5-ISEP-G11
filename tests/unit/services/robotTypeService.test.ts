import IRobotTypeRepo from "../../../src/services/IRepos/IRobotTypeRepo";
import { instance, mock, when } from "ts-mockito";
import { expect } from "chai";
import { TaskType } from "../../../src/domain/taskType";
import IRobotTypeService from "../../../src/services/IServices/IRobotTypeService";
import RobotTypeService from "../../../src/services/robotTypeService";
import { RobotType } from "../../../src/domain/robotType";
import { UniqueEntityID } from "../../../src/core/domain/UniqueEntityID";
import sinon from "sinon";
import { Result } from "../../../src/core/logic/Result";


describe("Robot Type Service", function() {

  let robotTypeRepo: IRobotTypeRepo;
  let robotTypeService: IRobotTypeService;

  beforeEach(function() {
    robotTypeRepo = mock<IRobotTypeRepo>();
    robotTypeService = new RobotTypeService(instance (robotTypeRepo));
  });

  afterEach(function() {
    robotTypeRepo = null;
  });

  it("should create a robot type with mocked results", async function() {

    const robotTypeDTO = {
      description: "test",
      brand: "test",
      model: "test",
      taskType: [TaskType.DELIVERY]
    };

    const result = await robotTypeService.createRobotType(robotTypeDTO);

    expect(result.isSuccess).to.be.true;

  });

  it("should not create a robot type with invalid description", async function() {

    const robotTypeDTO = {
      description: "type description type description type description",
      brand: "test",
      model: "test",
      taskType: [TaskType.DELIVERY]
    }

    const result = await robotTypeService.createRobotType(robotTypeDTO);

    expect(result.isFailure).to.be.true;

  });

  it("should not create a robot type with invalid brand", async function() {

    const robotTypeDTO = {
      description: "type description type description type description",
      brand: "type brand type brand type brand type brand type brand type brand type brand type brand",
      model: "test",
      taskType: [TaskType.DELIVERY]
    }

    const result = await robotTypeService.createRobotType(robotTypeDTO);

    expect(result.isFailure).to.be.true;

  });

  it("should not create a robot type with invalid model", async function() {

    const robotTypeDTO = {
      description: "type description type description type description",
      brand: "test",
      model: "model model model model model model model model model model model model model model model model model",
      taskType: [TaskType.DELIVERY]
    }

    const result = await robotTypeService.createRobotType(robotTypeDTO);

    expect(result.isFailure).to.be.true;

  });

  it("should handle errors during robot type creation", async function() {
    const robotTypeDTO = {
      description: "test",
      brand: "test",
      model: "test",
      taskType: [TaskType.DELIVERY]
    };



    const robotType = RobotType.create(robotTypeDTO);
    const id = new UniqueEntityID("1234567890");


    try {
      const result = await robotTypeService.createRobotType(robotTypeDTO);
    } catch (e) {
      expect(e.message).to.equal('Test error');
    }
  });


  it("should handle errors during robot type creation", async function() {

    const robotTypeDTO = {
      description: "test",
      brand: "test",
      model: "test",
      taskType: [TaskType.DELIVERY]
    };

    sinon.stub(RobotType, 'create').returns(Result.fail<RobotType>('Test error'));

    const result = await robotTypeService.createRobotType(robotTypeDTO);

    expect(result.isFailure).to.be.true;
    expect(result.error).to.equal('Test error');

    // Remember to restore the stub after the test
    (RobotType.create as any).restore();
  });

  it("should throw the error", async function() {

    const robotTypeDTO = {
      description: "test",
      brand: "test",
      model: "test",
      taskType: [TaskType.DELIVERY]
    };

    sinon.stub(RobotType, 'create').throws(new Error('Test error'));

    try {
      const result = await robotTypeService.createRobotType(robotTypeDTO);
    } catch (e) {
      expect(e.message).to.equal('Test error');
    }
  });

});
