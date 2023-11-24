import { RoomService } from "./room-service.service";

describe('RoomService', () => {
    let service: RoomService;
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
        service = new RoomService(  );
    });

    it('should create', () => {
        expect(service).toBeTruthy();
    });

    it('should create a room', (done) => {
        const roomNumber = '101';
        const floorId = '1';
        const roomCategory = 'Deluxe';
        const length = 5;
        const width = 5;
        const description = 'Test room';

        service.createRoom(roomNumber, floorId, roomCategory, length, width, description).then((status) => {
            expect(status).toBe(201);
            expect(mockHttp.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/rooms', true);
            expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockHttp.send).toHaveBeenCalledWith(JSON.stringify({ roomNumber, floorId, roomCategory, length, width, description }));
            done();
        });

        mockHttp.status = 201;
        mockHttp.onload();
    });

    it('should list rooms', (done) => {
        const rooms = [{ roomNumber: '101', floorId: '1', roomCategory: 'Deluxe', length: 5, width: 5, description: 'Test room' }];

        service.listRooms().then((response) => {
            expect(response).toEqual(rooms);
            expect(mockHttp.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/rooms', true);
            expect(mockHttp.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            done();
        });

        mockHttp.response = JSON.stringify(rooms);
        mockHttp.onload();
    });

    it('should handle error when creating a room', (done) => {
        const roomNumber = '101';
        const floorId = '1';
        const roomCategory = 'Deluxe';
        const length = 5;
        const width = 5;
        const description = 'Test room';

        service.createRoom(roomNumber, floorId, roomCategory, length, width, description).catch((status) => {
            expect(status).toBe(500);
            done();
        });

        mockHttp.status = 500;
        mockHttp.onload();
    });

    it('should handle error when listing rooms', (done) => {
        service.listRooms().catch((status) => {
            expect(status).toBe(500);
            done();
        });

        mockHttp.status = 500;
        mockHttp.onload();
    });
});
