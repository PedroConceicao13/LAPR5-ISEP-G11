import { RobotTypeService } from './robotType-service.service';

describe('RobotTypeService', () => {
  let service: RobotTypeService;
  let mockXHR: any;

  beforeEach(() => {
    service = new RobotTypeService();
    mockXHR = {
      open: jasmine.createSpy('open'),
      send: jasmine.createSpy('send'),
      setRequestHeader: jasmine.createSpy('setRequestHeader'),
      onload: null,
      status: 200,
      response: JSON.stringify([{
        code: 'R1',
        brand: 'Brand1',
        model: 'Model1',
        taskType: ['Task1', 'Task2']
      }])
    };
    spyOn(window, 'XMLHttpRequest').and.returnValue(mockXHR);
  });

  it('should create a robot type', (done) => {
    const robotType = {
      code: 'R1',
      brand: 'Brand1',
      model: 'Model1',
      taskType: ['Task1', 'Task2']
    };

    service.createRobotType(robotType.code, robotType.brand, robotType.model, robotType.taskType).then((status) => {
      expect(status).toEqual(201);
      expect(mockXHR.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/robotTypes', true);
      expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      expect(mockXHR.send).toHaveBeenCalledWith(JSON.stringify(robotType));
      done();
    });

    mockXHR.status = 201;
    mockXHR.onload();
  });

  it('should list all robot types', (done) => {
    service.listRobotTypes().then((robotTypes) => {
      expect(robotTypes).toEqual([{
        code: 'R1',
        brand: 'Brand1',
        model: 'Model1',
        taskType: ['Task1', 'Task2']
      }]);
      expect(mockXHR.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/robotTypes', true);
      expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      expect(mockXHR.send).toHaveBeenCalled();
      done();
    });

    mockXHR.onload();
  });

  it('should handle errors when creating a robot type', (done) => {
    const robotType = {
      code: 'R1',
      brand: 'Brand1',
      model: 'Model1',
      taskType: ['Task1', 'Task2']
    };

    mockXHR.status = 500;
    service.createRobotType(robotType.code, robotType.brand, robotType.model, robotType.taskType).catch((status) => {
      expect(status).toEqual(500);
      expect(mockXHR.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/robotTypes', true);
      expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      expect(mockXHR.send).toHaveBeenCalledWith(JSON.stringify(robotType));
      done();
    });

    mockXHR.onload();
  });

  it('should handle errors when listing robot types', (done) => {
    mockXHR.status = 500;
    service.listRobotTypes().catch((status) => {
      expect(status).toEqual(500);
      expect(mockXHR.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/robotTypes', true);
      expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      expect(mockXHR.send).toHaveBeenCalled();
      done();
    });

    mockXHR.onload();
  });

});
