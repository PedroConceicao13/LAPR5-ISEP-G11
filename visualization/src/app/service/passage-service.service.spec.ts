import { PassageService } from "./passage-service.service";

describe('PassageService', () => {
    let service: PassageService;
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
        service = new PassageService();
    });

    it('should create', () => {
        expect(service).toBeTruthy();
    });

    it('should list passages', (done) => {
        const passages = [{ floorAId: '1', floorBId: '2' }];

        service.listPassages().then((response) => {
            expect(response).toEqual(passages);
            expect(mockHttp.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/passages', true);
            expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            done();
        });

        mockHttp.response = JSON.stringify(passages);
        mockHttp.onload();
    });

    it('should list passages from building', (done) => {
        const buildingCodeA = 'BCA';
        const buildingCodeB = 'BCB';
        const passages = [{ floorAId: '1', floorBId: '2' }];

        service.listPassagesFromBuilding(buildingCodeA, buildingCodeB).then((response) => {
            expect(response).toEqual(passages);
            expect(mockHttp.open).toHaveBeenCalledWith('GET', `http://localhost:4000/api/passages/${buildingCodeA}/${buildingCodeB}`, true);
            expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            done();
        });

        mockHttp.response = JSON.stringify(passages);
        mockHttp.onload();
    });

    it('should list floors of building with passages', (done) => {
        const buildingCode = 'BC';
        const floors = [{ floorId: '1' }];

        service.listFloorsOfBuildingWithPassages(buildingCode).then((response) => {
            expect(response).toEqual(floors);
            expect(mockHttp.open).toHaveBeenCalledWith('GET', `http://localhost:4000/api/passages/${buildingCode}`, true);
            expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            done();
        });

        mockHttp.response = JSON.stringify(floors);
        mockHttp.onload();
    });

    it('should create a passage', (done) => {
        const floorA = { domain_id: '1' };
        const floorB = { domain_id: '2' };

        service.createPassage(floorA, floorB).then((status) => {
            expect(status).toBe(201);
            expect(mockHttp.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/passages', true);
            expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ floorAId: floorA.domain_id, floorBId: floorB.domain_id }));
            done();
        });

        mockHttp.status = 201;
        mockHttp.onload();
    });

    it('should edit a passage', (done) => {
        const passageId = 'PID';
        const floorA = { domain_id: '1' };
        const floorB = { domain_id: '2' };

        service.editPassage(passageId, floorA, floorB).then((status) => {
            expect(status).toBe(200);
            expect(mockHttp.open).toHaveBeenCalledWith('PATCH', `http://localhost:4000/api/passages/${passageId}`, true);
            expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ floorAId: floorA, floorBId: floorB }));
            done();
        });

        mockHttp.status = 200;
        mockHttp.onload();
    });

    it('should handle error when listing passages', (done) => {
        service.listPassages().catch((status) => {
            expect(status).toBe(500);
            done();
        });

        mockHttp.status = 500;
        mockHttp.onload();
    });

    it('should handle error when creating a passage', (done) => {
        const floorA = { domain_id: '1' };
        const floorB = { domain_id: '2' };

        service.createPassage(floorA, floorB).catch((status) => {
            expect(status).toBe(500);
            done();
        });

        mockHttp.status = 500;
        mockHttp.onload();
    });

    it('should handle error when editing a passage', (done) => {
        const passageId = 'PID';
        const floorA = { domain_id: '1' };
        const floorB = { domain_id: '2' };

        service.editPassage(passageId, floorA, floorB).catch((status) => {
            expect(status).toBe(500);
            done();
        });

        mockHttp.status = 500;
        mockHttp.onload();
    });

    it('should edit a passage with only floorA', (done) => {
        const passageId = 'PID';
        const floorA = '1';
        const floorB = '';

        service.editPassage(passageId, floorA, floorB).then((status) => {
            expect(status).toBe(200);
            expect(mockHttp.open).toHaveBeenCalledWith('PATCH', `http://localhost:4000/api/passages/${passageId}`, true);
            expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ floorAId: floorA }));
            done();
        });

        mockHttp.status = 200;
        mockHttp.onload();
    });

    it('should edit a passage with only floorB', (done) => {
        const passageId = 'PID';
        const floorA = '';
        const floorB = '1';

        service.editPassage(passageId, floorA, floorB).then((status) => {
            expect(status).toBe(200);
            expect(mockHttp.open).toHaveBeenCalledWith('PATCH', `http://localhost:4000/api/passages/${passageId}`, true);
            expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ floorBId: floorB }));
            done();
        });

        mockHttp.status = 200;
        mockHttp.onload();
    });

    it('should handle error when listing passages from building', (done) => {
        const buildingCodeA = 'BCA';
        const buildingCodeB = 'BCB';

        service.listPassagesFromBuilding(buildingCodeA, buildingCodeB).catch((status) => {
            expect(status).toBe(500);
            done();
        });

        mockHttp.status = 500;
        mockHttp.onload();
    });


});
