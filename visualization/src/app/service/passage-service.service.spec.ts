import {PassageService} from "./passage-service.service";

describe('PassageService', () => {
    let service: PassageService;
    let mockXHR: any;

    beforeEach(() => {
        service = new PassageService();
        mockXHR = {
            open: jasmine.createSpy('open'),
            send: jasmine.createSpy('send'),
            setRequestHeader: jasmine.createSpy('setRequestHeader'),
            onload: null,
            status: 200,
            response: JSON.stringify([{
                floorAId: '1',
                floorBId: '2',
            }])
        };
        spyOn(window, 'XMLHttpRequest').and.returnValue(mockXHR);
    });

    it('should list all passages', (done) => {
        service.listPassages().then((passages) => {
            expect(passages).toEqual([{
                floorAId: '1',
                floorBId: '2',
            }]);
            expect(mockXHR.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/passages', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalled();
            done();
        });

        mockXHR.onload();
    });

    it('should list passages from building', (done) => {
        service.listPassagesFromBuilding('A', 'B').then((passages) => {
            expect(passages).toEqual([{
                floorAId: '1',
                floorBId: '2',
            }]);
            expect(mockXHR.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/passages/A/B', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalled();
            done();
        });

        mockXHR.onload();
    });

    it('should list floors of building with passages', (done) => {
        service.listFloorsOfBuildingWithPassages('A').then((floors) => {
            expect(floors).toEqual([{
                floorAId: '1',
                floorBId: '2',
            }]);
            expect(mockXHR.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/passages/A', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalled();
            done();
        });

        mockXHR.onload();
    });

    it('should create a passage', (done) => {
        const floorA = { domain_id: '1' };
        const floorB = { domain_id: '2' };
        mockXHR.response = JSON.stringify({ floorAId: '1', floorBId: '2' });
        service.createPassage(floorA, floorB).then((response) => {
            expect(response).toEqual(JSON.stringify({ floorAId: '1', floorBId: '2' }));
            expect(mockXHR.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/passages', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalledWith(JSON.stringify({ floorAId: '1', floorBId: '2' }));
            done();
        });

        mockXHR.status = 201;
        mockXHR.onload();
    });



    it('should edit a passage', (done) => {
        const floorA = { domain_id: '1' };
        const floorB = { domain_id: '2' };
        mockXHR.response = JSON.stringify({ floorAId: '1', floorBId: '2' });
        service.editPassage('1', floorA.domain_id, floorB.domain_id).then((response) => {
            expect(response).toEqual(JSON.stringify({ floorAId: '1', floorBId: '2' }));
            expect(mockXHR.open).toHaveBeenCalledWith('PATCH', 'http://localhost:4000/api/passages/1', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalledWith(JSON.stringify({ floorAId: '1', floorBId: '2' }));
            done();
        });
        mockXHR.status = 200;
        mockXHR.onload();
    });

    it('should handle errors when listing passages', (done) => {
        mockXHR.status = 500; // Simula um erro do servidor
        service.listPassages().catch((status) => {
            expect(status).toEqual(500);
            expect(mockXHR.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/passages', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalled();
            done();
        });

        mockXHR.onload();
    });

    it('should handle errors when listing passages from building', (done) => {
        mockXHR.status = 500; // Simula um erro do servidor
        service.listPassagesFromBuilding('A', 'B').catch((status) => {
            expect(status).toEqual(500);
            expect(mockXHR.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/passages/A/B', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalled();
            done();
        });

        mockXHR.onload();
    });

    it('should handle errors when listing floors of building with passages', (done) => {
        mockXHR.status = 500; // Simula um erro do servidor
        service.listFloorsOfBuildingWithPassages('A').catch((status) => {
            expect(status).toEqual(500);
            expect(mockXHR.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/passages/A', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalled();
            done();
        });

        mockXHR.onload();
    });

    it('should handle errors when creating a passage', (done) => {
        const floorA = { domain_id: '1' };
        const floorB = { domain_id: '2' };
        mockXHR.response = JSON.stringify({ floorAId: '1', floorBId: '2' });
        mockXHR.status = 500; // Simula um erro do servidor
        service.createPassage(floorA, floorB).catch((response) => {
            expect(response).toEqual(JSON.stringify({ floorAId: '1', floorBId: '2' }));
            expect(mockXHR.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/passages', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalledWith(JSON.stringify({ floorAId: floorA.domain_id, floorBId: floorB.domain_id }));
            done();
        });

        mockXHR.onload();
    });


    it('should handle errors when editing a passage', (done) => {
        const floorA = { domain_id: '1' };
        const floorB = { domain_id: '2' };
        mockXHR.response = JSON.stringify({ floorAId: '1', floorBId: '2' });
        mockXHR.status = 500; // Simula um erro do servidor
        service.editPassage('1', floorA.domain_id, floorB.domain_id).catch((response) => {
            expect(response).toEqual(JSON.stringify({ floorAId: '1', floorBId: '2' }));
            expect(mockXHR.open).toHaveBeenCalledWith('PATCH', 'http://localhost:4000/api/passages/1', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalledWith(JSON.stringify({ floorAId: floorA.domain_id, floorBId: floorB.domain_id }));
            done();
        });

        mockXHR.onload();
    });

    it('should edit a passage with only floorA', (done) => {
        const floorA = '1';
        const floorB = '';
        mockXHR.response = JSON.stringify({ floorAId: '1' });
        service.editPassage('1', floorA, floorB).then((response) => {
            expect(response).toEqual(JSON.stringify({ floorAId: '1' }));
            expect(mockXHR.open).toHaveBeenCalledWith('PATCH', 'http://localhost:4000/api/passages/1', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalledWith(JSON.stringify({ floorAId: '1' }));
            done();
        });
        mockXHR.status = 200;
        mockXHR.onload();
    });

    it('should edit a passage with only floorB', (done) => {
        const floorA = '';
        const floorB = '2';
        mockXHR.response = JSON.stringify({ floorBId: '2' });
        service.editPassage('1', floorA, floorB).then((response) => {
            expect(response).toEqual(JSON.stringify({ floorBId: '2' }));
            expect(mockXHR.open).toHaveBeenCalledWith('PATCH', 'http://localhost:4000/api/passages/1', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalledWith(JSON.stringify({ floorBId: '2' }));
            done();
        });
        mockXHR.status = 200;
        mockXHR.onload();
    });


});
