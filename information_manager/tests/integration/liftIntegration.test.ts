import sinon from "sinon";
import {Request, Response} from "express";

import ILiftRepo from "../../src/services/IRepos/ILiftRepo";
import IBuildingRepo from "../../src/services/IRepos/IBuildingRepo";
import IFloorRepo from "../../src/services/IRepos/IFloorRepo";
import ILiftService from "../../src/services/IServices/ILiftService";
import ILiftController from "../../src/controllers/IControllers/ILiftController";
import LiftRepo from "../../src/repos/liftRepo";
import BuildingRepo from "../../src/repos/buildingRepo";
import FloorRepo from "../../src/repos/floorRepo";
import LiftService from "../../src/services/liftService";
import LiftController from "../../src/controllers/liftController";
import {Floor} from "../../src/domain/floor/floor";
import IFloorDTO from "../../src/dto/IFloorDTO";
import LiftDTO from "../../src/dto/ILiftDTO";
import {Building} from "../../src/domain/building/building";
import IBuildingDTO from "../../src/dto/IBuildingDTO";
import {Lift} from "../../src/domain/lift/lift";

describe('Lift Integration', () => {
  let liftRepo: ILiftRepo;
  let buildingRepo: IBuildingRepo;
  let floorRepo: IFloorRepo;
  let liftService: ILiftService;
  let liftController: ILiftController;

  beforeEach(() => {
    liftRepo = sinon.createStubInstance(LiftRepo);
    buildingRepo = sinon.createStubInstance(BuildingRepo);
    floorRepo = sinon.createStubInstance(FloorRepo);
    liftService = new LiftService(liftRepo as any, buildingRepo as any, floorRepo as any);
    liftController = new LiftController(liftService as any);
  })

  it('should create a valid lift using LiftController and LiftService', async () => {
    // Configuração
    let liftDTO = {
      buildingCode: '123',
      floorIds: ['floorId1', 'floorId2'],
    } as LiftDTO;

    const floor = Floor.create({
      floorNumber: 123,
      length: 123,
      width: 123,
      buildingCode: '123',
    } as IFloorDTO).getValue();

    const building = Building.create({
      buildingCode: '123',
      maxLength: 123,
      maxWidth: 123,
    } as IBuildingDTO).getValue();

    let req: Partial<Request> = {
      body: liftDTO
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (buildingRepo.findByCode as sinon.SinonStub).resolves(building);
    (floorRepo.findByDomainId as sinon.SinonStub).resolves(floor);
    await liftController.createLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 201);
  })

  it('should not create a lift with invalid data', async () => {
    // Configuração
    let liftDTO = {
      buildingCode: '',
      floorIds: [],
    } as LiftDTO;

    const floor = Floor.create({
      floorNumber: 123,
      length: 123,
      width: 123,
      buildingCode: '123',
    } as IFloorDTO).getValue();

    const building = Building.create({
      buildingCode: '123',
      maxLength: 123,
      maxWidth: 123,
    } as IBuildingDTO).getValue();

    let req: Partial<Request> = {
      body: liftDTO
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (buildingRepo.findByCode as sinon.SinonStub).resolves(floor);
    (floorRepo.findByDomainId as sinon.SinonStub).resolves(building);
    await liftController.createLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should not create a lift with null data', async () => {
    // Configuração
    let req: Partial<Request> = {
      body: null
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    await liftController.createLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should not create a lift with undefined data', async () => {
    // Configuração
    let req: Partial<Request> = {
      body: undefined
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    await liftController.createLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should fail if building not found', async () => {
    // Configuração
    let liftDTO = {
      buildingCode: '123',
      floorIds: ['floorId1', 'floorId2'],
    } as LiftDTO;

    let req: Partial<Request> = {
      body: liftDTO
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (buildingRepo.findByCode as sinon.SinonStub).resolves(null);
    await liftController.createLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should fail if floor not found', async () => {
    // Configuração
    let liftDTO = {
      buildingCode: '123',
      floorIds: ['floorId1', 'floorId2'],
    } as LiftDTO;

    const building = Building.create({
      buildingCode: '123',
      maxLength: 123,
      maxWidth: 123,
    } as IBuildingDTO).getValue();

    let req: Partial<Request> = {
      body: liftDTO
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (buildingRepo.findByCode as sinon.SinonStub).resolves(building);
    (floorRepo.findByDomainId as sinon.SinonStub).resolves(null);
    await liftController.createLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should fail if save throws an exception', async () => {
    // Configuração
    let liftDTO = {
      buildingCode: '123',
      floorIds: ['floorId1', 'floorId2'],
    } as LiftDTO;

    const floor = Floor.create({
      floorNumber: 123,
      length: 123,
      width: 123,
      buildingCode: '123',
    } as IFloorDTO).getValue();

    const building = Building.create({
      buildingCode: '123',
      maxLength: 123,
      maxWidth: 123,
    } as IBuildingDTO).getValue();

    let req: Partial<Request> = {
      body: liftDTO
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    (buildingRepo.findByCode as sinon.SinonStub).resolves(building);
    (floorRepo.findByDomainId as sinon.SinonStub).resolves(floor);
    (liftRepo.save as sinon.SinonStub).throws();

    // Execução
    await liftController.createLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should edit a valid lift using LiftController and LiftService', async () => {
// Configuração
    let liftDTO = {
      buildingCode: '321',
    } as LiftDTO;

    const lift = Lift.create({
      buildingCode: '123',
      floorIds: ['floorId1', 'floorId2'],
    } as LiftDTO).getValue();

    let req: Partial<Request> = {
      body: liftDTO,
      params: {
        domainID: 'domainID'
      }
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (liftRepo.findByDomainId as sinon.SinonStub).resolves(lift);
    await liftController.editLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  })

  it('should not edit a lift with invalid data', async () => {
    // Configuração
    let liftDTO = {
      buildingCode: '',
      floorIds: [],
    } as LiftDTO;

    const floor = Floor.create({
      floorNumber: 123,
      length: 123,
      width: 123,
      buildingCode: '123',
    } as IFloorDTO).getValue();

    let req: Partial<Request> = {
      body: liftDTO,
      params: {
        domainID: 'domainID'
      }
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (floorRepo.findByDomainId as sinon.SinonStub).resolves(floor);
    await liftController.editLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should not edit a lift with null data', async () => {
    // Configuração
    let req: Partial<Request> = {
      body: null,
      params: {
        domainID: 'domainID'
      }
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    await liftController.editLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should not edit a lift with undefined data', async () => {
    // Configuração
    let req: Partial<Request> = {
      body: undefined,
      params: {
        domainID: 'domainID'
      }
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    await liftController.editLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should fail if lift not found', async () => {
    // Configuração
    let liftDTO = {
      buildingCode: '123',
      floorIds: ['floorId1', 'floorId2'],
    } as LiftDTO;

    let req: Partial<Request> = {
      body: liftDTO,
      params: {
        domainID: 'domainID'
      }
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (liftRepo.findByDomainId as sinon.SinonStub).resolves(null);
    await liftController.editLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should fail if save throws an exception', async () => {
    // Configuração
    let liftDTO = {
      buildingCode: '123',
      floorIds: ['floorId1', 'floorId2'],
    } as LiftDTO;

    let req: Partial<Request> = {
      body: liftDTO,
      params: {
        domainID: 'domainID'
      }
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (liftRepo.findByDomainId as sinon.SinonStub).resolves(Lift.create(liftDTO).getValue());
    (liftRepo.save as sinon.SinonStub).throws();
    await liftController.editLift(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 400);
  })

  it('should list lifts of a building using LiftController and LiftService', async () => {
    // Configuração
    let req: Partial<Request> = {
      params: {
        buildingCode: '123'
      }
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (liftRepo.findByBuildingCode as sinon.SinonStub).resolves([]);
    await liftController.listLiftsOfABuilding(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 200);
  })

  it('should not list lifts of a building with null building code', async () => {
    // Configuração
    let req: Partial<Request> = {
      params: {
        buildingCode: null
      }
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    await liftController.listLiftsOfABuilding(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })

  it('should not list lifts of a building with undefined building code', async () => {
    // Configuração
    let req: Partial<Request> = {
      params: {
        buildingCode: undefined
      }
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    await liftController.listLiftsOfABuilding(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })

  it('should fail if lifts not found', async () => {
    // Configuração
    let req: Partial<Request> = {
      params: {
        buildingCode: '123'
      }
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (liftRepo.findByBuildingCode as sinon.SinonStub).resolves(null);
    await liftController.listLiftsOfABuilding(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })

  it('should fail if save throws an exception', async () => {
    // Configuração
    let req: Partial<Request> = {
      params: {
        buildingCode: '123'
      }
    }

    let res: Partial<Response> = {
      json: sinon.stub(),
      status: sinon.stub().returnsThis(),
      send: sinon.stub()
    };

    // Execução
    (liftRepo.findByBuildingCode as sinon.SinonStub).throws();
    await liftController.listLiftsOfABuilding(req as Request, res as Response, () => {
    });

    // Verificação
    sinon.assert.calledOnce(res.status as sinon.SinonStub);
    sinon.assert.calledWith(res.status as sinon.SinonStub, 404);
  })
})
