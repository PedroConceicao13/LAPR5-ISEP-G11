// @ts-ignore
import assert from "assert";
import { UniqueEntityID } from "../../../../src/core/domain/UniqueEntityID";
import { Floor } from "../../../../src/domain/floor/floor";


describe("Floor", () => {

  it("should return a valid floor", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    const floor = Floor.create(floorDTO);

    assert(floor.isSuccess);
  });

  it("should return a failure when the length is negative or 0", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 2,
      length: -1,
      width: 50,
      buildingCode: "EDB",
      description: "description"
    };

    const floor = Floor.create(floorDTO);

    assert(floor.isFailure);
  });

  it("should return a failure when the width is negative or 0", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: -20,
      buildingCode: "EDB",
      description: "description"
    };

    const floor = Floor.create(floorDTO);

    assert(floor.isFailure);
  });

  it("should return a failure when the building description is longer than 5 characters", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: 20,
      buildingCode: "EDB",
      description: "The third floor of the building is a bustling hub of activity. As you step out of the elevator, you’re greeted by a long, wide corridor lined with doors on both sides. Each door leads to an office, each a world of its own. The offices vary in size, but each is designed to provide a comfortable and productive environment for its occupant."
    };

    const floor = Floor.create(floorDTO);

    assert(floor.isFailure);

  });

  it("should return a failure when the building description is longer than 5 characters", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: 20,
      buildingCode: "ABCDEF",
      description: "The third floor of the building is a bustling hub of activity. As you step out of the elevator, you’re greeted by a long, wide corridor lined with doors on both sides. Each door leads to an office, each a world of its own. The offices vary in size, but each is designed to provide a comfortable and productive environment for its occupant."
    };

    const floor = Floor.create(floorDTO);

    assert(floor.isFailure);

  });

  it("should return a failure when the floorNumber is null or undefined", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: null,
      length: 20,
      width: 20,
      buildingCode: "EDB",
      description: "description"
    };

    const floor = Floor.create(floorDTO);

    assert(floor.isFailure);
  });

  it("should return a failure when the length is null or undefined", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 4,
      length: null,
      width: 20,
      buildingCode: "EDB",
      description: "description"
    };

    const floor = Floor.create(floorDTO);

    assert(floor.isFailure);
  });

  it("should return a failure when the width is null or undefined", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: null,
      buildingCode: "EDB",
      description: "description"
    };

    const floor = Floor.create(floorDTO);

    assert(floor.isFailure);
  });

  it("should return a failure when the buildingCode is null or undefined", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: 20,
      buildingCode: null,
      description: "description"
    };

    const floor = Floor.create(floorDTO);

    assert(floor.isFailure);
  });

  it("should return a valid floor when the description is null or undefined", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: 20,
      buildingCode: "EDB",
      description: null
    };

    const floor = Floor.create(floorDTO);

    assert(floor.isSuccess);
  });

  it("should return the floor number of the floor", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: 20,
      buildingCode: "EDB",
      description: "description"
    };


    const floor = Floor.create(floorDTO);

    assert(floor.getValue().floorNumber === floorDTO.floorNumber);
  });

  it("should return the length of the floor", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: 20,
      buildingCode: "EDB",
      description: "description"
    };

    const floor = Floor.create(floorDTO);

    assert(floor.getValue().length === floorDTO.length);

  });

  it("should return the width of the floor", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: 20,
      buildingCode: "EDB",
      description: "description"
    };

    const floor = Floor.create(floorDTO);

    assert(floor.getValue().width === floorDTO.width);

  });

  it("should return the building description of the floor", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: 20,
      buildingCode: "EDB",
      description: "description"
    };

    const floor = Floor.create(floorDTO);

    assert(floor.getValue().buildingCode === floorDTO.buildingCode);

  });

  it("should return the description of the floor", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: 20,
      buildingCode: "EDB",
      description: "This is the building description."
    };

    const floor = Floor.create(floorDTO);

    assert(floor.getValue().description === floorDTO.description);

  });

  it("should return the domainID of the floor", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: 20,
      buildingCode: "EDB",
      description: "This is the building description."
    };

    const floor = Floor.create(floorDTO, new UniqueEntityID("id3edb"));

    assert(floor.getValue().domain_id.toValue() !== null);

  });

  it("should edit the floor", async () => {

    const floorDTO = {
      domain_id: "123",
      floorNumber: 3,
      length: 20,
      width: 20,
      buildingCode: "EDB",
      description: "This is the building description."
    };

    const floor = Floor.create(floorDTO, new UniqueEntityID("id3edb"));

    const newFloorDTO = {
      domain_id: "123",
      floorNumber: 4,
      length: 30,
      width: 30,
      buildingCode: "EDB",
      description: "This is the new building description."
    };

    floor.getValue().edit(newFloorDTO);

    assert(floor.getValue().floorNumber === 4);
    assert(floor.getValue().length === 30);
    assert(floor.getValue().width === 30);
    assert(floor.getValue().description === "This is the new building description.");
  });
});
