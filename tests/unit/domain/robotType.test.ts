import { TaskType } from "../../../src/domain/taskType";
import { RobotType } from "../../../src/domain/robotType";
import assert from "assert";
import { UniqueEntityID } from "../../../src/core/domain/UniqueEntityID";


describe("Robot Type", () => {

  it("should return robotType", async () => {

    const robotTypeDTO = {
      description: "type description",
      brand: "type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO);

    assert(robotType.isSuccess);
  });

  it("should return error when description is longer than 25 characters", async () => {

    const robotTypeDTO = {
      description: "type description type description type description",
      brand: "type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO);

    assert(robotType.isFailure);
  });

  it("should return error when brand is longer than 50 characters", async () => {
    const robotTypeDTO = {
      description: "type description",
      brand: "type brand type brand type brand type brand type brand type brand type brand type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO);

    assert(robotType.isFailure);
  });

  it("should return error when model is longer than 100 characters", async () => {
    const robotTypeDTO = {
      description: "type description",
      brand: "type brand",
      model: "model model model model model model model model model model model model model model model model model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO);

    assert(robotType.isFailure);
  });

  it("should not change to an invalid description", async () => {

    const robotTypeDTO = {
      description: "type description",
      brand: "type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO);
    robotType.getValue().description = "type description type description type description";
    assert(robotType.getValue().description === robotTypeDTO.description);

  });

  it("should not change to an invalid brand", async () => {

    const robotTypeDTO = {
      description: "type description",
      brand: "type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO);
    robotType.getValue().brand = "type brand type brand type brand type brand type brand type brand type brand type brand";
    assert(robotType.getValue().brand === robotTypeDTO.brand);

  });

  it("should not change to an invalid model", async () => {

    const robotTypeDTO = {
      description: "type description",
      brand: "type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO);
    robotType.getValue().model = "model model model model model model model model model model model model model model model model model ";
    assert(robotType.getValue().model === robotTypeDTO.model);

  });

  it("should return the id", async () => {

    const robotTypeDTO = {
      description: "type description",
      brand: "type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO, new UniqueEntityID("1234567890"));
    assert(robotType.getValue().id !== null);

  });

  it("should return the robotTypeId", async () => {

    const robotTypeDTO = {
      description: "type description",
      brand: "type brand",
      model: "type model",
      taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
    };

    const robotType = RobotType.create(robotTypeDTO, new UniqueEntityID("1234567890"));
    assert(robotType.getValue().robotTypeId !== null);

  });

  it("should return a valid robotType when the description is changed to a valid one", async () => {

      const robotTypeDTO = {
        description: "type description",
        brand: "type brand",
        model: "type model",
        taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
      };
      const newDescription = "new description";

      const robotType = RobotType.create(robotTypeDTO);
      robotType.getValue().description = newDescription;
      assert(robotType.getValue().description === newDescription);
  });

  it("should return a valid robotType when the brand is changed to a valid one", async () => {

      const robotTypeDTO = {
        description: "type description",
        brand: "type brand",
        model: "type model",
        taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
      };
      const newBrand = "new brand";

      const robotType = RobotType.create(robotTypeDTO);
      robotType.getValue().brand = newBrand;
      assert(robotType.getValue().brand === newBrand);
  });

  it("should return a valid robotType when the model is changed to a valid one", async () => {

      const robotTypeDTO = {
        description: "type description",
        brand: "type brand",
        model: "type model",
        taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
      };
      const newModel = "new model";

      const robotType = RobotType.create(robotTypeDTO);
      robotType.getValue().model = newModel;
      assert(robotType.getValue().model === newModel);
  });

  it("should return a valid robotType when the taskType is changed to a valid one", async () => {

      const robotTypeDTO = {
        description: "type description",
        brand: "type brand",
        model: "type model",
        taskType: [TaskType.SURVEILLANCE]
      };
      const newTaskType = [TaskType.DELIVERY];

      const robotType = RobotType.create(robotTypeDTO);
      robotType.getValue().taskType = newTaskType;
      assert(robotType.getValue().taskType === newTaskType);
  });

  it("should return a invalid robotType when a required field is not provided", async () => {


      const robotTypeDTO = {
        description: "type description",
        brand: null,
        model: "type model",
        taskType: [TaskType.SURVEILLANCE, TaskType.DELIVERY]
      };

      const robotType = RobotType.create(robotTypeDTO);

      assert(robotType.isFailure);

    });
});
