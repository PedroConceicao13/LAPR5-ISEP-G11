import LiftService from "../../../src/services/liftService";
import ILiftService from "../../../src/services/IServices/ILiftService";
import ILiftRepo from "../../../src/services/IRepos/ILiftRepo";
import IBuildingRepo from "../../../src/services/IRepos/IBuildingRepo";
import IFloorRepo from "../../../src/services/IRepos/IFloorRepo";
import {anything, instance, mock, when} from "ts-mockito";
import {Building} from "../../../src/domain/building/building";
import {Floor} from "../../../src/domain/floor/floor";
import LiftDTO from "../../../src/dto/ILiftDTO";
// @ts-ignore
import assert from "assert";
import {LiftMap} from "../../../src/mappers/LiftMap";
import {expect} from "chai";

describe('LiftService', function () {
  let liftService: ILiftService;
  let liftRepo: ILiftRepo;
  let buildingRepo: IBuildingRepo;
  let floorRepo: IFloorRepo;

  beforeEach(() => {
    liftRepo = mock<ILiftRepo>();
    buildingRepo = mock<IBuildingRepo>();
    floorRepo = mock<IFloorRepo>();
    liftService = new LiftService(instance(liftRepo), instance(buildingRepo), instance(floorRepo));
  })

  afterEach(() => {
    liftRepo = null;
    buildingRepo = null;
    floorRepo = null;
    liftService = null;
  })

  it('should create a lift with valid data', async () => {
    const liftDTO = {
      buildingCode: "1",
      floorIds: ["1", "2"]
    } as LiftDTO;

    when(buildingRepo.findByCode(anything())).thenResolve({buildingCode: "1"} as Building);
    when(floorRepo.findByDomainId(anything())).thenResolve({floorNumber: 1} as Floor);

    const result = await liftService.createLift(liftDTO);

    assert(result.isSuccess);
  })

  it('should not create a lift with invalid building code', async () => {
    const liftDTO = {
      buildingCode: "1",
      floorIds: ["1", "2"]
    } as LiftDTO;

    when(buildingRepo.findByCode(anything())).thenResolve(null);
    when(floorRepo.findByDomainId(anything())).thenResolve({floorNumber: 1} as Floor);

    const result = await liftService.createLift(liftDTO);

    assert(result.isFailure);
  })

  it('should not create a lift with invalid floor id', async () => {
    const liftDTO = {
      buildingCode: "1",
      floorIds: ["1", "2"]
    } as LiftDTO;

    when(buildingRepo.findByCode(anything())).thenResolve({buildingCode: "1"} as Building);
    when(floorRepo.findByDomainId(anything())).thenResolve(null);

    const result = await liftService.createLift(liftDTO);

    assert(result.isFailure);
  })

  it('should not create a lift if an exception is thrown by findByCode', async () => {
    const liftDTO = {
      buildingCode: "1",
      floorIds: ["1", "2"]
    } as LiftDTO;

    when(buildingRepo.findByCode(anything())).thenThrow(new Error("Test error"));
    when(floorRepo.findByDomainId(anything())).thenResolve({floorNumber: 1} as Floor);

    const result = await liftService.createLift(liftDTO);

    assert(result.isFailure);
  })

  it('should not create a lift if an exception is thrown by findByDomainId', async () => {
    const liftDTO = {
      buildingCode: "1",
      floorIds: ["1", "2"]
    } as LiftDTO;

    when(buildingRepo.findByCode(anything())).thenResolve({buildingCode: "1"} as Building);
    when(floorRepo.findByDomainId(anything())).thenThrow(new Error("Test error"));

    const result = await liftService.createLift(liftDTO);

    assert(result.isFailure);
  })

  it('should not create a lift with null data', async () => {
    const liftDTO = null;

    const result = await liftService.createLift(liftDTO);

    assert(result.isFailure);
  })

  it('should not create a lift with undefined data', async () => {
    const liftDTO = undefined;

    const result = await liftService.createLift(liftDTO);

    assert(result.isFailure);
  })


  it('should not create a lift if Lift.create fails', async () => {
    const liftDTO = {
      buildingCode: "",
      floorIds: ["1", "2"]
    } as LiftDTO;

    when(buildingRepo.findByCode(anything())).thenResolve({buildingCode: "1"} as Building);
    when(floorRepo.findByDomainId(anything())).thenResolve({floorNumber: 1} as Floor);

    const result = await liftService.createLift(liftDTO);

    assert(result.isFailure);
  })

  it('should edit a lift with valid data', async () => {
    const id = "1";

    const liftDTO = {
      buildingCode: "1",
      floorIds: ["1", "2"]
    } as LiftDTO;

    when(liftRepo.findByDomainId(id)).thenResolve(LiftMap.toDomain(liftDTO));

    const result = await liftService.editLift(liftDTO, id);

    assert(result.isSuccess);
  })

  it('should not edit a lift with invalid id', async () => {
    const id = "1";

    const liftDTO = {
      buildingCode: "1",
      floorIds: ["1", "2"]
    } as LiftDTO;

    when(liftRepo.findByDomainId(id)).thenResolve(null);

    const result = await liftService.editLift(liftDTO, id);

    assert(result.isFailure);
  })

  it('should not edit a lift if an exception is thrown by findByDomainId', async () => {
    const id = "1";

    const liftDTO = {
      buildingCode: "1",
      floorIds: ["1", "2"]
    } as LiftDTO;

    when(liftRepo.findByDomainId(id)).thenThrow(new Error("Test error"));

    const result = await liftService.editLift(liftDTO, id);

    assert(result.isFailure);
  })

  it('should not edit a lift with null data', async () => {
    const id = "1";

    const liftDTO = null;

    const result = await liftService.editLift(liftDTO, id);

    assert(result.isFailure);
  })

  it('should not edit a lift with undefined data', async () => {
    const id = "1";

    const liftDTO = undefined;

    const result = await liftService.editLift(liftDTO, id);

    assert(result.isFailure);
  })

  it('should list all lifts from a valid building', async () => {
    const buildingCode = "1";

    when(liftRepo.findByBuildingCode(buildingCode)).thenResolve([LiftMap.toDomain({
      buildingCode: "1",
      floorIds: ["1", "2"]
    } as LiftDTO)]);

    const result = await liftService.listLiftsOfABuilding(buildingCode);

    assert(result.isSuccess);
  })

  it('should not list all lifts from an invalid building', async () => {
    const buildingCode = "1";

    when(liftRepo.findByBuildingCode(buildingCode)).thenResolve(null);

    const result = await liftService.listLiftsOfABuilding(buildingCode);

    assert(result.isFailure);
  })

  it('should handle the errors during list lifts of a building', async () => {
    const buildingCode = "1";

    when(liftRepo.findByBuildingCode(buildingCode)).thenThrow(new Error("Test error"));

    try {
      await liftService.listLiftsOfABuilding(buildingCode);
    } catch (e) {
      expect(e.message).to.equal("Test error");
    }
  })

    it('should list all lifts', async () => {
        // @ts-ignore
        when(liftRepo.findAll()).thenResolve([LiftMap.toDomain({
            domain_id: "1",
            buildingCode: "1",
            liftCode: "1",
            floorIds: ["1", "2"],
            brand: "BrandName",
            model: "ModelName",
            serialNumber: "1234",
            description: "Test Lift"
        } as LiftDTO)]);
        when(floorRepo.findByDomainId(anything())).thenResolve({buildingCode: "1", floorNumber: 1} as Floor);

        const result = await liftService.listLifts();

        assert(result.isSuccess);
        assert(result.getValue().length === 1);
        assert(result.getValue()[0].floorIds[0] === "11"); // Verifique se o primeiro ID do andar é o esperado
    })

    it('should return failure when no lifts are found', async () => {
        // @ts-ignore
        when(liftRepo.findAll()).thenResolve([]);

        const result = await liftService.listLifts();

        assert(result.isFailure);
        assert(result.error === "No lifts found");
    })

    it('should handle errors during list lifts', async () => {
        // @ts-ignore
        when(liftRepo.findAll()).thenThrow(new Error("Test error"));

        try {
            await liftService.listLifts();
        } catch (e) {
            expect(e.message).to.equal("Test error");
        }
    })

    it('should return failure when no lifts are found', async () => {
    when(liftRepo.findAll()).thenResolve([]);

    const result = await liftService.listLifts();

    assert(result.isFailure);
  })

  it('should handle the errors during list lifts', async () => {
  when(liftRepo.findAll()).thenThrow(new Error("Test error"));

  try {
    await liftService.listLifts();
  } catch (e) {
    expect(e.message).to.equal("Test error");
  }
  })

  it('should list all floors from a valid lift', async () => {
    const domainID = "1";

    when(liftRepo.findByDomainId(domainID)).thenResolve(LiftMap.toDomain({
      buildingCode: "1",
      floorIds: ["1", "2"]
    } as LiftDTO));

    const result = await liftService.listLiftFloors(domainID);

    assert(result.isSuccess);
  });

  it('should not list all floors from an invalid lift', async () => {
    const domainID = "1";

    when(liftRepo.findByDomainId(domainID)).thenResolve(null);

    const result = await liftService.listLiftFloors(domainID);

    assert(result.isFailure);
  });

  it('should handle the errors during list floors of a lift', async () => {
    const domainID = "1";

    when(liftRepo.findByDomainId(domainID)).thenThrow(new Error("Test error"));

    try {
      await liftService.listLiftFloors(domainID);
    } catch (e) {
      expect(e.message).to.equal("Test error");
    }
  });




  it('should not create a lift whithout a model when brand is provided', async () => {
    const liftDTO = {
      buildingCode: "edb",
      floorIds: ["1", "2"],
      brand: "brand"
    } as LiftDTO;

    when(buildingRepo.findByCode(anything())).thenResolve({buildingCode: "1"} as Building);
    when(floorRepo.findByDomainId(anything())).thenResolve({floorNumber: 1} as Floor);

    const result = await liftService.createLift(liftDTO);

    assert(result.isFailure);

  })
});

