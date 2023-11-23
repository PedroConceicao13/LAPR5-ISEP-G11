
import { RoomService } from './room-service.service';

describe('RoomService', () => {
    let service: RoomService;
    let mockXHR: any;

    beforeEach(() => {
        service = new RoomService();
        mockXHR = {
            open: jasmine.createSpy('open'),
            send: jasmine.createSpy('send'),
            setRequestHeader: jasmine.createSpy('setRequestHeader'),
            onload: null,
            status: 200,
            response: JSON.stringify([{
                roomNumber: '101',
                floorId: '1',
                roomCategory: 'Deluxe',
                length: 5,
                width: 5,
                description: 'Room description',
            }])
        };
        spyOn(window, 'XMLHttpRequest').and.returnValue(mockXHR);
    });

    it('should create a room', (done) => {
        const room = {
            roomNumber: '101',
            floorId: '1',
            roomCategory: 'Deluxe',
            length: 5,
            width: 5,
            description: 'Room description',
        };

        service.createRoom(room.roomNumber, room.floorId, room.roomCategory, room.length, room.width, room.description).then((status) => {
            expect(status).toEqual(201);
            expect(mockXHR.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/rooms', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalledWith(JSON.stringify(room));
            done();
        });

        mockXHR.status = 201;
        mockXHR.onload();
    });

    it('should list all rooms', (done) => {
        service.listRooms().then((rooms) => {
            expect(rooms).toEqual([{
                roomNumber: '101',
                floorId: '1',
                roomCategory: 'Deluxe',
                length: 5,
                width: 5,
                description: 'Room description',
            }]);
            expect(mockXHR.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/rooms', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalled();
            done();
        });

        mockXHR.onload();
    });

    it('should handle errors when creating a room', (done) => {
        const room = {
            roomNumber: '101',
            floorId: '1',
            roomCategory: 'Deluxe',
            length: 5,
            width: 5,
            description: 'Room description',
        };

        mockXHR.status = 500;
        service.createRoom(room.roomNumber, room.floorId, room.roomCategory, room.length, room.width, room.description).catch((status) => {
            expect(status).toEqual(500);
            expect(mockXHR.open).toHaveBeenCalledWith('POST', 'http://localhost:4000/api/rooms', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalledWith(JSON.stringify(room));
            done();
        });

        mockXHR.onload();
    });

    it('should handle errors when listing rooms', (done) => {
        mockXHR.status = 500;
        service.listRooms().catch((status) => {
            expect(status).toEqual(500);
            expect(mockXHR.open).toHaveBeenCalledWith('GET', 'http://localhost:4000/api/rooms', true);
            expect(mockXHR.setRequestHeader).toHaveBeenCalledWith('Content-Type', 'application/json');
            expect(mockXHR.send).toHaveBeenCalled();
            done();
        });

        mockXHR.onload();
    });

});
