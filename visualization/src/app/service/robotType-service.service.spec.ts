import { RobotTypeService } from "./robotType-service.service";

describe('RobotTypeService', () => {
  let service: RobotTypeService;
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
    service = new RobotTypeService();
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });

  it('should create a robot type', (done) => {
    const code = 'R1';
    const brand = 'Brand1';
    const model = 'Model1';
    const taskType = ['Task1', 'Task2'];

    service.createRobotType(code, brand, model, taskType).then((status) => {
      expect(status).toBe(201);
      expect(mockHttp.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/robotTypes', true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ code, brand, model, taskType }));
      done();
    });

    mockHttp.status = 201;
    mockHttp.onload();
  });

  it('should list robot types', (done) => {
    const robotTypes = [{ code: 'R1', brand: 'Brand1', model: 'Model1', taskType: ['Task1', 'Task2'] }];

    service.listRobotTypes().then((response) => {
      expect(response).toEqual(robotTypes);
      expect(mockHttp.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/robotTypes', true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      done();
    });

    mockHttp.response = JSON.stringify(robotTypes);
    mockHttp.onload();
  });

  it('should handle error when creating a robot type', (done) => {
    const code = 'R1';
    const brand = 'Brand1';
    const model = 'Model1';
    const taskType = ['Task1', 'Task2'];

    mockHttp.status = 500;
    service.createRobotType(code, brand, model, taskType).catch((status) => {
      expect(status).toBe(500);
      expect(mockHttp.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/robotTypes', true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ code, brand, model, taskType }));
      done();
    });

    mockHttp.onload();
  });

  it('should handle error when listing robot types', (done) => {
    mockHttp.status = 500;
    service.listRobotTypes().catch((status) => {
      expect(status).toBe(500);
      expect(mockHttp.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/robotTypes', true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      done();
    });

    mockHttp.onload();
  });
});
