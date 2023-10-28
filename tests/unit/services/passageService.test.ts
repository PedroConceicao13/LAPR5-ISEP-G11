import { instance, mock, verify, when } from "ts-mockito";
import { expect } from "chai";
import { UniqueEntityID } from "../../../src/core/domain/UniqueEntityID";
import IFloorRepo from "../../../src/services/IRepos/IFloorRepo";
import IPassageRepo from "../../../src/services/IRepos/IPassageRepo";
import IPassageService from "../../../src/services/passageService";
import IBuildingRepo from "../../../src/services/IRepos/IBuildingRepo";
import { Floor } from "../../../src/domain/floor";import { Passage } from "../../../src/domain/passage";
~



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








});