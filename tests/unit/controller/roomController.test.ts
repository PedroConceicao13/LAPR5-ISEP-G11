import { expect } from "chai";
import { NextFunction, Request, Response } from "express";
import sinon from "sinon";
import { instance, mock, when } from "ts-mockito";
import sinonChai from "sinon-chai";
import chai from "chai";
import RoomController from "../../../src/controllers/roomController";
import { Room } from "../../../src/domain/room";
import RoomService from "../../../src/services/roomService";
import IRoomService from "../../../src/services/IServices/IRoomService";
import IRoomDTO from "../../../src/dto/IRoomDTO";
import { UniqueEntityID } from "../../../src/core/domain/UniqueEntityID";
import { RoomCategory } from "../../../src/domain/roomCategory";
import { Result } from "../../../src/core/logic/Result";





chai.use(sinonChai);


describe("RoomController", function() {
    
      let roomService: IRoomService;
      let roomController: RoomController;
    
      beforeEach(function() {
     roomService = sinon.createStubInstance(RoomService);
     roomController = new RoomController(roomService as any);
      });
    
      it("should create a valid room using roomService stub results", async function() {
    
     // Arrange
     let requestBody = {
        "roomNumber": "2373443",
        "length": 50,
        "width": 50,
        "floorNumber": 1,
        "buildingCode": "EDB",
        "description": "description"
     };
    
     let req: Partial<Request> = {
        body: requestBody
     };
    
     let res: Partial<Response> = {
        json: sinon.stub(),
        status: sinon.stub().returnsThis(),
        send: sinon.stub()
     }
    
     const roomDTO : IRoomDTO ={
        roomNumber: "adhu",
        floorId: new UniqueEntityID("212323"),
        roomCategory: RoomCategory.CLASSROOM,
        length: 50,
        width: 50,
        description: "description"
     };
    
     const room = Room.create(roomDTO);
    
     (roomService.createRoom as sinon.SinonStub).resolves(Result.ok<IRoomDTO>(roomDTO));
    
     // Act
     await roomController.createRoom(req as Request, res as Response, () => {});
    
     // Assert
        sinon.assert.calledOnce(res.status as sinon.SinonStub);
        sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
      });

        it("should return a 404 status code when creating a room with invalid data", async function() {
        
            // Arrange
            let requestBody = {
            "roomNumber": "2373443",
            "length": 50,
            "width": 50,
            "floorNumber": 1,
            "buildingCode": "EDB",
            "description": "description"
            };
        
            let req: Partial<Request> = {
            body: requestBody
            };
        
            let res: Partial<Response> = {
            json: sinon.stub(),
            status: sinon.stub().returnsThis(),
            send: sinon.stub()
            }
        
            const roomDTO : IRoomDTO ={
            roomNumber: "adhu",
            floorId: new UniqueEntityID("212323"),
            roomCategory: RoomCategory.CLASSROOM,
            length: 50,
            width: 50,
            description: "description"
            };
        
            const room = Room.create(roomDTO);
        
            (roomService.createRoom as sinon.SinonStub).resolves(Result.fail<IRoomDTO>("Invalid data"));
        
            // Act
            await roomController.createRoom(req as Request, res as Response, () => {});
        
            // Assert
            sinon.assert.calledOnce(res.status as sinon.SinonStub);
            sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
        });

        it ("should return a 201 status code when getting all rooms", async function() {
            // Arrange
            let req: Partial<Request> = {};
        
            let res: Partial<Response> = {
            json: sinon.stub(),
            status: sinon.stub().returnsThis(),
            send: sinon.stub()
            }
        
            const roomDTO : IRoomDTO ={
            roomNumber: "adhu",
            floorId: new UniqueEntityID("212323"),
            roomCategory: RoomCategory.CLASSROOM,
            length: 50,
            width: 50,
            description: "description"
            };
        
            const room = Room.create(roomDTO);
        
            (roomService.getAllRooms as sinon.SinonStub).resolves(Result.ok<Array<IRoomDTO>>([roomDTO]));
        
            // Act
            await roomController.getAllRooms(req as Request, res as Response, () => {});
        
            // Assert
            sinon.assert.calledOnce(res.status as sinon.SinonStub);
            sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
        });

        it ("should return a 404 status code when getting all rooms with invalid data", async function() {
            // Arrange
            let req: Partial<Request> = {};
        
            let res: Partial<Response> = {
            json: sinon.stub(),
            status: sinon.stub().returnsThis(),
            send: sinon.stub()
            }
        
            const roomDTO : IRoomDTO ={
            roomNumber: "adhu",
            floorId: new UniqueEntityID("212323"),
            roomCategory: RoomCategory.CLASSROOM,
            length: 50,
            width: 50,
            description: "description"
            };
        
            const room = Room.create(roomDTO);
        
            (roomService.getAllRooms as sinon.SinonStub).resolves(Result.fail<Array<IRoomDTO>>("Invalid data"));
        
            // Act
            await roomController.getAllRooms(req as Request, res as Response, () => {});
        
            // Assert
            sinon.assert.calledOnce(res.status as sinon.SinonStub);
            sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
        });


        it('should return error when creating room while throwing an error', async function() {
            // Arrange
            let req: Partial<Request> = {
                body: {
                    "roomNumber": "2373443",
                    "length": 50,
                    "width": 50,
                    "floorNumber": 1,
                    "buildingCode": "EDB",
                    "description": "description"
                }
            };
        
            let res: Partial<Response> = {
            json: sinon.stub(),
            status: sinon.stub().returnsThis(),
            send: sinon.stub()
            }
        
            const roomDTO : IRoomDTO ={
            roomNumber: "adhu",
            floorId: new UniqueEntityID("212323"),
            roomCategory: RoomCategory.CLASSROOM,
            length: 50,
            width: 50,
            description: "description"
            };
        
            const room = Room.create(roomDTO);
        
            (roomService.createRoom as sinon.SinonStub).rejects(new Error("Error"));
        
            try{
            await roomController.createRoom(req as Request, res as Response, () => {});
            }catch(e){
                expect(e).to.equal("Error");
            }
        });

        it ('should return error when getting all rooms while throwing an error', async function() {
            // Arrange
            let req: Partial<Request> = {};
        
            let res: Partial<Response> = {
            json: sinon.stub(),
            status: sinon.stub().returnsThis(),
            send: sinon.stub()
            }
        
            const roomDTO : IRoomDTO ={
            roomNumber: "adhu",
            floorId: new UniqueEntityID("212323"),
            roomCategory: RoomCategory.CLASSROOM,
            length: 50,
            width: 50,
            description: "description"
            };
        
            const room = Room.create(roomDTO);
        
            (roomService.getAllRooms as sinon.SinonStub).rejects(new Error("Error"));
        
            try{
            await roomController.getAllRooms(req as Request, res as Response, () => {});
            }catch(e){
                expect(e).to.equal("Error");
            }
        });




    });