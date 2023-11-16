import { TaskType } from "../../../../src/domain/robot_type/taskType";
import { RobotType } from "../../../../src/domain/robot_type/robotType";
// @ts-ignore
import assert from "assert";
import { UniqueEntityID } from "../../../../src/core/domain/UniqueEntityID";


describe("Robot Type", () => {

  it("should return robotType", async () => {

    const robotTypeDTO = {
      domainId: "domainId",
      code: "code",
      brand: "type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO);

    assert(robotType.isSuccess);
  });

  it("should return error when description is longer than 25 characters", async () => {

    const robotTypeDTO = {
      domainId: "domainId",
      code: "a".repeat(26),
      brand: "type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO);

    assert(robotType.isFailure);
  });

  it("should return error when brand is longer than 50 characters", async () => {
    const robotTypeDTO = {
      domainId: "domainId",
      code: "code",
      brand: "type brand type brand type brand type brand type brand type brand type brand type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO);

    assert(robotType.isFailure);
  });

  it("should return error when model is longer than 100 characters", async () => {
    const robotTypeDTO = {
      domainId: "domainId",
      code: "code",
      brand: "type brand",
      model: "model model model model model model model model model model model model model model model model model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO);

    assert(robotType.isFailure);
  });

  it("should return the id", async () => {

    const robotTypeDTO = {
      domainId: "domainId",
      code: "code",
      brand: "type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO, new UniqueEntityID("1234567890"));
    assert(robotType.getValue().id.toString() === "1234567890");
  });

  it("should return a invalid robotType when a required field is not provided", async () => {


      const robotTypeDTO = {
        domainId: "domainId",
        code: "code",
        brand: null,
        model: "type model",
        taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
      };

      const robotType = RobotType.create(robotTypeDTO);

      assert(robotType.isFailure);

    });
});
