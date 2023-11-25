import { FloorService } from "./floor-service.service";

describe("FloorService", () => {
  let service: FloorService;
  let mockHttp: { open: jasmine.Spy, setRequestHeader: jasmine.Spy, send: jasmine.Spy, onload: any, status: number, response: any };

  beforeEach(() => {
    mockHttp = {
      open: jasmine.createSpy("open"),
      setRequestHeader: jasmine.createSpy("setRequestHeader"),
      send: jasmine.createSpy("send"),
      onload: null,
      status: 200,
      response: null
    };
    (window as any).XMLHttpRequest = jasmine.createSpy("XMLHttpRequest").and.returnValue(mockHttp);
    service = new FloorService();
  });

  it("should create", () => {
    expect(service).toBeTruthy();
  });

  it("should create a floor", (done) => {
    const floorNumber = 1;
    const length = 10;
    const width = 10;
    const buildingCode = "B1";
    const description = "Test floor";

    service.createFloor(floorNumber, length, width, buildingCode, description).then((status) => {
      expect(status).toBe(201);
      expect(mockHttp.open).toHaveBeenCalledWith("POST", "http://localhost:4000/api/floors", true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ floorNumber, length, width, buildingCode, description }));
      done();
    });

    mockHttp.status = 201;
    mockHttp.onload();
  });

  it("should list floors", (done) => {
    const floors = [{ floorNumber: 1, length: 10, width: 10, buildingCode: "B1", description: "Test floor" }];

    service.listFloors().then((response) => {
      expect(response).toEqual(floors);
      expect(mockHttp.open).toHaveBeenCalledWith("GET", "http://localhost:4000/api/floors", true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      done();
    });

    mockHttp.response = JSON.stringify(floors);
    mockHttp.onload();
  });

  it("should edit a floor", (done) => {
    const domainID = "1";
    const floorNumber = 2;
    const length = 20;
    const width = 20;
    const description = "Updated floor";

    service.editFloor(domainID, floorNumber, length, width, description).then((status) => {
      expect(status).toBe(200);
      expect(mockHttp.open).toHaveBeenCalledWith("PATCH", "http://localhost:4000/api/floors/" + domainID, true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ floorNumber, length, width, description }));
      done();
    });

    mockHttp.onload();
  });

  it("should return 400 when editing a floor with invalid length", (done) => {
    const domainID = "1";
    const floorNumber = 2;
    const length = -20;
    const width = 20;
    const description = "Updated floor";

    service.editFloor(domainID, floorNumber, length, width, description).catch((status) => {
      expect(status).toBe(400);
      expect(mockHttp.open).toHaveBeenCalledWith("PATCH", "http://localhost:4000/api/floors/" + domainID, true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ floorNumber, length, width, description }));
      done();
    });

    mockHttp.status = 400;
    mockHttp.onload();
  });

  it("should return 400 when editing a floor with invalid width", (done) => {
    const domainID = "1";
    const floorNumber = 2;
    const length = 20;
    const width = -20;
    const description = "Updated floor";

    service.editFloor(domainID, floorNumber, length, width, description).catch((status) => {
      expect(status).toBe(400);
      expect(mockHttp.open).toHaveBeenCalledWith("PATCH", "http://localhost:4000/api/floors/" + domainID, true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ floorNumber, length, width, description }));
      done();
    });

    mockHttp.status = 400;
    mockHttp.onload();
  });

  it("should list floors of a building", (done) => {
    const buildingCode = "B1";
    const floors = [{ floorNumber: 1, length: 10, width: 10, buildingCode: "B1", description: "Test floor" }];

    service.listFloorsOfABuilding(buildingCode).then((response) => {
      expect(response).toEqual(floors);
      expect(mockHttp.open).toHaveBeenCalledWith("GET", "http://localhost:4000/api/floors/" + buildingCode, true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      done();
    });

    mockHttp.response = JSON.stringify(floors);
    mockHttp.onload();
  });

  it("should return 400 when error list floors", (done) => {
    service.listFloors().catch((status) => {
      expect(status).toBe(400);
      expect(mockHttp.open).toHaveBeenCalledWith("GET", "http://localhost:4000/api/floors", true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      done();
    });

    mockHttp.status = 400;
    mockHttp.onload();
  });

  it("should return 400 when error listing floors of a building", (done) => {
    const buildingCode = "B1";

    service.listFloorsOfABuilding(buildingCode).catch((status) => {
      expect(status).toBe(400);
      expect(mockHttp.open).toHaveBeenCalledWith("GET", "http://localhost:4000/api/floors/" + buildingCode, true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      done();
    });

    mockHttp.status = 400;
    mockHttp.onload();
  });

  it("should return 400 when creating a floor with invalid length", (done) => {
    const floorNumber = 1;
    const length = -10;
    const width = 10;
    const buildingCode = "B1";
    const description = "Test floor";

    service.createFloor(floorNumber, length, width, buildingCode, description).catch((status) => {
      expect(status).toBe(400);
      expect(mockHttp.open).toHaveBeenCalledWith("POST", "http://localhost:4000/api/floors", true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ floorNumber, length, width, buildingCode, description }));
      done();
    });

    mockHttp.status = 400;
    mockHttp.onload();
  });

  it("should return 400 when creating a floor with invalid width", (done) => {
    const floorNumber = 1;
    const length = 10;
    const width = -10;
    const buildingCode = "B1";
    const description = "Test floor";

    service.createFloor(floorNumber, length, width, buildingCode, description).catch((status) => {
      expect(status).toBe(400);
      expect(mockHttp.open).toHaveBeenCalledWith("POST", "http://localhost:4000/api/floors", true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ floorNumber, length, width, buildingCode, description }));
      done();
    });

    mockHttp.status = 400;
    mockHttp.onload();
  });

});
