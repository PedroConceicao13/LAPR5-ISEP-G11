import { BuildingService } from "./building-service.service";

describe('BuildingService', () => {
  let service: BuildingService;
  let mockHttp: { open: jasmine.Spy, setRequestHeader: jasmine.Spy, send: jasmine.Spy, onload: any, status: number, response: any };

  beforeEach(() => {
    mockHttp = {
      open: jasmine.createSpy('open'),
      setRequestHeader: jasmine.createSpy('setRequestHeader'),
      send: jasmine.createSpy('send'),
      onload: null,
      status: 200,
      response: null
    };
    (window as any).XMLHttpRequest = jasmine.createSpy('XMLHttpRequest').and.returnValue(mockHttp);
    service = new BuildingService();
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });

  it('should create a building', (done) => {
    const buildingCode = 'BC';
    const name = 'Building 1';
    const maxLength = 100;
    const maxWidth = 100;
    const description = 'Test building';

    service.createBuilding(buildingCode, name, maxLength, maxWidth, description).then((status) => {
      expect(status).toBe(201);
      expect(mockHttp.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/buildings', true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ buildingCode, name, maxLength, maxWidth, description }));
      done();
    });

    mockHttp.status = 201;
    mockHttp.onload();
  });

  it('should list buildings', (done) => {
    const buildings = [{ buildingCode: 'BC', name: 'Building 1', maxLength: 100, maxWidth: 100, description: 'Test building' }];

    service.listBuildings().then((response) => {
      expect(response).toEqual(buildings);
      expect(mockHttp.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/buildings', true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      done();
    });

    mockHttp.response = JSON.stringify(buildings);
    mockHttp.onload();
  });

  it('should edit a building', (done) => {
    const buildingCode = 'BC';
    const name = 'Building 1';
    const maxLength = 100;
    const maxWidth = 100;
    const description = 'Test building';

    service.editBuilding(buildingCode, name, maxLength, maxWidth, description).then((status) => {
      expect(status).toBe(200);
      expect(mockHttp.open).toHaveBeenCalledWith('PATCH', `http://localhost:4000/api/buildings/${buildingCode}`, true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ name, maxLength, maxWidth, description }));
      done();
    });

    mockHttp.status = 200;
    mockHttp.onload();
  });

  it('should list buildings with max and min floors', (done) => {
    const min = 1;
    const max = 5;
    const buildings = [{ buildingCode: 'BC', name: 'Building 1', maxLength: 100, maxWidth: 100, description: 'Test building' }];

    service.listBuildingsWithMaxAndMinFloors(min, max).then((response) => {
      expect(response).toEqual(buildings);
      expect(mockHttp.open).toHaveBeenCalledWith('GET', `http://localhost:4000/api/buildings/${min}/${max}`, true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      done();
    });

    mockHttp.response = JSON.stringify(buildings);
    mockHttp.onload();
  });

  it('should handle error when creating a building', (done) => {
    const buildingCode = 'BC';
    const name = 'Building 1';
    const maxLength = 100;
    const maxWidth = 100;
    const description = 'Test building';

    service.createBuilding(buildingCode, name, maxLength, maxWidth, description).catch((status) => {
      expect(status).toBe(500);
      done();
    });

    mockHttp.status = 500;
    mockHttp.onload();
  });

  it('should handle error when listing buildings', (done) => {
    service.listBuildings().catch((status) => {
      expect(status).toBe(500);
      done();
    });

    mockHttp.status = 500;
    mockHttp.onload();
  });

  it('should handle error when editing a building', (done) => {
    const buildingCode = 'BC';
    const name = 'Building 1';
    const maxLength = 100;
    const maxWidth = 100;
    const description = 'Test building';

    service.editBuilding(buildingCode, name, maxLength, maxWidth, description).catch((status) => {
      expect(status).toBe(500);
      done();
    });

    mockHttp.status = 500;
    mockHttp.onload();
  });

  it('should handle error when listing buildings with max and min floors', (done) => {
    const min = 1;
    const max = 5;

    service.listBuildingsWithMaxAndMinFloors(min, max).catch((status) => {
      expect(status).toBe(500);
      done();
    });

    mockHttp.status = 500;
    mockHttp.onload();
  });
});
