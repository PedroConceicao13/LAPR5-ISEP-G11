import { expect } from "chai";
import { NextFunction, Request, Response } from "express";
import sinon from "sinon";
import { instance, mock, when } from "ts-mockito";
import sinonChai from "sinon-chai";
import chai from "chai";
import { UniqueEntityID } from "../../../src/core/domain/UniqueEntityID";
import { Result } from "../../../src/core/logic/Result";
import { Passage } from "../../../src/domain/passage";
import PassageService from "../../../src/services/passageService";
import IPassageService from "../../../src/services/IServices/IPassageService";
import PassageController from "../../../src/controllers/passageController";
import IPassageDTO from "../../../src/dto/IPassageDTO";

chai.use(sinonChai);

describe("PassageController", function() {

    let passageService: IPassageService;
    let passageController: PassageController;

    beforeEach(function() {
        passageService = sinon.createStubInstance(PassageService);
        passageController = new PassageController(passageService as any);
    });

    it ("should create a valid passage using passageService stub results", async function() {

        let requestBody = {
            "floorIdA": "2373443",
            "floorIdB": "2373443"
        };

        let req: Partial<Request> = {
            body: requestBody
        };

        let res: Partial<Response> = {
            json: sinon.stub(),
            status: sinon.stub().returnsThis(),
            send: sinon.stub()
        }

        const passageDTO: IPassageDTO = {
            floorAId: "212323",
            floorBId: "2123235"
        };

        const passage = Passage.create(passageDTO).getValue();

        (passageService.createPassage as sinon.SinonStub).resolves(Result.ok<Passage>(passage));

        // Act
        await passageController.createPassage(req as Request, res as Response, ()=> {});

        // Assert
        sinon.assert.calledOnce(res.status as sinon.SinonStub);
        sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
    });

    it ("should return 400 if the passage is invalid", async function() {

        let requestBody = {
            "floorIdA": "2373443",
            "floorIdB": "2373443"
        };

        let req: Partial<Request> = {
            body: requestBody
        };

        let res: Partial<Response> = {
            json: sinon.stub(),
            status: sinon.stub().returnsThis(),
            send: sinon.stub()
        }

        const passageDTO: IPassageDTO = {
            floorAId: "212323",
            floorBId: "2123235"
        };

        const passage = Passage.create(passageDTO).getValue();

        (passageService.createPassage as sinon.SinonStub).resolves(Result.fail<Passage>(passage));

        // Act
        await passageController.createPassage(req as Request, res as Response, ()=> {});

        // Assert
        sinon.assert.calledOnce(res.status as sinon.SinonStub);
        sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
    });

    it ('should return an error if the passageService throws an error', async function() {
            
            let requestBody = {
                "floorIdA": "2373443",
                "floorIdB": "2373443"
            };
    
            let req: Partial<Request> = {
                body: requestBody
            };
    
            let res: Partial<Response> = {
                json: sinon.stub(),
                status: sinon.stub().returnsThis(),
                send: sinon.stub()
            }
    
            const passageDTO: IPassageDTO = {
                floorAId: "212323",
                floorBId: "2123235"
            };
    
            const passage = Passage.create(passageDTO).getValue();
    
            (passageService.createPassage as sinon.SinonStub).rejects(new Error("Error"));
    
            try{
            await passageController.createPassage(req as Request, res as Response, ()=> {});
            } catch (e) {
            // Assert
            expect(e).to.equal("Error");
            }
        });

    it ("should edit a valid passage using passageService stub results", async function() {
            
            let requestBody = {
                "floorIdA": "2373443",
                "floorIdB": "2373443"
            };
    
            let req: Partial<Request> = {
                body: requestBody,
                params: {
                    passageId: "1234"
                }
            };
    
            let res: Partial<Response> = {
                json: sinon.stub(),
                status: sinon.stub().returnsThis(),
                send: sinon.stub()
            }
    
            const passageDTO: IPassageDTO = {
                floorAId: "212323",
                floorBId: "2123235"
            };
    
            const passage = Passage.create(passageDTO).getValue();
    
            (passageService.editPassage as sinon.SinonStub).resolves(Result.ok<Passage>(passage));
    
            // Act
            await passageController.editPassage(req as Request, res as Response, ()=> {});
    
            // Assert
            sinon.assert.calledOnce(res.status as sinon.SinonStub);
            sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
        });

    it ("should return 400 if the passage is invalid", async function() {
            
            let requestBody = {
                "floorIdA": "2373443",
                "floorIdB": "2373443"
            };
    
            let req: Partial<Request> = {
                body: requestBody,
                params: {
                    passageId: "1234"
                }
            };
    
            let res: Partial<Response> = {
                json: sinon.stub(),
                status: sinon.stub().returnsThis(),
                send: sinon.stub()
            }
    
            const passageDTO: IPassageDTO = {
                floorAId: "212323",
                floorBId: "2123235"
            };
    
            const passage = Passage.create(passageDTO).getValue();
    
            (passageService.editPassage as sinon.SinonStub).resolves(Result.fail<Passage>(passage));
    
            // Act
            await passageController.editPassage(req as Request, res as Response, ()=> {});
    
            // Assert
            sinon.assert.calledOnce(res.status as sinon.SinonStub);
            sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
        });

    it ('should return an error if the passageService throws an error', async function() {
                
                let requestBody = {
                    "floorIdA": "2373443",
                    "floorIdB": "2373443"
                };
        
                let req: Partial<Request> = {
                    body: requestBody,
                    params: {
                        passageId: "1234"
                    }
                };
        
                let res: Partial<Response> = {
                    json: sinon.stub(),
                    status: sinon.stub().returnsThis(),
                    send: sinon.stub()
                }
        
                const passageDTO: IPassageDTO = {
                    floorAId: "212323",
                    floorBId: "2123235"
                };
        
                const passage = Passage.create(passageDTO).getValue();
        
                (passageService.editPassage as sinon.SinonStub).rejects(new Error("Error"));
        
                try{
                await passageController.editPassage(req as Request, res as Response, ()=> {});
                } catch (e) {
                // Assert
                expect(e).to.equal("Error");
                }
            });

    it ("should list passages between buildings using passageService stub results", async function() {
                    
                    let req: Partial<Request> = {
                        params: {
                            buildingCodeA: "1234",
                            buildingCodeB: "1234"
                        }
                    };
            
                    let res: Partial<Response> = {
                        json: sinon.stub(),
                        status: sinon.stub().returnsThis(),
                        send: sinon.stub()
                    }
            
                    const passageDTO: IPassageDTO[] = [{
                        floorAId: "212323",
                        floorBId: "2123235"
                    }];
            
                    (passageService.listPassagesBetweenBuildings as sinon.SinonStub).resolves(Result.ok<IPassageDTO[]>(passageDTO));
            
                    // Act
                    await passageController.listPassagesBetweenBuildings(req as Request, res as Response, ()=> {});
            
                    // Assert
                    sinon.assert.calledOnce(res.status as sinon.SinonStub);
                    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
                });

    it ('should return an error if the passageService throws an error', async function() {
                        
                        let req: Partial<Request> = {
                            params: {
                                buildingCodeA: "1234",
                                buildingCodeB: "1234"
                            }
                        };
                
                        let res: Partial<Response> = {
                            json: sinon.stub(),
                            status: sinon.stub().returnsThis(),
                            send: sinon.stub()
                        }
                
                        const passageDTO: IPassageDTO[] = [{
                            floorAId: "212323",
                            floorBId: "2123235"
                        }];
                
                        (passageService.listPassagesBetweenBuildings as sinon.SinonStub).rejects(new Error("Error"));
                
                        try{
                        await passageController.listPassagesBetweenBuildings(req as Request, res as Response, ()=> {});
                        } catch (e) {
                        // Assert
                        expect(e).to.equal("Error");
                        }
                    });
        
        it ('should return 400 if it cannot edit the passage', async function() {
                                
                                let req: Partial<Request> = {
                                    params: {
                                        buildingCodeA: "1234",
                                        buildingCodeB: "1234"
                                    }
                                };
                        
                                let res: Partial<Response> = {
                                    json: sinon.stub(),
                                    status: sinon.stub().returnsThis(),
                                    send: sinon.stub()
                                }
                        
                                const passageDTO: IPassageDTO[] = [{
                                    floorAId: "212323",
                                    floorBId: "2123235"
                                }];
                        
                                (passageService.listPassagesBetweenBuildings as sinon.SinonStub).resolves(Result.fail<IPassageDTO[]>(passageDTO));
                        
                                // Act
                                await passageController.listPassagesBetweenBuildings(req as Request, res as Response, ()=> {});
                        
                                // Assert
                                sinon.assert.calledOnce(res.status as sinon.SinonStub);
                                sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
                            });

    it ("should list floors with passages using passageService stub results", async function() {
                                
                                let req: Partial<Request> = {
                                    params: {
                                        buildingCode: "1234"
                                    }
                                };
                        
                                let res: Partial<Response> = {
                                    json: sinon.stub(),
                                    status: sinon.stub().returnsThis(),
                                    send: sinon.stub()
                                }
                        
                                const passageDTO: IPassageDTO[] = [{
                                    floorAId: "212323",
                                    floorBId: "2123235"
                                }];
                        
                                (passageService.listFloorsWithPassages as sinon.SinonStub).resolves(Result.ok<IPassageDTO[]>(passageDTO));
                        
                                // Act
                                await passageController.listFloorsWithPassages(req as Request, res as Response, ()=> {});
                        
                                // Assert
                                sinon.assert.calledOnce(res.status as sinon.SinonStub);
                                sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
                            });


    it ('should return an error if the passageService throws an error', async function() {
                                    
                                    let req: Partial<Request> = {
                                        params: {
                                            buildingCode: "1234"
                                        }
                                    };
                            
                                    let res: Partial<Response> = {
                                        json: sinon.stub(),
                                        status: sinon.stub().returnsThis(),
                                        send: sinon.stub()
                                    }
                            
                                    const passageDTO: IPassageDTO[] = [{
                                        floorAId: "212323",
                                        floorBId: "2123235"
                                    }];
                            
                                    (passageService.listFloorsWithPassages as sinon.SinonStub).rejects(new Error("Error"));
                            
                                    try{
                                    await passageController.listFloorsWithPassages(req as Request, res as Response, ()=> {});
                                    } catch (e) {
                                    // Assert
                                    expect(e).to.equal("Error");
                                    }
                                });

    it ('should return 404 if it cannot find the passage', async function() {
                                        
                                        let req: Partial<Request> = {
                                            params: {
                                                buildingCode: "1234"
                                            }
                                        };
                                
                                        let res: Partial<Response> = {
                                            json: sinon.stub(),
                                            status: sinon.stub().returnsThis(),
                                            send: sinon.stub()
                                        }
                                
                                        const passageDTO: IPassageDTO[] = [{
                                            floorAId: "212323",
                                            floorBId: "2123235"
                                        }];
                                
                                        (passageService.listFloorsWithPassages as sinon.SinonStub).resolves(Result.fail<IPassageDTO[]>(passageDTO));
                                
                                        // Act
                                        await passageController.listFloorsWithPassages(req as Request, res as Response, ()=> {});
                                
                                        // Assert
                                        sinon.assert.calledOnce(res.status as sinon.SinonStub);
                                        sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
                                    });

                                    






});

