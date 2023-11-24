import { LiftService } from "./lift-service.service";

describe("LiftService", () => {
  let service: LiftService;
  let mockHttp: {
    open: jasmine.Spy,
    setRequestHeader: jasmine.Spy,
    send: jasmine.Spy,
    onload: any,
    status: number,
    response: any

  };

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
    service = new LiftService();
  });

  it("should create", () => {
    expect(service).toBeTruthy();
  });

  it("should create a lift", (done) => {
    const buildingCode = "B1";
    const floorIds = ["F1", "F2"];
    const brand = "Brand";
    const model = "Model";
    const serialNumber = "SN123";
    const description = "Test lift";

    service.createLift(buildingCode, floorIds, brand, model, serialNumber, description).then((status) => {
      expect(status).toBe(201);
      expect(mockHttp.open).toHaveBeenCalledWith("POST", "http://localhost:4000/api/lifts", true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({
        buildingCode,
        floorIds,
        brand,
        model,
        serialNumber,
        description
      }));
      done();
    });

    mockHttp.status = 201;
    mockHttp.onload();
  });

  it("should list lifts", (done) => {
    const lifts = [{
      buildingCode: "B1",
      floorIds: ["F1", "F2"],
      brand: "Brand",
      model: "Model",
      serialNumber: "SN123",
      description: "Test lift"
    }];

    service.listLifts().then((response) => {
      expect(response).toEqual(lifts);
      expect(mockHttp.open).toHaveBeenCalledWith("GET", "http://localhost:4000/api/lifts", true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      done();
    });

    mockHttp.response = JSON.stringify(lifts);
    mockHttp.onload();
  });

  it("should edit a lift", (done) => {
    const domainID = "1";
    const floorIds = ["F1", "F2"];
    const brand = "Updated Brand";
    const model = "Updated Model";
    const serialNumber = "Updated SN123";
    const description = "Updated lift";

    service.editLift(domainID, floorIds, brand, model, serialNumber, description).then((status) => {
      expect(status).toBe(200);
      expect(mockHttp.open).toHaveBeenCalledWith("PATCH", "http://localhost:4000/api/lifts/" + domainID, true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith("Content-Type", "application/json");
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ floorIds, brand, model, serialNumber, description }));
      done();
    });

    mockHttp.onload();
  });

  it('should handle error when creating a lift', (done) => {
    const buildingCode = 'B1';
    const floorIds = ['F1', 'F2'];
    const brand = 'Brand';
    const model = 'Model';
    const serialNumber = 'SN123';
    const description = 'Test lift';

    service.createLift(buildingCode, floorIds, brand, model, serialNumber, description).catch((status) => {
      expect(status).toBe(500);
      done();
    });

    mockHttp.status = 500;
    mockHttp.onload();
  });

  it('should handle error when listing lifts', (done) => {
    service.listLifts().catch((status) => {
      expect(status).toBe(500);
      done();
    });

    mockHttp.status = 500;
    mockHttp.onload();
  });

  it('should handle error when editing a lift', (done) => {
    const domainID = '1';
    const floorIds = ['F1', 'F2'];
    const brand = 'Updated Brand';
    const model = 'Updated Model';
    const serialNumber = 'Updated SN123';
    const description = 'Updated lift';

    service.editLift(domainID, floorIds, brand, model, serialNumber, description).catch((status) => {
      expect(status).toBe(500);
      done();
    });

    mockHttp.status = 500;
    mockHttp.onload();
  });
});
