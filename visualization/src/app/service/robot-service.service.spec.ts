import {RobotService} from "./robot-service.service";

describe('RobotService', () => {
  let service: RobotService;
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
    service = new RobotService();
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });

  it('should create a robot', (done) => {
    const nickname = 'TestBot';
    const serialNumber = 'SN123';
    const code = 'C123';
    const description = 'Test robot';
    const robotTypeCode = 'RT123';

    service.createRobot(nickname, serialNumber, code, description, robotTypeCode).then((status) => {
      expect(status).toBe(201);
      expect(mockHttp.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/robots', true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ nickname, serialNumber, code, description, robotTypeCode }));
      done();
    });

    mockHttp.status = 201;
    mockHttp.onload();
  });

  it('should list robots', (done) => {
    const robots = [{ nickname: 'TestBot', serialNumber: 'SN123', code: 'C123', description: 'Test robot', robotTypeCode: 'RT123' }];

    service.listRobots().then((response) => {
      expect(response).toEqual(robots);
      expect(mockHttp.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/robots', true);
      expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
      done();
    });

    mockHttp.response = JSON.stringify(robots);
    mockHttp.onload();
  });

  it('should disable a robot', () => {
    const code = 'C123';

    service.disableRobot(code);

    expect(mockHttp.open).toHaveBeenCalledWith('PATCH', 'http://localhost:4000/api/robots/' + code, true);
    expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
  });

  it('should handle error when creating a robot', (done) => {
    const nickname = 'TestBot';
    const serialNumber = 'SN123';
    const code = 'C123';
    const description = 'Test robot';
    const robotTypeCode = 'RT123';

    service.createRobot(nickname, serialNumber, code, description, robotTypeCode).catch((status) => {
      expect(status).toBe(500);
      done();
    });

    mockHttp.status = 500;
    mockHttp.onload();
  });

  it('should handle error when listing robots', (done) => {
    service.listRobots().catch((status) => {
      expect(status).toBe(500);
      done();
    });

    mockHttp.status = 500;
    mockHttp.onload();
  });

  it('should disable a robot and handle success', () => {
    const code = 'C123';

    service.disableRobot(code);

    expect(mockHttp.open).toHaveBeenCalledWith('PATCH', 'http://localhost:4000/api/robots/' + code, true);
    expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');

    mockHttp.status = 200;
    mockHttp.onload();
  });

  it('should disable a robot and handle error', () => {
    const code = 'C123';

    service.disableRobot(code);

    expect(mockHttp.open).toHaveBeenCalledWith('PATCH', 'http://localhost:4000/api/robots/' + code, true);
    expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');

    mockHttp.status = 500;
    mockHttp.onload();
  });
});
