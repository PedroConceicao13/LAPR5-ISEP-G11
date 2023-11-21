import { Lift } from "../../../../src/domain/lift/lift";
import LiftDTO from "../../../../src/dto/ILiftDTO";
// @ts-ignore
import assert from "assert";

describe("Lift", () => {
  it("should return a valid lift", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isSuccess);
  });

  it('should fail with null value', function () {
    const result = Lift.create(null);
    assert(result.isFailure);
  });

  it('should fail with undefined value', function () {
    const result = Lift.create(undefined);
    assert(result.isFailure);
  });

  it("should return a valid lift with optional fields", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: "brand",
      model: "model",
      serialNumber: "serialNumber",
      description: "description"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isSuccess);
  });

  it("should return a valid lift with brand", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: "brand"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isSuccess);
  });

  it("should return a valid lift with model", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      model: "model"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isSuccess);
  });

  it("should return a valid lift with serialNumber", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      serialNumber: "serialNumber"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isSuccess);
  });

  it("should return a valid lift with description", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      description: "description"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isSuccess);
  });

  it("should return a valid lift with multiple floorIds", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345", "123456"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isSuccess);
  });

  it("should return a valid lift if any optional is null", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: null,
      model: null,
      serialNumber: null,
      description: null
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isSuccess);
  });

  it("should return a valid lift if any optional is undefined", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: undefined,
      model: undefined,
      serialNumber: undefined,
      description: undefined
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isSuccess);
  });

  it("should return a valid lift if any optional is empty", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: "",
      model: "",
      serialNumber: "",
      description: ""
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isSuccess);
  });


  it("should fail if buildingCode is null", async () => {
    const liftDTO = {
      buildingCode: null,
      floorIds: ["12345"]
    } as LiftDTO;

    assert.throws(() => {
      Lift.create(liftDTO);
    });
  });

  it("should fail if buildingCode is undefined", async () => {
    const liftDTO = {
      buildingCode: undefined,
      floorIds: ["12345"]
    } as LiftDTO;

    assert.throws(() => {
      Lift.create(liftDTO);
    });
  });

  it("should fail if buildingCode is empty", async () => {
    const liftDTO = {
      buildingCode: "",
      floorIds: ["12345"]
    } as LiftDTO;

    assert.throws(() => {
      Lift.create(liftDTO);
    });
  });

  it("should fail if buildingCode is too long", async () => {
    const liftDTO = {
      buildingCode: "123456",
      floorIds: ["12345"]
    } as LiftDTO;

    assert.throws(() => {
      Lift.create(liftDTO);
    });
  });

  it("should fail if floorIds is null", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: null
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isFailure);
  });

  it("should fail if floorIds is undefined", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: undefined
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isFailure);
  });

  it("should fail if floorIds is empty", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: []
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isFailure);
  });

  it("should fail if floorIds contains null", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345", null]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isFailure);
  });

  it("should fail if floorIds contains undefined", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345", undefined]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isFailure);
  });

  it("should fail if floorIds contains empty", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345", ""]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.isFailure);
  });

  it("should fail if brand is too long", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: "123456789012345678901234567890123456789012345678901"
    } as LiftDTO;

    assert.throws(() => {
      Lift.create(liftDTO);
    });
  });

  it("should fail if model is too long", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      model: "123456789012345678901234567890123456789012345678901"
    } as LiftDTO;

    assert.throws(() => {
      Lift.create(liftDTO);
    });
  });

  it("should fail if serialNumber is too long", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      serialNumber: "123456789012345678901234567890123456789012345678901"
    } as LiftDTO;

    assert.throws(() => {
      Lift.create(liftDTO);
    });
  });

  it("should fail if serialNumber is not alphanumeric", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      serialNumber: "12345678901234567890123456789012345678901234567890-"
    } as LiftDTO;

    assert.throws(() => {
      Lift.create(liftDTO);
    });
  });

  it("should fail if description is too long", async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      description: "12345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901"
    } as LiftDTO;

    assert.throws(() => {
      Lift.create(liftDTO);
    });
  });

  it("should return correctly every variable", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: "brand",
      model: "model",
      serialNumber: "serialNumber",
      description: "description"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.getValue().buildingCode == "edb");
    assert(lift.getValue().floorIds[0] == "12345");
    assert(lift.getValue().brand == "brand");
    assert(lift.getValue().model == "model");
    assert(lift.getValue().serialNumber == "serialNumber");
    assert(lift.getValue().description == "description");
  });

  it("should not edit buildingCode from lift", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    lift.getValue().edit({ buildingCode: "newBuildingCode" } as LiftDTO);

    assert(lift.getValue().buildingCode == "edb");
  });

  it("should not edit buildingCode from lift if null", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ buildingCode: null } as LiftDTO);
    assert(lift.getValue().buildingCode == "edb");
  });

  it("should not edit buildingCode from lift if undefined", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ buildingCode: undefined } as LiftDTO);

    assert(lift.getValue().buildingCode == "edb");
  });

  it("should not edit buildingCode from lift if empty", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ buildingCode: "" } as LiftDTO);

    assert(lift.getValue().buildingCode == "edb");
  });

  it("should not edit buildingCode from lift if too long", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ buildingCode: "123456" } as LiftDTO);

    assert(lift.getValue().buildingCode == "edb");
  });

  it("should edit floorIds from lift", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ floorIds: ["newFloorId"] } as LiftDTO);

    assert(lift.getValue().floorIds[0] == "newFloorId");
  });

  it("should not edit floorIds from lift if null", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ floorIds: null } as LiftDTO);

    assert(lift.getValue().floorIds[0] == "12345");
  });

  it("should not edit floorIds from lift if undefined", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ floorIds: undefined } as LiftDTO);

    assert(lift.getValue().floorIds[0] == "12345");
  });

  it("should not edit floorIds from lift if empty", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ floorIds: [] } as LiftDTO);

    assert(lift.getValue().floorIds[0] == "12345");
  });

  it("should not edit floorIds from lift if contains null", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ floorIds: ["newFloorId", null] } as LiftDTO);

    assert(lift.getValue().floorIds[0] == "12345");
  });

  it("should not edit floorIds from lift if contains undefined", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ floorIds: ["newFloorId", undefined] } as LiftDTO);

    assert(lift.getValue().floorIds[0] == "12345");
  });

  it("should not edit floorIds from lift if contains empty", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ floorIds: ["newFloorId", ""] } as LiftDTO);

    assert(lift.getValue().floorIds[0] == "12345");
  });

  it("should not edit floorIds from lift if contains too long", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ floorIds: ["123456789012345678901234567890123456789012345678901"] } as LiftDTO);

    assert(lift.getValue().floorIds[0] == "12345");
  });

  it("should edit brand from lift", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: "brand"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ brand: "newBrand" } as LiftDTO);

    assert(lift.getValue().brand == "newBrand");
  });

  it("should not edit brand from lift if null", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: "brand"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ brand: null } as LiftDTO);

    assert(lift.getValue().brand == "brand");
  });

  it("should not edit brand from lift if undefined", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: "brand"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ brand: undefined } as LiftDTO);

    assert(lift.getValue().brand == "brand");
  });

  it("should edit brand from lift if empty", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: "brand"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ brand: "" } as LiftDTO);

    assert(lift.getValue().brand == "");
  });

  it("should not edit brand from lift if too long", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      brand: "brand"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ brand: "123456789012345678901234567890123456789012345678901" } as LiftDTO);

    assert(lift.getValue().brand == "brand");
  });

  it("should edit model from lift", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      model: "model"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ model: "newModel" } as LiftDTO);

    assert(lift.getValue().model == "newModel");
  });

  it("should not edit model from lift if null", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      model: "model"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ model: null } as LiftDTO);

    assert(lift.getValue().model == "model");
  });

  it("should not edit model from lift if undefined", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      model: "model"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ model: undefined } as LiftDTO);

    assert(lift.getValue().model == "model");
  });

  it("should edit model from lift if empty", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      model: "model"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ model: "" } as LiftDTO);

    assert(lift.getValue().model == "");
  });

  it("should not edit model from lift if too long", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      model: "model"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ model: "123456789012345678901234567890123456789012345678901" } as LiftDTO);

    assert(lift.getValue().model == "model");
  });

  it("should edit serialNumber from lift", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      serialNumber: "serialNumber"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ serialNumber: "newSerialNumber" } as LiftDTO);

    assert(lift.getValue().serialNumber == "newSerialNumber");
  });

  it("should not edit serialNumber from lift if null", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      serialNumber: "serialNumber"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ serialNumber: null } as LiftDTO);

    assert(lift.getValue().serialNumber == "serialNumber");
  });

  it("should not edit serialNumber from lift if undefined", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      serialNumber: "serialNumber"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ serialNumber: undefined } as LiftDTO);

    assert(lift.getValue().serialNumber == "serialNumber");
  });

  it("should edit serialNumber from lift if empty", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      serialNumber: "serialNumber"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ serialNumber: "" } as LiftDTO);

    assert(lift.getValue().serialNumber == "");
  });

  it("should not edit serialNumber from lift if too long", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      serialNumber: "serialNumber"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ serialNumber: "123456789012345678901234567890123456789012345678901" } as LiftDTO);

    assert(lift.getValue().serialNumber == "serialNumber");
  });

  it("should edit description from lift", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      description: "description"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ description: "newDescription" } as LiftDTO);

    assert(lift.getValue().description == "newDescription");
  });

  it("should not edit description from lift if null", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      description: "description"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ description: null } as LiftDTO);

    assert(lift.getValue().description == "description");
  });

  it("should not edit description from lift if undefined", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      description: "description"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ description: undefined } as LiftDTO);

    assert(lift.getValue().description == "description");
  });

  it("should edit description from lift if empty", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      description: "description"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ description: "" } as LiftDTO);

    assert(lift.getValue().description == "");
  });

  it("should not edit description from lift if too long", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"],
      description: "description"
    } as LiftDTO;

    const lift = Lift.create(liftDTO);
    lift.getValue().edit({ description: "12345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901" } as LiftDTO);

    assert(lift.getValue().description == "description");
  });

  it("should return an valid id and liftCode", function() {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["12345"]
    } as LiftDTO;

    const lift = Lift.create(liftDTO);

    assert(lift.getValue().id);
    assert(lift.getValue().liftCode);
  });
});
