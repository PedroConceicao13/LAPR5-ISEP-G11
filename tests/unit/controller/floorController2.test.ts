import { instance, mock, verify, when } from "ts-mockito";
import { expect } from "chai";
import IBuildingRepo from "../../../src/services/IRepos/IBuildingRepo";
import IFloorRepo from "../../../src/services/IRepos/IFloorRepo";
import IFloorService from "../../../src/services/IServices/IFloorService";
import FloorService from "../../../src/services/floorService";
import { Building } from "../../../src/domain/building";
import { Floor } from "../../../src/domain/floor";
import { FloorMap } from "../../../src/mappers/FloorMap";


describe('FloorService', function(){

  let BuildingRepo: IBuildingRepo;
  let FloorRepo: IFloorRepo;
  let floorService: IFloorService;

  beforeEach(function(){
    BuildingRepo = mock<IBuildingRepo>();
    FloorRepo = mock<IFloorRepo>();
    floorService = new FloorService(instance(FloorRepo), instance(BuildingRepo));
  });

  afterEach(function(){
  });

  it('should create a valid floor with Service mocked results', async function() {

    const buildingCode = 'EDB';
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: 'EDB',
      description: 'description'
    };

    // This is a mock of a building with the building code 'EDB'
    const building = mock<Building>();
    building.buildingCode = buildingCode;

    const floor = mock<Floor>();
    floor.floorNumber = 3;

    const floorSaved = mock<Floor>();
    floorSaved.floorNumber = floorDTO.floorNumber;
    floorSaved.length = floorDTO.length;
    floorSaved.width = floorDTO.width;
    floorSaved.buildingCode = floorDTO.buildingCode;
    floorSaved.description = floorDTO.description;

    // this method returns the building mock when the building code is 'EDB'
    when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(building));


    when(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).thenReturn(Promise.resolve(floor));
    when(FloorRepo.save(FloorMap.toDomain(floorDTO))).thenReturn(Promise.resolve(floorSaved));

    const result = await floorService.createFloor(floorDTO);

    expect(result.isSuccess).to.be.true;
    expect(result.getValue().floorNumber).to.equal(floorDTO.floorNumber);
    expect(result.getValue().length).to.equal(floorDTO.length);
    expect(result.getValue().width).to.equal(floorDTO.width);
    expect(result.getValue().buildingCode).to.equal(floorDTO.buildingCode);
    expect(result.getValue().description).to.equal(floorDTO.description);
    verify(BuildingRepo.findByCode(buildingCode)).once();
    verify(FloorRepo.findByBuildingCodeAndFloorNumber(buildingCode, floorDTO.floorNumber)).once();
    verify(FloorRepo.save(floorSaved)).once();

  });

  it('should return a failure result when the building does not exist', async function() {
    const buildingCode = 'invalid';
    const floorDTO = {
      floorNumber: 1,
      length: 50,
      width: 50,
      buildingCode: 'invalid',
      description: 'description',
      domainID : "123123123123123"
    };
    when(BuildingRepo.findByCode(buildingCode)).thenReturn(Promise.resolve(null));

    const result = await floorService.createFloor(floorDTO);

    try{
      expect(result.isFailure).to.be.true;
      expect(result.error).to.equal('Building not found');
    }
    catch(e){
      if(e.message !== 'Building not found'){
        throw e;
      }
    }
    verify(BuildingRepo.findByCode(buildingCode)).once();
  });



});
