import { instance, mock, verify, when } from "ts-mockito";
import { expect } from "chai";
import { UniqueEntityID } from "../../../src/core/domain/UniqueEntityID";
import IFloorRepo from "../../../src/services/IRepos/IFloorRepo";
import IPassageRepo from "../../../src/services/IRepos/IPassageRepo";
import IPassageService from "../../../src/services/passageService";
import IBuildingRepo from "../../../src/services/IRepos/IBuildingRepo";
import { Floor } from "../../../src/domain/floor";
import { Passage } from "../../../src/domain/passage/passage";
import { Building } from "../../../src/domain/building/building";



describe("PassageService", function() {

    let PassageRepo: IPassageRepo;
    let FloorRepo: IFloorRepo;
    let BuildingRepo: IBuildingRepo;
    let PassageService: IPassageService;

    beforeEach(function() {
        PassageRepo = mock<IPassageRepo>();
        FloorRepo = mock<IFloorRepo>();
        BuildingRepo = mock<IBuildingRepo>();
        PassageService = new IPassageService(instance(PassageRepo),instance( FloorRepo), instance(BuildingRepo));
    });

    afterEach(function() {
    });

    it ("should create a valid passage with the floor repository mocked", async function() {
        const id = new UniqueEntityID("123");
        const id2 = new UniqueEntityID("1234");

        const floor = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDB",
            description: "description"
          }, id).getValue();

        const floor2 = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDG",
            description: "description"
          }, id2).getValue();

        const passageDTO = {
            floorAId: id.toString(),
            floorBId: id2.toString()
        }


        when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);
        when(FloorRepo.findByDomainId(id2.toString())).thenResolve(floor2);

        const passage = await PassageService.createPassage(passageDTO);

        expect(passage.isSuccess).to.be.true;
        expect(passage.getValue().floorAId).to.equal(passageDTO.floorAId);
        expect(passage.getValue().floorBId).to.equal(passageDTO.floorBId);
        verify(FloorRepo.findByDomainId(id.toString())).once();
        verify(FloorRepo.findByDomainId(id2.toString())).once();

    });

    it ("should return a result ok when editing a passage", async function() {
        const id = new UniqueEntityID("123");
        const id2 = new UniqueEntityID("1234");

        const floor = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDB",
            description: "description"
          }, id).getValue();

        const floor2 = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDG",
            description: "description"
          }, id2).getValue();

        const passageDTO = {
            floorAId: id.toString(),
            floorBId: id2.toString()
        }

        const passage = Passage.create(passageDTO, id).getValue();

        when(PassageRepo.findById(id.toString())).thenResolve(passage);
        when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);
        when(FloorRepo.findByDomainId(id2.toString())).thenResolve(floor2);

        const result = await PassageService.editPassage(id.toString(),passageDTO);

        expect(result.isSuccess).to.be.true;
        expect(result.getValue().floorAId).to.equal(passageDTO.floorAId);
        expect(result.getValue().floorBId).to.equal(passageDTO.floorBId);
        verify(PassageRepo.findById(id.toString())).once();
        verify(FloorRepo.findByDomainId(id.toString())).once();
        verify(FloorRepo.findByDomainId(id2.toString())).once();

    });


    it ("should list all passages", async function() {
        const id = new UniqueEntityID("123");
        const id2 = new UniqueEntityID("1234");

        const floor = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDB",
            description: "description"
          }, id).getValue();

        const floor2 = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDG",
            description: "description"
          }, id2).getValue();

        const passageDTO = {
            floorAId: id.toString(),
            floorBId: id2.toString()
        }

        const passage = Passage.create(passageDTO, id).getValue();

        when(PassageRepo.findAll()).thenResolve([passage]);

        const result = await PassageService.listAllPassages();

        expect(result.isSuccess).to.be.true;
        expect(result.getValue()[0].floorAId).to.equal(passageDTO.floorAId);
        expect(result.getValue()[0].floorBId).to.equal(passageDTO.floorBId);
        verify(PassageRepo.findAll()).once();

    });

    it("should return a result fail when there are no lists to show", async function() {
        when(PassageRepo.findAll()).thenResolve([]);

        const result = await PassageService.listAllPassages();

        expect(result.isSuccess).to.be.true;
        expect(result.getValue()).to.be.empty;
        verify(PassageRepo.findAll()).once();
    });

    it ( "should list all passages between 2 buildings", async function() {
        const id = new UniqueEntityID("123");
        const id2 = new UniqueEntityID("1234");

        const floor = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDB",
            description: "description"
          }, id).getValue();

        const floor2 = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDG",
            description: "description"
          }, id2).getValue();

        const passageDTO = {
            floorAId: id.toString(),
            floorBId: id2.toString()
        }

        const buildingA = Building.create({
            buildingCode: "EDB",
            name: "Edificio B",
            maxLength: 100,
            maxWidth: 100,
            description: "description"
        }, id).getValue();

        const buildingB = Building.create({
            buildingCode: "EDG",
            name: "Edificio G",
            maxLength: 100,
            maxWidth: 100,
            description: "description"
        }, id2).getValue();

        const passage = Passage.create(passageDTO, id).getValue();

        when(PassageRepo.findAll()).thenResolve([passage]);
        when(BuildingRepo.findByCode("EDB")).thenResolve(buildingA);
        when(BuildingRepo.findByCode("EDG")).thenResolve(buildingB);
        when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);
        when(FloorRepo.findByDomainId(id2.toString())).thenResolve(floor2);

        const result = await PassageService.listPassagesBetweenBuildings("EDB","EDG");

        expect(result.isSuccess).to.be.true;
        expect(result.getValue()[0].floorAId).to.equal(passageDTO.floorAId);
        expect(result.getValue()[0].floorBId).to.equal(passageDTO.floorBId);
        verify(PassageRepo.findAll()).once();
        verify(FloorRepo.findByDomainId(id.toString())).once();
        verify(FloorRepo.findByDomainId(id2.toString())).once();
    });

    it ('should return a result fail when there are no passages between the buildings', async function() {
        const id = new UniqueEntityID("123");
        const id2 = new UniqueEntityID("1234");

        const floor = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDB",
            description: "description"
          }, id).getValue();

        const floor2 = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDG",
            description: "description"
          }, id2).getValue();

        const passageDTO = {
            floorAId: id.toString(),
            floorBId: id2.toString()
        }

        const buildingA = Building.create({
            buildingCode: "EDB",
            name: "Edificio B",
            maxLength: 100,
            maxWidth: 100,
            description: "description"
        }, id).getValue();

        const buildingB = Building.create({
            buildingCode: "EDG",
            name: "Edificio G",
            maxLength: 100,
            maxWidth: 100,
            description: "description"
        }, id2).getValue();

        const passage = Passage.create(passageDTO, id).getValue();

        when(PassageRepo.findAll()).thenResolve([passage]);
        when(BuildingRepo.findByCode("EDB")).thenResolve(buildingA);
        when(BuildingRepo.findByCode("EDG")).thenResolve(buildingB);
        when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);
        when(FloorRepo.findByDomainId(id2.toString())).thenResolve(floor2);

        const result = await PassageService.listPassagesBetweenBuildings("EDB","EDB");

        expect(result.isFailure).to.be.true;
        expect(result.errorValue()).to.equal("There are no passages between the same building");
    });

    it ('should return a result fail when building A is not found', async function() {
        const id = new UniqueEntityID("123");
        const id2 = new UniqueEntityID("1234");

        const floor = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDB",
            description: "description"
          }, id).getValue();

        const floor2 = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDG",
            description: "description"
          }, id2).getValue();

        const passageDTO = {
            floorAId: id.toString(),
            floorBId: id2.toString()
        }

        const buildingA = Building.create({
            buildingCode: "EDB",
            name: "Edificio B",
            maxLength: 100,
            maxWidth: 100,
            description: "description"
        }, id).getValue();

        const buildingB = Building.create({
            buildingCode: "EDG",
            name: "Edificio G",
            maxLength: 100,
            maxWidth: 100,
            description: "description"
        }, id2).getValue();

        const passage = Passage.create(passageDTO, id).getValue();

        when(PassageRepo.findAll()).thenResolve([passage]);
        when(BuildingRepo.findByCode("EDB")).thenResolve(null);
        when(BuildingRepo.findByCode("EDG")).thenResolve(buildingB);
        when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);
        when(FloorRepo.findByDomainId(id2.toString())).thenResolve(floor2);

        const result = await PassageService.listPassagesBetweenBuildings("EDB","EDG");

        expect(result.isFailure).to.be.true;
        expect(result.errorValue()).to.equal("Building A not found");
    });

    it ('should return a result fail when building B is not found', async function() {
        const id = new UniqueEntityID("123");
        const id2 = new UniqueEntityID("1234");

        const floor = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDB",
            description: "description"
          }, id).getValue();

        const floor2 = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDG",
            description: "description"
          }, id2).getValue();

        const passageDTO = {
            floorAId: id.toString(),
            floorBId: id2.toString()
        }

        const buildingA = Building.create({
            buildingCode: "EDB",
            name: "Edificio B",
            maxLength: 100,
            maxWidth: 100,
            description: "description"
        }, id).getValue();

        const buildingB = Building.create({
            buildingCode: "EDG",
            name: "Edificio G",
            maxLength: 100,
            maxWidth: 100,
            description: "description"
        }, id2).getValue();

        const passage = Passage.create(passageDTO, id).getValue();

        when(PassageRepo.findAll()).thenResolve([passage]);
        when(BuildingRepo.findByCode("EDB")).thenResolve(buildingA);
        when(BuildingRepo.findByCode("EDG")).thenResolve(null);
        when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);
        when(FloorRepo.findByDomainId(id2.toString())).thenResolve(floor2);

        const result = await PassageService.listPassagesBetweenBuildings("EDB","EDG");

        expect(result.isFailure).to.be.true;
        expect(result.errorValue()).to.equal("Building B not found");
    });

    it ('should return a result fail when buildings are the same', async function() {
        const id = new UniqueEntityID("123");
        const id2 = new UniqueEntityID("1234");

        const floor = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDB",
            description: "description"
          }, id).getValue();

        const floor2 = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDG",
            description: "description"
          }, id2).getValue();

        const passageDTO = {
            floorAId: id.toString(),
            floorBId: id2.toString()
        }

        const buildingA = Building.create({
            buildingCode: "EDB",
            name: "Edificio B",
            maxLength: 100,
            maxWidth: 100,
            description: "description"
        }, id).getValue();

        const buildingB = Building.create({
            buildingCode: "EDG",
            name: "Edificio G",
            maxLength: 100,
            maxWidth: 100,
            description: "description"
        }, id2).getValue();

        const passage = Passage.create(passageDTO, id).getValue();

        when(PassageRepo.findAll()).thenResolve([passage]);
        when(BuildingRepo.findByCode("EDB")).thenResolve(buildingA);
        when(BuildingRepo.findByCode("EDG")).thenResolve(buildingB);
        when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);
        when(FloorRepo.findByDomainId(id2.toString())).thenResolve(floor2);

        const result = await PassageService.listPassagesBetweenBuildings("EDB","EDB");

        expect(result.isFailure).to.be.true;
        expect(result.errorValue()).to.equal("There are no passages between the same building");
    });

    it('should return a result fail when an error occurs', async function() {
        const id = new UniqueEntityID("123");
        const id2 = new UniqueEntityID("1234");
        const error = new Error("error");

        when(BuildingRepo.findByCode("EDB")).thenReject(error);

        const result = await PassageService.listPassagesBetweenBuildings("EDB","EDG");

        expect(result.isFailure).to.be.true;
        expect(result.errorValue()).to.equal(error);
        verify(BuildingRepo.findByCode("EDB")).once();
    });

    it ('should list floors with passagens', async function() {
        const id = new UniqueEntityID("123");
        const id2 = new UniqueEntityID("1234");

        const floor = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDB",
            description: "description"
          }, id).getValue();

        const floor2 = Floor.create({
            floorNumber: 3,
            length: 50,
            width: 50,
            buildingCode: "EDG",
            description: "description"
          }, id2).getValue();

        const passageDTO = {
            floorAId: id.toString(),
            floorBId: id2.toString()
        }

        when(PassageRepo.findAll()).thenResolve([Passage.create(passageDTO, id).getValue()]);
        when(FloorRepo.findByDomainId(id.toString())).thenResolve(floor);
        when(FloorRepo.findByDomainId(id2.toString())).thenResolve(floor2);

        const result = await PassageService.listFloorsWithPassages("EDB");

        expect(result.isSuccess).to.be.true;
        expect(result.getValue()[0].floorNumber).to.equal(floor.floorNumber);
        expect(result.getValue()[0].length).to.equal(floor.length);
        expect(result.getValue()[0].width).to.equal(floor.width);
        expect(result.getValue()[0].buildingCode).to.equal(floor.buildingCode);
        expect(result.getValue()[0].description).to.equal(floor.description);
        verify(PassageRepo.findAll()).once();
        verify(FloorRepo.findByDomainId(id.toString())).once();
        verify(FloorRepo.findByDomainId(id2.toString())).once();
    });

    it ('should return an empty list when there are no floors with passages', async function() {
        when(PassageRepo.findAll()).thenResolve([]);
        const result = await PassageService.listFloorsWithPassages("EDB");

        expect(result.isSuccess).to.be.true;
        expect(result.getValue()).to.be.empty;
        verify(PassageRepo.findAll()).once();
    });

    it ('should return an error if floor is not found', async function() {
        const id = new UniqueEntityID("123");
        const id2 = new UniqueEntityID("1234");
        const error = new Error("error");

        when(PassageRepo.findAll()).thenResolve([Passage.create({
            floorAId: id.toString(),
            floorBId: id2.toString()
        }, id).getValue()]);
        when(FloorRepo.findByDomainId(id.toString())).thenReject(error);

        const result = await PassageService.listFloorsWithPassages("EDB");

        expect(result.isFailure).to.be.true;
        expect(result.errorValue()).to.equal(error);
        verify(PassageRepo.findAll()).once();
        verify(FloorRepo.findByDomainId(id.toString())).once();
    });










    });


